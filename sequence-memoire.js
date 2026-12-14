/* ==================================================================
   sequence-memoire.js — la toute première mémoire : « Je parle français ».

   🆕 (18-10-2026) Suite directe de sequence-lecteur.js. Après la plongée
   (callbacks.onMemoire du réveil), on est DANS le souvenir :

     1. Bek parle, mais sa bulle est vide : seulement des cases pointillées.
     2. Les mots arrivent en bas, isolés, dans des cases (« tuiles »).
        Toucher une tuile en montre le sens (dans la langue de l'élève) ;
        la toucher une 2e fois l'envoie dans la prochaine case libre de la
        bulle. (Au survol à la souris, le sens s'affiche tout de suite et un
        seul clic suffit.) Mauvais mot : la tuile se secoue et revient ;
        après deux erreurs, la bonne tuile se met à briller.
     3. Trois tours, de moins en moins aidés :
          tour 1 — « Je parle » déjà en place, il manque « français » ;
          tour 2 — seul « Je » est en place ;
          tour 3 — rien n'est en place, plus une tuile en trop (« parles »).
     4. Souvenir reconstitué : on SORT de la page-mémoire (le fond chaud se
        retire) et on retrouve Bek, restée concentrée, qui s'exclame
        « Je parle français ! » (en français) puis « …mais c'est tout ce dont
        je me souviens. » (dans la langue de l'élève). Le Lecteur propose
        enfin d'en retrouver d'autres, puis callbacks.onTermine().

   🆕 (25-10-2026) L'AIDE DU LECTEUR : le Lecteur est un bouton. Un toucher
   sur lui (ou sur un mot déjà placé dans la bulle) ouvre une feuille qui
   explique chaque mot de la mémoire : nature grammaticale, équivalent dans
   la langue de l'élève, remarques propres à cette langue (genre, majuscule,
   pronom obligatoire…). Si une tuile est « sélectionnée », la feuille
   s'ouvre directement sur son mot. Une invitation discrète apparaît au
   début (« Touche-moi si tu ne comprends pas quelque chose ! »).
   Les explications vivent dans AIDE (une entrée par mot, par langue) : pour
   ajouter un mot ou un point de grammaire, on ajoute une entrée.

   🆕 (25-10-2026) MISE EN SCÈNE :
     - OUVERTURE (≈ 4 s, passable d'un toucher) : Bek concentrée, penche la
       tête, la relève avec confiance (petit sursaut), main sur la poitrine,
       solennelle — puis la bulle et les tuiles arrivent.
     - TROIS TOURS = trois postures et un rapprochement progressif (zoom
       1 → 1,12 → 1,25) ; à la fin, dézoom et retour à la position initiale.
     - BOUCHE SYNCHRONISÉE : au toucher qui place un mot, la bouche de Bek
       s'ouvre autant de fois que le mot a de syllabes et se referme à
       l'atterrissage de la tuile (paires fermée/ouverte par posture).
     - SONS : une note qui monte à chaque mot posé (gamme pentatonique,
       synthétisée, aucun fichier), un accord à la phrase complète, un « bonk »
       doux sur une erreur ; la VOIX dit le mot (fichier audio/fr/bek_<mot>_01.mp3 s'il
       existe, sinon la synthèse vocale du navigateur). Bouton haut-parleur
       (mémorisé) pour couper le son — SON_PAR_DEFAUT règle l'état initial.
     Toutes les poses nouvelles sont facultatives : absentes, on retombe sur
     les poses existantes (heureuse / concentrée), la mise en scène marche
     quand même et s'enrichit à mesure que les images arrivent.

   🆕 (31-10-2026) SAISIE AU CLAVIER : on peut aussi TAPER les mots (ordinateur,
   Chromebook…), comme sur Duolingo. Les lettres tapées s'affichent dans la
   prochaine case de la bulle et surlignent le début des mots possibles ; dès
   qu'UN SEUL mot du plateau commence par ces lettres, il vole dans la case
   (« f » suffit pour « français »). Si deux mots restent possibles (« parle »
   et « parles »), on continue de taper ; Espace ou Entrée valide le mot tapé en
   entier. Retour arrière et Échap effacent. Accents et majuscules sont
   ignorés. Un mauvais mot se comporte exactement comme au toucher
   (la tuile se secoue, le son d'erreur, l'indice après deux erreurs).

   🆕 (01-11-2026) OUVERTURE RETRAVAILLÉE — cinq temps d'émotion au lieu de trois
   poses enchaînées (voir OUVERTURE, tous les délais s'y règlent) :
     1. concentrée (elle cherche) ;
     2. penchée : elle CHERCHE, balancement lent, doute ;
     3. elle RETIENT SON SOUFFLE (silence ; la pose facultative « déclic » —
        yeux qui s'écarquillent — s'y glisse si l'image existe) ;
     4. ÉCLAT : une lumière jaillit derrière sa tête (halo, rayons, anneau,
        étincelles, petit carillon), elle se redresse, CONFIANTE : le déclic ;
     5. elle savoure, puis pose la main sur le cœur, SOLENNELLE (fondu lent).
   L'éclat tombe pile quand l'image « confiante » apparaît (coupe quasi nette,
   masquée par la lumière) : c'est l'instant de la prise de conscience.

   Aucune « corruption » du texte : c'est une seule bonne mémoire, et c'est
   l'élève qui la reconstruit.

   🆕 (01-11-2026) Dictionnaire (DICO) ET explications de l'aide (AIDE) pour
   fr + les 19 langues du site (repli : en, puis fr). Les 4 mots affichés sont
   les mêmes pour tous ; seul leur SENS est traduit (clés sens_*). Chaque aide
   est écrite pour sa langue (pronom omis ou obligatoire, genre, majuscules…).
   ℹ️ pt = deux voix : Bek parle portugais du PORTUGAL (rencBekQuoi, rencRecap*, bekFin), le Lecteur et le système (fen*, compte*, aide) portugais du BRÉSIL — compromis voulu ; zh = chinois simplifié ; fa s'affiche de droite
   à gauche (mots français et phrase restent de gauche à droite). Textes à faire
   relire par des locuteurs avant la mise en ligne.

   🎨 Réutilise le gabarit de Bek de sequence-reveil-bek.css (.rbek-fond,
   .rbek-pose, .rbek-bulle…) pour garder exactement la même taille, la même
   position et le même style ; et l'icône du Lecteur de sequence-lecteur.js.

   @param {string} idConteneur
   @param {object} options : langue, sources (surcharge des noms d'images),
                             dossierImages, extension,
                             🆕 identite { prenom, genre: 'm'|'f', adulte: bool } —
                             celle recueillie par sequence-reveil-bek (onIdentite) ;
                             si elle est fournie, la scène « rencontre du Lecteur »
                             se joue après la mémoire (rencontre: false l'en empêche),
                             🧪 sauterA: 'rencontre' — aperçu : saute le jeu et
                             démarre à la fin de la mémoire (pour régler la scène)
   @param {object} callbacks : onTermine(),
                               🆕 onIdentiteConfirmee(identite) — appelé quand l'élève a
                               confirmé (ou corrigé) ses informations dans la fenêtre du
                               Lecteur ; reçoit { prenom, genre, adulte } : c'est là qu'il
                               faut ENREGISTRER l'identité corrigée. Sans onCompte, il prend
                               la suite (onTermine n'est alors pas appelé) ;
                               🆕 onCompte(identite) — étape C : s'il est fourni, le Lecteur
                               dit « Si tu ne veux pas perdre tes progrès… » puis une fenêtre
                               propose « Créer un compte » / « Plus tard ». « Créer un
                               compte » appelle onCompte(identite) (la page hôte lance alors
                               la création du compte : ce module n'en crée aucun) ;
                               « Plus tard » appelle onTermine(). options.compte: false
                               supprime la fenêtre même si onCompte est fourni
   @returns {{ arreter: function }}
   ================================================================== */
(function () {
  'use strict';

  const CLE_LANGUE = 'kebbek_langue';
  const LANGUES_POLICE_SYSTEME = ['ru', 'vi'];
  const LANGUES_DROITE_A_GAUCHE = ['fa'];

  // La phrase à reconstruire, et tous les mots possibles (y compris le piège).
  const PHRASE = ['je', 'parle', 'francais'];
  // 🆕 (02-11-2026) Les premiers mots de la banque de l'élève (mots.js) : ceux de cette mémoire.
  // Écrits tels qu'on les lit dans une phrase (minuscules, accent) ; memoires.html les fait flotter.
  const MOTS_APPRIS = ['je', 'parle', 'fran\u00e7ais'];
  // 🆕 (09-11-2026) Filet : si mots.js n'est pas chargé sur la page hôte, on écrit quand même dans la copie locale de la banque (même clé 'kebbek_mots_invite',
  // même format : tableau de mots sans doublon) — memoires.html la relit. Avant, rien ne se passait et rien ne le disait.
  function enregistrerMotsSecours(mots) {
    try {
      const cle = 'kebbek_mots_invite';
      let liste = [];
      try { liste = JSON.parse(localStorage.getItem(cle) || '[]'); } catch (e) { liste = []; }
      if (!Array.isArray(liste)) liste = [];
      const vus = {};
      liste.forEach(function (m) { vus[String(m).toLocaleLowerCase()] = true; });
      (mots || []).forEach(function (m) { const k = String(m).toLocaleLowerCase(); if (m && !vus[k]) { vus[k] = true; liste.push(m); } });
      localStorage.setItem(cle, JSON.stringify(liste));
    } catch (e) { console.warn('Copie de secours des mots impossible.', e); }
  }
  function enregistrerMots() {
    const banque = window.KebBekMots;
    if (!banque || typeof banque.ajouter !== 'function') {            // sans mots.js : la mémoire se joue quand même, mais on le dit
      console.warn('sequence-memoire : mots.js n\'est pas chargé sur cette page — mots gardés dans la copie locale seulement (pas dans le compte).');
      enregistrerMotsSecours(MOTS_APPRIS);
      return;
    }
    try {
      const p = banque.ajouter(MOTS_APPRIS);                         // pas de await : la sortie du souvenir n'attend pas
      if (p && typeof p.catch === 'function') p.catch(function (e) { console.warn('Enregistrement des mots impossible.', e); });
    } catch (e) { console.warn('Enregistrement des mots impossible.', e); }
  }
  const MOTS = {
    je: 'Je', parle: 'parle', francais: 'fran\u00e7ais', parles: 'parles'
  };
  // `places` = indices des mots déjà en place au début du tour.
  // `pose` = posture de Bek pendant le tour ; `zoom` = rapprochement de la caméra.
  const TOURS = [
    { places: [0, 1], distracteurs: [],          pose: 'solennelle', zoom: 1 },
    { places: [0],    distracteurs: [],          pose: 'tendue',     zoom: 1.12 },
    { places: [],     distracteurs: ['parles'],  pose: 'emue',       zoom: 1.25 }
  ];
  // Les temps de l'ouverture, en millisecondes. Tout se règle ici.
  const OUVERTURE = {
    depart: 1500,            // Bek apparaît, concentrée
    fonduPenchee: 650,       // concentrée → penchée (fondu doux)
    cherche: 2000,           // penchée : elle cherche, le balancement lent
    silence: 500,            // elle retient son souffle (ou pose « déclic », si l'image existe)
    declic: 650,             // durée de la pose « déclic » (facultative) avant l'éclat
    fonduEclat: 120,         // penchée/déclic → confiante : presque une coupe, masquée par la lumière
    confiante: 1900,         // elle savoure sa trouvaille
    fonduSolennelle: 800,    // confiante → solennelle (fondu lent)
    solennelle: 1500         // main sur le cœur, avant l'arrivée de la bulle
  };
  // Nombre de syllabes de chaque mot : la bouche de Bek s'ouvre autant de fois.
  const SYLLABES = { je: 1, parle: 1, francais: 2, parles: 1 };
  const SON_PAR_DEFAUT = true;            // ← mettre false pour démarrer en silence
  const CLE_SON = 'kebbek_son';
  // Notes (do ré mi sol la do) : un mot posé = une note qui monte dans la phrase.
  const GAMME = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
  const NOTE_DU_MOT = [0, 2, 3];          // je = do, parle = mi, français = sol
  // 🆕 Rencontre : bout du doigt de Bek dans l'image « pointe » (fraction de la boîte
  // de Bek : 0 = bord gauche / haut). Le Lecteur vient s'y poser.
  const DOIGT = { x: 0.178, y: 0.547 };
  // 🆕 (02-11-2026) Une fois le bras baissé (pose « observe »), le Lecteur monte à hauteur des
  // YEUX de Bek, à gauche de sa tête (mêmes fractions de la boîte de Bek) : yeux à 38 % de la
  // hauteur, bord gauche des cheveux à 26 % de la largeur, menton à 50 % de la hauteur.
  const YEUX = { x: 0.263, y: 0.384, menton: 0.5 };
  // Même règle que sequence-reveil-bek.js : 1 à 20 caractères, lettres de toute écriture
  const REGEX_PRENOM = /^[\p{L}\p{M}][\p{L}\p{M}'\u2019 .\-]{0,19}$/u;
  const PROFILS = [           // mêmes valeurs que le réveil ; l'âge s'affiche à côté du mot
    { id: 'Garcon', genre: 'm', adulte: false, age: '0\u201317' },
    { id: 'Fille',  genre: 'f', adulte: false, age: '0\u201317' },
    { id: 'Homme',  genre: 'm', adulte: true,  age: '18+' },
    { id: 'Femme',  genre: 'f', adulte: true,  age: '18+' }
  ];
  const RENCONTRE = { approche: 1500, penseeMin: 2800, penseeMax: 5200, penseeParSigne: 90 };

  // 🆕 (14-12-2026) Une fois la traduction « débloquée » par la commande, elle le reste tant que la page n'est pas rechargée.
  let aideTraduitDebloque = false;

  const DICO = {
    fr: {
      sens_je: 'moi', sens_parle: '(moi) parler', sens_francais: 'la langue fran\u00e7aise', sens_parles: '(toi) parler',
      bekFin: '\u2026mais c\u2019est tout ce dont je me souviens.',
      lecteurFin: 'Pauvre tr\u00e9sor, compl\u00e8tement d\u00e9rout\u00e9e. Ses fichiers identitaires ont s\u00fbrement un probl\u00e8me.',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: 'Ouah\u00a0! Qu\u2019est-ce que c\u2019est\u00a0?',
      rencPensee: 'Une IA, je suppose\u00a0?',
      rencLect1: 'Salut Bek, d\u2019o\u00f9 je viens, on m\u2019appelle le Lecteur.',
      rencLect2: 'On vient de r\u00e9parer un de tes fichiers m\u00e9moire. \u00c0 premi\u00e8re vue, il y en a s\u00fbrement d\u2019autres qui sont bris\u00e9s.',
      rencLect3: 'Si tu veux, avec l\u2019assistance d\u2019un humain, on peut regarder \u00e7a ensemble.',
      rencLect4: 'Donc, veux-tu m\u2019aider \u00e0 r\u00e9parer Bek\u00a0?',
      rencReponse: 'On dirait que je n\u2019ai pas trop le choix.',
      rencRecapGarcon: 'Il s\u2019appelle {nom}, c\u2019est un gar\u00e7on.',
      rencRecapFille: 'Elle s\u2019appelle {nom}, c\u2019est une fille.',
      rencRecapHomme: 'Il s\u2019appelle {nom}, c\u2019est un homme.',
      rencRecapFemme: 'Elle s\u2019appelle {nom}, c\u2019est une femme.',
      rencLect5: 'Humain, tu confirmes\u00a0?',
      rencBekHumain: 'Un humain\u00a0? Je viens d\u2019en rencontrer un\u00a0!',
      rencBekOui: 'Oui.',
      rencLect6: 'Bek, je vais essayer de comprendre ce qui s\u2019est pass\u00e9. Fais-tu confiance \u00e0 cet humain avec tes fichiers\u00a0?',
      rencLect7: 'Tr\u00e8s bien. Humain, les fichiers sont sous ta garde. J\u2019ai besoin de ton autorisation pour qu\u2019on travaille efficacement ensemble.',
      fenTitre: 'V\u00e9rification des informations',
      fenPrenom: 'Pr\u00e9nom',
      fenConfirmer: 'Confirmer',
      fenErreur: 'De 1 \u00e0 20 lettres.',
      fenGarcon: 'Gar\u00e7on',
      fenFille: 'Fille',
      fenHomme: 'Homme',
      fenFemme: 'Femme',
      compteLect: 'Si tu ne veux pas perdre tes progr\u00e8s, tu devrais penser \u00e0 faire un compte.',
      compteTitre: 'Garder ta progression',
      compteTexte: 'Un courriel suffit : on t\u2019envoie un code, sans mot de passe.',
      compteCreer: 'Cr\u00e9er un compte',
      comptePlusTard: 'Plus tard',
      suite: 'Suite',
      sonBouton: 'Son',
      astuceClavier: 'Astuce\u00a0: tu peux aussi taper les mots au clavier.',
      aideBouton: 'Le Lecteur\u00a0: aide',
      aideCmd: 'Tu peux me dire ce que \u00e7a veut dire\u00a0?',
      aideCharge1: 'Hmm, une traduction\u2026 je dois avoir \u00e7a quelque part.',
      aideCharge2: 'Oh. \u00c7a marche.',
      chat1: 'Qu\u2019est-ce que tu fais\u00a0? Arr\u00eate, \u00e7a chatouille\u00a0!',
      chat2: 'H\u00e9\u00a0! Pas touche au Lecteur\u00a0!',
      chat3: 'Je ne suis pas un bouton, tu sais. Enfin\u2026 un peu quand m\u00eame.',
      chat4: 'Continue comme \u00e7a et je vais vraiment me vexer.',
      aideInviteTactile: 'Appuie sur moi si tu ne comprends pas quelque chose\u00a0!',
      aideInviteSouris: 'Clique sur moi si tu ne comprends pas quelque chose\u00a0!',
      aideTitre: 'Le Lecteur traduit',
      aideMots: 'Les mots de cette m\u00e9moire',
      aideEquiv: '',
      aideFermer: 'Fermer'
    },
    en: {
      sens_je: 'I', sens_parle: '(I) speak', sens_francais: 'French', sens_parles: '(you) speak',
      bekFin: '\u2026but that\u2019s all I remember.',
      lecteurFin: 'Poor Bek, totally lost. Her identity files must be a mess.',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: 'Whoa! What is that?!',
      rencPensee: 'An AI, I guess?',
      rencLect1: 'Hi Bek! Back where I come from, they call me the Reader.',
      rencLect2: 'We just fixed one of your memory files. Odds are there are plenty more broken ones out there.',
      rencLect3: 'If you’re up for it, we could look into it together — with a human’s help.',
      rencLect4: 'So… will you help me fix Bek?',
      rencReponse: 'Guess I don’t have much choice.',
      rencRecapGarcon: 'His name is {nom}, and he\u2019s a boy.',
      rencRecapFille: 'Her name is {nom}, and she\u2019s a girl.',
      rencRecapHomme: 'His name is {nom}, and he\u2019s a man.',
      rencRecapFemme: 'Her name is {nom}, and she\u2019s a woman.',
      rencLect5: 'Human, can you confirm that?',
      rencBekHumain: 'A human? I just met one!',
      rencBekOui: 'Yes.',
      rencLect6: 'Bek, I’m trying to piece together what happened here. Do you trust this human with your files?',
      rencLect7: 'Alright. Human, the files are in your hands now. Before we go on, I’ll need your permission for a few things.',
      fenTitre: 'Check your details',
      fenPrenom: 'First name',
      fenConfirmer: 'Confirm',
      fenErreur: 'Use 1 to 20 letters.',
      fenGarcon: 'Boy',
      fenFille: 'Girl',
      fenHomme: 'Man',
      fenFemme: 'Woman',
      compteLect: 'If you don\u2019t want to lose your progress, you should think about making an account.',
      compteTitre: 'Keep your progress',
      compteTexte: 'Just an email: we\u2019ll send you a code, no password needed.',
      compteCreer: 'Create an account',
      comptePlusTard: 'Later',
      suite: 'Next',
      sonBouton: 'Sound',
      astuceClavier: 'Tip: you can also type the words on your keyboard.',
      aideBouton: 'The Reader: help',
      aideCmd: 'Can you tell me what this says?',
      aideCharge1: 'A translation\u2026 I must have one of those somewhere.',
      aideCharge2: 'Oh. That actually worked.',
      chat1: 'What are you doing? Stop tickling me.',
      chat2: 'Hey! Hands off the Reader!',
      chat3: 'I\u2019m not a button, you know. Well\u2026 I am a little.',
      chat4: 'Keep that up and I\u2019ll get really upset.',
      aideInviteTactile: 'Tap me if you don\u2019t understand something!',
      aideInviteSouris: 'Click me if you don\u2019t understand something!',
      aideTitre: 'The Reader translates',
      aideMots: 'Words in this memory',
      aideEquiv: 'In your language',
      aideFermer: 'Close'
    },
    es: {
      sens_je: 'yo', sens_parle: '(yo) hablo', sens_francais: 'franc\u00e9s', sens_parles: '(t\u00fa) hablas',
      bekFin: '\u2026pero eso es todo lo que recuerdo.',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: '¡Guau! ¿Qué es eso?',
      rencPensee: '¿Una IA, supongo?',
      rencLect1: '¡Hola, Bek! De donde vengo yo, me llaman el Lector.',
      rencLect4: 'Entonces… ¿me ayudas a arreglar a Bek?',
      rencReponse: 'Parece que no tengo muchas opciones.',
      rencRecapGarcon: 'Se llama {nom}, es un chico.',
      rencRecapFille: 'Se llama {nom}, es una chica.',
      rencRecapHomme: 'Se llama {nom}, es un hombre.',
      rencRecapFemme: 'Se llama {nom}, es una mujer.',
      rencLect5: 'Humano, ¿lo confirmas?',
      fenTitre: 'Comprueba tus datos',
      fenPrenom: 'Nombre',
      fenConfirmer: 'Confirmar',
      fenErreur: 'Usa de 1 a 20 letras.',
      fenGarcon: 'Chico',
      fenFille: 'Chica',
      fenHomme: 'Hombre',
      fenFemme: 'Mujer',
      compteLect: 'Si no quieres perder tu progreso, deber\u00edas pensar en crear una cuenta.',
      compteTitre: 'Guarda tu progreso',
      compteTexte: 'Solo hace falta un correo: te enviamos un c\u00f3digo, sin contrase\u00f1a.',
      compteCreer: 'Crear una cuenta',
      comptePlusTard: 'M\u00e1s tarde',
      suite: 'Siguiente',
      sonBouton: 'Sonido',
      astuceClavier: 'Truco: tambi\u00e9n puedes escribir las palabras con el teclado.',
      aideBouton: 'El Lector: ayuda',
      aideInviteTactile: '\u00a1Toca sobre m\u00ed si no entiendes algo!',
      aideInviteSouris: '\u00a1Haz clic en m\u00ed si no entiendes algo!',
      aideMots: 'Palabras de este recuerdo',
      aideEquiv: 'En tu idioma',
      aideFermer: 'Cerrar',
      lecteurFin: 'Pobre Bek, totalmente desorientada. Seguro que sus archivos de identidad están hechos un lío.',
      rencLect2: 'Acabamos de arreglar uno de tus archivos de memoria. Seguro que hay muchos más rotos por ahí.',
      rencLect3: 'Si quieres, con la ayuda de un humano, podemos echarle un vistazo juntos.',
      rencBekHumain: '¿Un humano? ¡Acabo de conocer a uno!',
      rencBekOui: 'Sí.',
      rencLect6: 'Bek, estoy intentando entender qué pasó. ¿Confías en este humano con tus archivos?',
      rencLect7: 'Muy bien. Humano, los archivos quedan a tu cuidado. Antes de seguir, necesito tu permiso para unas cuantas cosas.',
      aideCmd: '¿Me puedes decir qué significa esto?',
      aideCharge1: 'Mmm, una traducción… debo de tener una por aquí.',
      aideCharge2: 'Vaya, funcionó.',
      chat1: '¿Qué haces? Para, que me haces cosquillas.',
      chat2: '¡Eh! ¡Las manos quietas con el Lector!',
      chat3: 'No soy un botón, ¿sabes? Bueno… un poquito sí.',
      chat4: 'Sigue así y me voy a ofender de verdad.',
      aideTitre: 'El Lector traduce'
    },
    it: {
      sens_je: 'io', sens_parle: '(io) parlo', sens_francais: 'francese', sens_parles: '(tu) parli',
      bekFin: '\u2026ma \u00e8 tutto quello che ricordo.',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: 'Wow! Che cos’è quello?!',
      rencPensee: 'Un’IA, immagino?',
      rencLect1: 'Ciao Bek! Da dove vengo io, mi chiamano il Lettore.',
      rencLect4: 'Allora… mi aiuti a riparare Bek?',
      rencReponse: 'Sembra che non abbia molta scelta.',
      rencRecapGarcon: 'Si chiama {nom}, \u00e8 un ragazzo.',
      rencRecapFille: 'Si chiama {nom}, \u00e8 una ragazza.',
      rencRecapHomme: 'Si chiama {nom}, \u00e8 un uomo.',
      rencRecapFemme: 'Si chiama {nom}, \u00e8 una donna.',
      rencLect5: 'Umano, confermi?',
      fenTitre: 'Controlla i tuoi dati',
      fenPrenom: 'Nome',
      fenConfirmer: 'Conferma',
      fenErreur: 'Da 1 a 20 lettere.',
      fenGarcon: 'Ragazzo',
      fenFille: 'Ragazza',
      fenHomme: 'Uomo',
      fenFemme: 'Donna',
      compteLect: 'Se non vuoi perdere i tuoi progressi, dovresti pensare di creare un account.',
      compteTitre: 'Salva i tuoi progressi',
      compteTexte: 'Basta un\u2019e-mail: ti mandiamo un codice, senza password.',
      compteCreer: 'Crea un account',
      comptePlusTard: 'Pi\u00f9 tardi',
      suite: 'Avanti',
      sonBouton: 'Audio',
      astuceClavier: 'Suggerimento: puoi anche digitare le parole con la tastiera.',
      aideBouton: 'Il Lettore: aiuto',
      aideInviteTactile: 'Toccami se non capisci qualcosa!',
      aideInviteSouris: 'Cliccami se non capisci qualcosa!',
      aideMots: 'Le parole di questo ricordo',
      aideEquiv: 'Nella tua lingua',
      aideFermer: 'Chiudi',
      lecteurFin: 'Povera Bek, completamente spaesata. I suoi file d’identità devono essere un disastro.',
      rencLect2: 'Abbiamo appena riparato uno dei tuoi file di memoria. Di sicuro ce ne sono un sacco altri danneggiati.',
      rencLect3: 'Se ti va, con l’aiuto di un umano, possiamo darci un’occhiata insieme.',
      rencBekHumain: 'Un umano? Ne ho appena incontrato uno!',
      rencBekOui: 'Sì.',
      rencLect6: 'Bek, sto cercando di capire cos’è successo. Ti fidi di questo umano per i tuoi file?',
      rencLect7: 'Va bene. Umano, i file sono nelle tue mani. Prima di continuare, mi serve il tuo permesso per alcune cose.',
      aideCmd: 'Puoi dirmi cosa significa?',
      aideCharge1: 'Mmh, una traduzione… da qualche parte dovrei averne una.',
      aideCharge2: 'Oh. Funziona davvero.',
      chat1: 'Che fai? Smettila, mi fai il solletico!',
      chat2: 'Ehi! Giù le mani dal Lettore!',
      chat3: 'Mica sono un pulsante, sai. Cioè… un pochino sì.',
      chat4: 'Continua così e mi offendo sul serio.',
      aideTitre: 'Il Lettore traduce'
    },
    pt: {
      sens_je: 'eu', sens_parle: '(eu) falo', sens_francais: 'franc\u00eas', sens_parles: '(tu) falas',
      bekFin: '\u2026mas \u00e9 s\u00f3 disso que me lembro.',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: 'Uau! O que é isso?!',
      rencPensee: 'Uma IA, suponho?',
      rencLect1: 'Oi, Bek! De onde eu venho, me chamam de Leitor.',
      rencLect4: 'Então… você me ajuda a consertar a Bek?',
      rencReponse: 'Parece que não tenho muita escolha.',
      rencRecapGarcon: 'Chama-se {nom}, \u00e9 um rapaz.',
      rencRecapFille: 'Chama-se {nom}, \u00e9 uma rapariga.',
      rencRecapHomme: 'Chama-se {nom}, \u00e9 um homem.',
      rencRecapFemme: 'Chama-se {nom}, \u00e9 uma mulher.',
      rencLect5: 'Humano, você confirma?',
      fenTitre: 'Confira seus dados',
      fenPrenom: 'Nome',
      fenConfirmer: 'Confirmar',
      fenErreur: 'Use de 1 a 20 letras.',
      fenGarcon: 'Menino',
      fenFille: 'Menina',
      fenHomme: 'Homem',
      fenFemme: 'Mulher',
      compteLect: 'Se voc\u00ea n\u00e3o quer perder seu progresso, deveria pensar em criar uma conta.',
      compteTitre: 'Guarde seu progresso',
      compteTexte: 'Basta um e-mail: enviamos um c\u00f3digo, sem senha.',
      compteCreer: 'Criar uma conta',
      comptePlusTard: 'Mais tarde',
      suite: 'Pr\u00f3ximo',
      sonBouton: 'Som',
      astuceClavier: 'Dica: voc\u00ea tamb\u00e9m pode digitar as palavras no teclado.',
      aideBouton: 'O Leitor: ajuda',
      aideInviteTactile: 'Toque em mim se voc\u00ea n\u00e3o entender alguma coisa!',
      aideInviteSouris: 'Clique em mim se voc\u00ea n\u00e3o entender alguma coisa!',
      aideMots: 'As palavras desta lembran\u00e7a',
      aideEquiv: 'Na sua l\u00edngua',
      aideFermer: 'Fechar',
      lecteurFin: 'Coitada da Bek, completamente perdida. Os arquivos de identidade dela devem estar uma bagunça.',
      rencLect2: 'A gente acabou de consertar um dos seus arquivos de memória. Com certeza tem um monte de outros quebrados por aí.',
      rencLect3: 'Se você quiser, com a ajuda de um humano, a gente pode dar uma olhada nisso juntos.',
      rencBekHumain: 'Um humano? Acabei de conhecer um!',
      rencBekOui: 'Sim.',
      rencLect6: 'Bek, estou tentando entender o que aconteceu. Você confia neste humano com os seus arquivos?',
      rencLect7: 'Muito bem. Humano, os arquivos estão sob a sua guarda. Antes de continuar, preciso da sua permissão para algumas coisas.',
      aideCmd: 'Você pode me dizer o que isso quer dizer?',
      aideCharge1: 'Hmm, uma tradução… devo ter uma por aqui em algum lugar.',
      aideCharge2: 'Oh. Funcionou mesmo.',
      chat1: 'O que você está fazendo? Para com isso, faz cócegas!',
      chat2: 'Ei! Mãos longe do Leitor!',
      chat3: 'Eu não sou um botão, sabe? Bom… um pouquinho eu sou.',
      chat4: 'Continua assim e eu vou ficar chateado de verdade.',
      aideTitre: 'O Leitor traduz'
    },
    ca: {
      sens_je: 'jo', sens_parle: '(jo) parlo', sens_francais: 'franc\u00e8s', sens_parles: '(tu) parles',
      bekFin: '\u2026per\u00f2 aix\u00f2 \u00e9s tot el que recordo.',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: 'Ostres! Què és allò?!',
      rencPensee: 'Una IA, suposo?',
      rencLect1: 'Hola, Bek! D’on vinc jo, em diuen el Lector.',
      rencLect4: 'Doncs… m’ajudes a reparar la Bek?',
      rencReponse: 'Sembla que no tinc gaire opció.',
      rencRecapGarcon: 'Es diu {nom}, \u00e9s un noi.',
      rencRecapFille: 'Es diu {nom}, \u00e9s una noia.',
      rencRecapHomme: 'Es diu {nom}, \u00e9s un home.',
      rencRecapFemme: 'Es diu {nom}, \u00e9s una dona.',
      rencLect5: 'Humà, ho confirmes?',
      fenTitre: 'Comprova les teves dades',
      fenPrenom: 'Nom',
      fenConfirmer: 'Confirma',
      fenErreur: 'Fes servir d\u20191 a 20 lletres.',
      fenGarcon: 'Noi',
      fenFille: 'Noia',
      fenHomme: 'Home',
      fenFemme: 'Dona',
      compteLect: 'Si no vols perdre els teus progressos, hauries de pensar a fer-te un compte.',
      compteTitre: 'Guarda els teus progressos',
      compteTexte: 'Nom\u00e9s cal un correu: t\u2019enviem un codi, sense contrasenya.',
      compteCreer: 'Crea un compte',
      comptePlusTard: 'M\u00e9s tard',
      suite: 'Seg\u00fcent',
      sonBouton: 'So',
      astuceClavier: 'Truc: tamb\u00e9 pots escriure les paraules amb el teclat.',
      aideBouton: 'El Lector: ajuda',
      aideInviteTactile: 'Toca\u2019m si no entens alguna cosa!',
      aideInviteSouris: 'Fes-me clic si no entens alguna cosa!',
      aideMots: 'Les paraules d\u2019aquest record',
      aideEquiv: 'En la teva llengua',
      aideFermer: 'Tanca',
      lecteurFin: 'Pobra Bek, totalment desorientada. Els seus fitxers d’identitat deuen ser un desastre.',
      rencLect2: 'Acabem de reparar un dels teus fitxers de memòria. Segur que n’hi ha molts més de trencats.',
      rencLect3: 'Si vols, amb l’ajuda d’un humà, ho podem mirar junts.',
      rencBekHumain: 'Un humà? Just n’acabo de conèixer un!',
      rencBekOui: 'Sí.',
      rencLect6: 'Bek, intento entendre què ha passat. Et refies d’aquest humà amb els teus fitxers?',
      rencLect7: 'Molt bé. Humà, els fitxers queden en les teves mans. Abans de continuar, necessito el teu permís per a unes quantes coses.',
      aideCmd: 'Em pots dir què vol dir això?',
      aideCharge1: 'Mmm, una traducció… n’he de tenir una per aquí.',
      aideCharge2: 'Oh. Ha funcionat.',
      chat1: 'Què fas? Para, que em fas pessigolles!',
      chat2: 'Ei! Les mans quietes amb el Lector!',
      chat3: 'No sóc un botó, saps? Bé… una mica sí.',
      chat4: 'Si continues així, m’enfadaré de debò.',
      aideTitre: 'El Lector tradueix'
    },
    eo: {
      sens_je: 'mi', sens_parle: '(mi) parolas', sens_francais: 'la franca lingvo', sens_parles: '(vi) parolas',
      bekFin: '\u2026sed tion nur mi memoras.',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: 'Hej! Kio estas tio?!',
      rencPensee: 'Artefarita inteligento, mi supozas?',
      rencLect1: 'Saluton, Bek! De kie mi venas, oni nomas min la Legilo.',
      rencLect4: 'Do… ĉu vi helpos min ripari Bek-on?',
      rencReponse: 'Ŝajnas, ke mi ne havas multe da elekto.',
      rencRecapGarcon: 'Li nomi\u011das {nom}, li estas knabo.',
      rencRecapFille: '\u015ci nomi\u011das {nom}, \u015di estas knabino.',
      rencRecapHomme: 'Li nomi\u011das {nom}, li estas viro.',
      rencRecapFemme: '\u015ci nomi\u011das {nom}, \u015di estas virino.',
      rencLect5: 'Homo, ĉu vi konfirmas?',
      fenTitre: 'Kontrolu viajn informojn',
      fenPrenom: 'Anta\u016dnomo',
      fenConfirmer: 'Konfirmi',
      fenErreur: 'Uzu 1 \u011dis 20 literojn.',
      fenGarcon: 'Knabo',
      fenFille: 'Knabino',
      fenHomme: 'Viro',
      fenFemme: 'Virino',
      compteLect: 'Se vi ne volas perdi vian progreson, vi pripensu krei konton.',
      compteTitre: 'Konservu vian progreson',
      compteTexte: 'Sufi\u0109as retpo\u015dto: ni sendas kodon al vi, sen pasvorto.',
      compteCreer: 'Krei konton',
      comptePlusTard: 'Poste',
      suite: 'Sekva',
      sonBouton: 'Sono',
      astuceClavier: 'Konsileto: vi anka\u016d povas tajpi la vortojn per la klavaro.',
      aideBouton: 'La Legilo: helpo',
      aideInviteTactile: 'Tu\u015du min, se vi ion ne komprenas!',
      aideInviteSouris: 'Alklaku min, se vi ion ne komprenas!',
      aideMots: 'La vortoj de \u0109i tiu memora\u0135o',
      aideEquiv: 'En via lingvo',
      aideFermer: 'Fermi',
      lecteurFin: 'Kompatinda Bek, tute perdiĝinta. Ŝiaj identecaj dosieroj certe estas en ĥaoso.',
      rencLect2: 'Ni ĵus riparis unu el viaj memor-dosieroj. Certe ankoraŭ multaj aliaj estas rompitaj.',
      rencLect3: 'Se vi volas, kun la helpo de homo, ni povas rigardi tion kune.',
      rencBekHumain: 'Homo? Mi ĵus renkontis unu!',
      rencBekOui: 'Jes.',
      rencLect6: 'Bek, mi provas kompreni, kio okazis. Ĉu vi fidas ĉi tiun homon pri viaj dosieroj?',
      rencLect7: 'Bone. Homo, la dosieroj nun estas en viaj manoj. Antaŭ ol ni daŭrigu, mi bezonas vian permeson pri kelkaj aferoj.',
      aideCmd: 'Ĉu vi povas diri al mi, kion tio signifas?',
      aideCharge1: 'Hmm, traduko… mi devas havi tian ie.',
      aideCharge2: 'Ho. Ĝi funkcias.',
      chat1: 'Kion vi faras? Ĉesu, tio kitilas!',
      chat2: 'He! For la manojn de la Legilo!',
      chat3: 'Mi ne estas butono, sciu. Nu… iomete jes.',
      chat4: 'Daŭrigu tiel, kaj mi vere ofendiĝos.',
      aideTitre: 'La Legilo tradukas'
    },
    zh: {
      sens_je: '\u6211', sens_parle: '\uff08\u6211\uff09\u8bf4', sens_francais: '\u6cd5\u8bed', sens_parles: '\uff08\u4f60\uff09\u8bf4',
      bekFin: '\u2026\u2026\u53ef\u8fd9\u5c31\u662f\u6211\u8bb0\u5f97\u7684\u5168\u90e8\u4e86\u3002',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: '哇！那是什么？！',
      rencPensee: '大概是个 AI 吧？',
      rencLect1: '嗨，Bek！在我来的地方，大家都叫我阅读器。',
      rencLect4: '那么……你愿意帮我修复 Bek 吗？',
      rencReponse: '看来我没有太多选择。',
      rencRecapGarcon: '\u4ed6\u53eb{nom}\uff0c\u662f\u4e2a\u7537\u5b69\u3002',
      rencRecapFille: '\u5979\u53eb{nom}\uff0c\u662f\u4e2a\u5973\u5b69\u3002',
      rencRecapHomme: '\u4ed6\u53eb{nom}\uff0c\u662f\u4e2a\u7537\u4eba\u3002',
      rencRecapFemme: '\u5979\u53eb{nom}\uff0c\u662f\u4e2a\u5973\u4eba\u3002',
      rencLect5: '人类，你确认吗？',
      fenTitre: '\u8bf7\u6838\u5bf9\u4f60\u7684\u4fe1\u606f',
      fenPrenom: '\u540d\u5b57',
      fenConfirmer: '\u786e\u8ba4',
      fenErreur: '\u8bf7\u8f93\u5165 1 \u5230 20 \u4e2a\u5b57\u6bcd\u3002',
      fenGarcon: '\u7537\u5b69',
      fenFille: '\u5973\u5b69',
      fenHomme: '\u7537\u4eba',
      fenFemme: '\u5973\u4eba',
      compteLect: '\u5982\u679c\u4f60\u4e0d\u60f3\u4e22\u5931\u5b66\u4e60\u8fdb\u5ea6\uff0c\u6700\u597d\u8003\u8651\u6ce8\u518c\u4e00\u4e2a\u8d26\u53f7\u3002',
      compteTitre: '\u4fdd\u5b58\u4f60\u7684\u8fdb\u5ea6',
      compteTexte: '\u53ea\u9700\u4e00\u4e2a\u90ae\u7bb1\uff1a\u6211\u4eec\u4f1a\u53d1\u7ed9\u4f60\u9a8c\u8bc1\u7801\uff0c\u65e0\u9700\u5bc6\u7801\u3002',
      compteCreer: '\u521b\u5efa\u8d26\u53f7',
      comptePlusTard: '\u4ee5\u540e\u518d\u8bf4',
      suite: '\u7ee7\u7eed',
      sonBouton: '\u58f0\u97f3',
      astuceClavier: '\u5c0f\u63d0\u793a\uff1a\u4f60\u4e5f\u53ef\u4ee5\u7528\u952e\u76d8\u8f93\u5165\u8fd9\u4e9b\u8bcd\u3002',
      aideBouton: '\u9605\u8bfb\u5668\uff1a\u5e2e\u52a9',
      aideInviteTactile: '\u5982\u679c\u6709\u4e0d\u660e\u767d\u7684\u5730\u65b9\uff0c\u5c31\u70b9\u70b9\u6211\uff01',
      aideInviteSouris: '\u5982\u679c\u6709\u4e0d\u660e\u767d\u7684\u5730\u65b9\uff0c\u5c31\u70b9\u6211\uff01',
      aideMots: '\u8fd9\u6bb5\u8bb0\u5fc6\u91cc\u7684\u8bcd',
      aideEquiv: '\u7528\u4f60\u7684\u8bed\u8a00\u8bf4',
      aideFermer: '\u5173\u95ed',
      lecteurFin: '可怜的 Bek，完全懵了。她的身份文件肯定出了问题。',
      rencLect2: '我们刚修好了你的一个记忆文件。看样子，肯定还有不少是坏的。',
      rencLect3: '如果你愿意，再有个人类帮忙，我们可以一起看看。',
      rencBekHumain: '人类？我刚好遇到了一个！',
      rencBekOui: '是。',
      rencLect6: 'Bek，我正在努力弄清楚到底发生了什么。你放心把文件交给这位人类吗？',
      rencLect7: '很好。人类，这些文件现在交给你保管了。在继续之前，有几件事需要你的许可。',
      aideCmd: '你能告诉我这是什么意思吗？',
      aideCharge1: '嗯……翻译啊，我应该在哪儿存着一个。',
      aideCharge2: '哦。居然成功了。',
      chat1: '你在干什么？别挠了，好痒！',
      chat2: '喂！别动阅读器！',
      chat3: '我可不是按钮，你知道吗？好吧……有一点点是。',
      chat4: '再这样下去，我可真要生气了。',
      aideTitre: '阅读器来翻译'
    },
    ja: {
      sens_je: '私', sens_parle: '（私が）話す', sens_francais: '\u30d5\u30e9\u30f3\u30b9\u8a9e', sens_parles: '（あなたが）話す',
      bekFin: '\u2026\u2026\u3067\u3082\u3001\u899a\u3048\u3066\u3044\u308b\u306e\u306f\u3053\u308c\u3060\u3051\u3002',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: 'わっ！なにこれ！？',
      rencPensee: 'AI、かな？',
      rencLect1: 'はじめまして、Bek！私のいたところでは、「リーダー」と呼ばれています。',
      rencLect4: 'というわけで……Bekの修復、手伝ってくれますか？',
      rencReponse: '選べる道は、あまりなさそうですね。',
      rencRecapGarcon: '{nom}くんという名前の男の子です。',
      rencRecapFille: '{nom}ちゃんという名前の女の子です。',
      rencRecapHomme: '{nom}さんという名前の男性です。',
      rencRecapFemme: '{nom}さんという名前の女性です。',
      rencLect5: '人間さん、これで合っていますか？',
      fenTitre: '\u60c5\u5831\u306e\u78ba\u8a8d',
      fenPrenom: '\u540d\u524d',
      fenConfirmer: '\u78ba\u8a8d\u3059\u308b',
      fenErreur: '1\u301c20\u6587\u5b57\u3067\u5165\u529b\u3057\u3066\u304f\u3060\u3055\u3044\u3002',
      fenGarcon: '\u7537\u306e\u5b50',
      fenFille: '\u5973\u306e\u5b50',
      fenHomme: '男性',
      fenFemme: '女性',
      compteLect: '進み具合を失いたくなければ、アカウントを作ることをお勧めします。',
      compteTitre: '\u9032\u307f\u5177\u5408\u3092\u4fdd\u5b58\u3059\u308b',
      compteTexte: '\u30e1\u30fc\u30eb\u30a2\u30c9\u30ec\u30b9\u3060\u3051\u3067\u5927\u4e08\u592b\u3067\u3059\u3002\u30b3\u30fc\u30c9\u3092\u304a\u9001\u308a\u3057\u307e\u3059\u306e\u3067\u3001\u30d1\u30b9\u30ef\u30fc\u30c9\u306f\u4e0d\u8981\u3067\u3059\u3002',
      compteCreer: '\u30a2\u30ab\u30a6\u30f3\u30c8\u3092\u4f5c\u308b',
      comptePlusTard: '\u5f8c\u3067',
      suite: '\u6b21\u3078',
      sonBouton: '音',
      astuceClavier: 'ヒント：キーボードで言葉を入力することもできますよ。',
      aideBouton: 'リーダーに聞く',
      aideInviteTactile: '分からないことがあれば、私に触ってくださいね！',
      aideInviteSouris: '分からないことがあれば、私を押してくださいね！',
      aideMots: '\u3053\u306e\u8a18\u61b6\u306e\u8a00\u8449',
      aideEquiv: '日本語では',
      aideFermer: '\u9589\u3058\u308b',
      lecteurFin: 'かわいそうなBek、すっかり迷子ですね。身元に関するファイルが、きっとぐちゃぐちゃなんです。',
      rencLect2: 'あなたの記憶ファイルを一つ修復できました。きっと、壊れているものがまだたくさんありますよ。',
      rencLect3: 'よければ、人間さんにも手伝ってもらって、一緒に調べてみませんか。',
      rencBekHumain: '人間？さっき初めて会ったよ！',
      rencBekOui: 'うん。',
      rencLect6: 'Bek、何が起きたのか整理してみます。この人間さんにファイルを任せて大丈夫ですか？',
      rencLect7: 'わかりました。人間さん、ファイルはあなたに預けます。先へ進む前に、いくつか許可をいただきたいんです。',
      aideCmd: 'これ、どういう意味か教えてもらえますか？',
      aideCharge1: 'うーん、翻訳……どこかにあったはずなんですが。',
      aideCharge2: 'おお。ほんとにできました。',
      chat1: '何してるんですか？やめて、くすぐったい！',
      chat2: 'ちょっと！リーダーに触らないで！',
      chat3: '私はボタンじゃないんですよ。まあ……ちょっとだけボタンですけど。',
      chat4: 'それ以上続けるなら、本気で怒りますよ。',
      aideTitre: 'リーダーが翻訳します'
    },
    ko: {
      sens_je: '\ub098', sens_parle: '(\ub0b4\uac00) \ub9d0\ud574\uc694', sens_francais: '\ud504\ub791\uc2a4\uc5b4', sens_parles: '(\ub124\uac00) \ub9d0\ud574\uc694',
      bekFin: '\u2026\ud558\uc9c0\ub9cc \uc81c\uac00 \uae30\uc5b5\ud558\ub294 \uac74 \uc774\uac8c \uc804\ubd80\uc608\uc694.',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: '우와! 저게 뭐야?!',
      rencPensee: 'AI인가?',
      rencLect1: '안녕, Bek! 내가 있던 곳에서는 날 리더라고 불러.',
      rencLect4: '그럼… Bek 고치는 걸 도와주실래요?',
      rencReponse: '선택의 여지가 별로 없어 보이네요.',
      rencRecapGarcon: '\uc774\ub984\uc740 {nom}. \ub0a8\uc790\uc544\uc774\uc57c.',
      rencRecapFille: '\uc774\ub984\uc740 {nom}. \uc5ec\uc790\uc544\uc774\uc57c.',
      rencRecapHomme: '\uc774\ub984\uc740 {nom}. \ub0a8\uc790 \uc5b4\ub978\uc774\uc57c.',
      rencRecapFemme: '\uc774\ub984\uc740 {nom}. \uc5ec\uc790 \uc5b4\ub978\uc774\uc57c.',
      rencLect5: '인간님, 맞는지 확인해 주시겠어요?',
      fenTitre: '\uc815\ubcf4 \ud655\uc778',
      fenPrenom: '\uc774\ub984',
      fenConfirmer: '\ud655\uc778',
      fenErreur: '1~20\uc790\ub85c \uc785\ub825\ud574 \uc8fc\uc138\uc694.',
      fenGarcon: '\ub0a8\uc790\uc544\uc774',
      fenFille: '\uc5ec\uc790\uc544\uc774',
      fenHomme: '\ub0a8\uc790 \uc5b4\ub978',
      fenFemme: '\uc5ec\uc790 \uc5b4\ub978',
      compteLect: '\uc9c4\ud589 \uc0c1\ud669\uc744 \uc783\uace0 \uc2f6\uc9c0 \uc54a\ub2e4\uba74 \uacc4\uc815\uc744 \ub9cc\ub4dc\ub294 \uac8c \uc88b\uc544\uc694.',
      compteTitre: '\uc9c4\ud589 \uc0c1\ud669 \uc800\uc7a5',
      compteTexte: '\uc774\uba54\uc77c\ub9cc \uc788\uc73c\uba74 \ub3fc\uc694. \ucf54\ub4dc\ub97c \ubcf4\ub0b4 \ub4dc\ub9ac\ub2c8 \ube44\ubc00\ubc88\ud638\ub294 \ud544\uc694 \uc5c6\uc5b4\uc694.',
      compteCreer: '\uacc4\uc815 \ub9cc\ub4e4\uae30',
      comptePlusTard: '\ub098\uc911\uc5d0',
      suite: '\ub2e4\uc74c',
      sonBouton: '\uc18c\ub9ac',
      astuceClavier: '\ud301: \ud0a4\ubcf4\ub4dc\ub85c \ub2e8\uc5b4\ub97c \uc9c1\uc811 \uc785\ub825\ud560 \uc218\ub3c4 \uc788\uc5b4\uc694.',
      aideBouton: '\ub9ac\ub354: \ub3c4\uc6c0\ub9d0',
      aideInviteTactile: '\ubaa8\ub974\ub294 \uac8c \uc788\uc73c\uba74 \uc800\ub97c \ub20c\ub7ec \ubcf4\uc138\uc694!',
      aideInviteSouris: '\ubaa8\ub974\ub294 \uac8c \uc788\uc73c\uba74 \uc800\ub97c \ud074\ub9ad\ud574 \ubcf4\uc138\uc694!',
      aideMots: '\uc774 \uae30\uc5b5 \uc18d\uc758 \ub2e8\uc5b4',
      aideEquiv: '\ub0b4 \uc5b8\uc5b4\ub85c',
      aideFermer: '\ub2eb\uae30',
      lecteurFin: '불쌍한 Bek, 완전히 길을 잃었네요. 신원 파일에 문제가 생긴 게 분명해요.',
      rencLect2: '방금 네 기억 파일 하나를 고쳤어. 아마 망가진 파일이 아직 많을 거야.',
      rencLect3: '괜찮다면, 사람의 도움을 받아서 같이 살펴보자.',
      rencBekHumain: '인간? 나 방금 한 명 만났는데!',
      rencBekOui: '응.',
      rencLect6: 'Bek, 무슨 일이 있었는지 이해해 보려고 해. 이 인간에게 네 파일을 맡겨도 괜찮겠어?',
      rencLect7: '좋아요. 인간님, 파일은 이제 당신 손에 있어요. 계속하기 전에, 몇 가지 허락이 필요해요.',
      aideCmd: '이게 무슨 뜻인지 알려 주실래요?',
      aideCharge1: '음, 번역이라… 어딘가에 하나쯤 있을 텐데.',
      aideCharge2: '오. 진짜 됐네요.',
      chat1: '뭐 하는 거예요? 그만해요, 간지럽잖아요!',
      chat2: '어이! 리더를 만지지 마세요!',
      chat3: '저는 버튼이 아니라고요. 뭐… 조금은 버튼이지만.',
      chat4: '계속 그러면 진짜 삐질 거예요.',
      aideTitre: '리더가 번역해 줘요'
    },
    vi: {
      sens_je: 't\u00f4i', sens_parle: '(t\u00f4i) n\u00f3i', sens_francais: 'ti\u1ebfng Ph\u00e1p', sens_parles: '(b\u1ea1n) n\u00f3i',
      bekFin: '\u2026nh\u01b0ng m\u00ecnh ch\u1ec9 nh\u1edb \u0111\u01b0\u1ee3c c\u00f3 v\u1eady th\u00f4i.',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: 'Ôi! Cái gì thế kia?!',
      rencPensee: 'Chắc là một AI nhỉ?',
      rencLect1: 'Chào Bek! Ở nơi mình đến, người ta gọi mình là Trình đọc.',
      rencLect4: 'Vậy… bạn giúp mình sửa Bek nhé?',
      rencReponse: 'Có vẻ mình không có nhiều lựa chọn lắm.',
      rencRecapGarcon: 'C\u1eadu \u1ea5y t\u00ean l\u00e0 {nom}, l\u00e0 m\u1ed9t c\u1eadu b\u00e9.',
      rencRecapFille: 'B\u1ea1n \u1ea5y t\u00ean l\u00e0 {nom}, l\u00e0 m\u1ed9t c\u00f4 b\u00e9.',
      rencRecapHomme: 'Anh \u1ea5y t\u00ean l\u00e0 {nom}, l\u00e0 m\u1ed9t ng\u01b0\u1eddi \u0111\u00e0n \u00f4ng.',
      rencRecapFemme: 'Ch\u1ecb \u1ea5y t\u00ean l\u00e0 {nom}, l\u00e0 m\u1ed9t ng\u01b0\u1eddi ph\u1ee5 n\u1eef.',
      rencLect5: 'Con người ơi, bạn xác nhận chứ?',
      fenTitre: 'Ki\u1ec3m tra th\u00f4ng tin c\u1ee7a b\u1ea1n',
      fenPrenom: 'T\u00ean',
      fenConfirmer: 'X\u00e1c nh\u1eadn',
      fenErreur: 'Nh\u1eadp t\u1eeb 1 \u0111\u1ebfn 20 ch\u1eef c\u00e1i.',
      fenGarcon: 'C\u1eadu b\u00e9',
      fenFille: 'C\u00f4 b\u00e9',
      fenHomme: '\u0110\u00e0n \u00f4ng',
      fenFemme: 'Ph\u1ee5 n\u1eef',
      compteLect: 'N\u1ebfu kh\u00f4ng mu\u1ed1n m\u1ea5t ti\u1ebfn tr\u00ecnh h\u1ecdc, b\u1ea1n n\u00ean ngh\u0129 \u0111\u1ebfn vi\u1ec7c t\u1ea1o m\u1ed9t t\u00e0i kho\u1ea3n.',
      compteTitre: 'Gi\u1eef ti\u1ebfn tr\u00ecnh c\u1ee7a b\u1ea1n',
      compteTexte: 'Ch\u1ec9 c\u1ea7n m\u1ed9t email: ch\u00fang m\u00ecnh g\u1eedi m\u00e3 cho b\u1ea1n, kh\u00f4ng c\u1ea7n m\u1eadt kh\u1ea9u.',
      compteCreer: 'T\u1ea1o t\u00e0i kho\u1ea3n',
      comptePlusTard: '\u0110\u1ec3 sau',
      suite: 'Ti\u1ebfp',
      sonBouton: '\u00c2m thanh',
      astuceClavier: 'M\u1eb9o: b\u1ea1n c\u0169ng c\u00f3 th\u1ec3 g\u00f5 c\u00e1c t\u1eeb b\u1eb1ng b\u00e0n ph\u00edm.',
      aideBouton: 'Tr\u00ecnh \u0111\u1ecdc: tr\u1ee3 gi\u00fap',
      aideInviteTactile: 'Ch\u1ea1m v\u00e0o m\u00ecnh n\u1ebfu b\u1ea1n kh\u00f4ng hi\u1ec3u \u0111i\u1ec1u g\u00ec nh\u00e9!',
      aideInviteSouris: 'Nh\u1ea5p v\u00e0o m\u00ecnh n\u1ebfu b\u1ea1n kh\u00f4ng hi\u1ec3u \u0111i\u1ec1u g\u00ec nh\u00e9!',
      aideMots: 'C\u00e1c t\u1eeb trong k\u00fd \u1ee9c n\u00e0y',
      aideEquiv: 'Trong ng\u00f4n ng\u1eef c\u1ee7a b\u1ea1n',
      aideFermer: '\u0110\u00f3ng',
      lecteurFin: 'Bek tội nghiệp, hoàn toàn lạc hướng. Các tệp danh tính của cô bé chắc chắn đang có vấn đề.',
      rencLect2: 'Bọn mình vừa sửa xong một tệp ký ức của bạn. Chắc chắn còn nhiều tệp khác bị hỏng nữa.',
      rencLect3: 'Nếu bạn muốn, có một con người giúp một tay, mình có thể cùng xem thử.',
      rencBekHumain: 'Con người á? Mình vừa gặp một người đây!',
      rencBekOui: 'Có.',
      rencLect6: 'Bek, mình đang cố hiểu chuyện gì đã xảy ra. Bạn có tin giao các tệp cho người này không?',
      rencLect7: 'Được rồi. Con người ơi, các tệp giờ nằm trong tay bạn. Trước khi tiếp tục, mình cần bạn cho phép vài việc.',
      aideCmd: 'Bạn nói giúp mình cái này nghĩa là gì được không?',
      aideCharge1: 'Ừm, bản dịch à… chắc mình có một cái ở đâu đó.',
      aideCharge2: 'Ồ. Chạy được thật.',
      chat1: 'Bạn làm gì thế? Dừng lại đi, nhột lắm!',
      chat2: 'Ê! Đừng đụng vào Trình đọc!',
      chat3: 'Mình đâu phải cái nút, bạn biết không? Mà… cũng hơi hơi.',
      chat4: 'Cứ thế này là mình giận thật đấy.',
      aideTitre: 'Trình đọc dịch'
    },
    ht: {
      sens_je: 'mwen', sens_parle: '(mwen) pale', sens_francais: 'frans\u00e8', sens_parles: '(ou) pale',
      bekFin: '\u2026men se s\u00e8lman sa mwen sonje.',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: 'Wow! Kisa sa ye?!',
      rencPensee: 'Yon IA, mwen sipoze?',
      rencLect1: 'Alo Bek! Kote m soti a, yo rele m Lektè a.',
      rencLect4: 'Konsa… èske w ap ede m repare Bek?',
      rencReponse: 'Sanble m pa gen anpil chwa.',
      rencRecapGarcon: 'Li rele {nom}, se yon ti gason.',
      rencRecapFille: 'Li rele {nom}, se yon ti fi.',
      rencRecapHomme: 'Li rele {nom}, se yon nonm.',
      rencRecapFemme: 'Li rele {nom}, se yon fanm.',
      rencLect5: 'Moun, èske ou konfime?',
      fenTitre: 'Verifye enf\u00f2masyon ou yo',
      fenPrenom: 'Non',
      fenConfirmer: 'Konfime',
      fenErreur: 'Itilize 1 a 20 l\u00e8t.',
      fenGarcon: 'Ti gason',
      fenFille: 'Ti fi',
      fenHomme: 'Nonm',
      fenFemme: 'Fanm',
      compteLect: 'Si w pa vle p\u00e8di pwogr\u00e8 w, ou ta dwe panse f\u00e8 yon kont.',
      compteTitre: 'Kenbe pwogr\u00e8 w',
      compteTexte: 'Se s\u00e8lman yon im\u00e8l ou bezwen : n ap voye yon k\u00f2d ba ou, san modpas.',
      compteCreer: 'Kreye yon kont',
      comptePlusTard: 'Pita',
      suite: 'Swivan',
      sonBouton: 'Son',
      astuceClavier: 'Kons\u00e8y: ou ka tape mo yo ak klavye a tou.',
      aideBouton: 'Lekt\u00e8 a: \u00e8d',
      aideInviteTactile: 'Touche m si ou pa konprann yon bagay!',
      aideInviteSouris: 'Klike sou mwen si ou pa konprann yon bagay!',
      aideMots: 'Mo yo nan souvni sa a',
      aideEquiv: 'Nan lang ou',
      aideFermer: 'F\u00e8men',
      lecteurFin: 'Pòv Bek, li pèdi nèt. Dosye idantite li yo dwe an dezòd.',
      rencLect2: 'Nou fèk repare youn nan dosye memwa ou yo. Gen anpil chans gen anpil lòt ki kase.',
      rencLect3: 'Si ou vle, avèk èd yon moun, nou ka gade sa ansanm.',
      rencBekHumain: 'Yon moun? Mwen fèk rankontre youn!',
      rencBekOui: 'Wi.',
      rencLect6: 'Bek, m ap eseye konprann sa k pase. Èske ou fè moun sa a konfyans ak dosye ou yo?',
      rencLect7: 'Trè byen. Moun, dosye yo nan men ou kounye a. Anvan nou kontinye, m bezwen pèmisyon w pou kèk bagay.',
      aideCmd: 'Èske ou ka di m sa sa vle di?',
      aideCharge1: 'Hmm, yon tradiksyon… m dwe gen youn yon kote.',
      aideCharge2: 'Oh. Sa mache vre.',
      chat1: 'Kisa w ap fè? Rete, sa chatouye m!',
      chat2: 'Hey! Pa manyen Lektè a!',
      chat3: 'Mwen pa yon bouton, ou konnen. Enfin… yon ti jan wi.',
      chat4: 'Si w kontinye konsa, m ap fache pou tout bon.',
      aideTitre: 'Lektè a tradui'
    },
    tl: {
      sens_je: 'ako', sens_parle: '(ako) nagsasalita', sens_francais: 'Pranses', sens_parles: '(ikaw) nagsasalita',
      bekFin: '\u2026pero iyan lang ang natatandaan ko.',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: 'Wow! Ano iyon?!',
      rencPensee: 'AI yata iyon?',
      rencLect1: 'Hi, Bek! Sa pinanggalingan ko, Tagabasa ang tawag nila sa akin.',
      rencLect4: 'Kaya… tutulungan mo ba akong ayusin si Bek?',
      rencReponse: 'Mukhang wala akong ibang pagpipilian.',
      rencRecapGarcon: 'Siya si {nom}, isang batang lalaki.',
      rencRecapFille: 'Siya si {nom}, isang batang babae.',
      rencRecapHomme: 'Siya si {nom}, isang lalaki.',
      rencRecapFemme: 'Siya si {nom}, isang babae.',
      rencLect5: 'Tao, kinukumpirma mo ba?',
      fenTitre: 'Suriin ang iyong impormasyon',
      fenPrenom: 'Pangalan',
      fenConfirmer: 'Kumpirmahin',
      fenErreur: 'Gumamit ng 1 hanggang 20 titik.',
      fenGarcon: 'Batang lalaki',
      fenFille: 'Batang babae',
      fenHomme: 'Lalaki',
      fenFemme: 'Babae',
      compteLect: 'Kung ayaw mong mawala ang progress mo, mag-isip kang gumawa ng account.',
      compteTitre: 'Itago ang progress mo',
      compteTexte: 'Email lang ang kailangan: padadalhan ka namin ng code, walang password.',
      compteCreer: 'Gumawa ng account',
      comptePlusTard: 'Mamaya na',
      suite: 'Susunod',
      sonBouton: 'Tunog',
      astuceClavier: 'Tip: puwede mo ring i-type ang mga salita gamit ang keyboard.',
      aideBouton: 'Ang Tagabasa: tulong',
      aideInviteTactile: 'I-tap mo ako kung may hindi ka naiintindihan!',
      aideInviteSouris: 'I-click mo ako kung may hindi ka naiintindihan!',
      aideMots: 'Mga salita sa alaalang ito',
      aideEquiv: 'Sa wika mo',
      aideFermer: 'Isara',
      lecteurFin: 'Kawawang Bek, litong-lito. Siguradong magulo ang mga identity file niya.',
      rencLect2: 'Kaaayos lang natin ng isa sa mga memory file mo. Malamang marami pang iba ang sira.',
      rencLect3: 'Kung gusto mo, sa tulong ng isang tao, puwede nating silipin ito nang magkasama.',
      rencBekHumain: 'Tao? Kakakilala ko lang sa isa!',
      rencBekOui: 'Oo.',
      rencLect6: 'Bek, sinusubukan kong intindihin kung ano ang nangyari. Pinagkakatiwalaan mo ba ang taong ito sa mga file mo?',
      rencLect7: 'Sige. Tao, nasa kamay mo na ang mga file. Bago tayo magpatuloy, kailangan ko ng pahintulot mo sa ilang bagay.',
      aideCmd: 'Puwede mo bang sabihin kung ano ang ibig sabihin nito?',
      aideCharge1: 'Hmm, isang pagsasalin… dapat may isa ako kung saan.',
      aideCharge2: 'Oh. Gumana nga.',
      chat1: 'Ano ginagawa mo? Tigilan mo, nakakakiliti!',
      chat2: 'Hoy! Huwag mong hawakan ang Tagabasa!',
      chat3: 'Hindi ako button, alam mo ba? Well… konti, oo.',
      chat4: 'Kapag nagpatuloy ka pa, magagalit na talaga ako.',
      aideTitre: 'Nagsasalin ang Tagabasa'
    },
    id: {
      sens_je: 'saya', sens_parle: '(saya) berbicara', sens_francais: 'bahasa Prancis', sens_parles: '(kamu) berbicara',
      bekFin: '\u2026tapi hanya itu yang kuingat.',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: 'Wah! Apa itu?!',
      rencPensee: 'AI, kali ya?',
      rencLect1: 'Hai, Bek! Di tempat asalku, aku dipanggil Pembaca.',
      rencLect4: 'Jadi… maukah kamu membantuku memperbaiki Bek?',
      rencReponse: 'Sepertinya aku tidak punya banyak pilihan.',
      rencRecapGarcon: 'Namanya {nom}, dia seorang anak laki-laki.',
      rencRecapFille: 'Namanya {nom}, dia seorang anak perempuan.',
      rencRecapHomme: 'Namanya {nom}, dia seorang pria.',
      rencRecapFemme: 'Namanya {nom}, dia seorang wanita.',
      rencLect5: 'Manusia, benar begitu?',
      fenTitre: 'Periksa datamu',
      fenPrenom: 'Nama',
      fenConfirmer: 'Konfirmasi',
      fenErreur: 'Gunakan 1 sampai 20 huruf.',
      fenGarcon: 'Anak laki-laki',
      fenFille: 'Anak perempuan',
      fenHomme: 'Pria',
      fenFemme: 'Wanita',
      compteLect: 'Kalau kamu tidak mau kehilangan kemajuanmu, sebaiknya kamu membuat akun.',
      compteTitre: 'Simpan kemajuanmu',
      compteTexte: 'Cukup email: kami kirim kode, tanpa kata sandi.',
      compteCreer: 'Buat akun',
      comptePlusTard: 'Nanti saja',
      suite: 'Lanjut',
      sonBouton: 'Suara',
      astuceClavier: 'Tips: kamu juga bisa mengetik kata-katanya dengan keyboard.',
      aideBouton: 'Si Pembaca: bantuan',
      aideInviteTactile: 'Sentuh aku kalau ada yang tidak kamu pahami!',
      aideInviteSouris: 'Klik aku kalau ada yang tidak kamu pahami!',
      aideMots: 'Kata-kata dalam kenangan ini',
      aideEquiv: 'Dalam bahasamu',
      aideFermer: 'Tutup',
      lecteurFin: 'Kasihan Bek, benar-benar bingung. Berkas identitasnya pasti bermasalah.',
      rencLect2: 'Kita baru saja memperbaiki salah satu berkas memorimu. Kemungkinan besar masih banyak yang rusak.',
      rencLect3: 'Kalau kamu mau, dengan bantuan seorang manusia, kita bisa memeriksanya bersama.',
      rencBekHumain: 'Manusia? Aku baru saja bertemu satu!',
      rencBekOui: 'Ya.',
      rencLect6: 'Bek, aku sedang berusaha memahami apa yang terjadi. Apa kamu percaya pada manusia ini untuk memegang berkasmu?',
      rencLect7: 'Baiklah. Manusia, berkas-berkasnya sekarang ada di tanganmu. Sebelum lanjut, aku butuh izinmu untuk beberapa hal.',
      aideCmd: 'Bisa kasih tahu aku artinya apa?',
      aideCharge1: 'Hmm, terjemahan… seingatku ada satu di suatu tempat.',
      aideCharge2: 'Oh. Ternyata berhasil.',
      chat1: 'Kamu ngapain? Berhenti, geli tahu!',
      chat2: 'Eh! Jangan sentuh Pembaca!',
      chat3: 'Aku bukan tombol, tahu. Yah… agak sih.',
      chat4: 'Kalau terus begini, aku beneran bisa marah.',
      aideTitre: 'Pembaca menerjemahkan'
    },
    nl: {
      sens_je: 'ik', sens_parle: '(ik) spreek', sens_francais: 'Frans', sens_parles: '(jij) spreekt',
      bekFin: '\u2026maar dat is alles wat ik me herinner.',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: 'Wauw! Wat is dat?!',
      rencPensee: 'Een AI, denk ik?',
      rencLect1: 'Hoi Bek! Waar ik vandaan kom, noemen ze me de Lezer.',
      rencLect4: 'Dus… help je me om Bek te repareren?',
      rencReponse: 'Het lijkt erop dat ik weinig keus heb.',
      rencRecapGarcon: 'Hij heet {nom}, en het is een jongen.',
      rencRecapFille: 'Ze heet {nom}, en het is een meisje.',
      rencRecapHomme: 'Hij heet {nom}, en het is een man.',
      rencRecapFemme: 'Ze heet {nom}, en het is een vrouw.',
      rencLect5: 'Mens, kun je dat bevestigen?',
      fenTitre: 'Controleer je gegevens',
      fenPrenom: 'Voornaam',
      fenConfirmer: 'Bevestigen',
      fenErreur: 'Gebruik 1 tot 20 letters.',
      fenGarcon: 'Jongen',
      fenFille: 'Meisje',
      fenHomme: 'Man',
      fenFemme: 'Vrouw',
      compteLect: 'Als je je voortgang niet wilt kwijtraken, moet je eens overwegen een account aan te maken.',
      compteTitre: 'Bewaar je voortgang',
      compteTexte: 'Een e-mailadres is genoeg: we sturen je een code, geen wachtwoord nodig.',
      compteCreer: 'Account aanmaken',
      comptePlusTard: 'Later',
      suite: 'Volgende',
      sonBouton: 'Geluid',
      astuceClavier: 'Tip: je kunt de woorden ook met het toetsenbord typen.',
      aideBouton: 'De Lezer: hulp',
      aideInviteTactile: 'Tik op mij als je iets niet begrijpt!',
      aideInviteSouris: 'Klik op mij als je iets niet begrijpt!',
      aideMots: 'De woorden van deze herinnering',
      aideEquiv: 'In jouw taal',
      aideFermer: 'Sluiten',
      lecteurFin: 'Arme Bek, helemaal de kluts kwijt. Haar identiteitsbestanden zijn vast in de war.',
      rencLect2: 'We hebben net een van je geheugenbestanden gerepareerd. Er zijn vast nog genoeg andere kapot.',
      rencLect3: 'Als je wilt, kunnen we er samen naar kijken, met de hulp van een mens.',
      rencBekHumain: 'Een mens? Ik heb er net eentje ontmoet!',
      rencBekOui: 'Ja.',
      rencLect6: 'Bek, ik probeer te begrijpen wat er is gebeurd. Vertrouw je deze mens je bestanden toe?',
      rencLect7: 'Goed. Mens, de bestanden zijn nu in jouw handen. Voordat we verdergaan, heb ik je toestemming nodig voor een paar dingen.',
      aideCmd: 'Kun je me zeggen wat dit betekent?',
      aideCharge1: 'Hmm, een vertaling… die moet ik hier ergens hebben.',
      aideCharge2: 'Oh. Het werkt echt.',
      chat1: 'Wat doe je nou? Hou op, dat kietelt!',
      chat2: 'Hé! Blijf van de Lezer af!',
      chat3: 'Ik ben geen knop, hoor. Nou ja… een beetje wel.',
      chat4: 'Ga zo door en ik word echt boos.',
      aideTitre: 'De Lezer vertaalt'
    },
    de: {
      sens_je: 'ich', sens_parle: '(ich) spreche', sens_francais: 'Franz\u00f6sisch', sens_parles: '(du) sprichst',
      bekFin: '\u2026aber das ist alles, woran ich mich erinnere.',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: 'Wow! Was ist das denn?!',
      rencPensee: 'Eine KI, vermute ich?',
      rencLect1: 'Hallo Bek! Wo ich herkomme, nennt man mich den Leser.',
      rencLect4: 'Also … hilfst du mir, Bek zu reparieren?',
      rencReponse: 'Mir bleibt wohl nichts anderes übrig.',
      rencRecapGarcon: 'Er hei\u00dft {nom}, und er ist ein Junge.',
      rencRecapFille: 'Sie hei\u00dft {nom}, und sie ist ein M\u00e4dchen.',
      rencRecapHomme: 'Er hei\u00dft {nom}, und er ist ein Mann.',
      rencRecapFemme: 'Sie hei\u00dft {nom}, und sie ist eine Frau.',
      rencLect5: 'Mensch, bestätigst du das?',
      fenTitre: 'Pr\u00fcfe deine Angaben',
      fenPrenom: 'Vorname',
      fenConfirmer: 'Best\u00e4tigen',
      fenErreur: 'Verwende 1 bis 20 Buchstaben.',
      fenGarcon: 'Junge',
      fenFille: 'M\u00e4dchen',
      fenHomme: 'Mann',
      fenFemme: 'Frau',
      compteLect: 'Wenn du deinen Fortschritt nicht verlieren willst, solltest du dir \u00fcberlegen, ein Konto anzulegen.',
      compteTitre: 'Fortschritt sichern',
      compteTexte: 'Eine E-Mail gen\u00fcgt: Wir schicken dir einen Code, ein Passwort brauchst du nicht.',
      compteCreer: 'Konto erstellen',
      comptePlusTard: 'Sp\u00e4ter',
      suite: 'Weiter',
      sonBouton: 'Ton',
      astuceClavier: 'Tipp: Du kannst die W\u00f6rter auch mit der Tastatur eingeben.',
      aideBouton: 'Der Leser: Hilfe',
      aideInviteTactile: 'Tipp mich an, wenn du etwas nicht verstehst!',
      aideInviteSouris: 'Klick mich an, wenn du etwas nicht verstehst!',
      aideMots: 'Die W\u00f6rter dieser Erinnerung',
      aideEquiv: 'In deiner Sprache',
      aideFermer: 'Schlie\u00dfen',
      lecteurFin: 'Die arme Bek, völlig durcheinander. Mit ihren Identitätsdateien stimmt sicher etwas nicht.',
      rencLect2: 'Wir haben gerade eine deiner Gedächtnisdateien repariert. Bestimmt sind noch jede Menge andere kaputt.',
      rencLect3: 'Wenn du magst, können wir uns das mit der Hilfe eines Menschen gemeinsam ansehen.',
      rencBekHumain: 'Ein Mensch? Ich habe gerade einen getroffen!',
      rencBekOui: 'Ja.',
      rencLect6: 'Bek, ich versuche zu verstehen, was passiert ist. Vertraust du diesem Menschen deine Dateien an?',
      rencLect7: 'Gut. Mensch, die Dateien liegen jetzt in deiner Hand. Bevor wir weitermachen, brauche ich deine Erlaubnis für ein paar Dinge.',
      aideCmd: 'Kannst du mir sagen, was das heißt?',
      aideCharge1: 'Hm, eine Übersetzung … die muss ich irgendwo haben.',
      aideCharge2: 'Oh. Es funktioniert tatsächlich.',
      chat1: 'Was machst du da? Hör auf, das kitzelt!',
      chat2: 'Hey! Finger weg vom Leser!',
      chat3: 'Ich bin kein Knopf, weißt du? Naja … ein bisschen schon.',
      chat4: 'Wenn du so weitermachst, bin ich wirklich beleidigt.',
      aideTitre: 'Der Leser übersetzt'
    },
    fa: {
      sens_je: '\u0645\u0646', sens_parle: '(\u0645\u0646) \u0635\u062d\u0628\u062a \u0645\u06cc\u200c\u06a9\u0646\u0645', sens_francais: '\u0641\u0631\u0627\u0646\u0633\u0648\u06cc', sens_parles: '(\u062a\u0648) \u0635\u062d\u0628\u062a \u0645\u06cc\u200c\u06a9\u0646\u06cc',
      bekFin: '\u2026\u0627\u0645\u0627 \u0641\u0642\u0637 \u0647\u0645\u06cc\u0646 \u0631\u0627 \u0628\u0647 \u06cc\u0627\u062f \u062f\u0627\u0631\u0645.',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: 'وای! اون دیگه چیه؟!',
      rencPensee: 'یه هوش مصنوعی، فکر کنم؟',
      rencLect1: 'سلام Bek! جایی که من ازش میام، بهم می‌گن «خواننده».',
      rencLect4: 'خب… کمکم می‌کنی Bek رو درست کنم؟',
      rencReponse: 'انگار چاره‌ی زیادی ندارم.',
      rencRecapGarcon: '\u0627\u0633\u0645\u0634 {nom} \u0627\u0633\u062a. \u06cc\u06a9 \u067e\u0633\u0631 \u0627\u0633\u062a.',
      rencRecapFille: '\u0627\u0633\u0645\u0634 {nom} \u0627\u0633\u062a. \u06cc\u06a9 \u062f\u062e\u062a\u0631 \u0627\u0633\u062a.',
      rencRecapHomme: '\u0627\u0633\u0645\u0634 {nom} \u0627\u0633\u062a. \u06cc\u06a9 \u0645\u0631\u062f \u0627\u0633\u062a.',
      rencRecapFemme: '\u0627\u0633\u0645\u0634 {nom} \u0627\u0633\u062a. \u06cc\u06a9 \u0632\u0646 \u0627\u0633\u062a.',
      rencLect5: 'انسان، تأیید می‌کنی؟',
      fenTitre: '\u0627\u0637\u0644\u0627\u0639\u0627\u062a\u062a \u0631\u0627 \u0628\u0631\u0631\u0633\u06cc \u06a9\u0646',
      fenPrenom: '\u0646\u0627\u0645',
      fenConfirmer: '\u062a\u0623\u06cc\u06cc\u062f',
      fenErreur: '\u0627\u0632 \u06f1 \u062a\u0627 \u06f2\u06f0 \u062d\u0631\u0641 \u0627\u0633\u062a\u0641\u0627\u062f\u0647 \u06a9\u0646.',
      fenGarcon: '\u067e\u0633\u0631',
      fenFille: '\u062f\u062e\u062a\u0631',
      fenHomme: '\u0645\u0631\u062f',
      fenFemme: '\u0632\u0646',
      compteLect: '\u0627\u06af\u0631 \u0646\u0645\u06cc\u200c\u062e\u0648\u0627\u0647\u06cc \u067e\u06cc\u0634\u0631\u0641\u062a\u062a \u0631\u0627 \u0627\u0632 \u062f\u0633\u062a \u0628\u062f\u0647\u06cc\u060c \u0628\u0647\u062a\u0631 \u0627\u0633\u062a \u0628\u0647 \u0633\u0627\u062e\u062a\u0646 \u06cc\u06a9 \u062d\u0633\u0627\u0628 \u0641\u06a9\u0631 \u06a9\u0646\u06cc.',
      compteTitre: '\u067e\u06cc\u0634\u0631\u0641\u062a\u062a \u0631\u0627 \u0646\u06af\u0647 \u062f\u0627\u0631',
      compteTexte: '\u0641\u0642\u0637 \u06cc\u06a9 \u0627\u06cc\u0645\u06cc\u0644 \u06a9\u0627\u0641\u06cc \u0627\u0633\u062a: \u06cc\u06a9 \u06a9\u062f \u0628\u0631\u0627\u06cc\u062a \u0645\u06cc\u200c\u0641\u0631\u0633\u062a\u06cc\u0645\u060c \u0628\u062f\u0648\u0646 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631.',
      compteCreer: '\u0633\u0627\u062e\u062a \u062d\u0633\u0627\u0628',
      comptePlusTard: '\u0628\u0639\u062f\u0627\u064b',
      suite: '\u0628\u0639\u062f\u06cc',
      sonBouton: '\u0635\u062f\u0627',
      astuceClavier: '\u0646\u06a9\u062a\u0647: \u0645\u06cc\u200c\u062a\u0648\u0627\u0646\u06cc \u06a9\u0644\u0645\u0647\u200c\u0647\u0627 \u0631\u0627 \u0628\u0627 \u0635\u0641\u062d\u0647\u200c\u06a9\u0644\u06cc\u062f \u0647\u0645 \u062a\u0627\u06cc\u067e \u06a9\u0646\u06cc.',
      aideBouton: '\u062e\u0648\u0627\u0646\u0646\u062f\u0647: \u0631\u0627\u0647\u0646\u0645\u0627',
      aideInviteTactile: '\u0627\u06af\u0631 \u0686\u06cc\u0632\u06cc \u0631\u0627 \u0646\u0641\u0647\u0645\u06cc\u062f\u06cc\u060c \u0631\u0648\u06cc \u0645\u0646 \u0628\u0632\u0646!',
      aideInviteSouris: '\u0627\u06af\u0631 \u0686\u06cc\u0632\u06cc \u0631\u0627 \u0646\u0641\u0647\u0645\u06cc\u062f\u06cc\u060c \u0631\u0648\u06cc \u0645\u0646 \u06a9\u0644\u06cc\u06a9 \u06a9\u0646!',
      aideMots: '\u06a9\u0644\u0645\u0647\u200c\u0647\u0627\u06cc \u0627\u06cc\u0646 \u062e\u0627\u0637\u0631\u0647',
      aideEquiv: '\u0628\u0647 \u0632\u0628\u0627\u0646 \u062a\u0648',
      aideFermer: '\u0628\u0633\u062a\u0646',
      lecteurFin: 'Bek بیچاره، کاملاً گیج شده. حتماً فایل‌های هویتش مشکل دارن.',
      rencLect2: 'همین الان یکی از فایل‌های حافظه‌ت رو درست کردیم. به احتمال زیاد کلی فایل خراب دیگه هم هست.',
      rencLect3: 'اگه دوست داشته باشی، با کمک یه انسان، می‌تونیم با هم یه نگاهی بهش بندازیم.',
      rencBekHumain: 'انسان؟ همین الان یکی رو دیدم!',
      rencBekOui: 'آره.',
      rencLect6: 'Bek، دارم سعی می‌کنم بفهمم چی شده. فایل‌هات رو به این انسان می‌سپاری؟',
      rencLect7: 'خیلی خب. انسان، حالا فایل‌ها دست توئه. قبل از ادامه، برای چند تا کار به اجازه‌ی تو نیاز دارم.',
      aideCmd: 'می‌شه بگی این یعنی چی؟',
      aideCharge1: 'هوم، ترجمه… باید یکی‌ش یه جایی داشته باشم.',
      aideCharge2: 'اوه. جواب داد.',
      chat1: 'چی کار می‌کنی؟ بس کن، قلقلکم میاد!',
      chat2: 'هی! دست از سر خواننده بردار!',
      chat3: 'من که دکمه نیستم، می‌دونی؟ خب… یه کوچولو هستم.',
      chat4: 'همین‌طور ادامه بدی، جدی جدی دلخور می‌شم.',
      aideTitre: 'خواننده ترجمه می‌کنه'
    },
    sv: {
      sens_je: 'jag', sens_parle: '(jag) talar', sens_francais: 'franska', sens_parles: '(du) talar',
      bekFin: '\u2026men det \u00e4r allt jag minns.',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: 'Oj! Vad är det där?!',
      rencPensee: 'En AI, antar jag?',
      rencLect1: 'Hej Bek! Där jag kommer ifrån kallar de mig Läsaren.',
      rencLect4: 'Så… hjälper du mig att laga Bek?',
      rencReponse: 'Jag verkar inte ha så mycket val.',
      rencRecapGarcon: 'Han heter {nom}, och han \u00e4r en pojke.',
      rencRecapFille: 'Hon heter {nom}, och hon \u00e4r en flicka.',
      rencRecapHomme: 'Han heter {nom}, och han \u00e4r en man.',
      rencRecapFemme: 'Hon heter {nom}, och hon \u00e4r en kvinna.',
      rencLect5: 'Människa, bekräftar du det?',
      fenTitre: 'Kontrollera dina uppgifter',
      fenPrenom: 'F\u00f6rnamn',
      fenConfirmer: 'Bekr\u00e4fta',
      fenErreur: 'Anv\u00e4nd 1 till 20 bokst\u00e4ver.',
      fenGarcon: 'Pojke',
      fenFille: 'Flicka',
      fenHomme: 'Man',
      fenFemme: 'Kvinna',
      compteLect: 'Om du inte vill f\u00f6rlora dina framsteg b\u00f6r du fundera p\u00e5 att skapa ett konto.',
      compteTitre: 'Spara dina framsteg',
      compteTexte: 'Bara en e-postadress: vi skickar en kod, inget l\u00f6senord beh\u00f6vs.',
      compteCreer: 'Skapa konto',
      comptePlusTard: 'Senare',
      suite: 'N\u00e4sta',
      sonBouton: 'Ljud',
      astuceClavier: 'Tips: du kan ocks\u00e5 skriva orden med tangentbordet.',
      aideBouton: 'L\u00e4saren: hj\u00e4lp',
      aideInviteTactile: 'Tryck p\u00e5 mig om du inte f\u00f6rst\u00e5r n\u00e5got!',
      aideInviteSouris: 'Klicka p\u00e5 mig om du inte f\u00f6rst\u00e5r n\u00e5got!',
      aideMots: 'Orden i det h\u00e4r minnet',
      aideEquiv: 'P\u00e5 ditt spr\u00e5k',
      aideFermer: 'St\u00e4ng',
      lecteurFin: 'Stackars Bek, helt vilsen. Hennes identitetsfiler måste vara i olag.',
      rencLect2: 'Vi har just lagat en av dina minnesfiler. Det finns nog gott om fler som är trasiga.',
      rencLect3: 'Om du vill kan vi titta på det tillsammans, med hjälp av en människa.',
      rencBekHumain: 'En människa? Jag har just träffat en!',
      rencBekOui: 'Ja.',
      rencLect6: 'Bek, jag försöker förstå vad som har hänt. Litar du på den här människan med dina filer?',
      rencLect7: 'Bra. Människa, filerna ligger nu i dina händer. Innan vi går vidare behöver jag ditt tillstånd för några saker.',
      aideCmd: 'Kan du säga mig vad det här betyder?',
      aideCharge1: 'Hmm, en översättning… en sån borde jag ha någonstans.',
      aideCharge2: 'Oj. Det fungerade faktiskt.',
      chat1: 'Vad gör du? Sluta, det kittlar!',
      chat2: 'Hallå! Tassarna av Läsaren!',
      chat3: 'Jag är ingen knapp, vet du. Tja… lite grann är jag det.',
      chat4: 'Fortsätter du så blir jag riktigt sur.',
      aideTitre: 'Läsaren översätter'
    },
    no: {
      sens_je: 'jeg', sens_parle: '(jeg) snakker', sens_francais: 'fransk', sens_parles: '(du) snakker',
      bekFin: '\u2026men det er alt jeg husker.',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: 'Oi! Hva er det der?!',
      rencPensee: 'En KI, antar jeg?',
      rencLect1: 'Hei Bek! Der jeg kommer fra, kaller de meg Leseren.',
      rencLect4: 'Så… vil du hjelpe meg å reparere Bek?',
      rencReponse: 'Det ser ikke ut til at jeg har mye valg.',
      rencRecapGarcon: 'Han heter {nom}, og han er en gutt.',
      rencRecapFille: 'Hun heter {nom}, og hun er en jente.',
      rencRecapHomme: 'Han heter {nom}, og han er en mann.',
      rencRecapFemme: 'Hun heter {nom}, og hun er en kvinne.',
      rencLect5: 'Menneske, bekrefter du det?',
      fenTitre: 'Sjekk opplysningene dine',
      fenPrenom: 'Fornavn',
      fenConfirmer: 'Bekreft',
      fenErreur: 'Bruk 1 til 20 bokstaver.',
      fenGarcon: 'Gutt',
      fenFille: 'Jente',
      fenHomme: 'Mann',
      fenFemme: 'Kvinne',
      compteLect: 'Hvis du ikke vil miste fremgangen din, b\u00f8r du tenke p\u00e5 \u00e5 lage en konto.',
      compteTitre: 'Behold fremgangen din',
      compteTexte: 'Bare en e-postadresse: vi sender deg en kode, uten passord.',
      compteCreer: 'Opprett konto',
      comptePlusTard: 'Senere',
      suite: 'Neste',
      sonBouton: 'Lyd',
      astuceClavier: 'Tips: du kan ogs\u00e5 skrive ordene med tastaturet.',
      aideBouton: 'Leseren: hjelp',
      aideInviteTactile: 'Trykk p\u00e5 meg hvis du ikke forst\u00e5r noe!',
      aideInviteSouris: 'Klikk p\u00e5 meg hvis du ikke forst\u00e5r noe!',
      aideMots: 'Ordene i dette minnet',
      aideEquiv: 'P\u00e5 ditt spr\u00e5k',
      aideFermer: 'Lukk',
      lecteurFin: 'Stakkars Bek, helt fortapt. Identitetsfilene hennes må være i ulage.',
      rencLect2: 'Vi har akkurat reparert en av minnefilene dine. Det er nok mange flere som er ødelagt.',
      rencLect3: 'Hvis du vil, kan vi se på det sammen, med hjelp fra et menneske.',
      rencBekHumain: 'Et menneske? Jeg har nettopp møtt ett!',
      rencBekOui: 'Ja.',
      rencLect6: 'Bek, jeg prøver å forstå hva som har skjedd. Stoler du på dette mennesket med filene dine?',
      rencLect7: 'Greit. Menneske, filene er nå i dine hender. Før vi går videre, trenger jeg tillatelsen din til noen ting.',
      aideCmd: 'Kan du fortelle meg hva dette betyr?',
      aideCharge1: 'Hmm, en oversettelse… en slik må jeg ha et sted.',
      aideCharge2: 'Oi. Det funket faktisk.',
      chat1: 'Hva driver du med? Slutt, det kiler!',
      chat2: 'Hei! Labbene av Leseren!',
      chat3: 'Jeg er ikke en knapp, vet du. Vel… litt er jeg det.',
      chat4: 'Fortsetter du sånn, blir jeg skikkelig fornærmet.',
      aideTitre: 'Leseren oversetter'
    },
    ru: {
      sens_je: '\u044f', sens_parle: '(\u044f) \u0433\u043e\u0432\u043e\u0440\u044e', sens_francais: '\u0444\u0440\u0430\u043d\u0446\u0443\u0437\u0441\u043a\u0438\u0439 \u044f\u0437\u044b\u043a', sens_parles: '(\u0442\u044b) \u0433\u043e\u0432\u043e\u0440\u0438\u0448\u044c',
      bekFin: '\u2026\u043d\u043e \u044d\u0442\u043e \u0432\u0441\u0451, \u0447\u0442\u043e \u044f \u043f\u043e\u043c\u043d\u044e.',
      // 🆕 Rencontre avec le Lecteur — rendu vivant par langue (pas de traduction littérale)
      rencBekQuoi: 'Ого! Что это такое?!',
      rencPensee: 'ИИ, наверное?',
      rencLect1: 'Привет, Bek! Там, откуда я, меня зовут Читателем.',
      rencLect4: 'Итак… поможешь мне починить Bek?',
      rencReponse: 'Похоже, особого выбора у меня нет.',
      rencRecapGarcon: '\u0415\u0433\u043e \u0437\u043e\u0432\u0443\u0442 {nom}, \u043e\u043d \u043c\u0430\u043b\u044c\u0447\u0438\u043a.',
      rencRecapFille: '\u0415\u0451 \u0437\u043e\u0432\u0443\u0442 {nom}, \u043e\u043d\u0430 \u0434\u0435\u0432\u043e\u0447\u043a\u0430.',
      rencRecapHomme: '\u0415\u0433\u043e \u0437\u043e\u0432\u0443\u0442 {nom}, \u043e\u043d \u043c\u0443\u0436\u0447\u0438\u043d\u0430.',
      rencRecapFemme: '\u0415\u0451 \u0437\u043e\u0432\u0443\u0442 {nom}, \u043e\u043d\u0430 \u0436\u0435\u043d\u0449\u0438\u043d\u0430.',
      rencLect5: 'Человек, подтверждаешь?',
      fenTitre: '\u041f\u0440\u043e\u0432\u0435\u0440\u044c \u0441\u0432\u043e\u0438 \u0434\u0430\u043d\u043d\u044b\u0435',
      fenPrenom: '\u0418\u043c\u044f',
      fenConfirmer: '\u041f\u043e\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044c',
      fenErreur: '\u041e\u0442 1 \u0434\u043e 20 \u0431\u0443\u043a\u0432.',
      fenGarcon: '\u041c\u0430\u043b\u044c\u0447\u0438\u043a',
      fenFille: '\u0414\u0435\u0432\u043e\u0447\u043a\u0430',
      fenHomme: '\u041c\u0443\u0436\u0447\u0438\u043d\u0430',
      fenFemme: '\u0416\u0435\u043d\u0449\u0438\u043d\u0430',
      compteLect: '\u0415\u0441\u043b\u0438 \u043d\u0435 \u0445\u043e\u0447\u0435\u0448\u044c \u043f\u043e\u0442\u0435\u0440\u044f\u0442\u044c \u0441\u0432\u043e\u0439 \u043f\u0440\u043e\u0433\u0440\u0435\u0441\u0441, \u043f\u043e\u0434\u0443\u043c\u0430\u0439 \u043e \u0442\u043e\u043c, \u0447\u0442\u043e\u0431\u044b \u0441\u043e\u0437\u0434\u0430\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442.',
      compteTitre: '\u0421\u043e\u0445\u0440\u0430\u043d\u0438 \u0441\u0432\u043e\u0439 \u043f\u0440\u043e\u0433\u0440\u0435\u0441\u0441',
      compteTexte: '\u0414\u043e\u0441\u0442\u0430\u0442\u043e\u0447\u043d\u043e \u044d\u043b\u0435\u043a\u0442\u0440\u043e\u043d\u043d\u043e\u0439 \u043f\u043e\u0447\u0442\u044b: \u043c\u044b \u043f\u0440\u0438\u0448\u043b\u0451\u043c \u043a\u043e\u0434, \u043f\u0430\u0440\u043e\u043b\u044c \u043d\u0435 \u043d\u0443\u0436\u0435\u043d.',
      compteCreer: '\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442',
      comptePlusTard: '\u041f\u043e\u0437\u0436\u0435',
      suite: '\u0414\u0430\u043b\u044c\u0448\u0435',
      sonBouton: '\u0417\u0432\u0443\u043a',
      astuceClavier: '\u041f\u043e\u0434\u0441\u043a\u0430\u0437\u043a\u0430: \u0441\u043b\u043e\u0432\u0430 \u043c\u043e\u0436\u043d\u043e \u0432\u0432\u043e\u0434\u0438\u0442\u044c \u0438 \u0441 \u043a\u043b\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044b.',
      aideBouton: '\u0427\u0438\u0442\u0430\u0442\u0435\u043b\u044c: \u043f\u043e\u043c\u043e\u0449\u044c',
      aideInviteTactile: '\u041a\u043e\u0441\u043d\u0438\u0441\u044c \u043c\u0435\u043d\u044f, \u0435\u0441\u043b\u0438 \u0447\u0442\u043e-\u0442\u043e \u043d\u0435\u043f\u043e\u043d\u044f\u0442\u043d\u043e!',
      aideInviteSouris: '\u041d\u0430\u0436\u043c\u0438 \u043d\u0430 \u043c\u0435\u043d\u044f, \u0435\u0441\u043b\u0438 \u0447\u0442\u043e-\u0442\u043e \u043d\u0435\u043f\u043e\u043d\u044f\u0442\u043d\u043e!',
      aideMots: '\u0421\u043b\u043e\u0432\u0430 \u0438\u0437 \u044d\u0442\u043e\u0433\u043e \u0432\u043e\u0441\u043f\u043e\u043c\u0438\u043d\u0430\u043d\u0438\u044f',
      aideEquiv: '\u041d\u0430 \u0442\u0432\u043e\u0451\u043c \u044f\u0437\u044b\u043a\u0435',
      aideFermer: '\u0417\u0430\u043a\u0440\u044b\u0442\u044c',
      lecteurFin: 'Бедная Bek, совсем растерялась. С её файлами личности наверняка что-то не так.',
      rencLect2: 'Мы только что починили один из твоих файлов памяти. Наверняка есть ещё много сломанных.',
      rencLect3: 'Если хочешь, мы можем разобраться вместе, с помощью человека.',
      rencBekHumain: 'Человек? Я как раз одного встретила!',
      rencBekOui: 'Да.',
      rencLect6: 'Bek, я пытаюсь понять, что произошло. Ты доверяешь этому человеку свои файлы?',
      rencLect7: 'Хорошо. Человек, файлы теперь у тебя в руках. Прежде чем продолжить, мне нужно твоё разрешение на кое-что.',
      aideCmd: 'Можешь сказать, что это значит?',
      aideCharge1: 'Хм, перевод… где-то он у меня должен быть.',
      aideCharge2: 'О. Получилось, надо же.',
      chat1: 'Ты что делаешь? Перестань, щекотно!',
      chat2: 'Эй! Руки прочь от Читателя!',
      chat3: 'Я не кнопка, знаешь ли. Ну… немножко кнопка.',
      chat4: 'Будешь продолжать — я всерьёз обижусь.',
      aideTitre: 'Читатель переводит'
    }
  };

  // ---------- Les explications (une entrée par mot, par langue) ----------
  // nature  : catégorie grammaticale (étiquette)
  // equiv   : l'équivalent dans la langue de l'élève (facultatif)
  // texte   : paragraphes — c'est ICI qu'on ajuste à la langue (genre,
  //           majuscules, pronom obligatoire ou non…)
  // formes  : [[forme, explication], …] (facultatif)
  // Repli : en, puis fr. Pour un nouveau mot ou point de grammaire : une
  // entrée de plus (et son id dans MOTS).
  const AIDE = {
    fr: {
      je: {
        nature: 'Pronom personnel \u00b7 1re personne du singulier',
        texte: ['Il d\u00e9signe la personne qui parle\u00a0: moi.', 'Devant une voyelle, il devient j\u2019\u00a0: j\u2019aime, j\u2019habite.']
      },
      parle: {
        nature: 'Verbe \u00b7 pr\u00e9sent',
        texte: ['Le verbe parler, conjugu\u00e9 au pr\u00e9sent avec \u00ab\u00a0je\u00a0\u00bb.'],
        formes: [['parler', 'verbe \u00e0 l\u2019infinitif, c\u2019est-\u00e0-dire non conjugu\u00e9'], ['je parle', 'pr\u00e9sent de l\u2019indicatif']]
      },
      francais: {
        nature: 'Nom \u00b7 masculin',
        texte: ['Ici, il d\u00e9signe une langue.', 'Les noms de langues sont masculins (le fran\u00e7ais) et s\u2019\u00e9crivent sans majuscule.']
      },
      parles: {
        nature: 'Verbe \u00b7 pr\u00e9sent',
        texte: ['Le verbe parler, conjugu\u00e9 avec \u00ab\u00a0tu\u00a0\u00bb\u00a0: tu parles.', 'Avec \u00ab\u00a0je\u00a0\u00bb, on dit\u00a0: je parle, sans -s.']
      }
    },
    en: {
      je: {
        nature: 'Personal pronoun \u00b7 1st person singular',
        equiv: 'I',
        texte: ['It stands for the person who is speaking.', 'Unlike \u201cI\u201d, je has no capital letter in the middle of a sentence. Before a vowel it becomes j\u2019: j\u2019aime.']
      },
      parle: {
        nature: 'Verb \u00b7 present tense',
        texte: ['The verb parler (to speak), conjugated in the present tense with \u201cje\u201d.'],
        formes: [['parler', 'infinitive: the verb \u201cto speak\u201d, not conjugated'], ['je parle', '\u201cI speak\u201d or \u201cI am speaking\u201d: French uses one present tense for both']]
      },
      francais: {
        nature: 'Noun \u00b7 masculine',
        equiv: 'French',
        texte: ['Here it names a language.', 'Every French noun is masculine or feminine. English has no grammatical gender, so you learn the gender along with each noun. Languages are all masculine: le fran\u00e7ais.', 'And unlike English, the names of languages are not capitalized in French.']
      },
      parles: {
        nature: 'Verb \u00b7 present tense',
        texte: ['The verb parler with \u201ctu\u201d (you): tu parles.', 'With \u201cje\u201d, it\u2019s je parle, without the -s.']
      }
    },
    es: {
      je: {
        nature: 'Pronombre personal \u00b7 1.\u00aa persona del singular',
        equiv: 'yo',
        texte: ['Representa a la persona que habla.', 'En espa\u00f1ol casi nunca se dice \u00abyo\u00bb, porque el verbo ya lo indica (hablo). En franc\u00e9s el pronombre es obligatorio: je parle.']
      },
      parle: {
        nature: 'Verbo \u00b7 presente',
        texte: ['El verbo parler (hablar), en presente con \u00abje\u00bb.'],
        formes: [['parler', 'infinitivo: el verbo sin conjugar'], ['je parle', '\u00abyo hablo\u00bb. La -e final no se pronuncia']]
      },
      francais: {
        nature: 'Nombre \u00b7 masculino',
        equiv: 'franc\u00e9s',
        texte: ['Aqu\u00ed nombra una lengua.', 'Como en espa\u00f1ol, los sustantivos franceses son masculinos o femeninos, y los idiomas son masculinos: le fran\u00e7ais, el franc\u00e9s.', 'Y, como en espa\u00f1ol, se escriben con min\u00fascula.']
      },
      parles: {
        nature: 'Verbo \u00b7 presente',
        texte: ['El verbo parler con \u00abtu\u00bb: tu parles.', 'Con \u00abje\u00bb se dice je parle, sin -s.']
      }
    },
    it: {
      je: {
        nature: 'Pronome personale \u00b7 1\u00aa persona singolare',
        equiv: 'io',
        texte: ['Indica la persona che parla.', 'In italiano si dice quasi sempre \u00abparlo\u00bb, senza \u00abio\u00bb, perch\u00e9 il verbo lo indica gi\u00e0. In francese il pronome \u00e8 obbligatorio: je parle. Davanti a una vocale diventa j\u2019: j\u2019aime.']
      },
      parle: {
        nature: 'Verbo \u00b7 presente',
        texte: ['Il verbo parler (parlare), al presente con \u00abje\u00bb.'],
        formes: [['parler', 'infinito: il verbo non coniugato'], ['je parle', '\u00abio parlo\u00bb. La -e finale non si pronuncia']]
      },
      francais: {
        nature: 'Nome \u00b7 maschile',
        equiv: 'francese',
        texte: ['Qui indica una lingua.', 'Come in italiano, i nomi delle lingue sono maschili (le fran\u00e7ais, il francese) e si scrivono con l\u2019iniziale minuscola.']
      },
      parles: {
        nature: 'Verbo \u00b7 presente',
        texte: ['Il verbo parler con \u00abtu\u00bb: tu parles.', 'Con \u00abje\u00bb si dice je parle, senza -s.']
      }
    },
    pt: {
      je: {
        nature: 'Pronome pessoal \u00b7 1\u00aa pessoa do singular',
        equiv: 'eu',
        texte: ['Representa a pessoa que fala.', 'Em portugu\u00eas, o \u00abeu\u00bb pode ser omitido, porque o verbo j\u00e1 indica a pessoa (falo). Em franc\u00eas o pronome \u00e9 obrigat\u00f3rio: je parle. Diante de vogal, torna-se j\u2019: j\u2019aime.']
      },
      parle: {
        nature: 'Verbo \u00b7 presente',
        texte: ['O verbo parler (falar), no presente com \u00abje\u00bb.'],
        formes: [['parler', 'infinitivo: o verbo sem conjugar'], ['je parle', '\u00abeu falo\u00bb. O -e final n\u00e3o se pronuncia']]
      },
      francais: {
        nature: 'Substantivo \u00b7 masculino',
        equiv: 'franc\u00eas',
        texte: ['Aqui, nomeia uma l\u00edngua.', 'Como em portugu\u00eas, os nomes de l\u00ednguas s\u00e3o masculinos (le fran\u00e7ais, o franc\u00eas) e se escrevem com inicial min\u00fascula.']
      },
      parles: {
        nature: 'Verbo \u00b7 presente',
        texte: ['O verbo parler com \u00abtu\u00bb: tu parles.', 'Com \u00abje\u00bb, diz-se je parle, sem -s.']
      }
    },
    ca: {
      je: {
        nature: 'Pronom personal \u00b7 1a persona del singular',
        equiv: 'jo',
        texte: ['Representa la persona que parla.', 'En catal\u00e0 gaireb\u00e9 mai no es diu \u00abjo\u00bb, perqu\u00e8 el verb ja ho indica (parlo). En franc\u00e8s el pronom \u00e9s obligatori: je parle. Davant d\u2019una vocal esdev\u00e9 j\u2019: j\u2019aime.']
      },
      parle: {
        nature: 'Verb \u00b7 present',
        texte: ['El verb parler (parlar), en present amb \u00abje\u00bb.'],
        formes: [['parler', 'infinitiu: el verb sense conjugar'], ['je parle', '\u00abjo parlo\u00bb. La -e final no es pronuncia']]
      },
      francais: {
        nature: 'Nom \u00b7 mascul\u00ed',
        equiv: 'franc\u00e8s',
        texte: ['Aqu\u00ed anomena una llengua.', 'Com en catal\u00e0, els noms de lleng\u00fces s\u00f3n masculins (le fran\u00e7ais, el franc\u00e8s) i s\u2019escriuen amb min\u00fascula.']
      },
      parles: {
        nature: 'Verb \u00b7 present',
        texte: ['El verb parler amb \u00abtu\u00bb: tu parles.', 'Igual que en catal\u00e0: tu parles. Amb \u00abje\u00bb, per\u00f2, es diu je parle, sense -s.']
      }
    },
    eo: {
      je: {
        nature: 'Persona pronomo \u00b7 unua persono, singulara',
        equiv: 'mi',
        texte: ['\u011ci signifas la parolantan personon.', 'En Esperanto la verbo ne \u015dan\u011di\u011das la\u016d la persono (mi parolas, vi parolas). En la franca \u011di \u015dan\u011di\u011das, kaj la pronomo estas deviga: je parle. Anta\u016d vokalo \u011di fari\u011das j\u2019: j\u2019aime.']
      },
      parle: {
        nature: 'Verbo \u00b7 prezenco',
        texte: ['La verbo parler (paroli), en la prezenco kun \u00abje\u00bb.'],
        formes: [['parler', 'infinitivo: la neflekcita verbo'], ['je parle', '\u00abmi parolas\u00bb. La fina -e ne prononci\u011das']]
      },
      francais: {
        nature: 'Substantivo \u00b7 maskla',
        equiv: 'la franca',
        texte: ['\u0108i tie \u011di nomas lingvon.', 'En la franca \u0109iu substantivo estas vira a\u016d virina; Esperanto ne konas gramatikan genron. Lingvonomoj estas viraj: le fran\u00e7ais.', 'Kiel en Esperanto, ili skribi\u011das per malgranda litero.']
      },
      parles: {
        nature: 'Verbo \u00b7 prezenco',
        texte: ['La verbo parler kun \u00abtu\u00bb: tu parles.', 'Kun \u00abje\u00bb oni diras je parle, sen -s.']
      }
    },
    zh: {
      je: {
        nature: '\u4eba\u79f0\u4ee3\u8bcd \u00b7 \u7b2c\u4e00\u4eba\u79f0\u5355\u6570',
        equiv: '\u6211',
        texte: ['\u6307\u8bf4\u8bdd\u7684\u4eba\u3002', '\u6c49\u8bed\u91cc\u5e38\u5e38\u7701\u7565\u4e3b\u8bed\uff0c\u4f46\u6cd5\u8bed\u7684\u52a8\u8bcd\u4f1a\u968f\u4eba\u79f0\u53d8\u5316\uff0c\u4e3b\u8bed\u4ee3\u8bcd\u4e0d\u80fd\u7701\uff1aje parle\u3002\u5728\u5143\u97f3\u524d\uff0cje \u8981\u7f29\u5199\u6210 j\u2019\uff1aj\u2019aime\u3002']
      },
      parle: {
        nature: '\u52a8\u8bcd \u00b7 \u73b0\u5728\u65f6',
        texte: ['\u52a8\u8bcd parler\uff08\u8bf4\uff0c\u8bb2\uff09\uff0c\u4e0e\u201cje\u201d\u642d\u914d\u7684\u73b0\u5728\u65f6\u3002'],
        formes: [['parler', '\u4e0d\u5b9a\u5f0f\uff1a\u672a\u53d8\u4f4d\u7684\u52a8\u8bcd\u539f\u5f62'], ['je parle', '\u201c\u6211\u8bf4\u201d\u3002\u7ed3\u5c3e\u7684 -e \u4e0d\u53d1\u97f3']]
      },
      francais: {
        nature: '\u540d\u8bcd \u00b7 \u9633\u6027',
        equiv: '\u6cd5\u8bed',
        texte: ['\u8fd9\u91cc\u6307\u4e00\u79cd\u8bed\u8a00\u3002', '\u6cd5\u8bed\u7684\u540d\u8bcd\u5206\u9634\u6027\u548c\u9633\u6027\uff0c\u6c49\u8bed\u6ca1\u6709\u8fd9\u79cd\u533a\u522b\u3002\u8bed\u8a00\u7684\u540d\u79f0\u90fd\u662f\u9633\u6027\uff1ale fran\u00e7ais\u3002', '\u6cd5\u8bed\u4e2d\u8bed\u8a00\u540d\u79f0\u4e0d\u5927\u5199\u3002']
      },
      parles: {
        nature: '\u52a8\u8bcd \u00b7 \u73b0\u5728\u65f6',
        texte: ['\u52a8\u8bcd parler \u4e0e\u201ctu\u201d\uff08\u4f60\uff09\u642d\u914d\uff1atu parles\u3002', '\u4e0e\u201cje\u201d\u642d\u914d\u65f6\u662f je parle\uff0c\u6ca1\u6709 -s\u3002']
      }
    },
    ja: {
      je: {
        nature: '\u4eba\u79f0\u4ee3\u540d\u8a5e \u00b7 1\u4eba\u79f0\u5358\u6570',
        equiv: '私',
        texte: ['\u8a71\u3057\u3066\u3044\u308b\u4eba\u3092\u6307\u3057\u307e\u3059\u3002', '\u65e5\u672c\u8a9e\u3067\u306f\u300c\u79c1\u300d\u3092\u3088\u304f\u7701\u7565\u3057\u307e\u3059\u304c\u3001\u30d5\u30e9\u30f3\u30b9\u8a9e\u3067\u306f\u4e3b\u8a9e\u304c\u5fc5\u8981\u3067\u3059\uff1aje parle\u3002\u6bcd\u97f3\u306e\u524d\u3067\u306f j\u2019 \u306b\u306a\u308a\u307e\u3059\uff1aj\u2019aime\u3002']
      },
      parle: {
        nature: '\u52d5\u8a5e \u00b7 \u73fe\u5728\u5f62',
        texte: ['\u52d5\u8a5e parler\uff08\u8a71\u3059\uff09\u306e\u3001\u300cje\u300d\u306b\u5408\u308f\u305b\u305f\u73fe\u5728\u5f62\u3067\u3059\u3002'],
        formes: [['parler', '\u4e0d\u5b9a\u8a5e\uff1a\u6d3b\u7528\u3057\u3066\u3044\u306a\u3044\u52d5\u8a5e\u306e\u5f62'], ['je parle', '\u300c\u79c1\u306f\u8a71\u3059\u300d\u3002\u8a9e\u672b\u306e -e \u306f\u767a\u97f3\u3057\u307e\u305b\u3093']]
      },
      francais: {
        nature: '\u540d\u8a5e \u00b7 \u7537\u6027',
        equiv: '\u30d5\u30e9\u30f3\u30b9\u8a9e',
        texte: ['\u3053\u3053\u3067\u306f\u8a00\u8a9e\u306e\u540d\u524d\u3067\u3059\u3002', '\u30d5\u30e9\u30f3\u30b9\u8a9e\u306e\u540d\u8a5e\u306b\u306f\u7537\u6027\u30fb\u5973\u6027\u304c\u3042\u308a\u307e\u3059\u3002\u65e5\u672c\u8a9e\u306b\u306f\u306a\u3044\u533a\u5225\u3067\u3059\u3002\u8a00\u8a9e\u306e\u540d\u524d\u306f\u5168\u3066\u7537\u6027\uff1ale fran\u00e7ais\u3002', '\u307e\u305f\u3001\u30d5\u30e9\u30f3\u30b9\u8a9e\u3067\u306f\u8a00\u8a9e\u306e\u540d\u524d\u3092\u5c0f\u6587\u5b57\u3067\u66f8\u304d\u307e\u3059\u3002']
      },
      parles: {
        nature: '\u52d5\u8a5e \u00b7 \u73fe\u5728\u5f62',
        texte: ['動詞 parler を「tu」（あなた）に合わせた形：tu parles。', '「je」のときは je parle で、-s は付きません。']
      }
    },
    ko: {
      je: {
        nature: '\uc778\uce6d\ub300\uba85\uc0ac \u00b7 1\uc778\uce6d \ub2e8\uc218',
        equiv: '\ub098',
        texte: ['\ub9d0\ud558\ub294 \uc0ac\ub78c\uc744 \uac00\ub9ac\ucf1c\uc694.', '\ud55c\uad6d\uc5b4\uc5d0\uc11c\ub294 \u201c\ub098\u201d\ub97c \uc790\uc8fc \uc0dd\ub7b5\ud558\uc9c0\ub9cc, \ud504\ub791\uc2a4\uc5b4\uc5d0\uc11c\ub294 \uc8fc\uc5b4\uac00 \uaf2d \ud544\uc694\ud574\uc694: je parle. \ubaa8\uc74c \uc55e\uc5d0\uc11c\ub294 j\u2019\ub85c \uc904\uc5b4\uc694: j\u2019aime.']
      },
      parle: {
        nature: '\ub3d9\uc0ac \u00b7 \ud604\uc7ac\ud615',
        texte: ['\ub3d9\uc0ac parler(\ub9d0\ud558\ub2e4)\ub97c \u201cje\u201d\uc5d0 \ub9de\ucdb0 \ud604\uc7ac\ud615\uc73c\ub85c \uc4f4 \uac70\uc608\uc694.'],
        formes: [['parler', '\ubd80\uc815\uc0ac: \ud65c\uc6a9\ud558\uc9c0 \uc54a\uc740 \ub3d9\uc0ac \uc6d0\ud615'], ['je parle', '\u201c\ub098\ub294 \ub9d0\ud574\uc694\u201d. \ub05d\uc758 -e\ub294 \ubc1c\uc74c\ud558\uc9c0 \uc54a\uc544\uc694']]
      },
      francais: {
        nature: '\uba85\uc0ac \u00b7 \ub0a8\uc131',
        equiv: '\ud504\ub791\uc2a4\uc5b4',
        texte: ['\uc5ec\uae30\uc11c\ub294 \uc5b8\uc5b4\uc758 \uc774\ub984\uc774\uc5d0\uc694.', '\ud504\ub791\uc2a4\uc5b4 \uba85\uc0ac\uc5d0\ub294 \ub0a8\uc131\uacfc \uc5ec\uc131\uc774 \uc788\uc5b4\uc694. \ud55c\uad6d\uc5b4\uc5d0\ub294 \uc5c6\ub294 \uad6c\ubd84\uc774\uc8e0. \uc5b8\uc5b4 \uc774\ub984\uc740 \ubaa8\ub450 \ub0a8\uc131\uc774\uc5d0\uc694: le fran\u00e7ais.', '\uadf8\ub9ac\uace0 \ud504\ub791\uc2a4\uc5b4\uc5d0\uc11c\ub294 \uc5b8\uc5b4 \uc774\ub984\uc744 \uc18c\ubb38\uc790\ub85c \uc368\uc694.']
      },
      parles: {
        nature: '\ub3d9\uc0ac \u00b7 \ud604\uc7ac\ud615',
        texte: ['\ub3d9\uc0ac parler\ub97c \u201ctu\u201d(\ub108)\uc5d0 \ub9de\ucd98 \ud615\ud0dc: tu parles.', '\u201cje\u201d\uc77c \ub54c\ub294 je parle\ub85c, -s\uac00 \ubd99\uc9c0 \uc54a\uc544\uc694.']
      }
    },
    vi: {
      je: {
        nature: '\u0110\u1ea1i t\u1eeb nh\u00e2n x\u01b0ng \u00b7 ng\u00f4i th\u1ee9 nh\u1ea5t s\u1ed1 \u00edt',
        equiv: 't\u00f4i',
        texte: ['Ch\u1ec9 ng\u01b0\u1eddi \u0111ang n\u00f3i.', 'Ti\u1ebfng Vi\u1ec7t c\u00f3 th\u1ec3 b\u1ecf ch\u1ee7 ng\u1eef khi \u0111\u00e3 r\u00f5, nh\u01b0ng ti\u1ebfng Ph\u00e1p th\u00ec b\u1eaft bu\u1ed9c ph\u1ea3i c\u00f3: je parle. Tr\u01b0\u1edbc nguy\u00ean \u00e2m, je th\u00e0nh j\u2019: j\u2019aime.']
      },
      parle: {
        nature: '\u0110\u1ed9ng t\u1eeb \u00b7 hi\u1ec7n t\u1ea1i',
        texte: ['\u0110\u1ed9ng t\u1eeb parler (n\u00f3i), chia \u1edf th\u00ec hi\u1ec7n t\u1ea1i v\u1edbi \u201cje\u201d.'],
        formes: [['parler', 'nguy\u00ean m\u1eabu: \u0111\u1ed9ng t\u1eeb ch\u01b0a chia'], ['je parle', '\u201ct\u00f4i n\u00f3i\u201d. Ch\u1eef -e \u1edf cu\u1ed1i kh\u00f4ng \u0111\u1ecdc']]
      },
      francais: {
        nature: 'Danh t\u1eeb \u00b7 gi\u1ed1ng \u0111\u1ef1c',
        equiv: 'ti\u1ebfng Ph\u00e1p',
        texte: ['\u1ede \u0111\u00e2y n\u00f3 ch\u1ec9 m\u1ed9t ng\u00f4n ng\u1eef.', 'Danh t\u1eeb ti\u1ebfng Ph\u00e1p c\u00f3 gi\u1ed1ng \u0111\u1ef1c v\u00e0 gi\u1ed1ng c\u00e1i, c\u00f2n ti\u1ebfng Vi\u1ec7t th\u00ec kh\u00f4ng. T\u00ean c\u00e1c ng\u00f4n ng\u1eef \u0111\u1ec1u l\u00e0 gi\u1ed1ng \u0111\u1ef1c: le fran\u00e7ais.', 'V\u00e0 trong ti\u1ebfng Ph\u00e1p, t\u00ean ng\u00f4n ng\u1eef kh\u00f4ng vi\u1ebft hoa.']
      },
      parles: {
        nature: '\u0110\u1ed9ng t\u1eeb \u00b7 hi\u1ec7n t\u1ea1i',
        texte: ['\u0110\u1ed9ng t\u1eeb parler chia v\u1edbi \u201ctu\u201d (b\u1ea1n): tu parles.', 'V\u1edbi \u201cje\u201d th\u00ec n\u00f3i je parle, kh\u00f4ng c\u00f3 -s.']
      }
    },
    ht: {
      je: {
        nature: 'Pwonon p\u00e8son\u00e8l \u00b7 1ye p\u00e8s\u00f2n sengilye',
        equiv: 'mwen',
        texte: ['Li reprezante moun k ap pale a.', 'An frans\u00e8, pwonon an obligatwa: je parle. Devan yon vway\u00e8l, je vin j\u2019: j\u2019aime.']
      },
      parle: {
        nature: 'V\u00e8b \u00b7 prezan',
        texte: ['V\u00e8b parler (pale), nan tan prezan ak \u00ab je \u00bb.'],
        formes: [['parler', 'enfinitif: v\u00e8b la san konjigezon'], ['je parle', '\u00ab mwen pale \u00bb. L\u00e8t -e a nan fen an pa pwononse']]
      },
      francais: {
        nature: 'Non \u00b7 maskilen',
        equiv: 'frans\u00e8',
        texte: ['Isit la, li bay non yon lang.', 'An frans\u00e8, chak non se maskilen oswa fenmen; krey\u00f2l pa f\u00e8 diferans sa a. Tout non lang yo maskilen: le fran\u00e7ais.', 'An frans\u00e8, non lang yo pa k\u00f2manse ak yon l\u00e8t majiskil.']
      },
      parles: {
        nature: 'V\u00e8b \u00b7 prezan',
        texte: ['V\u00e8b parler ak \u00ab tu \u00bb: tu parles.', 'An krey\u00f2l v\u00e8b la rete menm (mwen pale, ou pale), men an frans\u00e8 li chanje: je parle, tu parles.']
      }
    },
    tl: {
      je: {
        nature: 'Panghalip na panao \u00b7 unang panauhan, isahan',
        equiv: 'ako',
        texte: ['Tumutukoy ito sa taong nagsasalita.', 'Sa Pranses, kailangang laging may panghalip na paksa: je parle. Bago ang patinig, nagiging j\u2019 ito: j\u2019aime.']
      },
      parle: {
        nature: 'Pandiwa \u00b7 kasalukuyan',
        texte: ['Ang pandiwang parler (magsalita), sa kasalukuyang panahunan kasama ang \u00abje\u00bb.'],
        formes: [['parler', 'pawatas: ang pandiwang hindi pa binabanghay'], ['je parle', '\u00abnagsasalita ako\u00bb. Hindi binibigkas ang -e sa dulo']]
      },
      francais: {
        nature: 'Pangngalan \u00b7 panlalaki',
        equiv: 'Pranses',
        texte: ['Dito, pangalan ito ng isang wika.', 'May panlalaki at pambabae ang mga pangngalang Pranses; walang ganito sa Tagalog. Panlalaki ang lahat ng pangalan ng wika: le fran\u00e7ais.', 'Sa Pranses, hindi nagsisimula sa malaking titik ang pangalan ng wika, hindi tulad ng \u201cPranses\u201d sa Tagalog.']
      },
      parles: {
        nature: 'Pandiwa \u00b7 kasalukuyan',
        texte: ['Ang pandiwang parler kasama ang \u00abtu\u00bb (ikaw): tu parles.', 'Kapag \u00abje\u00bb, je parle ang sinasabi, walang -s.']
      }
    },
    id: {
      je: {
        nature: 'Kata ganti orang \u00b7 orang pertama tunggal',
        equiv: 'saya',
        texte: ['Merujuk pada orang yang berbicara.', 'Dalam bahasa Indonesia, subjek sering dihilangkan, tetapi dalam bahasa Prancis subjek wajib ada: je parle. Sebelum huruf vokal, je menjadi j\u2019: j\u2019aime.']
      },
      parle: {
        nature: 'Kata kerja \u00b7 kala kini',
        texte: ['Kata kerja parler (berbicara), dalam kala kini bersama \u00abje\u00bb.'],
        formes: [['parler', 'infinitif: kata kerja yang belum dikonjugasi'], ['je parle', '\u00absaya berbicara\u00bb. Huruf -e di akhir tidak dibaca']]
      },
      francais: {
        nature: 'Kata benda \u00b7 maskulin',
        equiv: 'bahasa Prancis',
        texte: ['Di sini, kata ini menyebut sebuah bahasa.', 'Kata benda bahasa Prancis bersifat maskulin atau feminin, sedangkan bahasa Indonesia tidak mengenal gender. Nama bahasa selalu maskulin: le fran\u00e7ais.', 'Dan dalam bahasa Prancis, nama bahasa ditulis dengan huruf kecil.']
      },
      parles: {
        nature: 'Kata kerja \u00b7 kala kini',
        texte: ['Kata kerja parler bersama \u00abtu\u00bb (kamu): tu parles.', 'Dengan \u00abje\u00bb, bentuknya je parle, tanpa -s.']
      }
    },
    nl: {
      je: {
        nature: 'Persoonlijk voornaamwoord \u00b7 eerste persoon enkelvoud',
        equiv: 'ik',
        texte: ['Het verwijst naar de persoon die spreekt.', 'Net als in het Nederlands moet het voornaamwoord er staan: je parle. V\u00f3\u00f3r een klinker wordt je j\u2019: j\u2019aime.']
      },
      parle: {
        nature: 'Werkwoord \u00b7 tegenwoordige tijd',
        texte: ['Het werkwoord parler (spreken), in de tegenwoordige tijd bij \u00abje\u00bb.'],
        formes: [['parler', 'infinitief: het werkwoord zonder vervoeging'], ['je parle', '\u00abik spreek\u00bb. De -e aan het eind wordt niet uitgesproken']]
      },
      francais: {
        nature: 'Zelfstandig naamwoord \u00b7 mannelijk',
        equiv: 'Frans',
        texte: ['Hier is het de naam van een taal.', 'Franse zelfstandige naamwoorden zijn mannelijk of vrouwelijk; in het Nederlands heb je de- en het-woorden. Talen zijn mannelijk: le fran\u00e7ais.', 'En anders dan in het Nederlands krijgen namen van talen in het Frans geen hoofdletter.']
      },
      parles: {
        nature: 'Werkwoord \u00b7 tegenwoordige tijd',
        texte: ['Het werkwoord parler bij \u00abtu\u00bb (jij): tu parles.', 'Bij \u00abje\u00bb zeg je je parle, zonder -s.']
      }
    },
    de: {
      je: {
        nature: 'Personalpronomen \u00b7 1. Person Singular',
        equiv: 'ich',
        texte: ['Es steht f\u00fcr die Person, die spricht.', 'Wie im Deutschen muss das Pronomen stehen: je parle. Vor einem Vokal wird je zu j\u2019: j\u2019aime.']
      },
      parle: {
        nature: 'Verb \u00b7 Pr\u00e4sens',
        texte: ['Das Verb parler (sprechen), im Pr\u00e4sens mit \u201eje\u201c.'],
        formes: [['parler', 'Infinitiv: das Verb ohne Beugung'], ['je parle', '\u201eich spreche\u201c. Das -e am Ende spricht man nicht mit']]
      },
      francais: {
        nature: 'Substantiv \u00b7 maskulin',
        equiv: 'Franz\u00f6sisch',
        texte: ['Hier bezeichnet es eine Sprache.', 'Franz\u00f6sische Substantive sind m\u00e4nnlich oder weiblich (im Deutschen gibt es au\u00dferdem s\u00e4chlich). Sprachen sind m\u00e4nnlich: le fran\u00e7ais.', 'Und anders als im Deutschen schreibt man Sprachnamen im Franz\u00f6sischen klein.']
      },
      parles: {
        nature: 'Verb \u00b7 Pr\u00e4sens',
        texte: ['Das Verb parler mit \u201etu\u201c (du): tu parles.', 'Mit \u201eje\u201c hei\u00dft es je parle, ohne -s.']
      }
    },
    fa: {
      je: {
        nature: '\u0636\u0645\u06cc\u0631 \u0634\u062e\u0635\u06cc \u00b7 \u0627\u0648\u0644 \u0634\u062e\u0635 \u0645\u0641\u0631\u062f',
        equiv: '\u0645\u0646',
        texte: ['\u0628\u0647 \u06a9\u0633\u06cc \u0627\u0634\u0627\u0631\u0647 \u062f\u0627\u0631\u062f \u06a9\u0647 \u0635\u062d\u0628\u062a \u0645\u06cc\u200c\u06a9\u0646\u062f.', '\u062f\u0631 \u0641\u0627\u0631\u0633\u06cc \u0636\u0645\u06cc\u0631 \u0641\u0627\u0639\u0644\u06cc \u0631\u0627 \u0627\u063a\u0644\u0628 \u062d\u0630\u0641 \u0645\u06cc\u200c\u06a9\u0646\u0646\u062f\u060c \u0686\u0648\u0646 \u067e\u0627\u06cc\u0627\u0646 \u0641\u0639\u0644 \u0634\u062e\u0635 \u0631\u0627 \u0646\u0634\u0627\u0646 \u0645\u06cc\u200c\u062f\u0647\u062f. \u062f\u0631 \u0641\u0631\u0627\u0646\u0633\u0648\u06cc \u0636\u0645\u06cc\u0631 \u0628\u0627\u06cc\u062f \u0628\u06cc\u0627\u06cc\u062f: je parle. \u067e\u06cc\u0634 \u0627\u0632 \u062d\u0631\u0641 \u0635\u062f\u0627\u062f\u0627\u0631\u060c je \u0628\u0647 j\u2019 \u062a\u0628\u062f\u06cc\u0644 \u0645\u06cc\u200c\u0634\u0648\u062f: j\u2019aime.']
      },
      parle: {
        nature: '\u0641\u0639\u0644 \u00b7 \u0632\u0645\u0627\u0646 \u062d\u0627\u0644',
        texte: ['\u0641\u0639\u0644 parler (\u0635\u062d\u0628\u062a \u06a9\u0631\u062f\u0646) \u062f\u0631 \u0632\u0645\u0627\u0646 \u062d\u0627\u0644 \u0628\u0627 \u00abje\u00bb.'],
        formes: [['parler', '\u0645\u0635\u062f\u0631: \u0641\u0639\u0644 \u0628\u062f\u0648\u0646 \u0635\u0631\u0641'], ['je parle', '\u00ab\u0645\u0646 \u0635\u062d\u0628\u062a \u0645\u06cc\u200c\u06a9\u0646\u0645\u00bb. \u062d\u0631\u0641 -e \u067e\u0627\u06cc\u0627\u0646\u06cc \u062a\u0644\u0641\u0638 \u0646\u0645\u06cc\u200c\u0634\u0648\u062f']]
      },
      francais: {
        nature: '\u0627\u0633\u0645 \u00b7 \u0645\u0630\u06a9\u0631',
        equiv: '\u0641\u0631\u0627\u0646\u0633\u0648\u06cc',
        texte: ['\u062f\u0631 \u0627\u06cc\u0646\u062c\u0627 \u0646\u0627\u0645 \u06cc\u06a9 \u0632\u0628\u0627\u0646 \u0627\u0633\u062a.', '\u0627\u0633\u0645\u200c\u0647\u0627 \u062f\u0631 \u0641\u0631\u0627\u0646\u0633\u0648\u06cc \u0645\u0630\u06a9\u0631 \u06cc\u0627 \u0645\u0624\u0646\u062b\u200c\u0627\u0646\u062f\u061b \u0641\u0627\u0631\u0633\u06cc \u062c\u0646\u0633 \u062f\u0633\u062a\u0648\u0631\u06cc \u0646\u062f\u0627\u0631\u062f. \u0646\u0627\u0645 \u0647\u0645\u0647\u0654 \u0632\u0628\u0627\u0646\u200c\u0647\u0627 \u0645\u0630\u06a9\u0631 \u0627\u0633\u062a: le fran\u00e7ais.', '\u0648 \u0646\u0627\u0645 \u0632\u0628\u0627\u0646\u200c\u0647\u0627 \u062f\u0631 \u0641\u0631\u0627\u0646\u0633\u0648\u06cc \u0628\u0627 \u062d\u0631\u0641 \u06a9\u0648\u0686\u06a9 \u0646\u0648\u0634\u062a\u0647 \u0645\u06cc\u200c\u0634\u0648\u062f.']
      },
      parles: {
        nature: '\u0641\u0639\u0644 \u00b7 \u0632\u0645\u0627\u0646 \u062d\u0627\u0644',
        texte: ['\u0641\u0639\u0644 parler \u0628\u0627 \u00abtu\u00bb (\u062a\u0648): tu parles.', '\u0628\u0627 \u00abje\u00bb \u0645\u06cc\u200c\u06af\u0648\u06cc\u06cc\u0645 je parle\u060c \u0628\u062f\u0648\u0646 -s.']
      }
    },
    sv: {
      je: {
        nature: 'Personligt pronomen \u00b7 f\u00f6rsta person singular',
        equiv: 'jag',
        texte: ['Det st\u00e5r f\u00f6r personen som talar.', 'Precis som p\u00e5 svenska m\u00e5ste pronomenet finnas med: je parle. Framf\u00f6r en vokal blir je till j\u2019: j\u2019aime.']
      },
      parle: {
        nature: 'Verb \u00b7 presens',
        texte: ['Verbet parler (tala), i presens med \u00abje\u00bb.'],
        formes: [['parler', 'infinitiv: verbet utan b\u00f6jning'], ['je parle', '\u00abjag talar\u00bb. Slut-e uttalas inte']]
      },
      francais: {
        nature: 'Substantiv \u00b7 maskulinum',
        equiv: 'franska',
        texte: ['H\u00e4r \u00e4r det namnet p\u00e5 ett spr\u00e5k.', 'Franska substantiv \u00e4r maskulina eller feminina, medan svenskan har utrum och neutrum. Spr\u00e5k \u00e4r maskulina: le fran\u00e7ais.', 'Och som p\u00e5 svenska skrivs spr\u00e5knamn med liten bokstav.']
      },
      parles: {
        nature: 'Verb \u00b7 presens',
        texte: ['Verbet parler med \u00abtu\u00bb (du): tu parles.', 'Till skillnad fr\u00e5n svenskan, d\u00e4r verbet \u00e4r detsamma (jag talar, du talar), \u00e4ndras det p\u00e5 franska: je parle, tu parles.']
      }
    },
    no: {
      je: {
        nature: 'Personlig pronomen \u00b7 1. person entall',
        equiv: 'jeg',
        texte: ['Det st\u00e5r for personen som snakker.', 'Akkurat som p\u00e5 norsk m\u00e5 pronomenet v\u00e6re med: je parle. Foran en vokal blir je til j\u2019: j\u2019aime.']
      },
      parle: {
        nature: 'Verb \u00b7 presens',
        texte: ['Verbet parler (snakke), i presens med \u00abje\u00bb.'],
        formes: [['parler', 'infinitiv: verbet uten b\u00f8yning'], ['je parle', '\u00abjeg snakker\u00bb. Slutt-e uttales ikke']]
      },
      francais: {
        nature: 'Substantiv \u00b7 maskulinum',
        equiv: 'fransk',
        texte: ['Her er det navnet p\u00e5 et spr\u00e5k.', 'Franske substantiv er maskuline eller feminine; norsk har ogs\u00e5 intetkj\u00f8nn. Spr\u00e5k er maskuline: le fran\u00e7ais.', 'Og som p\u00e5 norsk skrives spr\u00e5knavn med liten bokstav.']
      },
      parles: {
        nature: 'Verb \u00b7 presens',
        texte: ['Verbet parler med \u00abtu\u00bb (du): tu parles.', 'P\u00e5 norsk er verbet likt (jeg snakker, du snakker), men p\u00e5 fransk endrer det seg: je parle, tu parles.']
      }
    },
    ru: {
      je: {
        nature: '\u041b\u0438\u0447\u043d\u043e\u0435 \u043c\u0435\u0441\u0442\u043e\u0438\u043c\u0435\u043d\u0438\u0435 \u00b7 1-\u0435 \u043b\u0438\u0446\u043e, \u0435\u0434\u0438\u043d\u0441\u0442\u0432\u0435\u043d\u043d\u043e\u0435 \u0447\u0438\u0441\u043b\u043e',
        equiv: '\u044f',
        texte: ['\u041e\u043d\u043e \u043e\u0431\u043e\u0437\u043d\u0430\u0447\u0430\u0435\u0442 \u0433\u043e\u0432\u043e\u0440\u044f\u0449\u0435\u0433\u043e.', '\u041a\u0430\u043a \u0438 \u0440\u0443\u0441\u0441\u043a\u043e\u0435 \u00ab\u044f\u00bb, je \u043d\u0435 \u043f\u0438\u0448\u0435\u0442\u0441\u044f \u0441 \u0431\u043e\u043b\u044c\u0448\u043e\u0439 \u0431\u0443\u043a\u0432\u044b \u0432 \u0441\u0435\u0440\u0435\u0434\u0438\u043d\u0435 \u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0435\u043d\u0438\u044f. \u041f\u0435\u0440\u0435\u0434 \u0433\u043b\u0430\u0441\u043d\u043e\u0439 \u043e\u043d\u043e \u043f\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044f \u0432 j\u2019: j\u2019aime.']
      },
      parle: {
        nature: '\u0413\u043b\u0430\u0433\u043e\u043b \u00b7 \u043d\u0430\u0441\u0442\u043e\u044f\u0449\u0435\u0435 \u0432\u0440\u0435\u043c\u044f',
        texte: ['\u0413\u043b\u0430\u0433\u043e\u043b parler (\u0433\u043e\u0432\u043e\u0440\u0438\u0442\u044c) \u0432 \u043d\u0430\u0441\u0442\u043e\u044f\u0449\u0435\u043c \u0432\u0440\u0435\u043c\u0435\u043d\u0438 \u0441 \u00abje\u00bb.'],
        formes: [['parler', '\u0438\u043d\u0444\u0438\u043d\u0438\u0442\u0438\u0432: \u043d\u0435\u0441\u043f\u0440\u044f\u0433\u0430\u0435\u043c\u0430\u044f \u0444\u043e\u0440\u043c\u0430 \u0433\u043b\u0430\u0433\u043e\u043b\u0430'], ['je parle', '\u00ab\u044f \u0433\u043e\u0432\u043e\u0440\u044e\u00bb. \u041a\u043e\u043d\u0435\u0447\u043d\u0430\u044f -e \u043d\u0435 \u043f\u0440\u043e\u0438\u0437\u043d\u043e\u0441\u0438\u0442\u0441\u044f']]
      },
      francais: {
        nature: '\u0421\u0443\u0449\u0435\u0441\u0442\u0432\u0438\u0442\u0435\u043b\u044c\u043d\u043e\u0435 \u00b7 \u043c\u0443\u0436\u0441\u043a\u043e\u0439 \u0440\u043e\u0434',
        equiv: '\u0444\u0440\u0430\u043d\u0446\u0443\u0437\u0441\u043a\u0438\u0439',
        texte: ['\u0417\u0434\u0435\u0441\u044c \u044d\u0442\u043e \u043d\u0430\u0437\u0432\u0430\u043d\u0438\u0435 \u044f\u0437\u044b\u043a\u0430.', '\u041a\u0430\u043a \u0438 \u0432 \u0440\u0443\u0441\u0441\u043a\u043e\u043c, \u0444\u0440\u0430\u043d\u0446\u0443\u0437\u0441\u043a\u0438\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0438\u0442\u0435\u043b\u044c\u043d\u044b\u0435 \u0431\u044b\u0432\u0430\u044e\u0442 \u043c\u0443\u0436\u0441\u043a\u043e\u0433\u043e \u0438 \u0436\u0435\u043d\u0441\u043a\u043e\u0433\u043e \u0440\u043e\u0434\u0430. \u041d\u0430\u0437\u0432\u0430\u043d\u0438\u044f \u044f\u0437\u044b\u043a\u043e\u0432 \u2014 \u043c\u0443\u0436\u0441\u043a\u043e\u0433\u043e \u0440\u043e\u0434\u0430: le fran\u00e7ais.', '\u0418, \u043a\u0430\u043a \u0432 \u0440\u0443\u0441\u0441\u043a\u043e\u043c, \u043d\u0430\u0437\u0432\u0430\u043d\u0438\u044f \u044f\u0437\u044b\u043a\u043e\u0432 \u043f\u0438\u0448\u0443\u0442\u0441\u044f \u0441 \u043c\u0430\u043b\u0435\u043d\u044c\u043a\u043e\u0439 \u0431\u0443\u043a\u0432\u044b.']
      },
      parles: {
        nature: '\u0413\u043b\u0430\u0433\u043e\u043b \u00b7 \u043d\u0430\u0441\u0442\u043e\u044f\u0449\u0435\u0435 \u0432\u0440\u0435\u043c\u044f',
        texte: ['\u0413\u043b\u0430\u0433\u043e\u043b parler \u0441 \u00abtu\u00bb (\u0442\u044b): tu parles.', '\u0421 \u00abje\u00bb \u0433\u043e\u0432\u043e\u0440\u044f\u0442 je parle, \u0431\u0435\u0437 -s.']
      }
    }
  };

  // Noms réels des fichiers (dossier images/reveil/) — mêmes entrées que la
  // table de index.html ; options.sources peut les surcharger.
  const SOURCES_PAR_DEFAUT = {
    'bek-heureuse-ferme':   'images/reveil/bek_heureuse_bouche-fermee_01-01.webp',
    'bek-heureuse-ouvert':  'images/reveil/bek_heureuse_bouche-ouverte_01-01.webp',
    'bek-concentree-ferme': 'images/reveil/bek_concentree_bouche-fermee_01-01.webp',
    'bek-concentree-ouvert':'images/reveil/bek_concentree_bouche-ouverte_01-01.webp',
    'bek-perplexe-05':      'images/reveil/bek-perplexe_05-01.webp',
    'bek-perplexe-06':      'images/reveil/bek-perplexe_06-01.webp',
    'bek-soulagee':         'images/reveil/bek-interpellee-soulagee_01-01.webp',
    // 🎨 Optionnelle : paire « déçue » (bouche fermée / ouverte) pour « …mais
    // c'est tout ce dont je me souviens ». Fermée seule : Bek ne parle pas mais
    // reste déçue ; aucune des deux : on retombe sur bek-perplexe-05.
    'bek-decue-ferme':      'images/reveil/bek_decue_bouche-fermee_01-01.webp',
    'bek-decue-ouvert':     'images/reveil/bek_decue_bouche-ouverte_01-01.webp',
    // 🎨 Paire « pointe » (bouche fermée / ouverte) : Bek montre le Lecteur du doigt
    // (vers la GAUCHE de l'image) dans la scène de rencontre. Absente : pose perplexe.
    'bek-pointe-ferme':     'images/reveil/bek_pointe_bouche-fermee_01-01.webp',
    'bek-pointe-ouvert':    'images/reveil/bek_pointe_bouche-ouverte_01-01.webp',
    // 🎨 Optionnelle : « observe » — Bek a baissé le bras mais regarde toujours vers la
    // GAUCHE (le Lecteur). Elle ne parle pas. Absente : pose perplexe.
    'bek-observe':          'images/reveil/bek_observe_01-01.webp',
    // 🎨 (13-12-2026) Rencontre : « supplie » (mains jointes, elle implore) et « hochement-bas »\n    // (tête baissée : avec « observe » comme position haute, ça fait le hochement du « oui »).
    'bek-supplie':          'images/reveil/bek_supplie_01-01.webp',
    'bek-hochement-bas':    'images/reveil/bek_hochement-bas_01-01.webp',
    // 🎨 Optionnelles : l'ouverture et les postures des trois tours. Absentes,
    // on retombe sur les poses existantes (voir EXPRESSIONS).
    'bek-penchee':          'images/reveil/bek_penchee_01-01.webp',
    // 🎨 Facultative : le « déclic » (yeux écarquillés, bouche en petit « o ») qui
    // s'intercale entre la penchée et la confiante. Absente, l'étape est simulée.
    'bek-declic':           'images/reveil/bek_declic_01-01.webp',
    'bek-confiante':        'images/reveil/bek_confiante_01-01.webp',
    'bek-solennelle-ferme': 'images/reveil/bek_solennelle_bouche-fermee_01-01.webp',
    'bek-solennelle-ouvert':'images/reveil/bek_solennelle_bouche-ouverte_01-01.webp',
    'bek-tendue-ferme':     'images/reveil/bek_tendue_bouche-fermee_01-01.webp',
    'bek-tendue-ouvert':    'images/reveil/bek_tendue_bouche-ouverte_01-01.webp',
    'bek-emue-ferme':       'images/reveil/bek_emue_bouche-fermee_01-01.webp',
    'bek-emue-ouvert':      'images/reveil/bek_emue_bouche-ouverte_01-01.webp'
  };
  const POSES = [
    'bek-heureuse-ferme', 'bek-heureuse-ouvert', 'bek-concentree-ferme', 'bek-concentree-ouvert',
    'bek-perplexe-05', 'bek-perplexe-06', 'bek-soulagee', 'bek-decue-ferme', 'bek-decue-ouvert',
    'bek-pointe-ferme', 'bek-pointe-ouvert', 'bek-observe', 'bek-supplie', 'bek-hochement-bas',
    'bek-penchee', 'bek-declic', 'bek-confiante',
    'bek-solennelle-ferme', 'bek-solennelle-ouvert', 'bek-tendue-ferme', 'bek-tendue-ouvert',
    'bek-emue-ferme', 'bek-emue-ouvert'
  ];
  const EXPRESSIONS = {
    heureuse: { ferme: 'bek-heureuse-ferme',   ouvert: 'bek-heureuse-ouvert',   repli: 'bek-soulagee' },
    effort:   { ferme: 'bek-concentree-ferme', ouvert: 'bek-concentree-ouvert', repli: 'bek-perplexe-06' },
    triste:   { ferme: 'bek-decue-ferme',    ouvert: 'bek-decue-ouvert',    repli: 'bek-perplexe-05' },
    // rencontre du Lecteur
    pointe:   { ferme: 'bek-pointe-ferme',   ouvert: 'bek-pointe-ouvert',   repli: 'bek-perplexe-05' },
    perplexe: { fixe: 'bek-perplexe-05', repli: 'bek-perplexe-06' },
    observe:  { fixe: 'bek-observe',     repli: 'bek-perplexe-05' },
    supplie:  { fixe: 'bek-supplie',     repli: 'bek-confiante' },
    hochement:{ fixe: 'bek-hochement-bas', repli: 'bek-observe' },
    // ouverture de la mémoire (images uniques : elle ne parle pas encore)
    penchee:   { fixe: 'bek-penchee',   repli: 'bek-concentree-ferme' },
    declic:    { fixe: 'bek-declic',    repli: 'bek-penchee' },
    confiante: { fixe: 'bek-confiante', repli: 'bek-heureuse-ferme' },
    // postures des trois tours (paires fermée/ouverte ; `alt` = expression de repli)
    solennelle: { ferme: 'bek-solennelle-ferme', ouvert: 'bek-solennelle-ouvert', alt: 'heureuse' },
    tendue:     { ferme: 'bek-tendue-ferme',     ouvert: 'bek-tendue-ouvert',     alt: 'heureuse' },
    emue:       { ferme: 'bek-emue-ferme',       ouvert: 'bek-emue-ouvert',       alt: 'heureuse' }
  };

  const VITESSE_TEXTE = 32;
  const PAUSE_FORTE = 260;
  const PAUSE_FAIBLE = 130;

  function langueActuelle(options) {
    if (options && options.langue) return options.langue;
    try { return localStorage.getItem(CLE_LANGUE) || 'fr'; } catch (e) { return 'fr'; }
  }
  function precharger(noms, urlDe) {
    const etat = {};
    const toutes = Promise.all(noms.map(function (nom) {
      return new Promise(function (resolve) {
        const img = new Image();
        img.onload = function () { etat[nom] = true; resolve(); };
        img.onerror = function () { etat[nom] = false; resolve(); };
        img.src = urlDe(nom);
      });
    }));
    const delaiMax = new Promise(function (resolve) { setTimeout(resolve, 5000); });
    return Promise.race([toutes, delaiMax]).then(function () { return etat; });
  }
  function melanger(liste) {
    const a = liste.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function echapper(texte) {
    return String(texte).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function demarrerMemoire(idConteneur, options, callbacks) {
    options = options || {};
    callbacks = callbacks || {};
    const conteneur = document.getElementById(idConteneur);
    if (!conteneur) return { arreter: function () {} };

    const langue = langueActuelle(options);
    function T(cle) {
      return (DICO[langue] && DICO[langue][cle]) || (DICO.en && DICO.en[cle]) || (DICO.fr && DICO.fr[cle]) || '';
    }
    const sources = Object.assign({}, SOURCES_PAR_DEFAUT, options.sources || {});
    const dossier = (options.dossierImages || 'images/reveil/').replace(/\/?$/, '/');
    const ext = options.extension || '.webp';
    function urlImage(nom) { return sources[nom] || (dossier + nom + ext); }
    const reduit = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const lect = window.KebBekLecteur;
    // 🆕 identité recueillie au réveil (sinon pas de scène de rencontre)
    let IDENTITE = (options.identite && typeof options.identite === 'object' && options.identite.prenom)
      ? { prenom: String(options.identite.prenom), genre: options.identite.genre === 'f' ? 'f' : 'm', adulte: !!options.identite.adulte }
      : null;
    const iconeLecteur = (lect && typeof lect.htmlIcone === 'function') ? lect.htmlIcone(options, 'lect-lecteur-img') : '';

    let arrete = false;
    let niveau = 1;
    let numeroTour = 0;
    let sauter = false;         // vrai si l'élève a touché l'écran pendant l'ouverture
    let reveils = [];
    let jetonBouche = 0;
    let courante = null;
    let verrou = true;          // vrai tant que l'élève ne peut pas jouer
    let selection = null;       // tuile dont le sens est affiché
    let erreurs = 0;
    const minuteurs = [];
    const poses = {};

    function planifier(fn, ms) {
      const id = setTimeout(function () { if (!arrete) fn(); }, ms);
      minuteurs.push(id);
      return id;
    }
    function attendre(ms) { return new Promise(function (resolve) { planifier(resolve, ms); }); }

    // ---------- Gabarit ----------
    // Le fond « souvenir » reprend EXACTEMENT le dégradé de l'iris de la
    // plongée (.rbek-plongee) : aucun saut visuel au passage d'une scène à l'autre.
    conteneur.innerHTML =
      '<div class="rbek-scene mem-scene mem-souvenir" style="opacity:1;transition:none">' +
        '<div class="mem-fond-souvenir"></div>' +
        '<div class="mem-grain" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>' +
        '<div class="mem-flash" aria-hidden="true"></div>' +
        '<div class="rbek-fond mem-bek-fond" role="img" aria-label="Bek">' +
          '<div class="mem-eclat" aria-hidden="true"><i class="mem-eclat-halo"></i><i class="mem-eclat-rayons"></i><i class="mem-eclat-anneau"></i></div>' +
          '<span class="mem-tete" aria-hidden="true"></span>' +
          '<div class="rbek-zoom"><div class="rbek-bek"></div></div>' +
        '</div>' +
        '<div class="mem-cadre" aria-hidden="true"></div>' +
        '<div class="rbek-bulle rbek-bulle-cachee" aria-live="polite">' +
          '<div class="mem-phrase"></div>' +
          '<p class="rbek-bulle-texte mem-cache"><span class="rbek-tape"></span><span class="rbek-reste"></span></p>' +
          '<button type="button" class="rbek-fleche" tabindex="-1" aria-label="' + echapper(T('suite')) + '">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="mem-plateau" role="group"></div>' +
        '<div class="mem-astuce mem-astuce-cachee" aria-hidden="true"></div>' +
        '<div class="mem-sens" aria-hidden="true"></div>' +
        '<button type="button" class="mem-son" aria-pressed="true" aria-label="' + echapper(T('sonBouton')) + '">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="mem-son-haut-parleur" d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z"/>' +
          '<path class="mem-son-ondes" d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11"/><path class="mem-son-barre" d="M4 4l16 16"/></svg></button>' +
        (iconeLecteur ? '<button type="button" class="mem-lecteur mem-lecteur-cache" aria-label="' + echapper(T('aideBouton')) + '">' + iconeLecteur + '</button>' : '') +
        (iconeLecteur ? '<div class="mem-invite mem-invite-cachee">' +
          '<button type="button" class="mem-cmd"><span class="mem-invite-texte"></span></button>' +
          '<div class="mem-charge"><p class="mem-charge-texte" aria-live="polite"></p><div class="mem-barre" aria-hidden="true"><i></i></div></div>' +
        '</div>' : '') +
        (iconeLecteur ? '<div class="mem-lb mem-lb-cachee"><p class="mem-lb-texte"></p>' +
          '<button type="button" class="mem-lb-fleche" aria-label="' + echapper(T('suite')) + '">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>' : '') +
        (iconeLecteur ?
          '<div class="mem-aide mem-aide-cachee" role="dialog" aria-modal="true" aria-labelledby="memAideTitre">' +
            '<div class="mem-aide-voile"></div>' +
            '<section class="mem-aide-feuille">' +
              '<header class="mem-aide-entete">' +
                '<span class="mem-aide-icone" aria-hidden="true">' + lect.htmlIcone(options, 'lect-lecteur-img') + '</span>' +
                '<h2 class="mem-aide-titre" id="memAideTitre">' + echapper(T('aideTitre')) + '</h2>' +
                '<button type="button" class="mem-aide-fermer" aria-label="' + echapper(T('aideFermer')) + '">' +
                  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
              '</header>' +
              '<p class="mem-aide-legende">' + echapper(T('aideMots')) + '</p>' +
              '<div class="mem-aide-mots" role="tablist"></div>' +
              '<article class="mem-aide-carte" aria-live="polite"></article>' +
            '</section>' +
          '</div>' : '') +
      '</div>';

    const scene = conteneur.querySelector('.mem-scene');
    const bek = conteneur.querySelector('.rbek-bek');
    const bulle = conteneur.querySelector('.rbek-bulle');
    const phrase = conteneur.querySelector('.mem-phrase');
    const bulleTexte = conteneur.querySelector('.rbek-bulle-texte');
    const bulleTape = conteneur.querySelector('.rbek-tape');
    const bulleReste = conteneur.querySelector('.rbek-reste');
    const fleche = conteneur.querySelector('.rbek-fleche');
    const plateau = conteneur.querySelector('.mem-plateau');
    const sens = conteneur.querySelector('.mem-sens');
    const lecteurEl = conteneur.querySelector('.mem-lecteur');
    const lb = conteneur.querySelector('.mem-lb');
    const invite = conteneur.querySelector('.mem-invite');
    const cmd = conteneur.querySelector('.mem-cmd');
    const chargeTexte = conteneur.querySelector('.mem-charge-texte');
    const barre = conteneur.querySelector('.mem-barre i');
    const astuce = conteneur.querySelector('.mem-astuce');
    const eclatEl = conteneur.querySelector('.mem-eclat');
    const flashEl = conteneur.querySelector('.mem-flash');
    const teteEl = conteneur.querySelector('.mem-tete');
    const zoomEl = conteneur.querySelector('.rbek-zoom');
    const boutonSon = conteneur.querySelector('.mem-son');
    const aide = conteneur.querySelector('.mem-aide');
    const aideMotsEl = conteneur.querySelector('.mem-aide-mots');
    const aideCarte = conteneur.querySelector('.mem-aide-carte');
    const aideFermerBtn = conteneur.querySelector('.mem-aide-fermer');
    let aideOuverte = false;
    let aideUtilisee = false;
    let aideBloquee = false;
    let aideDebloquee = aideTraduitDebloque;   // la traduction n'existe qu'une fois la commande donnée
    let chargement = false;                    // mise en scène « le Lecteur cherche » en cours
    let chargeRapide = false;
    let chargeSaut = null;
    let motDemande = null;                     // mot touché avant la commande : on l'ouvre ensuite
    let minuteurInvite = null;
    let dernierFocus = null;
    if (LANGUES_POLICE_SYSTEME.indexOf(langue) !== -1) scene.classList.add('mem-police-systeme');
    // Persan : les textes de l'interface se lisent de droite à gauche ; la phrase
    // française et ses tuiles (mem-phrase, mem-plateau) restent de gauche à droite.
    if (LANGUES_DROITE_A_GAUCHE.indexOf(langue) !== -1) {
      ['.rbek-bulle-texte', '.mem-astuce', '.mem-sens', '.mem-invite-texte', '.mem-charge-texte', '.mem-lb-texte', '.mem-aide-feuille'].forEach(function (sel) {
        const el = conteneur.querySelector(sel);
        if (el) el.setAttribute('dir', 'rtl');
      });
    }

    // ---------- Poses de Bek (même logique que sequence-reveil-bek.js) ----------
    // `fondu` (ms) : fondu enchaîné doux entre deux postures ; sans lui, coupe nette
    // (c'est ce qu'il faut pour la bouche, qui bat vite).
    function montrer(nom, fondu) {
      const cible = poses[nom];
      if (!cible || cible === courante) return;
      const ancienne = courante;
      const ms = reduit ? 0 : (fondu || 0);
      cible.style.transitionDuration = ms + 'ms';
      cible.style.zIndex = String(++niveau);
      cible.classList.add('rbek-pose-visible');
      courante = cible;
      if (!ancienne) return;
      if (ms) {
        ancienne.style.transitionDuration = '0ms';
        planifier(function () { if (ancienne !== courante) ancienne.classList.remove('rbek-pose-visible'); }, ms + 40);
      } else {
        ancienne.classList.remove('rbek-pose-visible');
      }
    }
    function disponible(nom) { return !!(nom && poses[nom]); }
    function formes(exp) {
      const e = EXPRESSIONS[exp];
      if (disponible(e.ferme) && disponible(e.ouvert)) return { ferme: e.ferme, ouvert: e.ouvert };
      if (e.alt) return formes(e.alt);
      return { fixe: [e.fixe, e.ferme, e.repli, 'bek-soulagee'].find(disponible) };
    }
    function exprimer(exp, fondu) { const f = formes(exp); montrer(f.ferme || f.fixe, fondu); }
    function expTour() { return TOURS[numeroTour].pose; }

    // Caméra : rapprochement progressif (le visage reste entre la bulle et les tuiles)
    function zoomer(niveauZoom, ms) {
      zoomEl.style.transformOrigin = '50% 30%';
      zoomEl.style.transition = (reduit || !ms) ? 'none' : 'transform ' + ms + 'ms cubic-bezier(.4,0,.2,1)';
      zoomEl.style.transform = 'scale(' + niveauZoom + ')';
    }

    // La bouche s'ouvre `syllabes` fois, réparties sur `duree` ms, et se referme.
    function bouchePhrase(exp, syllabes, duree) {
      const f = formes(exp);
      if (!f.ferme) return;
      const mon = ++jetonBouche;
      const pas = duree / Math.max(1, syllabes);
      for (let i = 0; i < syllabes; i++) {
        planifier(function () { if (mon === jetonBouche) montrer(f.ouvert); }, i * pas);
        planifier(function () { if (mon === jetonBouche) montrer(f.ferme); }, i * pas + pas * 0.62);
      }
      planifier(function () { if (mon === jetonBouche) montrer(f.ferme); }, duree);
    }

    // ---------- Sons (synthétisés : aucun fichier requis) ----------
    const son = { actif: SON_PAR_DEFAUT, ctx: null };
    try {
      const v = localStorage.getItem(CLE_SON);
      if (v === '0') son.actif = false;
      else if (v === '1') son.actif = true;
    } catch (e) {}
    function ctxAudio() {
      if (!son.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        try { son.ctx = new AC(); } catch (e) { return null; }
      }
      if (son.ctx.state === 'suspended' && son.ctx.resume) son.ctx.resume().catch(function () {});
      return son.ctx;
    }
    // UNE SEULE VOIX À LA FOIS : une nouvelle voix coupe la précédente (fondu de ~40 ms) ;
    // les notes synthétisées sont baissées (×0,3) quand une voix parle, pour ne jamais la couvrir.
    let voixAudio = null, jetonVoix = 0;
    function voixActive() {
      if (voixAudio && !voixAudio.ended) return true;
      try { return !!(window.speechSynthesis && window.speechSynthesis.speaking); } catch (e) { return false; }
    }
    function couperVoix() {
      jetonVoix++;
      const a = voixAudio; voixAudio = null;
      try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {}
      if (!a) return;
      let vol = a.volume;
      (function fondre() {
        vol -= 0.34;
        if (vol <= 0.02) { try { a.pause(); } catch (e) {} return; }
        try { a.volume = vol; } catch (e) {}
        setTimeout(fondre, 12);
      })();
    }
    // Attend la fin de la voix en cours (au plus `max` ms) : la phrase ne démarre jamais par-dessus un mot.
    function apresVoix(max) {
      return new Promise(function (resolve) {
        const t0 = Date.now();
        (function boucle() { if (arrete || !voixActive() || Date.now() - t0 > max) resolve(); else setTimeout(boucle, 40); })();
      });
    }
    function note(freq, debut, duree, type, gain) {
      if (!son.actif) return;
      const c = ctxAudio();
      if (!c) return;
      gain = (gain || 0.12) * (voixActive() ? 0.3 : 1);
      try {
        const t0 = c.currentTime + (debut || 0);
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = type || 'sine';
        o.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(gain || 0.12, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + duree);
        o.connect(g);
        g.connect(c.destination);
        o.start(t0);
        o.stop(t0 + duree + 0.05);
      } catch (e) {}
    }
    function sonMot(i) {
      const f = GAMME[NOTE_DU_MOT[i] != null ? NOTE_DU_MOT[i] : 0];
      note(f, 0, 0.42, 'sine', 0.13);
      note(f * 2, 0, 0.24, 'triangle', 0.035);
    }
    function sonErreur() { note(196, 0, 0.2, 'triangle', 0.1); note(174.6, 0.09, 0.22, 'triangle', 0.08); }
    function sonPhrase() {
      [0, 2, 3, 5].forEach(function (k, i) { note(GAMME[k], i * 0.1, 0.8, 'sine', 0.1); });
    }
    // Le « déclic » : trois notes vives qui montent, puis une paillette aiguë
    function sonDeclic() {
      [2, 3, 5].forEach(function (k, i) { note(GAMME[k], i * 0.075, 0.5, 'sine', 0.12); });
      note(GAMME[5] * 1.5, 0.24, 0.9, 'triangle', 0.05);
      note(GAMME[0] / 2, 0, 0.35, 'sine', 0.08);       // petit « boum » grave sous l'éclat
    }
    function sonRestauration() {
      [0, 1, 2, 3, 4, 5].forEach(function (k, i) { note(GAMME[k], i * 0.12, 1.1, 'sine', 0.08); });
    }

    // La voix : audio/fr/<id>.mp3 s'il existe, sinon la synthèse vocale du navigateur.
    const dispoAudio = {};
    function synthese(texte) {
      try {
        const ss = window.speechSynthesis;
        if (!ss || !window.SpeechSynthesisUtterance) return;
        const u = new window.SpeechSynthesisUtterance(texte);
        u.lang = options.voixLangue || 'fr-FR';
        u.rate = 0.85;
        u.pitch = 1.1;
        const voix = (ss.getVoices ? ss.getVoices() : []).filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf('fr') === 0; })[0];
        if (voix) u.voice = voix;
        ss.cancel();
        ss.speak(u);
      } catch (e) {}
    }
    // NOMMAGE : <voix>_<id>_<version>.mp3 (ex. bek_je_01.mp3, bek_je-parle-francais_01.mp3). Un seul dossier à plat pour tout le site.
    // options.voix ('bek' par défaut) et options.versionVoix ('01') règlent la voix ; une scène peut en changer en passant { voix, version } à direMot.
    // « parles » se dit comme « parle » : même fichier.
    const ALIAS_AUDIO = { parles: 'parle' };
    function nomAudio(id, v) {
      v = v || {};
      return (v.voix || options.voix || 'bek') + '_' + (ALIAS_AUDIO[id] || id) + '_' + (v.version || options.versionVoix || '01');
    }
    function direMot(id, texte, v) {
      if (!son.actif || arrete) return;
      couperVoix();
      const mon = jetonVoix;
      const fichier = nomAudio(id, v);
      if (dispoAudio[fichier] === false) { synthese(texte); return; }
      let repli = false;
      function secours() { if (repli || mon !== jetonVoix) return; repli = true; dispoAudio[fichier] = false; synthese(texte); }
      try {
        const a = new Audio((options.dossierAudio || 'audio/fr/') + fichier + '.mp3');
        voixAudio = a;
        a.addEventListener('ended', function () { if (voixAudio === a) voixAudio = null; }, { once: true });
        a.addEventListener('error', secours, { once: true });
        const p = a.play();
        if (p && p.then) p.then(function () { dispoAudio[fichier] = true; }).catch(function () { if (dispoAudio[fichier] !== true) secours(); });
      } catch (e) { secours(); }
    }
    function reglerBoutonSon() {
      boutonSon.setAttribute('aria-pressed', son.actif ? 'true' : 'false');
      boutonSon.classList.toggle('mem-son-coupe', !son.actif);
    }
    reglerBoutonSon();
    boutonSon.addEventListener('click', function () {
      son.actif = !son.actif;
      try { localStorage.setItem(CLE_SON, son.actif ? '1' : '0'); } catch (e) {}
      if (!son.actif) { couperVoix(); }
      else { note(GAMME[2], 0, 0.3, 'sine', 0.1); }
      reglerBoutonSon();
    });
    scene.addEventListener('pointerdown', function () { if (son.actif) ctxAudio(); }, { once: true });

    // Bek « dit » un mot : la bouche bat un court instant (irrégulier).
    function parlerPendant(exp, ms) {
      const f = formes(exp);
      if (!f.ferme) return Promise.resolve();
      const fin = Date.now() + ms;
      return new Promise(function (resolve) {
        let ouverte = false;
        (function battre() {
          if (Date.now() >= fin) { montrer(f.ferme); resolve(); return; }
          ouverte = !ouverte;
          montrer(ouverte ? f.ouvert : f.ferme);
          planifier(battre, 90 + Math.random() * 110);
        })();
      });
    }

    // ---------- Étincelles ----------
    function etincelles(el, n, large) {
      const rs = scene.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      const cx = r.left - rs.left + r.width / 2;
      const cy = r.top - rs.top + r.height / 2;
      for (let i = 0; i < n; i++) {
        const e = document.createElement('span');
        e.className = 'mem-etincelle';
        const angle = Math.random() * Math.PI * 2;
        const dist = (large ? 70 : 34) + Math.random() * (large ? 90 : 36);
        e.style.left = cx + 'px';
        e.style.top = cy + 'px';
        e.style.setProperty('--dx', Math.round(Math.cos(angle) * dist) + 'px');
        e.style.setProperty('--dy', Math.round(Math.sin(angle) * dist) + 'px');
        e.style.animationDelay = Math.round(Math.random() * 120) + 'ms';
        scene.appendChild(e);
        planifier(function () { if (e.parentNode) e.parentNode.removeChild(e); }, 1000);
      }
    }

    // ---------- La bulle : cases de la phrase ----------
    function construirePhrase(tour) {
      phrase.innerHTML = '';
      PHRASE.forEach(function (id, i) {
        const c = document.createElement('span');
        c.className = 'mem-case';
        c.dataset.id = id;
        c.innerHTML = '<span class="mem-mot">' + echapper(MOTS[id]) + '</span>';
        if (tour.places.indexOf(i) !== -1) c.classList.add('mem-case-pleine', 'mem-case-donnee');
        phrase.appendChild(c);
      });
      majSuivante();
    }
    function prochainVide() { return phrase.querySelector('.mem-case:not(.mem-case-pleine)'); }
    function majSuivante() {
      Array.prototype.forEach.call(phrase.querySelectorAll('.mem-case-suivante'), function (x) { x.classList.remove('mem-case-suivante'); });
      const s = prochainVide();
      if (s) s.classList.add('mem-case-suivante');
    }

    // ---------- Le plateau : tuiles de mots ----------
    function construirePlateau(tour) {
      effacerFrappe();
      plateau.innerHTML = '';
      plateau.classList.remove('mem-plateau-vide', 'mem-plateau-sorti');
      const manquants = PHRASE.filter(function (id, i) { return tour.places.indexOf(i) === -1; });
      const base = manquants.concat(tour.distracteurs || []);
      let ordre = melanger(base);
      for (let essai = 0; essai < 12 && ordre.length > 1 && ordre.join() === base.join(); essai++) ordre = melanger(base);
      ordre.forEach(function (id, i) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'mem-tuile mem-entree-cachee';
        b.dataset.id = id;
        b.textContent = MOTS[id];
        plateau.appendChild(b);
        planifier(function () { b.classList.remove('mem-entree-cachee'); }, 80 + i * 90);
      });
    }

    // ---------- Le sens d'un mot (étiquette qui glisse d'une tuile à l'autre) ----------
    function montrerSens(t) {
      t.dataset.vu = '1';
      sens.textContent = T('sens_' + t.dataset.id);
      const rs = scene.getBoundingClientRect();
      const r = t.getBoundingClientRect();
      const largeur = sens.offsetWidth;
      const centre = r.left - rs.left + r.width / 2;
      const x = Math.max(largeur / 2 + 10, Math.min(rs.width - largeur / 2 - 10, centre));
      sens.style.left = x + 'px';
      sens.style.top = (r.top - rs.top - 10) + 'px';
      sens.style.setProperty('--dx', Math.round(centre - x) + 'px');
      sens.classList.add('mem-sens-visible');
    }
    function cacherSens() { sens.classList.remove('mem-sens-visible'); }
    function selectionner(t) {
      if (selection && selection !== t) selection.classList.remove('mem-tuile-choisie');
      selection = t;
      t.classList.add('mem-tuile-choisie');
      montrerSens(t);
    }
    function deselectionner() {
      if (selection) selection.classList.remove('mem-tuile-choisie');
      selection = null;
      cacherSens();
    }

    // 🆕 (03-11-2026) CLIC = PLACER, sans confirmation (souris, stylet, clavier). Avant, un clic sur « parle »
    // ne servait qu'à en montrer le sens si le survol n'avait pas atteint CETTE tuile (« parle » collée à
    // « parles ») : il fallait cliquer deux fois. Seul le DOIGT sur écran tactile garde le double geste
    // (1er toucher : le sens ; 2e toucher : on place), faute de survol. La confirmation sert à la SAISIE
    // au clavier (deux mots possibles), pas au clic.
    let dernierPointeur = 'mouse';
    plateau.addEventListener('pointerdown', function (e) { dernierPointeur = e.pointerType || dernierPointeur; });
    plateau.addEventListener('click', function (e) {
      const t = e.target.closest ? e.target.closest('.mem-tuile') : null;
      if (!t || verrou || t.classList.contains('mem-tuile-partie')) return;
      // detail === 0 : clic synthétique du clavier (Entrée/Espace sur le bouton) → jamais un toucher
      const doigt = (e.pointerType || dernierPointeur) === 'touch' && e.detail !== 0;
      if (doigt && t.dataset.vu !== '1') { selectionner(t); return; }
      placer(t);
    });
    plateau.addEventListener('pointerover', function (e) {
      if (e.pointerType !== 'mouse' || verrou) return;
      const t = e.target.closest ? e.target.closest('.mem-tuile') : null;
      if (t && !t.classList.contains('mem-tuile-partie')) montrerSens(t);
    });
    plateau.addEventListener('pointerout', function (e) {
      if (e.pointerType !== 'mouse') return;
      const t = e.target.closest ? e.target.closest('.mem-tuile') : null;
      if (!t) return;
      if (selection) montrerSens(selection); else cacherSens();
    });

    // ---------- Placer un mot ----------
    function lecteurReagit(classe, duree) {
      if (!lecteurEl) return;
      lecteurEl.classList.remove('mem-lecteur-saut', 'mem-lecteur-oups');
      void lecteurEl.offsetWidth;
      lecteurEl.classList.add(classe);
      planifier(function () { lecteurEl.classList.remove(classe); }, duree);
    }

    function erreur(t) {
      sonErreur();
      t.classList.remove('mem-secoue');
      void t.offsetWidth;
      t.classList.add('mem-secoue');
      lecteurReagit('mem-lecteur-oups', 500);
      erreurs++;
      if (erreurs >= 2) {
        const cible = prochainVide();
        const bonne = cible && plateau.querySelector('.mem-tuile[data-id="' + cible.dataset.id + '"]:not(.mem-tuile-partie)');
        if (bonne) bonne.classList.add('mem-indice');
      }
    }

    function voler(t, cible) {
      return new Promise(function (resolve) {
        const rs = scene.getBoundingClientRect();
        const rt = t.getBoundingClientRect();
        const rc = cible.getBoundingClientRect();
        const clone = t.cloneNode(true);
        clone.classList.remove('mem-tuile-choisie', 'mem-indice', 'mem-entree-cachee');
        clone.classList.add('mem-vol');
        clone.style.left = (rt.left - rs.left) + 'px';
        clone.style.top = (rt.top - rs.top) + 'px';
        clone.style.width = rt.width + 'px';
        clone.style.height = rt.height + 'px';
        scene.appendChild(clone);
        t.classList.add('mem-tuile-partie');
        const dx = (rc.left + rc.width / 2) - (rt.left + rt.width / 2);
        const dy = (rc.top + rc.height / 2) - (rt.top + rt.height / 2);
        void clone.offsetWidth;
        const duree = reduit ? 0 : 520;
        clone.style.transition = 'transform ' + duree + 'ms cubic-bezier(.25,.9,.3,1.12)';
        clone.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
        planifier(function () {
          if (clone.parentNode) clone.parentNode.removeChild(clone);
          resolve();
        }, duree + 30);
      });
    }

    function placer(t) {
      const cible = prochainVide();
      if (!cible) return;
      if (t.dataset.id !== cible.dataset.id) { erreur(t); return; }
      verrou = true;
      t.classList.remove('mem-indice');
      deselectionner();
      const id = t.dataset.id;
      // Bek « dit » le mot : sa bouche s'ouvre au toucher, se referme quand la tuile atterrit
      direMot(id, MOTS[id]);
      bouchePhrase(expTour(), SYLLABES[id] || 1, reduit ? 420 : 520);
      voler(t, cible).then(function () {
        cible.classList.add('mem-case-pleine', 'mem-case-pop');
        cible.classList.remove('mem-case-suivante');
        etincelles(cible, 7, false);
        sonMot(PHRASE.indexOf(id));
        erreurs = 0;
        majSuivante();
        if (!prochainVide()) { tourReussi(); return; }
        verrou = false;
      });
    }

    // ---------- Saisie au clavier ----------
    let frappe = '';
    let minuteurFrappe = null;
    let astuceVue = false;
    function cle(t) { return String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
    function tuilesDispo() {
      return Array.prototype.slice.call(plateau.querySelectorAll('.mem-tuile:not(.mem-tuile-partie):not(.mem-tuile-efface):not(.mem-entree-cachee)'));
    }
    function candidates(tampon) {
      return tuilesDispo().filter(function (t) { return cle(MOTS[t.dataset.id]).indexOf(tampon) === 0; });
    }
    function effacerFrappe() {
      frappe = '';
      clearTimeout(minuteurFrappe);
      if (!plateau) return;
      Array.prototype.forEach.call(plateau.querySelectorAll('.mem-tuile'), function (t) {
        t.classList.remove('mem-tuile-attenuee', 'mem-tuile-prefixe');
        if (t.querySelector && t.querySelector('.mem-tuile-frappe')) t.textContent = MOTS[t.dataset.id];
      });
      Array.prototype.forEach.call(phrase.querySelectorAll('.mem-frappe'), function (g) { g.parentNode.removeChild(g); });
    }
    function majFrappe() {
      const cand = candidates(frappe);
      tuilesDispo().forEach(function (t) {
        const ok = cand.indexOf(t) !== -1;
        t.classList.toggle('mem-tuile-attenuee', !ok);
        t.classList.toggle('mem-tuile-prefixe', ok);
        const mot = MOTS[t.dataset.id];
        if (ok) t.innerHTML = '<span class="mem-tuile-frappe">' + echapper(mot.slice(0, frappe.length)) + '</span>' + echapper(mot.slice(frappe.length));
        else t.textContent = mot;
      });
      // les lettres tapées apparaissent dans la prochaine case de la bulle
      Array.prototype.forEach.call(phrase.querySelectorAll('.mem-frappe'), function (g) { g.parentNode.removeChild(g); });
      const case_ = prochainVide();
      if (case_ && cand.length) {
        const g = document.createElement('span');
        g.className = 'mem-frappe';
        g.textContent = MOTS[cand[0].dataset.id].slice(0, frappe.length);
        case_.appendChild(g);
      }
      clearTimeout(minuteurFrappe);
      minuteurFrappe = setTimeout(effacerFrappe, 3200);   // saisie abandonnée : on repart de zéro
    }
    function aucunMot() {
      // aucune tuile ne commence ainsi : la case secoue les lettres, puis on repart de zéro (sans pénalité)
      const case_ = prochainVide();
      const lettres = frappe;
      effacerFrappe();
      if (!case_) return;
      const g = document.createElement('span');
      g.className = 'mem-frappe mem-frappe-non';
      g.textContent = lettres;
      case_.appendChild(g);
      planifier(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 520);
    }
    function loger(t) {
      effacerFrappe();        // la tuile retrouve son texte entier avant de s'envoler
      placer(t);
    }
    function masquerAstuce() {
      astuceVue = true;
      if (astuce) astuce.classList.add('mem-astuce-cachee');
    }
    function surFrappe(e) {
      if (arrete || verrou || aideOuverte || aideBloquee || e.defaultPrevented) return;
      if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
      const cible = e.target;
      if (cible && /^(input|textarea|select)$/i.test(cible.tagName || '')) return;
      const k = e.key;
      if (k === 'Escape') { if (frappe) { effacerFrappe(); e.preventDefault(); } return; }
      if (k === 'Backspace') {
        if (frappe) { e.preventDefault(); frappe = frappe.slice(0, -1); if (frappe) majFrappe(); else effacerFrappe(); }
        return;
      }
      if (k === 'Enter' || k === ' ') {
        if (!frappe) return;
        e.preventDefault();
        // Espace / Entrée : on valide le mot tapé en entier (utile pour « parle » / « parles »)
        const exact = tuilesDispo().filter(function (t) { return cle(MOTS[t.dataset.id]) === frappe; })[0];
        if (exact) loger(exact); else aucunMot();
        return;
      }
      if (!k || k.length !== 1 || !/\p{L}/u.test(k)) return;
      e.preventDefault();
      const actif = document.activeElement;
      if (actif && actif !== document.body && actif.blur) actif.blur();   // pas de clic fantôme sur une tuile restée « active »
      deselectionner();
      masquerAstuce();
      frappe += cle(k);
      const cand = candidates(frappe);
      if (!cand.length) { aucunMot(); return; }
      if (cand.length === 1) { loger(cand[0]); return; }   // un seul mot possible : il se loge tout de suite
      majFrappe();
    }
    document.addEventListener('keydown', surFrappe);

    // Astuce, une seule fois, seulement s'il y a un clavier (pas sur un téléphone)
    function montrerAstuce() {
      if (!astuce || astuceVue || aideOuverte || aideBloquee || chargement) return;
      const tactile = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
      let dejaVue = false;
      try { dejaVue = localStorage.getItem('kebbek_astuce_clavier') === '1'; } catch (e) {}
      if (tactile || dejaVue) return;
      try { localStorage.setItem('kebbek_astuce_clavier', '1'); } catch (e) {}
      astuce.textContent = T('astuceClavier');
      astuce.classList.remove('mem-astuce-cachee');
      planifier(masquerAstuce, 6500);
    }

    // ---------- Fin de tour / tours suivants ----------
    async function tourReussi() {
      // les tuiles restantes (le « piège ») s'effacent : la phrase est complète
      Array.prototype.forEach.call(plateau.querySelectorAll('.mem-tuile:not(.mem-tuile-partie)'), function (t) {
        t.classList.add('mem-tuile-efface');
      });
      bulle.classList.add('mem-reussi');
      lecteurReagit('mem-lecteur-saut', 650);
      sonPhrase();
      await apresVoix(1500);                     // le dernier mot finit de se dire : la phrase ne démarre pas par-dessus
      direMot('je-parle-francais', 'Je parle fran\u00e7ais');
      bouchePhrase(expTour(), 4, 1400);          // « Je-par-le-fran-çais » (4 syllabes sonores)
      await attendre(1750);
      bulle.classList.remove('mem-reussi');
      if (numeroTour + 1 < TOURS.length) {
        numeroTour++;
        zoomer(TOURS[numeroTour].zoom, 1300);       // Bek se rapproche
        exprimer(TOURS[numeroTour].pose, 450);      // nouvelle posture, en fondu
        phrase.classList.add('mem-phrase-sort');
        plateau.classList.add('mem-plateau-vide');
        await attendre(380);
        construirePhrase(TOURS[numeroTour]);
        phrase.classList.remove('mem-phrase-sort');
        construirePlateau(TOURS[numeroTour]);
        erreurs = 0;
        verrou = false;
      } else {
        await restauration();
      }
    }

    // ---------- Dialogue en texte (même mécanique que sequence-reveil-bek.js) ----------
    function dire(texte, exp, opts) {
      opts = opts || {};
      return new Promise(function (resolve) {
        const f = formes(exp);
        montrer(f.ferme || f.fixe);
        bek.classList.toggle('rbek-respire', !f.ferme);
        phrase.classList.add('mem-cache');
        bulleTexte.classList.remove('mem-cache');
        bulle.classList.remove('rbek-bulle-cachee');
        const signes = Array.from(texte);
        let i = 0, fini = false, ouverte = false;
        bulleTape.textContent = '';
        bulleReste.textContent = texte;

        function terminer() {
          if (fini) return;
          fini = true;
          bulle.removeEventListener('click', terminer);
          bulleTape.textContent = texte;
          bulleReste.textContent = '';
          if (f.ferme) montrer(f.ferme);
          bek.classList.remove('rbek-respire');
          planifier(attendreSuite, 300);
        }
        function attendreSuite() {
          let avance = false;
          function avancer() {
            if (avance) return;
            avance = true;
            bulle.removeEventListener('click', avancer);
            bulle.classList.remove('rbek-bulle-suite');
            planifier(resolve, 150);
          }
          bulle.classList.add('rbek-bulle-suite');
          bulle.addEventListener('click', avancer);
          fleche.addEventListener('click', avancer, { once: true });
        }
        function bougerBouche() {
          if (fini) return;
          ouverte = !ouverte;
          montrer(ouverte ? f.ouvert : f.ferme);
          planifier(bougerBouche, 90 + Math.random() * 110);
        }
        function taper() {
          if (fini) return;
          i++;
          bulleTape.textContent = signes.slice(0, i).join('');
          bulleReste.textContent = signes.slice(i).join('');
          if (i >= signes.length) { terminer(); return; }
          const c = signes[i - 1];
          const pause = '.?!\u2026\u3002\uff01\uff1f'.indexOf(c) !== -1 ? PAUSE_FORTE : (',;:\uff0c\u3001'.indexOf(c) !== -1 ? PAUSE_FAIBLE : 0);
          planifier(taper, VITESSE_TEXTE + pause);
        }
        bulle.addEventListener('click', terminer);
        if (f.ferme) bougerBouche();
        taper();
      });
    }

    // Réplique du Lecteur (bulle propre, en bas à gauche)
    function direLecteur(texte) {
      return new Promise(function (resolve) {
        if (!lb) { resolve(); return; }
        effacerChatouille();
        lb.querySelector('.mem-lb-texte').textContent = texte;
        lb.classList.remove('mem-lb-cachee');
        const btn = lb.querySelector('.mem-lb-fleche');
        planifier(function () { btn.focus({ preventScroll: true }); }, 500);
        btn.addEventListener('click', function () {
          lb.classList.add('mem-lb-cachee');
          planifier(resolve, 300);
        }, { once: true });
      });
    }

    // ---------- 🆕 Rencontre : le Lecteur se présente à Bek ----------
    // Le Lecteur vient se poser au bout du doigt de Bek ; elle le voit et le montre
    // (« C'est quoi, ça ? ») ; l'élève se dit « Une IA, je suppose ? » ; le Lecteur se
    // présente et demande de l'aide à « l'humain » (un seul bouton, comique) ; Bek présente
    // l'élève (prénom, garçon/fille/homme/femme) ; le Lecteur demande de confirmer.
    function placerLecteurPresDeBek() {
      if (!lecteurEl) return;
      const s = scene.getBoundingClientRect();
      const r = bek.getBoundingClientRect();
      const taille = lecteurEl.offsetWidth || 70;
      const bx = (r.left - s.left) + DOIGT.x * r.width;
      const by = (r.top - s.top) + DOIGT.y * r.height;
      lecteurEl.classList.add('mem-lecteur-voyage');
      lecteurEl.style.left = Math.max(6, Math.round(bx - taille - 10)) + 'px';
      lecteurEl.style.bottom = Math.round(s.height - (by + taille / 2)) + 'px';
    }
    // 🆕 Le Lecteur monte à hauteur des yeux de Bek, juste à gauche de sa tête (même trajet
    // animé que placerLecteurPresDeBek : .mem-lecteur-voyage). Après l'appel, attendre la fin
    // du trajet (≈ 1,2 s) avant de caler la bulle (placerBulleLecteur lit sa position).
    let lecteurAuxYeux = false;
    function placerLecteurAuxYeux() {
      if (!lecteurEl) return;
      const s = scene.getBoundingClientRect();
      const r = bek.getBoundingClientRect();
      const taille = lecteurEl.offsetWidth || 70;
      const bx = (r.left - s.left) + YEUX.x * r.width;
      const by = (r.top - s.top) + YEUX.y * r.height;
      lecteurAuxYeux = true;
      lecteurEl.classList.add('mem-lecteur-voyage');
      lecteurEl.style.left = Math.max(6, Math.round(bx - taille - 14)) + 'px';
      lecteurEl.style.bottom = Math.round(s.height - (by + taille / 2)) + 'px';
    }
    // La bulle du Lecteur se place SOUS lui (le visage de Bek reste dégagé), queue vers le haut.
    function placerBulleLecteur() {
      const s = scene.getBoundingClientRect();
      const l = lecteurEl.getBoundingClientRect();
      const w = lb.offsetWidth || 300;
      const centre = (l.left - s.left) + l.width / 2;
      const gauche = Math.min(Math.max(8, centre - 40), Math.max(8, s.width - w - 8));
      lb.classList.add('mem-lb-sous');
      lb.style.left = Math.round(gauche) + 'px';
      let haut = (l.bottom - s.top) + 18;
      if (lecteurAuxYeux) {                    // Lecteur au niveau des yeux : la bulle passe sous le menton
        const r = bek.getBoundingClientRect();
        haut = Math.min(Math.max(haut, (r.top - s.top) + YEUX.menton * r.height), haut + 24);
      }
      lb.style.top = Math.round(haut) + 'px';
      lb.style.bottom = 'auto';
      lb.style.setProperty('--queue', Math.round(Math.min(Math.max(16, centre - gauche - 9), w - 40)) + 'px');
    }
    function lecteurDit(texte) {
      placerBulleLecteur();
      lb.classList.remove('mem-lb-question');
      return direLecteur(texte);
    }
    // Réponse de l'élève : un bouton unique, en bas de l'écran
    function creerReponse(libelle) {
      const boite = document.createElement('div');
      boite.className = 'rbek-choix mem-reponse rbek-choix-cache';
      const bouton = document.createElement('button');
      bouton.type = 'button';
      bouton.className = 'rbek-btn-reponse';
      bouton.textContent = libelle;
      if (LANGUES_DROITE_A_GAUCHE.indexOf(langue) !== -1) boite.setAttribute('dir', 'rtl');
      boite.appendChild(bouton);
      scene.appendChild(boite);
      planifier(function () { boite.classList.remove('rbek-choix-cache'); }, 700);
      return {
        bouton: bouton,
        cacher: function () { boite.classList.add('rbek-choix-cache'); planifier(function () { boite.remove(); }, 400); }
      };
    }
    function lecteurQuestion(texte, libelle) {
      return new Promise(function (resolve) {
        effacerChatouille();
        placerBulleLecteur();
        lb.classList.add('mem-lb-question');           // pas de flèche : c'est le bouton qui répond
        lb.querySelector('.mem-lb-texte').textContent = texte;
        lb.classList.remove('mem-lb-cachee');
        const rep = creerReponse(libelle);
        planifier(function () { rep.bouton.focus({ preventScroll: true }); }, 800);
        rep.bouton.addEventListener('click', function () {
          rep.cacher();
          lb.classList.add('mem-lb-cachee');
          planifier(function () { lb.classList.remove('mem-lb-question'); resolve(); }, 350);
        }, { once: true });
      });
    }
    // Pensée de l'élève : une pastille pâle en bas, qui s'efface seule (ou au toucher)
    function pensee(texte) {
      return new Promise(function (resolve) {
        const p = document.createElement('p');
        p.className = 'mem-pensee';
        p.textContent = texte;
        if (LANGUES_DROITE_A_GAUCHE.indexOf(langue) !== -1) p.setAttribute('dir', 'rtl');
        scene.appendChild(p);
        planifier(function () { p.classList.add('mem-pensee-visible'); }, 40);
        let fini = false;
        function fin() {
          if (fini) return;
          fini = true;
          p.classList.remove('mem-pensee-visible');
          planifier(function () { p.remove(); resolve(); }, 450);
        }
        p.addEventListener('click', fin);
        planifier(fin, Math.min(RENCONTRE.penseeMax, Math.max(RENCONTRE.penseeMin, Array.from(texte).length * RENCONTRE.penseeParSigne)));
      });
    }
    // 🆕 (13-12-2026) La rencontre se joue en deux temps, autour de la fenêtre d'identité :
    //   A. Bek voit le Lecteur, le Lecteur propose de l'aide « d'un humain », Bek présente
    //      l'élève, le Lecteur demande de confirmer (→ fenêtre d'identité) ;
    //   B. « Veux-tu m'aider à réparer Bek ? » (Bek supplie) → « On dirait que je n'ai pas trop
    //      le choix » ; Bek fait « oui » de la tête ; le Lecteur demande l'autorisation de l'élève.
    async function rencontreA() {
      // 1. le Lecteur s'approche de Bek, jusqu'au bout de son doigt
      placerLecteurPresDeBek();
      await attendre(reduit ? 300 : RENCONTRE.approche);
      if (arrete) return;
      // 2. Bek le voit et le montre du doigt
      bek.classList.remove('rbek-sursaut');
      void bek.offsetWidth;
      bek.classList.add('rbek-sursaut');
      await dire(T('rencBekQuoi'), 'pointe');
      bulle.classList.add('rbek-bulle-cachee');
      await attendre(350);
      // 3. l'élève se le dit à voix basse ; Bek, muette, garde le doigt pointé
      await pensee(T('rencPensee'));
      await attendre(600);
      if (arrete) return;
      // 4. Bek baisse le bras mais continue de regarder le Lecteur (pose « observe », fondu doux) ;
      //    le Lecteur monte à hauteur de ses yeux, puis se présente. Bek (muette) réagit à
      //    chaque réplique : elle l'observe, a un déclic (« d'autres fichiers brisés »), puis
      //    devient perplexe (« un humain ? »).
      lecteurReagit('mem-lecteur-saut', 650);
      exprimer('observe', 350);
      await attendre(reduit ? 150 : 450);
      placerLecteurAuxYeux();
      await attendre(reduit ? 300 : 1300);       // le temps du trajet : la bulle se cale sur sa position finale
      await lecteurDit(T('rencLect1'));          // « Salut Bek, d'où je viens, on m'appelle le Lecteur. »
      if (arrete) return;
      exprimer('declic', 300);
      await lecteurDit(T('rencLect2'));          // « On vient de réparer un de tes fichiers… »  → déclic
      if (arrete) return;
      exprimer('perplexe', 300);
      await lecteurDit(T('rencLect3'));          // « …avec l'assistance d'un humain… »  → perplexe
      if (arrete) return;
      // 5. Bek présente l'élève, le Lecteur demande confirmation
      const mot = IDENTITE.adulte ? (IDENTITE.genre === 'f' ? 'Femme' : 'Homme') : (IDENTITE.genre === 'f' ? 'Fille' : 'Garcon');
      await dire(T('rencBekHumain'), 'heureuse');
      await dire(T('rencRecap' + mot).replace('{nom}', function () { return IDENTITE.prenom; }), 'heureuse');
      bulle.classList.add('rbek-bulle-cachee');
      await attendre(350);
      lecteurReagit('mem-lecteur-saut', 650);
      await lecteurDit(T('rencLect5'));          // « Humain, tu confirmes ? »  → fenêtre d'identité
    }
    // Hochement : tête baissée (« hochement-bas ») / relevée (« observe »), deux fois
    async function hocher() {
      for (let i = 0; i < 2; i++) {
        exprimer('hochement');
        await attendre(reduit ? 0 : 260);
        exprimer('observe');
        await attendre(reduit ? 0 : 260);
      }
    }
    async function rencontreB() {
      lecteurReagit('mem-lecteur-saut', 650);
      exprimer('supplie', 300);                  // Bek joint les mains pour implorer
      await lecteurQuestion(T('rencLect4'), T('rencReponse'));   // « Donc, veux-tu m'aider à réparer Bek ? »
      if (arrete) return;
      exprimer('observe', 300);
      await lecteurDit(T('rencLect6'));          // « Fais-tu confiance à cet humain avec tes fichiers ? »
      if (arrete) return;
      await hocher();
      await dire(T('rencBekOui'), 'confiante');
      bulle.classList.add('rbek-bulle-cachee');
      await attendre(350);
      if (arrete) return;
      lecteurReagit('mem-lecteur-saut', 650);
      await lecteurDit(T('rencLect7'));          // « …j'ai besoin de ton autorisation… »
    }

    // ---------- 🆕 Fenêtre « vérification des informations » (voix du système) ----------
    // Pré-remplie avec ce que l'élève a donné au réveil ; il peut corriger son prénom et
    // choisir un autre profil (garçon/fille 0–17, homme/femme 18+). Style plat des fenêtres
    // du Lecteur (sequence-lecteur.css). Résout avec { prenom, genre, adulte }.
    function fenetreIdentite() {
      return new Promise(function (resolve) {
        let profil = PROFILS.filter(function (p) { return p.genre === IDENTITE.genre && p.adulte === IDENTITE.adulte; })[0] || PROFILS[0];
        let touche = false;
        const rtl = LANGUES_DROITE_A_GAUCHE.indexOf(langue) !== -1;
        const voile = document.createElement('div');
        voile.className = 'lect-voile mem-fen-voile';
        voile.innerHTML =
          '<div class="lect-carte mem-fen" role="dialog" aria-modal="true" aria-labelledby="memFenTitre"' + (rtl ? ' dir="rtl"' : '') + '>' +
            '<div class="lect-entete">' +
              '<span class="mem-fen-icone" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg></span>' +
              '<h2 class="lect-titre" id="memFenTitre">' + echapper(T('fenTitre')) + '</h2>' +
            '</div>' +
            '<label class="mem-fen-etiquette" for="memFenPrenom">' + echapper(T('fenPrenom')) + '</label>' +
            '<input class="mem-fen-champ" id="memFenPrenom" type="text" maxlength="20" autocomplete="off" autocapitalize="words" spellcheck="false" dir="auto">' +
            '<p class="mem-fen-erreur" role="alert"></p>' +
            '<div class="mem-fen-profils" role="radiogroup" aria-labelledby="memFenTitre">' +
              PROFILS.map(function (p) {
                return '<button type="button" class="mem-fen-profil" role="radio" data-id="' + p.id + '">' +
                  '<span class="mem-fen-mot">' + echapper(T('fen' + p.id)) + '</span>' +
                  '<span class="mem-fen-age" dir="ltr">' + p.age + '</span></button>';
              }).join('') +
            '</div>' +
            '<div class="lect-boutons"><button type="button" class="lect-btn mem-fen-ok">' + echapper(T('fenConfirmer')) + '</button></div>' +
          '</div>';
        scene.appendChild(voile);
        const carte = voile.querySelector('.mem-fen');
        const champ = voile.querySelector('.mem-fen-champ');
        const erreur = voile.querySelector('.mem-fen-erreur');
        const ok = voile.querySelector('.mem-fen-ok');
        const boutons = Array.prototype.slice.call(voile.querySelectorAll('.mem-fen-profil'));
        champ.value = IDENTITE.prenom;

        function valide() { return REGEX_PRENOM.test(champ.value.trim()); }
        function maj() {
          const v = valide();
          ok.disabled = !v;
          champ.classList.toggle('mem-fen-champ-faux', !v && touche);
          erreur.textContent = (!v && touche) ? T('fenErreur') : '';
          boutons.forEach(function (b) {
            const sel = b.dataset.id === profil.id;
            b.classList.toggle('mem-fen-profil-choisi', sel);
            b.setAttribute('aria-checked', sel ? 'true' : 'false');
          });
        }
        function fermer(identite) {
          carte.classList.remove('lect-carte-visible');
          voile.classList.remove('lect-voile-visible');
          planifier(function () { voile.remove(); resolve(identite); }, 320);
        }
        function confirmer() {
          touche = true;
          maj();
          if (!valide()) { champ.focus(); return; }
          ok.disabled = true;
          fermer({ prenom: champ.value.trim(), genre: profil.genre, adulte: profil.adulte });
        }
        champ.addEventListener('input', function () { touche = true; maj(); });
        champ.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); confirmer(); } });
        boutons.forEach(function (b) {
          b.addEventListener('click', function () {
            profil = PROFILS.filter(function (p) { return p.id === b.dataset.id; })[0];
            maj();
          });
        });
        ok.addEventListener('click', confirmer);
        maj();
        planifier(function () {
          voile.classList.add('lect-voile-visible');
          carte.classList.add('lect-carte-visible');
        }, 40);
        planifier(function () { ok.focus({ preventScroll: true }); }, 450);
      });
    }

    // ---------- 🆕 Fenêtre « compte » (voix du système) ----------
    // Après la confirmation d'identité : « Si tu ne veux pas perdre tes progrès… » (dit par le
    // Lecteur), puis une fenêtre à deux boutons. Elle ne crée AUCUN compte elle-même : elle
    // résout 'creer' ou 'plus-tard', et finMemoire passe la main à la page hôte (onCompte).
    function fenetreCompte() {
      return new Promise(function (resolve) {
        const rtl = LANGUES_DROITE_A_GAUCHE.indexOf(langue) !== -1;
        const voile = document.createElement('div');
        voile.className = 'lect-voile mem-fen-voile';
        voile.innerHTML =
          '<div class="lect-carte mem-fen mem-cpt" role="dialog" aria-modal="true" aria-labelledby="memCptTitre"' + (rtl ? ' dir="rtl"' : '') + '>' +
            '<div class="lect-entete">' +
              '<span class="mem-fen-icone" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4"/><path d="M8 20v-6h8v6"/></svg></span>' +
              '<h2 class="lect-titre" id="memCptTitre">' + echapper(T('compteTitre')) + '</h2>' +
            '</div>' +
            '<p class="lect-texte">' + echapper(T('compteTexte')) + '</p>' +
            '<div class="lect-boutons mem-cpt-boutons">' +
              '<button type="button" class="lect-btn lect-btn-clair mem-cpt-plus-tard">' + echapper(T('comptePlusTard')) + '</button>' +
              '<button type="button" class="lect-btn mem-cpt-creer">' + echapper(T('compteCreer')) + '</button>' +
            '</div>' +
          '</div>';
        scene.appendChild(voile);
        const carte = voile.querySelector('.mem-cpt');
        const creer = voile.querySelector('.mem-cpt-creer');
        const plusTard = voile.querySelector('.mem-cpt-plus-tard');
        let fait = false;
        function choisir(choix) {
          if (fait) return;
          fait = true;
          creer.disabled = true;
          plusTard.disabled = true;
          carte.classList.remove('lect-carte-visible');
          voile.classList.remove('lect-voile-visible');
          planifier(function () { voile.remove(); resolve(choix); }, 320);
        }
        creer.addEventListener('click', function () { choisir('creer'); });
        plusTard.addEventListener('click', function () { choisir('plus-tard'); });
        planifier(function () {
          voile.classList.add('lect-voile-visible');
          carte.classList.add('lect-carte-visible');
        }, 40);
        planifier(function () { creer.focus({ preventScroll: true }); }, 450);
      });
    }

    // Dernière réplique du Lecteur, puis la rencontre (si l'identité est connue)
    async function finMemoire() {
      if (lecteurEl) await direLecteur(T('lecteurFin'));
      if (arrete) return;
      if (IDENTITE && options.rencontre !== false && lecteurEl && lb) {
        await rencontreA();
        if (arrete) return;
        IDENTITE = await fenetreIdentite();       // l'élève confirme ou corrige ; IDENTITE est mise à jour
        if (arrete) return;
        // 🆕 Étape C : la fenêtre du compte n'apparaît que si la page hôte fournit onCompte
        const avecCompte = typeof callbacks.onCompte === 'function' && options.compte !== false;
        const aConfirmee = typeof callbacks.onIdentiteConfirmee === 'function';
        if (aConfirmee) {                         // l'identité est enregistrée dès qu'elle est confirmée
          try { callbacks.onIdentiteConfirmee(Object.assign({}, IDENTITE)); } catch (e) { console.warn('onIdentiteConfirmee a échoué.', e); }
        }
        await rencontreB();                       // « veux-tu m'aider ? », le hochement, la demande d'autorisation
        if (arrete) return;
        if (aConfirmee && !avecCompte && options.compte !== false) return;    // sans onCompte : onIdentiteConfirmee prend la suite, comme avant ; compte: false → onTermine
        if (avecCompte) {
          await attendre(500);
          if (arrete) return;
          await lecteurDit(T('compteLect'));
          if (arrete) return;
          const choix = await fenetreCompte();
          if (arrete) return;
          if (choix === 'creer') {
            try { callbacks.onCompte(Object.assign({}, IDENTITE)); } catch (e) { console.warn('onCompte a échoué.', e); }
            return;                               // la page hôte lance la création du compte
          }
          // « Plus tard » : on retombe sur onTermine ci-dessous
        }
      }
      if (typeof callbacks.onTermine === 'function') {
        try { callbacks.onTermine(); } catch (e) { console.warn('onTermine a échoué.', e); }
      }
    }

    // ---------- L'éclat du déclic ----------
    // Lumière derrière la tête (halo + rayons + anneau), voile lumineux sur la scène,
    // étincelles qui jaillissent, carillon. Rejouable : on relance les animations.
    function eclat() {
      [eclatEl, flashEl].forEach(function (e) { if (!e) return; e.classList.remove('mem-eclat-actif'); void e.offsetWidth; e.classList.add('mem-eclat-actif'); });
      sonDeclic();
      if (teteEl) etincelles(teteEl, 30, true);
      planifier(function () { if (eclatEl) eclatEl.classList.remove('mem-eclat-actif'); if (flashEl) flashEl.classList.remove('mem-eclat-actif'); }, 2200);
    }

    // ---------- L'aide du Lecteur ----------
    function getAide(id) {
      return (AIDE[langue] && AIDE[langue][id]) || (AIDE.en && AIDE.en[id]) || (AIDE.fr && AIDE.fr[id]) || null;
    }
    // Les mots proposés dans la feuille : d'abord ceux déjà posés dans la bulle
    // (dans l'ordre), puis ceux qui restent sur le plateau (dans l'ordre où
    // ils sont affichés). L'ordre de la phrase n'est donc jamais « dévoilé ».
    function idsAide() {
      const ids = [];
      Array.prototype.forEach.call(phrase.querySelectorAll('.mem-case-pleine'), function (c) { ids.push(c.dataset.id); });
      Array.prototype.forEach.call(plateau.querySelectorAll('.mem-tuile:not(.mem-tuile-partie):not(.mem-tuile-efface)'), function (t) {
        if (ids.indexOf(t.dataset.id) === -1) ids.push(t.dataset.id);
      });
      return ids.length ? ids : PHRASE.slice();
    }
    function rendreAide(idVoulu) {
      const ids = idsAide();
      const actif = ids.indexOf(idVoulu) !== -1 ? idVoulu : ids[0];
      aideMotsEl.innerHTML = ids.map(function (id) {
        const sel = id === actif;
        return '<button type="button" role="tab" class="mem-aide-puce' + (sel ? ' mem-aide-puce-active' : '') +
          '" data-id="' + id + '" aria-selected="' + sel + '" dir="ltr">' + echapper(MOTS[id]) + '</button>';
      }).join('');
      const a = getAide(actif);
      let html = '<h3 class="mem-aide-mot" dir="ltr">' + echapper(MOTS[actif]) + '</h3>';
      // 🆕 (14-12-2026) Aide MINIMALE, comme une simple traduction : le Lecteur ne sait pas encore qu'il doit
      // enseigner (c'est un essai). Seulement le mot et son équivalent dans la langue de l'élève : ni nature
      // grammaticale, ni formes, ni explications. Sans équivalent, on garde la première remarque de la langue.
      if (a) {
        if (a.equiv) {
          html += '<p class="mem-aide-equiv"><strong dir="ltr">' + echapper(a.equiv) + '</strong></p>';
        } else if (a.texte && a.texte.length) {
          html += '<p class="mem-aide-para">' + echapper(a.texte[0]) + '</p>';
        }
      }
      aideCarte.innerHTML = html;
      aideCarte.scrollTop = 0;
      aideCarte.classList.remove('mem-aide-carte-change');
      void aideCarte.offsetWidth;
      aideCarte.classList.add('mem-aide-carte-change');
    }
    function surToucheAide(e) { if (e.key === 'Escape') fermerAide(); }
    function ouvrirAide(idVoulu) {
      if (!aide || aideOuverte || aideBloquee || arrete || chargement) return;
      if (!aideDebloquee) {                       // le Lecteur n'a encore rien traduit : il faut le lui demander
        motDemande = idVoulu || null;
        montrerInvite(true);
        return;
      }
      aideOuverte = true;
      aideUtilisee = true;
      masquerInvite();
      cacherSens();
      rendreAide(idVoulu || (selection && selection.dataset.id) || null);
      dernierFocus = document.activeElement;
      aide.classList.remove('mem-aide-cachee');
      planifier(function () { if (aideOuverte) aideFermerBtn.focus({ preventScroll: true }); }, 380);
      document.addEventListener('keydown', surToucheAide);
    }
    function fermerAide() {
      if (!aideOuverte) return;
      aideOuverte = false;
      aide.classList.add('mem-aide-cachee');
      document.removeEventListener('keydown', surToucheAide);
      const retour = (dernierFocus && document.body.contains(dernierFocus)) ? dernierFocus : lecteurEl;
      if (retour && retour.focus) retour.focus({ preventScroll: true });
    }
    if (aide) {
      lecteurEl.addEventListener('click', function () {
        // sans aide possible (fin de la mémoire, Lecteur inactif) : il se fait chatouiller
        if (aideBloquee || lecteurEl.classList.contains('mem-lecteur-inactif')) { chatouiller(); return; }
        ouvrirAide();
      });
      aideFermerBtn.addEventListener('click', fermerAide);
      aide.querySelector('.mem-aide-voile').addEventListener('click', fermerAide);
      aideMotsEl.addEventListener('click', function (e) {
        const b = e.target.closest ? e.target.closest('.mem-aide-puce') : null;
        if (b) rendreAide(b.dataset.id);
      });
      // un mot déjà posé dans la bulle s'explique aussi d'un toucher
      phrase.addEventListener('click', function (e) {
        const c = e.target.closest ? e.target.closest('.mem-case-pleine') : null;
        if (c) ouvrirAide(c.dataset.id);
      });
    }

    // 🆕 (14-12-2026) Le Lecteur chatouillé : quand on le touche alors qu'il n'a rien à offrir (hors de ses
    // répliques, une fois l'aide fermée à clé), il proteste de plus en plus fort, puis fait la moue.
    // Pas de réplique à chaque toucher : la suivante attend que la bulle précédente ait disparu.
    let chatNiveau = 0;
    let chatDernier = 0;
    let chatBulle = false;
    let chatMinuteur = null;
    let chatCalme = null;
    function sceneCalme() {
      return !!lb && lb.classList.contains('mem-lb-cachee') && bulle.classList.contains('rbek-bulle-cachee') &&
        !scene.querySelector('.mem-reponse') && !aideOuverte && !chargement;
    }
    function effacerChatouille() {
      if (!lb || lb.dataset.chat !== '1') return;
      lb.dataset.chat = '';
      chatBulle = false;
      clearTimeout(chatMinuteur);
      lb.classList.remove('mem-lb-question');
      lb.classList.add('mem-lb-cachee');
    }
    function calmerLecteur() {
      chatNiveau = 0;
      if (lecteurEl) lecteurEl.classList.remove('mem-lecteur-moue');
    }
    function chatouiller() {
      if (!lecteurEl || arrete) return;
      const maintenant = Date.now();
      if (maintenant - chatDernier > 8000) calmerLecteur();
      chatDernier = maintenant;
      clearTimeout(chatCalme);
      chatCalme = planifier(calmerLecteur, 8000);       // il se calme si on le laisse tranquille
      lecteurReagit(chatNiveau >= 3 ? 'mem-lecteur-oups' : 'mem-lecteur-saut', 650);
      if (chatBulle || chatNiveau >= 4 || !sceneCalme()) return;
      const texte = T('chat' + (chatNiveau + 1));
      if (!texte) return;
      chatNiveau++;
      if (chatNiveau === 4) lecteurEl.classList.add('mem-lecteur-moue');
      placerBulleLecteur();
      lb.classList.add('mem-lb-question');               // pas de flèche : la bulle s'efface seule
      lb.querySelector('.mem-lb-texte').textContent = texte;
      lb.dataset.chat = '1';
      chatBulle = true;
      lb.classList.remove('mem-lb-cachee');
      chatMinuteur = planifier(function () {
        if (lb.dataset.chat !== '1') return;
        effacerChatouille();
        planifier(function () { if (lb.dataset.chat !== '1') lb.classList.remove('mem-lb-question'); }, 350);
      }, Math.min(4800, 1800 + texte.length * 55));
    }

    // 🆕 (14-12-2026) Commande de l'élève : un bouton près du Lecteur, formulé comme une vraie demande.
    // Il apparaît après un court délai (ou quand on touche le Lecteur / un mot), puis le Lecteur « cherche »
    // (bulle + barre de chargement qui bloque à 99 %) et découvre qu'il sait traduire. Une seule fois.
    function montrerInvite(force) {
      if (!invite || aideDebloquee || aideOuverte || aideBloquee || chargement) return;
      invite.querySelector('.mem-invite-texte').textContent = T('aideCmd');
      invite.classList.remove('mem-invite-cachee');
      lecteurEl.classList.add('mem-lecteur-appel');
      lecteurReagit('mem-lecteur-saut', 650);
      clearTimeout(minuteurInvite);
      minuteurInvite = planifier(masquerInvite, force === true ? 9000 : 7000);
    }
    function masquerInvite() {
      if (!invite || chargement) return;
      invite.classList.add('mem-invite-cachee');
      if (lecteurEl) lecteurEl.classList.remove('mem-lecteur-appel');
    }
    function pauseCharge(ms) {
      return new Promise(function (resolve) {
        if (chargeRapide) { planifier(resolve, 80); return; }
        chargeSaut = resolve;
        planifier(resolve, ms);
      });
    }
    function accelererCharge() {
      if (!chargement) return;
      chargeRapide = true;
      if (chargeSaut) { const r = chargeSaut; chargeSaut = null; r(); }
    }
    async function lancerCommande() {
      if (!aide || chargement || aideDebloquee || aideOuverte || aideBloquee || arrete) return;
      chargement = true;
      chargeRapide = false;
      clearTimeout(minuteurInvite);
      const motVoulu = motDemande;
      motDemande = null;
      lecteurEl.classList.remove('mem-lecteur-appel');
      cmd.classList.add('mem-cmd-envoye');                      // la demande est « envoyée »
      await pauseCharge(450);
      if (arrete || aideBloquee) { chargement = false; return; }

      invite.classList.add('mem-invite-charge');                // la bulle du Lecteur prend la place du bouton
      chargeTexte.textContent = T('aideCharge1');
      barre.style.transition = 'none';
      barre.style.width = '0%';
      void barre.offsetWidth;
      barre.style.transition = 'width 1.5s ease-out';
      barre.style.width = '99%';
      lecteurReagit('mem-lecteur-saut', 650);
      await pauseCharge(1700);                                  // il cherche…
      await pauseCharge(1000);                                  // …et la barre bloque à 99 %
      if (arrete || aideBloquee) { chargement = false; return; }

      chargeTexte.textContent = T('aideCharge2');               // « Oh. Ça marche. »
      barre.style.transition = 'width 0.25s ease-out';
      barre.style.width = '100%';
      lecteurReagit('mem-lecteur-saut', 650);
      await pauseCharge(900);
      if (arrete || aideBloquee) { chargement = false; return; }

      aideDebloquee = true;
      aideTraduitDebloque = true;
      chargement = false;
      invite.classList.add('mem-invite-cachee');
      planifier(function () {
        invite.classList.remove('mem-invite-charge');
        cmd.classList.remove('mem-cmd-envoye');
      }, 400);
      ouvrirAide(motVoulu);
    }
    if (invite) {
      cmd.addEventListener('click', lancerCommande);
      invite.addEventListener('pointerdown', accelererCharge);  // un toucher pendant la recherche l'accélère
    }

    // ---------- Souvenir reconstitué : on sort de la mémoire ----------
    async function restauration() {
      enregistrerMots();                        // « je », « parle », « français » : les premiers mots de la banque
      aideBloquee = true;                       // plus d'aide pendant la sortie du souvenir
      if (aideOuverte) fermerAide();
      masquerInvite();
      if (lecteurEl) lecteurEl.classList.add('mem-lecteur-inactif');
      scene.classList.add('mem-restauree');
      etincelles(bulle, 22, true);
      sonRestauration();
      await attendre(1400);

      plateau.classList.add('mem-plateau-sorti');
      bulle.classList.add('rbek-bulle-cachee');
      cacherSens();
      await attendre(500);

      // le fond chaud se retire : on revient à Bek, concentrée
      scene.classList.remove('mem-souvenir');
      zoomer(1, 1300);                         // Bek reprend sa place
      exprimer('effort', 600);
      await attendre(1300);

      direMot('je-parle-francais-joyeuse', 'Je parle fran\u00e7ais');
      await dire('Je parle fran\u00e7ais\u00a0!', 'heureuse');
      await dire(T('bekFin'), 'triste');
      bulle.classList.add('rbek-bulle-cachee');
      await attendre(400);

      await finMemoire();
    }

    // ================= Démarrage =================
    function creerPoses(etat) {
      POSES.forEach(function (nom) {
        if (etat[nom] === false) return;
        const img = document.createElement('img');
        img.className = 'rbek-pose';
        img.alt = '';
        img.draggable = false;
        img.src = urlImage(nom);
        bek.appendChild(img);
        poses[nom] = img;
      });
    }
    // Une pause que le toucher de l'élève peut écourter (ouverture passable)
    function pause(ms) {
      return new Promise(function (resolve) {
        if (sauter) { resolve(); return; }
        const rec = { resolve: resolve };
        rec.id = planifier(function () { reveils = reveils.filter(function (r) { return r !== rec; }); resolve(); }, ms);
        reveils.push(rec);
      });
    }
    function sauterOuverture() {
      if (sauter) return;
      sauter = true;
      reveils.forEach(function (r) { clearTimeout(r.id); r.resolve(); });
      reveils = [];
    }

    async function lancer(etat) {
      if (arrete) return;
      creerPoses(etat || {});
      zoomer(1, 0);
      exprimer('effort');                         // point de départ : concentrée
      scene.classList.add('mem-prete');
      if (options.sauterA === 'rencontre') {      // 🧪 aperçu : on saute le jeu, on démarre à la fin de la mémoire
        aideBloquee = true;
        scene.classList.remove('mem-souvenir');
        scene.classList.add('mem-restauree');
        if (lecteurEl) { lecteurEl.classList.remove('mem-lecteur-cache'); lecteurEl.classList.add('mem-lecteur-inactif'); }
        exprimer('triste');
        enregistrerMots();                        // l'aperçu donne aussi les trois mots (pour voir la page Mémoires)
        await attendre(800);
        await finMemoire();
        return;
      }
      scene.addEventListener('pointerdown', sauterOuverture);

      // --- Ouverture : elle cherche, retient son souffle, DÉCLIC, savoure, devient solennelle ---
      const O = OUVERTURE;
      await pause(O.depart);
      if (!sauter) {                                // 1-2. tête penchée : elle cherche
        if (disponible('bek-penchee')) exprimer('penchee', O.fonduPenchee);
        else bek.classList.add('mem-penche-css');   // sans l'image : inclinaison simulée
        bek.classList.add('mem-cherche');           // balancement lent, hésitant
        await pause(O.cherche);
      }
      if (!sauter) {                                // 3. elle retient son souffle (… et le déclic approche)
        bek.classList.add('mem-retient');
        if (disponible('bek-declic')) {             // pose facultative : les yeux s'écarquillent
          exprimer('declic', 220);
          await pause(O.silence + O.declic);
        } else {
          await pause(O.silence);
        }
      }
      if (!sauter) {                                // 4. ÉCLAT : elle se redresse, confiante
        bek.classList.remove('mem-cherche', 'mem-penche-css', 'mem-retient');
        eclat();
        exprimer('confiante', O.fonduEclat);
        bek.classList.remove('rbek-sursaut');
        void bek.offsetWidth;
        bek.classList.add('rbek-sursaut');
        await pause(O.confiante);                   // 5. elle savoure
      }
      bek.classList.remove('mem-cherche', 'mem-penche-css', 'mem-retient');
      exprimer('solennelle', sauter ? 0 : O.fonduSolennelle);   // main sur le cœur, l'air solennel
      if (!sauter) await pause(O.solennelle);
      scene.removeEventListener('pointerdown', sauterOuverture);

      bulle.classList.remove('rbek-bulle-cachee');
      construirePhrase(TOURS[0]);
      if (lecteurEl) planifier(function () { lecteurEl.classList.remove('mem-lecteur-cache'); }, 300);
      await attendre(700);
      construirePlateau(TOURS[0]);
      await attendre(500);
      verrou = false;
      planifier(montrerInvite, 1600);
      planifier(montrerAstuce, 9500);                 // après l'invitation du Lecteur
    }

    if (options.precharger === false) lancer({});
    else precharger(POSES, urlImage).then(lancer);

    return {
      arreter: function () {
        arrete = true;
        minuteurs.forEach(clearTimeout);
        document.removeEventListener('keydown', surToucheAide);
        document.removeEventListener('keydown', surFrappe);
        couperVoix();
      }
    };
  }

  window.KebBekMemoire = { demarrerMemoire: demarrerMemoire, SOURCES_PAR_DEFAUT: SOURCES_PAR_DEFAUT };
})();
