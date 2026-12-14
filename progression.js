// ============================================================
// progression.js — module partagé de progression élève
//
// Inclus par parcours.html, intro-bonomes.html, et toute future leçon
// (lecons/**/*.html) via :
//   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js"></script>
//   <script src="[chemin relatif vers la racine]/progression.js"></script>
// — le CDN Supabase doit être chargé AVANT ce fichier.
//
// Expose window.KebBekProgression = { ... } — une seule instance, un seul
// endroit où corriger la logique de compte/invité pour tout le site.
//
// Ce que ce module fait :
//   - Détecte session connectée (Supabase) vs invité (kebbek_invite).
//   - Charge/crée les profils élèves du compte (plusieurs profils par
//     courriel possibles — un parent avec plusieurs enfants, confirmé par
//     Raphaël dans COMPTES_ELEVES_v10).
//   - Lit et écrit la progression (chapitres complétés), compte ou local.
//   - Migre la progression invité → compte, une seule fois, juste après
//     la création d'un nouveau profil — jamais sur une reconnexion
//     normale (voir règle de fusion, COMPTES_ELEVES_v10 section 5).
//   - 🆕 v51/étape 3 : lit et écrit l'identité de l'élève (genre 'm'/'f'
//     + nationalité, code ISO alpha-2) — mécanisme introduit par la
//     Leçon 1 (exercices.js "choix_identite"), mais consommable par tout
//     futur contenu qui en a besoin. Même symétrie compte/invité que la
//     progression, migration séparée (migrerIdentiteInviteVersCompte),
//     à appeler juste après migrerProgressionInviteVersCompte().
//     ⚠️ Suppose une fonction SQL enregistrer_identite_eleve(p_eleve_id,
//     p_genre, p_nationalite) côté Supabase — voir schéma SQL fourni à
//     part. La colonne d'appartenance utilisée dans cette fonction pour
//     vérifier que l'élève appartient bien au compte courant (compte_id)
//     a été confirmée par introspection réelle du schéma (COMPTES_ELEVES) —
//     plus une hypothèse.
//
// Ce que ce module NE fait PAS (délibérément, hors scope pour l'instant) :
//   - Migrer le sac à dos (bloqué tant que son contenu n'est pas rattaché
//     à de vrais `objets` — voir COMPTES_ELEVES_v09/v10, "point ouvert").
//   - Décider qui affiche quoi à l'écran — ce module est un fournisseur de
//     données, pas une UI. Chaque page reste responsable de son affichage.
//
// CORRECTION (COMPTES_ELEVES_v11) : definirClient() et definirSession()
// existaient déjà dans le fichier mais n'étaient PAS exposées sur
// window.KebBekProgression — une page hôte qui possède déjà son propre
// client Supabase (index.html) n'avait donc aucun moyen réel de l'injecter
// ici malgré l'intention documentée ci-dessus. Corrigé : les deux
// fonctions sont maintenant dans l'objet exporté en bas de fichier.
//
// 🆕 AJOUT — séquence identité "Oui" (nom + genre + tranche d'âge,
// voir identite-eleve.js) :
//   - prenom : PAS ajouté ici. La colonne eleves.prenom est déjà
//     écrite via creerProfil(prenom) (RPC creer_profil existante) au
//     moment de la création du profil — ce module n'a donc rien de
//     nouveau à faire pour l'écrire côté compte. Il est cependant
//     ajouté à l'objet d'identité INVITÉ ci-dessous par simple
//     commodité (un seul objet local à lire/écrire pour tout ce que la
//     séquence "Oui" collecte d'un coup), et lu depuis eleves.prenom
//     côté compte dans lireIdentite() — ⚠️ SUPPOSE que cette colonne
//     s'appelle bien `prenom` (déduit de l'usage de creerProfil, pas
//     confirmé par introspection directe du schéma).
//   - adulte : booléen, tranche d'âge captée par le choix de
//     silhouette (garçon/homme/fille/femme). null = non renseigné
//     (profils existants, ou invité qui n'a pas encore répondu).
//     ⚠️ SUPPOSE que la colonne eleves.adulte existe (voir
//     bravo_schema_v07__PROPOSITION.sql fourni séparément — à exécuter
//     sur Supabase avant que ce module puisse réellement l'écrire) et
//     que enregistrer_identite_eleve accepte un p_adulte optionnel.
//   - Les deux nouveaux champs suivent exactement le même principe que
//     genre/nationalite déjà en place : passer `undefined` = "ne pas
//     modifier ce champ", pour ne jamais écraser une valeur déjà
//     enregistrée en modifiant seulement les autres.
// ============================================================

(function () {
  const URL_PROJET_SUPABASE = 'https://ehdaoljriwalakofitui.supabase.co';
  const CLE_ANON_SUPABASE = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVoZGFvbGpyaXdhbGFrb2ZpdHVpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM0OTUyNzYsImV4cCI6MjA5OTA3MTI3Nn0.Ha4lwEuBcAnj4xnjBVZc1dqV4GVzpHHSkp-4tbu1UZU';

  const CLE_INVITE_LOCALE = 'kebbek_invite';
  const CLE_PROGRESSION_INVITE = 'kebbek_progression_invite'; // { [chapitre_id]: true }
  // 🆕 Étendu pour la séquence identité "Oui" (prenom, adulte) — un seul
  // objet plutôt qu'une clé de plus par champ : prenom/genre/adulte sont
  // maintenant capturés ensemble, dans la même séquence, au même moment
  // (voir identite-eleve.js) — les séparer en clés distinctes n'aurait
  // fait que dupliquer la même logique de repli/migration trois fois.
  const CLE_IDENTITE_INVITE = 'kebbek_identite_invite'; // { genre: 'm'|'f'|null, nationalite: code|null, prenom: string|null, adulte: boolean|null }
  const CLE_DERNIER_PROFIL = 'kebbek_dernier_profil';

  // clientSupabase : peut être injecté par la page hôte via definirClient()
  // si elle en a déjà un (cas d'index.html, qui gère sa propre connexion) —
  // sinon, ce module en crée un lui-même au premier appel qui en a besoin
  // (cas de parcours.html / intro-bonomes.html / futures leçons, qui n'ont
  // aucune autre raison d'avoir un client Supabase).
  let clientSupabase = null;

  function clientOuAutoCree() {
    if (clientSupabase) return clientSupabase;
    if (window.supabase && window.supabase.createClient) {
      try {
        clientSupabase = window.supabase.createClient(URL_PROJET_SUPABASE, CLE_ANON_SUPABASE);
      } catch (e) {
        console.warn('progression.js : échec de création du client Supabase.', e);
      }
    } else {
      console.warn('progression.js : le CDN Supabase doit être chargé AVANT ce fichier — module en mode invité seulement.');
    }
    return clientSupabase;
  }

  function definirClient(client) { clientSupabase = client; }
  function definirSession(session) { sessionActuelle = session; }

  let sessionActuelle = null;
  let profilActifId = null;

  async function initSession() {
    const client = clientOuAutoCree();
    if (!client) return null;
    try {
      const { data } = await client.auth.getSession();
      sessionActuelle = data.session;
    } catch (e) {
      console.warn('progression.js : initSession a échoué.', e);
    }
    return sessionActuelle;
  }

  function estInvite() {
    return !sessionActuelle && localStorage.getItem(CLE_INVITE_LOCALE) === '1';
  }

  // ---------- Profils (plusieurs par courriel possibles) ----------

  async function profilsDuCompte() {
    if (!clientSupabase || !sessionActuelle) return [];
    const { data, error } = await clientSupabase.from('eleves').select('*').order('cree_le', { ascending: true });
    if (error) { console.warn('progression.js : profilsDuCompte a échoué.', error); return []; }
    return data || [];
  }

  // Retourne { profil, estNouveau } — estNouveau sert de signal exact pour
  // déclencher la migration invité→compte (voir règle de fusion, jamais
  // sur une reconnexion normale).
  // 🐛 CORRIGÉ (session du 13-08-2026, signalé par Raphaël) : retournait
  // directement `data` (la ligne brute renvoyée par la fonction SQL
  // creer_profil, {id, compte_id, prenom, ...}) au lieu de la forme
  // { profil, estNouveau } documentée ci-dessus. identite-eleve.js
  // vérifiait `resultat.profil.id`, toujours undefined avec l'ancienne
  // forme → la condition échouait SYSTÉMATIQUEMENT, silencieusement (un
  // simple console.warn), et le profil actif n'était jamais défini,
  // même à la création d'un compte flambant neuf. creer_profil() insère
  // TOUJOURS une nouvelle ligne (c'est son unique rôle — voir SQL), donc
  // estNouveau est toujours true ici ; c'est à l'APPELANT (voir
  // apresAuthentification() dans identite-eleve.js) de décider s'il faut
  // seulement appeler cette fonction, via profilsDuCompte() en amont.
  async function creerProfil(prenom) {
    if (!clientSupabase) return null;
    const { data, error } = await clientSupabase.rpc('creer_profil', { p_prenom: prenom });
    if (error) { console.warn('progression.js : creerProfil a échoué.', error); return null; }
    return { profil: data, estNouveau: true };
  }

  function definirProfilActif(id) {
    profilActifId = id;
    if (id) localStorage.setItem(CLE_DERNIER_PROFIL, id);
  }

  function dernierProfilConnu() {
    return localStorage.getItem(CLE_DERNIER_PROFIL);
  }

  // 🆕 CORRIGÉ (session du 13-08-2026, signalé par Raphaël) — factorise
  // en un seul endroit la séquence "restaurer la session Supabase PUIS
  // le profil actif" que chaque page réécrivait à sa façon (ou
  // oubliait carrément — voir index.html/allerAuMenuPrincipal et
  // dialogue-d1.html avant ce correctif, tous deux corrigés en dupliquant
  // d'abord le code déjà présent dans parcours.html/initProgressionReelle).
  // Un seul endroit à corriger désormais si cette logique doit changer,
  // et toute NOUVELLE page (futures lecons/**/*.html) n'a plus qu'à
  // l'appeler plutôt qu'à réinventer la même chose une fois de plus.
  //
  // À appeler UNE FOIS, tout en haut du script de chaque page, avant
  // tout écouteur qui pourrait déclencher une écriture de progression
  // (marquerChapitreComplete, marquerConditionComplete,
  // attribuerRecompensePremiereFois) ou tout rendu qui dépend de
  // l'identité réelle (menu-principal.js). Idempotente et sûre à
  // ré-appeler (ex. un module qui veut s'assurer que c'est fait sans
  // savoir si la page hôte l'a déjà fait — voir demarrerMenuPrincipal
  // dans menu-principal.js) : si sessionActuelle/profilActifId sont déjà
  // définis, un second appel ne fait rien de plus qu'un aller-retour
  // réseau inutile vers getSession() (pas de risque de régression).
  //
  // Retourne la session (ou null) — jamais d'exception qui remonte, même
  // philosophie que clientOuAutoCree()/deconnecter() : un échec réseau
  // laisse simplement la page en mode invité plutôt que de la bloquer.
  // 🐛 CORRIGÉ (13-08-2026, signalé par Raphaël) : dernierProfilConnu()
  // était fait confiance aveuglément, sans jamais vérifier qu'il
  // appartenait bien au compte ACTUELLEMENT connecté. Sur un navigateur
  // ayant déjà servi à tester un autre compte, kebbek_dernier_profil
  // pointait encore vers l'eleve_id de cet autre compte — RLS bloquait
  // alors silencieusement la lecture (0 ligne, aucune erreur), et
  // lireProgression() paraissait juste vide, faisant croire qu'aucun
  // chapitre n'était complété alors que la progression réelle existait
  // bel et bien pour le bon profil. Repéré avec deux profils appelés
  // « Raphaël » sur deux comptes différents, où rien à l'écran (même
  // prénom affiché) ne trahissait la confusion. Le repli est maintenant
  // toujours validé contre profilsDuCompte() du compte courant avant
  // d'être utilisé ; un dernier-profil qui n'appartient plus à ce compte
  // est traité comme absent (repli sur l'auto-sélection à profil unique,
  // ou aucun profil actif si plusieurs — comportement déjà existant pour
  // ce cas, voir note plus bas dans parcours.html).
  async function restaurerSessionEtProfil() {
    try {
      await initSession();
      if (sessionActuelle) {
        const profils = await profilsDuCompte();
        const dernier = dernierProfilConnu();
        const dernierValide = dernier && profils.some(function (p) { return p.id === dernier; });
        if (dernierValide) {
          definirProfilActif(dernier);
        } else if (profils.length === 1) {
          definirProfilActif(profils[0].id);
        }
      }
    } catch (e) {
      console.warn('progression.js : restaurerSessionEtProfil a échoué.', e);
    }
    return sessionActuelle;
  }

  // 🆕 Déconnexion — nécessaire pour le nouveau menu principal ("Ma
  // fiche" → Se déconnecter). Symétrique de definirProfilActif() : vide
  // la session ET le profil actif, et oublie le dernier profil connu
  // (sinon dernierProfilConnu() reproposerait ce profil à la prochaine
  // visite malgré la déconnexion). N'échoue jamais bruyamment côté
  // appelant : si le signOut réseau échoue, l'état LOCAL est quand même
  // nettoyé (repli sûr, voir même philosophie que clientOuAutoCree()).
  async function deconnecter() {
    if (clientSupabase && sessionActuelle) {
      try { await clientSupabase.auth.signOut(); }
      catch (e) { console.warn('progression.js : deconnecter (signOut réseau) a échoué — état local nettoyé quand même.', e); }
    }
    sessionActuelle = null;
    profilActifId = null;
    profilProfCache = null; // voir sa propre note plus bas — jamais réutiliser le profil prof d'un compte qu'on vient de quitter
    try { localStorage.removeItem(CLE_DERNIER_PROFIL); } catch (e) {}
  }

  // ---------- Progression : lecture ----------

  function progressionInviteLocale() {
    try { return JSON.parse(localStorage.getItem(CLE_PROGRESSION_INVITE) || '{}'); }
    catch (e) { return {}; }
  }

  // Retourne une Map simple { [chapitre_id]: true } pour les chapitres
  // complétés — peu importe la source (compte ou invité), même forme en
  // sortie pour que parcours.html n'ait pas à savoir laquelle c'est.
  async function lireProgression() {
    if (sessionActuelle && profilActifId && clientSupabase) {
      const { data, error } = await clientSupabase
        .from('progression_chapitres')
        .select('chapitre_id')
        .eq('eleve_id', profilActifId);
      if (error) { console.warn('progression.js : lireProgression a échoué.', error); return {}; }
      const carte = {};
      (data || []).forEach(r => { carte[r.chapitre_id] = true; });
      return carte;
    }
    return progressionInviteLocale();
  }

  // 🆕 Récompenses P$/PB attribuées par palier d'exercice (voir
  // attribuer_recompense_premiere_fois / recompenses_chapitre_attribuees)
  // — même forme de sortie que lireProgression() : { [chapitre_id]: true },
  // où chapitre_id est ici la clé de PALIER (ex. 'd1_exercices_base'), pas
  // l'id du chapitre lui-même. Sert à parcours.html pour savoir quels
  // chapitres ont été complétés "parfaitement" (badge étoile), en plus de
  // savoir juste s'ils sont complétés (lireProgression). Pas d'équivalent
  // invité : un invité n'a aucune ligne dans cette table (voir lireSolde),
  // {} est donc la réponse honnête, pas une approximation.
  async function lireRecompensesAttribuees() {
    if (sessionActuelle && profilActifId && clientSupabase) {
      const { data, error } = await clientSupabase
        .from('recompenses_chapitre_attribuees')
        .select('chapitre_id')
        .eq('eleve_id', profilActifId);
      if (error) { console.warn('progression.js : lireRecompensesAttribuees a échoué.', error); return {}; }
      const carte = {};
      (data || []).forEach(r => { carte[r.chapitre_id] = true; });
      return carte;
    }
    return {};
  }

  // ---------- Identité (genre/nationalité) — v51/COMPTES_ELEVES, étape 3 ----------
  //
  // Introduit pour le mécanisme d'identification de la Leçon 1 (voir
  // BONOMES_v47/v51, exercices.js "choix_identite"). Même principe de
  // symétrie compte/invité que la progression ci-dessus :
  //   - genre : 'm' ou 'f' (choisi via bouton Keb/Bek, jamais une case
  //     "homme/femme" abstraite), ou null si non renseigné.
  //   - nationalite : code pays ISO 3166-1 alpha-2 (ex. 'FR', 'US'), même
  //     format que ce que renvoie nationalites.js / exercices.js
  //     (choix_identite renvoie { genre, nationalite: code }).
  //   - Un profil créé avant ce champ (ou un invité qui n'a encore rien
  //     choisi) doit lire { genre: null, nationalite: null } — jamais une
  //     erreur bloquante. Toute page consommatrice doit traiter null comme
  //     "non renseigné", pas comme un échec.
  //
  // Écriture faite via une fonction RPC dédiée (enregistrer_identite_eleve,
  // voir SQL fourni séparément), pas un .update() direct sur la table —
  // même choix que creerProfil()/marquerChapitreComplete() : les écritures
  // qui touchent la ligne d'un élève passent par du SQL qui vérifie
  // lui-même l'appartenance (auth.uid()), plutôt que de dépendre d'une
  // policy RLS d'UPDATE dont l'existence n'est pas confirmée ici.

  function identiteInviteLocale() {
    try {
      return Object.assign(
        { genre: null, nationalite: null, prenom: null, adulte: null },
        JSON.parse(localStorage.getItem(CLE_IDENTITE_INVITE) || '{}')
      );
    } catch (e) {
      return { genre: null, nationalite: null, prenom: null, adulte: null };
    }
  }

  // Retourne { genre, nationalite, prenom, adulte } — peu importe la
  // source (compte ou invité), même forme en sortie, comme
  // lireProgression(). Côté compte, prenom vient de eleves.prenom
  // (déjà écrite par creerProfil(), voir note en tête de fichier) et
  // adulte de eleves.adulte (⚠️ colonne à ajouter, voir
  // bravo_schema_v07__PROPOSITION.sql).
  async function lireIdentite() {
    if (sessionActuelle && profilActifId && clientSupabase) {
      const { data, error } = await clientSupabase
        .from('eleves')
        .select('genre, nationalite, prenom, adulte')
        .eq('id', profilActifId)
        .single();
      if (error) {
        console.warn('progression.js : lireIdentite a échoué.', error);
        return { genre: null, nationalite: null, prenom: null, adulte: null };
      }
      return {
        genre: data.genre || null,
        nationalite: data.nationalite || null,
        prenom: data.prenom || null,
        adulte: (data.adulte === true || data.adulte === false) ? data.adulte : null
      };
    }
    return identiteInviteLocale();
  }

  // 🆕 Solde (piasses / points bonis) — demande de Raphaël : afficher dans
  // le sac la quantité de P$/PB dont l'élève dispose. Même patron que
  // lireIdentite() juste au-dessus (colonnes déjà présentes sur `eleves`,
  // lues directement, aucune RPC nécessaire — ce sont de simples valeurs à
  // afficher, pas des écritures qui doivent vérifier l'appartenance du
  // profil). Contrairement à lireIdentite()/lireProgression(), un invité
  // n'a ICI aucun équivalent local : rien n'accumule de piasses/points
  // bonis tant qu'il n'y a pas de compte (pas de ligne `eleves` du tout
  // pour un invité), donc { piasses: 0, points_bonis: 0 } est un repli
  // honnête, pas une approximation — un invité n'a simplement encore rien
  // gagné.
  async function lireSolde() {
    if (sessionActuelle && profilActifId && clientSupabase) {
      const { data, error } = await clientSupabase
        .from('eleves')
        .select('piasses, points_bonis')
        .eq('id', profilActifId)
        .single();
      if (error) {
        console.warn('progression.js : lireSolde a échoué.', error);
        return { piasses: 0, points_bonis: 0 };
      }
      return { piasses: data.piasses || 0, points_bonis: data.points_bonis || 0 };
    }
    return { piasses: 0, points_bonis: 0 };
  }

  function enregistrerIdentiteInvite(genre, nationalite, prenom, adulte) {
    const actuel = identiteInviteLocale();
    const suivant = {
      genre: genre !== undefined ? genre : actuel.genre,
      nationalite: nationalite !== undefined ? nationalite : actuel.nationalite,
      prenom: prenom !== undefined ? prenom : actuel.prenom,
      adulte: adulte !== undefined ? adulte : actuel.adulte
    };
    try {
      localStorage.setItem(CLE_IDENTITE_INVITE, JSON.stringify(suivant));
      return true;
    } catch (e) {
      console.warn('progression.js : enregistrerIdentiteInvite a échoué (localStorage indisponible ou plein).', e);
      return false;
    }
  }

  // genre/nationalite/prenom/adulte : passer undefined (pas null) pour
  // "ne pas modifier ce champ" — permet d'enregistrer un sous-ensemble
  // des champs sans écraser les autres (même principe déjà en place
  // pour genre/nationalite). Note : prenom est accepté ici pour le mode
  // invité (stockage local le temps qu'un profil existe), mais côté
  // COMPTE le prénom ne passe PAS par cette fonction — il est écrit une
  // seule fois, à la création du profil, via creerProfil(prenom). Le
  // passer ici alors qu'une session existe n'a donc aucun effet côté
  // compte (RPC actuelle : seuls genre/nationalite/adulte y sont
  // envoyés) ; à réviser si un jour on veut permettre de renommer un
  // profil existant.
  async function enregistrerIdentite(genre, nationalite, prenom, adulte) {
    if (sessionActuelle && profilActifId && clientSupabase) {
      const { error } = await clientSupabase.rpc('enregistrer_identite_eleve', {
        p_eleve_id: profilActifId,
        p_genre: genre !== undefined ? genre : null,
        p_nationalite: nationalite !== undefined ? nationalite : null,
        p_adulte: adulte !== undefined ? adulte : null
      });
      if (error) { console.warn('progression.js : enregistrerIdentite (compte) a échoué.', error); return false; }
      return true;
    }
    return enregistrerIdentiteInvite(genre, nationalite, prenom, adulte);
  }

  // ---------- Progression : écriture ----------

  function marquerChapitreInvite(chapitreId) {
    const p = progressionInviteLocale();
    if (p[chapitreId]) return false; // déjà fait, rien de nouveau à signaler
    p[chapitreId] = true;
    localStorage.setItem(CLE_PROGRESSION_INVITE, JSON.stringify(p));
    return true;
  }

  // objetRecompenseId est optionnel — voir marquer_chapitre_complete côté
  // SQL, qui n'accorde la récompense qu'au tout premier appel réussi pour
  // ce chapitre (idempotent par construction).
  async function marquerChapitreComplete(chapitreId, objetRecompenseId) {
    if (sessionActuelle && profilActifId && clientSupabase) {
      const { data, error } = await clientSupabase.rpc('marquer_chapitre_complete', {
        p_eleve_id: profilActifId,
        p_chapitre_id: chapitreId,
        p_objet_recompense_id: objetRecompenseId || null
      });
      if (error) { console.warn('progression.js : marquerChapitreComplete (compte) a échoué.', error); return false; }
      return true;
    }
    return marquerChapitreInvite(chapitreId);
  }

  // ---------- Conditions de déblocage (micro-actions, sous le chapitre) ----------
  //
  // 🆕 AJOUT — mécanique Bravo (synthèse v4) : certaines cartes exigent
  // plusieurs petites actions préalables (ex. "cliquer sur le sandwich
  // dans d1"), plus fines qu'un chapitre entier. Même symétrie
  // compte/invité que marquerChapitreComplete()/marquerChapitreInvite()
  // ci-dessus, table conditions_completees + RPC marquer_condition_complete
  // côté Supabase (garde d'appartenance + idempotence, comme toutes les
  // écritures de ce module).
  //
  // conditionId : identifiant texte de la condition, convention retenue
  // "{chapitre_id}_{action}" (ex. 'd1_clic_sandwich') pour rester lisible
  // et cohérent avec chapitre_id déjà utilisé partout ailleurs.

  const CLE_CONDITIONS_INVITE = 'kebbek_conditions_invite'; // { [condition_id]: true }

  function conditionsInviteLocales() {
    try { return JSON.parse(localStorage.getItem(CLE_CONDITIONS_INVITE) || '{}'); }
    catch (e) { return {}; }
  }

  function marquerConditionInvite(conditionId) {
    const c = conditionsInviteLocales();
    if (c[conditionId]) return false; // déjà fait, rien de nouveau à signaler
    c[conditionId] = true;
    localStorage.setItem(CLE_CONDITIONS_INVITE, JSON.stringify(c));
    return true;
  }

  async function marquerConditionComplete(conditionId) {
    if (sessionActuelle && profilActifId && clientSupabase) {
      const { data, error } = await clientSupabase.rpc('marquer_condition_complete', {
        p_eleve_id: profilActifId,
        p_condition_id: conditionId
      });
      if (error) { console.warn('progression.js : marquerConditionComplete (compte) a échoué.', error); return false; }
      return true;
    }
    return marquerConditionInvite(conditionId);
  }

  // 🆕 (retour Raphaël, 22-08-2026) Choix initial du personnage (Leçon
  // 1, écran d'achat à 0 P$/0 PB — voir choisir_personnage_initial()
  // côté Supabase, table objets/inventaire). Trois résultats possibles,
  // mêmes noms que la RPC : 'nouveau' (premier choix), 'deja_ce_personnage'
  // (rejeu du même choix, idempotent), 'bloque_autre_deja_choisi' (l'AUTRE
  // personnage a déjà été choisi gratuitement ici — refusé, reste
  // achetable au prix normal du catalogue ailleurs). Repli invité :
  // même trois résultats, mais en localStorage (aucune ligne `objets`/
  // `inventaire` pour un compte qui n'existe pas encore) — migré vers
  // Supabase par migrerPersonnageInviteVersCompte(), au même moment que
  // l'identité et la progression (voir migrerProgressionInviteVersCompte).
  const CLE_PERSONNAGE_INVITE = 'kebbek_personnage_choisi_invite'; // 'Keb' | 'Bek' | null

  function personnageChoisiInviteLocal() {
    try { return localStorage.getItem(CLE_PERSONNAGE_INVITE) || null; }
    catch (e) { return null; }
  }

  function choisirPersonnageInvite(personnage) {
    const actuel = personnageChoisiInviteLocal();
    if (actuel === personnage) return 'deja_ce_personnage';
    if (actuel !== null) return 'bloque_autre_deja_choisi';
    try { localStorage.setItem(CLE_PERSONNAGE_INVITE, personnage); }
    catch (e) { console.warn('progression.js : choisirPersonnageInvite a échoué (localStorage indisponible ou plein).', e); }
    return 'nouveau';
  }

  async function choisirPersonnageInitial(personnage) {
    if (sessionActuelle && profilActifId && clientSupabase) {
      const { data, error } = await clientSupabase.rpc('choisir_personnage_initial', {
        p_eleve_id: profilActifId,
        p_personnage: personnage
      });
      if (error) { console.warn('progression.js : choisirPersonnageInitial (compte) a échoué.', error); return null; }
      return (data && data[0] && data[0].resultat) || null;
    }
    return choisirPersonnageInvite(personnage);
  }

  async function migrerPersonnageInviteVersCompte(eleveId) {
    const choisi = personnageChoisiInviteLocal();
    if (!choisi || !clientSupabase) return;
    const ancienProfil = profilActifId;
    profilActifId = eleveId;
    try { await choisirPersonnageInitial(choisi); }
    finally { profilActifId = ancienProfil; }
    localStorage.removeItem(CLE_PERSONNAGE_INVITE);
  }

  // 🆕 À appeler avant de rejouer la genèse d'une leçon qui commence par
  // l'écran de choix — renvoie 'Keb' | 'Bek' | null. Repli invité : lit
  // le même localStorage que choisirPersonnageInvite() ci-dessus.
  async function lirePersonnageChoisi() {
    if (sessionActuelle && profilActifId && clientSupabase) {
      const { data, error } = await clientSupabase.rpc('lire_personnage_choisi', { p_eleve_id: profilActifId });
      if (error) { console.warn('progression.js : lirePersonnageChoisi (compte) a échoué.', error); return null; }
      return (data && data[0] && data[0].personnage) || null;
    }
    return personnageChoisiInviteLocal();
  }

  // ---------- Position dans une leçon (reprise exacte) ----------
  //
  // 🆕 AJOUT (retour Raphaël, 22-08-2026) : "quand on sort de la leçon,
  // on doit reprendre exactement là où on l'avait laissée" — jusqu'ici
  // seul choisirPersonnageInitial()/lirePersonnageChoisi() étaient
  // sauvegardés (le PERSONNAGE), pas l'ÉTAPE en cours dans le dialogue
  // ni les réponses déjà données (prénom, niveau, etc.) : une leçon
  // quittée en cours de route recommençait tout le dialogue depuis le
  // début à chaque retour. Même symétrie compte/invité que
  // marquerChapitreComplete()/choisirPersonnageInitial() ci-dessus.
  //
  // Une position est TOUJOURS relative à un chapitre_id (une leçon peut
  // vouloir en sauvegarder plusieurs à des moments différents — même
  // convention que progression_chapitres) : { [chapitre_id]:
  // { etape, reponses } }. `reponses` est stocké tel quel (objet
  // arbitraire propre à chaque leçon, ex. { prenom, parleFrancais,
  // niveau, ... } pour r1) — ce module n'a pas à connaître sa forme.
  //
  // ⚠️ SUPPOSE deux fonctions RPC côté Supabase, pas encore confirmées
  // par introspection du schéma (même statut que attribuer_recompense_
  // premiere_fois plus haut) :
  //   - enregistrer_position_lecon(p_eleve_id, p_chapitre_id, p_etape,
  //     p_reponses jsonb) — upsert, écrase la position précédente pour
  //     ce chapitre_id.
  //   - lire_position_lecon(p_eleve_id, p_chapitre_id) — renvoie une
  //     ligne { etape, reponses } ou aucune ligne si jamais sauvegardée.
  // Tant que ces RPC n'existent pas côté Supabase, l'appel échoue
  // proprement (console.warn, jamais d'exception qui remonte) — un
  // compte se comporte alors, pour cette seule fonctionnalité, comme
  // s'il n'avait jamais quitté la leçon en cours de route (repli sûr,
  // pas bloquant). Voir bravo_schema à mettre à jour.
  //
  // Écriture volontairement "silencieuse" (pas de récompense, pas de
  // notion de première fois) : appelée à CHAQUE changement d'étape,
  // donc doit rester bon marché et jamais faire échouer la leçon en
  // cas de souci réseau.

  const CLE_POSITION_LECON_INVITE = 'kebbek_position_lecon_invite'; // { [chapitre_id]: { etape, reponses } }

  function positionsLeconInviteLocales() {
    try { return JSON.parse(localStorage.getItem(CLE_POSITION_LECON_INVITE) || '{}'); }
    catch (e) { return {}; }
  }

  function enregistrerPositionLeconInvite(chapitreId, etape, reponses) {
    const p = positionsLeconInviteLocales();
    p[chapitreId] = { etape: etape, reponses: reponses || {} };
    try {
      localStorage.setItem(CLE_POSITION_LECON_INVITE, JSON.stringify(p));
      return true;
    } catch (e) {
      console.warn('progression.js : enregistrerPositionLeconInvite a échoué (localStorage indisponible ou plein).', e);
      return false;
    }
  }

  async function enregistrerPositionLecon(chapitreId, etape, reponses) {
    if (sessionActuelle && profilActifId && clientSupabase) {
      try {
        const { error } = await clientSupabase.rpc('enregistrer_position_lecon', {
          p_eleve_id: profilActifId,
          p_chapitre_id: chapitreId,
          p_etape: etape,
          p_reponses: reponses || {}
        });
        if (error) { console.warn('progression.js : enregistrerPositionLecon (compte) a échoué (RPC pas encore créée côté Supabase ?).', error); return false; }
        return true;
      } catch (e) {
        console.warn('progression.js : enregistrerPositionLecon a échoué.', e);
        return false;
      }
    }
    return enregistrerPositionLeconInvite(chapitreId, etape, reponses);
  }

  // Renvoie { etape, reponses } ou null si rien n'a jamais été
  // sauvegardé pour ce chapitre_id — la page hôte traite null comme
  // "démarrer depuis le début", jamais une erreur bloquante.
  async function lirePositionLecon(chapitreId) {
    if (sessionActuelle && profilActifId && clientSupabase) {
      try {
        const { data, error } = await clientSupabase.rpc('lire_position_lecon', {
          p_eleve_id: profilActifId,
          p_chapitre_id: chapitreId
        });
        if (error) { console.warn('progression.js : lirePositionLecon (compte) a échoué (RPC pas encore créée côté Supabase ?).', error); return null; }
        const ligne = data && data[0];
        if (!ligne) return null;
        return { etape: ligne.etape, reponses: ligne.reponses || {} };
      } catch (e) {
        console.warn('progression.js : lirePositionLecon a échoué.', e);
        return null;
      }
    }
    const p = positionsLeconInviteLocales();
    return p[chapitreId] || null;
  }

  // À appeler quand la leçon est TERMINÉE (voir marquerChapitreComplete
  // juste avant) — la position en cours n'a plus de sens une fois le
  // chapitre complété, jamais réutilisée pour un futur rejeu volontaire.
  // Best-effort comme le reste de ce bloc : un échec ici n'empêche
  // jamais de continuer (la pire conséquence est une position obsolète
  // qui traîne, pas une leçon bloquée).
  async function effacerPositionLecon(chapitreId) {
    if (sessionActuelle && profilActifId && clientSupabase) {
      try {
        const { error } = await clientSupabase.rpc('effacer_position_lecon', {
          p_eleve_id: profilActifId,
          p_chapitre_id: chapitreId
        });
        if (error) console.warn('progression.js : effacerPositionLecon (compte) a échoué (RPC pas encore créée côté Supabase ?).', error);
      } catch (e) {
        console.warn('progression.js : effacerPositionLecon a échoué.', e);
      }
      return;
    }
    const p = positionsLeconInviteLocales();
    if (p[chapitreId]) {
      delete p[chapitreId];
      try { localStorage.setItem(CLE_POSITION_LECON_INVITE, JSON.stringify(p)); } catch (e) {}
    }
  }

  // ---------- Résultats d'épreuve (08-11-2026) ----------
  //
  // Une ÉPREUVE (ex. 'm1_epreuve' = fragment 6 de la Première mémoire) envoie ses réponses à la page hôte, qui les passe ici.
  // Compte : RPC enregistrer_epreuve (table resultats_epreuves : dernière passation par élève et par épreuve ; l'enseignant lié les lit
  // avec lire_epreuves_enseignant, voir professeur.js). Invité : localStorage, migré au compte avec le reste (migrerEpreuvesInviteVersCompte).
  // Best-effort comme le reste : renvoie false en cas d'échec, ne lève jamais.

  const CLE_EPREUVES_INVITE = 'kebbek_epreuves_invite'; // { [epreuve_id]: { resultats, bilan, date } }

  function epreuvesInviteLocales() {
    try { return JSON.parse(localStorage.getItem(CLE_EPREUVES_INVITE) || '{}'); }
    catch (e) { return {}; }
  }

  async function enregistrerEpreuve(epreuveId, resultats, bilan) {
    const liste = Array.isArray(resultats) ? resultats : Object.keys(resultats || {}).map(function (k) { return resultats[k]; });   // accepte aussi { cle: résultat }
    if (sessionActuelle && profilActifId && clientSupabase) {
      try {
        const { error } = await clientSupabase.rpc('enregistrer_epreuve', {
          p_eleve_id: profilActifId,
          p_epreuve_id: epreuveId,
          p_resultats: liste,
          p_bilan: bilan || null
        });
        if (error) { console.warn('progression.js : enregistrerEpreuve (compte) a échoué.', error); return false; }
        return true;
      } catch (e) {
        console.warn('progression.js : enregistrerEpreuve a échoué.', e);
        return false;
      }
    }
    const e = epreuvesInviteLocales();
    e[epreuveId] = { resultats: liste, bilan: bilan || null, date: new Date().toISOString() };
    try { localStorage.setItem(CLE_EPREUVES_INVITE, JSON.stringify(e)); return true; }
    catch (err) { console.warn('progression.js : enregistrerEpreuve (invité) a échoué.', err); return false; }
  }

  // 🆕 (13-12-2026) LIRE UNE PASSATION + LE RETOUR DU PROFESSEUR (page « Évaluation et résultats »).
  //   lireEpreuveEleve(epreuveId) → { trouve, resultats[], bilan, termine_le, passations, commentaire_prof, commentaire_le, prof_prenom,
  //                                   demande: null | { statut: 'en_attente' | 'validee', demandee_le, validee_le, commentaire_prof } }
  //   Compte : RPC lire_epreuve_eleve. Invité : copie locale (aucun retour de professeur). Ne lève jamais.
  async function lireEpreuveEleve(epreuveId) {
    if (sessionActuelle && profilActifId && clientSupabase) {
      try {
        const { data, error } = await clientSupabase.rpc('lire_epreuve_eleve', { p_eleve_id: profilActifId, p_epreuve_id: epreuveId });
        if (!error && data && data.trouve) return data;
        if (error) console.warn('progression.js : lireEpreuveEleve refusée.', error);
      } catch (e) { console.warn('progression.js : lireEpreuveEleve a échoué.', e); }
    }
    const l = epreuvesInviteLocales()[epreuveId];
    if (!l) return { trouve: false };
    return { trouve: true, resultats: l.resultats || [], bilan: l.bilan || null, termine_le: l.date || null, passations: 1, commentaire_prof: null, commentaire_le: null, prof_prenom: null, demande: null };
  }

  // 🆕 (07-12-2026) ASSISTANCE EN LIGNE : un élève qui a un abonnement avec un professeur (heures + date de validité) peut demander que ses réponses d'épreuve soient VALIDÉES,
  // en direct ou non. Serveur : RPC lire_assistance_eleve, demander_validation_epreuve (voir migration_validation_abonnements_BROUILLON.sql). Best-effort comme le reste : ne lève jamais.
  //   lireAssistance()  → { actif: bool, raison: null | 'pas_abonne' | 'expire' | 'invite' | 'erreur', heures_restantes, valide_jusqu_au }
  //   demanderValidationEpreuve(epreuveId, resultats, bilan) → { ok: bool, raison } : sauvegarde d'abord la passation (le professeur la lira aussi dans la fiche de l'élève), puis envoie la demande.
  async function lireAssistance() {
    if (!sessionActuelle || !profilActifId || !clientSupabase) return { actif: false, raison: 'invite' };
    try {
      const { data, error } = await clientSupabase.rpc('lire_assistance_eleve', { p_eleve_id: profilActifId });
      if (error || !data) return { actif: false, raison: 'erreur' };
      return data;
    } catch (e) { console.warn('progression.js : lireAssistance a échoué.', e); return { actif: false, raison: 'erreur' }; }
  }
    // 🆕 (13-12-2026) ENTRAIDE ENTRE PROFESSEURS : l'élève accepte (ou non) que d'autres professeurs de la communauté lisent et valident ses réponses quand son professeur les met « en commun ».
  //   lireAccordEntraide()          → { ok, accord: null (jamais demandé) | true | false }  (invité : { ok: false, accord: null })
  //   definirAccordEntraide(bool)   → { ok } ; refuser retire aussitôt de l'entraide les demandes en attente. Serveur : sql/migration_entraide_BROUILLON.sql. Ne lève jamais.
  async function lireAccordEntraide() {
    if (!sessionActuelle || !profilActifId || !clientSupabase) return { ok: false, accord: null };
    try {
      const { data, error } = await clientSupabase.rpc('lire_accord_entraide', { p_eleve_id: profilActifId });
      if (error || !data || data.ok === false) return { ok: false, accord: null };
      return { ok: true, accord: data.accord === true ? true : (data.accord === false ? false : null) };
    } catch (e) { return { ok: false, accord: null }; }
  }
  async function definirAccordEntraide(accord) {
    if (!sessionActuelle || !profilActifId || !clientSupabase) return { ok: false, raison: 'invite' };
    try {
      const { data, error } = await clientSupabase.rpc('definir_accord_entraide', { p_eleve_id: profilActifId, p_accord: !!accord });
      if (error || !data) return { ok: false, raison: 'erreur' };
      return data;
    } catch (e) { return { ok: false, raison: 'erreur' }; }
  }

  async function demanderValidationEpreuve(epreuveId, resultats, bilan) {
    if (!sessionActuelle || !profilActifId || !clientSupabase) return { ok: false, raison: 'invite' };
    const sauvee = await enregistrerEpreuve(epreuveId, resultats, bilan);
    if (!sauvee) return { ok: false, raison: 'erreur' };
    try {
      const { data, error } = await clientSupabase.rpc('demander_validation_epreuve', { p_eleve_id: profilActifId, p_epreuve_id: epreuveId });
      if (error) { console.warn('progression.js : demanderValidationEpreuve refusée.', error); return { ok: false, raison: 'erreur' }; }
      if (data && typeof data === 'object') return data;
      return data === true ? { ok: true } : { ok: false, raison: 'erreur' };
    } catch (e) { console.warn('progression.js : demanderValidationEpreuve a échoué.', e); return { ok: false, raison: 'erreur' }; }
  }

  // 🆕 (08-12-2026) ABANDON DE L'ÉPREUVE : quitter en cours d'épreuve est noté (journal serveur abandons_epreuve, jamais écrasé par une nouvelle passation ; le professeur voit le nombre dans la fiche).
  //   enregistrerAbandonEpreuve(epreuveId, { motif: 'quitter' | 'fermeture', repondues, total, resultats }) → true / false. Compte seulement (un invité n'a pas de professeur : false). Ne lève jamais.
  async function enregistrerAbandonEpreuve(epreuveId, info) {
    if (!sessionActuelle || !profilActifId || !clientSupabase) return false;
    info = info || {};
    try {
      const { data, error } = await clientSupabase.rpc('enregistrer_abandon_epreuve', {
        p_eleve_id: profilActifId, p_epreuve_id: epreuveId, p_motif: info.motif === 'fermeture' ? 'fermeture' : 'quitter',
        p_repondues: info.repondues != null ? info.repondues : 0, p_total: info.total != null ? info.total : 0,
        p_resultats: Array.isArray(info.resultats) ? info.resultats : []
      });
      if (error) { console.warn('progression.js : enregistrerAbandonEpreuve refusé.', error); return false; }
      return data === true;
    } catch (e) { console.warn('progression.js : enregistrerAbandonEpreuve a échoué.', e); return false; }
  }

  // 🆕 (08-12-2026) SIGNALEMENT : un élève avec un abonnement actif signale une réponse qui devrait être acceptée, un enregistrement qui ne correspond pas, ou autre chose.
  //   envoyerSignalement({ epreuve, cle, type: 'reponse' | 'enregistrement' | 'autre', question, reponse, attendu, message, langue }) → { ok: bool, raison: 'invite' | 'pas_abonne' | 'expire' | 'limite' | 'erreur' }
  async function envoyerSignalement(info) {
    if (!sessionActuelle || !profilActifId || !clientSupabase) return { ok: false, raison: 'invite' };
    info = info || {};
    try {
      const { data, error } = await clientSupabase.rpc('envoyer_signalement', {
        p_eleve_id: profilActifId, p_epreuve_id: info.epreuve || '', p_cle: info.cle || null, p_type: info.type || 'autre',
        p_question: info.question || null, p_reponse: info.reponse || null, p_attendu: info.attendu || null,
        p_message: info.message || null, p_langue: info.langue || null
      });
      if (error) { console.warn('progression.js : envoyerSignalement refusé.', error); return { ok: false, raison: 'erreur' }; }
      if (data && typeof data === 'object') return data;
      return { ok: false, raison: 'erreur' };
    } catch (e) { console.warn('progression.js : envoyerSignalement a échoué.', e); return { ok: false, raison: 'erreur' }; }
  }

  // À appeler juste après un creerProfil() réussi (déjà chaîné depuis migrerPositionsLeconInviteVersCompte, donc rien à changer dans les pages).
  async function migrerEpreuvesInviteVersCompte(eleveId) {
    const locales = epreuvesInviteLocales();
    const ids = Object.keys(locales);
    if (ids.length === 0 || !clientSupabase) return;
    let tout = true;
    for (const id of ids) {
      try {
        const { error } = await clientSupabase.rpc('enregistrer_epreuve', {
          p_eleve_id: eleveId, p_epreuve_id: id, p_resultats: locales[id].resultats || [], p_bilan: locales[id].bilan || null
        });
        if (error) { tout = false; console.warn('progression.js : migration de l\'épreuve', id, error); }
      } catch (e) { tout = false; console.warn('progression.js : migration de l\'épreuve', id, e); }
    }
    if (tout) localStorage.removeItem(CLE_EPREUVES_INVITE);   // en cas d'échec on garde la copie locale
  }

  // Symétrique des autres migrations invité → compte ci-dessous — à
  // appeler dans la même séquence (juste après migrerPersonnageInviteVersCompte(),
  // par exemple), UNE SEULE FOIS après un creerProfil() réussi. Migre
  // TOUTES les positions de leçon en attente (potentiellement plusieurs
  // chapitres), pas seulement celle du chapitre courant.
  async function migrerPositionsLeconInviteVersCompte(eleveId) {
    try { await migrerEpreuvesInviteVersCompte(eleveId); } catch (e) { console.warn('progression.js : migration des épreuves.', e); }
    const locales = positionsLeconInviteLocales();
    const ids = Object.keys(locales);
    if (ids.length === 0 || !clientSupabase) return;
    const ancienProfil = profilActifId;
    profilActifId = eleveId;
    try {
      for (const chapitreId of ids) {
        try { await enregistrerPositionLecon(chapitreId, locales[chapitreId].etape, locales[chapitreId].reponses); }
        catch (e) { console.warn('progression.js : échec de migration de position pour', chapitreId, e); }
      }
    } finally {
      profilActifId = ancienProfil;
    }
    localStorage.removeItem(CLE_POSITION_LECON_INVITE);
  }

  // ---------- Migration invité → compte ----------
  //
  // À appeler UNE SEULE FOIS, immédiatement après un creerProfil() réussi
  // dans la même session navigateur qui avait de la progression invité —
  // jamais sur une reconnexion à un profil déjà existant (voir règle de
  // fusion, COMPTES_ELEVES_v10 section 5). Idempotent grâce à
  // marquer_chapitre_complete : rejouer cette migration par erreur ne
  // peut pas dupliquer de récompense.

  async function migrerProgressionInviteVersCompte(eleveId) {
    const locale = progressionInviteLocale();
    const ids = Object.keys(locale);
    if (ids.length === 0 || !clientSupabase) return;
    for (const chapitreId of ids) {
      try {
        await clientSupabase.rpc('marquer_chapitre_complete', {
          p_eleve_id: eleveId, p_chapitre_id: chapitreId, p_objet_recompense_id: null
        });
      } catch (e) {
        console.warn('progression.js : échec de migration pour', chapitreId, e);
      }
    }
    localStorage.removeItem(CLE_PROGRESSION_INVITE);
  }

  // Symétrique de migrerProgressionInviteVersCompte(), pour l'identité —
  // fonction SÉPARÉE plutôt que fusionnée dans celle-ci, pour ne rien
  // changer à l'API déjà appelée depuis parcours.html/intro-bonomes.html.
  // À appeler juste après elle (même moment : immédiatement après un
  // creerProfil() réussi qui avait de la progression et/ou une identité
  // invité en attente) — jamais sur une reconnexion normale, même règle
  // de fusion que COMPTES_ELEVES_v10 section 5.
  //
  // Rien à migrer si l'invité n'avait jamais choisi ni genre ni
  // nationalité ni tranche d'âge (cas le plus courant si la séquence
  // identité n'a pas encore été faite en mode invité) — sort
  // immédiatement dans ce cas, sans appel réseau inutile — mais on
  // nettoie quand même la clé locale ici (petit ajustement : la version
  // précédente de cette sortie anticipée ne le faisait pas, laissant un
  // objet vide traîner indéfiniment). Le prénom n'entre PAS dans cette
  // condition de sortie anticipée : il est déjà passé directement à
  // creerProfil(prenom) au moment de la création du profil (voir note
  // en tête de fichier), pas migré ici.
  async function migrerIdentiteInviteVersCompte(eleveId) {
    const locale = identiteInviteLocale();
    if ((locale.genre === null && locale.nationalite === null && locale.adulte === null) || !clientSupabase) {
      localStorage.removeItem(CLE_IDENTITE_INVITE);
      return;
    }
    try {
      await clientSupabase.rpc('enregistrer_identite_eleve', {
        p_eleve_id: eleveId,
        p_genre: locale.genre,
        p_nationalite: locale.nationalite,
        p_adulte: locale.adulte
      });
    } catch (e) {
      console.warn('progression.js : échec de migration de l\'identité invité.', e);
    }
    localStorage.removeItem(CLE_IDENTITE_INVITE);
  }

  // ---------- Récompenses (P$/PB) — première complétion seulement ----------
  //
  // 🆕 AJOUT (session du 09-08-2026) — Raphaël : "la première complétion
  // donne des P$ assurément et parfois des PB", 5 P$ confirmés pour d1 (voir
  // dialogue-d1.html). Fonction VOLONTAIREMENT séparée de
  // marquerChapitreComplete() ci-dessus (jamais modifiée pour ceci) : la
  // progression elle-même est déjà fonctionnelle et ne doit courir aucun
  // risque pendant qu'on câble un système de récompense encore neuf.
  //
  // ⚠️ SUPPOSE une fonction SQL attribuer_recompense_premiere_fois(
  // p_eleve_id, p_chapitre_id, p_piasses, p_points_bonis) — voir
  // bravo_schema_v08 fourni à part, PAS ENCORE exécutée sur Supabase à ma
  // connaissance (pas d'accès direct au schéma depuis cet outil). Tant
  // qu'elle n'existe pas, l'appel échoue proprement et l'appelant reçoit
  // simplement `false` — jamais d'exception qui remonte.
  //
  // Aucun effet en mode invité (repli volontaire, même logique que
  // lireSolde() : un invité n'a pas de ligne `eleves` à créditer).
  async function attribuerRecompensePremiereFois(chapitreId, piasses, pointsBonis) {
    if (!sessionActuelle || !profilActifId || !clientSupabase) return false;
    try {
      const { data, error } = await clientSupabase.rpc('attribuer_recompense_premiere_fois', {
        p_eleve_id: profilActifId,
        p_chapitre_id: chapitreId,
        p_piasses: piasses || 0,
        p_points_bonis: pointsBonis || 0
      });
      if (error) {
        console.warn('progression.js : attribuerRecompensePremiereFois a échoué (RPC pas encore créée côté Supabase ?).', error);
        return false;
      }
      return !!data;
    } catch (e) {
      console.warn('progression.js : attribuerRecompensePremiereFois a échoué.', e);
      return false;
    }
  }

  // ---------- Mode professeur ----------
  //
  // 🆕 AJOUT (session du 13-08-2026) — premier maillon du mode professeur
  // (voir menu-principal.js, entrée « Mode professeur » ajoutée le même
  // jour, affichée conditionnellement selon le résultat de cette fonction).
  //
  // Principe : la table enseignants_autorises (liste blanche) n'est PAS
  // lisible côté client (RLS fermée, même philosophie que toutes les
  // autres tables sensibles de ce projet) — il n'y a donc aucun moyen de
  // "vérifier si ce compte est prof" par une simple lecture. La seule
  // façon de le savoir est de TENTER l'action réservée aux profs
  // elle-même : creer_profil_enseignant() (SECURITY DEFINER) consulte la
  // liste blanche server-side et échoue proprement si le courriel du
  // compte connecté n'y figure pas. Un échec ici n'est donc PAS une
  // erreur au sens habituel de ce module (pas de console.warn) — c'est
  // la réponse normale et attendue pour n'importe quel compte élève, qui
  // constitue l'immense majorité des appels.
  //
  // Idempotente côté serveur (comme creer_profil_enseignant est censée
  // l'être — à confirmer côté SQL si ce n'est pas déjà le cas) : rappeler
  // cette fonction pour un compte déjà reconnu comme enseignant ne doit
  // pas dupliquer de ligne, juste renvoyer le profil existant.
  //
  // Ne fait RIEN en mode invité (pas de session = jamais un prof) — sort
  // immédiatement, même philosophie que attribuerRecompensePremiereFois().
  //
  // Retourne { id, courriel, cree_le } si le compte est prof, null sinon
  // — jamais d'exception qui remonte à l'appelant (menu-principal.js
  // attrape déjà silencieusement, mais on ne fait pas reposer la sûreté
  // uniquement sur l'appelant).
  // 🆕 (14-08-2026, suite) : mémorisation par utilisateur — plusieurs
  // appelants sur la même page (menu-principal.js pour afficher le
  // bouton "Mode professeur", widget-session-prof.js pour savoir s'il
  // doit s'afficher) posaient chacun leur propre aller-retour réseau
  // identique. Ici, un seul appel RPC par utilisateur connecté est
  // fait, sa Promise est partagée avec quiconque rappelle
  // essayerModeProfesseur() pendant que ce même utilisateur est
  // connecté — invalidée dans deconnecter() ci-dessus (ligne
  // profilProfCache = null), jamais à chaque restaurerSessionEtProfil()
  // (qui, lui, est rappelé par CHAQUE module qui en a besoin — annuler
  // le cache à ce moment-là aurait défait la mémorisation pour le
  // deuxième appelant).
  let profilProfCache = null; // { userId, promise } | null

  async function essayerModeProfesseur() {
    if (!sessionActuelle || !clientSupabase) return null;
    const userId = sessionActuelle.user && sessionActuelle.user.id;
    if (profilProfCache && profilProfCache.userId === userId) {
      return profilProfCache.promise;
    }
    const promesse = (async function () {
      try {
        const { data, error } = await clientSupabase.rpc('creer_profil_enseignant');
        if (error) return null; // pas un compte prof — cas normal, pas un warn
        return data || null;
      } catch (e) {
        console.warn('progression.js : essayerModeProfesseur a échoué (réseau).', e);
        return null;
      }
    })();
    profilProfCache = { userId: userId, promise: promesse };
    return promesse;
  }

  // 🆕 (14-12-2026) VOIX : l'élève s'enregistre dans son navigateur (rien n'est envoyé). Un élève abonné, dont le parent a signé le consentement, peut ENVOYER ses enregistrements à son professeur (une seule mémoire « à vérifier » à la fois).
  //   lireEnregistrementsVoix() → { ok, abonne, consentement, enregistrements: [{ memoire_id, phrase_id, duree_ms, verdict, a_audio }], verrou: null | memoire_id }
  //   envoyerEnregistrementVoix(memoireId, phraseId, blob, dureeMs) → { ok, raison: 'invite'|'pas_abonne'|'expire'|'pas_de_consentement'|'verrou'|'invalide'|'erreur', memoire_id? }
  //   retirerConsentementVoix() → { ok } : supprime aussitôt tous les enregistrements envoyés. Serveur : sql/20261214_enregistrements_voix.sql. Ne lève jamais.
  function blobVersBase64(blob) {
    return new Promise(function (resoudre, rejeter) {
      const r = new FileReader();
      r.onload = function () { const t = String(r.result || ''); resoudre(t.slice(t.indexOf(',') + 1)); };
      r.onerror = function () { rejeter(r.error || new Error('lecture')); };
      r.readAsDataURL(blob);
    });
  }
  const VOIX_VIDE = { ok: false, abonne: false, consentement: false, enregistrements: [], verrou: null };
  async function lireEnregistrementsVoix() {
    if (!sessionActuelle || !profilActifId || !clientSupabase) return VOIX_VIDE;
    try {
      const { data, error } = await clientSupabase.rpc('lire_enregistrements_eleve', { p_eleve_id: profilActifId });
      if (error || !data || data.ok === false) return VOIX_VIDE;
      return data;
    } catch (e) { return VOIX_VIDE; }
  }
  async function envoyerEnregistrementVoix(memoireId, phraseId, blob, dureeMs) {
    if (!sessionActuelle || !profilActifId || !clientSupabase) return { ok: false, raison: 'invite' };
    try {
      const audio = await blobVersBase64(blob);
      const { data, error } = await clientSupabase.rpc('envoyer_enregistrement_voix', {
        p_eleve_id: profilActifId, p_memoire_id: memoireId, p_phrase_id: phraseId,
        p_mime: String(blob.type || 'audio/webm').split(';')[0], p_duree_ms: Math.round(dureeMs), p_audio: audio
      });
      if (error || !data) { console.warn('progression.js : envoyerEnregistrementVoix refusé.', error); return { ok: false, raison: 'erreur' }; }
      return data;
    } catch (e) { console.warn('progression.js : envoyerEnregistrementVoix a échoué.', e); return { ok: false, raison: 'erreur' }; }
  }
  async function retirerConsentementVoix() {
    if (!sessionActuelle || !profilActifId || !clientSupabase) return { ok: false, raison: 'invite' };
    try {
      const { data, error } = await clientSupabase.rpc('retirer_consentement_voix', { p_eleve_id: profilActifId });
      if (error || !data) return { ok: false, raison: 'erreur' };
      return data;
    } catch (e) { return { ok: false, raison: 'erreur' }; }
  }

  window.KebBekProgression = {
    initSession,
    definirClient,
    definirSession,
    restaurerSessionEtProfil,
    estInvite,
    profilsDuCompte,
    creerProfil,
    definirProfilActif,
    dernierProfilConnu,
    deconnecter,
    lireProgression,
    lireRecompensesAttribuees,
    marquerChapitreComplete,
    marquerConditionComplete,
    choisirPersonnageInitial,
    lirePersonnageChoisi,
    migrerPersonnageInviteVersCompte,
    lireAssistance,
    lireEpreuveEleve,
    demanderValidationEpreuve,
    lireAccordEntraide,
    definirAccordEntraide,
    enregistrerAbandonEpreuve,
    envoyerSignalement,
    lireEnregistrementsVoix,
    envoyerEnregistrementVoix,
    retirerConsentementVoix,
    enregistrerPositionLecon,
    lirePositionLecon,
    effacerPositionLecon,
    migrerPositionsLeconInviteVersCompte,
    enregistrerEpreuve,
    migrerEpreuvesInviteVersCompte,
    attribuerRecompensePremiereFois,
    migrerProgressionInviteVersCompte,
    lireIdentite,
    lireSolde,
    enregistrerIdentite,
    migrerIdentiteInviteVersCompte,
    essayerModeProfesseur,
    get client() { return clientSupabase; },
    get session() { return sessionActuelle; },
    get profilActifId() { return profilActifId; },
    set profilActifId(v) { definirProfilActif(v); }
  };
})();
