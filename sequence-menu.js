/* ==================================================================
   sequence-menu.js — le menu « simple » : le Lecteur mène la première visite.

   🆕 (02-11-2026) Ordre de la PREMIÈRE visite : 1. le Lecteur demande la permission
   d'ouvrir les fichiers .mem (lire et organiser les mémoires) ; 2. écran d'ASSEMBLAGE
   (assembler()) : il « réfléchit » et « organise », étape par étape, comme une IA ;
   3. le menu apparaît (une ligne + aperçu du chemin), le Lecteur explique le chemin ;
   4. SECONDE demande, « quelques choses de plus » (gérer et créer tes contacts = il
   cherche un professeur ; te corriger poliment ; travailler en arrière-plan), puis
   la fenêtre de confirmation. Le gag du refus vaut pour les deux demandes.

   🆕 (14-12-2026) Après la seconde autorisation : assembler2() (« préparation du cours » : leçons, évaluations, corrections… puis un ⚠ « contenu complet des mémoires : trop volumineux »),
   puis le Lecteur annonce que m1 est un ESSAI improvisé, pas une vraie mémoire (essai1/essai2). Les étapes d'assemblage qui échouent (assembler : alerte) finissent en triangle ⚠, jamais en coche.
   Offre de compte : « Plus tard » fait apparaître la ligne « Connexion / Créer un compte » dans le menu à une ligne (mémorisée : kebbek_menu_ligne_compte).

   🆕 (08-11-2026) Étape perdue ? Si kebbek_menu_etape manque (autre navigateur, données effacées), on cherche d'abord des traces de la
   première mémoire (local, puis compte : chapitres 'menu_autorise' / 'm1') avant de rejouer le tutoriel : voir verifierVisiteFaite().

   🆕 (02-11-2026) Le menu complet n'arrive plus qu'APRÈS la première mémoire.
   Trois états, mémorisés dans kebbek_menu_etape :
     ''          première visite : tutoriel ci-dessous (étapes 1 à 4), qui se
                 termine sur un menu à UNE ligne (Mémoires, qui pulse) → 'autorise' ;
     'autorise'  menu à une ligne. Dès que la première mémoire (ID_PREMIERE_MEMOIRE,
                 lue via KebBekProgression.lireProgression()) est terminée, le Lecteur
                 ANNONCE ce qu'il a ajouté « pendant que nous faisions la première
                 leçon » (dont un professeur : la ligne Cours privés), les autres
                 lignes apparaissent, puis → 'complet' ;
     'complet'   menu complet directement.
   Pour tester sans refaire la mémoire : ?menu=annonce (rejoue l'annonce),
   ?menu=reduit (menu à une ligne), ?menu=complet — rien n'est enregistré.
   Sans window.KebBekProgression, on ne peut pas savoir : menu complet.

   🆕 (01-11-2026, refonte) Plus de visite guidée par Bek. Dans un seul
   conteneur (scène .rbek-scene), le déroulé de la PREMIÈRE visite est :

     1. Le menu ne compte qu'UNE ligne : « Mémoires ».
     2. Sous cette ligne, un aperçu du chemin des mémoires : une case
        ouverte, quelques cases verrouillées (APERCU_CASES).
     3. (ordre réel : voir plus haut) Le Lecteur demande des « autorisations »
        (fenêtre système). Gag : refuser ne mène nulle part — la seconde
        fenêtre n'offre que « Autoriser » et « Autoriser aussi ». Elle
        promet que l'autorisation pourra être retirée dans les paramètres.
     4. L'aperçu se replie ; Mémoires reste SEULE (elle pulse : « vas-y »).
        Les autres lignes viendront après la première mémoire (annonce()),
        dans l'ordre de ENTREES : Cours privés, Connexion / Créer un compte
        (ou Mon compte), [Mode professeur], Paramètres (toujours la dernière).
     5. Dans Paramètres, « Retirer » l'autorisation échoue toujours.

   Bek reste muette (bouche fermée) mais RÉAGIT, à droite : son expression change
   à chaque réplique du Lecteur et à chaque fenêtre (voir tutoriel()). Les poses
   sont dans SOURCES_PAR_DEFAUT ; en changer une = changer le nom passé à montrer().

   options.visite : true = toujours rejouer le tutoriel, false = jamais (menu complet).
   Sans window.KebBekLecteur, tout est sauté (menu complet).

   Entrées : la liste ENTREES (dans demarrerMenuSimple). Ajouter une entrée =
   une ligne + son libellé (menu…) + une icône + son callback.
     · Mémoires → callbacks.onMemoires (onHistoires accepté)
       ⚠️ titre PROVISOIRE : un terme plus large est à trouver (mémoires,
       histoires, exercices…)
     · Cours privés → callbacks.onPrives
     · Connexion / Créer un compte (invité) → callbacks.onCreerCompte
       « Mon compte » (connecté) → fenêtre avec « Se déconnecter »
     · Mode professeur (seulement si callbacks.onModeProfesseur est fourni)
     · Paramètres → fenêtre : Son (vrai), Langue (vrai, toujours là ; le français est brisé),
       Autorisation du Lecteur (FAUX : le retrait échoue toujours)

   Dépend de sequence-reveil-bek.css (.rbek-scene, .rbek-pose), de
   sequence-lecteur.css/.js (fenêtres, icône du Lecteur) et de
   menu-principal.css (.kbm-bouton, .kbm-icone-chip), à charger avant
   sequence-menu.css.

   🆕 (02-11-2026) Les 20 langues du projet sont traduites (fr, en, es, it, pt, ca, eo, zh, ja,
   ko, vi, ht, tl, id, nl, de, fa, sv, no, ru). Registre : tutoiement partout (pt : « você »,
   comme la voix système du Lecteur ailleurs ; ja/ko : poli) ; le Lecteur garde son nom de
   sequence-lecteur.js (nomLecteur). Clés absentes (autoFichier, ok, enCours) : repli sur l'anglais.
   ⚠️ À faire relire par des locuteurs natifs, surtout le sarcasme de annonce2.

   @param {string} idConteneur
   @param {object} options : langue ; identite { prenom } ; visite (true/false/absent) ;
                             dossierImages, extension, sources ; langues (optionnel, [{code, natif}] sans le français)
   @param {object} callbacks : onMemoires(), onPrives(), onModeProfesseur() (optionnel),
                               onCreerCompte(), onChangerLangue(code) (optionnel : simple notification, la langue est déjà enregistrée),
                               onPermission(accordee: bool)
   @returns {{ arreter: function }}
   ================================================================== */
(function () {
  'use strict';

  const CLE_LANGUE = 'kebbek_langue';
  const CLE_SON = 'kebbek_son';
  const CLE_AUTORISATION = 'kebbek_autorisation_lecteur';   // 'oui' | 'non' — décor seulement
  const CLE_VISITE = 'kebbek_menu_visite_v2';               // ANCIEN drapeau (tutoriel terminé, menu complet d'office) : lu seulement pour migrer
  const CLE_ETAPE = 'kebbek_menu_etape';                    // 'autorise' (menu à une ligne) | 'complet'
  const CLE_LIGNE_COMPTE = 'kebbek_menu_ligne_compte';       // '1' : la ligne de compte a déjà été offerte dans le menu à une ligne
  const ID_PREMIERE_MEMOIRE = 'm1';                         // même id que MEMOIRES dans memoires.html
  const LANGUES_DROITE_A_GAUCHE = ['fa'];
  const DUREE_ENCOURS = 1200;     // « Retirer » semble réfléchir avant d'échouer
  const DUREE_FONDU = 180;        // fondu enchaîné entre deux expressions de Bek
  const APERCU_CASES = 5;         // aperçu du chemin : la 1re ouverte, les autres verrouillées

  // Toutes bouche fermée : Bek ne parle pas, elle réagit.
  const SOURCES_PAR_DEFAUT = {
    'bek-observe':        'images/reveil/bek_observe_01-01.webp',                          // regard de côté, curieuse
    'bek-examine':        'images/reveil/bek-examine_bouche-fermee_01-01.webp',            // main au front, scrute
    'bek-tendue':         'images/reveil/bek_tendue_bouche-fermee_01-01.webp',             // bras tendu : « voilà le chemin »
    'bek-concentree':     'images/reveil/bek_concentree_bouche-fermee_01-01.webp',         // main au menton : elle réfléchit
    'bek-conscience':     'images/reveil/bek-prise-de-conscience_bouche-fermee_01-01.webp',// mains levées, yeux ronds
    'bek-decue':          'images/reveil/bek_decue_01-01.webp',                            // déçue, soupire
    'bek-tres-concentree':'images/reveil/bek_tres-concentree_01-01.webp',                  // grimace de réflexion intense
    'bek-solennelle':     'images/reveil/bek_solennelle_bouche-fermee_01-01.webp',         // main sur le cœur, très sérieuse
    'bek-heureuse-ferme': 'images/reveil/bek_heureuse_bouche-fermee_01-01.webp'            // grand sourire, bras ouverts
  };
  const POSES = Object.keys(SOURCES_PAR_DEFAUT);

  const DICO = {
    fr: {
      lecteurChemin: 'J\u2019ai commenc\u00e9 \u00e0 cr\u00e9er un parcours des m\u00e9moires de Bek. On va proc\u00e9der \u00e9tape par \u00e9tape pour \u00eatre s\u00fbr de faire un bon travail.',
      lecteurDemande: 'Premi\u00e8re demande\u00a0: ouvrir les fichiers .mem de Bek.',
      suite: 'Suite',
      autoTitre: 'Demande d’autorisation',
      autoFichier: '*.mem',
      autoTexte: 'Le Lecteur demande l’autorisation d’ouvrir ces fichiers pour :',
      autoListe: ['Lire et analyser les m\u00e9moires de Bek', 'Les organiser et les modifier'],
      lecteurPlus: 'Donc\u2026 \u00e0 ce stade, j\u2019aurais besoin de quelques autres permissions, si tu le permets.',
      autoTexte2: 'Le Lecteur demande l’autorisation de\u00a0:',
      autoListe2: ['Cr\u00e9er des le\u00e7ons', 'Te corriger avec gentillesse', 'Cr\u00e9er des \u00e9valuations', 'Travailler en arri\u00e8re-plan', 'Faire des recherches sur Internet'],
      autoRefuser: 'Refuser',
      autoAutoriser: 'Accepter',
      autoAutoriserAussi: 'Accepter avec vigueur',
      refus2: 'Aux grands probl\u00e8mes, les grands rem\u00e8des\u00a0! Donnons-nous les moyens de r\u00e9ussir.',
      refus1: 'Eh bien l\u00e0\u00a0! Tu veux nous aider ou pas\u00a0? D\u00e9cide-toi.',
      confTitre: 'Autorisation accordée',
      confTexte: 'Tu pourras retirer cette autorisation à tout moment dans les paramètres.',
      lecteurFin: 'Parfait\u00a0! Alors commen\u00e7ons \u00e0 te pr\u00e9parer pour le premier souvenir. En attendant, je continue \u00e0 r\u00e9fl\u00e9chir et \u00e0 \u0153uvrer en arri\u00e8re-plan.',
      assemble2Titre: 'Le Lecteur prépare ton cours',
      assemble2Fini: 'Cours prêt… ou presque',
      assemble2Etapes: ['Création des leçons', 'Création des évaluations', 'Réglage de la gentillesse des corrections', 'Contenu complet des mémoires : trop volumineux'],
      essai1: 'Bon. Le contenu complet des mémoires, ça va me prendre du temps. Je m’y mets en arrière-plan.',
      essai2: 'En attendant, j’ai improvisé une petite première partie. Ce n’est pas une vraie mémoire : juste un essai, pour vérifier que tout marche avant de passer aux choses sérieuses.',
      analyse1: '\u00c7a fait BEAUCOUP de fichiers. J\u2019ai seulement analys\u00e9 les m\u00e9moires les plus simples, et c\u2019est un vrai chaos l\u00e0-dedans.',
      analyse2: 'Ouf, je n\u2019ai jamais vu \u00e7a. Je vais aller me chercher un caf\u00e9.',
      analyse3: 'Bon. La solution la plus simple que j\u2019ai trouv\u00e9e pour sauver Bek, c\u2019est de t\u2019enseigner le fran\u00e7ais de A \u00e0 Z.',
      compteOffreLect: 'Ah, une derni\u00e8re chose\u00a0: pour garder ta progression pendant que je travaille en arri\u00e8re-plan, il me faut un compte \u00e0 ton nom.',
      compteOffreTitre: 'Garder ta progression',
      compteOffreTexte: 'Un courriel suffit\u00a0: on t\u2019envoie un code, sans mot de passe.',
      compteOffreCreer: 'Cr\u00e9er un compte',
      compteOffrePlusTard: 'Plus tard',
      compteOffreApres: 'Pas de problème. J’ajoute un bouton « Connexion / Créer un compte » au menu, pour quand tu voudras.',
      annonce1: 'Te revoilà ! Pendant l’essai, j’ai travaillé en arrière-plan, comme tu me l’as autorisé.',
      annonce2: 'J’ai ajouté quelques parties au menu. J’ai même trouvé un professeur qui pourra nous aider avec le français… vu qu’on aura visiblement besoin d’aide.',
      annonceFin: 'Le menu est à toi. De rien.',
      ok: 'OK',
      salutation: 'Salut, {prenom} !',
      salutationInvite: 'Bienvenue !',
      menuMemoires: 'Mémoires',   // titre PROVISOIRE
      apercuNom: 'Aperçu du chemin : une case ouverte, les autres verrouillées',
      menuPrives: 'Cours privés',
      menuCompteInvite: 'Connexion / Créer un compte',
      menuCompteConnecte: 'Mon compte',
      menuProfesseur: 'Mode professeur',
      menuParametres: 'Paramètres',
      paramTitre: 'Paramètres',
      paramSon: 'Son',
      sonOui: 'Activé',
      sonNon: 'Désactivé',
      sonCouper: 'Couper',
      sonActiver: 'Activer',
      paramLangue: 'Langue',
      paramChanger: 'Changer',
      compteTitre: 'Mon compte',
      compteTexte: 'Ta progression est enregistrée sur ton compte.',
      deconnexion: 'Se déconnecter',
      paramAutorisation: 'Autorisations du Lecteur',
      assembleTitre: 'Le Lecteur analyse les fichiers de Bek',
      assembleFini: 'Analyse termin\u00e9e',
      assembleEtapes: ['Lecture et analyse des fichiers .mem de Bek', 'R\u00e9flexion', 'Anomalies s\u00e9rieuses d\u00e9tect\u00e9es', 'Recherche d\u2019une solution', 'Organisation des premi\u00e8res m\u00e9moires'],
      autoAccordee: 'Accordée',
      autoRefusee: 'Refusée',
      retirer: 'Retirer',
      accorder: 'Accorder',
      fermer: 'Fermer',
      enCours: '…',
      erreurTitre: 'Erreur',
      excuses: [
        'Impossible de retirer l’autorisation : Le Lecteur a déjà tout lu.',
        'Le Lecteur a demandé de ne pas être dérangé pour le moment.',
        'Opération refusée par Le Lecteur.'
      ]
    },
    en: {
      lecteurChemin: 'I’ve started mapping out a path through Bek’s memories. We’ll take it one step at a time so we get it right.',
      lecteurDemande: 'First request: opening Bek’s .mem files.',
      suite: 'Next',
      autoTitre: 'Permission request',
      autoFichier: '*.mem',
      autoTexte: 'The Reader is requesting permission to open these files in order to:',
      autoListe: ['Read and analyze Bek\u2019s memories', 'Organize and modify them'],
      lecteurPlus: 'Okay… a few more permissions, if you don’t mind.',
      autoTexte2: 'The Reader is requesting permission to:',
      autoListe2: ['Create lessons', 'Correct your mistakes (kindly)', 'Create tests', 'Work in the background', 'Search the Internet'],
      autoRefuser: 'Decline',
      autoAutoriser: 'Accept',
      autoAutoriserAussi: 'Accept with gusto',
      refus2: 'Desperate times call for desperate measures! Let’s give ourselves a fighting chance.',
      refus1: 'Hey, come on! Are you helping or not? Make up your mind.',
      confTitre: 'Permission granted',
      confTexte: 'You can withdraw this permission at any time in the settings.',
      lecteurFin: 'Perfect! Let’s get you ready for the first memory. In the meantime, I’ll keep thinking and working in the background.',
      assemble2Titre: 'The Reader is preparing your course',
      assemble2Fini: 'Course ready… almost',
      assemble2Etapes: ['Creating lessons', 'Creating tests', 'Adjusting how kind the corrections are', 'Full content of every memory: too big'],
      essai1: 'Right. Writing up every memory in full is going to take a while. I’ll work on it in the background.',
      essai2: 'In the meantime, I improvised a little first part. It’s not a real memory, just a trial run, to make sure everything works before we get to the real thing.',
      analyse1: 'That’s a LOT of files. I’ve only gone through the simplest memories, and it’s total chaos in there.',
      analyse2: 'Whew, I’ve never seen anything like it. I’m going to get a coffee.',
      analyse3: 'Okay. The simplest way I can see to save Bek is to teach you French, from A to Z.',
      compteOffreLect: 'Oh, one last thing: to keep your progress while I work in the background, I’ll need an account in your name.',
      compteOffreTitre: 'Keep your progress',
      compteOffreTexte: 'Just an email: we\u2019ll send you a code, no password needed.',
      compteOffreCreer: 'Create an account',
      compteOffrePlusTard: 'Later',
      compteOffreApres: 'No problem. I’m adding a “Sign in / Create an account” button to the menu for whenever you’re ready.',
      annonce1: 'You’re back! While we were doing the trial run, I worked in the background, as you allowed me to.',
      annonce2: 'I added a few parts to the menu. I even found a teacher who can help us with French… since we’ll obviously need the help.',
      annonceFin: 'The menu is yours. You’re welcome.',
      ok: 'OK',
      salutation: 'Hi, {prenom}!',
      salutationInvite: 'Welcome!',
      menuMemoires: 'Memories',   // PROVISIONAL title
      apercuNom: 'Path preview: one open square, the others locked',
      menuPrives: 'Private lessons',
      menuCompteInvite: 'Sign in / Create an account',
      menuCompteConnecte: 'My account',
      menuProfesseur: 'Teacher mode',
      menuParametres: 'Settings',
      paramTitre: 'Settings',
      paramSon: 'Sound',
      sonOui: 'On',
      sonNon: 'Off',
      sonCouper: 'Turn off',
      sonActiver: 'Turn on',
      paramLangue: 'Language',
      paramChanger: 'Change',
      compteTitre: 'My account',
      compteTexte: 'Your progress is saved to your account.',
      deconnexion: 'Sign out',
      paramAutorisation: 'Reader permissions',
      assembleTitre: 'The Reader is analyzing Bek\u2019s files',
      assembleFini: 'Analysis complete',
      assembleEtapes: ['Reading and analyzing Bek\u2019s .mem files', 'Thinking', 'Serious anomalies detected', 'Looking for a solution', 'Organizing the first memories'],
      autoAccordee: 'Granted',
      autoRefusee: 'Denied',
      retirer: 'Withdraw',
      accorder: 'Grant',
      fermer: 'Close',
      enCours: '…',
      erreurTitre: 'Error',
      excuses: [
        'Can’t withdraw the permission: The Reader has already read everything.',
        'The Reader asked not to be disturbed right now.',
        'Operation refused by The Reader.'
      ]
    },  // ---- 🆕 (02-11-2026) autres langues : même liste que sequence-memoire.js ----
    es: {
      suite: 'Siguiente',
      autoTitre: 'Solicitud de permiso',
      autoTexte: 'El Lector solicita permiso para abrir estos archivos y así poder:',
      autoTexte2: 'El Lector solicita permiso para:',
      autoRefuser: 'Denegar',
      autoAutoriser: 'Permitir',
      autoAutoriserAussi: 'Permitir también',
      confTitre: 'Permiso concedido',
      confTexte: 'Puedes retirar este permiso en cualquier momento en los ajustes.',
      annonce1: '¡Ya estás de vuelta! Durante la prueba, estuve trabajando en segundo plano, como me autorizaste.',
      annonce2: 'He añadido algunas partes al menú. Hasta encontré a un profesor que podrá ayudarnos con el francés… ya que, evidentemente, vamos a necesitar ayuda.',
      annonceFin: 'El menú es tuyo. De nada.',
      salutation: '¡Hola, {prenom}!',
      salutationInvite: '¡Te damos la bienvenida!',
      menuMemoires: 'Recuerdos',
      apercuNom: 'Vista previa del camino: una casilla abierta, las demás bloqueadas',
      menuPrives: 'Clases particulares',
      menuCompteInvite: 'Iniciar sesión / Crear una cuenta',
      menuCompteConnecte: 'Mi cuenta',
      menuProfesseur: 'Modo profesor',
      menuParametres: 'Ajustes',
      paramTitre: 'Ajustes',
      paramSon: 'Sonido',
      sonOui: 'Activado',
      sonNon: 'Desactivado',
      sonCouper: 'Silenciar',
      sonActiver: 'Activar',
      paramLangue: 'Idioma',
      paramChanger: 'Cambiar',
      compteTitre: 'Mi cuenta',
      compteTexte: 'Tu progreso se guarda en tu cuenta.',
      deconnexion: 'Cerrar sesión',
      paramAutorisation: 'Permisos del Lector',
      autoAccordee: 'Concedido',
      autoRefusee: 'Denegado',
      retirer: 'Retirar',
      accorder: 'Conceder',
      fermer: 'Cerrar',
      erreurTitre: 'Error',
      excuses: [
        'No se puede retirar el permiso: El Lector ya lo ha leído todo.',
        'El Lector ha pedido que no lo molesten por ahora.',
        'Operación rechazada por El Lector.'
      ],
      lecteurChemin: 'He empezado a trazar un camino por los recuerdos de Bek. Iremos paso a paso, para hacerlo bien.',
      lecteurDemande: 'Primera petición: abrir los archivos .mem de Bek.',
      autoListe: ['Leer y analizar los recuerdos de Bek', 'Organizarlos y modificarlos'],
      lecteurPlus: 'Bueno… ahora necesitaría algunos permisos más, si no te importa.',
      autoListe2: ['Crear lecciones', 'Corregirte con cariño', 'Crear evaluaciones', 'Trabajar en segundo plano', 'Buscar información en Internet'],
      refus2: '¡A grandes males, grandes remedios! Pongamos todos los medios para lograrlo.',
      refus1: '¡Oye, venga ya! ¿Nos ayudas o no? Decídete.',
      assemble2Titre: 'El Lector prepara tu curso',
      assemble2Fini: 'Curso listo… o casi',
      assemble2Etapes: ['Creando las lecciones', 'Creando las evaluaciones', 'Ajustando lo amables que son las correcciones', 'Contenido completo de los recuerdos: demasiado voluminoso'],
      essai1: 'Vale. El contenido completo de los recuerdos me va a llevar un buen rato. Me pongo con ello en segundo plano.',
      essai2: 'Mientras tanto, he improvisado una primera parte cortita. No es un recuerdo de verdad: solo una prueba, para comprobar que todo funciona antes de pasar a lo serio.',
      analyse1: 'Son MUCHOS archivos. Solo he analizado los recuerdos más sencillos, y ahí dentro es un caos total.',
      analyse2: 'Uf, nunca había visto algo así. Voy a por un café.',
      analyse3: 'Bueno. La forma más sencilla que he encontrado de salvar a Bek es enseñarte francés de la A a la Z.',
      compteOffreLect: 'Ah, una última cosa: para guardar tu progreso mientras trabajo en segundo plano, necesito una cuenta a tu nombre.',
      compteOffreTitre: 'Guarda tu progreso',
      compteOffreTexte: 'Solo hace falta un correo: te enviamos un código, sin contraseña.',
      compteOffreCreer: 'Crear una cuenta',
      compteOffrePlusTard: 'Más tarde',
      compteOffreApres: 'Sin problema. Añado un botón «Iniciar sesión / Crear una cuenta» al menú, para cuando quieras.',
      ok: 'OK',
      assembleTitre: 'El Lector analiza los archivos de Bek',
      assembleFini: 'Análisis terminado',
      assembleEtapes: ['Lectura y análisis de los archivos .mem de Bek', 'Reflexión', 'Anomalías graves detectadas', 'Buscando una solución', 'Organizando los primeros recuerdos'],
      autoFichier: '*.mem',
      enCours: '…'
    },
    it: {
      suite: 'Avanti',
      autoTitre: 'Richiesta di autorizzazione',
      autoTexte: 'Il Lettore chiede l’autorizzazione ad aprire questi file per:',
      autoTexte2: 'Il Lettore chiede l’autorizzazione a:',
      autoRefuser: 'Nega',
      autoAutoriser: 'Consenti',
      autoAutoriserAussi: 'Consenti anche',
      confTitre: 'Autorizzazione concessa',
      confTexte: 'Puoi revocare questa autorizzazione in qualsiasi momento nelle impostazioni.',
      annonce1: 'Rieccoti! Durante la prova ho lavorato in background, come mi hai autorizzato a fare.',
      annonce2: 'Ho aggiunto alcune parti al menu. Ho persino trovato un insegnante che potrà aiutarci con il francese… visto che chiaramente ne avremo bisogno.',
      annonceFin: 'Il menu è tuo. Prego.',
      salutation: 'Ciao, {prenom}!',
      salutationInvite: 'Ti diamo il benvenuto!',
      menuMemoires: 'Ricordi',
      apercuNom: 'Anteprima del percorso: una casella aperta, le altre bloccate',
      menuPrives: 'Lezioni private',
      menuCompteInvite: 'Accedi / Crea un account',
      menuCompteConnecte: 'Il mio account',
      menuProfesseur: 'Modalità insegnante',
      menuParametres: 'Impostazioni',
      paramTitre: 'Impostazioni',
      paramSon: 'Audio',
      sonOui: 'Attivo',
      sonNon: 'Disattivato',
      sonCouper: 'Disattiva',
      sonActiver: 'Attiva',
      paramLangue: 'Lingua',
      paramChanger: 'Cambia',
      compteTitre: 'Il mio account',
      compteTexte: 'I tuoi progressi sono salvati nel tuo account.',
      deconnexion: 'Esci',
      paramAutorisation: 'Autorizzazioni del Lettore',
      autoAccordee: 'Concessa',
      autoRefusee: 'Negata',
      retirer: 'Revoca',
      accorder: 'Concedi',
      fermer: 'Chiudi',
      erreurTitre: 'Errore',
      excuses: [
        'Impossibile revocare l’autorizzazione: Il Lettore ha già letto tutto.',
        'Il Lettore ha chiesto di non essere disturbato per ora.',
        'Operazione rifiutata da Il Lettore.'
      ],
      lecteurChemin: 'Ho iniziato a tracciare un percorso tra i ricordi di Bek. Andremo un passo alla volta, per fare un buon lavoro.',
      lecteurDemande: 'Prima richiesta: aprire i file .mem di Bek.',
      autoListe: ['Leggere e analizzare i ricordi di Bek', 'Organizzarli e modificarli'],
      lecteurPlus: 'Dunque… a questo punto mi servirebbero altri permessi, se per te va bene.',
      autoListe2: ['Creare lezioni', 'Correggerti con gentilezza', 'Creare verifiche', 'Lavorare in background', 'Fare ricerche su Internet'],
      refus2: 'A grandi mali, grandi rimedi! Diamoci i mezzi per farcela.',
      refus1: 'Ehi, andiamo! Ci aiuti o no? Deciditi.',
      assemble2Titre: 'Il Lettore prepara il tuo corso',
      assemble2Fini: 'Corso pronto… o quasi',
      assemble2Etapes: ['Creazione delle lezioni', 'Creazione delle verifiche', 'Regolazione della gentilezza delle correzioni', 'Contenuto completo dei ricordi: troppo voluminoso'],
      essai1: 'Allora. Il contenuto completo dei ricordi mi richiederà un bel po’ di tempo. Ci lavoro in background.',
      essai2: 'Intanto ho improvvisato una piccola prima parte. Non è un vero ricordo: solo una prova, per controllare che tutto funzioni prima di passare alle cose serie.',
      analyse1: 'Sono TANTISSIMI file. Ho analizzato solo i ricordi più semplici, e là dentro è il caos totale.',
      analyse2: 'Uff, una cosa così non l’avevo mai vista. Vado a prendermi un caffè.',
      analyse3: 'Dunque. Il modo più semplice che ho trovato per salvare Bek è insegnarti il francese dalla A alla Z.',
      compteOffreLect: 'Ah, un’ultima cosa: per salvare i tuoi progressi mentre lavoro in background, mi serve un account a tuo nome.',
      compteOffreTitre: 'Salva i tuoi progressi',
      compteOffreTexte: 'Basta un’e-mail: ti mandiamo un codice, senza password.',
      compteOffreCreer: 'Crea un account',
      compteOffrePlusTard: 'Più tardi',
      compteOffreApres: 'Nessun problema. Aggiungo al menu un pulsante «Accedi / Crea un account», per quando vorrai.',
      ok: 'OK',
      assembleTitre: 'Il Lettore analizza i file di Bek',
      assembleFini: 'Analisi completata',
      assembleEtapes: ['Lettura e analisi dei file .mem di Bek', 'Riflessione', 'Anomalie gravi rilevate', 'Ricerca di una soluzione', 'Organizzazione dei primi ricordi'],
      autoFichier: '*.mem',
      enCours: '…'
    },
    pt: {
      suite: 'Próximo',
      autoTitre: 'Pedido de permissão',
      autoTexte: 'O Leitor solicita permissão para abrir estes arquivos e assim poder:',
      autoTexte2: 'O Leitor solicita permissão para:',
      autoRefuser: 'Negar',
      autoAutoriser: 'Permitir',
      autoAutoriserAussi: 'Permitir também',
      confTitre: 'Permissão concedida',
      confTexte: 'Você pode retirar esta permissão a qualquer momento nas configurações.',
      annonce1: 'Você voltou! Durante o teste, trabalhei em segundo plano, como você me autorizou.',
      annonce2: 'Acrescentei algumas partes ao menu. Até encontrei um professor que pode nos ajudar com o francês… já que, pelo jeito, a gente vai precisar de ajuda.',
      annonceFin: 'O menu é seu. De nada.',
      salutation: 'Oi, {prenom}!',
      salutationInvite: 'Boas-vindas!',
      menuMemoires: 'Lembranças',
      apercuNom: 'Prévia do caminho: uma casa aberta, as outras bloqueadas',
      menuPrives: 'Aulas particulares',
      menuCompteInvite: 'Entrar / Criar uma conta',
      menuCompteConnecte: 'Minha conta',
      menuProfesseur: 'Modo professor',
      menuParametres: 'Configurações',
      paramTitre: 'Configurações',
      paramSon: 'Som',
      sonOui: 'Ativado',
      sonNon: 'Desativado',
      sonCouper: 'Desativar',
      sonActiver: 'Ativar',
      paramLangue: 'Idioma',
      paramChanger: 'Alterar',
      compteTitre: 'Minha conta',
      compteTexte: 'Seu progresso fica salvo na sua conta.',
      deconnexion: 'Sair',
      paramAutorisation: 'Permissões do Leitor',
      autoAccordee: 'Concedida',
      autoRefusee: 'Negada',
      retirer: 'Retirar',
      accorder: 'Conceder',
      fermer: 'Fechar',
      erreurTitre: 'Erro',
      excuses: [
        'Não é possível retirar a permissão: O Leitor já leu tudo.',
        'O Leitor pediu para não ser incomodado agora.',
        'Operação recusada por O Leitor.'
      ],
      lecteurChemin: 'Comecei a traçar um caminho pelas lembranças da Bek. Vamos devagar, passo a passo, pra fazer um bom trabalho.',
      lecteurDemande: 'Primeiro pedido: abrir os arquivos .mem da Bek.',
      autoListe: ['Ler e analisar as lembranças da Bek', 'Organizá-las e modificá-las'],
      lecteurPlus: 'Bom… a essa altura, eu precisaria de mais algumas permissões, se você deixar.',
      autoListe2: ['Criar lições', 'Corrigir você com gentileza', 'Criar avaliações', 'Trabalhar em segundo plano', 'Pesquisar na internet'],
      refus2: 'Para grandes males, grandes remédios! Vamos nos dar os meios de dar certo.',
      refus1: 'Ei, vamos lá! Você vai ajudar ou não? Decida-se.',
      assemble2Titre: 'O Leitor está preparando o seu curso',
      assemble2Fini: 'Curso pronto… ou quase',
      assemble2Etapes: ['Criando as lições', 'Criando as avaliações', 'Ajustando a gentileza das correções', 'Conteúdo completo das lembranças: grande demais'],
      essai1: 'Certo. O conteúdo completo das lembranças vai levar um tempinho. Vou cuidar disso em segundo plano.',
      essai2: 'Enquanto isso, improvisei uma pequena primeira parte. Não é uma lembrança de verdade: é só um teste, pra garantir que tudo funciona antes de partir pro que é sério.',
      analyse1: 'São MUITOS arquivos. Só analisei as lembranças mais simples, e lá dentro é o caos total.',
      analyse2: 'Nossa, nunca vi nada igual. Vou buscar um café.',
      analyse3: 'Bom. O jeito mais simples que encontrei de salvar a Bek é ensinar francês pra você, do A ao Z.',
      compteOffreLect: 'Ah, uma última coisa: pra guardar o seu progresso enquanto eu trabalho em segundo plano, preciso de uma conta no seu nome.',
      compteOffreTitre: 'Guarde o seu progresso',
      compteOffreTexte: 'Só precisa de um e-mail: a gente envia um código, sem senha.',
      compteOffreCreer: 'Criar uma conta',
      compteOffrePlusTard: 'Mais tarde',
      compteOffreApres: 'Sem problema. Vou colocar um botão «Entrar / Criar uma conta» no menu, pra quando você quiser.',
      ok: 'OK',
      assembleTitre: 'O Leitor está analisando os arquivos da Bek',
      assembleFini: 'Análise concluída',
      assembleEtapes: ['Leitura e análise dos arquivos .mem da Bek', 'Reflexão', 'Anomalias graves detectadas', 'Procurando uma solução', 'Organizando as primeiras lembranças'],
      autoFichier: '*.mem',
      enCours: '…'
    },
    ca: {
      suite: 'Següent',
      autoTitre: 'Sol·licitud de permís',
      autoTexte: 'El Lector demana permís per obrir aquests fitxers i així poder:',
      autoTexte2: 'El Lector demana permís per:',
      autoRefuser: 'Denega',
      autoAutoriser: 'Permet',
      autoAutoriserAussi: 'Permet també',
      confTitre: 'Permís concedit',
      confTexte: 'Pots retirar aquest permís en qualsevol moment als ajustos.',
      annonce1: 'Ja has tornat! Durant la prova he treballat en segon pla, tal com em vas autoritzar.',
      annonce2: 'He afegit algunes parts al menú. Fins i tot he trobat un professor que ens podrà ajudar amb el francès… ja que, evidentment, ens farà falta ajuda.',
      annonceFin: 'El menú és teu. De res.',
      salutation: 'Hola, {prenom}!',
      salutationInvite: 'Et donem la benvinguda!',
      menuMemoires: 'Records',
      apercuNom: 'Previsualització del camí: una casella oberta, les altres bloquejades',
      menuPrives: 'Classes particulars',
      menuCompteInvite: 'Inicia la sessió / Crea un compte',
      menuCompteConnecte: 'El meu compte',
      menuProfesseur: 'Mode professor',
      menuParametres: 'Ajustos',
      paramTitre: 'Ajustos',
      paramSon: 'So',
      sonOui: 'Activat',
      sonNon: 'Desactivat',
      sonCouper: 'Silencia',
      sonActiver: 'Activa',
      paramLangue: 'Idioma',
      paramChanger: 'Canvia',
      compteTitre: 'El meu compte',
      compteTexte: 'El teu progrés es desa al teu compte.',
      deconnexion: 'Tanca la sessió',
      paramAutorisation: 'Permisos del Lector',
      autoAccordee: 'Concedit',
      autoRefusee: 'Denegat',
      retirer: 'Retira',
      accorder: 'Concedeix',
      fermer: 'Tanca',
      erreurTitre: 'Error',
      excuses: [
        'No es pot retirar el permís: El Lector ja ho ha llegit tot.',
        'El Lector ha demanat que no el molestin ara.',
        'Operació rebutjada per El Lector.'
      ],
      lecteurChemin: 'He començat a traçar un camí pels records de la Bek. Anirem pas a pas, per fer-ho bé.',
      lecteurDemande: 'Primera petició: obrir els fitxers .mem de la Bek.',
      autoListe: ['Llegir i analitzar els records de la Bek', 'Organitzar-los i modificar-los'],
      lecteurPlus: 'Bé… arribats aquí, necessitaria alguns permisos més, si no t’importa.',
      autoListe2: ['Crear lliçons', 'Corregir-te amb afecte', 'Crear avaluacions', 'Treballar en segon pla', 'Fer cerques a Internet'],
      refus2: 'A grans mals, grans remeis! Posem-nos els mitjans per aconseguir-ho.',
      refus1: 'Au, va! Ens ajudes o no? Decideix-te.',
      assemble2Titre: 'El Lector prepara el teu curs',
      assemble2Fini: 'Curs a punt… o gairebé',
      assemble2Etapes: ['Creant les lliçons', 'Creant les avaluacions', 'Ajustant l’amabilitat de les correccions', 'Contingut complet dels records: massa voluminós'],
      essai1: 'Bé. El contingut complet dels records em portarà una bona estona. M’hi poso en segon pla.',
      essai2: 'Mentrestant, he improvisat una primera part petitona. No és un record de debò: només una prova, per comprovar que tot funciona abans de passar a les coses serioses.',
      analyse1: 'Són MOLTS fitxers. Només he analitzat els records més senzills, i allà dins és un caos total.',
      analyse2: 'Uf, mai no havia vist res igual. Me’n vaig a buscar un cafè.',
      analyse3: 'Bé. La manera més senzilla que he trobat de salvar la Bek és ensenyar-te francès de l’A a la Z.',
      compteOffreLect: 'Ah, una última cosa: per guardar el teu progrés mentre jo treballo en segon pla, necessito un compte a nom teu.',
      compteOffreTitre: 'Guarda el teu progrés',
      compteOffreTexte: 'Només cal un correu: t’enviem un codi, sense contrasenya.',
      compteOffreCreer: 'Crea un compte',
      compteOffrePlusTard: 'Més tard',
      compteOffreApres: 'Cap problema. Afegeixo un botó «Inicia la sessió / Crea un compte» al menú, per quan vulguis.',
      ok: 'D’acord',
      assembleTitre: 'El Lector analitza els fitxers de la Bek',
      assembleFini: 'Anàlisi acabada',
      assembleEtapes: ['Lectura i anàlisi dels fitxers .mem de la Bek', 'Reflexió', 'Anomalies greus detectades', 'Cercant una solució', 'Organitzant els primers records'],
      autoFichier: '*.mem',
      enCours: '…'
    },
    eo: {
      suite: 'Sekva',
      autoTitre: 'Peto pri permeso',
      autoTexte: 'La Legilo petas permeson malfermi ĉi tiujn dosierojn por:',
      autoTexte2: 'La Legilo petas permeson por:',
      autoRefuser: 'Malpermesi',
      autoAutoriser: 'Permesi',
      autoAutoriserAussi: 'Permesi ankaŭ',
      confTitre: 'Permeso donita',
      confTexte: 'Vi povas reveni pri ĉi tiu permeso iam ajn en la agordoj.',
      annonce1: 'Vi revenis! Dum la provo mi laboris en la fono, kiel vi permesis al mi.',
      annonce2: 'Mi aldonis kelkajn partojn al la menuo. Mi eĉ trovis instruiston, kiu povos helpi nin pri la franca… ĉar evidente ni bezonos helpon.',
      annonceFin: 'La menuo estas via. Ne dankinde.',
      salutation: 'Saluton, {prenom}!',
      salutationInvite: 'Bonvenon!',
      menuMemoires: 'Memoraĵoj',
      apercuNom: 'Antaŭrigardo de la vojo: unu kvadrato malfermita, la aliaj ŝlositaj',
      menuPrives: 'Privataj lecionoj',
      menuCompteInvite: 'Ensaluti / Krei konton',
      menuCompteConnecte: 'Mia konto',
      menuProfesseur: 'Instruista reĝimo',
      menuParametres: 'Agordoj',
      paramTitre: 'Agordoj',
      paramSon: 'Sono',
      sonOui: 'Ŝaltita',
      sonNon: 'Malŝaltita',
      sonCouper: 'Malŝalti',
      sonActiver: 'Ŝalti',
      paramLangue: 'Lingvo',
      paramChanger: 'Ŝanĝi',
      compteTitre: 'Mia konto',
      compteTexte: 'Via progreso estas konservita en via konto.',
      deconnexion: 'Elsaluti',
      paramAutorisation: 'Permesoj de la Legilo',
      autoAccordee: 'Donita',
      autoRefusee: 'Malpermesita',
      retirer: 'Reigi',
      accorder: 'Doni',
      fermer: 'Fermi',
      erreurTitre: 'Eraro',
      excuses: [
        'Ne eblas reiri pri la permeso: La Legilo jam legis ĉion.',
        'La Legilo petis ne esti ĝenata nun.',
        'Ago rifuzita de La Legilo.'
      ],
      lecteurChemin: 'Mi komencis desegni vojon tra la memoraĵoj de Bek. Ni iros paŝon post paŝo, por fari bonan laboron.',
      lecteurDemande: 'Unua peto: malfermi la .mem-dosierojn de Bek.',
      autoListe: ['Legi kaj analizi la memoraĵojn de Bek', 'Ordigi kaj modifi ilin'],
      lecteurPlus: 'Do… nun mi bezonus kelkajn pliajn permesojn, se vi permesas.',
      autoListe2: ['Krei lecionojn', 'Korekti vin afable', 'Krei taksojn', 'Labori en la fono', 'Serĉi en la interreto'],
      refus2: 'Grandaj malbonoj postulas grandajn rimedojn! Donu al ni la eblon sukcesi.',
      refus1: 'Nu, ek! Ĉu vi helpas aŭ ne? Decidu.',
      assemble2Titre: 'La Legilo pretigas vian kurson',
      assemble2Fini: 'Kurso preta… preskaŭ',
      assemble2Etapes: ['Kreado de la lecionoj', 'Kreado de la taksoj', 'Agordado de la afableco de la korektoj', 'Plena enhavo de la memoraĵoj: tro granda'],
      essai1: 'Bone. La plena enhavo de la memoraĵoj prenos al mi tempon. Mi laboros pri ĝi en la fono.',
      essai2: 'Intertempe, mi improvizis etan unuan parton. Ĝi ne estas vera memoraĵo: nur provo, por kontroli ke ĉio funkcias antaŭ ol ni pritraktu seriozaĵojn.',
      analyse1: 'Tio estas TRE multaj dosieroj. Mi analizis nur la plej simplajn memoraĵojn, kaj interne estas plena ĥaoso.',
      analyse2: 'Fu, tiaĵon mi neniam vidis. Mi iros preni kafon.',
      analyse3: 'Bone. La plej simpla maniero, kiun mi trovis por savi Bek-on, estas instrui al vi la francan de A ĝis Z.',
      compteOffreLect: 'Ha, lasta afero: por konservi vian progreson dum mi laboras en la fono, mi bezonas konton sur via nomo.',
      compteOffreTitre: 'Konservu vian progreson',
      compteOffreTexte: 'Sufiĉas retpoŝtadreso: ni sendas kodon al vi, sen pasvorto.',
      compteOffreCreer: 'Krei konton',
      compteOffrePlusTard: 'Poste',
      compteOffreApres: 'Neniu problemo. Mi aldonas butonon «Ensaluti / Krei konton» al la menuo, por kiam vi volos.',
      ok: 'Bone',
      assembleTitre: 'La Legilo analizas la dosierojn de Bek',
      assembleFini: 'Analizo finita',
      assembleEtapes: ['Legado kaj analizo de la .mem-dosieroj de Bek', 'Pripensado', 'Gravaj anomalioj detektitaj', 'Serĉado de solvo', 'Ordigado de la unuaj memoraĵoj'],
      autoFichier: '*.mem',
      enCours: '…'
    },
    zh: {
      suite: '下一步',
      autoTitre: '权限请求',
      autoTexte: '阅读器请求打开这些文件，以便：',
      autoTexte2: '阅读器请求权限：',
      autoRefuser: '拒绝',
      autoAutoriser: '允许',
      autoAutoriserAussi: '也允许',
      confTitre: '已授予权限',
      confTexte: '你可以随时在设置中撤销此权限。',
      annonce1: '你回来啦！试玩的时候，我一直在后台工作，就像你允许的那样。',
      annonce2: '我给菜单添加了几个部分。我甚至找到了一位能帮我们学法语的老师……毕竟，我们显然需要帮手。',
      annonceFin: '菜单归你了。不客气。',
      salutation: '你好，{prenom}！',
      salutationInvite: '欢迎！',
      menuMemoires: '记忆',
      apercuNom: '路径预览：一格已开启，其余已锁定',
      menuPrives: '私教课',
      menuCompteInvite: '登录 / 创建账户',
      menuCompteConnecte: '我的账户',
      menuProfesseur: '教师模式',
      menuParametres: '设置',
      paramTitre: '设置',
      paramSon: '声音',
      sonOui: '已开启',
      sonNon: '已关闭',
      sonCouper: '关闭',
      sonActiver: '开启',
      paramLangue: '语言',
      paramChanger: '更改',
      compteTitre: '我的账户',
      compteTexte: '你的进度已保存在你的账户中。',
      deconnexion: '退出登录',
      paramAutorisation: '阅读器权限',
      autoAccordee: '已授予',
      autoRefusee: '已拒绝',
      retirer: '撤销',
      accorder: '授予',
      fermer: '关闭',
      erreurTitre: '错误',
      excuses: [
        '无法撤销权限：阅读器已经把一切都读完了。',
        '阅读器请求暂时不要打扰它。',
        '操作被阅读器拒绝。'
      ],
      lecteurChemin: '我已经开始为 Bek 的记忆规划一条路径了。我们一步一步来，才能把事情做好。',
      lecteurDemande: '第一个请求：打开 Bek 的 .mem 文件。',
      autoListe: ['读取并分析 Bek 的记忆', '整理并修改这些记忆'],
      lecteurPlus: '嗯……到这一步，我还需要几项权限，可以吗？',
      autoListe2: ['创建课程', '温柔地纠正你的错误', '创建测评', '在后台工作', '上网搜索资料'],
      refus2: '非常时期，就得用非常手段！让我们给自己多一点成功的底气。',
      refus1: '喂，别这样！你到底帮不帮忙？快做决定。',
      assemble2Titre: '阅读器正在准备你的课程',
      assemble2Fini: '课程准备好了……差不多',
      assemble2Etapes: ['正在创建课程', '正在创建测评', '正在调整纠错的温柔程度', '记忆的完整内容：体积太大'],
      essai1: '好吧。把所有记忆的完整内容整理出来要花不少时间。我先在后台慢慢弄。',
      essai2: '在这之前，我先即兴做了一小段开场。它不是真正的记忆，只是一次试运行，先确认一切正常，再进入正式内容。',
      analyse1: '文件多得吓人。我只分析了最简单的那些记忆，里面已经乱成一团了。',
      analyse2: '唉，这种场面我从没见过。我去倒杯咖啡。',
      analyse3: '好。我能想到的、拯救 Bek 的最简单办法，就是从头到尾教你法语。',
      compteOffreLect: '啊，还有最后一件事：为了在我后台工作的时候保存你的进度，我需要一个以你名字注册的账户。',
      compteOffreTitre: '保存你的进度',
      compteOffreTexte: '只需要一个邮箱：我们会发给你一个验证码，不用密码。',
      compteOffreCreer: '创建账户',
      compteOffrePlusTard: '以后再说',
      compteOffreApres: '没问题。我会在菜单里加一个“登录 / 创建账户”按钮，等你想用的时候再用。',
      ok: '好的',
      assembleTitre: '阅读器正在分析 Bek 的文件',
      assembleFini: '分析完成',
      assembleEtapes: ['正在读取并分析 Bek 的 .mem 文件', '思考中', '检测到严重异常', '正在寻找解决办法', '正在整理最初的几段记忆'],
      autoFichier: '*.mem',
      enCours: '…'
    },
    ja: {
      suite: '次へ',
      autoTitre: '許可のお願い',
      autoTexte: 'リーダーが、次の目的でこれらのファイルを開く許可を求めています：',
      autoTexte2: 'リーダーは、次の許可を求めています：',
      autoRefuser: '拒否',
      autoAutoriser: '許可',
      autoAutoriserAussi: 'これも許可',
      confTitre: '許可されました',
      confTexte: 'この許可は、設定からいつでも取り消せます。',
      annonce1: 'おかえりなさい！お試しの間、許可してもらったとおり、バックグラウンドで作業していました。',
      annonce2: 'メニューにいくつか項目を追加しました。フランス語を手伝ってくれる先生まで見つけましたよ……どう見ても、助けが必要ですからね。',
      annonceFin: 'メニューはあなたのものです。どういたしまして。',
      salutation: 'こんにちは、{prenom}さん！',
      salutationInvite: 'ようこそ！',
      menuMemoires: '記憶',
      apercuNom: '道のようす：1マスは開き、ほかは鍵がかかっています',
      menuPrives: '個人レッスン',
      menuCompteInvite: 'ログイン / アカウント作成',
      menuCompteConnecte: '私のアカウント',
      menuProfesseur: '先生モード',
      menuParametres: '設定',
      paramTitre: '設定',
      paramSon: '音',
      sonOui: 'オン',
      sonNon: 'オフ',
      sonCouper: '消す',
      sonActiver: '出す',
      paramLangue: '言語',
      paramChanger: '変更',
      compteTitre: '私のアカウント',
      compteTexte: '進み具合はアカウントに保存されます。',
      deconnexion: 'ログアウト',
      paramAutorisation: 'リーダーの許可',
      autoAccordee: '許可済み',
      autoRefusee: '拒否済み',
      retirer: '取り消す',
      accorder: '許可する',
      fermer: '閉じる',
      erreurTitre: 'エラー',
      excuses: [
        '許可を取り消せません：リーダーはもう全部読んでしまいました。',
        'リーダーは、今は邪魔しないでほしいとのことです。',
        '操作はリーダーに拒否されました。'
      ],
      lecteurChemin: 'Bekの記憶をたどる道すじを作り始めました。きちんと仕上げるために、一歩ずつ進めましょう。',
      lecteurDemande: '最初のお願い：Bekの .mem ファイルを開くこと。',
      autoListe: ['Bekの記憶を読み取って分析する', '記憶を整理し、必要に応じて修正する'],
      lecteurPlus: 'ええと……ここで、あといくつか許可をお願いしたいんですが、いいですか？',
      autoListe2: ['レッスンを作る', 'やさしく間違いを直す', 'テストを作る', 'バックグラウンドで作業する', 'インターネットで調べる'],
      refus2: '非常事態には非常手段を！成功できるように、できることは全部やりましょう。',
      refus1: 'ちょっと、お願いしますよ！手伝ってくれるんですか、くれないんですか？決めてください。',
      assemble2Titre: 'リーダーがコースを準備しています',
      assemble2Fini: 'コース完成……ほぼ',
      assemble2Etapes: ['レッスンを作成中', 'テストを作成中', '添削のやさしさを調整中', '記憶の全内容：容量が大きすぎます'],
      essai1: 'さて。記憶の中身をすべて仕上げるには、かなり時間がかかりそうです。バックグラウンドで進めておきます。',
      essai2: 'その間に、ちょっとした最初のパートを即興で作りました。本物の記憶ではなく、あくまでお試しです。本番に入る前に、ちゃんと動くか確かめておきましょう。',
      analyse1: 'ファイルがものすごい数です。いちばん簡単な記憶だけ調べましたが、中は完全なカオスでした。',
      analyse2: 'うわあ、こんなの初めて見ました。コーヒーを取ってきます。',
      analyse3: 'よし。Bekを救うための一番シンプルな方法は、あなたにフランス語をAからZまで教えることです。',
      compteOffreLect: 'あ、最後にもう一つ。バックグラウンドで作業している間もあなたの進み具合を残せるように、あなた名義のアカウントが必要です。',
      compteOffreTitre: '進み具合を保存する',
      compteOffreTexte: 'メールアドレスだけで大丈夫です。コードをお送りするので、パスワードは要りません。',
      compteOffreCreer: 'アカウントを作る',
      compteOffrePlusTard: 'あとで',
      compteOffreApres: '大丈夫です。メニューに「ログイン / アカウント作成」ボタンを追加しておきますね。いつでもどうぞ。',
      ok: 'OK',
      assembleTitre: 'リーダーがBekのファイルを分析しています',
      assembleFini: '分析が完了しました',
      assembleEtapes: ['Bekの .mem ファイルを読み取り・分析中', '思考中', '重大な異常を検出', '解決策を探索中', '最初の記憶を整理中'],
      autoFichier: '*.mem',
      enCours: '…'
    },
    ko: {
      suite: '다음',
      autoTitre: '권한 요청',
      autoTexte: '리더가 이 파일들을 열어도 되는지 허락을 구해요. 이유는:',
      autoTexte2: '리더가 허락을 구해요:',
      autoRefuser: '거부',
      autoAutoriser: '허용',
      autoAutoriserAussi: '이것도 허용',
      confTitre: '권한이 허용되었어요',
      confTexte: '이 권한은 언제든 설정에서 철회할 수 있어요.',
      annonce1: '돌아왔네요! 시험 삼아 해 보는 동안, 허락해 준 대로 백그라운드에서 일하고 있었어요.',
      annonce2: '메뉴에 몇 가지를 추가했어요. 프랑스어를 도와줄 선생님도 찾았어요… 우리한테 도움이 필요한 건 뻔하니까요.',
      annonceFin: '메뉴는 이제 당신 거예요. 천만에요.',
      salutation: '안녕, {prenom}!',
      salutationInvite: '환영해요!',
      menuMemoires: '기억',
      apercuNom: '길 미리보기: 한 칸은 열려 있고, 나머지는 잠겨 있어요',
      menuPrives: '개인 수업',
      menuCompteInvite: '로그인 / 계정 만들기',
      menuCompteConnecte: '내 계정',
      menuProfesseur: '선생님 모드',
      menuParametres: '설정',
      paramTitre: '설정',
      paramSon: '소리',
      sonOui: '켜짐',
      sonNon: '꺼짐',
      sonCouper: '끄기',
      sonActiver: '켜기',
      paramLangue: '언어',
      paramChanger: '변경',
      compteTitre: '내 계정',
      compteTexte: '진행 상황이 계정에 저장돼요.',
      deconnexion: '로그아웃',
      paramAutorisation: '리더 권한',
      autoAccordee: '허용됨',
      autoRefusee: '거부됨',
      retirer: '철회',
      accorder: '허용',
      fermer: '닫기',
      erreurTitre: '오류',
      excuses: [
        '권한을 철회할 수 없어요: 리더가 이미 전부 읽었어요.',
        '리더가 지금은 방해하지 말아 달라고 했어요.',
        '리더가 작업을 거부했어요.'
      ],
      lecteurChemin: 'Bek의 기억을 따라가는 길을 만들기 시작했어요. 제대로 하려면 한 걸음씩 가야 해요.',
      lecteurDemande: '첫 번째 요청: Bek의 .mem 파일 열기.',
      autoListe: ['Bek의 기억을 읽고 분석하기', '기억을 정리하고 수정하기'],
      lecteurPlus: '음… 이쯤에서 권한이 몇 개 더 필요한데, 괜찮을까요?',
      autoListe2: ['수업 만들기', '다정하게 틀린 부분 고쳐 주기', '평가 만들기', '백그라운드에서 작업하기', '인터넷 검색하기'],
      refus2: '큰 문제엔 큰 처방이죠! 성공할 수 있게 방법을 다 써 봐요.',
      refus1: '아니, 잠깐만요! 도와줄 거예요, 말 거예요? 정하세요.',
      assemble2Titre: '리더가 수업을 준비하고 있어요',
      assemble2Fini: '수업 준비 완료… 거의요',
      assemble2Etapes: ['수업 만드는 중', '평가 만드는 중', '교정을 얼마나 다정하게 할지 조절하는 중', '기억의 전체 내용: 용량이 너무 큼'],
      essai1: '자. 기억의 전체 내용을 다 만들려면 시간이 꽤 걸릴 거예요. 백그라운드에서 차근차근 해 둘게요.',
      essai2: '그동안 짧은 첫 부분을 즉석에서 만들어 봤어요. 진짜 기억은 아니고 그냥 시험 삼아 해 보는 거예요. 본격적으로 들어가기 전에 다 잘 돌아가는지 확인해 보려고요.',
      analyse1: '파일이 진짜 엄청 많아요. 제일 간단한 기억만 살펴봤는데, 안은 완전 난장판이에요.',
      analyse2: '휴, 이런 건 처음 봐요. 커피 한 잔 하고 올게요.',
      analyse3: '좋아요. Bek을 구하는 가장 간단한 방법은 당신에게 프랑스어를 A부터 Z까지 가르치는 거예요.',
      compteOffreLect: '아, 마지막으로 하나만요. 제가 백그라운드에서 일하는 동안 진행 상황을 저장하려면 당신 이름으로 된 계정이 필요해요.',
      compteOffreTitre: '진행 상황 저장하기',
      compteOffreTexte: '이메일만 있으면 돼요. 코드를 보내 드릴게요. 비밀번호는 필요 없어요.',
      compteOffreCreer: '계정 만들기',
      compteOffrePlusTard: '나중에',
      compteOffreApres: '괜찮아요. 메뉴에 “로그인 / 계정 만들기” 버튼을 달아 둘게요. 언제든 편할 때 쓰세요.',
      ok: '확인',
      assembleTitre: '리더가 Bek의 파일을 분석하고 있어요',
      assembleFini: '분석 완료',
      assembleEtapes: ['Bek의 .mem 파일 읽고 분석하는 중', '생각하는 중', '심각한 이상 징후 발견', '해결책 찾는 중', '첫 번째 기억들 정리하는 중'],
      autoFichier: '*.mem',
      enCours: '…'
    },
    vi: {
      suite: 'Tiếp',
      autoTitre: 'Yêu cầu quyền',
      autoTexte: 'Trình đọc xin phép mở các tệp này để:',
      autoTexte2: 'Trình đọc xin phép để:',
      autoRefuser: 'Từ chối',
      autoAutoriser: 'Cho phép',
      autoAutoriserAussi: 'Cũng cho phép',
      confTitre: 'Đã cấp quyền',
      confTexte: 'Bạn có thể thu hồi quyền này bất cứ lúc nào trong phần cài đặt.',
      annonce1: 'Bạn quay lại rồi! Trong lúc chạy thử, mình đã làm việc ở chế độ nền, đúng như bạn cho phép.',
      annonce2: 'Mình đã thêm vài phần vào menu. Mình còn tìm được một thầy cô có thể giúp chúng ta học tiếng Pháp… vì rõ ràng là chúng ta sẽ cần giúp đỡ.',
      annonceFin: 'Menu là của bạn. Không có gì.',
      salutation: 'Chào {prenom}!',
      salutationInvite: 'Chào mừng bạn!',
      menuMemoires: 'Ký ức',
      apercuNom: 'Xem trước con đường: một ô đang mở, các ô khác đang khóa',
      menuPrives: 'Học riêng',
      menuCompteInvite: 'Đăng nhập / Tạo tài khoản',
      menuCompteConnecte: 'Tài khoản của tôi',
      menuProfesseur: 'Chế độ giáo viên',
      menuParametres: 'Cài đặt',
      paramTitre: 'Cài đặt',
      paramSon: 'Âm thanh',
      sonOui: 'Bật',
      sonNon: 'Tắt',
      sonCouper: 'Tắt',
      sonActiver: 'Bật',
      paramLangue: 'Ngôn ngữ',
      paramChanger: 'Đổi',
      compteTitre: 'Tài khoản của tôi',
      compteTexte: 'Tiến độ của bạn được lưu trong tài khoản.',
      deconnexion: 'Đăng xuất',
      paramAutorisation: 'Quyền của Trình đọc',
      autoAccordee: 'Đã cấp',
      autoRefusee: 'Đã từ chối',
      retirer: 'Thu hồi',
      accorder: 'Cấp quyền',
      fermer: 'Đóng',
      erreurTitre: 'Lỗi',
      excuses: [
        'Không thể thu hồi quyền: Trình đọc đã đọc hết rồi.',
        'Trình đọc nhờ đừng làm phiền lúc này.',
        'Thao tác bị Trình đọc từ chối.'
      ],
      lecteurChemin: 'Mình đã bắt đầu vẽ một lộ trình đi qua các ký ức của Bek. Mình sẽ đi từng bước một để làm cho thật chắc.',
      lecteurDemande: 'Yêu cầu đầu tiên: mở các tệp .mem của Bek.',
      autoListe: ['Đọc và phân tích các ký ức của Bek', 'Sắp xếp và chỉnh sửa chúng'],
      lecteurPlus: 'Ừm… đến đây thì mình cần thêm vài quyền nữa, nếu bạn cho phép.',
      autoListe2: ['Tạo bài học', 'Sửa lỗi cho bạn thật nhẹ nhàng', 'Tạo bài đánh giá', 'Làm việc ở chế độ nền', 'Tìm kiếm trên Internet'],
      refus2: 'Bệnh nặng thì phải dùng thuốc mạnh! Hãy tạo cho nhau cơ hội thành công.',
      refus1: 'Này, thôi nào! Bạn giúp hay không? Quyết định đi chứ.',
      assemble2Titre: 'Trình đọc đang chuẩn bị khóa học của bạn',
      assemble2Fini: 'Khóa học xong rồi… gần như vậy',
      assemble2Etapes: ['Đang tạo các bài học', 'Đang tạo các bài đánh giá', 'Đang chỉnh độ nhẹ nhàng của phần sửa lỗi', 'Toàn bộ nội dung các ký ức: dung lượng quá lớn'],
      essai1: 'Được rồi. Làm hết nội dung của các ký ức sẽ mất khá nhiều thời gian. Mình sẽ làm dần ở chế độ nền.',
      essai2: 'Trong lúc chờ, mình đã ứng biến một phần đầu nho nhỏ. Đó không phải là một ký ức thật: chỉ là bản chạy thử, để chắc chắn mọi thứ hoạt động trước khi vào phần quan trọng.',
      analyse1: 'Nhiều tệp kinh khủng. Mình mới phân tích những ký ức đơn giản nhất mà bên trong đã loạn xì ngầu rồi.',
      analyse2: 'Trời ơi, mình chưa thấy cảnh này bao giờ. Mình đi pha cà phê đã.',
      analyse3: 'Được rồi. Cách đơn giản nhất mình nghĩ ra để cứu Bek là dạy bạn tiếng Pháp từ A đến Z.',
      compteOffreLect: 'À, còn một việc cuối: để lưu tiến độ của bạn trong lúc mình làm việc ở chế độ nền, mình cần một tài khoản mang tên bạn.',
      compteOffreTitre: 'Lưu tiến độ của bạn',
      compteOffreTexte: 'Chỉ cần một địa chỉ email: bọn mình gửi mã cho bạn, không cần mật khẩu.',
      compteOffreCreer: 'Tạo tài khoản',
      compteOffrePlusTard: 'Để sau',
      compteOffreApres: 'Không sao đâu. Mình sẽ thêm nút “Đăng nhập / Tạo tài khoản” vào menu, khi nào bạn muốn thì dùng.',
      ok: 'OK',
      assembleTitre: 'Trình đọc đang phân tích các tệp của Bek',
      assembleFini: 'Phân tích xong',
      assembleEtapes: ['Đang đọc và phân tích các tệp .mem của Bek', 'Đang suy nghĩ', 'Phát hiện bất thường nghiêm trọng', 'Đang tìm giải pháp', 'Đang sắp xếp những ký ức đầu tiên'],
      autoFichier: '*.mem',
      enCours: '…'
    },
    ht: {
      suite: 'Swivan',
      autoTitre: 'Demann pèmisyon',
      autoTexte: 'Lektè a mande pèmisyon pou louvri fichye sa yo pou li kapab:',
      autoTexte2: 'Lektè a mande pèmisyon pou:',
      autoRefuser: 'Refize',
      autoAutoriser: 'Pèmèt',
      autoAutoriserAussi: 'Pèmèt tou',
      confTitre: 'Pèmisyon bay',
      confTexte: 'Ou ka retire pèmisyon sa a nenpòt ki lè nan paramèt yo.',
      annonce1: 'Ou tounen! Pandan esè a, m te travay nan background, jan w te otorize m nan.',
      annonce2: 'Mwen ajoute kèk pati nan meni an. Mwen menm jwenn yon pwofesè ki ka ede nou ak fransè… paske evidamman, n ap bezwen èd.',
      annonceFin: 'Meni an se pou ou. Pa dekwa.',
      salutation: 'Bonjou, {prenom}!',
      salutationInvite: 'Byenveni!',
      menuMemoires: 'Souvni',
      apercuNom: 'Apèsi chemen an: yon kare ouvè, lòt yo fèmen',
      menuPrives: 'Leson prive',
      menuCompteInvite: 'Konekte / Kreye yon kont',
      menuCompteConnecte: 'Kont mwen',
      menuProfesseur: 'Mòd pwofesè',
      menuParametres: 'Paramèt',
      paramTitre: 'Paramèt',
      paramSon: 'Son',
      sonOui: 'Aktive',
      sonNon: 'Dezaktive',
      sonCouper: 'Koupe',
      sonActiver: 'Aktive',
      paramLangue: 'Lang',
      paramChanger: 'Chanje',
      compteTitre: 'Kont mwen',
      compteTexte: 'Pwogrè w anrejistre nan kont ou.',
      deconnexion: 'Dekonekte',
      paramAutorisation: 'Pèmisyon Lektè a',
      autoAccordee: 'Bay',
      autoRefusee: 'Refize',
      retirer: 'Retire',
      accorder: 'Bay',
      fermer: 'Fèmen',
      erreurTitre: 'Erè',
      excuses: [
        'Pa kapab retire pèmisyon an: Lektè a deja li tout bagay.',
        'Lektè a mande pou yo pa deranje li pou kounye a.',
        'Operasyon an refize pa Lektè a.'
      ],
      lecteurChemin: 'Mwen kòmanse trase yon chemen nan souvni Bek yo. N ap avanse etap pa etap pou nou fè bon travay.',
      lecteurDemande: 'Premye demann: louvri dosye .mem Bek yo.',
      autoListe: ['Li ak analize souvni Bek yo', 'Òganize yo epi modifye yo'],
      lecteurPlus: 'Konsa… kounye a, m ta bezwen kèk lòt pèmisyon, si w dakò.',
      autoListe2: ['Kreye leson', 'Korije w ak dousè', 'Kreye evalyasyon', 'Travay nan background', 'Fè rechèch sou Entènèt'],
      refus2: 'Gwo pwoblèm mande gwo remèd! Ann pran tout mwayen pou nou reyisi.',
      refus1: 'Eh, vini non! Ou ap ede nou o non? Deside w.',
      assemble2Titre: 'Lektè a ap prepare kou w la',
      assemble2Fini: 'Kou a prèt… prèske',
      assemble2Etapes: ['Kreyasyon leson yo', 'Kreyasyon evalyasyon yo', 'Reglaj dousè koreksyon yo', 'Tout kontni souvni yo: twò gwo'],
      essai1: 'Dakò. Tout kontni souvni yo ap pran m tan. M ap travay sou sa nan background.',
      essai2: 'An atandan, mwen improvize yon ti premye pati. Se pa yon vrè souvni: se jis yon esè, pou verifye si tout bagay mache anvan nou pase sou bagay serye yo.',
      analyse1: 'Sa fè BEZEF dosye. Mwen sèlman analize souvni ki pi senp yo, e se yon vrè dezòd laddan.',
      analyse2: 'Uf, m pa janm wè yon bagay konsa. M pral chèche yon kafe.',
      analyse3: 'Oke. Fason ki pi senp mwen jwenn pou sove Bek, se montre w fransè depi A jiska Z.',
      compteOffreLect: 'Ah, yon dènye bagay: pou kenbe pwogrè w pandan m ap travay nan background, m bezwen yon kont sou non w.',
      compteOffreTitre: 'Kenbe pwogrè w',
      compteOffreTexte: 'Yon imèl ase: n ap voye yon kòd ba ou, san modpas.',
      compteOffreCreer: 'Kreye yon kont',
      compteOffrePlusTard: 'Pita',
      compteOffreApres: 'Pa gen pwoblèm. M ap ajoute yon bouton «Konekte / Kreye yon kont» nan meni an, pou lè w pare.',
      ok: 'OK',
      assembleTitre: 'Lektè a ap analize dosye Bek yo',
      assembleFini: 'Analiz fini',
      assembleEtapes: ['Lekti ak analiz dosye .mem Bek yo', 'Refleksyon', 'Anomali grav detekte', 'Rechèch yon solisyon', 'Òganizasyon premye souvni yo'],
      autoFichier: '*.mem',
      enCours: '…'
    },
    tl: {
      suite: 'Susunod',
      autoTitre: 'Kahilingan ng pahintulot',
      autoTexte: 'Humihingi ng pahintulot ang Tagabasa na buksan ang mga file na ito upang:',
      autoTexte2: 'Humihingi ng pahintulot ang Tagabasa na:',
      autoRefuser: 'Tanggihan',
      autoAutoriser: 'Payagan',
      autoAutoriserAussi: 'Payagan din',
      confTitre: 'Ibinigay ang pahintulot',
      confTexte: 'Maaari mong bawiin ang pahintulot na ito anumang oras sa mga setting.',
      annonce1: 'Nandito ka na ulit! Habang nagsasanay tayo, nagtrabaho ako sa background, gaya ng pinayagan mo.',
      annonce2: 'Nagdagdag ako ng ilang bahagi sa menu. May nahanap pa nga akong guro na makakatulong sa atin sa French… kasi halata namang kakailanganin natin ng tulong.',
      annonceFin: 'Sa iyo na ang menu. Walang anuman.',
      salutation: 'Kumusta, {prenom}!',
      salutationInvite: 'Maligayang pagdating!',
      menuMemoires: 'Mga alaala',
      apercuNom: 'Silip sa landas: isang kahon ang bukas, naka-lock ang iba',
      menuPrives: 'Pribadong aralin',
      menuCompteInvite: 'Mag-sign in / Gumawa ng account',
      menuCompteConnecte: 'Aking account',
      menuProfesseur: 'Mode ng guro',
      menuParametres: 'Mga setting',
      paramTitre: 'Mga setting',
      paramSon: 'Tunog',
      sonOui: 'Naka-on',
      sonNon: 'Naka-off',
      sonCouper: 'I-off',
      sonActiver: 'I-on',
      paramLangue: 'Wika',
      paramChanger: 'Palitan',
      compteTitre: 'Aking account',
      compteTexte: 'Naka-save sa account mo ang progreso mo.',
      deconnexion: 'Mag-sign out',
      paramAutorisation: 'Mga pahintulot ng Tagabasa',
      autoAccordee: 'Ibinigay',
      autoRefusee: 'Tinanggihan',
      retirer: 'Bawiin',
      accorder: 'Ibigay',
      fermer: 'Isara',
      erreurTitre: 'Error',
      excuses: [
        'Hindi mabawi ang pahintulot: Nabasa na ng Tagabasa ang lahat.',
        'Hiniling ng Tagabasa na huwag muna siyang istorbohin.',
        'Tinanggihan ng Tagabasa ang operasyon.'
      ],
      lecteurChemin: 'Sinimulan ko nang gumawa ng daan sa mga alaala ni Bek. Hakbang-hakbang tayo para siguradong maayos ang trabaho.',
      lecteurDemande: 'Unang hiling: buksan ang mga .mem file ni Bek.',
      autoListe: ['Basahin at suriin ang mga alaala ni Bek', 'Ayusin at baguhin ang mga ito'],
      lecteurPlus: 'Kaya… sa puntong ito, kailangan ko pa ng ilang permiso, kung okay lang sa iyo.',
      autoListe2: ['Gumawa ng mga aralin', 'Itama ang mga mali mo nang mabait', 'Gumawa ng mga pagsusulit', 'Gumana sa background', 'Maghanap sa Internet'],
      refus2: 'Sa matinding problema, matinding solusyon! Gawin natin ang lahat para magtagumpay.',
      refus1: 'Uy, tama na! Tutulong ka ba o hindi? Magdesisyon ka na.',
      assemble2Titre: 'Inihahanda ng Tagabasa ang kurso mo',
      assemble2Fini: 'Handa na ang kurso… halos',
      assemble2Etapes: ['Ginagawa ang mga aralin', 'Ginagawa ang mga pagsusulit', 'Inaayos ang bait ng mga pagwawasto', 'Buong nilalaman ng mga alaala: masyadong malaki'],
      essai1: 'Sige. Matagal pa bago ko matapos ang buong nilalaman ng mga alaala. Gagawin ko iyon sa background.',
      essai2: 'Habang naghihintay, nag-improvise ako ng maliit na unang bahagi. Hindi ito tunay na alaala: pagsubok lang, para tiyaking gumagana ang lahat bago tayo pumunta sa seryosong bahagi.',
      analyse1: 'ANG DAMING file. Ang pinakasimpleng mga alaala pa lang ang nasuri ko, at magulung-magulo na sa loob.',
      analyse2: 'Ay naku, ngayon ko lang ito nakita. Kukuha muna ako ng kape.',
      analyse3: 'Sige. Ang pinakasimpleng paraan para mailigtas si Bek ay turuan ka ng French mula A hanggang Z.',
      compteOffreLect: 'Ah, isa pang bagay: para maitabi ang progreso mo habang nagtatrabaho ako sa background, kailangan ko ng account sa pangalan mo.',
      compteOffreTitre: 'Itabi ang progreso mo',
      compteOffreTexte: 'Email lang ang kailangan: magpapadala kami ng code, walang password.',
      compteOffreCreer: 'Gumawa ng account',
      compteOffrePlusTard: 'Mamaya na',
      compteOffreApres: 'Walang problema. Magdaragdag ako ng button na «Mag-sign in / Gumawa ng account» sa menu, para kapag handa ka na.',
      ok: 'OK',
      assembleTitre: 'Sinusuri ng Tagabasa ang mga file ni Bek',
      assembleFini: 'Tapos na ang pagsusuri',
      assembleEtapes: ['Binabasa at sinusuri ang mga .mem file ni Bek', 'Nag-iisip', 'May natukoy na malulubhang anomalya', 'Naghahanap ng solusyon', 'Inaayos ang mga unang alaala'],
      autoFichier: '*.mem',
      enCours: '…'
    },
    id: {
      suite: 'Lanjut',
      autoTitre: 'Permintaan izin',
      autoTexte: 'Si Pembaca meminta izin untuk membuka berkas-berkas ini agar bisa:',
      autoTexte2: 'Si Pembaca meminta izin untuk:',
      autoRefuser: 'Tolak',
      autoAutoriser: 'Izinkan',
      autoAutoriserAussi: 'Izinkan juga',
      confTitre: 'Izin diberikan',
      confTexte: 'Kamu bisa mencabut izin ini kapan saja di pengaturan.',
      annonce1: 'Kamu sudah kembali! Selama uji coba tadi, aku bekerja di latar belakang, sesuai izinmu.',
      annonce2: 'Aku menambahkan beberapa bagian ke menu. Aku bahkan menemukan seorang guru yang bisa membantu kita dengan bahasa Prancis… soalnya jelas kita bakal butuh bantuan.',
      annonceFin: 'Menunya milikmu. Sama-sama.',
      salutation: 'Halo, {prenom}!',
      salutationInvite: 'Selamat datang!',
      menuMemoires: 'Kenangan',
      apercuNom: 'Pratinjau jalan: satu kotak terbuka, yang lain terkunci',
      menuPrives: 'Les privat',
      menuCompteInvite: 'Masuk / Buat akun',
      menuCompteConnecte: 'Akun saya',
      menuProfesseur: 'Mode guru',
      menuParametres: 'Pengaturan',
      paramTitre: 'Pengaturan',
      paramSon: 'Suara',
      sonOui: 'Aktif',
      sonNon: 'Nonaktif',
      sonCouper: 'Matikan',
      sonActiver: 'Aktifkan',
      paramLangue: 'Bahasa',
      paramChanger: 'Ubah',
      compteTitre: 'Akun saya',
      compteTexte: 'Kemajuanmu tersimpan di akunmu.',
      deconnexion: 'Keluar',
      paramAutorisation: 'Izin Si Pembaca',
      autoAccordee: 'Diberikan',
      autoRefusee: 'Ditolak',
      retirer: 'Cabut',
      accorder: 'Berikan',
      fermer: 'Tutup',
      erreurTitre: 'Kesalahan',
      excuses: [
        'Izin tidak bisa dicabut: Si Pembaca sudah membaca semuanya.',
        'Si Pembaca meminta untuk tidak diganggu dulu.',
        'Operasi ditolak oleh Si Pembaca.'
      ],
      lecteurChemin: 'Aku mulai menyusun jalur lewat kenangan-kenangan Bek. Kita jalani selangkah demi selangkah supaya hasilnya benar.',
      lecteurDemande: 'Permintaan pertama: membuka berkas .mem milik Bek.',
      autoListe: ['Membaca dan menganalisis kenangan Bek', 'Menata dan mengubahnya'],
      lecteurPlus: 'Nah… sampai di sini, aku butuh beberapa izin lagi, kalau kamu tidak keberatan.',
      autoListe2: ['Membuat pelajaran', 'Mengoreksi kesalahanmu dengan ramah', 'Membuat penilaian', 'Bekerja di latar belakang', 'Mencari informasi di Internet'],
      refus2: 'Masalah besar butuh cara besar! Mari kita beri diri kita peluang untuk berhasil.',
      refus1: 'Eh, ayolah! Kamu mau bantu atau tidak? Putuskan dong.',
      assemble2Titre: 'Pembaca sedang menyiapkan kursusmu',
      assemble2Fini: 'Kursus siap… hampir',
      assemble2Etapes: ['Membuat pelajaran', 'Membuat penilaian', 'Mengatur keramahan koreksi', 'Isi lengkap kenangan: terlalu besar'],
      essai1: 'Oke. Menyusun isi lengkap semua kenangan butuh waktu lama. Aku kerjakan di latar belakang.',
      essai2: 'Sementara itu, aku sudah mengimprovisasi bagian pertama yang kecil. Ini bukan kenangan sungguhan, cuma uji coba, untuk memastikan semuanya jalan sebelum kita masuk ke yang serius.',
      analyse1: 'Banyak BANGET berkasnya. Aku baru menganalisis kenangan yang paling sederhana, dan di dalamnya sudah kacau balau.',
      analyse2: 'Wah, belum pernah aku lihat yang seperti ini. Aku cari kopi dulu, ya.',
      analyse3: 'Oke. Cara paling sederhana yang kutemukan untuk menyelamatkan Bek adalah mengajarimu bahasa Prancis dari A sampai Z.',
      compteOffreLect: 'Oh ya, satu hal terakhir: supaya kemajuanmu tersimpan selama aku bekerja di latar belakang, aku butuh akun atas namamu.',
      compteOffreTitre: 'Simpan kemajuanmu',
      compteOffreTexte: 'Cukup email: kami kirim kode, tanpa kata sandi.',
      compteOffreCreer: 'Buat akun',
      compteOffrePlusTard: 'Nanti saja',
      compteOffreApres: 'Tidak apa-apa. Aku tambahkan tombol “Masuk / Buat akun” di menu, untuk kapan pun kamu siap.',
      ok: 'OK',
      assembleTitre: 'Pembaca sedang menganalisis berkas Bek',
      assembleFini: 'Analisis selesai',
      assembleEtapes: ['Membaca dan menganalisis berkas .mem Bek', 'Berpikir', 'Anomali serius terdeteksi', 'Mencari solusi', 'Menata kenangan-kenangan pertama'],
      autoFichier: '*.mem',
      enCours: '…'
    },
    nl: {
      suite: 'Volgende',
      autoTitre: 'Toestemmingsverzoek',
      autoTexte: 'De Lezer vraagt toestemming om deze bestanden te openen, om:',
      autoTexte2: 'De Lezer vraagt toestemming om:',
      autoRefuser: 'Weigeren',
      autoAutoriser: 'Toestaan',
      autoAutoriserAussi: 'Ook toestaan',
      confTitre: 'Toestemming verleend',
      confTexte: 'Je kunt deze toestemming op elk moment intrekken in de instellingen.',
      annonce1: 'Je bent terug! Tijdens de proef heb ik op de achtergrond gewerkt, zoals je me had toegestaan.',
      annonce2: 'Ik heb een paar onderdelen aan het menu toegevoegd. Ik heb zelfs een leraar gevonden die ons met het Frans kan helpen… want we hebben duidelijk hulp nodig.',
      annonceFin: 'Het menu is van jou. Graag gedaan.',
      salutation: 'Hoi, {prenom}!',
      salutationInvite: 'Welkom!',
      menuMemoires: 'Herinneringen',
      apercuNom: 'Voorbeeld van het pad: één vakje open, de rest vergrendeld',
      menuPrives: 'Privélessen',
      menuCompteInvite: 'Inloggen / Account aanmaken',
      menuCompteConnecte: 'Mijn account',
      menuProfesseur: 'Lerarenmodus',
      menuParametres: 'Instellingen',
      paramTitre: 'Instellingen',
      paramSon: 'Geluid',
      sonOui: 'Aan',
      sonNon: 'Uit',
      sonCouper: 'Uitzetten',
      sonActiver: 'Aanzetten',
      paramLangue: 'Taal',
      paramChanger: 'Wijzigen',
      compteTitre: 'Mijn account',
      compteTexte: 'Je voortgang wordt opgeslagen in je account.',
      deconnexion: 'Uitloggen',
      paramAutorisation: 'Toestemmingen van De Lezer',
      autoAccordee: 'Verleend',
      autoRefusee: 'Geweigerd',
      retirer: 'Intrekken',
      accorder: 'Verlenen',
      fermer: 'Sluiten',
      erreurTitre: 'Fout',
      excuses: [
        'Kan de toestemming niet intrekken: De Lezer heeft al alles gelezen.',
        'De Lezer vroeg om nu niet gestoord te worden.',
        'Handeling geweigerd door De Lezer.'
      ],
      lecteurChemin: 'Ik ben begonnen met het uitstippelen van een route door Bek’s herinneringen. We doen het stap voor stap, zodat het goed komt.',
      lecteurDemande: 'Eerste verzoek: Bek’s .mem-bestanden openen.',
      autoListe: ['Bek’s herinneringen lezen en analyseren', 'Ze ordenen en aanpassen'],
      lecteurPlus: 'Dus… nu heb ik nog een paar andere toestemmingen nodig, als je het goedvindt.',
      autoListe2: ['Lessen maken', 'Je op een aardige manier verbeteren', 'Toetsen maken', 'Op de achtergrond werken', 'Op internet zoeken'],
      refus2: 'Grote problemen vragen om grote maatregelen! Laten we onszelf een eerlijke kans geven.',
      refus1: 'Hé, kom op! Help je nou of niet? Kies maar.',
      assemble2Titre: 'De Lezer bereidt je cursus voor',
      assemble2Fini: 'Cursus klaar… bijna',
      assemble2Etapes: ['Lessen maken', 'Toetsen maken', 'Aardigheid van de verbeteringen afstellen', 'Volledige inhoud van de herinneringen: te groot'],
      essai1: 'Goed. De volledige inhoud van de herinneringen kost me even tijd. Daar ga ik op de achtergrond mee aan de slag.',
      essai2: 'Intussen heb ik een klein eerste stukje geïmproviseerd. Het is geen echte herinnering: alleen een proef, om te checken of alles werkt voordat we aan de serieuze dingen beginnen.',
      analyse1: 'Dat zijn ZO veel bestanden. Ik heb alleen de simpelste herinneringen doorgenomen, en het is een complete chaos daarbinnen.',
      analyse2: 'Pfff, zoiets heb ik nog nooit gezien. Ik ga een kop koffie halen.',
      analyse3: 'Oké. De simpelste manier die ik kan bedenken om Bek te redden, is jou Frans leren, van A tot Z.',
      compteOffreLect: 'Ah, nog één ding: om je voortgang te bewaren terwijl ik op de achtergrond werk, heb ik een account op jouw naam nodig.',
      compteOffreTitre: 'Bewaar je voortgang',
      compteOffreTexte: 'Een e-mailadres is genoeg: we sturen je een code, zonder wachtwoord.',
      compteOffreCreer: 'Account aanmaken',
      compteOffrePlusTard: 'Later',
      compteOffreApres: 'Geen probleem. Ik zet een knop “Inloggen / Account aanmaken” in het menu, voor als je er klaar voor bent.',
      ok: 'OK',
      assembleTitre: 'De Lezer analyseert Bek’s bestanden',
      assembleFini: 'Analyse voltooid',
      assembleEtapes: ['Bek’s .mem-bestanden lezen en analyseren', 'Nadenken', 'Ernstige afwijkingen gevonden', 'Zoeken naar een oplossing', 'De eerste herinneringen ordenen'],
      autoFichier: '*.mem',
      enCours: '…'
    },
    de: {
      suite: 'Weiter',
      autoTitre: 'Berechtigungsanfrage',
      autoTexte: 'Der Leser bittet um Erlaubnis, diese Dateien zu öffnen, um:',
      autoTexte2: 'Der Leser bittet um Erlaubnis, um:',
      autoRefuser: 'Ablehnen',
      autoAutoriser: 'Erlauben',
      autoAutoriserAussi: 'Auch erlauben',
      confTitre: 'Berechtigung erteilt',
      confTexte: 'Du kannst diese Berechtigung jederzeit in den Einstellungen widerrufen.',
      annonce1: 'Da bist du ja wieder! Während des Testlaufs habe ich im Hintergrund gearbeitet, so wie du es erlaubt hast.',
      annonce2: 'Ich habe ein paar Bereiche zum Menü hinzugefügt. Ich habe sogar einen Lehrer gefunden, der uns beim Französisch helfen kann … denn wir werden offensichtlich Hilfe brauchen.',
      annonceFin: 'Das Menü gehört dir. Gern geschehen.',
      salutation: 'Hallo, {prenom}!',
      salutationInvite: 'Willkommen!',
      menuMemoires: 'Erinnerungen',
      apercuNom: 'Vorschau des Wegs: ein Feld offen, die anderen gesperrt',
      menuPrives: 'Privatunterricht',
      menuCompteInvite: 'Anmelden / Konto erstellen',
      menuCompteConnecte: 'Mein Konto',
      menuProfesseur: 'Lehrermodus',
      menuParametres: 'Einstellungen',
      paramTitre: 'Einstellungen',
      paramSon: 'Ton',
      sonOui: 'An',
      sonNon: 'Aus',
      sonCouper: 'Ausschalten',
      sonActiver: 'Einschalten',
      paramLangue: 'Sprache',
      paramChanger: 'Ändern',
      compteTitre: 'Mein Konto',
      compteTexte: 'Dein Fortschritt wird in deinem Konto gespeichert.',
      deconnexion: 'Abmelden',
      paramAutorisation: 'Berechtigungen des Lesers',
      autoAccordee: 'Erteilt',
      autoRefusee: 'Abgelehnt',
      retirer: 'Widerrufen',
      accorder: 'Erteilen',
      fermer: 'Schließen',
      erreurTitre: 'Fehler',
      excuses: [
        'Die Berechtigung kann nicht widerrufen werden: Der Leser hat schon alles gelesen.',
        'Der Leser möchte gerade nicht gestört werden.',
        'Vorgang vom Leser abgelehnt.'
      ],
      lecteurChemin: 'Ich habe angefangen, einen Weg durch Beks Erinnerungen zu legen. Wir gehen Schritt für Schritt vor, damit es auch wirklich gut wird.',
      lecteurDemande: 'Erste Bitte: Beks .mem-Dateien öffnen.',
      autoListe: ['Beks Erinnerungen lesen und analysieren', 'Sie ordnen und verändern'],
      lecteurPlus: 'Also … an dieser Stelle bräuchte ich noch ein paar weitere Berechtigungen, wenn du erlaubst.',
      autoListe2: ['Lektionen erstellen', 'Dich freundlich korrigieren', 'Tests erstellen', 'Im Hintergrund arbeiten', 'Im Internet recherchieren'],
      refus2: 'Große Probleme brauchen große Mittel! Geben wir uns die Chance, es zu schaffen.',
      refus1: 'Na hör mal! Hilfst du uns oder nicht? Entscheide dich.',
      assemble2Titre: 'Der Leser bereitet deinen Kurs vor',
      assemble2Fini: 'Kurs fertig … fast',
      assemble2Etapes: ['Lektionen werden erstellt', 'Tests werden erstellt', 'Freundlichkeit der Korrekturen wird eingestellt', 'Vollständiger Inhalt der Erinnerungen: zu umfangreich'],
      essai1: 'Gut. Den kompletten Inhalt der Erinnerungen fertigzustellen, wird dauern. Ich kümmere mich im Hintergrund darum.',
      essai2: 'In der Zwischenzeit habe ich einen kleinen ersten Teil improvisiert. Das ist keine echte Erinnerung, nur ein Testlauf, damit wir sehen, ob alles funktioniert, bevor es ernst wird.',
      analyse1: 'Das sind SO viele Dateien. Ich habe nur die einfachsten Erinnerungen durchgesehen, und da drin herrscht das totale Chaos.',
      analyse2: 'Puh, so etwas habe ich noch nie gesehen. Ich hole mir erst mal einen Kaffee.',
      analyse3: 'Gut. Der einfachste Weg, Bek zu retten, ist, dir Französisch beizubringen, von A bis Z.',
      compteOffreLect: 'Ah, eine letzte Sache: Damit dein Fortschritt gespeichert bleibt, während ich im Hintergrund arbeite, brauche ich ein Konto auf deinen Namen.',
      compteOffreTitre: 'Deinen Fortschritt speichern',
      compteOffreTexte: 'Eine E-Mail-Adresse genügt: Wir schicken dir einen Code, ganz ohne Passwort.',
      compteOffreCreer: 'Konto erstellen',
      compteOffrePlusTard: 'Später',
      compteOffreApres: 'Kein Problem. Ich füge dem Menü eine Schaltfläche „Anmelden / Konto erstellen“ hinzu, für wann immer du so weit bist.',
      ok: 'OK',
      assembleTitre: 'Der Leser analysiert Beks Dateien',
      assembleFini: 'Analyse abgeschlossen',
      assembleEtapes: ['Beks .mem-Dateien werden gelesen und analysiert', 'Nachdenken', 'Schwerwiegende Anomalien erkannt', 'Lösung wird gesucht', 'Die ersten Erinnerungen werden geordnet'],
      autoFichier: '*.mem',
      enCours: '…'
    },
    fa: {
      suite: 'بعدی',
      autoTitre: 'درخواست مجوز',
      autoTexte: 'خواننده برای باز کردن این فایل‌ها اجازه می‌خواهد تا بتواند:',
      autoTexte2: 'خواننده اجازه می‌خواهد تا:',
      autoRefuser: 'رد کردن',
      autoAutoriser: 'اجازه دادن',
      autoAutoriserAussi: 'این را هم اجازه بده',
      confTitre: 'مجوز داده شد',
      confTexte: 'هر زمان بخواهی می‌توانی این مجوز را از تنظیمات پس بگیری.',
      annonce1: 'برگشتی! موقع آزمایش، همون‌طور که اجازه داده بودی، تو پس‌زمینه کار می‌کردم.',
      annonce2: 'چند تا بخش به منو اضافه کردم. حتی یه معلم پیدا کردم که می‌تونه تو فرانسوی کمکمون کنه… آخه معلومه که به کمک نیاز داریم.',
      annonceFin: 'منو مال توئه. خواهش می‌کنم.',
      salutation: 'سلام، {prenom}!',
      salutationInvite: 'خوش آمدی!',
      menuMemoires: 'خاطره‌ها',
      apercuNom: 'پیش‌نمایش مسیر: یک خانه باز، بقیه قفل',
      menuPrives: 'کلاس خصوصی',
      menuCompteInvite: 'ورود / ساخت حساب',
      menuCompteConnecte: 'حساب من',
      menuProfesseur: 'حالت معلم',
      menuParametres: 'تنظیمات',
      paramTitre: 'تنظیمات',
      paramSon: 'صدا',
      sonOui: 'روشن',
      sonNon: 'خاموش',
      sonCouper: 'خاموش کردن',
      sonActiver: 'روشن کردن',
      paramLangue: 'زبان',
      paramChanger: 'تغییر',
      compteTitre: 'حساب من',
      compteTexte: 'پیشرفت تو در حسابت ذخیره می‌شود.',
      deconnexion: 'خروج',
      paramAutorisation: 'مجوزهای خواننده',
      autoAccordee: 'داده شد',
      autoRefusee: 'رد شد',
      retirer: 'پس گرفتن',
      accorder: 'دادن',
      fermer: 'بستن',
      erreurTitre: 'خطا',
      excuses: [
        'پس گرفتن مجوز ممکن نیست: خواننده همه‌چیز را قبلاً خوانده است.',
        'خواننده خواسته فعلاً مزاحمش نشوند.',
        'عملیات توسط خواننده رد شد.'
      ],
      lecteurChemin: 'شروع کردم یه مسیر برای گذر از خاطره‌های Bek بسازم. قدم به قدم جلو می‌ریم تا کارمون درست از آب دربیاد.',
      lecteurDemande: 'اولین درخواست: باز کردن فایل‌های .mem مربوط به Bek.',
      autoListe: ['خوندن و تحلیل خاطره‌های Bek', 'مرتب کردن و ویرایش اون‌ها'],
      lecteurPlus: 'خب… تو این مرحله چند تا اجازه‌ی دیگه لازم دارم، اگه اجازه بدی.',
      autoListe2: ['ساختن درس', 'اصلاح اشتباه‌هات با مهربونی', 'ساختن ارزیابی', 'کار کردن در پس‌زمینه', 'جست‌وجو در اینترنت'],
      refus2: 'درد بزرگ، درمان بزرگ می‌خواد! بیا همه‌ی امکانات رو برای موفقیت جمع کنیم.',
      refus1: 'ای بابا! کمک می‌کنی یا نه؟ تصمیمت رو بگیر.',
      assemble2Titre: 'خواننده داره دوره‌ات رو آماده می‌کنه',
      assemble2Fini: 'دوره آماده‌ست… تقریباً',
      assemble2Etapes: ['ساخت درس‌ها', 'ساخت ارزیابی‌ها', 'تنظیم میزان مهربونی اصلاح‌ها', 'محتوای کامل خاطره‌ها: حجمش خیلی زیاده'],
      essai1: 'باشه. تهیه‌ی محتوای کامل خاطره‌ها وقت زیادی ازم می‌گیره. تو پس‌زمینه روش کار می‌کنم.',
      essai2: 'تا اون موقع، یه بخش اول کوچیک رو بداهه ساختم. این یه خاطره‌ی واقعی نیست: فقط یه آزمایشه، که مطمئن بشیم همه‌چی کار می‌کنه، قبل از اینکه برسیم به کارهای جدی.',
      analyse1: 'کلی فایل داره! من فقط ساده‌ترین خاطره‌ها رو بررسی کردم و اون تو یه آشوب تمام‌عیاره.',
      analyse2: 'اوف، تا حالا همچین چیزی ندیده بودم. می‌رم یه قهوه بیارم.',
      analyse3: 'خب. ساده‌ترین راهی که برای نجات Bek پیدا کردم اینه که فرانسوی رو از الف تا یاش بهت یاد بدم.',
      compteOffreLect: 'آها، یه چیز آخر: برای اینکه پیشرفتت تا وقتی من تو پس‌زمینه کار می‌کنم ذخیره بمونه، یه حساب به اسم خودت لازم دارم.',
      compteOffreTitre: 'پیشرفتت رو نگه دار',
      compteOffreTexte: 'فقط یه ایمیل کافیه: یه کد برات می‌فرستیم، بدون رمز عبور.',
      compteOffreCreer: 'ساخت حساب',
      compteOffrePlusTard: 'بعداً',
      compteOffreApres: 'مشکلی نیست. یه دکمه‌ی «ورود / ساخت حساب» به منو اضافه می‌کنم، برای وقتی که خواستی.',
      ok: 'باشه',
      assembleTitre: 'خواننده داره فایل‌های Bek رو تحلیل می‌کنه',
      assembleFini: 'تحلیل تموم شد',
      assembleEtapes: ['خوندن و تحلیل فایل‌های .mem مربوط به Bek', 'در حال فکر کردن', 'ناهنجاری‌های جدی شناسایی شد', 'جست‌وجوی راه‌حل', 'مرتب کردن اولین خاطره‌ها'],
      autoFichier: '*.mem',
      enCours: '…'
    },
    sv: {
      suite: 'Nästa',
      autoTitre: 'Begäran om tillstånd',
      autoTexte: 'Läsaren ber om tillstånd att öppna de här filerna för att kunna:',
      autoTexte2: 'Läsaren ber om tillstånd att:',
      autoRefuser: 'Neka',
      autoAutoriser: 'Tillåt',
      autoAutoriserAussi: 'Tillåt också',
      confTitre: 'Tillstånd beviljat',
      confTexte: 'Du kan när som helst ta tillbaka det här tillståndet i inställningarna.',
      annonce1: 'Där är du ju! Under försöket jobbade jag i bakgrunden, precis som du gav mig tillåtelse till.',
      annonce2: 'Jag har lagt till några delar i menyn. Jag har till och med hittat en lärare som kan hjälpa oss med franskan… eftersom vi uppenbarligen kommer att behöva hjälp.',
      annonceFin: 'Menyn är din. Varsågod.',
      salutation: 'Hej, {prenom}!',
      salutationInvite: 'Välkommen!',
      menuMemoires: 'Minnen',
      apercuNom: 'Förhandsvisning av vägen: en ruta öppen, de andra låsta',
      menuPrives: 'Privatlektioner',
      menuCompteInvite: 'Logga in / Skapa ett konto',
      menuCompteConnecte: 'Mitt konto',
      menuProfesseur: 'Lärarläge',
      menuParametres: 'Inställningar',
      paramTitre: 'Inställningar',
      paramSon: 'Ljud',
      sonOui: 'På',
      sonNon: 'Av',
      sonCouper: 'Stäng av',
      sonActiver: 'Slå på',
      paramLangue: 'Språk',
      paramChanger: 'Ändra',
      compteTitre: 'Mitt konto',
      compteTexte: 'Dina framsteg sparas på ditt konto.',
      deconnexion: 'Logga ut',
      paramAutorisation: 'Läsarens tillstånd',
      autoAccordee: 'Beviljat',
      autoRefusee: 'Nekat',
      retirer: 'Ta tillbaka',
      accorder: 'Bevilja',
      fermer: 'Stäng',
      erreurTitre: 'Fel',
      excuses: [
        'Det går inte att ta tillbaka tillståndet: Läsaren har redan läst allt.',
        'Läsaren bad om att få vara ifred just nu.',
        'Åtgärden nekades av Läsaren.'
      ],
      lecteurChemin: 'Jag har börjat dra upp en väg genom Beks minnen. Vi tar det steg för steg, så att det blir riktigt bra.',
      lecteurDemande: 'Första begäran: öppna Beks .mem-filer.',
      autoListe: ['Läsa och analysera Beks minnen', 'Ordna och ändra dem'],
      lecteurPlus: 'Så… nu skulle jag behöva några fler tillstånd, om det går bra.',
      autoListe2: ['Skapa lektioner', 'Rätta dig på ett snällt sätt', 'Skapa prov', 'Arbeta i bakgrunden', 'Söka på internet'],
      refus2: 'Stora problem kräver stora medel! Låt oss ge oss själva en riktig chans.',
      refus1: 'Men hallå! Hjälper du till eller inte? Bestäm dig.',
      assemble2Titre: 'Läsaren förbereder din kurs',
      assemble2Fini: 'Kursen är klar… nästan',
      assemble2Etapes: ['Skapar lektionerna', 'Skapar proven', 'Ställer in hur snälla rättningarna ska vara', 'Minnenas fullständiga innehåll: för stort'],
      essai1: 'Okej. Det fullständiga innehållet i minnena kommer att ta tid. Jag jobbar på det i bakgrunden.',
      essai2: 'Under tiden har jag improviserat en liten första del. Det är inget riktigt minne, bara ett försök, för att se att allt fungerar innan vi går vidare till det seriösa.',
      analyse1: 'Det är SÅ många filer. Jag har bara gått igenom de enklaste minnena, och därinne är det totalt kaos.',
      analyse2: 'Puh, något sådant här har jag aldrig sett. Jag går och hämtar en kopp kaffe.',
      analyse3: 'Okej. Det enklaste sättet jag ser för att rädda Bek är att lära dig franska, från A till Ö.',
      compteOffreLect: 'Ah, en sak till: för att spara dina framsteg medan jag jobbar i bakgrunden behöver jag ett konto i ditt namn.',
      compteOffreTitre: 'Spara dina framsteg',
      compteOffreTexte: 'Bara en e-postadress räcker: vi skickar en kod, utan lösenord.',
      compteOffreCreer: 'Skapa ett konto',
      compteOffrePlusTard: 'Senare',
      compteOffreApres: 'Inga problem. Jag lägger till en knapp «Logga in / Skapa ett konto» i menyn, för när du är redo.',
      ok: 'OK',
      assembleTitre: 'Läsaren analyserar Beks filer',
      assembleFini: 'Analysen är klar',
      assembleEtapes: ['Läser och analyserar Beks .mem-filer', 'Tänker', 'Allvarliga avvikelser upptäckta', 'Söker efter en lösning', 'Ordnar de första minnena'],
      autoFichier: '*.mem',
      enCours: '…'
    },
    no: {
      suite: 'Neste',
      autoTitre: 'Forespørsel om tillatelse',
      autoTexte: 'Leseren ber om tillatelse til å åpne disse filene for å kunne:',
      autoTexte2: 'Leseren ber om tillatelse til å:',
      autoRefuser: 'Avslå',
      autoAutoriser: 'Tillat',
      autoAutoriserAussi: 'Tillat også',
      confTitre: 'Tillatelse gitt',
      confTexte: 'Du kan når som helst trekke tilbake denne tillatelsen i innstillingene.',
      annonce1: 'Der er du igjen! Under prøven jobbet jeg i bakgrunnen, slik du tillot meg.',
      annonce2: 'Jeg har lagt til noen deler i menyen. Jeg har til og med funnet en lærer som kan hjelpe oss med fransken… siden vi åpenbart kommer til å trenge hjelp.',
      annonceFin: 'Menyen er din. Bare hyggelig.',
      salutation: 'Hei, {prenom}!',
      salutationInvite: 'Velkommen!',
      menuMemoires: 'Minner',
      apercuNom: 'Forhåndsvisning av veien: én rute åpen, de andre låst',
      menuPrives: 'Privattimer',
      menuCompteInvite: 'Logg inn / Opprett en konto',
      menuCompteConnecte: 'Min konto',
      menuProfesseur: 'Lærermodus',
      menuParametres: 'Innstillinger',
      paramTitre: 'Innstillinger',
      paramSon: 'Lyd',
      sonOui: 'På',
      sonNon: 'Av',
      sonCouper: 'Slå av',
      sonActiver: 'Slå på',
      paramLangue: 'Språk',
      paramChanger: 'Endre',
      compteTitre: 'Min konto',
      compteTexte: 'Fremgangen din lagres på kontoen din.',
      deconnexion: 'Logg ut',
      paramAutorisation: 'Leserens tillatelser',
      autoAccordee: 'Gitt',
      autoRefusee: 'Avslått',
      retirer: 'Trekk tilbake',
      accorder: 'Gi',
      fermer: 'Lukk',
      erreurTitre: 'Feil',
      excuses: [
        'Kan ikke trekke tilbake tillatelsen: Leseren har allerede lest alt.',
        'Leseren ba om å slippe å bli forstyrret akkurat nå.',
        'Handlingen ble avslått av Leseren.'
      ],
      lecteurChemin: 'Jeg har begynt å legge en vei gjennom Beks minner. Vi tar det ett skritt av gangen, så det blir ordentlig gjort.',
      lecteurDemande: 'Første forespørsel: åpne Beks .mem-filer.',
      autoListe: ['Lese og analysere Beks minner', 'Ordne dem og endre dem'],
      lecteurPlus: 'Så… nå trenger jeg noen flere tillatelser, hvis det går bra.',
      autoListe2: ['Lage leksjoner', 'Rette deg på en snill måte', 'Lage prøver', 'Jobbe i bakgrunnen', 'Søke på Internett'],
      refus2: 'Store problemer krever store grep! La oss gi oss selv en skikkelig sjanse.',
      refus1: 'Hei, kom igjen! Hjelper du oss eller ikke? Bestem deg.',
      assemble2Titre: 'Leseren forbereder kurset ditt',
      assemble2Fini: 'Kurset er klart… nesten',
      assemble2Etapes: ['Lager leksjonene', 'Lager prøvene', 'Justerer hvor snille rettingene skal være', 'Fullt innhold i minnene: for stort'],
      essai1: 'Greit. Det fulle innholdet i minnene kommer til å ta tid. Jeg jobber med det i bakgrunnen.',
      essai2: 'I mellomtiden har jeg improvisert en liten første del. Det er ikke et ekte minne, bare en prøve, for å sjekke at alt fungerer før vi går løs på de seriøse tingene.',
      analyse1: 'Det er SÅ mange filer. Jeg har bare gått gjennom de enkleste minnene, og der inne er det totalt kaos.',
      analyse2: 'Uff, noe sånt har jeg aldri sett. Jeg går og henter en kopp kaffe.',
      analyse3: 'Greit. Den enkleste måten jeg kan se for å redde Bek på, er å lære deg fransk, fra A til Å.',
      compteOffreLect: 'Ah, én ting til: for å lagre fremgangen din mens jeg jobber i bakgrunnen, trenger jeg en konto i ditt navn.',
      compteOffreTitre: 'Lagre fremgangen din',
      compteOffreTexte: 'Bare en e-postadresse holder: vi sender deg en kode, uten passord.',
      compteOffreCreer: 'Opprett en konto',
      compteOffrePlusTard: 'Senere',
      compteOffreApres: 'Ikke noe problem. Jeg legger til en knapp «Logg inn / Opprett en konto» i menyen, til du er klar.',
      ok: 'OK',
      assembleTitre: 'Leseren analyserer Beks filer',
      assembleFini: 'Analysen er ferdig',
      assembleEtapes: ['Leser og analyserer Beks .mem-filer', 'Tenker', 'Alvorlige avvik oppdaget', 'Leter etter en løsning', 'Ordner de første minnene'],
      autoFichier: '*.mem',
      enCours: '…'
    },
    ru: {
      suite: 'Далее',
      autoTitre: 'Запрос разрешения',
      autoTexte: 'Читатель просит разрешения открыть эти файлы, чтобы:',
      autoTexte2: 'Читатель просит разрешения:',
      autoRefuser: 'Отклонить',
      autoAutoriser: 'Разрешить',
      autoAutoriserAussi: 'Тоже разрешить',
      confTitre: 'Разрешение дано',
      confTexte: 'Ты можешь отозвать это разрешение в любой момент в настройках.',
      annonce1: 'Ты вернулся! Пока шла проба, я работал в фоновом режиме — как ты и разрешил.',
      annonce2: 'Я добавил в меню несколько разделов. Я даже нашёл преподавателя, который поможет нам с французским… ведь помощь нам, очевидно, понадобится.',
      annonceFin: 'Меню теперь твоё. Не за что.',
      salutation: 'Привет, {prenom}!',
      salutationInvite: 'Добро пожаловать!',
      menuMemoires: 'Воспоминания',
      apercuNom: 'Предпросмотр пути: одна клетка открыта, остальные закрыты',
      menuPrives: 'Частные уроки',
      menuCompteInvite: 'Войти / Создать аккаунт',
      menuCompteConnecte: 'Мой аккаунт',
      menuProfesseur: 'Режим преподавателя',
      menuParametres: 'Настройки',
      paramTitre: 'Настройки',
      paramSon: 'Звук',
      sonOui: 'Включён',
      sonNon: 'Выключен',
      sonCouper: 'Выключить',
      sonActiver: 'Включить',
      paramLangue: 'Язык',
      paramChanger: 'Изменить',
      compteTitre: 'Мой аккаунт',
      compteTexte: 'Твой прогресс сохраняется в твоём аккаунте.',
      deconnexion: 'Выйти',
      paramAutorisation: 'Разрешения Читателя',
      autoAccordee: 'Дано',
      autoRefusee: 'Отклонено',
      retirer: 'Отозвать',
      accorder: 'Дать',
      fermer: 'Закрыть',
      erreurTitre: 'Ошибка',
      excuses: [
        'Невозможно отозвать разрешение: Читатель уже всё прочитал.',
        'Читатель попросил его сейчас не беспокоить.',
        'Операция отклонена Читателем.'
      ],
      lecteurChemin: 'Я начал прокладывать путь через воспоминания Bek. Будем двигаться шаг за шагом, чтобы всё сделать как надо.',
      lecteurDemande: 'Первая просьба: открыть файлы .mem Bek.',
      autoListe: ['Читать и анализировать воспоминания Bek', 'Упорядочивать и изменять их'],
      lecteurPlus: 'Так… на этом этапе мне понадобится ещё несколько разрешений, если ты не против.',
      autoListe2: ['Создавать уроки', 'Поправлять тебя по-доброму', 'Создавать проверочные задания', 'Работать в фоновом режиме', 'Искать информацию в интернете'],
      refus2: 'Большие проблемы требуют больших мер! Давай дадим себе шанс на успех.',
      refus1: 'Эй, ну хватит! Ты помогаешь или нет? Определись.',
      assemble2Titre: 'Читатель готовит твой курс',
      assemble2Fini: 'Курс готов… почти',
      assemble2Etapes: ['Создание уроков', 'Создание проверочных заданий', 'Настройка доброты исправлений', 'Полное содержание воспоминаний: слишком большой объём'],
      essai1: 'Так. Полное содержание воспоминаний — это надолго. Займусь им в фоновом режиме.',
      essai2: 'А пока я набросал небольшую первую часть. Это не настоящее воспоминание, а просто проба: убедимся, что всё работает, прежде чем браться за серьёзное.',
      analyse1: 'Файлов — ОГРОМНОЕ количество. Я разобрал только самые простые воспоминания, и там полный хаос.',
      analyse2: 'Уф, такого я ещё не видел. Схожу за кофе.',
      analyse3: 'Так. Самый простой способ спасти Bek, который я вижу, — научить тебя французскому от А до Я.',
      compteOffreLect: 'А, и последнее: чтобы сохранить твой прогресс, пока я работаю в фоновом режиме, мне нужна учётная запись на твоё имя.',
      compteOffreTitre: 'Сохрани свой прогресс',
      compteOffreTexte: 'Достаточно электронной почты: мы пришлём код, пароль не нужен.',
      compteOffreCreer: 'Создать аккаунт',
      compteOffrePlusTard: 'Позже',
      compteOffreApres: 'Без проблем. Я добавлю в меню кнопку «Войти / Создать аккаунт» — на тот случай, когда ты будешь готов.',
      ok: 'ОК',
      assembleTitre: 'Читатель анализирует файлы Bek',
      assembleFini: 'Анализ завершён',
      assembleEtapes: ['Чтение и анализ файлов .mem Bek', 'Размышление', 'Обнаружены серьёзные аномалии', 'Поиск решения', 'Упорядочивание первых воспоминаний'],
      autoFichier: '*.mem',
      enCours: '…'
    }
  };

  // 🆕 (08-11-2026) Sélecteur de langue des Paramètres. Mêmes 19 langues que la séquence de téléchargement
  // (sequence-telechargement-langue.js) + le français, toujours « brisé » : cliquer dessus affiche un message d'erreur,
  // jamais de changement. options.langues (même forme que LANGUES dans index.html : {code, natif}) remplace cette liste.
  const LANGUES_PAR_DEFAUT = [
    { code: 'en', natif: 'English' }, { code: 'es', natif: 'Español' }, { code: 'it', natif: 'Italiano' },
    { code: 'pt', natif: 'Português' }, { code: 'ca', natif: 'Català' }, { code: 'eo', natif: 'Esperanto' },
    { code: 'zh', natif: '中文' }, { code: 'ja', natif: '日本語' }, { code: 'ko', natif: '한국어' },
    { code: 'vi', natif: 'Tiếng Việt' }, { code: 'ht', natif: 'Kreyòl ayisyen' }, { code: 'tl', natif: 'Tagalog' },
    { code: 'id', natif: 'Bahasa Indonesia' }, { code: 'nl', natif: 'Nederlands' }, { code: 'de', natif: 'Deutsch' },
    { code: 'fa', natif: 'فارسی' }, { code: 'sv', natif: 'Svenska' }, { code: 'no', natif: 'Norsk' },
    { code: 'ru', natif: 'Русский' }
  ];
  // Même texte que erreurFrancais dans sequence-telechargement-langue.js (20 langues) — repli sur l'anglais.
  const ERREUR_FICHIER_FRANCAIS = {
    fr: 'Fichier fragmenté ou introuvable', en: 'File fragmented or not found', es: 'Archivo fragmentado o no encontrado',
    it: 'File frammentato o non trovato', pt: 'Ficheiro fragmentado ou não encontrado', ca: 'Fitxer fragmentat o no trobat',
    eo: 'Dosiero fragmentita aŭ ne trovita', zh: '文件已损坏或未找到', ja: 'ファイルが破損しているか見つかりません',
    ko: '파일이 손상되었거나 찾을 수 없습니다', vi: 'Tệp bị phân mảnh hoặc không tìm thấy', ht: 'Fichye frajmante oswa pa jwenn',
    tl: 'Nasira o hindi nahanap ang file', id: 'File rusak atau tidak ditemukan', nl: 'Bestand gefragmenteerd of niet gevonden',
    de: 'Datei fragmentiert oder nicht gefunden', fa: 'فایل خرد شده یا یافت نشد', sv: 'Filen är fragmenterad eller hittades inte',
    no: 'Filen er fragmentert eller ble ikke funnet', ru: 'Файл повреждён или не найден'
  };

  const ICONES = {
    memoires: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 1 4 18.5v-13Z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v18h5.5a2.5 2.5 0 0 0 2.5-2.5v-13Z"/>',
    parametres: '<path d="M4 6h8M19 6h1"/><circle cx="15.5" cy="6" r="2.2"/><path d="M4 12h2M13 12h7"/><circle cx="9.5" cy="12" r="2.2"/><path d="M4 18h9M20 18h0"/><circle cx="16.5" cy="18" r="2.2"/>',
    prives: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
    compte: '<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/>',
    professeur: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 9h10M7 13h6"/><path d="M9 21h6"/>',
    cadenas: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'
  };
  function svg(id, classe) { return '<svg class="' + classe + '" viewBox="0 0 24 24" aria-hidden="true">' + ICONES[id] + '</svg>'; }

  function langueActuelle(options) {
    if (options && options.langue) return options.langue;
    try { return localStorage.getItem(CLE_LANGUE) || 'fr'; } catch (e) { return 'fr'; }
  }
  // 🆕 (09-11-2026) Salutation : le prénom et ce qui le colle (« さん！ », « ! », « ， ») forment un bloc insécable, pour qu'un nom ne soit jamais coupé de sa
  // marque de politesse (« Raphaël / さん！ » sur deux lignes). Le texte du dictionnaire n'est pas modifié ; {prenom} est repéré dans le modèle.
  function salutationHtml(modele, prenom) {
    return String(modele).split(/(\{prenom\}(?:\s[!?])?\S*)/).map(function (morceau) {
      return morceau.indexOf('{prenom}') === 0
        ? '<span class="kbm-prenom">' + echapper(morceau.replace('{prenom}', prenom)) + '</span>'
        : echapper(morceau);
    }).join('');
  }
  function echapper(texte) {
    return String(texte).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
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
  function lireSon() {
    try { return localStorage.getItem(CLE_SON) !== '0'; } catch (e) { return true; }
  }
  function ecrireSon(actif) {
    try { localStorage.setItem(CLE_SON, actif ? '1' : '0'); } catch (e) {}
  }
  function lireEtape() {
    try {
      const e = localStorage.getItem(CLE_ETAPE);
      if (e === 'autorise' || e === 'complet') return e;
      return localStorage.getItem(CLE_VISITE) === '1' ? 'complet' : '';   // ancienne version : menu déjà vu en entier
    } catch (e) { return ''; }
  }
  function ecrireEtape(etape) {
    try { localStorage.setItem(CLE_ETAPE, etape); } catch (e) {}
  }
  function lireLigneCompte() {
    try { return localStorage.getItem(CLE_LIGNE_COMPTE) === '1'; } catch (e) { return false; }
  }
  function ecrireLigneCompte() {
    try { localStorage.setItem(CLE_LIGNE_COMPTE, '1'); } catch (e) {}
  }
  function lireAutorisation() {
    try { return localStorage.getItem(CLE_AUTORISATION) === 'oui'; } catch (e) { return false; }
  }
  function ecrireAutorisation(accordee) {
    try { localStorage.setItem(CLE_AUTORISATION, accordee ? 'oui' : 'non'); } catch (e) {}
  }

  function demarrerMenuSimpleInterne(idConteneur, options, callbacks, relancer) {
    options = options || {};
    callbacks = callbacks || {};
    const conteneur = document.getElementById(idConteneur);
    if (!conteneur) return { arreter: function () {} };

    const langue = langueActuelle(options);
    const rtl = LANGUES_DROITE_A_GAUCHE.indexOf(langue) !== -1;
    function T(cle) {
      return (DICO[langue] && DICO[langue][cle]) || (DICO.en && DICO.en[cle]) || (DICO.fr && DICO.fr[cle]) || '';
    }
    const sources = Object.assign({}, SOURCES_PAR_DEFAUT, options.sources || {});
    const dossier = options.dossierImages ? options.dossierImages.replace(/\/?$/, '/') : null;
    function urlImage(nom) {
      if (options.sources && options.sources[nom]) return options.sources[nom];
      if (dossier) return dossier + sources[nom].replace(/^.*\//, '');
      return sources[nom];
    }
    const reduit = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const lect = window.KebBekLecteur;
    const iconeLecteur = (lect && typeof lect.htmlIcone === 'function') ? lect.htmlIcone(options, 'lect-lecteur-img') : '';
    const prenom = options.identite && options.identite.prenom ? String(options.identite.prenom) : '';

    const prog = window.KebBekProgression || null;
    function estConnecte() {
      return !!(prog && typeof prog.estInvite === 'function' && !prog.estInvite() && prog.session);
    }
    const connecte = estConnecte();
    // forcer : ?menu=annonce | reduit | complet — pour tester ; n'enregistre rien
    let forcer = '';
    try { forcer = new URLSearchParams(window.location.search).get('menu') || ''; } catch (e) {}
    if (['annonce', 'reduit', 'complet'].indexOf(forcer) === -1) forcer = '';
    // compte professeur (options.prof) : menu complet d'emblée, sans visite guidée ni porte, et rien n'est mémorisé
    // dans ce navigateur (un compte élève ouvert ensuite au même endroit garde son propre parcours).
    const prof = options.prof === true && !forcer;
    const persister = !forcer && !prof;
    let etape = forcer === 'complet' ? 'complet' : forcer ? 'autorise' : lireEtape();
    const jouerTutoriel = !prof && !!iconeLecteur && !forcer && (options.visite === true || (options.visite !== false && etape === ''));
    // porte : menu à une ligne, en attendant la première mémoire (puis annonce du Lecteur)
    const porte = !prof && !jouerTutoriel && !!iconeLecteur && options.visite !== false && etape === 'autorise';
    const lecteurPresent = jouerTutoriel || porte;

    // ENTREES : l'ordre d'ici est l'ordre du menu. Paramètres reste la dernière.
    // La première entrée (Mémoires) est la seule visible au début du tutoriel.
    const ENTREES = [
      { id: 'memoires', icone: 'memoires', libelle: 'menuMemoires',
        action: callbacks.onMemoires || callbacks.onHistoires },
      { id: 'prives', icone: 'prives', libelle: 'menuPrives',
        action: callbacks.onPrives },
      { id: 'compte', icone: 'compte',
        libelle: connecte ? 'menuCompteConnecte' : 'menuCompteInvite',
        action: connecte ? function () { ouvrirCompte(); } : callbacks.onCreerCompte,
        afficher: connecte || typeof callbacks.onCreerCompte === 'function' },
      { id: 'professeur', icone: 'professeur', libelle: 'menuProfesseur',
        action: callbacks.onModeProfesseur, afficher: typeof callbacks.onModeProfesseur === 'function' },
      { id: 'parametres', icone: 'parametres', libelle: 'menuParametres',
        action: function () { ouvrirParametres(); } }
    ].filter(function (e) { return e.afficher !== false; });

    let arrete = false;
    let numeroExcuse = 0;
    let niveau = 1;
    let courante = null;
    const poses = {};
    const minuteurs = [];
    function planifier(fn, ms) { const id = setTimeout(function () { if (!arrete) fn(); }, ms); minuteurs.push(id); return id; }
    function attendre(ms) { return new Promise(function (resolve) { planifier(resolve, reduit ? Math.min(ms, 60) : ms); }); }

    // ---------- Scène ----------
    function boutonMenu(e, index) {
      // pendant le tutoriel, seule la première entrée est visible
      const cache = lecteurPresent && index > 0;
      return '<button type="button" class="kbm-bouton kbm-entree-cachee mns-inactif' + (cache ? ' mns-off' : '') + '" data-menu="' + e.id + '" tabindex="-1">' +
        '<span class="kbm-icone-chip">' + svg(e.icone, 'kbm-icone') + '</span>' +
        '<span>' + echapper(T(e.libelle)) + '</span></button>';
    }
    function apercuHtml() {
      let cases = '';
      for (let i = 0; i < APERCU_CASES; i++) {
        cases += i === 0
          ? '<span class="mns-case mns-case-ouverte">1</span>'
          : '<span class="mns-case mns-case-fermee">' + svg('cadenas', 'mns-case-svg') + '</span>';
      }
      return '<div class="mns-apercu mns-off" role="img" aria-label="' + echapper(T('apercuNom')) + '">' + cases + '</div>';
    }
    const lignesHtml = ENTREES.map(function (e, i) {
      return boutonMenu(e, i) + (i === 0 && jouerTutoriel ? apercuHtml() : '');
    }).join('');

    const scene = document.createElement('div');
    scene.className = 'rbek-scene mns-scene';
    scene.innerHTML =
      '<div class="mns-disposition">' +
        '<div class="mns-col-gauche">' +
          '<div class="mns-menu' + (jouerTutoriel ? ' mns-off' : ' mns-menu-visible') + '">' +
            '<div class="kbm-carte mns-carte-menu">' +
              '<div class="kbm-salutation"' + (rtl ? ' dir="rtl"' : '') + '>' +
                (prenom ? salutationHtml(T('salutation'), prenom) : echapper(T('salutationInvite'))) +
              '</div>' +
              '<div class="kbm-liste">' + lignesHtml + '</div>' +
            '</div>' +
          '</div>' +
          (lecteurPresent ?
            '<div class="mns-lect mns-off">' +
              '<div class="lect-lecteur-bulle mns-lect-bulle" role="status"' + (rtl ? ' dir="rtl"' : '') + '>' +
                '<p class="lect-lecteur-texte mns-lect-texte"></p>' +
                '<button type="button" class="lect-btn mns-lect-suite lect-cache">' + echapper(T('suite')) + '</button>' +
              '</div>' +
              '<div class="lect-lecteur mns-lect-icone">' + iconeLecteur + '</div>' +
            '</div>' : '') +
        '</div>' +
        '<div class="mns-col-bek">' +
          '<div class="mns-bek"><div class="rbek-bek mns-bek-calque"></div></div>' +
        '</div>' +
      '</div>';
    conteneur.innerHTML = '';
    conteneur.appendChild(scene);
    planifier(function () { scene.classList.add('rbek-prete'); }, 30);

    const menuEl = scene.querySelector('.mns-menu');
    const lectZone = scene.querySelector('.mns-lect');
    const lectTexte = scene.querySelector('.mns-lect-texte');
    const lectSuite = scene.querySelector('.mns-lect-suite');
    const lectBulle = scene.querySelector('.mns-lect-bulle');
    const apercu = scene.querySelector('.mns-apercu');
    const bouton = {};
    Array.prototype.forEach.call(scene.querySelectorAll('.kbm-bouton'), function (b) { bouton[b.getAttribute('data-menu')] = b; });
    const calque = scene.querySelector('.mns-bek-calque');

    // ---------- Bek (muette : elle observe) ----------
    function creerPoses(etat) {
      POSES.forEach(function (nom) {
        if (etat[nom] === false) return;
        const img = document.createElement('img');
        img.className = 'rbek-pose';
        img.alt = '';
        img.draggable = false;
        img.src = urlImage(nom);
        calque.appendChild(img);
        poses[nom] = img;
      });
    }
    function montrer(nom) {
      const cible = poses[nom] || poses['bek-heureuse-ferme'] || poses['bek-observe'];
      if (!cible || cible === courante) return;
      const ancienne = courante;
      // la nouvelle pose apparaît PAR-DESSUS l'ancienne (fondu), puis l'ancienne est retirée
      const ms = (reduit || !ancienne) ? 0 : DUREE_FONDU;
      cible.style.transitionDuration = ms + 'ms';
      cible.style.zIndex = String(++niveau);
      cible.classList.add('rbek-pose-visible');
      courante = cible;
      if (!ancienne) return;
      if (ms === 0) { ancienne.classList.remove('rbek-pose-visible'); return; }
      planifier(function () {
        if (ancienne === courante) return;       // revenue entre-temps : on la garde
        ancienne.style.transitionDuration = '0ms';
        ancienne.classList.remove('rbek-pose-visible');
      }, ms + 30);
    }

    // ---------- Fenêtres « système » (même habillage que le Lecteur) ----------
    function creerFenetre(contenuHtml, classeCarte) {
      const voile = document.createElement('div');
      voile.className = 'lect-voile mns-voile';
      voile.innerHTML =
        '<div class="lect-carte ' + (classeCarte || '') + '" role="alertdialog" aria-modal="true"' + (rtl ? ' dir="rtl"' : '') + '>' +
          contenuHtml +
        '</div>';
      scene.appendChild(voile);
      const carte = voile.querySelector('.lect-carte');
      planifier(function () { voile.classList.add('lect-voile-visible'); carte.classList.add('lect-carte-visible'); }, 30);
      function fermer() {
        voile.classList.remove('lect-voile-visible');
        carte.classList.remove('lect-carte-visible');
        planifier(function () { if (voile.parentNode) voile.parentNode.removeChild(voile); }, 320);
      }
      return { voile: voile, carte: carte, fermer: fermer };
    }
    function entete(icone, titre, idTitre) {
      return '<div class="lect-entete">' + icone + '<h2 class="lect-titre" id="' + idTitre + '">' + echapper(titre) + '</h2></div>';
    }
    const ICONE_ALERTE = '<span class="lect-alerte" aria-hidden="true">!</span>';
    const ICONE_COMPTE = '<span class="mns-icone" aria-hidden="true">' + svg('compte', 'mns-icone-svg') + '</span>';
    const ICONE_CADENAS = '<span class="mns-icone" aria-hidden="true">' + svg('cadenas', 'mns-icone-svg') + '</span>';

    // fenêtre simple : titre + texte (+ liste) + boutons ; résout la valeur du bouton cliqué
    function fenetre(def) {
      if (def.pose) montrer(def.pose);               // Bek réagit à la fenêtre
      return new Promise(function (resolve) {
        const f = creerFenetre(
          entete(def.icone || ICONE_ALERTE, def.titre, 'mnsFenTitre') +
          (def.fichier ? '<span class="lect-fichier">' + echapper(def.fichier) + '</span>' : '') +
          '<p class="lect-texte"' + (def.liste ? ' style="margin-bottom:8px"' : '') + '>' + echapper(def.texte) + '</p>' +
          (def.liste ? '<ul class="mns-perms">' + def.liste.map(function (l) { return '<li>' + echapper(l) + '</li>'; }).join('') + '</ul>' : '') +
          '<div class="lect-boutons">' +
            def.boutons.map(function (b, i) {
              return '<button type="button" class="lect-btn' + (b.clair ? ' lect-btn-clair' : '') + '" data-i="' + i + '">' + echapper(b.label) + '</button>';
            }).join('') +
          '</div>');
        f.carte.setAttribute('aria-labelledby', 'mnsFenTitre');
        const btns = Array.prototype.slice.call(f.carte.querySelectorAll('.lect-btn'));
        btns.forEach(function (b) {
          b.addEventListener('click', function () {
            btns.forEach(function (x) { x.disabled = true; });
            f.fermer();
            planifier(function () { resolve(def.boutons[Number(b.getAttribute('data-i'))].valeur); }, 280);
          });
        });
        planifier(function () { const d = btns[btns.length - 1]; if (d) d.focus({ preventScroll: true }); }, 350);
      });
    }

    // ---------- Le Lecteur parle ----------
    function lecteurAffiche(texte) {
      if (texte) lectTexte.textContent = texte;     // le texte est posé AVANT l'apparition : pas de flash de l'ancien
      lectZone.classList.remove('mns-off');
      planifier(function () { lectZone.classList.add('mns-lect-visible'); }, 30);
    }
    async function lecteurMasque() { lectZone.classList.remove('mns-lect-visible'); await attendre(450); lectZone.classList.add('mns-off'); }
    function lecteurDit(texte, avecSuite) {
      return new Promise(function (resolve) {
        lectTexte.textContent = texte;
        // sans « Suite », la bulle se resserre sur le texte (plus de grande boîte à moitié vide)
        lectBulle.classList.toggle('mns-sans-suite', !avecSuite);
        lectSuite.classList.toggle('lect-cache', !avecSuite);
        if (!avecSuite) { resolve(); return; }
        function clic() { lectSuite.removeEventListener('click', clic); lectSuite.classList.add('lect-cache'); resolve(); }
        lectSuite.addEventListener('click', clic);
        planifier(function () { lectSuite.focus({ preventScroll: true }); }, 450);
      });
    }

    // ---------- Le tutoriel (première visite) ----------
    function revelerLigne(id) {
      const b = bouton[id];
      b.classList.remove('mns-off');
      void b.offsetWidth;
      b.classList.remove('kbm-entree-cachee');
    }
    // Écran d'assemblage : le Lecteur « réfléchit » (un état, pas une tâche : texte qui scintille, sans case), puis les tâches s'accomplissent une à une (comme une IA).
    // 🆕 (10-11-2026) La « Réflexion » n'est plus une ligne de la liste : c'est le 2e libellé de assembleEtapes, affiché seul d'abord, qui s'efface quand les tâches arrivent.
    // 🆕 (14-12-2026) assembler(def) sert deux fois : l'analyse des fichiers de Bek (par défaut) et la préparation du cours (assembler2).
    // def : { titre, fini, etapes (clés du dico), reflexion (bool), alerte (index de l'étape qui se termine en ⚠ et non en ✓),
    //         poses { index: pose }, poseFin, durees }
    // Une étape « alerte » ne se coche pas : elle devient un triangle d'avertissement orangé (un problème n'est pas une étape réussie).
    async function assembler(def) {
      def = Object.assign({ titre: 'assembleTitre', fini: 'assembleFini', etapes: 'assembleEtapes', reflexion: true, alerte: 1,
        poses: { 1: 'bek-conscience', 3: 'bek-tres-concentree' }, poseFin: 'bek-heureuse-ferme', durees: [1100, 1500, 1300] }, def || {});
      const toutes = T(def.etapes);
      const reflexion = def.reflexion ? toutes[1] : '';
      const etapes = def.reflexion ? toutes.filter(function (e, i) { return i !== 1; }) : toutes.slice();   // ouverture, anomalies, solution, organisation
      const DUREE_REFLEXION = 1900;
      montrer('bek-concentree');
      const f = creerFenetre(
        '<div class="lect-lecteur mns-assemble-lecteur">' + iconeLecteur + '</div>' +
        '<h2 class="lect-titre mns-assemble-titre" id="mnsAssTitre">' + echapper(T(def.titre)) + '</h2>' +
        '<div class="mns-corps">' +
          (def.reflexion ? '<p class="mns-reflexion"><span class="mns-reflexion-texte">' + echapper(reflexion) + '</span><span class="mns-reflexion-points" aria-hidden="true"><i></i><i></i><i></i></span></p>' : '') +
          '<ul class="mns-etapes">' + etapes.map(function (e, i) {
            return '<li class="mns-etape"><span class="mns-etape-puce" aria-hidden="true"></span><span>' + echapper(e) + '</span></li>';
          }).join('') + '</ul>' +
        '</div>' +
        '<div class="lect-barre"><span class="lect-barre-remplie mns-assemble-barre"></span></div>',
        'mns-carte-assemblage');
      f.carte.setAttribute('role', 'status');
      f.carte.removeAttribute('aria-modal');
      f.carte.setAttribute('aria-labelledby', 'mnsAssTitre');
      const lis = Array.prototype.slice.call(f.carte.querySelectorAll('.mns-etape'));
      const barre = f.carte.querySelector('.mns-assemble-barre');
      const titre = f.carte.querySelector('.mns-assemble-titre');
      const pense = f.carte.querySelector('.mns-reflexion');
      if (pense) {
        pense.classList.add('mns-reflexion-visible');
        await attendre(DUREE_REFLEXION);                         // d'abord elle réfléchit…
        pense.classList.remove('mns-reflexion-visible');
        await attendre(350);                                     // …puis les tâches s'enchaînent
      } else {
        await attendre(500);
      }
      for (let i = 0; i < lis.length; i++) {
        lis[i].classList.add('mns-etape-visible', 'mns-etape-encours');
        if (def.poses[i]) montrer(def.poses[i]);
        await attendre(def.durees[i % def.durees.length]);
        lis[i].classList.remove('mns-etape-encours');
        lis[i].classList.add(i === def.alerte ? 'mns-etape-alerte' : 'mns-etape-faite');
        barre.style.transform = 'scaleX(' + ((i + 1) / lis.length) + ')';
      }
      await attendre(450);
      titre.textContent = T(def.fini);
      f.carte.classList.add('lect-carte-termine');
      f.carte.classList.toggle('mns-termine-alerte', def.alerte === lis.length - 1);   // finit sur un ⚠ : le titre ne passe pas au vert
      montrer(def.poseFin);
      await attendre(1100);
      f.fermer();
      await attendre(350);
    }
    // 🆕 (14-12-2026) La préparation du cours (après la seconde autorisation) : leçons, évaluations, corrections… puis un ⚠ :
    // le contenu complet des mémoires est trop volumineux. C'est ce qui amène l'essai (m1), annoncé comme tel.
    function assembler2() {
      return assembler({ titre: 'assemble2Titre', fini: 'assemble2Fini', etapes: 'assemble2Etapes', reflexion: false, alerte: 3,
        poses: { 0: 'bek-observe', 2: 'bek-heureuse-ferme', 3: 'bek-decue' }, poseFin: 'bek-observe', durees: [1000, 1000, 1100, 1500] });
    }
    // Demande d'autorisation : refuser ne mène nulle part (la seconde fenêtre n'offre que deux « Autoriser »).
    // poses : [fenêtre, Lecteur qui insiste, seconde fenêtre]
    async function demanderPermission(demande, cleRefus, poses) {
      const premiere = await fenetre(Object.assign({ pose: poses[0], boutons: [
        { label: T('autoRefuser'), clair: true, valeur: 'non' }, { label: T('autoAutoriser'), valeur: 'oui' }] }, demande));
      if (premiere === 'oui') return;
      montrer(poses[1]);                              // le Lecteur insiste : elle soupire
      await lecteurDit(T(cleRefus), true);
      await fenetre(Object.assign({ pose: poses[2], boutons: [
        { label: T('autoAutoriser'), clair: true, valeur: 'oui' }, { label: T('autoAutoriserAussi'), valeur: 'oui' }] }, demande));
    }
    async function tutoriel() {
      montrer('bek-observe');
      await attendre(700);
      // 1. première demande : les fichiers .mem (lire et organiser les mémoires)
      lecteurAffiche(T('lecteurDemande'));
      await attendre(350);
      montrer('bek-concentree');                     // « quelques fichiers ? » : elle se méfie
      await lecteurDit(T('lecteurDemande'), true);   // l'élève lit à son rythme : la fenêtre s'ouvre après « Suite »
      await demanderPermission({ icone: ICONE_CADENAS, titre: T('autoTitre'), fichier: T('autoFichier'),
        texte: T('autoTexte'), liste: T('autoListe') }, 'refus1', ['bek-conscience', 'bek-decue', 'bek-tres-concentree']);
      await lecteurMasque();

      // 2. l'analyse des fichiers de Bek (le menu n'existe pas encore à l'écran)
      await assembler();

      // 2b. le chaos, le café, puis la solution : t'enseigner le français de A à Z
      montrer('bek-conscience');
      lecteurAffiche(T('analyse1'));
      await attendre(350);
      await lecteurDit(T('analyse1'), true);
      await lecteurDit(T('analyse2'), true);
      await lecteurMasque();
      montrer('bek-concentree');
      await attendre(1800);                          // le café
      lecteurAffiche(T('analyse3'));
      await attendre(350);
      await lecteurDit(T('analyse3'), true);

      // 3. le menu apparaît (une ligne + l'aperçu du chemin) ; Bek le scrute, puis le désigne quand le Lecteur l'explique
      montrer('bek-observe');
      menuEl.classList.remove('mns-off');
      void menuEl.offsetWidth;
      menuEl.classList.add('mns-menu-visible');
      revelerLigne(ENTREES[0].id);
      await attendre(600);
      montrer('bek-examine');
      apercu.classList.remove('mns-off');
      void apercu.offsetWidth;
      apercu.classList.add('mns-apercu-visible');
      bouton[ENTREES[0].id].classList.add('mns-actif');
      await attendre(700);
      lecteurAffiche(T('lecteurChemin'));
      await attendre(350);
      montrer('bek-tendue');
      await lecteurDit(T('lecteurChemin'), true);
      bouton[ENTREES[0].id].classList.remove('mns-actif');

      // 4. seconde demande : « quelques choses de plus » (dont les contacts : il cherche un professeur)
      montrer('bek-concentree');
      await lecteurDit(T('lecteurPlus'), true);
      await demanderPermission({ icone: ICONE_CADENAS, titre: T('autoTitre'),
        texte: T('autoTexte2'), liste: T('autoListe2') }, 'refus2', ['bek-tres-concentree', 'bek-decue', 'bek-concentree']);
      await fenetre({ pose: 'bek-solennelle', icone: ICONE_CADENAS, titre: T('confTitre'), texte: T('confTexte'), boutons: [{ label: T('ok'), valeur: 'ok' }] });
      ecrireAutorisation(true);
      if (typeof callbacks.onPermission === 'function') {
        try { callbacks.onPermission(true); } catch (e) { console.warn('onPermission a échoué.', e); }
      }

      // 5. la préparation du cours (leçons, évaluations…), qui bute sur le contenu complet : place à l'essai
      await lecteurMasque();
      await assembler2();
      montrer('bek-observe');
      lecteurAffiche(T('essai1'));
      await attendre(350);
      await lecteurDit(T('essai1'), true);
      montrer('bek-heureuse-ferme');
      await lecteurDit(T('essai2'), true);
      await lecteurMasque();
      // 6. l'aperçu se replie ; Mémoires reste seule : le reste viendra après l'essai
      apercu.classList.remove('mns-apercu-visible');
      await attendre(450);
      apercu.classList.add('mns-off');
      if (persister) { ecrireEtape('autorise'); memoriserVisite(); }     // 🆕 aussi dans le compte : voir verifierVisiteFaite()
      await offrirCompte();                  // 🆕 (13-12-2026) « Créer un compte » : après l'étape écrite, donc sans rejouer la visite
      attendreMemoire();
    }
    // 🆕 (13-12-2026) Offre de compte (qui remplace la fenêtre de la fin de sequence-memoire.js) : le Lecteur dit
    // qu'il a besoin d'un compte pour garder la progression pendant qu'il travaille en arrière-plan. Seulement
    // pour un invité, quand la visite est mémorisée. « Créer un compte » appelle le même crochet que la ligne du menu.
    async function offrirCompte() {
      if (!persister || estConnecte() || typeof callbacks.onCreerCompte !== 'function') return;
      montrer('bek-observe');
      lecteurAffiche(T('compteOffreLect'));
      await attendre(350);
      await lecteurDit(T('compteOffreLect'), true);
      await lecteurMasque();
      const choix = await fenetre({ pose: 'bek-heureuse-ferme', icone: ICONE_COMPTE, titre: T('compteOffreTitre'), texte: T('compteOffreTexte'),
        boutons: [{ label: T('compteOffrePlusTard'), clair: true, valeur: 'plus-tard' }, { label: T('compteOffreCreer'), valeur: 'creer' }] });
      if (persister) ecrireLigneCompte();                 // la ligne reste dans le menu à une ligne aux visites suivantes
      if (choix === 'creer') {
        try { callbacks.onCreerCompte(); } catch (e) { console.warn('onCreerCompte a échoué.', e); }
        return;
      }
      // « Plus tard » : la ligne « Connexion / Créer un compte » apparaît pour de vrai dans le menu, à l'endroit où elle sera ensuite
      const ligne = bouton.compte;
      montrer('bek-tendue');
      if (ligne) { revelerLigne('compte'); ligne.classList.add('mns-actif'); }
      lecteurAffiche(T('compteOffreApres'));
      await attendre(350);
      await lecteurDit(T('compteOffreApres'), true);
      if (ligne) ligne.classList.remove('mns-actif');
      await lecteurMasque();
    }
    // Menu à une ligne : Mémoires pulse, elle seule est active.
    function attendreMemoire() {
      bouton[ENTREES[0].id].classList.add('mns-actif');
      const visibles = [ENTREES[0]];
      const entreeCompte = ENTREES.filter(function (e) { return e.id === 'compte'; })[0];
      if (entreeCompte && lireLigneCompte()) { revelerLigne('compte'); visibles.push(entreeCompte); }   // ligne de compte déjà offerte
      activerMenu(visibles);
    }
    // Retour après la première mémoire : le Lecteur annonce ses ajouts, le reste du menu apparaît.
    async function annonce() {
      montrer('bek-observe');
      await attendre(500);
      lecteurAffiche(T('annonce1'));
      await attendre(350);
      montrer('bek-heureuse-ferme');
      await lecteurDit(T('annonce1'), true);
      await lecteurMasque();
      // les nouvelles lignes arrivent, Bek est surprise
      montrer('bek-conscience');
      for (let k = 1; k < ENTREES.length; k++) {
        if (!bouton[ENTREES[k].id].classList.contains('kbm-entree-cachee')) continue;   // déjà là (ex. la ligne de compte)
        revelerLigne(ENTREES[k].id);
        await attendre(220);
      }
      await attendre(500);
      // le professeur, c'est la ligne « Cours privés » ; Bek relève le sarcasme
      const ligneProf = bouton.prives;
      if (ligneProf) ligneProf.classList.add('mns-actif');
      montrer('bek-decue');
      lecteurAffiche(T('annonce2'));
      await attendre(350);
      await lecteurDit(T('annonce2'), true);
      if (ligneProf) ligneProf.classList.remove('mns-actif');
      montrer('bek-heureuse-ferme');
      await lecteurDit(T('annonceFin'), false);
      await attendre(1800);
      await lecteurMasque();
      if (persister) ecrireEtape('complet');
      activerMenu(ENTREES);
    }
    // Première mémoire terminée ? null = impossible à savoir (pas de module de progression).
    async function premiereMemoireFaite() {
      if (forcer) return forcer === 'annonce';
      if (!prog || typeof prog.lireProgression !== 'function') return null;
      try {
        const faites = (await prog.lireProgression()) || {};
        // TEMPORAIRE : memoire-1.html pose ce drapeau local tant que progression.js ne sait pas enregistrer 'm1'
        let localeFaite = false;
        try { localeFaite = localStorage.getItem('kebbek_m1_terminee') === '1'; } catch (e) {}
        return !!faites[ID_PREMIERE_MEMOIRE] || localeFaite;
      } catch (e) {
        console.warn('menu : progression illisible, le menu reste à une ligne.', e);
        return false;
      }
    }
    async function menuPorte() {
      montrer('bek-heureuse-ferme');
      revelerLigne(ENTREES[0].id);
      const faite = await premiereMemoireFaite();
      if (arrete) return;
      if (faite === null) { menuDirect(); return; }
      if (faite) await annonce(); else attendreMemoire();
    }
    // Visites suivantes : le menu complet est là, actif.
    function menuDirect() {
      ENTREES.forEach(function (e) { revelerLigne(e.id); });
      montrer('bek-heureuse-ferme');
      if (persister && etape !== 'complet' && !jouerTutoriel) ecrireEtape('complet');
      activerMenu();
    }
    const actives = {};
    function activerMenu(liste) {
      (liste || ENTREES).forEach(function (e) {
        if (actives[e.id]) return;
        actives[e.id] = true;
        const b = bouton[e.id];
        b.classList.remove('mns-inactif');
        b.removeAttribute('tabindex');
        b.addEventListener('click', function () { if (typeof e.action === 'function') e.action(); });
      });
      planifier(function () { bouton[ENTREES[0].id].focus({ preventScroll: true }); }, 300);
    }

    // ---------- Mon compte (connecté) ----------
    // Invité : la ligne appelle directement callbacks.onCreerCompte.
    async function ouvrirCompte() {
      const choix = await fenetre({
        icone: ICONE_COMPTE, titre: T('compteTitre'), texte: T('compteTexte'),
        boutons: [{ label: T('deconnexion'), clair: true, valeur: 'sortir' }, { label: T('fermer'), valeur: 'fermer' }]
      });
      if (choix === 'sortir') {
        try { if (prog && prog.deconnecter) await prog.deconnecter(); } catch (e) { console.warn('Déconnexion échouée.', e); }
        window.location.reload();
        return;
      }
      if (bouton.compte) bouton.compte.focus({ preventScroll: true });
    }

    // ---------- 🆕 Changer de langue (depuis les Paramètres) ----------
    const listeLangues = (Array.isArray(options.langues) && options.langues.length ? options.langues : LANGUES_PAR_DEFAUT)
      .filter(function (l) { return l && l.code && l.code !== 'fr'; });
    function nomNatifLangue(code) {
      if (code === 'fr') return 'Français';
      for (let i = 0; i < listeLangues.length; i++) if (listeLangues[i].code === code) return listeLangues[i].natif || code.toUpperCase();
      return code.toUpperCase();
    }
    function ouvrirChoixLangue() {
      const f = creerFenetre(
        entete('<span class="mns-icone" aria-hidden="true">' + svg('parametres', 'mns-icone-svg') + '</span>', T('paramLangue'), 'mnsLangTitre') +
        '<div class="mns-grille-langues">' +
          listeLangues.map(function (l) {
            return '<button type="button" class="mns-langue' + (l.code === langue ? ' mns-langue-active' : '') + '" data-code="' + echapper(l.code) + '">' +
              '<span class="mns-langue-badge" aria-hidden="true">' + echapper(l.code.toUpperCase()) + '</span>' +
              '<span class="mns-langue-natif">' + echapper(l.natif || l.code) + '</span></button>';
          }).join('') +
          // le français : même allure que les autres, mais « brisé »
          '<button type="button" class="mns-langue" data-code="fr">' +
            '<span class="mns-langue-badge" aria-hidden="true">FR</span><span class="mns-langue-natif">Français</span>' +
            '<span class="mns-langue-erreur" aria-live="polite">' + echapper(ERREUR_FICHIER_FRANCAIS[langue] || ERREUR_FICHIER_FRANCAIS.en) + '</span>' +
          '</button>' +
        '</div>' +
        '<div class="lect-boutons"><button type="button" class="lect-btn mns-langue-fermer">' + echapper(T('fermer')) + '</button></div>',
        'mns-carte-langue');
      f.carte.setAttribute('aria-labelledby', 'mnsLangTitre');
      function fermerChoix() { document.removeEventListener('keydown', surTouche); f.fermer(); planifier(function () { if (bouton.parametres) bouton.parametres.focus({ preventScroll: true }); }, 300); }
      function surTouche(e) { if (e.key === 'Escape') fermerChoix(); }
      document.addEventListener('keydown', surTouche);
      f.carte.querySelector('.mns-langue-fermer').addEventListener('click', fermerChoix);
      f.voile.addEventListener('click', function (e) { if (e.target === f.voile) fermerChoix(); });
      Array.prototype.forEach.call(f.carte.querySelectorAll('.mns-langue'), function (b) {
        b.addEventListener('click', function () {
          const code = b.getAttribute('data-code');
          if (code === 'fr') {                      // toujours brisé : message bref, aucun changement
            if (b.classList.contains('mns-langue-erreur-active')) return;
            b.classList.add('mns-langue-erreur-active');
            planifier(function () { b.classList.remove('mns-langue-erreur-active'); }, 2200);
            return;
          }
          if (code === langue) { fermerChoix(); return; }
          document.removeEventListener('keydown', surTouche);
          f.fermer();
          appliquerLangue(code);
        });
      });
      planifier(function () { const a = f.carte.querySelector('.mns-langue-active') || f.carte.querySelector('.mns-langue'); if (a) a.focus({ preventScroll: true }); }, 350);
    }
    // Un seul réglage de langue pour tout le site (même clé que menu-principal.js, sac-a-dos.js, les mémoires).
    function appliquerLangue(code) {
      try { localStorage.setItem(CLE_LANGUE, code); } catch (e) {}
      if (typeof callbacks.onChangerLangue === 'function') { try { callbacks.onChangerLangue(code); } catch (e) { console.warn('onChangerLangue a échoué.', e); } }
      // Le menu se redessine dans la nouvelle langue, sans rejouer la visite.
      planifier(function () { if (typeof relancer === 'function') relancer(code); }, 320);
    }

    // ---------- Les paramètres (vrais et faux) ----------
    function ouvrirParametres() {
      const lignes = [];
      lignes.push({ id: 'son', nom: T('paramSon') });
      lignes.push({ id: 'langue', nom: T('paramLangue') });
      lignes.push({ id: 'autorisation', nom: T('paramAutorisation') });

      const f = creerFenetre(
        entete('<span class="mns-icone" aria-hidden="true">' + svg('parametres', 'mns-icone-svg') + '</span>', T('paramTitre'), 'mnsParamTitre') +
        '<div class="mns-reglages">' +
          lignes.map(function (l) {
            return '<div class="mns-reglage" data-id="' + l.id + '">' +
              '<div class="mns-reglage-info"><span class="mns-reglage-nom">' + echapper(l.nom) + '</span><span class="mns-reglage-etat"></span></div>' +
              '<button type="button" class="lect-btn lect-btn-clair mns-reglage-btn"></button>' +
            '</div>';
          }).join('') +
          '<div class="mns-entraide"></div>' +      // accord « entraide entre professeurs » (entraide-accord.js)
        '</div>' +
        '<div class="lect-boutons"><button type="button" class="lect-btn mns-param-fermer">' + echapper(T('fermer')) + '</button></div>',
        'mns-carte-param');
      f.carte.setAttribute('aria-labelledby', 'mnsParamTitre');
      function ligne(id) {
        const el = f.carte.querySelector('.mns-reglage[data-id="' + id + '"]');
        return el ? { etat: el.querySelector('.mns-reglage-etat'), btn: el.querySelector('.mns-reglage-btn') } : null;
      }
      function fermerParametres() { document.removeEventListener('keydown', surTouche); f.fermer(); bouton.parametres.focus({ preventScroll: true }); }
      function surTouche(e) { if (e.key === 'Escape') fermerParametres(); }
      document.addEventListener('keydown', surTouche);
      f.carte.querySelector('.mns-param-fermer').addEventListener('click', fermerParametres);
      f.voile.addEventListener('click', function (e) { if (e.target === f.voile) fermerParametres(); });

      // — Entraide entre professeurs : seulement pour un compte avec profil, et si le serveur répond —
      const entraide = f.carte.querySelector('.mns-entraide');
      if (window.KebBekEntraide) {
        Promise.resolve(window.KebBekEntraide.lire()).then(function (etat) {
          if (etat && etat.ok) window.KebBekEntraide.monterReglage(entraide, langue);
        }).catch(function () {});
      }

      // — Son (vrai) —
      const son = ligne('son');
      function rafraichirSon() {
        const actif = lireSon();
        son.etat.textContent = actif ? T('sonOui') : T('sonNon');
        son.btn.textContent = actif ? T('sonCouper') : T('sonActiver');
      }
      rafraichirSon();
      son.btn.addEventListener('click', function () { ecrireSon(!lireSon()); rafraichirSon(); });

      // — Langue (vrai : toujours disponible, le français est « brisé ») —
      const lg = ligne('langue');
      if (lg) {
        lg.etat.textContent = nomNatifLangue(langue);
        lg.btn.textContent = T('paramChanger');
        lg.btn.addEventListener('click', function () {
          document.removeEventListener('keydown', surTouche);
          f.fermer();
          planifier(ouvrirChoixLangue, 300);
        });
      }

      // — Autorisation du Lecteur (FAUX : le retrait échoue toujours) —
      const au = ligne('autorisation');
      function rafraichirAutorisation() {
        const accordee = lireAutorisation();
        au.etat.textContent = accordee ? T('autoAccordee') : T('autoRefusee');
        au.btn.textContent = accordee ? T('retirer') : T('accorder');
      }
      rafraichirAutorisation();
      au.btn.addEventListener('click', function () {
        au.btn.disabled = true;
        au.btn.textContent = T('enCours');
        planifier(async function () {
          const excuses = T('excuses');
          const texte = Array.isArray(excuses) ? excuses[numeroExcuse++ % excuses.length] : '';
          await fenetre({ titre: T('erreurTitre'), texte: texte, boutons: [{ label: T('ok'), valeur: 'ok' }] });
          rafraichirAutorisation();     // rien n'a changé
          au.btn.disabled = false;
          au.btn.focus({ preventScroll: true });
        }, reduit ? 0 : DUREE_ENCOURS);
      });
      planifier(function () { son.btn.focus({ preventScroll: true }); }, 350);
    }

    // ---------- Lancement ----------
    precharger(POSES, urlImage).then(function (etat) {
      if (arrete) return;
      creerPoses(etat || {});
      if (jouerTutoriel) tutoriel().catch(function (e) { console.warn('Tutoriel du menu interrompu.', e); });
      else if (porte) menuPorte().catch(function (e) { console.warn('Menu interrompu.', e); menuDirect(); });
      else menuDirect();
    });

    return {
      arreter: function () {
        arrete = true;
        minuteurs.forEach(clearTimeout);
        if (scene.parentNode) scene.parentNode.removeChild(scene);
      }
    };
  }

  // ---------- 🆕 (08-11-2026) La visite guidée est-elle DÉJÀ faite ? ----------
  // Avant, l'étape (kebbek_menu_etape) n'existait que dans le localStorage de CE navigateur : navigateur différent, fenêtre privée,
  // données du site effacées à la fermeture… et le Lecteur redemandait ses autorisations, même pour un compte déjà rendu dans la
  // première mémoire. Maintenant, avant de décider de rejouer le tutoriel (étape absente, ni ?menu= ni options.visite) :
  //   1. des traces locales de la première mémoire (position, fragments récupérés, mémoire terminée) prouvent que la visite est faite ;
  //   2. sinon, le compte (ou l'invité) : progression_chapitres contient 'menu_autorise' (écrit à la fin du tutoriel et au lancement de
  //      memoire-1.html) ou 'm1' (mémoire terminée). On attend au plus DELAI_VERIF ms ; sans réponse, on joue le tutoriel comme avant.
  // Si la visite est faite : étape = 'autorise' (menu à une ligne ; l'annonce du Lecteur suit si la mémoire est terminée).
  const CHAPITRE_VISITE = 'menu_autorise';     // chapitre_id texte libre dans progression_chapitres (même principe que 'm1')
  const DELAI_VERIF = 2500;
  function visiteUrlForcee() {
    try { return ['annonce', 'reduit', 'complet'].indexOf(new URLSearchParams(window.location.search).get('menu') || '') !== -1; } catch (e) { return false; }
  }
  function indicesLocaux() {
    try {
      const cles = ['kebbek_m1_terminee', 'kebbek_m1_position', 'kebbek_m1_f1', 'kebbek_m1_f2', 'kebbek_m1_f3', 'kebbek_m1_f4', 'kebbek_m1_f5'];
      for (let i = 0; i < cles.length; i++) if (localStorage.getItem(cles[i]) !== null) return true;
      const positions = JSON.parse(localStorage.getItem('kebbek_position_lecon_invite') || '{}');
      return !!(positions && positions[ID_PREMIERE_MEMOIRE]);
    } catch (e) { return false; }
  }
  async function indicesCompte() {
    const prog = window.KebBekProgression;
    if (!prog || typeof prog.lireProgression !== 'function') return false;
    const faites = (await prog.lireProgression()) || {};
    return !!(faites[CHAPITRE_VISITE] || faites[ID_PREMIERE_MEMOIRE]);
  }
  function memoriserVisite() {
    try {
      const prog = window.KebBekProgression;
      if (prog && typeof prog.marquerChapitreComplete === 'function') Promise.resolve(prog.marquerChapitreComplete(CHAPITRE_VISITE)).catch(function () {});
    } catch (e) {}
  }
  function verifierVisiteFaite() {
    return new Promise(function (resolve) {
      const delai = setTimeout(resolve, DELAI_VERIF);
      (async function () {
        if (indicesLocaux() || await indicesCompte()) ecrireEtape('autorise');
      })().catch(function (e) { console.warn('menu : vérification de la visite impossible, tutoriel joué.', e); })
        .then(function () { clearTimeout(delai); resolve(); });
    });
  }
  // Même signature qu'avant ; l'objet rendu fonctionne tout de suite (arreter() fonctionne aussi pendant la vérification).
  function demarrerMenuSimple(idConteneur, options, callbacks) {
    options = options || {};
    let interne = null, arrete = false;
    function relancer(code) {
      if (arrete) return;
      if (interne) interne.arreter();
      options = Object.assign({}, options, { langue: code, visite: false });
      lancer();
    }
    function lancer() { if (!arrete) interne = demarrerMenuSimpleInterne(idConteneur, options, callbacks, relancer); }
    if (!options.prof && typeof options.visite !== 'boolean' && !visiteUrlForcee() && lireEtape() === '') verifierVisiteFaite().then(lancer, lancer);
    else lancer();
    return { arreter: function () { arrete = true; if (interne) interne.arreter(); } };
  }

  window.KebBekMenuSimple = { demarrerMenuSimple: demarrerMenuSimple, SOURCES_PAR_DEFAUT: SOURCES_PAR_DEFAUT };
})();
