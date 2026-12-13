// entraide-accord.js — l'ACCORD de l'élève pour l'entraide entre professeurs (13-12-2026).
// Deux usages :
//   1) RÉGLAGES : KebBekEntraide.monterReglage(element, langue)  → affiche la ligne « Entraide entre professeurs » dans l'écran des réglages.
//   2) PREMIÈRE FOIS : await KebBekEntraide.demanderSiPremiereFois() → si l'élève n'a jamais répondu, pose la question (fenêtre claire) ; renvoie true / false / null (« plus tard »).
// Dépend de progression.js (lireAccordEntraide / definirAccordEntraide). Textes : fr / en / es (anglais ailleurs — à traduire, relecture native requise).
(function () {
  'use strict';
  const LANGUES = ['fr','en','es','it','pt','ca','eo','zh','ja','ko','vi','ht','tl','id','nl','de','fa','sv','no','ru'];
  let L = 'fr'; try { const l = localStorage.getItem('kebbek_langue'); if (LANGUES.indexOf(l) >= 0) L = l; } catch (e) {}
  const TX = {
    fr: { titre: 'Entraide entre professeurs', texte: 'Si ton professeur est occupé, il peut demander l’aide d’un autre professeur de la communauté. Cette personne verrait ton prénom, l’évaluation et tes réponses — jamais ton courriel. Tu peux changer d’avis quand tu veux.',
      autoriser: 'Autoriser', retirer: 'Retirer', aide: 'En savoir plus', oui: 'Oui, j’accepte', non: 'Non, seulement mon professeur', plus_tard: 'Plus tard', actif: 'Accepté', inactif: 'Refusé', jamais: 'Pas encore choisi', interrupteur: 'Autoriser l’entraide entre professeurs', erreur: 'Impossible d’enregistrer pour l’instant.', invite: 'Crée un compte pour choisir.' },
    en: { titre: 'Teachers helping teachers', texte: 'If your teacher is busy, they can ask another teacher in the community for help. That person would see your first name, the evaluation and your answers — never your email. You can change your mind at any time.',
      autoriser: 'Allow', retirer: 'Turn off', aide: 'Learn more', oui: 'Yes, I agree', non: 'No, only my teacher', plus_tard: 'Later', actif: 'Accepted', inactif: 'Declined', jamais: 'Not chosen yet', interrupteur: 'Allow teachers to help each other', erreur: 'Could not save right now.', invite: 'Create an account to choose.' },
    es: { titre: 'Ayuda entre profesores', texte: 'Si tu profesor está ocupado, puede pedir ayuda a otro profesor de la comunidad. Esa persona vería tu nombre, la evaluación y tus respuestas, nunca tu correo. Puedes cambiar de opinión cuando quieras.',
      autoriser: 'Permitir', retirer: 'Retirar', aide: 'Más información', oui: 'Sí, acepto', non: 'No, solo mi profesor', plus_tard: 'Más tarde', actif: 'Aceptado', inactif: 'Rechazado', jamais: 'Aún sin elegir', interrupteur: 'Permitir la ayuda entre profesores', erreur: 'No se pudo guardar por ahora.', invite: 'Crea una cuenta para elegir.' }
  };
  const t = function (c) { return (TX[L] || TX.en)[c] || TX.en[c] || c; };
  const prog = function () { return window.KebBekProgression || null; };
  const esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  const style = 'font-family:inherit;color:#4A3B33;';
  const btn = function (txt, primaire) { return '<button type="button" data-k="' + esc(txt) + '" style="' + style + 'font-weight:700;font-size:.95rem;border-radius:999px;padding:10px 16px;cursor:pointer;border:1.5px solid #F0A98B;' + (primaire ? 'background:#E08867;color:#fff;' : 'background:#fff;') + '">' + esc(txt) + '</button>'; };

  async function lire() { try { return prog() && prog().lireAccordEntraide ? await prog().lireAccordEntraide() : { ok: false, accord: null }; } catch (e) { return { ok: false, accord: null }; } }
  async function ecrire(v) { try { return prog() && prog().definirAccordEntraide ? await prog().definirAccordEntraide(v) : { ok: false }; } catch (e) { return { ok: false }; } }

  // 1) RÉGLAGES : une ligne comme les autres (classes de sequence-menu.css), avec (?) pour l'explication.
  // langue : celle du menu ; sans traduction, anglais.
  async function monterReglage(el, langue) {
    if (!el) return;
    const tr = function (c) { return (TX[langue || L] || TX.en)[c] || TX.en[c]; };
    const etat = await lire();
    if (!etat.ok) return;
    let accord = etat.accord;
    el.innerHTML = '<div class="mns-reglage mns-reglage-aide">' +
      '<div class="mns-reglage-info"><span class="mns-reglage-nom">' + esc(tr('titre')) +
      ' <button type="button" class="mns-aide-btn" aria-expanded="false" aria-controls="kbEntraideAide" aria-label="' + esc(tr('aide')) + '">?</button></span>' +
      '<span class="mns-reglage-etat" role="status"></span></div>' +
      '<button type="button" class="lect-btn lect-btn-clair mns-reglage-btn"></button>' +
      '<p class="mns-aide-texte" id="kbEntraideAide" hidden>' + esc(tr('texte')) + '</p></div>';
    const etatEl = el.querySelector('.mns-reglage-etat'), btnEl = el.querySelector('.mns-reglage-btn'),
      aide = el.querySelector('.mns-aide-btn'), texte = el.querySelector('.mns-aide-texte');
    function dessiner(erreur) {
      etatEl.textContent = erreur ? tr('erreur') : (accord === true ? tr('actif') : (accord === false ? tr('inactif') : tr('jamais')));
      btnEl.textContent = accord === true ? tr('retirer') : tr('autoriser');
    }
    aide.addEventListener('click', function () {
      texte.hidden = !texte.hidden;
      aide.setAttribute('aria-expanded', String(!texte.hidden));
    });
    btnEl.addEventListener('click', async function () {
      btnEl.disabled = true;
      const voulu = accord !== true, r = await ecrire(voulu);
      if (r && r.ok) accord = voulu;
      btnEl.disabled = false;
      dessiner(!(r && r.ok));
    });
    dessiner(false);
  }

  // 2) PREMIÈRE FOIS : renvoie true / false / null
  async function demanderSiPremiereFois() {
    const etat = await lire();
    if (!etat.ok || etat.accord !== null) return etat.accord;
    return new Promise(function (resolve) {
      const fond = document.createElement('div');
      fond.style.cssText = 'position:fixed;inset:0;z-index:1000;background:rgba(74,59,51,.55);display:flex;align-items:center;justify-content:center;padding:16px;';
      fond.innerHTML = '<div role="dialog" aria-modal="true" aria-labelledby="kbEntraideT" style="' + style + 'background:#fff;border:2px solid #F0A98B;border-radius:22px;max-width:440px;width:100%;padding:18px;box-shadow:6px 6px 20px rgba(102,80,69,.3);">' +
        '<h2 id="kbEntraideT" style="margin:0 0 8px;font-size:1.15rem;">' + esc(t('titre')) + '</h2><p style="margin:0 0 14px;line-height:1.4;">' + esc(t('texte')) + '</p>' +
        '<div style="display:flex;flex-direction:column;gap:8px;">' + btn(t('oui'), true) + btn(t('non'), false) + btn(t('plus_tard'), false) + '</div></div>';
      document.body.appendChild(fond);
      const boutons = fond.querySelectorAll('button');
      function fin(v) { document.removeEventListener('keydown', cle); fond.remove(); resolve(v); }
      async function choisir(v) { boutons.forEach(function (b) { b.disabled = true; }); const r = await ecrire(v); fin(r && r.ok ? v : null); }
      boutons[0].addEventListener('click', function () { choisir(true); });
      boutons[1].addEventListener('click', function () { choisir(false); });
      boutons[2].addEventListener('click', function () { fin(null); });
      function cle(e) { if (e.key === 'Escape') fin(null); }
      document.addEventListener('keydown', cle);
      boutons[0].focus();
    });
  }
  window.KebBekEntraide = { monterReglage: monterReglage, demanderSiPremiereFois: demanderSiPremiereFois, lire: lire };
})();
