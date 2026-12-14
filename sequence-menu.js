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
      annonce1: '¡Ya estás de vuelta! Mientras hacíamos la primera lección, estuve trabajando en segundo plano, como me autorizaste.',
      annonce2: 'He añadido algunas partes al menú. Incluso encontré a un profesor que podrá ayudarnos con el francés… ya que, evidentemente, vamos a necesitar ayuda.',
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
      ]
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
      annonce1: 'Eccoti di nuovo! Mentre facevamo la prima lezione, ho lavorato in background, come mi hai autorizzato a fare.',
      annonce2: 'Ho aggiunto alcune parti al menu. Ho perfino trovato un insegnante che potrà aiutarci con il francese… visto che, evidentemente, ne avremo bisogno.',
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
      ]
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
      annonce1: 'Você voltou! Enquanto fazíamos a primeira lição, trabalhei em segundo plano, como você me autorizou.',
      annonce2: 'Adicionei algumas partes ao menu. Até encontrei um professor que poderá nos ajudar com o francês… já que, pelo visto, vamos precisar de ajuda.',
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
      ]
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
      annonce1: 'Ja has tornat! Mentre fèiem la primera lliçó, he estat treballant en segon pla, tal com em vas autoritzar.',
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
      ]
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
      annonce1: 'Vi revenis! Dum ni faris la unuan lecionon, mi laboris fone, kiel vi permesis.',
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
      ]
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
      annonce1: '你回来啦！我们上第一课的时候，我按你的许可在后台干了点活。',
      annonce2: '我给菜单添加了几个部分。我甚至找到了一位可以帮我们学法语的老师……毕竟，我们显然需要帮助。',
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
      ]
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
      annonce1: 'おかえりなさい！最初のレッスンをしている間、許可をいただいたとおり、裏で作業していました。',
      annonce2: 'メニューにいくつか項目を追加しました。フランス語を手伝ってくれる先生も見つけましたよ……どう見ても助けが必要そうなので。',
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
      ]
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
      annonce1: '돌아왔네요! 첫 번째 수업을 하는 동안, 허락해 준 대로 백그라운드에서 일하고 있었어요.',
      annonce2: '메뉴에 몇 가지를 추가했어요. 프랑스어를 도와줄 선생님도 찾았고요… 우리한테는 분명히 도움이 필요할 테니까요.',
      annonceFin: '메뉴는 이제 네 거예요. 천만에요.',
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
      ]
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
      annonce1: 'Bạn quay lại rồi! Trong lúc chúng ta học bài đầu tiên, mình đã làm việc ở chế độ nền, đúng như bạn cho phép.',
      annonce2: 'Mình đã thêm vài phần vào menu. Mình còn tìm được một giáo viên có thể giúp chúng ta học tiếng Pháp… vì rõ ràng là chúng ta sẽ cần giúp đỡ.',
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
      ]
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
      annonce1: 'Ou tounen! Pandan nou t ap fè premye leson an, m t ap travay an background, jan ou te pèmèt mwen an.',
      annonce2: 'M ajoute kèk pati nan meni an. M menm jwenn yon pwofesè ki ka ede nou ak fransè a… paske aparamman nou pral bezwen èd.',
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
      ]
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
      annonce1: 'Nandito ka na ulit! Habang ginagawa natin ang unang aralin, nagtrabaho ako sa background, gaya ng pinayagan mo.',
      annonce2: 'Nagdagdag ako ng ilang bahagi sa menu. May nahanap pa akong guro na makakatulong sa atin sa Pranses… dahil halatang kakailanganin natin ng tulong.',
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
      ]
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
      annonce1: 'Kamu sudah kembali! Selagi kita mengerjakan pelajaran pertama, aku bekerja di latar belakang, seperti yang kamu izinkan.',
      annonce2: 'Aku menambahkan beberapa bagian ke menu. Aku bahkan menemukan seorang guru yang bisa membantu kita dengan bahasa Prancis… karena kelihatannya kita pasti butuh bantuan.',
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
      ]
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
      annonce1: 'Daar ben je weer! Terwijl wij de eerste les deden, heb ik op de achtergrond gewerkt, zoals je me had toegestaan.',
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
      ]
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
      annonce1: 'Da bist du ja wieder! Während wir die erste Lektion gemacht haben, habe ich im Hintergrund gearbeitet, so wie du es erlaubt hast.',
      annonce2: 'Ich habe dem Menü ein paar Bereiche hinzugefügt. Ich habe sogar einen Lehrer gefunden, der uns beim Französisch helfen kann… denn wir werden offensichtlich Hilfe brauchen.',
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
      ]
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
      annonce1: 'برگشتی! وقتی داشتیم درس اول را می‌خواندیم، من همان‌طور که اجازه داده بودی در پس‌زمینه کار می‌کردم.',
      annonce2: 'چند بخش به منو اضافه کردم. حتی معلمی پیدا کردم که می‌تواند در فرانسه به ما کمک کند… چون ظاهراً به کمک نیاز خواهیم داشت.',
      annonceFin: 'منو مال توست. خواهش می‌کنم.',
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
      ]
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
      annonce1: 'Där är du ju igen! Medan vi gjorde den första lektionen arbetade jag i bakgrunden, precis som du tillät.',
      annonce2: 'Jag har lagt till några delar i menyn. Jag har till och med hittat en lärare som kan hjälpa oss med franskan… eftersom vi uppenbarligen kommer att behöva hjälp.',
      annonceFin: 'Menyn är din. Ingen orsak.',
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
      ]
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
      annonce1: 'Der er du igjen! Mens vi gjorde den første leksjonen, jobbet jeg i bakgrunnen, slik du tillot.',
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
      ]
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
      annonce1: 'Ты снова здесь! Пока мы проходили первый урок, я работал в фоне, как ты мне и разрешил.',
      annonce2: 'Я добавил в меню несколько разделов. Я даже нашёл преподавателя, который сможет помочь нам с французским… ведь нам, очевидно, понадобится помощь.',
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
      ]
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
