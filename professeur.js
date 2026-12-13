/* ==================================================================
   professeur.js — module autonome de l'écran "Mode professeur", même
   patron d'architecture que menu-principal.js/identite-eleve.js :
   window.KebBekProfesseur.demarrerEcranProfesseur(idConteneur, callbacks)
   rend tout l'écran dans le conteneur donné, communique avec la page
   hôte uniquement via callbacks — ce module ne navigue nulle part
   lui-même et ne connaît rien de la structure de la page.

   Ce que fait cet écran :
     1. Recherche par courriel de compte (lier_eleve_par_courriel, retourne
        TOUS les profils élèves de ce compte — un compte-parent peut en
        avoir plusieurs, voir migration Supabase du 13-08-2026).
     2. Sélection d'UN OU PLUSIEURS profils parmi les résultats — cases à
        cocher (session du 13-08-2026, demande de Raphaël) : utile à la
        fois pour "un compte, plusieurs enfants" ET pour "une classe de
        plusieurs élèves reçoit le même succès en même temps". Un seul
        profil trouvé = ajouté automatiquement au panier, aucun clic de
        plus requis (cas le plus fréquent).
     3. 🆕 PANIER CUMULATIF (session du 14-08-2026, ex-limite connue
        levée) : chaque recherche AJOUTE au panier plutôt que de le
        remplacer — le prof peut chercher plusieurs courriels différents
        à la suite (plusieurs familles d'une même classe) et les
        retrouver tous ensemble avant d'attribuer. Le champ courriel se
        vide après chaque ajout pour enchaîner directement sur la
        recherche suivante. Déduplication par id de profil : chercher
        deux fois le même courriel, ou le même élève via deux comptes
        différents (improbable mais pas impossible), ne le duplique
        jamais dans le panier. Chaque fiche du panier a un petit bouton
        "Retirer" pour corriger une erreur de sélection sans tout
        recommencer.
     4. Attribution d'un succès à TOUS les profils du panier d'un coup
        (attribuer_recompense_enseignant, une fois par profil) — liste de
        succès CODÉE EN DUR (SUCCES_DISPONIBLES ci-dessous), décision de
        Raphaël (session du 13-08-2026) : le catalogue grandit "au cas
        par cas", en parallèle des leçons, au même rythme que le code
        front — une vraie table Supabase serait un aller-retour de plus
        à chaque nouvelle leçon, pour un gain nul tant que la liste reste
        courte. Migrer vers une table si/quand elle devient longue
        (30-40+ entrées).

     5. 🆕 RÉSULTATS D'ÉPREUVE (08-11-2026) : chaque fiche du panier a un bouton « Résultats » qui lit la dernière passation de l'élève
        (lire_epreuves_enseignant : l'élève doit être lié à ce compte enseignant, ce qui est le cas dès qu'il est dans le panier). On y voit le bilan,
        chaque question avec la réponse donnée et son statut, les boutons « Copier » (question + réponse, ou tout) et un commentaire du professeur
        (commenter_epreuve), gardé avec la passation et effacé si l'élève la refait. Les textes de l'élève sont toujours échappés avant affichage.

     6. 🆕 (07-12-2026) DEMANDES DE VALIDATION : l'élève (assistance en cours) demande qu'un professeur valide ses réponses d'épreuve, avec ou sans cours en direct. La liste en haut de
        l'écran montre les demandes en attente (RPC lire_demandes_enseignant) : on lit les réponses telles qu'elles étaient à la demande, on commente, puis « Valider ces réponses »
        (valider_demande_epreuve). Chaque fiche élève du panier porte aussi son ABONNEMENT : heures prévues, durée de validité de l'assistance en ligne (ex. 20 h → 22 semaines), heures
        données (lire_abonnement_enseignant, definir_abonnement, consommer_heures_abonnement). Voir migration_validation_abonnements_BROUILLON.sql.

   Suppose window.KebBekProgression (progression.js) déjà chargé ET déjà
   authentifié comme compte enseignant reconnu (voir essayerModeProfesseur
   dans progression.js, appelé par menu-principal.js avant même d'afficher
   le bouton "Mode professeur" qui mène ici) — ce module réutilise le
   CLIENT Supabase déjà connecté (progression.client), n'en crée jamais un
   nouveau. Si progression absent ou pas de session : rend un message
   d'erreur sobre plutôt qu'un écran cassé (même philosophie que le mode
   dégradé de menu-principal.js).
   ================================================================== */

(function () {

  // ---------- Catalogue des succès (codé en dur, voir note en tête) ----------
  const SUCCES_DISPONIBLES = [
    { id: 'd1_clic_sandwich', nom: 'D1 — A trouvé le sandwich', piasses: 5, pointsBonis: 0 }
  ];

  // 🆕 Épreuves lisibles par le professeur : id (resultats_epreuves.epreuve_id) → titre affiché
  const EPREUVES = { m1_epreuve: 'Première mémoire \u2014 L\u2019\u00e9preuve' };
  const STATUTS = {
    ok: ['Correct', 'ok'], presque: ['Presque (accent ou apostrophe)', 'presque'], partiel: ['Partiel', 'presque'],
    non: ['Incorrect', 'non'], libre: ['R\u00e9ponse libre', 'libre'], passe: ['Pass\u00e9e', 'non']
  };
  const TYPES = { dictee: 'Dict\u00e9e', image: 'Question sur image', comprehension: 'Compr\u00e9hension', libre: 'Question libre', defi: 'D\u00e9fi' };

  // Tout texte venant d'un élève (prénom, réponses) passe par là avant d'entrer dans du HTML.
  function echapper(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function texteAttendu(a) { return Array.isArray(a) ? a.join(' / ') : (a == null ? '' : String(a)); }
  function copierTexte(texte) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(texte);
    return new Promise(function (resolve, reject) {
      const t = document.createElement('textarea');
      t.value = texte; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy') ? resolve() : reject(new Error('copie refus\u00e9e')); } catch (e) { reject(e); } finally { document.body.removeChild(t); }
    });
  }

  // ---------- Rendu ----------

  function demarrerEcranProfesseur(idConteneur, callbacks) {
    callbacks = callbacks || {};
    const conteneur = document.getElementById(idConteneur);
    if (!conteneur) { console.warn('professeur.js : conteneur introuvable.', idConteneur); return; }

    const progression = window.KebBekProgression || null;
    const client = progression ? progression.client : null;

    // Mode dégradé : pas de client Supabase authentifié disponible. Ne
    // devrait normalement jamais arriver (menu-principal.js ne montre le
    // bouton qui mène ici qu'après un essayerModeProfesseur() réussi),
    // mais ce module ne suppose jamais que l'appelant a fait les choses
    // dans le bon ordre — filet de sécurité, même philosophie que le
    // reste du site.
    if (!client) {
      conteneur.innerHTML =
        '<div class="kbp-carte">' +
          '<p class="kbp-erreur">Le mode professeur n\u2019est pas disponible pour l\u2019instant (session non reconnue). Reviens au menu et r\u00e9essaie.</p>' +
          '<button type="button" class="kbp-bouton-retour" id="kbpBtnRetourErreur">Retour au menu</button>' +
        '</div>';
      brancherRetour();
      return;
    }

    conteneur.innerHTML =
      '<div class="kbp-carte">' +
        '<div class="kbp-entete">' +
          '<h2 class="kbp-titre">Mode professeur</h2>' +
          '<a class="kbp-bouton-retour" style="text-decoration:none" href="evaluations-prof.html">\u00c9valuations</a>' +
          '<button type="button" class="kbp-bouton-retour" id="kbpBtnRetour">&larr; Retour</button>' +
        '</div>' +

        '<div class="kbp-section" id="kbpSectionDemandes">' +
          '<p class="kbp-etiquette">Demandes de validation <span class="kbp-badge-demandes kbp-section-cachee" id="kbpBadgeDemandes"></span></p>' +
          '<div class="kbp-fiches-eleves" id="kbpListeDemandes"></div>' +
          '<p class="kbp-message" id="kbpMessageDemandes"></p>' +
        '</div>' +

        '<div class="kbp-section" id="kbpSectionSignalements">' +
          '<p class="kbp-etiquette">Signalements <span class="kbp-badge-demandes kbp-section-cachee" id="kbpBadgeSignalements"></span></p>' +
          '<div class="kbp-fiches-eleves" id="kbpListeSignalements"></div>' +
          '<p class="kbp-message" id="kbpMessageSignalements"></p>' +
        '</div>' +

        '<div class="kbp-section" id="kbpSectionMesEleves">' +
          '<p class="kbp-etiquette">Mes \u00e9l\u00e8ves <span class="kbp-badge-demandes kbp-section-cachee" id="kbpBadgeEleves"></span></p>' +
          '<select id="kbpFiltreEleves" class="kbp-champ" aria-label="Filtrer les \u00e9l\u00e8ves">' +
            '<option value="tous">Tous les \u00e9l\u00e8ves</option>' +
            '<option value="actif">Abonnement actif</option>' +
            '<option value="expire">Abonnement expir\u00e9</option>' +
            '<option value="aucun">Sans abonnement</option>' +
          '</select>' +
          '<div class="kbp-liste-eleves" id="kbpListeMesEleves"></div>' +
          '<p class="kbp-message" id="kbpMessageMesEleves"></p>' +
        '</div>' +

        '<div class="kbp-section">' +
          '<label class="kbp-etiquette" for="kbpCourriel">Courriel du compte \u00e9l\u00e8ve</label>' +
          '<div class="kbp-ligne-recherche">' +
            '<input type="email" id="kbpCourriel" class="kbp-champ" placeholder="eleve@exemple.com" autocomplete="off">' +
            '<button type="button" class="kbp-bouton-action" id="kbpBtnChercher">Chercher</button>' +
          '</div>' +
          '<p class="kbp-message" id="kbpMessageRecherche"></p>' +
        '</div>' +

        '<div class="kbp-section kbp-section-cachee" id="kbpSectionChoix">' +
          '<p class="kbp-etiquette">Plusieurs profils trouv\u00e9s pour ce courriel \u2014 coche celui ou ceux \u00e0 s\u00e9lectionner :</p>' +
          '<div class="kbp-liste-choix" id="kbpListeChoix"></div>' +
          '<button type="button" class="kbp-bouton-action" id="kbpBtnConfirmerChoix">Confirmer la s\u00e9lection</button>' +
        '</div>' +

        '<div class="kbp-section kbp-section-cachee" id="kbpSectionEleve">' +
          '<div class="kbp-fiches-eleves" id="kbpFichesEleves"></div>' +

          '<label class="kbp-etiquette" for="kbpSucces">Succ\u00e8s \u00e0 attribuer</label>' +
          '<select id="kbpSucces" class="kbp-champ"></select>' +

          '<div class="kbp-ligne-valeurs">' +
            '<label class="kbp-etiquette-inline">P$ <input type="number" id="kbpPiasses" class="kbp-champ-court" min="0"></label>' +
            '<label class="kbp-etiquette-inline">PB <input type="number" id="kbpPointsBonis" class="kbp-champ-court" min="0"></label>' +
          '</div>' +

          '<label class="kbp-etiquette" for="kbpNote">Note (optionnelle, visible dans l\u2019historique)</label>' +
          '<textarea id="kbpNote" class="kbp-champ kbp-champ-note" rows="2"></textarea>' +

          '<button type="button" class="kbp-bouton-action kbp-bouton-attribuer" id="kbpBtnAttribuer">Attribuer</button>' +
          '<p class="kbp-message" id="kbpMessageAttribution"></p>' +
        '</div>' +
      '</div>';

    // ---------- Retour ----------
    function brancherRetour() {
      const btn = document.getElementById('kbpBtnRetourErreur') || document.getElementById('kbpBtnRetour');
      if (btn && typeof callbacks.onRetour === 'function') {
        btn.addEventListener('click', callbacks.onRetour);
      }
    }
    brancherRetour();

    // ---------- Session de classe (navigation partagée) ----------
    // 🆕 (14-08-2026, suite) : RETIRÉE d'ici — cette section faisait
    // doublon avec le widget flottant "Cours en direct"
    // (widget-session-prof.js), désormais présent sur toutes les pages,
    // y compris celle-ci. Un seul endroit gère la session de classe
    // maintenant ; cet écran se concentre sur la recherche/attribution
    // de succès (voir sa propre note de tête, point 1-4).

    // ---------- Liste des succès ----------
    const selectSucces = document.getElementById('kbpSucces');
    SUCCES_DISPONIBLES.forEach(function (s) {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = s.nom;
      selectSucces.appendChild(opt);
    });

    function appliquerDefautsSucces() {
      const s = SUCCES_DISPONIBLES.find(function (x) { return x.id === selectSucces.value; });
      if (!s) return;
      document.getElementById('kbpPiasses').value = s.piasses;
      document.getElementById('kbpPointsBonis').value = s.pointsBonis;
    }
    selectSucces.addEventListener('change', appliquerDefautsSucces);
    if (SUCCES_DISPONIBLES.length > 0) appliquerDefautsSucces();

    // ---------- Recherche + sélection (0, 1, ou plusieurs profils) ----------
    // Panier cumulatif de profils sélectionnés — jamais un seul objet,
    // même quand il n'y en a qu'un, pour que l'attribution n'ait qu'un
    // seul chemin de code (une boucle) au lieu de deux. 🆕 Persiste
    // maintenant à travers plusieurs recherches successives (14-08-2026)
    // — voir ajouterAuPanier() ; n'est vidé que par un retrait manuel
    // (bouton "Retirer" sur une fiche) ou en quittant l'écran.
    let eleveSelection = [];
    const champCourriel = document.getElementById('kbpCourriel');
    const messageRecherche = document.getElementById('kbpMessageRecherche');
    const sectionEleve = document.getElementById('kbpSectionEleve');
    const sectionChoix = document.getElementById('kbpSectionChoix');
    const listeChoix = document.getElementById('kbpListeChoix');
    const fichesEleves = document.getElementById('kbpFichesEleves');
    const btnChercher = document.getElementById('kbpBtnChercher');
    const btnConfirmerChoix = document.getElementById('kbpBtnConfirmerChoix');

    // Ajoute des profils au panier existant (jamais un remplacement) —
    // déduplication par id, pour qu'une recherche répétée du même
    // courriel (ou un même élève retrouvé via deux recherches) ne crée
    // jamais de doublon dans le panier. Retourne le nombre de profils
    // réellement ajoutés (utile pour distinguer « déjà dans le panier »
    // d'un vrai ajout dans le message affiché au prof).
    function ajouterAuPanier(profils) {
      let ajoutes = 0;
      profils.forEach(function (p) {
        if (!eleveSelection.some(function (el) { return el.id === p.id; })) {
          eleveSelection.push(p);
          ajoutes++;
          chargerAbonnement(p.id);          // 🆕 abonnement / assistance en ligne de cet élève
          chargerAbandons(p.id);            // 🆕 abandons de l'épreuve
        }
      });
      return ajoutes;
    }

    async function chercherEleve() {
      const courriel = champCourriel.value.trim();
      messageRecherche.textContent = '';
      messageRecherche.className = 'kbp-message';
      sectionChoix.classList.add('kbp-section-cachee');
      // 🆕 Panier cumulatif (14-08-2026) : eleveSelection n'est PLUS
      // vidé ici — chaque recherche s'ajoute au panier existant plutôt
      // que de l'écraser. sectionEleve reste affichée si le panier
      // contient déjà des profils d'une recherche précédente.
      if (!courriel) {
        messageRecherche.textContent = 'Entre un courriel d\u2019abord.';
        messageRecherche.classList.add('kbp-message-erreur');
        return;
      }
      btnChercher.disabled = true;
      btnChercher.textContent = 'Recherche\u2026';
      try {
        const { data, error } = await client.rpc('lier_eleve_par_courriel', { p_courriel_eleve: courriel });
        if (error) {
          messageRecherche.textContent = 'Erreur de recherche \u2014 r\u00e9essaie.';
          messageRecherche.classList.add('kbp-message-erreur');
          return;
        }
        const profils = data || [];
        if (profils.length === 0) {
          messageRecherche.textContent = '\u00c9l\u00e8ve introuvable pour ce courriel.';
          messageRecherche.classList.add('kbp-message-erreur');
        } else if (profils.length === 1) {
          // Un seul profil : ajout direct au panier, aucun clic de plus.
          const ajoutes = ajouterAuPanier(profils);
          rendreFichesEleves();
          sectionEleve.classList.remove('kbp-section-cachee');
          champCourriel.value = '';
          champCourriel.focus();
          if (ajoutes === 0) {
            messageRecherche.textContent = 'D\u00e9j\u00e0 dans la s\u00e9lection.';
          }
        } else {
          // Plusieurs profils (parent, plusieurs enfants) : cases à
          // cocher — toutes décochées par défaut, le prof choisit qui
          // reçoit l'attribution (un seul enfant, ou les deux à la fois).
          // Le panier existant (d'une recherche précédente) n'est pas
          // touché tant que le prof n'a pas confirmé ce nouveau choix.
          rendreListeChoix(profils);
          sectionChoix.classList.remove('kbp-section-cachee');
        }
      } catch (e) {
        console.warn('professeur.js : chercherEleve a \u00e9chou\u00e9.', e);
        messageRecherche.textContent = 'Erreur de recherche \u2014 r\u00e9essaie.';
        messageRecherche.classList.add('kbp-message-erreur');
      } finally {
        btnChercher.disabled = false;
        btnChercher.textContent = 'Chercher';
      }
    }
    btnChercher.addEventListener('click', chercherEleve);
    champCourriel.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') chercherEleve();
    });

    // Formatte une date ISO en jj/mm/aaaa, sobrement — assez pour
    // distinguer deux profils du même prénom (« créé le 12/03/2026 »),
    // pas une horloge précise dont personne n'a besoin ici.
    function formaterDate(iso) {
      if (!iso) return '';
      const d = new Date(iso);
      if (isNaN(d)) return '';
      return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear();
    }

    function rendreListeChoix(profils) {
      listeChoix.innerHTML = '';
      profils.forEach(function (p, i) {
        const idCase = 'kbpChoix' + i;
        const item = document.createElement('label');
        item.className = 'kbp-choix-item';
        item.setAttribute('for', idCase);
        item.innerHTML =
          '<input type="checkbox" id="' + idCase + '" class="kbp-choix-case" data-index="' + i + '">' +
          '<span class="kbp-choix-texte">' +
            '<span class="kbp-choix-nom">' + echapper(p.prenom || 'Sans pr\u00e9nom') + '</span>' +
            '<span class="kbp-choix-detail">cr\u00e9\u00e9 le ' + formaterDate(p.cree_le) + ' \u00b7 niveau ' + (p.niveau != null ? p.niveau : '\u2014') + '</span>' +
          '</span>';
        listeChoix.appendChild(item);
      });
      // Stocké sur l'élément pour que btnConfirmerChoix retrouve les
      // profils correspondant aux cases cochées sans dépendance externe.
      listeChoix._profils = profils;
    }

    btnConfirmerChoix.addEventListener('click', function () {
      const profils = listeChoix._profils || [];
      const cases = listeChoix.querySelectorAll('.kbp-choix-case:checked');
      if (cases.length === 0) {
        messageRecherche.textContent = 'Coche au moins un profil.';
        messageRecherche.classList.add('kbp-message-erreur');
        return;
      }
      const choisis = Array.prototype.map.call(cases, function (c) {
        return profils[parseInt(c.dataset.index, 10)];
      });
      // 🆕 Panier cumulatif : ajoute au panier existant plutôt que de
      // l'écraser (même logique que le cas "un seul profil" ci-dessus).
      ajouterAuPanier(choisis);
      messageRecherche.textContent = '';
      rendreFichesEleves();
      sectionChoix.classList.add('kbp-section-cachee');
      sectionEleve.classList.remove('kbp-section-cachee');
      champCourriel.value = '';
      champCourriel.focus();
    });

    // Affiche une petite fiche par profil du panier (nom + solde), avec
    // un bouton "Retirer" pour corriger une erreur de sélection sans
    // devoir tout recommencer — plusieurs cartes empilées si panier à
    // plusieurs profils, une seule sinon.
    // 🆕 Résultats d'épreuve : cache par profil (lecture à la demande, jamais en tâche de fond) + profils dont le panneau est ouvert.
    const epreuvesParEleve = {};     // id → { etat: 'chargement' | 'erreur' | 'ok', lignes: [...] }
    const panneauxOuverts = {};      // id → true

    function htmlEpreuve(el, ep) {
      const titre = EPREUVES[ep.epreuve_id] || ep.epreuve_id;
      const liste = Array.isArray(ep.resultats) ? ep.resultats : [];
      const b = ep.bilan || {};
      const puces = ['ok', 'presque', 'partiel', 'non', 'libre', 'passe'].filter(function (k) { return b[k]; }).map(function (k) {
        return '<span class="kbp-puce kbp-puce-' + STATUTS[k][1] + '">' + b[k] + ' ' + echapper(STATUTS[k][0].split(' (')[0].toLowerCase()) + '</span>';
      }).join('');
      const questions = liste.map(function (r, i) {
        const st = STATUTS[r.statut] || [r.statut || '?', 'libre'];
        const attendu = (r.statut === 'non' || r.statut === 'partiel') && r.attendu ? '<p class="kbp-q-attendu">Attendu : ' + echapper(texteAttendu(r.attendu)) + '</p>' : '';
        const essais = r.essais > 1 ? ' \u00b7 ' + r.essais + ' essais' : '';
        return '<div class="kbp-question kbp-question-' + st[1] + '">' +
          '<p class="kbp-q-entete"><span class="kbp-q-type">' + echapper(TYPES[r.type] || r.type || '') + '</span><span class="kbp-q-statut">' + echapper(st[0]) + echapper(essais) + '</span></p>' +
          '<p class="kbp-q-texte">' + echapper(r.question) + '</p>' +
          '<p class="kbp-q-reponse">' + (r.reponse ? echapper(r.reponse) : '<em>\u2014</em>') + '</p>' + attendu +
          '<button type="button" class="kbp-bouton-copier" data-eleve-id="' + el.id + '" data-epreuve="' + echapper(ep.epreuve_id) + '" data-q="' + i + '">Copier</button>' +
        '</div>';
      }).join('');
      return '<div class="kbp-epreuve" data-epreuve="' + echapper(ep.epreuve_id) + '">' +
        '<p class="kbp-epreuve-titre">' + echapper(titre) + '</p>' +
        '<p class="kbp-epreuve-meta">Termin\u00e9e le ' + formaterDate(ep.termine_le) + ' \u00b7 passation n\u00b0 ' + (ep.passations || 1) + (ep.bilan && ep.bilan.taux != null ? ' \u00b7 \u00e9valuation du Lecteur\u00a0: ' + echapper(String(ep.bilan.taux)) + '\u00a0%' : '') + (ep.bilan && ep.bilan.version ? ' \u00b7 contenu v' + echapper(String(ep.bilan.version)) : '') + '</p>' +
        (puces ? '<div class="kbp-puces">' + puces + '</div>' : '') +
        questions +
        '<button type="button" class="kbp-bouton-copier kbp-copier-tout" data-eleve-id="' + el.id + '" data-epreuve="' + echapper(ep.epreuve_id) + '" data-q="tout">Tout copier</button>' +
        '<label class="kbp-etiquette" for="kbpCom-' + el.id + '-' + echapper(ep.epreuve_id) + '">Commentaire du professeur</label>' +
        '<textarea id="kbpCom-' + el.id + '-' + echapper(ep.epreuve_id) + '" class="kbp-champ kbp-champ-note kbp-commentaire" rows="2" maxlength="2000" data-eleve-id="' + el.id + '" data-epreuve="' + echapper(ep.epreuve_id) + '">' + echapper(ep.commentaire_prof || '') + '</textarea>' +
        '<button type="button" class="kbp-bouton-action kbp-bouton-commenter" data-eleve-id="' + el.id + '" data-epreuve="' + echapper(ep.epreuve_id) + '">Enregistrer le commentaire</button>' +
        '<p class="kbp-message kbp-message-com"></p>' +
      '</div>';
    }

    function htmlResultats(el) {
      if (!panneauxOuverts[el.id]) return '';
      const c = epreuvesParEleve[el.id];
      let corps;
      if (!c || c.etat === 'chargement') corps = '<p class="kbp-message">Chargement\u2026</p>';
      else if (c.etat === 'erreur') corps = '<p class="kbp-message kbp-message-erreur">Lecture impossible \u2014 r\u00e9essaie.</p>';
      else if (c.lignes.length === 0) corps = '<p class="kbp-message">Aucune \u00e9preuve termin\u00e9e pour l\u2019instant.</p>';
      else corps = c.lignes.map(function (ep) { return htmlEpreuve(el, ep); }).join('');
      return '<div class="kbp-resultats">' + corps + '</div>';
    }

    function rendreFichesEleves() {
      fichesEleves.innerHTML = eleveSelection.map(function (el) {
        const nom = echapper(el.prenom || 'Sans pr\u00e9nom');
        return '<div class="kbp-fiche-eleve" data-eleve-id="' + el.id + '">' +
          '<div class="kbp-fiche-entete">' +
            '<p class="kbp-fiche-nom">' + nom + '</p>' +
            '<button type="button" class="kbp-fiche-retirer" data-eleve-id="' + el.id + '" aria-label="Retirer ' + nom + ' de la s\u00e9lection">&times;</button>' +
          '</div>' +
          '<p class="kbp-fiche-detail">Niveau ' + (el.niveau != null ? el.niveau : '\u2014') +
            ' \u00b7 ' + (el.piasses != null ? el.piasses : 0) + ' P$' +
            ' \u00b7 ' + (el.points_bonis != null ? el.points_bonis : 0) + ' PB</p>' +
          '<button type="button" class="kbp-bouton-resultats" data-eleve-id="' + el.id + '" aria-expanded="' + (panneauxOuverts[el.id] ? 'true' : 'false') + '">' + (panneauxOuverts[el.id] ? 'Masquer les r\u00e9sultats' : 'R\u00e9sultats des \u00e9preuves') + '</button>' +
          htmlResultats(el) +
          htmlAbonnement(el) +
        '</div>';
      }).join('');
    }

    async function chargerResultats(id) {
      epreuvesParEleve[id] = { etat: 'chargement', lignes: [] };
      rendreFichesEleves();
      try {
        const { data, error } = await client.rpc('lire_epreuves_enseignant', { p_eleve_id: id });
        epreuvesParEleve[id] = error ? { etat: 'erreur', lignes: [] } : { etat: 'ok', lignes: data || [] };
        if (error) console.warn('professeur.js : lecture des \u00e9preuves refus\u00e9e.', error);
      } catch (e) {
        console.warn('professeur.js : lecture des \u00e9preuves a \u00e9chou\u00e9.', e);
        epreuvesParEleve[id] = { etat: 'erreur', lignes: [] };
      }
      rendreFichesEleves();
    }

    function texteQuestion(r) {
      const st = (STATUTS[r.statut] || [r.statut || ''])[0];
      return 'Question : ' + (r.question || '') + '\nR\u00e9ponse : ' + (r.reponse || '') + (r.statut && r.statut !== 'libre' ? '\n(' + st + ')' : '');
    }

    // Un seul écouteur délégué sur le conteneur des fiches plutôt qu'un
    // par bouton "Retirer" — rendreFichesEleves() réécrit tout le HTML
    // à chaque changement du panier (attribution, ajout), donc des
    // écouteurs individuels seraient reperdus à chaque rendu.
    async function surClicFiches(e) {
      // 🆕 abonnement : enregistrer / ajouter des heures données
      const btnAbo = e.target.closest('.kbp-abo-enregistrer');
      if (btnAbo) { enregistrerAbonnement(btnAbo.dataset.eleveId, btnAbo.closest('.kbp-abo')); return; }
      const btnSeance = e.target.closest('.kbp-abo-seance');
      if (btnSeance) { ajouterSeance(btnSeance.dataset.eleveId, btnSeance.closest('.kbp-abo')); return; }
      // 🆕 bouton « Résultats des épreuves » (ouvre / referme, lit à la première ouverture)
      const btnRes = e.target.closest('.kbp-bouton-resultats');
      if (btnRes) {
        const idR = btnRes.dataset.eleveId;
        panneauxOuverts[idR] = !panneauxOuverts[idR];
        if (panneauxOuverts[idR] && !epreuvesParEleve[idR]) { chargerResultats(idR); } else { rendreFichesEleves(); }
        return;
      }
      // 🆕 « Copier » (une question) / « Tout copier »
      const btnCopie = e.target.closest('.kbp-bouton-copier');
      if (btnCopie) {
        const c = epreuvesParEleve[btnCopie.dataset.eleveId];
        const ep = c && c.lignes.find(function (x) { return x.epreuve_id === btnCopie.dataset.epreuve; });
        if (!ep) return;
        const liste = Array.isArray(ep.resultats) ? ep.resultats : [];
        const eleve = eleveSelection.find(function (x) { return x.id === btnCopie.dataset.eleveId; });
        const texte = btnCopie.dataset.q === 'tout'
          ? (eleve && eleve.prenom ? eleve.prenom + ' \u2014 ' : '') + (EPREUVES[ep.epreuve_id] || ep.epreuve_id) + '\n\n' + liste.map(texteQuestion).join('\n\n')
          : texteQuestion(liste[parseInt(btnCopie.dataset.q, 10)] || {});
        const avant = btnCopie.textContent;
        try { await copierTexte(texte); btnCopie.textContent = 'Copi\u00e9 \u2713'; } catch (err) { btnCopie.textContent = 'Copie impossible'; }
        setTimeout(function () { btnCopie.textContent = avant; }, 1600);
        return;
      }
      // 🆕 commentaire du professeur
      const btnCom = e.target.closest('.kbp-bouton-commenter');
      if (btnCom) {
        const zone = btnCom.closest('.kbp-epreuve');
        const champ = zone.querySelector('.kbp-commentaire');
        const msg = zone.querySelector('.kbp-message-com');
        btnCom.disabled = true; msg.className = 'kbp-message kbp-message-com'; msg.textContent = '';
        try {
          const { data, error } = await client.rpc('commenter_epreuve', { p_eleve_id: btnCom.dataset.eleveId, p_epreuve_id: btnCom.dataset.epreuve, p_commentaire: champ.value });
          if (error || !data) { msg.textContent = 'Enregistrement impossible \u2014 r\u00e9essaie.'; msg.classList.add('kbp-message-erreur'); }
          else {
            const c = epreuvesParEleve[btnCom.dataset.eleveId];
            const ep = c && c.lignes.find(function (x) { return x.epreuve_id === btnCom.dataset.epreuve; });
            if (ep) ep.commentaire_prof = champ.value.trim() || null;
            msg.textContent = 'Commentaire enregistr\u00e9 \u2713'; msg.classList.add('kbp-message-succes');
          }
        } catch (err) { msg.textContent = 'Enregistrement impossible \u2014 r\u00e9essaie.'; msg.classList.add('kbp-message-erreur'); }
        btnCom.disabled = false;
        return;
      }
      const btn = e.target.closest('.kbp-fiche-retirer');
      if (!btn) return;
      const id = btn.dataset.eleveId;
      eleveSelection = eleveSelection.filter(function (el) { return el.id !== id; });
      delete epreuvesParEleve[id]; delete panneauxOuverts[id];
      rendreFichesEleves();
      if (eleveSelection.length === 0) {
        sectionEleve.classList.add('kbp-section-cachee');
      }
    }
    fichesEleves.addEventListener('click', surClicFiches);
    // 🆕 suggestion de durée : 20 h → 22 semaines (≈ +10 %), tant que le professeur n'a pas touché au champ « semaines »
    fichesEleves.addEventListener('input', function (e) {
      const h = e.target.closest('.kbp-abo-heures'); if (h) {
        const sem = h.closest('.kbp-abo').querySelector('.kbp-abo-semaines');
        if (sem && !sem.dataset.touche) { const v = parseFloat(h.value); sem.value = v > 0 ? Math.ceil(v * 1.1) : ''; }
      }
      const sm = e.target.closest('.kbp-abo-semaines'); if (sm) sm.dataset.touche = '1';
    });

    // ---------- 🆕 ABONNEMENT (heures + durée de validité de l'assistance en ligne) ----------
    const abandonsParEleve = {};     // id → { nombre, derniers: [{ cree_le, motif, repondues, total }] } (abandons de l'épreuve, 🆕 08-12-2026)
    const abonnementParEleve = {};   // id → { etat: 'chargement'|'ok'|'erreur', abo: {...}|null, msg }
    function htmlAbonnement(el) {
      const c = abonnementParEleve[el.id];
      let etat;
      if (!c || c.etat === 'chargement') etat = 'Abonnement\u2026';
      else if (c.etat === 'erreur') etat = 'Abonnement illisible \u2014 la fonction serveur est-elle installée ?';
      else if (!c.abo) etat = 'Aucun abonnement : l\u2019assistance en ligne est inactive pour cet \u00e9l\u00e8ve.';
      else {
        const a = c.abo; const reste = Math.max(0, (parseFloat(a.heures_total) || 0) - (parseFloat(a.heures_utilisees) || 0));
        const jusqu = formaterDate(a.valide_jusqu_au);
        etat = (a.actif ? 'Assistance active' : 'Assistance expir\u00e9e') + ' jusqu\u2019au ' + jusqu + ' \u00b7 ' + reste + ' h restantes sur ' + a.heures_total + ' h';
      }
      return '<div class="kbp-abo">' +
        '<p class="kbp-abo-titre">Abonnement</p>' +
        '<p class="kbp-fiche-detail">' + echapper(etat) + '</p>' +
        htmlAbandons(el.id) +
        '<div class="kbp-ligne-valeurs">' +
          '<label class="kbp-etiquette-inline">Heures <input type="number" class="kbp-champ-court kbp-abo-heures" min="1" step="0.5"></label>' +
          '<label class="kbp-etiquette-inline">Semaines <input type="number" class="kbp-champ-court kbp-abo-semaines" min="1" step="1"></label>' +
        '</div>' +
        '<button type="button" class="kbp-bouton-resultats kbp-abo-enregistrer" data-eleve-id="' + el.id + '">Enregistrer l\u2019abonnement</button>' +
        '<div class="kbp-ligne-valeurs">' +
          '<label class="kbp-etiquette-inline">Heures donn\u00e9es <input type="number" class="kbp-champ-court kbp-abo-donnees" min="0.5" step="0.5"></label>' +
        '</div>' +
        '<button type="button" class="kbp-bouton-resultats kbp-abo-seance" data-eleve-id="' + el.id + '">Ajouter aux heures donn\u00e9es</button>' +
        '<p class="kbp-message' + (c && c.msgErreur ? ' kbp-message-erreur' : (c && c.msg ? ' kbp-message-succes' : '')) + '">' + echapper((c && (c.msg || c.msgErreur)) || '') + '</p>' +
      '</div>';
    }
    function htmlAbandons(id) {
      const a = abandonsParEleve[id];
      if (!a || !(a.nombre > 0)) return '';
      const d = a.derniers && a.derniers[0];
      const detail = d ? ' (dernier le ' + formaterDate(d.cree_le) + ' \u2014 ' + (d.motif === 'fermeture' ? 'page ferm\u00e9e en cours d\u2019\u00e9preuve' : (d.repondues || 0) + '/' + (d.total || '?') + ' r\u00e9ponses donn\u00e9es') + ')' : '';
      return '<p class="kbp-fiche-detail kbp-abandons">Abandons de l\u2019\u00e9preuve : ' + a.nombre + echapper(detail) + '</p>';
    }
    async function chargerAbandons(id) {
      try {
        const { data, error } = await client.rpc('lire_abandons_enseignant', { p_eleve_id: id });
        if (error || !data) return;
        abandonsParEleve[id] = data; rendreFichesEleves();
      } catch (e) { /* fonction serveur absente : on n'affiche rien */ }
    }
    async function chargerAbonnement(id) {
      abonnementParEleve[id] = { etat: 'chargement', abo: null };
      try {
        const { data, error } = await client.rpc('lire_abonnement_enseignant', { p_eleve_id: id });
        abonnementParEleve[id] = error ? { etat: 'erreur', abo: null } : { etat: 'ok', abo: data && data.heures_total != null ? data : null };
        if (error) console.warn('professeur.js : lecture de l\u2019abonnement refus\u00e9e.', error);
      } catch (e) { abonnementParEleve[id] = { etat: 'erreur', abo: null }; }
      rendreFichesEleves();
    }
    async function enregistrerAbonnement(id, bloc) {
      const h = parseFloat(bloc.querySelector('.kbp-abo-heures').value);
      const sem = parseInt(bloc.querySelector('.kbp-abo-semaines').value, 10);
      const c = abonnementParEleve[id] || (abonnementParEleve[id] = { etat: 'ok', abo: null });
      if (!(h > 0) || !(sem > 0)) { c.msg = ''; c.msgErreur = 'Entre les heures et le nombre de semaines.'; rendreFichesEleves(); return; }
      try {
        const { data, error } = await client.rpc('definir_abonnement', { p_eleve_id: id, p_heures: h, p_semaines: sem });
        if (error || !data) { c.msg = ''; c.msgErreur = 'Enregistrement impossible \u2014 r\u00e9essaie.'; rendreFichesEleves(); return; }
      } catch (e) { c.msg = ''; c.msgErreur = 'Enregistrement impossible \u2014 r\u00e9essaie.'; rendreFichesEleves(); return; }
      await chargerAbonnement(id);
      abonnementParEleve[id].msg = 'Abonnement enregistr\u00e9 \u2713'; rendreFichesEleves();
      chargerEleves();
    }
    async function ajouterSeance(id, bloc) {
      const h = parseFloat(bloc.querySelector('.kbp-abo-donnees').value);
      const c = abonnementParEleve[id] || (abonnementParEleve[id] = { etat: 'ok', abo: null });
      if (!(h > 0)) { c.msg = ''; c.msgErreur = 'Entre un nombre d\u2019heures.'; rendreFichesEleves(); return; }
      try {
        const { data, error } = await client.rpc('consommer_heures_abonnement', { p_eleve_id: id, p_heures: h });
        if (error || !data) { c.msg = ''; c.msgErreur = 'Ajout impossible \u2014 aucun abonnement ?'; rendreFichesEleves(); return; }
      } catch (e) { c.msg = ''; c.msgErreur = 'Ajout impossible \u2014 r\u00e9essaie.'; rendreFichesEleves(); return; }
      await chargerAbonnement(id);
      abonnementParEleve[id].msg = 'Heures ajout\u00e9es \u2713'; rendreFichesEleves();
      chargerEleves();
    }

    // ---------- 🆕 DEMANDES DE VALIDATION (réponses d'épreuve que l'élève veut faire certifier) ----------
    const listeDemandes = document.getElementById('kbpListeDemandes');
    const messageDemandes = document.getElementById('kbpMessageDemandes');
    const badgeDemandes = document.getElementById('kbpBadgeDemandes');
    let demandes = [];               // [{ id, eleve_id, prenom, epreuve_id, resultats, bilan, demandee_le, ... }]
    const demandesOuvertes = {};     // id → true
    function rendreDemandes() {
      badgeDemandes.textContent = demandes.length ? String(demandes.length) : '';
      badgeDemandes.classList.toggle('kbp-section-cachee', !demandes.length);
      if (!demandes.length) { listeDemandes.innerHTML = ''; return; }
      listeDemandes.innerHTML = demandes.map(function (d) {
        const ouverte = !!demandesOuvertes[d.id];
        const el = { id: d.eleve_id, prenom: d.prenom };
        let corps = '';
        if (ouverte) {
          const ep = { epreuve_id: d.epreuve_id, resultats: d.resultats, bilan: d.bilan, termine_le: d.demandee_le, passations: 1, commentaire_prof: null };
          epreuvesParEleve[d.eleve_id] = { etat: 'ok', lignes: [ep] };          // pour « Copier » et « Commentaire » (gestionnaire partagé)
          corps = htmlEpreuve(el, ep) +
            '<button type="button" class="kbp-bouton-action kbp-bouton-valider" data-demande-id="' + d.id + '">Valider ces r\u00e9ponses</button>' +
            '<p class="kbp-message kbp-message-valid"></p>';
        }
        return '<div class="kbp-fiche-eleve" data-demande-id="' + d.id + '">' +
          '<div class="kbp-fiche-entete"><p class="kbp-fiche-nom">' + echapper(d.prenom || 'Sans pr\u00e9nom') + '</p></div>' +
          '<p class="kbp-fiche-detail">' + echapper(EPREUVES[d.epreuve_id] || d.epreuve_id) + ' \u00b7 demand\u00e9e le ' + formaterDate(d.demandee_le) + '</p>' +
          '<button type="button" class="kbp-bouton-resultats kbp-bouton-voir-demande" data-demande-id="' + d.id + '" aria-expanded="' + (ouverte ? 'true' : 'false') + '">' + (ouverte ? 'Masquer les r\u00e9ponses' : 'Lire les r\u00e9ponses') + '</button>' +
          (ouverte ? '<div class="kbp-resultats">' + corps + '</div>' : '') +
        '</div>';
      }).join('');
    }
    async function chargerDemandes() {
      messageDemandes.textContent = '';
      try {
        const { data, error } = await client.rpc('lire_demandes_enseignant');
        if (error) { demandes = []; rendreDemandes(); console.info('professeur.js : demandes de validation indisponibles (fonction serveur absente ?).', error.message || error); return; }
        demandes = Array.isArray(data) ? data : [];
        if (!demandes.length) messageDemandes.textContent = 'Aucune demande en attente.';
        rendreDemandes();
      } catch (e) { demandes = []; rendreDemandes(); }
    }
    async function surClicDemandes(e) {
      const voir = e.target.closest('.kbp-bouton-voir-demande');
      if (voir) { demandesOuvertes[voir.dataset.demandeId] = !demandesOuvertes[voir.dataset.demandeId]; rendreDemandes(); return; }
      const val = e.target.closest('.kbp-bouton-valider');
      if (val) {
        const id = val.dataset.demandeId; const carte = val.closest('.kbp-fiche-eleve');
        const champ = carte.querySelector('.kbp-commentaire'); const msg = carte.querySelector('.kbp-message-valid');
        val.disabled = true; msg.className = 'kbp-message kbp-message-valid'; msg.textContent = '';
        try {
          const { data, error } = await client.rpc('valider_demande_epreuve', { p_demande_id: id, p_commentaire: champ ? champ.value : '' });
          if (error || !data) { msg.textContent = 'Validation impossible \u2014 r\u00e9essaie.'; msg.classList.add('kbp-message-erreur'); val.disabled = false; return; }
          demandes = demandes.filter(function (d) { return String(d.id) !== String(id); }); delete demandesOuvertes[id];
          messageDemandes.textContent = 'R\u00e9ponses valid\u00e9es \u2713'; messageDemandes.className = 'kbp-message kbp-message-succes';
          rendreDemandes();
          chargerEleves();
        } catch (err) { msg.textContent = 'Validation impossible \u2014 r\u00e9essaie.'; msg.classList.add('kbp-message-erreur'); val.disabled = false; }
        return;
      }
      surClicFiches(e);          // « Copier », « Tout copier », « Enregistrer le commentaire » : mêmes gestionnaires que les fiches élèves
    }
    listeDemandes.addEventListener('click', surClicDemandes);
    chargerDemandes();

    // ---------- 🆕 SIGNALEMENTS (08-12-2026) : réponses à accepter, enregistrements qui ne correspondent pas ----------
    // Envoyés par les élèves avec une assistance active (RPC envoyer_signalement). Rien ne change tout seul : toi seul ajoutes une variante à la liste acceptée (liste fermée).
    const listeSignalements = document.getElementById('kbpListeSignalements');
    const messageSignalements = document.getElementById('kbpMessageSignalements');
    const badgeSignalements = document.getElementById('kbpBadgeSignalements');
    const TYPES_SIGNALEMENT = { reponse: 'R\u00e9ponse \u00e0 accepter', enregistrement: 'Enregistrement qui ne correspond pas', autre: 'Autre' };
    let signalements = [];
    function rendreSignalements() {
      badgeSignalements.textContent = signalements.length ? String(signalements.length) : '';
      badgeSignalements.classList.toggle('kbp-section-cachee', !signalements.length);
      if (!signalements.length) { listeSignalements.innerHTML = ''; return; }
      listeSignalements.innerHTML = signalements.map(function (s) {
        return '<div class="kbp-fiche-eleve" data-signalement-id="' + s.id + '">' +
          '<div class="kbp-fiche-entete"><p class="kbp-fiche-nom">' + echapper(s.prenom || 'Sans pr\u00e9nom') + '</p></div>' +
          '<p class="kbp-fiche-detail">' + echapper(TYPES_SIGNALEMENT[s.type] || s.type) + ' \u00b7 ' + echapper(EPREUVES[s.epreuve_id] || s.epreuve_id) + ' \u00b7 ' + echapper(formaterDate(s.cree_le)) + (s.langue ? ' \u00b7 ' + echapper(s.langue) : '') + '</p>' +
          (s.question ? '<p class="kbp-q-texte">' + echapper(s.question) + '</p>' : '') +
          '<p class="kbp-q-reponse">' + echapper(s.reponse || '(r\u00e9ponse vide)') + '</p>' +
          (s.attendu ? '<p class="kbp-q-attendu">Attendu : ' + echapper(s.attendu) + '</p>' : '') +
          (s.message ? '<p class="kbp-fiche-detail">\u00ab ' + echapper(s.message) + ' \u00bb</p>' : '') +
          '<input type="text" class="kbp-champ kbp-signalement-note" maxlength="300" placeholder="Note pour toi (facultatif)">' +
          '<button type="button" class="kbp-bouton-resultats kbp-signalement-traite" data-signalement-id="' + s.id + '">Marquer comme trait\u00e9</button>' +
          '<p class="kbp-message kbp-message-signalement"></p>' +
        '</div>';
      }).join('');
    }
    async function chargerSignalements() {
      messageSignalements.textContent = '';
      try {
        const { data, error } = await client.rpc('lire_signalements_enseignant');
        if (error) { signalements = []; rendreSignalements(); console.info('professeur.js : signalements indisponibles.', error.message || error); return; }
        signalements = Array.isArray(data) ? data : [];
        if (!signalements.length) messageSignalements.textContent = 'Aucun signalement en attente.';
        rendreSignalements();
      } catch (e) { signalements = []; rendreSignalements(); }
    }
    listeSignalements.addEventListener('click', async function (e) {
      const b = e.target.closest('.kbp-signalement-traite'); if (!b) return;
      const carte = b.closest('.kbp-fiche-eleve'); const msg = carte.querySelector('.kbp-message-signalement'); const note = carte.querySelector('.kbp-signalement-note');
      b.disabled = true; msg.className = 'kbp-message kbp-message-signalement'; msg.textContent = '';
      try {
        const { data, error } = await client.rpc('traiter_signalement', { p_id: b.dataset.signalementId, p_note: note ? note.value : '' });
        if (error || !data) { msg.textContent = 'Impossible \u2014 r\u00e9essaie.'; msg.classList.add('kbp-message-erreur'); b.disabled = false; return; }
        signalements = signalements.filter(function (s) { return String(s.id) !== String(b.dataset.signalementId); });
        messageSignalements.className = 'kbp-message kbp-message-succes'; messageSignalements.textContent = 'Signalement trait\u00e9 \u2713';
        rendreSignalements();
      } catch (err) { msg.textContent = 'Impossible \u2014 r\u00e9essaie.'; msg.classList.add('kbp-message-erreur'); b.disabled = false; }
    });
    chargerSignalements();

    // ---------- 🆕 MES ÉLÈVES (08-12-2026) : tous les élèves liés à ce professeur, avec l'état de leur abonnement ----------
    // RPC lire_eleves_enseignant. « Ouvrir la fiche » ajoute l'élève au panier (même fiche : résultats, abonnement, attribution).
    const listeMesEleves = document.getElementById('kbpListeMesEleves');
    const messageMesEleves = document.getElementById('kbpMessageMesEleves');
    const badgeEleves = document.getElementById('kbpBadgeEleves');
    const filtreEleves = document.getElementById('kbpFiltreEleves');
    let mesEleves = [];
    function puceAbonnement(e) {
      if (e.abonnement === 'actif') {
        const reste = Math.max(0, (parseFloat(e.heures_total) || 0) - (parseFloat(e.heures_utilisees) || 0));
        return '<span class="kbp-puce kbp-puce-ok">Actif jusqu\u2019au ' + echapper(formaterDate(e.valide_jusqu_au)) + ' \u00b7 ' + reste + ' h</span>';
      }
      if (e.abonnement === 'expire') return '<span class="kbp-puce kbp-puce-non">Expir\u00e9 le ' + echapper(formaterDate(e.valide_jusqu_au)) + '</span>';
      return '<span class="kbp-puce">Sans abonnement</span>';
    }
    function rendreMesEleves() {
      const f = filtreEleves.value;
      const vus = mesEleves.filter(function (e) { return f === 'tous' || e.abonnement === f; });
      badgeEleves.textContent = mesEleves.length ? String(mesEleves.length) : '';
      badgeEleves.classList.toggle('kbp-section-cachee', !mesEleves.length);
      if (!mesEleves.length) { listeMesEleves.innerHTML = ''; return; }
      if (!vus.length) { listeMesEleves.innerHTML = '<p class="kbp-fiche-detail">Aucun \u00e9l\u00e8ve dans cette cat\u00e9gorie.</p>'; return; }
      listeMesEleves.innerHTML = vus.map(function (e) {
        const dem = parseInt(e.demandes_en_attente, 10) || 0;
        return '<div class="kbp-eleve-ligne">' +
          '<div class="kbp-eleve-infos">' +
            '<p class="kbp-fiche-nom">' + echapper(e.prenom || 'Sans pr\u00e9nom') + (dem ? ' <span class="kbp-badge-demandes">' + dem + '</span>' : '') + '</p>' +
            (e.courriel ? '<p class="kbp-fiche-detail">' + echapper(e.courriel) + '</p>' : '') +
            '<div class="kbp-puces">' + puceAbonnement(e) + '</div>' +
          '</div>' +
          '<button type="button" class="kbp-bouton-resultats kbp-bouton-ouvrir-eleve" data-eleve-id="' + e.id + '">Ouvrir la fiche</button>' +
        '</div>';
      }).join('');
    }
    async function chargerEleves() {
      messageMesEleves.textContent = '';
      try {
        const { data, error } = await client.rpc('lire_eleves_enseignant');
        if (error) { mesEleves = []; rendreMesEleves(); console.info('professeur.js : liste des \u00e9l\u00e8ves indisponible.', error.message || error); messageMesEleves.textContent = 'Liste des \u00e9l\u00e8ves indisponible.'; return; }
        mesEleves = Array.isArray(data) ? data : [];
        if (!mesEleves.length) messageMesEleves.textContent = 'Aucun \u00e9l\u00e8ve li\u00e9 pour l\u2019instant \u2014 cherche un courriel ci-dessous.';
        rendreMesEleves();
      } catch (e) { mesEleves = []; rendreMesEleves(); }
    }
    filtreEleves.addEventListener('change', rendreMesEleves);
    listeMesEleves.addEventListener('click', function (ev) {
      const b = ev.target.closest('.kbp-bouton-ouvrir-eleve');
      if (!b) return;
      const e = mesEleves.find(function (x) { return String(x.id) === b.dataset.eleveId; });
      if (!e) return;
      const ajoutes = ajouterAuPanier([{ id: e.id, prenom: e.prenom, niveau: e.niveau, piasses: e.piasses, points_bonis: e.points_bonis }]);
      rendreFichesEleves();
      sectionEleve.classList.remove('kbp-section-cachee');
      messageMesEleves.className = 'kbp-message' + (ajoutes ? ' kbp-message-succes' : '');
      messageMesEleves.textContent = ajoutes ? 'Fiche ajout\u00e9e \u00e0 la s\u00e9lection (plus bas).' : 'D\u00e9j\u00e0 dans la s\u00e9lection.';
      sectionEleve.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    chargerEleves();

    // ---------- Attribution (à tous les profils sélectionnés) ----------
    const btnAttribuer = document.getElementById('kbpBtnAttribuer');
    const messageAttribution = document.getElementById('kbpMessageAttribution');

    btnAttribuer.addEventListener('click', async function () {
      if (eleveSelection.length === 0) return;
      const succesId = selectSucces.value;
      const piasses = parseInt(document.getElementById('kbpPiasses').value, 10) || 0;
      const pointsBonis = parseInt(document.getElementById('kbpPointsBonis').value, 10) || 0;
      const note = document.getElementById('kbpNote').value.trim() || null;

      messageAttribution.textContent = '';
      messageAttribution.className = 'kbp-message';
      btnAttribuer.disabled = true;
      btnAttribuer.textContent = eleveSelection.length > 1 ? 'Attribution\u2026 (0/' + eleveSelection.length + ')' : 'Attribution\u2026';

      // Une attribution par profil sélectionné, en séquence (pas en
      // parallèle) — pour pouvoir afficher une vraie progression sur un
      // groupe (« 3/12 ») et éviter de saturer l'API si un jour une
      // classe entière est sélectionnée. Chaque échec individuel est
      // compté séparément : un profil qui échoue n'empêche pas les
      // suivants d'être traités.
      let reussites = 0;
      const echecs = [];
      for (let i = 0; i < eleveSelection.length; i++) {
        const el = eleveSelection[i];
        try {
          const { data, error } = await client.rpc('attribuer_recompense_enseignant', {
            p_eleve_id: el.id,
            p_succes_id: succesId,
            p_piasses: piasses,
            p_points_bonis: pointsBonis,
            p_note: note
          });
          if (error || !data) {
            echecs.push(el.prenom || el.id);
          } else {
            el.piasses = (el.piasses || 0) + piasses;
            el.points_bonis = (el.points_bonis || 0) + pointsBonis;
            reussites++;
          }
        } catch (e) {
          console.warn('professeur.js : attribution a \u00e9chou\u00e9 pour', el.id, e);
          echecs.push(el.prenom || el.id);
        }
        if (eleveSelection.length > 1) {
          btnAttribuer.textContent = 'Attribution\u2026 (' + (i + 1) + '/' + eleveSelection.length + ')';
        }
      }

      rendreFichesEleves();
      if (echecs.length === 0) {
        messageAttribution.textContent = reussites > 1
          ? 'Succ\u00e8s attribu\u00e9 \u00e0 ' + reussites + ' \u00e9l\u00e8ves \u2713'
          : 'Succ\u00e8s attribu\u00e9 \u2713';
        messageAttribution.classList.add('kbp-message-succes');
      } else if (reussites === 0) {
        messageAttribution.textContent = 'L\u2019attribution a \u00e9chou\u00e9 \u2014 r\u00e9essaie.';
        messageAttribution.classList.add('kbp-message-erreur');
      } else {
        messageAttribution.textContent = reussites + ' r\u00e9ussie(s), \u00e9chec pour : ' + echecs.join(', ');
        messageAttribution.classList.add('kbp-message-erreur');
      }
      btnAttribuer.disabled = false;
      btnAttribuer.textContent = 'Attribuer';
    });
  }

  window.KebBekProfesseur = { demarrerEcranProfesseur };
})();
