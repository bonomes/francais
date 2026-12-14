/* 🆕 (13-12-2026) REFONTE NARRATIVE : m1 est la PRÉPARATION, pas une mémoire. Le Lecteur, nerveux, avoue au début qu'il n'a jamais enseigné le français
   (intro en 5 bulles, séparées par « \n » dans le dictionnaire) ; Bek fait l'actrice ; les fragments sont des « scènes ». Textes réécrits en fr et en ;
   les 18 autres langues retombent sur l'anglais pour les clés modifiées (intro, c_ordre, fin, finSuite, intro2-6, fin2-6, c_rep, c_certif1), en attendant leur traduction. */
/* ==================================================================
   sequence-m1.js — « L'ESSAI DU LECTEUR » (m1) : la préparation avant la vraie première mémoire (créé le 02-11-2026 comme « première mémoire » ;
   ce n'est plus une mémoire, voir la refonte du 13-12-2026 ci-dessus). L'id technique reste « m1 ».

   Ce que Bek « se rappelle » : elle mange un sandwich, puis une poutine.
   Ce que l'élève apprend (dans cet ordre de priorité) :
     1. l'ordre de la phrase : sujet – verbe – objet ;
     2. les noms ont un genre : un sandwich / une poutine ;
     3. un 2e verbe en -er (« je parle » → « je mange » : -e après « je »).

   Déroulé (une mémoire = 6 étapes, voir plan dans la fiche kebbek-memoire-1) :
     1. « Je mange. » — on touche les mots (voix + sens) ; remarque sur le -e.
     2. « Je mange un sandwich » en 3 passages :
          lecture (mots cliquables) → ordre (le souvenir « s'efface » : on
          replace les mots) → écriture (quelques mots à compléter).
     3. « Je mange une poutine » : mêmes 3 passages, mais on écrit TOUTE la phrase.
     4. Image : Bek mange un sandwich — « Tu es Bek. Que fais-tu maintenant ? »
     5. Image : Bek mange une poutine — même question (réponse écrite, sans aide).
     6. Exercice audio : on entend la phrase, on choisit les bonnes cases.
   Après chaque notion, une petite carte « Savais-tu ? » (culture).

   Le Lecteur commente : indices, remarques sarcastiques, piques.
   Bek joue la comédie (« actrice ») : le Lecteur ne sait rien d'elle et ne juge que son jeu. À la poutine, son enthousiasme reste bas
   (un indice pour plus tard — le système Bravo ; rien n'est expliqué ici).
   🆕 (14-12-2026) Hésitation : après ~25 s sans geste dans un exercice guidé (jamais dans l'épreuve), le Lecteur glisse une pique (quipHesite, 2 fois au plus ;
   options.delaiHesite pour les essais).

   VOIX : audio/fr/<voix>_<id>_<version>.mp3 (ou .wav), ex. bek_je_01.mp3  s'il existe (enregistrements de Raphaël, à venir),
   sinon la synthèse vocale du navigateur. Ids : les mots (je, mange, un, une,
   sandwich, poutine, parle, francais) et les phrases (m1-je-mange,
   m1-je-mange-un-sandwich, m1-je-mange-une-poutine, m1-je-parle-francais).

   IMAGES manquantes (à produire) : images/m1/bek_mange-sandwich_01-01.webp et
   images/m1/bek_mange-poutine_01-01.webp. Tant qu'elles n'existent pas, Bek
   garde une pose existante et une vignette dessinée (SVG) montre l'aliment.

   Dépend de : sequence-reveil-bek.css (.rbek-scene, .rbek-bek, .rbek-pose),
   sequence-lecteur.css/.js (bulle et icône du Lecteur), sequence-m1.css.
   Facultatif : window.KebBekMots (mots.js) — les mots appris y sont ajoutés.

   🆕 (07-11-2026) EXERCICES D'ÉCOUTE : Bek prend la pose « écoute-moi » (elle nous regarde, la main à plat sur la poitrine) au lieu d'une pose liée
   à la phrase, qui donnait la réponse. Sa bouche s'ouvre et se ferme pendant que la voix parle (ou que la synthèse lit), puis reste fermée.
   Images : images/m1/bek_ecoute-moi_01-01.webp et bek_ecoute-moi_bouche-ouverte_01-01.webp (repli : pose « observe », sans animation).
   Exception : une phrase « Je mange… » (sandwich, poutine, ou « Je mange. » seul, en alternance) montre Bek avec l'aliment : elle dit la phrase,
   puis mange une fois quand la voix s'arrête (images mange-sandwich / mange-poutine : toutes celles de la boucle sont requises).
   🆕 Pizza : trois images — bek_mange-pizza_01-01 (grand sourire : la pose des leçons), bek_mange-pizza_bouche-fermee_01-01 (repos) et
   bek_mange-pizza_bouche-ouverte_01-01 (en parlant). Dans l'exercice d'écoute d'une phrase avec « pizza », elle tient sa part et sa bouche
   alterne repos / parle pendant la voix (pas de mastication). Sans les deux dernières : pose « écoute-moi ».
   🆕 Film : deux images — bek_regarde-film_01-01 (la pose des leçons, et le repos : bouche fermée) et bek_regarde-film_bouche-ouverte_01-01
   (en parlant). Dans l'exercice d'écoute d'une phrase avec « film » ou « télé » (« Je regarde un film. », « J'aime regarder la télé. »), Bek garde
   sa télécommande, face à l'écran, et sa bouche alterne repos / parle pendant la voix. Sans la version bouche ouverte : pose « écoute-moi ».
   Les deux images ont le même cadre ; la lueur de l'écran (à gauche) fait partie de l'image.
   🆕 Sandwich regardé : deux images — bek_regarde-sandwich_01-01 (la pose des leçons, et le repos : bouche fermée) et
   bek_regarde-sandwich_bouche-ouverte_01-01 (en parlant). Dans l'exercice d'écoute d'une phrase avec « regarde » + « sandwich »
   (« Je regarde le sandwich. »), Bek garde son sandwich, sans le manger, et sa bouche alterne repos / parle pendant la voix.
   Sans la version bouche ouverte : pose « écoute-moi ».
   🆕 Poutine regardée : deux images — bek_regarde-poutine_01-01 (la pose des leçons, et le repos : bouche fermée) et
   bek_regarde-poutine_bouche-ouverte_01-01 (en parlant). Dans l'exercice d'écoute d'une phrase avec « regarder » + « poutine »
   (« J'aime regarder la poutine. »), Bek garde sa poutine, sans la manger, et sa bouche alterne repos / parle pendant la voix.

   🆕 (03-11-2026) FRAGMENT 3 (anciennement 2) — options.fragment = 3 : « REGARDER ».
   La mémoire est faite de fragments ; celui-ci enseigne le verbe « regarde » (en -er, comme « mange »).
   Mots introduits : regarde, film (masculin : un film). « mange » revient en rappel.
   Déroulé (mêmes 6 segments) :
     1. « Je regarde. » + remarque : verbe en -er, et l'objet vient directement (pas de petit mot) ;
     2. « Je regarde un film. » — lecture, ordre (pièges : une, mange), écriture (regarde, film) + carte « film » ;
     3. « Je regarde une poutine. » — lecture, ordre (piège : un), écriture de la phrase entière ;
     4. contraste : Bek REGARDE un sandwich (image), puis le MANGE (image existante) — le verbe change tout ;
     5. exercice audio : « Je regarde. », « Je regarde un film. », puis le rappel « Je mange une poutine. »
   Voix : ids m1-je-regarde, m1-je-regarde-un-film, m1-je-regarde-une-poutine, m1-je-regarde-un-sandwich, regarde, film.
   Images à produire (repli : pose existante + vignette dessinée) :
     images/m1/bek_regarde-film_01-01.webp, bek_regarde-sandwich_01-01.webp, bek_regarde-poutine_01-01.webp.
   options.suite = true (fragments 1 et 2, et 3 tant que le 4 n'existe pas) : le Lecteur dit que le souvenir n'est pas encore entier (au lieu de « reconstitué »).
   Textes nouveaux : fr + en + ja (japonais traduit le 08-11-2026) ; les 17 autres langues retombent sur l'anglais (à traduire).
   🆕 (05-12-2026) v38 :
     • ÉTAL À L'ARRIVÉE SUR LA CARTE « REMARQUE » : « un » (un seul objet) est posé SANS animation à l'instant où la carte apparaît (avant, l'étal passait à « un » au même moment, puis à « le »
       3,2 s plus tard, pendant la lecture) ; il reste ETAL_DEPART = 2,8 s, puis « un » devient « le » (pastille qui pulse). La boucle continue ensuite comme avant ; un clic sur l'étal rejoue tout de suite.
     • PHRASE À TRADUIRE : dans les exercices d'écriture (ecrire sans « sansTraduction », et ecrireFin), la traduction est l'énoncé : elle passe en gros (1,3 rem), en gras, droite, sur fond doux
       (m1-trad-cible, TRAD_CSS injecté). Dans la lecture elle reste discrète (sens de la phrase). Les exercices d'écoute n'affichent pas de traduction.
     • REMARQUES ADAPTÉES À LA LANGUE (comme noteG au v37) : noteL (un/une, le/la) : « comme chez toi » avec les articles de la langue (en, es, it, pt, ca, de, nl, sv, no) ; explication plus longue
       pour celles qui n'en ont pas ou autrement (zh, ja, ko, vi, id, tl, fa, ru, eo, ht). noteJ (je → j') : courte pour it et ca (élision connue) ; l'apostrophe et la prononciation en un seul mot
       expliquées ailleurs (eo inchangée). noteE (-e muet) : on précise d'abord que le verbe change de terminaison selon le sujet pour en, eo, zh, ja, ko, vi, ht, tl, id, sv, no. Le français ne change pas.
       Restent identiques pour toutes les langues : noteI (infinitif après « aimer ») et noteR (déjà adaptée : elle nomme la préposition de chaque langue).
   🆕 (06-12-2026) v39 :
   🆕 (13-12-2026) v43 (suite 2) — ÉVALUATION DU LECTEUR : avant l'épreuve, il annonce qu'il va évaluer l'élève (ev_intro) ; à la fin, il donne une évaluation générale (evaluerEpreuve) :
     section ratée plus d'une fois sur deux → « répéter la section n » ; < 60 % → reprendre ; 60-79 % → « réviser A / B » ; ≥ 80 % satisfait ; ≥ 90 % confiant ; 100 % sans tolérance → aux anges.
     Résultat dans onTermine : info.evaluation = { taux, niveau, sections }. 7 clés (ev_*) dans les 20 langues, relecture native à faire.
   🆕 (08-12-2026) v43 (suite) — POSES, SURLIGNAGE, ABANDON, SIGNALEMENT :
     • Surlignage des mots clés : le dégradé laissait le haut transparent (coins du haut invisibles, « tronqué ») ; fond plein, interligne 1,5.
     • Épreuve : Bek change de pose par type d'exercice (dictée : solennelle ; compréhension : examine ; libre : penchée ; défis : concentrée / très concentrée ; révision : compréhensive) et réagit aux réponses
       des dictées et des défis (juste : heureuse ; erreur : perplexe ; dernier essai raté : déçue) ; émue au récapitulatif. Images de images/reveil, bouche ouverte quand elle existe.
     • Épreuve (hors répétition ?seul=1) : avertissement avant de commencer (Lecteur) ; « Quitter » demande confirmation avec un texte propre à l'épreuve et appelle callbacks.onAbandon({ motif, repondues, total, resultats })
       (les réponses déjà validées restent, les autres comptent comme des erreurs ; le professeur voit le nombre d'abandons). La page passe options.seul.
     • « Signaler un problème » sous chaque question écrite SI la page fournit callbacks.onSignalement(info) (réponse à accepter / enregistrement qui ne correspond pas) ; réservé aux élèves avec assistance active.
     • 13 nouvelles clés dans les 20 langues (ep_avert, quitter_*_ep, sig_*) : relecture native à faire.
   🆕 (08-12-2026) v43 — RÉVISION ET « J'AIME JOUER » :
     • Révision : une ligne annonce qu'on peut toucher une phrase pour l'entendre (+ petit haut-parleur sur chaque phrase) ; deux modes : « Liste » (comme avant) et « Par thème » (Je + -er, un / une, le / la, J'aime…), plusieurs thèmes à la fois.
       4 nouvelles clés dans les 20 langues : rev_ecoute, rev_mode_liste, rev_mode_themes, rev_themes_aide (relecture native à faire).
     • Épreuve, « qu'est-ce que Bek aime faire ? » (jouer) : la poupée bouge pendant la question ; « J'aime jouer avec la / une / ma poupée », « avec Nagar », « J'aime tenir la / une poupée », « tenir Nagar » sont acceptés.
   🆕 (07-12-2026) v42 — MISE EN PAGE QUI DÉFILE, RÉVISION, VALIDATION, FORMULATIONS ACCEPTÉES :
     • La scène défile (une carte plus haute que l'écran ne sort plus de l'écran, le haut reste atteignable) ; liste de verbes plus compacte.
     • Avant l'épreuve (fragment 6) : le Lecteur propose une « révision » (offreRevision) : phrases à retenir (touchables), règles déjà vues, rappel « as-tu bien vu ce que Bek mange ? ».
     • Récapitulatif de l'épreuve : bouton « Demander la validation par un professeur » SI la page hôte fournit callbacks.onDemandeValidation (voir progression.demanderValidationEpreuve).
     • Épreuve, question « qu'est-ce que Bek aime faire ? » (télé) : « la télévision », « J'aime la télé. », « J'aime la télévision. » sont acceptés.
   🆕 (06-12-2026) v41 — RAPPELS SANS AMBIGUÏTÉ : « Je mange la pizza. » ne disait pas s'il fallait « la » ou « une ». Les trois rappels (fragments 2, 3, 4) affichent maintenant la phrase dans la langue de
     l'élève (en évidence, comme les exercices d'écriture) et l'étal de la leçon : un seul objet = « un / une » ; trois objets dont un en valeur = « le / la » (« on parle de CETTE pizza »).
   🆕 (06-12-2026) v40 — CORRECTION DE LA v39 : la paire « bouche fermée / bouche ouverte » de la pizza n'est PAS une pose de repos à compléter : c'est la séquence qui suit le grand sourire
     (même position de la pizza). Aucune image « grand sourire, bouche ouverte » n'est à produire : l'emplacement 'bek-pizza-sourire-ouverte' est retiré (il apparaissait à tort comme « introuvable »
     dans la console). Comportement inchangé : grand sourire → (voix) fermée / ouverte → grand sourire.
   🆕 (06-12-2026) v39 :
     • LÈVRES DE LA PIZZA : la pose des leçons « Bek mange la pizza » (grand sourire) n'avait aucune version « bouche ouverte » : elle restait fixe pendant la voix (leçons, rappel, écriture,
       « Réécouter »). Sa bouche ouverte existante va avec la pose de REPOS (sourire bouche fermée) : pendant la voix, bekParle() alterne maintenant repos / bouche ouverte, puis revient au grand
       sourire. (Précisé en v40 : c'est le comportement voulu ; aucune image « grand sourire, bouche ouverte » n'est nécessaire.)
     • IMAGES INTROUVABLES : le module les remplaçait sans rien dire ; la console liste maintenant celles qui manquent, avec l'adresse cherchée (message « sequence-m1 : N image(s) de Bek introuvable(s) »).
     • Poses des étapes encore sans bouche ouverte : bek-observe et bek-heureuse-ferme (images/reveil) ; leurs écrans restent fixes pendant la voix.
   onTermine({ mots, fragments }) : fragments = numéro du fragment terminé.

   🆕 (03-11-2026) RENUMÉROTATION — la mémoire compte maintenant 3 fragments (un 4e, « j'aime », est prévu) :
     1. « Je mange »  (options.fragment = 1, par défaut) ;
     2. « un/une, le/la » (options.fragment = 2) : NOUVEAU. Mots introduits : le, la, pizza. Rappel : mange, un, une, sandwich, poutine.
        Notion : « un/une » = une chose nouvelle ; « le/la » = la chose dont on parle, déjà connue. Masculin : un → le ; féminin : une → la.
        Déroulé (6 segments) :
          0. « Je mange le sandwich. » (lecture) + carte de remarque un→le, une→la ;
          1. « Je mange la poutine. » : lecture, ordre (pièges : le, une), écriture de l'article ;
          2. « Je mange une pizza. » puis « Je mange la pizza. » : ordre, ordre, écriture + carte « pizza » ;
          3. sandwich : une chose NOUVELLE (« un ») puis la MÊME chose, connue (« le ») — construction de phrases ;
          4. poutine : même contraste (« une » puis « la ») ;
          5. exercice audio : « Je mange le sandwich. », « Je mange la poutine. », « Je mange la pizza. »
        Voix (ids) : m1-je-mange-le-sandwich, m1-je-mange-la-poutine, m1-je-mange-une-pizza, m1-je-mange-la-pizza, le, la, pizza.
        Images (livrées) : images/m1/bek_mange-pizza_01-01.webp (leçons), _bouche-fermee_ (repos) et _bouche-ouverte_ (en parlant). Repli : pose « observe » + vignette dessinée.
        Textes nouveaux : fr + en + ja (les 17 autres langues retombent sur l'anglais).
     3. « Je regarde » (options.fragment = 3) : l'ancien fragment 2, inchangé (textes : intro3, fin3).
     4. « J'aime » (options.fragment = 4) : NOUVEAU. Mots introduits : j', aime, manger, regarder, jouer, télé.
        Notions : « je » devant une voyelle devient « j' » (élision ; vaut aussi pour le, la…) ; après « aimer », le verbe reste à
        l'infinitif (la forme de base : mang-er, regard-er, jou-er). L'élision est montrée par DEUX tuiles (« j' » = sujet, « aime » = verbe).
        Déroulé (6 segments) :
          0. « J'aime la poutine. » : lecture, carte sur l'élision (je + aime → j'aime ; je mange ne change pas), ordre (piège : je),
             écriture de « j'aime » ;
          1. « J'aime manger. » : lecture, carte sur l'infinitif, ordre (piège : mange), écriture de « manger » ;
          2. « J'aime regarder la télé. » : lecture, ordre (piège : regarde), écriture de la phrase, carte « télé » ;
          3. « J'aime jouer. » : lecture, ordre, écriture ;
          4. dictée de deux phrases NOUVELLES : « J'aime regarder la poutine. » (clin d'œil au fragment 3), « J'aime manger la poutine. » ;
          5. exercice audio : « J'aime manger. », « J'aime regarder la télé. », « J'aime jouer. »
        Voix (ids) : j, aime, manger, regarder, jouer, tele, m1-jaime-la-poutine, m1-jaime-manger, m1-jaime-regarder-la-tele,
        m1-jaime-jouer, m1-jaime-regarder-la-poutine, m1-jaime-manger-la-poutine. (Le mot « j' » se dit « j » [ʒ] : à enregistrer.)
        Images (repli : pose « observe » + vignette) : images/m1/bek_aime-jouer_01-01.webp (repos), _bouche-ouverte_01-01 (en parlant),
        puis _poupee-haut_01-01 à _01-05 (cinq mouvements avec la poupée, une fois la voix finie). Les autres segments réutilisent
        les images existantes (Bek à la poutine, au sandwich, devant le film).
     5. LA RÉPARATION (options.fragment = 5) : NOUVEAU — le CADRE (squelette) de la réparation, à ajuster. Format « séquence-mémoire » :
        l'élève fait seul ce qui était guidé avant. Le souvenir abîmé est un petit récit de 6 phrases qui réemploie TOUT (fragments 1 à 4) ;
        l'image de Bek s'éclaircit à mesure que les phrases sont réparées. Pour chaque phrase : certains mots sont déjà en place
        (de plus en plus rares : 2, 2, 1, 1, 0, 0), les mots manquants sont dans une banque avec des pièges, le mot juste va dans la
        prochaine case libre (un mauvais mot : la tuile se secoue, pique du Lecteur, indice après 2 erreurs, mot placé après 3 — jamais bloquant).
        Le clavier marche comme dans la séquence-mémoire : on tape, et dès qu'UN SEUL mot de la banque commence par ces lettres il se place
        (« j » + apostrophe valide « j’ » ; Espace/Entrée valide le mot tapé en entier ; Retour arrière/Échap effacent). Le bouton « Réécouter »
        redit la phrase. Pas de carte de remarque, pas de lecture : le Lecteur ne parle qu'entre deux phrases.
        TOUT SE RÈGLE DANS LE TABLEAU REPARATION (phrases, mots déjà placés, pièges, image, pique d'après). Le CSS propre à ce mode est
        injecté par le script (REPARATION_CSS) : à déplacer dans sequence-m1.css si tu préfères. C'est la FIN de la mémoire (onTermine).
     🆕 (07-11-2026) « LE / LA » DANS LE FRAGMENT 3 ET « JE JOUE » DANS LE FRAGMENT 4 :
        • Fragment 3 : « Je regarde la poutine. » s'ajoute au segment 2 (ordre + écriture de l'article) ; au segment 3, « Je regarde un sandwich. »
          est suivi de « Je regarde le sandwich. » (le MÊME sandwich, maintenant connu) ; au segment 4, Bek MANGE ce sandwich : « Je mange le sandwich. »
          (avant : « un sandwich »). L'exercice audio devient : « Je regarde un film. », « Je regarde le sandwich. », « Je mange la poutine. »
        • Fragment 4 : après « J'aime jouer. », une construction « Je joue. » (image de Bek qui joue) oppose la forme conjuguée (jou-e) à l'infinitif
          (jou-er). Nouveau mot : « joue » (voix : bek_joue_01). L'exercice audio du fragment 4 : « J'aime manger. », « J'aime jouer. », « Je joue. »
        Nouvelles voix (phrases) : bek_je-regarde-la-poutine_01, bek_je-regarde-le-sandwich_01, bek_je-joue_01 ; (mot) bek_joue_01.
     🆕 (04-11-2026) QUITTER ET CONTINUER PLUS TARD : options.reprendreA = n (1 à 5) reprend le fragment au segment n (n segments déjà faits ;
        l'introduction est remplacée par « On reprend là où on s'était arrêtés »). callbacks.onPosition({ fragment, segment }) est appelé au début
        de chaque segment (jamais à 0 ni à la fin) : la page hôte y garde la position (voir memoire-1.html). Le bouton « ‹ » ouvre une
        confirmation « Quitter et continuer plus tard ? » (Quitter / Rester) ; onQuitter n'est appelé que si l'élève confirme.
     🆕 (07-11-2026) FLÈCHE DE RETOUR (fragments 1 à 4) : un bouton rond « ← » à gauche de la barre de progression. Premier appui : on rejoue l'étape
        en cours depuis son début (si l'élève a déjà passé son premier écran) ; sinon, on revient à l'étape précédente. Grisée sur le tout premier écran.
        Pas d'introduction au retour (option interne _retour). demarrer() reconstruit la scène à l'étape voulue (reprendreA) : la poignée rendue
        à la page hôte reste valable. Textes : retour_etape. Style : RETOUR_CSS (injecté). Pas de flèche au fragment 5 (réparation).
   🆕 (08-11-2026) ÉTAL REVU (fragment 2) : il quitte les pieds de Bek et s'affiche dans la carte de leçon, juste au-dessus de la zone d'exercice,
      avec de plus gros dessins. Il n'existe plus de mode « sous les pieds de Bek ». « un / une » : UN SEUL objet (v33) ; pause (ETAL_PAUSE) ; les deux
      autres apparaissent, s'estompent, et celui du milieu grossit avec un halo violet : « le / la » (v33). Sur la carte « Remarque » l'animation tourne en boucle ; ailleurs elle
      joue au changement d'état. Un clic rejoue (↻) ; la pastille pulse quand son mot change ou quand l'élève pose un article dans la phrase.
      Sandwich redessiné (pain de mie et garniture en couches : plus de ressemblance avec un hamburger). Version : 29 (voir console). Exercices d'écoute : « J'aime manger la poutine » reprend les images où elle mange la poutine, « J'aime manger » un aliment en alternance ; « joue » ajouté au choix de « Je joue. » (et la banque contient toujours tous les mots de la phrase). Astuces du Lecteur : plus longues (selon le texte), pause au survol, et l'icône reste cliquable pour les revoir. Voix : plus de fin de phrase coupée (attente 4,5 s + respiration). Lecture : seuls les mots nouveaux sont à toucher (✦), les mots touchés sont marqués (✓). Écriture « j’aime » : une seule case, deux étiquettes (sujet | verbe). L'étal est aussi dans le fragment 3 (un film ; une → la poutine ; un → le sandwich).
   🆕 (08-11-2026) SAISIE AU CLAVIER dans « ordre » et « construire » (reprise de sequence-memoire) : taper la lettre d'un mot le pose dès qu'il est
      seul à commencer ainsi ; si deux mots restent possibles (un/une, mange/manger, le/la), on continue de taper ; Entrée ou Espace pose le mot
      tapé en entier (« mange » → mange) ; « ’ » pose « j’ » ; Retour arrière / Échap effacent ; la fin d'un mot posé est avalée (« poutine » tapé
      d'une traite). Construction : Entrée (rien de tapé) valide la phrase, Retour arrière retire le dernier mot. Astuce affichée une seule fois
      (clé kebbek_astuce_clavier, partagée avec sequence-memoire ; jamais sur un écran tactile). La réparation (fragment 5) garde sa saisie.
   🆕 (08-11-2026) SCÈNE D'ABORD, ENCADRÉ ENSUITE : au début de chaque fragment (1 à 6) et à un point de repos au milieu (fragments 1, 2, 3, 4 et 6 ;
      table SCENES), Bek apparaît grande et centrée avec son animation (elle mange, le cœur monte pour « aime », sinon elle respire doucement) pendant
      que l'encadré est caché ; il se dévoile ensuite en fondu et Bek glisse à sa place. La position de Bek est mesurée à l'exécution (aucune dépendance
      à sequence-m1.css). Un clic, Entrée ou Espace passent la scène ; durées SCENE_DUREE / SCENE_DUREE_MANGER ; mouvement réduit : fondu seulement ;
      aucune scène au retour en arrière (flèche) ni à la reprise au milieu d'un fragment.
     Un « ' » ou un « ’ » tapé sont équivalents ; « jaime » ou « j aime » donnent « Presque ! N'oublie pas l'apostrophe. »
   🆕 (09-11-2026) v32 :
     • BANDE DE MOTS : au tout premier niveau (BANDE_FRAGMENTS = [1]), la phrase entière à écrire de mémoire a, sous le champ, un bouton replié « Voir les mots »
       qui déplie les mots de la phrase DANS LE DÉSORDRE (jamais dans l'ordre) ; un clic sur un mot le fait entendre sans l'insérer. Après une erreur, le bouton se
       met à battre doucement. options2.bande: true / false de ecrire() force ou retire la bande pour un exercice précis.
     • POINTS DE REPOS : SCENES[n].repos peut être une liste (fragment 1 : avant les images ET avant l'exercice d'écoute, c'est-à-dire après l'écriture de mémoire).
     • Pas de scène d'ouverture à la reprise (reprendreA) ni au retour en arrière — la console le dit maintenant ; options.scenes: true la force (test, « refaire »).
   🆕 (09-11-2026) v33 — L'ÉTAL, « UN » CONTRE « LE » (fragments 2 et 3, carte « Remarque ») :
     • « un / une » : UN SEUL objet visible (centré, cerclé d'ambre), pastille ambre. « le / la » : les TROIS objets sont là, celui du milieu seul est en valeur
       (halo violet, plus gros), les deux autres s'estompent ; pastille violette. C'est le même objet qui reste d'un état à l'autre : « un sandwich » devient
       « le sandwich » (celui qu'on regardait déjà). Les cases 1 et 3 se replient en largeur (0) en mode « un » et se déploient en mode « le ».
     • Le balayage et le soulignement sous chaque objet (v31-v32) disparaissent : etalBalayage, etalBalayageStop, ETAL_PAS et leur CSS sont retirés.
     • Boucle de la remarque : « un » ETAL_PAUSE = 3,2 s, « le » ETAL_PAUSE_CONNU = 4 s. Un clic sur l'étal rejoue (le → un → le) ; mouvement réduit : pas d'animation.
   🆕 (09-11-2026) v34 — VOIX D'OUVERTURE DES EXERCICES D'ÉCOUTE (« parfois, l'audio de l'exercice suivant n'embarque pas ») :
     • Une voix lancée au début d'un écran (exercice d'écoute, dictée, réparation) part tout de suite (direAuDebut) et seulement si l'écran n'a pas changé (ecranId).
       Avant, elle était mise en file derrière une voix éventuellement « fantôme » (attente jusqu'à 4,5 s, annulable par n'importe quel appel).
     • La file d'attente ne touche plus à jetonVoix : avant, une phrase mise en file faisait abandonner en silence la voix en cours de chargement (essai .mp3 → repli .wav).
     • Un refus du navigateur (NotAllowedError) ou une interruption (AbortError) ne marque plus le fichier comme « introuvable » : avant, tout le reste de la session passait
       à la voix de synthèse pour cette phrase, même avec « Réécouter ».
     • Si la voix d'une phrase ne démarre pas (lecture refusée, ou aucun son 2,5 s après la demande), le bouton « Réécouter » clignote trois fois, et la console dit pourquoi
       (« sequence-m1 : la voix de la phrase n'a pas démarré — … »). Le clignotement s'arrête dès qu'une voix repart.
   🆕 (10-11-2026) v35 — ÉCRIRE AU CLAVIER DANS LES FRAGMENTS 2 À 4 (avant : seulement au fragment 1 pour « ce qu'on voit » et « ce qu'on entend »). Aucune étape ajoutée :
     la barre de progression et les reprises sauvegardées restent identiques.
     • Écoute écrite (ecrireAudio) : le DERNIER élément de l'étape d'écoute est à écrire (sans traduction, bande « Voir les mots » repliée) : fragment 2 « Je mange la pizza. »,
       fragment 3 « Je mange la poutine. », fragment 4 « Je joue. ». Consigne c_ecoute_ecris (1re phrase de c_dictee, dans les 20 langues).
     • Voir → écrire : fragment 2, étape 4 (la poutine : « une » en cases, puis « la » écrit) ; fragment 3, étape 4 (« Je mange le sandwich. »).
     • BANDE_FRAGMENTS = [1, 2, 3, 4] : toute phrase entière à écrire propose la bande de mots repliée. Fragment 6 : inchangé (sa propre liste).
   🆕 (10-11-2026) v37 — LE GENRE EXPLIQUÉ : carte « Masculin et féminin » (noteG_titre / noteG, 20 langues) au début de l'étape « Je mange un sandwich. » du fragment 1, donc avant
     la première phrase avec « un ». Texte adapté : court pour les langues qui ont un genre (es, it, pt, ca, ru, de, nl, sv, no : « comme chez toi, mais seulement deux, et pas toujours le même »),
     plus long pour celles qui n'en ont pas (en, zh, ja, ko, vi, id, tl, ht, fa, eo : ce que c'est, que ça ne désigne pas un homme ou une femme, qu'il faut apprendre le mot avec son petit mot).
   🆕 (10-11-2026) v36 — SIX NOUVELLES PHRASES, RAPPELS, FIN DU VERBE :
     • Six phrases (voix bek_<id>_01.mp3, dans audio/fr/) : « Je regarde le film. », « Je regarde une pizza. », « Je regarde la pizza. », « J'aime manger un sandwich. »,
       « J'aime manger la pizza. », « J'aime regarder un film. ». Aucun mot nouveau. Clés tr_… et consignes dans les 20 langues (relecture native à faire).
     • RÉPARTITION. Fragment 3 : « le film » à l'étape 2 (un → le, comme la poutine à l'étape suivante) ; « Je regarde une pizza. » (cases) et « Je regarde la pizza. » (écrit) apparaissent
       POUR LA PREMIÈRE FOIS dans l'exercice d'écoute final. Fragment 4 : « J'aime manger la pizza. » à l'étape 2 (fin du verbe) ; « J'aime manger un sandwich. » (cases) et
       « J'aime regarder un film. » (écrit) apparaissent pour la première fois dans l'exercice d'écoute final.
     • RAPPELS (rappel() : une phrase déjà vue, à construire de mémoire, au début de l'étape 0, sans étape ajoutée) : fragment 2 « Je mange un sandwich. » (fragment 1) ;
       fragment 3 « Je mange la pizza. » (fragment 2) ; fragment 4 « Je regarde le film. » (fragment 3). Consigne c_rappel.
     • FIN DU VERBE (ecrireFin() : « Je regard_ un film. », « J'aime mang_ la pizza. »). On n'écrit que la terminaison (« e », ou « er » à l'infinitif) ; tout le reste est donné.
       Fragment 3, étape 3 (« Je regard_ un film. ») ; fragment 4, étape 2 (« J'aime mang_ la pizza. »). Consigne c_finale ; trois erreurs : la réponse apparaît.
     • Nouvelle pose à produire : « Bek regarde une pizza » (bek-regarde-pizza, bek-pizza-regarde-ouverte). Sans les images : pose « observe » + vignette dessinée de la pizza.
     • Exercices d'écoute finaux : fragment 3 = « film » (rappel), « Je regarde une pizza. », écrit « Je regarde la pizza. » ; fragment 4 = « J'aime manger un sandwich. », « J'aime jouer. »,
       écrit « J'aime regarder un film. ». (« Je mange la poutine » et « Je joue » écrits de la v35 sont retirés : déjà pratiqués à l'étape précédente.)
   onTermine({ mots, fragments }) : fragments = numéro du fragment terminé.

   🆕 (08-11-2026) v30 :
     • VOIX : plus d'écho de l'écran précédent. voixActive() compte aussi la phrase mise en file et la synthèse qui démarre (≈ 70 ms) ;
       vider() coupe la voix à chaque nouvel écran.
     • CŒUR : quand la voix dit « aime » (phrase ou mot), un cœur SVG monte au-dessus de la tête de Bek (partout : leçons du fragment 4, réparation, fragment 6).
     • PREMIER ÉCRAN DU FRAGMENT 1 : Bek tient son sandwich et le mange en boucle (pose fixe si les images de la boucle manquent).
     • FRAGMENT 6 (options.fragment = 6) : L'ÉPREUVE, 11 segments (ETAPES_6) : 4 dictées (écrites à la main, aucune case, liste de mots NON touchable, « Réécouter »),
       3 questions sur image (« Que fais-tu ? », « Qu'est-ce que tu aimes faire ? » avec cœur), 1 compréhension (les trois aliments de Bek avec un/une, vérifiée : 2 essais,
       champs verts/rouges, réponse montrée après le dernier raté), 1 question libre (jamais notée ; boutons Copier / Tout copier), 2 défis (« étudier » : « j'étudie », puis « j'aime étudier »).
       Le Lecteur explique la situation (intro6, lec_certif, lec_libre, lec_defi). Deux essais pour dictée / image / défi ; après le dernier raté, la réponse n'est PAS montrée (sauf la compréhension, qui est vérifiable : champs verts/rouges, 2 essais, réponse montrée à la fin).
       ACCENTS_TOLERES (en haut) : accent ou apostrophe seuls = « presque » (accepté). Le module ne stocke rien :
       callbacks.onResultat({ cle, type, question, reponse, statut, attendu, essais }) à chaque réponse ; onTermine({ mots, fragments: 6, resultats, bilan }).
       statut : ok | presque | partiel | non | libre | passe. Les résultats survivent à la flèche de retour (le module les garde le temps de la session) ;
       pour un « quitter et continuer plus tard », c'est la page hôte qui garde ceux reçus par onResultat.
       Textes : les 20 langues (fr, en, ja + 17 traduites le 08-11-2026 : à faire relire par des locuteurs natifs). Le fragment 5 garde son onTermine : c'est la page hôte qui enchaîne sur le 6.

   @param {string} idConteneur
   @param {object} options   : langue ; dossierAudio ('audio/fr/') ; voix ('bek') ; versionVoix ('01') ; voixLangue ('fr-CA') ;
                               imageLecteur ; sources { pose: url }
   @param {object} callbacks : onTermine({ mots, fragments }) ; onQuitter() ; onPosition({ fragment, segment })
   Principe du projet : le module ne navigue jamais lui-même.
   🆕 Textes : les 20 langues du projet (fr, en, es, it, pt, ca, eo, zh, ja, ko, vi, ht, tl, id,
   nl, de, fa, sv, no, ru). Tutoiement ; « poutine » reste en lettres latines en ko, ru et fa
   (sa transcription locale se lit comme le nom du président russe). À faire relire par des
   locuteurs natifs, surtout les piques du Lecteur (quip*).
   ================================================================== */
(function () {
  'use strict';

  const CLE_LANGUE = 'kebbek_langue';
  const CLE_SON = 'kebbek_son';
  const MOTS_APPRIS = ['mange', 'un', 'une', 'sandwich', 'poutine'];
  // 🆕 (03-11-2026) Fragment 2 : « regarder ». Mots introduits (le rappel de « mange » ne compte pas).
  const MOTS_APPRIS_2 = ['le', 'la', 'pizza'];       // fragment 2 : un/une, le/la
  const MOTS_APPRIS_3 = ['regarde', 'film'];       // fragment 3 : regarder (ancien fragment 2)
  const MOTS_APPRIS_4 = ['j', 'aime', 'manger', 'regarder', 'jouer', 'joue', 'tele'];   // fragment 4 : j'aime + infinitif
  const MOTS_APPRIS_5 = [];                       // fragment 5 : la réparation n'apprend aucun mot nouveau
  const MOTS_APPRIS_6 = [];                       // fragment 6 : l'épreuve n'apprend aucun mot nouveau
  const ETAPES_TOTAL = 6;
  // 🆕 (08-11-2026) Fragment 6 (l'épreuve) : longueur VARIABLE. 11 segments = 4 dictées + 3 images + 1 compréhension + 1 question libre + 2 défis.
  //   Les autres fragments gardent 6 segments. Pour ajouter/retirer une question : modifier segmentsDuFragment() ET ce nombre.
  const ETAPES_6 = 11;
  // 🆕 v43 : version du CONTENU de l'épreuve (questions, formulations acceptées, textes). À augmenter quand on change ce qui est demandé ou accepté ; elle est rangée dans le bilan de chaque passation
  // (page → enregistrer_epreuve), pour qu'une ancienne passation reste lisible avec les règles de son époque. 1 = v43 (formulations « télévision », « poupée »/« Nagar » ajoutées).
  const VERSION_CONTENU_EPREUVE = 1;

  // 🆕 v43 : ÉVALUATION FINALE DU LECTEUR (fin de l'épreuve). Fonction pure : prend les résultats { cle: { statut } } et rend { taux (0-100), cle (texte du Lecteur), x, pose, sections }.
  //   Points : ok 1, presque 1 (accent ou apostrophe seuls), partiel 0,5, non 0, passe 0 ; la question libre (« libre ») n'est jamais notée.
  //   1) une SECTION ratée plus d'une fois sur deux (au moins 2 questions) → « je te demande de répéter la section n » ;
  //   2) sinon, par taux : < 60 % → reprendre ; 60-79 % → « réviser A / B » (les sections où il y a eu des erreurs) ; 80 % et + → satisfait ; 90 % et + → confiant ; 100 % sans aucune tolérance → aux anges.
  const SECTIONS_EVAL = { 1: 'Je mange', 2: 'un / une, le / la', 3: 'Je regarde', 4: 'J’aime…' };   // les sections = les fragments 1 à 4 ; libellés = les formes françaises (rien à traduire)
  const SECTION_DE_QUESTION = { 'dictee-1': [1, 2], 'dictee-2': [3, 2], 'dictee-3': [4, 3], 'dictee-4': [4, 1], 'image-poutine': [1, 2], 'image-tele': [4, 3], 'image-jouer': [4], 'defi-1': [1], 'defi-2': [4] };
  function evaluerEpreuve(resultats) {
    const points = { ok: 1, presque: 1, partiel: 0.5, non: 0, passe: 0 };
    let total = 0, somme = 0, parfait = true;
    const parSection = {};
    Object.keys(resultats || {}).forEach(function (k) {
      const st = resultats[k] && resultats[k].statut;
      if (points[st] === undefined) return;                       // 'libre' : jamais notée
      total++; somme += points[st]; if (st !== 'ok') parfait = false;
      (SECTION_DE_QUESTION[k] || []).forEach(function (sec) {
        const o = parSection[sec] || (parSection[sec] = { n: 0, rates: 0 });
        o.n++; if (points[st] < 0.5) o.rates++;
      });
    });
    if (!total) return null;
    const taux = somme / total;
    const secs = Object.keys(parSection).map(Number);
    const faibles = secs.filter(function (n) { return parSection[n].n >= 2 && parSection[n].rates * 2 > parSection[n].n; })
      .sort(function (a, b) { return (parSection[b].rates / parSection[b].n) - (parSection[a].rates / parSection[a].n) || a - b; });
    const avecErreurs = secs.filter(function (n) { return parSection[n].rates > 0; })
      .sort(function (a, b) { return parSection[b].rates - parSection[a].rates || a - b; });
    const nomLong = function (n) { return n + ' (« ' + SECTIONS_EVAL[n] + ' »)'; };
    const nomCourt = function (n) { return '« ' + SECTIONS_EVAL[n] + ' »'; };
    const pourcent = Math.round(taux * 100);
    if (faibles.length) return { taux: pourcent, cle: 'ev_rep', x: nomLong(faibles[0]), pose: 'bek-decue', sections: faibles };
    if (taux < 0.6) {
      const liste = (avecErreurs.length ? avecErreurs : [1, 2, 3, 4]).slice(0, 2);
      return { taux: pourcent, cle: 'ev_bas', x: liste.map(nomCourt).join(' / '), pose: 'bek-decue', sections: liste };
    }
    if (taux < 0.8 && avecErreurs.length) {
      const liste = avecErreurs.slice(0, 2);
      return { taux: pourcent, cle: 'ev_60', x: liste.map(nomCourt).join(' / '), pose: 'bek-penchee', sections: liste };
    }
    if (parfait && taux === 1) return { taux: pourcent, cle: 'ev_100', x: '', pose: 'bek-heureuse-ferme', sections: [] };
    if (taux >= 0.9) return { taux: pourcent, cle: 'ev_90', x: '', pose: 'bek-confiante', sections: [] };
    return { taux: pourcent, cle: 'ev_80', x: '', pose: 'bek-comprehensive', sections: [] };
  }
  // 🆕 Fragment 6, sans indice : une faute d'accent ou d'apostrophe seule est-elle acceptée (notée « presque ») ou comptée comme une erreur ?
  //   ⚠️ CHOIX À CONFIRMER : true = acceptée et notée « presque » ; false = erreur. (Dans les leçons, rien ne change : l'indice reste donné.)
  const ACCENTS_TOLERES = true;

  // Poses : toutes bouche fermée (Bek réagit, elle ne parle pas).
  const SOURCES_PAR_DEFAUT = {
    'bek-observe':        'images/reveil/bek_observe_01-01.webp',
    'bek-examine':        'images/reveil/bek-examine_bouche-fermee_01-01.webp',
    'bek-concentree':     'images/reveil/bek_concentree_bouche-fermee_01-01.webp',
    'bek-conscience':     'images/reveil/bek-prise-de-conscience_bouche-fermee_01-01.webp',
    'bek-heureuse-ferme': 'images/reveil/bek_heureuse_bouche-fermee_01-01.webp',
    // 🆕 v43 : l'épreuve ne laisse plus Bek « plantée » : une pose par type d'exercice, des réactions aux réponses (images/reveil, déjà livrées)
    'bek-heureuse-ouverte':    'images/reveil/bek_heureuse_bouche-ouverte_01-01.webp',
    'bek-solennelle':          'images/reveil/bek_solennelle_bouche-fermee_01-01.webp',
    'bek-solennelle-ouverte':  'images/reveil/bek_solennelle_bouche-ouverte_01-01.webp',
    'bek-concentree-ouverte':  'images/reveil/bek_concentree_bouche-ouverte_01-01.webp',
    'bek-examine-ouverte':     'images/reveil/bek-examine_bouche-ouverte_01-01.webp',
    'bek-penchee':             'images/reveil/bek_penchee_01-01.webp',
    'bek-tres-concentree':     'images/reveil/bek_tres-concentree_01-01.webp',
    'bek-comprehensive':       'images/reveil/bek-comprehensive_bouche-fermee_01-01.webp',
    'bek-comprehensive-ouverte': 'images/reveil/bek-comprehensive_bouche-ouverte_01-01.webp',
    'bek-perplexe':            'images/reveil/bek-perplexe_01-01.webp',
    'bek-confiante':           'images/reveil/bek_confiante_01-01.webp',
    'bek-decue':               'images/reveil/bek_decue_01-01.webp',
    'bek-emue':                'images/reveil/bek_emue_bouche-fermee_01-01.webp',
    'bek-emue-ouverte':        'images/reveil/bek_emue_bouche-ouverte_01-01.webp',
    // 🎨 à produire : Bek qui mange (le sourire est franc) ; Bek qui mange sa poutine
    // (enthousiasme très bas : poli, un peu éteint — pas une grimace)
    'bek-mange-sandwich': 'images/m1/bek_mange-sandwich_01-01.webp',
    'bek-mange-poutine':  'images/m1/bek_mange-poutine_01-01.webp',
    // 🎨 fragment 3 : Bek qui REGARDE. Film (livrée, deux poses) : concentrée, yeux sur l'écran, télécommande en main ; sandwich (à produire) :
    // elle a faim mais patiente ; poutine (à produire) : enthousiasme très bas, poli mais éteint.
    'bek-regarde-film':     'images/m1/bek_regarde-film_01-01.webp',                    // 🆕 la pose des leçons, et le repos : bouche fermée
    'bek-film-ouverte':     'images/m1/bek_regarde-film_bouche-ouverte_01-01.webp',     // 🆕 en parlant : bouche ouverte (exercices d'écoute)
    'bek-regarde-sandwich': 'images/m1/bek_regarde-sandwich_01-01.webp',                          // 🆕 la pose des leçons, et le repos : bouche fermée
    'bek-sandwich-regarde-ouverte': 'images/m1/bek_regarde-sandwich_bouche-ouverte_01-01.webp',   // 🆕 en parlant : bouche ouverte (exercices d'écoute)
    'bek-regarde-poutine':  'images/m1/bek_regarde-poutine_01-01.webp',                           // 🆕 la pose des leçons, et le repos : bouche fermée
    'bek-poutine-regarde-ouverte': 'images/m1/bek_regarde-poutine_bouche-ouverte_01-01.webp',     // 🆕 en parlant : bouche ouverte (exercices d'écoute)
    // 🎨 fragment 2 (livrées, trois poses) : Bek qui mange une pizza (même enthousiasme que pour le sandwich, un peu plus gourmande)
    'bek-mange-pizza':      'images/m1/bek_mange-pizza_01-01.webp',                    // 🆕 la pose principale : grand sourire
    'bek-pizza-repos':      'images/m1/bek_mange-pizza_bouche-fermee_01-01.webp',      // 🆕 au repos : sourire bouche fermée
    'bek-pizza-ouverte':    'images/m1/bek_mange-pizza_bouche-ouverte_01-01.webp',     // 🆕 en parlant : bouche ouverte
    // 🎨 v36 (à produire) : Bek REGARDE une pizza sans la manger (curieuse, calme). Tant que les images manquent : pose « observe » + vignette dessinée de la pizza.
    'bek-regarde-pizza':    'images/m1/bek_regarde-pizza_01-01.webp',                    // 🆕 repos : bouche fermée
    'bek-pizza-regarde-ouverte': 'images/m1/bek_regarde-pizza_bouche-ouverte_01-01.webp', // 🆕 en parlant : bouche ouverte
    // 🎨 fragment 4 (livrées) : Bek tient une poupée (une fille ailée, salopette : on n'en dit pas plus). Repos = bouche fermée ; bouche ouverte
    // pendant la voix ; puis cinq mouvements avec la poupée (le nom dit « haut » pour tous : c'est seulement la suite, de 01-01 à 01-05).
    'bek-aime-jouer':       'images/m1/bek_aime-jouer_01-01.webp',                              // 🆕 repos : bouche fermée
    'bek-jouer-ouverte':    'images/m1/bek_aime-jouer_bouche-ouverte_01-01.webp',               // 🆕 en parlant : bouche ouverte
    'bek-jouer-1':          'images/m1/bek_aime-jouer_poupee-haut_01-01.webp',                  // 🆕 mouvements avec la poupée, dans l'ordre
    'bek-jouer-2':          'images/m1/bek_aime-jouer_poupee-haut_01-02.webp',
    'bek-jouer-3':          'images/m1/bek_aime-jouer_poupee-haut_01-03.webp',
    'bek-jouer-4':          'images/m1/bek_aime-jouer_poupee-haut_01-04.webp',
    'bek-jouer-5':          'images/m1/bek_aime-jouer_poupee-haut_01-05.webp',
    // 🆕 (07-11-2026) exercices d'écoute : Bek nous regarde, la main à plat sur la poitrine (« moi ») ; la bouche s'ouvre et se ferme pendant la voix
    'bek-ecoute':           'images/m1/bek_ecoute-moi_01-01.webp',
    'bek-ecoute-ouverte':   'images/m1/bek_ecoute-moi_bouche-ouverte_01-01.webp',
    // 🎨 facultatives : variante « bouche ouverte » (elle dit la phrase) et images de l'animation « elle mange »
    'bek-sandwich-ouverte':   'images/m1/bek_mange-sandwich_bouche-ouverte_01-01.webp',
    'bek-sandwich-bouchee':   'images/m1/bek_mange-sandwich_bouchee_01-01.webp',
    'bek-sandwich-mastique-a':'images/m1/bek_mange-sandwich_mastique-a_01-01.webp',
    'bek-sandwich-mastique-b':'images/m1/bek_mange-sandwich_mastique-b_01-01.webp',
    'bek-poutine-ouverte':    'images/m1/bek_mange-poutine_bouche-ouverte_01-01.webp',
    'bek-poutine-bouchee':    'images/m1/bek_mange-poutine_bouchee_01-01.webp',
    'bek-poutine-mastique-a': 'images/m1/bek_mange-poutine_mastique-a_01-01.webp',
    'bek-poutine-mastique-b': 'images/m1/bek_mange-poutine_mastique-b_01-01.webp'
  };
  // Boucle « elle mange » : base → bouchée → mastication A/B (× tours) → base, pause, on recommence.
  // Elle ne se joue que si TOUTES les images de la boucle existent (sinon : la pose fixe, comme avant).
  const MANGER = {
    sandwich: { base: 'bek-mange-sandwich', ouverte: 'bek-sandwich-ouverte', bouchee: 'bek-sandwich-bouchee',
                mastique: ['bek-sandwich-mastique-a', 'bek-sandwich-mastique-b'], msBouchee: 450, msMastique: 260, tours: 4, pause: 1600 },
    poutine:  { base: 'bek-mange-poutine',  ouverte: 'bek-poutine-ouverte',  bouchee: 'bek-poutine-bouchee',
                mastique: ['bek-poutine-mastique-a', 'bek-poutine-mastique-b'],   msBouchee: 650, msMastique: 480, tours: 2, pause: 2400 }
  };
  // 🆕 Pendant la voix d'une phrase (leçon, remplacement, écriture, « Réécouter »), Bek ouvre et ferme la bouche sur la pose qu'elle a déjà,
  // si cette pose a sa version « bouche ouverte ». (La pizza « grand sourire » n'y est pas, et c'est voulu : la paire « bouche fermée / bouche ouverte » de la pizza prolonge le grand sourire (même position de la pizza) ; bekParle() l'utilise pour elle, puis revient au grand sourire.)
  const POSE_OUVERTE = { 'bek-mange-sandwich': 'bek-sandwich-ouverte', 'bek-mange-poutine': 'bek-poutine-ouverte',
                         'bek-regarde-film': 'bek-film-ouverte', 'bek-regarde-sandwich': 'bek-sandwich-regarde-ouverte',
                         'bek-regarde-poutine': 'bek-poutine-regarde-ouverte',
                         'bek-regarde-pizza': 'bek-pizza-regarde-ouverte',
                         'bek-aime-jouer': 'bek-jouer-ouverte',
                         'bek-heureuse-ferme': 'bek-heureuse-ouverte', 'bek-solennelle': 'bek-solennelle-ouverte', 'bek-concentree': 'bek-concentree-ouverte',
                         'bek-examine': 'bek-examine-ouverte', 'bek-comprehensive': 'bek-comprehensive-ouverte', 'bek-emue': 'bek-emue-ouverte' };
  const POSE_DE_REPLI = { 'bek-mange-sandwich': 'bek-heureuse-ferme', 'bek-mange-poutine': 'bek-observe',
                          'bek-regarde-film': 'bek-concentree', 'bek-regarde-sandwich': 'bek-observe', 'bek-regarde-poutine': 'bek-observe',
                          'bek-mange-pizza': 'bek-observe', 'bek-regarde-pizza': 'bek-observe',
                          'bek-aime-jouer': 'bek-observe', 'bek-ecoute': 'bek-observe' };
  const VIGNETTE_DE = { 'bek-mange-sandwich': 'sandwich', 'bek-mange-poutine': 'poutine',
                        'bek-regarde-film': 'film', 'bek-regarde-sandwich': 'sandwich', 'bek-regarde-poutine': 'poutine',
                        'bek-mange-pizza': 'pizza', 'bek-regarde-pizza': 'pizza',
                        'bek-aime-jouer': 'jeu' };
  const POSES = Object.keys(SOURCES_PAR_DEFAUT);

  const AFFICHE = { je: 'je', mange: 'mange', regarde: 'regarde', film: 'film', parle: 'parle', un: 'un', une: 'une', le: 'le', la: 'la', sandwich: 'sandwich', poutine: 'poutine', pizza: 'pizza', francais: 'français',
                    j: 'j’', aime: 'aime', manger: 'manger', regarder: 'regarder', jouer: 'jouer', joue: 'joue', tele: 'télé' };
  const ROLE = { je: 's', mange: 'v', regarde: 'v', film: 'o', parle: 'v', un: 'o', une: 'o', le: 'o', la: 'o', sandwich: 'o', poutine: 'o', pizza: 'o', francais: 'o',
                  j: 's', aime: 'v', manger: 'o', regarder: 'o', jouer: 'o', joue: 'v', tele: 'o' };   // un infinitif après « aimer » est l'objet de « aime »
  const GENRE = { sandwich: 'genre_m', poutine: 'genre_f', film: 'genre_m', pizza: 'genre_f', tele: 'genre_f' };

  const PHRASES = {
    mange:    { mots: ['je', 'mange'],                  texte: 'Je mange.',               audio: 'je-mange',             tr: 'tr_mange' },
    sandwich: { mots: ['je', 'mange', 'un', 'sandwich'], texte: 'Je mange un sandwich.',   audio: 'je-mange-un-sandwich', tr: 'tr_sandwich' },
    poutine:  { mots: ['je', 'mange', 'une', 'poutine'], texte: 'Je mange une poutine.',   audio: 'je-mange-une-poutine', tr: 'tr_poutine' },
    parle:    { mots: ['je', 'parle', 'francais'],      texte: 'Je parle français.',      audio: 'je-parle-francais',    tr: 'tr_parle' },
    // fragment 2
    regarde:     { mots: ['je', 'regarde'],                  texte: 'Je regarde.',               audio: 'je-regarde',             tr: 'tr_regarde' },
    film:        { mots: ['je', 'regarde', 'un', 'film'],    texte: 'Je regarde un film.',       audio: 'je-regarde-un-film',     tr: 'tr_film' },
    regpoutine:  { mots: ['je', 'regarde', 'une', 'poutine'], texte: 'Je regarde une poutine.',  audio: 'je-regarde-une-poutine', tr: 'tr_regpoutine' },
    regsandwich: { mots: ['je', 'regarde', 'un', 'sandwich'], texte: 'Je regarde un sandwich.',  audio: 'je-regarde-un-sandwich', tr: 'tr_regsandwich' },
    // fragment 3 (suite) : regarder + le/la
    regpoutinela:  { mots: ['je', 'regarde', 'la', 'poutine'],   texte: 'Je regarde la poutine.',  audio: 'je-regarde-la-poutine',  tr: 'tr_regpoutinela' },
    regsandwichle: { mots: ['je', 'regarde', 'le', 'sandwich'],  texte: 'Je regarde le sandwich.', audio: 'je-regarde-le-sandwich', tr: 'tr_regsandwichle' },
    // fragment 4 (suite) : la forme conjuguée de « jouer »
    jejoue:        { mots: ['je', 'joue'],                       texte: 'Je joue.',                audio: 'je-joue',                tr: 'tr_jejoue' },
    // fragment 2 : un/une, le/la
    sandwichle: { mots: ['je', 'mange', 'le', 'sandwich'], texte: 'Je mange le sandwich.', audio: 'je-mange-le-sandwich', tr: 'tr_sandwichle' },
    poutinela:  { mots: ['je', 'mange', 'la', 'poutine'],  texte: 'Je mange la poutine.',   audio: 'je-mange-la-poutine',   tr: 'tr_poutinela' },
    pizzaune:   { mots: ['je', 'mange', 'une', 'pizza'],   texte: 'Je mange une pizza.',    audio: 'je-mange-une-pizza',    tr: 'tr_pizzaune' },
    pizzala:    { mots: ['je', 'mange', 'la', 'pizza'],    texte: 'Je mange la pizza.',     audio: 'je-mange-la-pizza',     tr: 'tr_pizzala' },
    // fragment 4 : j'aime
    aimepoutine: { mots: ['j', 'aime', 'la', 'poutine'],              texte: 'J’aime la poutine.',             audio: 'jaime-la-poutine',            tr: 'tr_aimepoutine' },
    aimemanger:  { mots: ['j', 'aime', 'manger'],                     texte: 'J’aime manger.',                 audio: 'jaime-manger',                tr: 'tr_aimemanger' },
    aimetele:    { mots: ['j', 'aime', 'regarder', 'la', 'tele'],     texte: 'J’aime regarder la télé.',       audio: 'jaime-regarder-la-tele',      tr: 'tr_aimetele' },
    aimejouer:   { mots: ['j', 'aime', 'jouer'],                      texte: 'J’aime jouer.',                  audio: 'jaime-jouer',                 tr: 'tr_aimejouer' },
    aimeregpoutine:    { mots: ['j', 'aime', 'regarder', 'la', 'poutine'], texte: 'J’aime regarder la poutine.', audio: 'jaime-regarder-la-poutine', tr: 'tr_aimeregpoutine' },
    aimepizza:   { mots: ['j', 'aime', 'la', 'pizza'],                texte: 'J’aime la pizza.',             audio: 'jaime-la-pizza',            tr: 'tr_aimepizza' },
    aimemangerpoutine: { mots: ['j', 'aime', 'manger', 'la', 'poutine'],   texte: 'J’aime manger la poutine.',   audio: 'jaime-manger-la-poutine',   tr: 'tr_aimemangerpoutine' },
    // 🆕 (10-11-2026) v36 : six nouvelles phrases (voix bek_<audio>_01.mp3). Répartition : fragment 3 = regfilmle (étape 2), regpizzaune et regpizzala (exercice d'écoute final) ;
    //   fragment 4 = aimemangerpizza (fin du verbe, étape 2), aimemangersandwich et aimeregfilm (exercice d'écoute final). Aucun mot nouveau : tout vient des fragments 1 à 4.
    regfilmle:          { mots: ['je', 'regarde', 'le', 'film'],                  texte: 'Je regarde le film.',            audio: 'je-regarde-le-film',        tr: 'tr_regfilmle' },
    regpizzaune:        { mots: ['je', 'regarde', 'une', 'pizza'],                texte: 'Je regarde une pizza.',          audio: 'je-regarde-une-pizza',      tr: 'tr_regpizzaune' },
    regpizzala:         { mots: ['je', 'regarde', 'la', 'pizza'],                 texte: 'Je regarde la pizza.',           audio: 'je-regarde-la-pizza',       tr: 'tr_regpizzala' },
    aimemangersandwich: { mots: ['j', 'aime', 'manger', 'un', 'sandwich'],        texte: 'J’aime manger un sandwich.',     audio: 'jaime-manger-un-sandwich',  tr: 'tr_aimemangersandwich' },
    aimemangerpizza:    { mots: ['j', 'aime', 'manger', 'la', 'pizza'],           texte: 'J’aime manger la pizza.',        audio: 'jaime-manger-la-pizza',     tr: 'tr_aimemangerpizza' },
    aimeregfilm:        { mots: ['j', 'aime', 'regarder', 'un', 'film'],          texte: 'J’aime regarder un film.',       audio: 'jaime-regarder-un-film',    tr: 'tr_aimeregfilm' }
  };
  const BANQUE_LIBRE = ['je', 'mange', 'parle', 'un', 'une', 'sandwich', 'poutine', 'francais'];
  const BANQUE_2 = ['je', 'mange', 'un', 'une', 'le', 'la', 'sandwich', 'poutine', 'pizza'];   // fragment 2 : un/une, le/la
  const BANQUE_3 = ['je', 'mange', 'regarde', 'un', 'une', 'le', 'la', 'sandwich', 'poutine', 'film'];   // fragment 3 : regarder
  // 🆕 LA RÉPARATION — le souvenir abîmé : 6 phrases, de plus en plus seul (fixes = indices des mots déjà en place)
  const REPARATION = [
    { cle: 'film',       fixes: [0, 1], pieges: ['une', 'mange'],  pose: 'bek-regarde-film',    apres: 'repApres1' },
    { cle: 'pizzaune',   fixes: [0, 1], pieges: ['un', 'la'],     pose: 'bek-mange-pizza',     apres: null },
    { cle: 'aimepizza',  fixes: [1],    pieges: ['je', 'le'],     pose: 'bek-mange-pizza',     apres: 'repApres3' },
    { cle: 'aimetele',   fixes: [3],    pieges: ['regarde'],      pose: 'bek-regarde-film',    apres: null },
    { cle: 'sandwichle', fixes: [],     pieges: ['un', 'la'],     pose: 'bek-mange-sandwich',  apres: 'repApres5' },
    { cle: 'parle',      fixes: [],     pieges: ['mange', 'regarde'], pose: 'bek-observe',     apres: null }
  ];
  const REPARATION_CSS = [
    '.m1-rep{display:flex;flex-direction:column;gap:.45rem;margin:.2rem 0 .6rem}',
    '.m1-rep-ligne{display:flex;flex-wrap:wrap;align-items:center;gap:.35rem;padding:.35rem .55rem;border-radius:.9rem;opacity:.5;transition:opacity .4s,background .4s}',
    '.m1-rep-ligne.m1-rep-active{opacity:1;background:var(--peche-pale,rgba(240,169,139,.16))}',
    '.m1-rep-ligne.m1-rep-faite{opacity:1}',
    '.m1-slot{display:inline-flex;align-items:center;justify-content:center;min-width:3.4rem;height:2.2rem;padding:0 .5rem;border:2px dashed var(--brun-clair,#8A7364);border-radius:.7rem;color:var(--brun-fonce,#4A3B33);font-weight:700;box-sizing:border-box}',
    '.m1-slot-courant{border-color:var(--peche-fonce,#E08867);background:rgba(255,255,255,.55)}',
    '.m1-slot-frappe{opacity:.75}',
    '.m1-abime{display:inline-block;height:1.5rem;border-radius:.45rem;background:repeating-linear-gradient(135deg,rgba(138,115,100,.35) 0 6px,rgba(138,115,100,.12) 6px 12px)}',
    '.m1-tuile-fixe{opacity:.85;cursor:default}',
    '.m1-corrompu .m1-col-bek{filter:grayscale(calc(var(--m1-abime,1)*.85)) blur(calc(var(--m1-abime,1)*1.8px)) contrast(calc(1 + var(--m1-abime,1)*.15));transition:filter .9s ease}',
    '@media (prefers-reduced-motion:reduce){.m1-corrompu .m1-col-bek,.m1-rep-ligne{transition:none}}'
  ].join('\n');
  const QUITTER_CSS = [
    '.m1-quitter-voile{position:absolute;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:rgba(74,59,51,.45);padding:1rem;box-sizing:border-box}',
    '.m1-quitter-boite{max-width:22rem;width:100%;background:#FCF5EA;border-radius:1.2rem;padding:1.2rem 1.3rem;box-shadow:0 10px 30px rgba(74,59,51,.35);text-align:center;color:var(--brun-fonce,#4A3B33)}',
    '.m1-quitter-titre{margin:0 0 .3rem;font-weight:800;font-size:1.15rem}',
    '.m1-quitter-info{margin:0 0 1rem;opacity:.85}',
    '.m1-quitter-boutons{display:flex;gap:.6rem;justify-content:center;flex-wrap:wrap}'
  ].join('\n');
  const RETOUR_CSS = [
    '.m1-entete-carte{display:flex;align-items:center;gap:.6rem;margin-bottom:var(--m1-retour-marge,.7rem)}',
    '.m1-entete-carte .m1-progres{flex:1 1 auto;min-width:0;margin:0}',
    '.m1-retour{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;width:2.3rem;height:2.3rem;margin:-.55rem 0;padding:0;border:2px solid var(--brun-fonce,#4A3B33);border-radius:50%;background:#FFFFFF;color:var(--brun-fonce,#4A3B33);cursor:pointer;box-shadow:0 2px 0 var(--brun-fonce,#4A3B33);transition:background .15s,transform .1s,opacity .2s}',
    '.m1-retour svg{width:1.15rem;height:1.15rem;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}',
    '.m1-retour:hover{background:var(--peche-pale,rgba(240,169,139,.16))}',
    '.m1-retour:active{transform:translateY(1px);box-shadow:0 1px 0 var(--brun-fonce,#4A3B33)}',
    '.m1-retour:focus-visible{outline:3px solid var(--brun-fonce,#4A3B33);outline-offset:2px}',
    '.m1-retour:disabled{opacity:.3;cursor:default;box-shadow:none}',
    '.m1-retour:disabled:hover{background:#FFFFFF}',
    '@media (prefers-reduced-motion:reduce){.m1-retour{transition:none}}'
  ].join('\n');
  // 🆕 (07-11-2026) INDICE « NOUVEAU / CONNU » (fragment 2) : un code couleur unique, repris sur les tuiles, la remarque et l'étal.
  //   ⚠️ Les mots sont déjà colorés par RÔLE dans sequence-m1.css (sujet pêche, verbe bleu, objet vert) : l'indice prend deux teintes
  //   qui n'y sont pas. ambre = un / une (une chose nouvelle, parmi d'autres) ; violet doux = le / la (celle dont on parle, déjà connue).
  const COULEUR_NOUVEAU = '#D9A21B', COULEUR_CONNU = '#8E7CC3';
  const RVB_NOUVEAU = '217,162,27', RVB_CONNU = '142,124,195';
  const FOND_CONNU = '#E4DDF3';
  const ART_CSS = [
    '.m1-tuile.m1-art-i,.m1-tuile.m1-art-d,.m1-case.m1-art-i,.m1-case.m1-art-d{position:relative}',
    '.m1-tuile.m1-art-i::after,.m1-tuile.m1-art-d::after,.m1-case.m1-art-i::after,.m1-case.m1-art-d::after{content:"";position:absolute;left:20%;right:20%;bottom:.28rem;height:.2rem;border-radius:.2rem;pointer-events:none}',
    '.m1-art-i::after{background:' + COULEUR_NOUVEAU + '}',
    '.m1-art-d::after{background:' + COULEUR_CONNU + '}',
    // la carte « Remarque » : un → le, une → la (une paire par ligne : elles ne tiennent pas côte à côte)
    '.m1-paire.m1-paire-art{flex-direction:column;align-items:center;gap:6px}',
    '.m1-paire-art .m1-radical b{color:' + COULEUR_NOUVEAU + '}',
    '.m1-paire-art .m1-radical i{background:' + FOND_CONNU + ';color:var(--brun-fonce,#4A3B33);box-shadow:inset 0 -3px 0 ' + COULEUR_CONNU + '}',
    // 🆕 (08-11-2026) CARTE SUIVIE : pendant la boucle de la remarque, la ligne dont l'objet est à l'écran reste nette, les autres s'estompent ; dans la ligne,
    // « un » est en valeur quand l'étal dit « un parmi plusieurs », « le » quand il dit « celui-là ». Même code couleur que l'étal.
    '.m1-paire-suivi .m1-radical{opacity:.38;transition:opacity .5s ease,transform .5s ease}',
    '.m1-paire-suivi .m1-radical.m1-radical-actif{opacity:1;transform:scale(1.05)}',
    '.m1-paire-suivi .m1-radical b,.m1-paire-suivi .m1-radical i{display:inline-block;border-radius:8px;padding:0 .3em;transition:opacity .5s ease,background-color .5s ease,box-shadow .5s ease,transform .5s ease}',
    '.m1-radical-actif[data-mode="nouveau"] b{background:rgba(' + RVB_NOUVEAU + ',.2);box-shadow:inset 0 -3px 0 ' + COULEUR_NOUVEAU + ';transform:scale(1.12)}',
    '.m1-radical-actif[data-mode="nouveau"] i{opacity:.35}',
    '.m1-radical-actif[data-mode="connu"] b{opacity:.35}',
    '.m1-radical-actif[data-mode="connu"] i{transform:scale(1.12)}',
    '@media (prefers-reduced-motion:reduce){.m1-paire-suivi .m1-radical,.m1-paire-suivi .m1-radical b,.m1-paire-suivi .m1-radical i{transition:none}}'
  ].join('\n');
  // 🆕 (08-11-2026) CASE FUSIONNÉE « j’aime » : l'élision s'écrit d'un seul tenant. Une seule case (écriture), deux étiquettes au-dessus (sujet | verbe) ;
  //   la bordure reprend les deux couleurs (celles des cases « sujet » et « verbe », lues dans la feuille de style).
  // 🆕 (09-11-2026) BANDE DE MOTS (fragment 1) : sous le champ où l'on écrit la phrase de mémoire, un petit bouton « Voir les mots » déplie une bande
  // avec les mots de la phrase DANS LE DÉSORDRE (jamais dans l'ordre : l'élève doit encore construire). Replié par défaut ; un clic sur un mot le fait entendre.
  const BANDE_CSS = [
    '.m1-bande{display:flex;flex-direction:column;align-items:center;gap:.45rem;margin:.55rem 0 0}',
    '.m1-bande-btn{display:inline-flex;align-items:center;gap:.4rem;font:inherit;font-weight:700;font-size:.82rem;color:var(--brun-clair,#8A7364);background:transparent;border:1.5px dashed var(--peche,#F0A98B);border-radius:999px;padding:.3rem .8rem;cursor:pointer;transition:background .15s ease,color .15s ease,transform .18s cubic-bezier(.34,1.6,.4,1)}',
    '.m1-bande-btn:hover{background:var(--peche-pale,rgba(240,169,139,.16));color:var(--brun-fonce,#4A3B33)}',
    '.m1-bande-btn:active{transform:scale(.96)}',
    '.m1-bande-btn:focus-visible{outline:3px solid var(--peche-fonce,#E08867);outline-offset:2px}',
    '.m1-bande-btn:disabled{opacity:.45;cursor:default}',
    '.m1-bande-btn svg{width:1.05rem;height:1.05rem;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;transition:transform .3s ease}',
    '.m1-bande-ouverte .m1-bande-btn svg{transform:rotate(180deg)}',
    '.m1-bande-piste{max-height:0;opacity:0;overflow:hidden;visibility:hidden;transition:max-height .4s ease,opacity .3s ease,visibility 0s linear .4s}',
    '.m1-bande-ouverte .m1-bande-piste{max-height:9rem;opacity:1;visibility:visible;transition:max-height .4s ease,opacity .3s ease}',
    '.m1-bande-mots{display:flex;flex-wrap:wrap;justify-content:center;gap:.4rem;padding:.55rem .7rem;background:var(--peche-pale,rgba(240,169,139,.16));border-radius:14px}',
    '.m1-bande-mot{font:inherit;font-weight:700;font-size:.95rem;color:var(--brun-fonce,#4A3B33);background:#FFFFFF;border:1.5px solid var(--peche,#F0A98B);border-radius:999px;padding:.2rem .8rem;cursor:pointer;box-shadow:0 2px 0 0 var(--peche,#F0A98B);transition:transform .12s ease,box-shadow .12s ease}',
    '.m1-bande-mot:active{transform:translateY(2px);box-shadow:none}',
    '.m1-bande-mot:focus-visible{outline:3px solid var(--peche-fonce,#E08867);outline-offset:2px}',
    '.m1-bande-appel{animation:m1-bande-appel 1s ease-in-out 2}',
    '@keyframes m1-bande-appel{0%,100%{transform:scale(1)}50%{transform:scale(1.08);background:var(--peche-pale,rgba(240,169,139,.16))}}',
    '@media (prefers-reduced-motion:reduce){.m1-bande-btn svg,.m1-bande-piste,.m1-bande-ouverte .m1-bande-piste{transition:none}.m1-bande-appel{animation:none}}'
  ].join('\n');
  const BANDE_FRAGMENTS = [1, 2, 3, 4];      // fragments où écrire une phrase entière propose la bande de mots (le tout premier niveau)
  const FUSION_CSS = [
    '.m1-groupe.m1-groupe-fusion{align-items:stretch}',
    '.m1-groupe-fusion .m1-fusion-etiq{display:flex;width:100%}',
    '.m1-groupe-fusion .m1-fusion-etiq .m1-role{box-sizing:border-box;text-align:center;white-space:nowrap}',
    '.m1-groupe-fusion .m1-fusion-etiq .m1-role:first-child{flex:1 1 0}',
    '.m1-groupe-fusion .m1-fusion-etiq .m1-role:last-child{flex:2 1 0;border-left:2px dotted rgba(74,59,51,.3)}',
    '.m1-groupe-fusion .m1-rang{justify-content:center}',
    '.m1-champ.m1-champ-fusion:not(.m1-ok):not(.m1-ko){border-color:transparent;background:linear-gradient(#fff,#fff) padding-box,linear-gradient(90deg,var(--m1-cs) 0 34%,var(--m1-cv) 34% 100%) border-box}'
  ].join('\n');
  // 🆕 (08-11-2026) LECTURE : seuls les mots NOUVEAUX du fragment sont à toucher pour continuer. Les autres restent touchables (révision) mais ne bloquent plus.
  //   Pastille « ✦ » sur un mot nouveau pas encore touché ; « ✓ » sur tout mot déjà touché (aussi dans les phrases suivantes du même fragment).
  const LECTURE_CSS = [
    '.m1-tuile-lue{position:relative}',
    '.m1-tuile-lue .m1-etat{position:absolute;top:-.55rem;right:-.4rem;min-width:1.25rem;height:1.25rem;padding:0 .15rem;box-sizing:border-box;display:none;align-items:center;justify-content:center;',
    'border-radius:999px;border:2px solid var(--brun-fonce,#4A3B33);font-size:.72rem;line-height:1;font-weight:800;color:#fff;pointer-events:none;z-index:2}',
    '.m1-tuile-lue.m1-tuile-nouveau:not(.m1-tuile-vue) .m1-etat{display:inline-flex;background:' + COULEUR_NOUVEAU + ';animation:m1-etat-pulse 1.6s ease-in-out infinite}',
    '.m1-tuile-lue.m1-tuile-vue .m1-etat{display:inline-flex;background:#7FB069;animation:none}',
    '.m1-tuile-lue.m1-tuile-vue:not(.m1-tuile-choisie){opacity:.82}',
    '@keyframes m1-etat-pulse{50%{transform:scale(1.22)}}',
    '@media (prefers-reduced-motion:reduce){.m1-tuile-lue .m1-etat{animation:none!important}}'
  ].join('\n');
  // 🆕 (08-11-2026) ASTUCES DU LECTEUR : elles restent plus longtemps (selon la longueur du texte) ; une fois la bulle partie, l'icône du Lecteur reste à sa place,
  //   un peu plus discrète, avec une petite pastille « … » : un clic (ou Entrée) refait apparaître l'astuce. La bulle garde sa place (visibility) : rien ne bouge.
  const LECTEUR_REPOS_CSS = [
    '.m1-scene .m1-lect.m1-lect-repos{opacity:1!important;pointer-events:none!important;transform:none!important}',
    '.m1-scene .m1-lect.m1-lect-repos .m1-lect-bulle{visibility:hidden}',
    '.m1-scene .m1-lect.m1-lect-repos .m1-lect-icone{position:relative;pointer-events:auto!important;cursor:pointer;opacity:.82;transform:scale(.92);transform-origin:left bottom;',
    'transition:opacity .25s ease,transform .25s ease;-webkit-tap-highlight-color:transparent}',
    '.m1-scene .m1-lect.m1-lect-repos .m1-lect-icone:hover,.m1-scene .m1-lect.m1-lect-repos .m1-lect-icone:focus-visible{opacity:1;transform:scale(1)}',
    '.m1-scene .m1-lect.m1-lect-repos .m1-lect-icone:focus-visible{outline:3px solid var(--peche-fonce,#E08867);outline-offset:3px;border-radius:50%}',
    '.m1-scene .m1-lect.m1-lect-repos .m1-lect-icone::after{content:"\\2026";position:absolute;top:-.3rem;right:-.5rem;min-width:1.3rem;height:1.3rem;box-sizing:border-box;border-radius:999px;',
    'background:#fff;border:2px solid var(--brun-fonce,#4A3B33);color:var(--brun-fonce,#4A3B33);font-size:.8rem;font-weight:800;line-height:.9rem;text-align:center;animation:m1-lect-appel 1.4s ease 2}',
    '@keyframes m1-lect-appel{40%{transform:scale(1.28)}}',
    '@media (prefers-reduced-motion:reduce){.m1-scene .m1-lect.m1-lect-repos .m1-lect-icone,.m1-scene .m1-lect.m1-lect-repos .m1-lect-icone::after{transition:none;animation:none}}'
  ].join('\n');
  // L'étal : trois objets identiques (« un parmi plusieurs »), puis un seul mis en valeur (« celui-là »). Décoratif (aria-hidden).
  const ETAL_ART = { sandwich: ['un', 'le'], poutine: ['une', 'la'], pizza: ['une', 'la'], film: ['un', 'le'] };
  // 🆕 (08-11-2026) SAISIE AU CLAVIER (reprise de sequence-memoire) : lettres tapées dans la prochaine case, début des mots surligné, mots écartés atténués.
  const SAISIE_CSS = [
    '.m1-case{position:relative}',
    '.m1-case .m1-frappe{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--peche-fonce,#E08867);font-weight:700;letter-spacing:.04em;pointer-events:none}',
    '.m1-construction .m1-frappe{display:inline-flex;align-items:center;color:var(--peche-fonce,#E08867);font-weight:700;font-size:1.05rem;letter-spacing:.04em;padding:0 .3rem}',
    '.m1-frappe::after{content:"";width:2px;height:1.05em;margin-left:3px;background:currentColor;border-radius:1px;animation:m1-curseur 1s steps(1) infinite}',
    '@keyframes m1-curseur{50%{opacity:0}}',
    '.m1-frappe.m1-frappe-non{color:var(--rouge,#B8503A)}.m1-frappe.m1-frappe-non::after{display:none}',
    '.m1-construction.m1-saisie .m1-construction-vide{display:none}',
    '.m1-tuile.m1-tuile-prefixe{border-color:var(--peche-fonce,#E08867)!important;transform:translateY(-3px);box-shadow:0 4px 0 0 var(--peche-fonce,#E08867),2px 6px 12px rgba(102,80,69,.18)}',
    '.m1-tuile .m1-tuile-frappe{color:var(--peche-fonce,#E08867)}',
    '.m1-tuile.m1-tuile-attenuee{opacity:.38}',
    '@media (prefers-reduced-motion:reduce){.m1-frappe::after{animation:none}}'
  ].join('\n');
  // 🆕 (08-11-2026) L'étal quitte les pieds de Bek : il est dans la carte de leçon, juste au-dessus de la phrase (là où l'œil de l'élève travaille),
  //   avec de gros dessins.
  // 🆕 (08-11-2026) LE CŒUR : quand la voix dit « aime », un petit cœur (SVG, aucune image à produire) monte au-dessus de la tête de Bek, avec une lueur douce.
  // 🆕 (08-11-2026) SCÈNE D'ABORD, ENCADRÉ ENSUITE : au début de chaque fragment, et à un point de repos au milieu, Bek apparaît grande et centrée
  // avec son animation ; l'encadré (la carte et le Lecteur) est caché. Puis il se dévoile en fondu pendant que Bek glisse à sa place.
  // La place de Bek est MESURÉE à l'exécution (aucune dépendance à la disposition de sequence-m1.css). Un clic, Entrée ou Espace passent la scène.
  // Mouvement réduit : pas de glissement, seulement un fondu. Retour en arrière (flèche) et reprise en cours de fragment : pas de scène.
  const SCENE_CSS = [
    '.m1-col-gauche.m1-cache{opacity:0;visibility:hidden;transform:translateX(-18px);pointer-events:none}',
    '.m1-col-gauche.m1-glisse{transition:opacity .9s ease .25s,transform .9s cubic-bezier(.2,.8,.3,1) .25s}',
    '.m1-bek.m1-bek-souffle{animation:m1-souffle 2.4s ease-in-out infinite alternate}',
    '@keyframes m1-souffle{from{transform:translateY(0) scale(1)}to{transform:translateY(-6px) scale(1.012)}}',
    '@media (max-width:719px){.m1-col-gauche.m1-cache{transform:translateY(-12px)}}',
    '@media (prefers-reduced-motion:reduce){.m1-col-gauche.m1-cache{transform:none}.m1-col-gauche.m1-glisse{transition:opacity .3s ease}.m1-bek.m1-bek-souffle{animation:none}}'
  ].join('\n');
  const SCENE_DUREE = 3000, SCENE_DUREE_MANGER = 4300;     // ms : de quoi voir une bouchée et quelques mastications
  const SCENES = {                                         // intro : au début du fragment ; repos : avant le segment « index » (milieu du fragment)
    // 🆕 repos peut être une liste : fragment 1 = après les phrases (avant les images) et après l'écriture de mémoire (avant l'exercice d'écoute)
    1: { intro: { pose: 'bek-mange-sandwich', manger: 'sandwich' }, repos: [{ index: 3, pose: 'bek-mange-sandwich', manger: 'sandwich' }, { index: 5, pose: 'bek-mange-poutine', manger: 'poutine' }] },
    2: { intro: { pose: 'bek-mange-poutine', manger: 'poutine' },  repos: { index: 3, pose: 'bek-mange-sandwich', manger: 'sandwich' } },
    3: { intro: { pose: 'bek-regarde-film' },                     repos: { index: 3, pose: 'bek-regarde-poutine' } },
    4: { intro: { pose: 'bek-mange-poutine', manger: 'poutine', coeur: true }, repos: { index: 3, pose: 'bek-aime-jouer', coeur: true } },
    5: { intro: { pose: 'bek-observe' } },
    6: { intro: { pose: 'bek-observe' },                          repos: { index: 4, pose: 'bek-mange-poutine', manger: 'poutine' } }
  };
  //   Le style est injecté ici ; à déplacer dans sequence-m1.css si tu préfères. Mouvement réduit : le cœur apparaît sans monter, puis s'efface.
  const COEUR_CSS = [
    '.m1-coeur{position:absolute;left:50%;top:1%;width:3.4rem;height:3.4rem;margin-left:-1.7rem;pointer-events:none;z-index:5;opacity:0;',
    'filter:drop-shadow(0 0 .55rem rgba(232,92,120,.65));animation:m1-coeur-monte 2.6s ease-out forwards}',
    '.m1-coeur svg{display:block;width:100%;height:100%}',
    '.m1-coeur path{fill:#E85C78;stroke:#4A3B33;stroke-width:2.4;stroke-linejoin:round}',
    '@keyframes m1-coeur-monte{0%{opacity:0;transform:translateY(1.4rem) scale(.4)}18%{opacity:1;transform:translateY(0) scale(1.18)}32%{transform:translateY(-.2rem) scale(1)}',
    '75%{opacity:1;transform:translateY(-.9rem) scale(1.05)}100%{opacity:0;transform:translateY(-1.8rem) scale(1)}}',
    '@media (prefers-reduced-motion:reduce){.m1-coeur{animation:m1-coeur-fondu 2.2s ease-out forwards}@keyframes m1-coeur-fondu{0%{opacity:0}15%{opacity:1}70%{opacity:1}100%{opacity:0}}}'
  ].join('\n');
  // 🆕 (08-11-2026) FRAGMENT 6 : style de l'épreuve (liste de mots non touchable, zone libre, verbe du défi, récapitulatif). À déplacer dans sequence-m1.css si tu préfères.
  // 🆕 (07-12-2026) v42 — MISE EN PAGE : une carte plus haute que l'écran (question libre avec sa liste de verbes, récapitulatif des réponses, rappels avec étal) sortait de l'écran
  // et ne défilait pas (la scène centrait son contenu et le coupait en haut ET en bas). Maintenant : la scène défile, la disposition est centrée seulement quand elle tient (marges
  // automatiques), et le haut de la carte est toujours atteignable. La liste de verbes est plus compacte.
  const MISE_EN_PAGE_CSS = [
    '.m1-scene{align-items:flex-start;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}',
    '.m1-scene .m1-disposition{margin-block:auto;padding-block:56px 16px;box-sizing:border-box;max-height:none}',
    '.m1-scene .m1-quitter,.m1-scene .m1-son{position:fixed}',
    '.m1-liste-mots{margin-top:.6rem;padding:.4rem .5rem}',
    '.m1-liste-rang{gap:.25rem}',
    '.m1-mot-liste{padding:.1rem .45rem;font-size:.84rem}'
  ].join('\n');
  const REVISION_CSS = [
    '.m1-rev{max-height:min(54dvh,430px);overflow-y:auto;-webkit-overflow-scrolling:touch;padding:.2rem .25rem .4rem;text-align:left}',
    '.m1-rev h3{margin:.8rem 0 .35rem;font-size:.95rem;font-weight:800;color:var(--peche-fonce,#E08867)}',
    '.m1-rev h3:first-child{margin-top:.1rem}',
    '.m1-rev-phrase{display:flex;flex-direction:column;align-items:flex-start;gap:.05rem;width:100%;margin:0 0 .3rem;padding:.4rem .7rem;font:inherit;text-align:left;color:var(--brun-fonce,#4A3B33);background:rgba(240,169,139,.14);border:0;border-radius:.8rem;cursor:pointer}',
    '.m1-rev-phrase:focus-visible{outline:3px solid var(--brun-fonce,#4A3B33);outline-offset:2px}',
    '.m1-rev-fr{font-weight:800;font-size:1.02rem}',
    '.m1-rev-tr{font-size:.85rem;font-style:italic;opacity:.75}',
    '.m1-rev-regle{margin:0 0 .5rem;padding:.5rem .7rem;background:#FBF6F1;border-left:4px solid var(--peche,#F0A98B);border-radius:.2rem .8rem .8rem .2rem}',
    '.m1-rev-regle b{display:block;margin-bottom:.1rem;font-size:.88rem}',
    '.m1-rev-regle span{font-size:.92rem;line-height:1.35}',
    '.m1-rev-obs{margin:.7rem 0 .1rem;padding:.6rem .8rem;font-weight:700;line-height:1.35;background:rgba(240,169,139,.28);border:2px dashed var(--peche-fonce,#E08867);border-radius:.9rem}',
    '.m1-rev-aide{margin:.1rem 0 .5rem;font-size:.85rem;font-weight:700;opacity:.75}',
    '.m1-rev-phrase{position:relative;padding-right:2.4rem}',
    '.m1-rev-son{position:absolute;right:.75rem;top:50%;transform:translateY(-50%);font-size:1rem;opacity:.55;pointer-events:none}',
    '.m1-rev-modes{display:flex;gap:.4rem;margin:0 0 .6rem}',
    '.m1-rev-mode{flex:1;padding:.35rem .6rem;font:inherit;font-weight:800;font-size:.88rem;color:var(--brun-fonce,#4A3B33);background:#fff;border:2px solid var(--peche,#F0A98B);border-radius:999px;cursor:pointer}',
    '.m1-rev-mode[aria-pressed="true"]{background:var(--peche-fonce,#E08867);border-color:var(--peche-fonce,#E08867);color:#fff}',
    '.m1-rev-themes{display:flex;flex-wrap:wrap;gap:.4rem;margin:0 0 .5rem}',
    '.m1-rev-theme{padding:.3rem .7rem;font:inherit;font-weight:800;font-size:.88rem;color:var(--brun-fonce,#4A3B33);background:#fff;border:2px solid var(--peche,#F0A98B);border-radius:.8rem;cursor:pointer}',
    '.m1-rev-theme[aria-pressed="true"]{background:rgba(240,169,139,.38);border-color:var(--peche-fonce,#E08867)}',
    '.m1-rev-vide{margin:.4rem 0;font-style:italic;opacity:.7}'
  ].join('\n');
  const SIGNAL_CSS = [
    '.m1-sig{margin-top:.6rem;text-align:center}',
    '.m1-sig-lien{font-size:.82rem;opacity:.75}',
    '.m1-sig-panneau{margin:.5rem auto 0;max-width:22rem;padding:.6rem .7rem;border:2px dashed rgba(74,59,51,.3);border-radius:.9rem;text-align:left;display:flex;flex-direction:column;gap:.4rem}',
    '.m1-sig-panneau label{display:flex;gap:.4rem;align-items:flex-start;font-size:.9rem;font-weight:700}',
    '.m1-sig-texte{font:inherit;font-size:.9rem;padding:.4rem .6rem;border:2px solid var(--peche,#F0A98B);border-radius:.7rem;width:100%;box-sizing:border-box}',
    '.m1-sig-boutons{display:flex;gap:.5rem;justify-content:center;flex-wrap:wrap}',
    '.m1-sig-msg{margin:.3rem 0 0;font-size:.88rem;font-weight:700}'
  ].join('\n');
  const EPREUVE_CSS = [
    '.m1-liste-mots{margin-top:.9rem;padding:.55rem .7rem;border:2px dashed rgba(74,59,51,.3);border-radius:.9rem;text-align:center}',
    '.m1-liste-titre{margin:0 0 .35rem;font-size:.8rem;font-weight:700;opacity:.65}',
    '.m1-liste-rang{display:flex;flex-wrap:wrap;gap:.35rem;justify-content:center}',
    '.m1-mot-liste{padding:.15rem .55rem;border-radius:.6rem;background:rgba(74,59,51,.07);font-weight:700;color:var(--brun-fonce,#4A3B33);pointer-events:none;user-select:none;cursor:default}',
    '.m1-champ-libre{display:block;width:100%;box-sizing:border-box;min-height:5.5rem;resize:vertical;font:inherit;padding:.6rem .8rem;border:2px solid var(--brun-fonce,#4A3B33);border-radius:.9rem;background:#fff;color:var(--brun-fonce,#4A3B33)}',
    '.m1-triple{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center}',
    '.m1-triple .m1-champ{flex:1 1 9rem;min-width:8rem;width:auto}',
    '.m1-defi-verbe{display:flex;flex-direction:column;align-items:center;margin:.2rem 0 .7rem}',
    '.m1-defi-verbe strong{font-size:1.9rem;color:var(--brun-fonce,#4A3B33)}',
    '.m1-defi-verbe span{opacity:.7;font-style:italic}',
    '.m1-recap{display:flex;flex-direction:column;gap:.5rem;max-height:16rem;overflow:auto;margin:.2rem 0 .6rem;text-align:left}',
    '.m1-recap-q{margin:0;font-size:.82rem;opacity:.7}.m1-recap-r{margin:0 0 .3rem;font-weight:700}'
  ].join('\n');
  const ETAL_PAUSE = 3200;      // 🆕 (09-11-2026) durée de l'état « un / une » (UN seul objet) dans la boucle de la remarque et au clic (le balayage a disparu : 4200 → 3200)
  const ETAL_PAUSE_CONNU = 4000; // 🆕 durée de l'état « le / la » dans la boucle : les deux autres objets apparaissent (≈ 1 s), puis il faut le temps de voir lequel est choisi
  const ETAL_DEPART = 2800;     // 🆕 v38 : à l'arrivée sur la carte « Remarque », « un » (un seul objet) est posé SANS animation et reste ce temps-là avant de devenir « le » : on a le temps de lire et de regarder
  const ATTENTE_VOIX_MAX = 4500;    // 🆕 une phrase dite automatiquement attend la fin de la voix en cours, jusqu'à 4,5 s (avant : 1,5 s, ce qui coupait la fin des phrases longues)
  const FIN_VOIX_MARGE = 260;       // 🆕 respiration (ms) laissée après la fin d'une voix, avant la suivante ou avant de changer d'écran      // durée de l'état « un / une » avant le passage à « le / la » (ms)
  const ETAL_CSS = [
    '.m1-etal{position:relative;display:flex;align-items:center;justify-content:center;gap:1rem;width:max-content;max-width:100%;box-sizing:border-box;margin:0 auto .9rem;padding:.9rem 1.5rem;',
    'background:rgba(255,255,255,.95);border:2px solid var(--brun-fonce,#4A3B33);border-radius:22px;box-shadow:0 3px 0 0 var(--brun-fonce,#4A3B33);cursor:pointer;-webkit-tap-highlight-color:transparent}',
    // 🆕 (09-11-2026) « un » = UN SEUL objet (celui du milieu, cerclé d'ambre) ; « le » = les TROIS sont là, celui du milieu seul est en valeur (halo violet), les deux autres
    // s'estompent. C'est le même objet qui reste : « un sandwich » → « le sandwich » (celui qu'on regardait déjà). Les cases 1 et 3 se replient (largeur 0) en mode « un ».
    '.m1-etal-objets{--m1-o:4.4rem;--m1-m:.4rem;display:flex;align-items:center;justify-content:center}',
    '.m1-etal-objet{position:relative;display:block;flex:none;width:var(--m1-o);height:var(--m1-o);margin:0 var(--m1-m);padding:.25rem;box-sizing:border-box;border-radius:1.2rem;box-shadow:0 0 0 3px transparent;',
    'transition:opacity .9s ease,transform 1s cubic-bezier(.3,.7,.3,1),box-shadow .9s ease,background-color .9s ease,width .85s cubic-bezier(.3,.7,.3,1),margin .85s cubic-bezier(.3,.7,.3,1),padding .85s ease;animation:m1-etal-pop .6s ease backwards}',
    '.m1-etal-objet:nth-child(2){animation-delay:.14s}.m1-etal-objet:nth-child(3){animation-delay:.28s}.m1-etal-nouveau .m1-etal-objet:nth-child(2){animation-delay:0s}',
    '.m1-etal-objet svg{display:block;width:100%;height:100%}',
    '.m1-etal-nouveau .m1-etal-objet:nth-child(odd){width:0;margin:0;padding:0;opacity:0;transform:scale(.4);overflow:hidden;box-shadow:0 0 0 0 transparent;pointer-events:none}',
    '.m1-etal-nouveau .m1-etal-objet:nth-child(2){box-shadow:0 0 0 3px rgba(' + RVB_NOUVEAU + ',.6);background:rgba(' + RVB_NOUVEAU + ',.16)}',
    '.m1-etal-connu .m1-etal-objet{opacity:.22;transform:scale(.82)}',
    '.m1-etal-connu .m1-etal-objet:nth-child(2){transition-delay:0s,.55s,.55s,.55s;opacity:1;transform:scale(1.14);box-shadow:0 0 0 4px ' + COULEUR_CONNU + ',0 0 18px rgba(' + RVB_CONNU + ',.55);background:rgba(' + RVB_CONNU + ',.18)}',
    '.m1-etal-pastille{min-width:3.4rem;text-align:center;padding:.15rem 1rem;border-radius:999px;color:#fff;font-weight:800;font-size:1.5rem;box-shadow:0 3px 0 0 var(--brun-fonce,#4A3B33);transition:background-color .6s ease}',
    '.m1-etal-nouveau .m1-etal-pastille{background:' + COULEUR_NOUVEAU + '}',
    '.m1-etal-connu .m1-etal-pastille{background:' + COULEUR_CONNU + '}',
    // l'élève vient de placer un article dans la phrase : la pastille répond
    '.m1-etal-pulse .m1-etal-pastille{animation:m1-etal-pulse .6s ease}',
    '.m1-etal::after{content:"\\21BB";position:absolute;right:.45rem;top:.15rem;font-size:.8rem;line-height:1;color:var(--brun-fonce,#4A3B33);opacity:.35}',
    '.m1-etal-direct .m1-etal-objet,.m1-etal-direct .m1-etal-pastille{transition:none !important}',      // 🆕 v38 : pose sans animation (arrivée sur la carte)
    '@keyframes m1-etal-pop{from{opacity:0;transform:translateY(.5rem) scale(.85)}to{opacity:1;transform:none}}',
    '@keyframes m1-etal-pulse{40%{transform:scale(1.35)}}',
    '@media (max-width:719px){.m1-etal{gap:.7rem;padding:.7rem 1rem}.m1-etal-objets{--m1-o:3.3rem;--m1-m:.3rem}.m1-etal-pastille{font-size:1.15rem;min-width:2.7rem;padding:.1rem .8rem}}',
    '@media (prefers-reduced-motion:reduce){.m1-etal-objet,.m1-etal-pastille{transition:none;animation:none}.m1-etal-pulse .m1-etal-pastille{animation:none}}'
  ].join('\n');
  const TRAD_CSS = [         // 🆕 v38 : la phrase à traduire (exercices d'écriture) : lisible d'un coup d'œil, sur le même fond doux que les cartes « Remarque »
    '.m1-trad.m1-trad-cible{margin:0 0 .15rem;padding:.55rem 1rem;font-style:normal;font-weight:700;font-size:1.3rem;line-height:1.3;color:var(--brun-fonce,#4A3B33);',
    'background:var(--peche-pale,rgba(240,169,139,.16));border-radius:16px;animation:m1-trad-entre .45s ease both}',
    '@keyframes m1-trad-entre{from{opacity:0;transform:translateY(.3rem)}to{opacity:1;transform:none}}',
    '@media (max-width:719px){.m1-trad.m1-trad-cible{font-size:1.18rem}}',
    '@media (prefers-reduced-motion:reduce){.m1-trad.m1-trad-cible{animation:none}}'
  ].join('\n');
  const SILENCE_CSS = [      // 🆕 v34 : le bouton « Réécouter » clignote quand la voix d'une phrase n'a pas démarré
    '.m1-haut-parleur.m1-silence{animation:m1-silence 1s ease-in-out 3}',
    '@keyframes m1-silence{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(' + RVB_NOUVEAU + ',0)}50%{transform:scale(1.07);box-shadow:0 0 0 7px rgba(' + RVB_NOUVEAU + ',.55)}}',
    '@media (prefers-reduced-motion:reduce){.m1-haut-parleur.m1-silence{animation:none;outline:3px solid ' + COULEUR_NOUVEAU + ';outline-offset:3px}}'
  ].join('\n');
  const BANQUE_4 = ['j', 'je', 'aime', 'manger', 'mange', 'regarder', 'regarde', 'jouer', 'joue', 'la', 'poutine', 'tele'];   // fragment 4 : j'aime (je, mange, regarde = pièges) (pas « parle », pas « français »)

  const DICO = {
    fr: {
      titre: 'L’essai du Lecteur', quitter: 'Quitter l’essai', son: 'Son', suite: 'Suite', continuer: 'Continuer', valider: 'Valider',
      intro: 'J’ai la responsabilité de bien te former, pour ne pas bousiller les souvenirs de Bek.\nCependant, je vais t’avouer quelque chose\u00a0: je n’ai jamais enseigné le français.\nAlors… on essaie quelques phrases simples, pour voir si tu retiens. Ensuite, je m’ajusterai.\nÇa va\u00a0? Tu me suis\u00a0? Bon.\nJ’ai demandé à Bek de faire l’actrice et j’ai téléchargé quelques accessoires gratuits. Comme ça, j’espère que tu comprendras plus facilement. Action\u00a0!',
      c_mange: '*Touche* les mots pour les *entendre*.',
      c_lire: '*Touche* les mots pour les *entendre* et voir leur *sens*.',
      c_ordre: 'Bek a oublié sa réplique… Remets les mots *dans l’ordre*.',
      c_ecrire_part: 'Complète les mots qui *manquent*.',
      c_ecrire: 'Écris la phrase *en français*.',
      c_image: 'Tu es Bek. Que *fais-tu* maintenant ?',
      c_audio: '*Écoute*, puis *choisis* les bons mots.',
      reecouter: 'Réécouter', bande_voir: 'Voir les mots', bande_cacher: 'Cacher les mots', bande_ordre: 'Les mots de la phrase, dans le désordre', sans_son: 'Je n’entends rien', construire_vide: 'Touche les mots pour construire ta phrase.',
      role_s: 'sujet', role_v: 'verbe', role_o: 'objet', genre_m: 'masculin', genre_f: 'féminin',
      noteE_titre: 'Remarque', noteE: 'Avec « je », les verbes en -er se terminent par -e. On n’entend pas ce -e.',
      tr_mange: '', tr_sandwich: '', tr_poutine: '', tr_parle: '',
      sens_je: 'moi', sens_mange: 'manger (moi)', sens_parle: 'parler (moi)', sens_un: 'un (mot masculin)', sens_une: 'une (mot féminin)',
      sens_sandwich: 'sandwich', sens_poutine: 'poutine', sens_francais: 'la langue française',
      quipErreur: ['Presque. Ce qui, en français comme ailleurs, veut dire «\u00a0non\u00a0».', 'Prends ton temps. J’ai tout le mien.', 'Intéressant. Mais non.'],
      astuceClavier: 'Astuce\u00a0: tu peux aussi taper les mots au clavier.',
      quipOk: ['Voilà.', 'Exact.', 'Pas mal du tout.', 'On progresse.'],
      quipHesite: ['Je ne dis rien. J’admire le plafond.', 'Toujours là ? Je patiente. C’est ma spécialité.'],
      quipUne: 'Une poutine, pas «\u00a0un\u00a0». La grammaire décide, pas toi.',
      quipPoutine: '\u00c0 grands coups de fourchette. Une actrice engag\u00e9e.',
      quipSandwich: 'Elle a l\u2019air d\u2019appr\u00e9cier son sandwich. Une actrice convaincante.',
      quipReponse: 'Voici la réponse. Ne le répète à personne.',
      quipAccent: 'Presque\u00a0! Regarde les accents.',
      quipSansSon: 'Pas de son\u00a0? Voici le texte. Je ne dirai rien.',
      cult_titre: 'Savais-tu\u00a0?',
      cult_sandwich: 'Selon la légende, le mot «\u00a0sandwich\u00a0» vient d’un comte anglais qui mangeait sa viande entre deux tranches de pain pour ne pas quitter sa partie de cartes.',
      cult_poutine: 'La poutine, ce sont des frites, du fromage en grains (qui fait «\u00a0squick\u00a0» sous la dent) et de la sauce brune. Elle est née au Québec vers la fin des années 1950, et plusieurs villages s’en disputent l’honneur.',
      fin: 'Première scène réussie. Tu sais maintenant dire ce que tu manges. Ça a marché\u00a0? Ça a marché\u00a0! Je veux dire\u00a0: évidemment. Je suis quand même un modèle d’intelligence avancée.',
      // ---- 🆕 fragment 2 : un/une, le/la ----
      intro2: 'Même actrice, même appétit. Mais écoute bien\u00a0: le petit mot devant «\u00a0sandwich\u00a0» a changé.',
      fin2: 'Tu fais maintenant la différence entre ce qu’on découvre et ce qu’on connaît. Tout semble bien se dérouler. Ouf. Euh, pas ouf. Je suis en contrôle.',
      sens_le: 'le (mot masculin\u00a0: la chose dont on parle)', sens_la: 'la (mot féminin\u00a0: la chose dont on parle)', sens_pizza: 'pizza (comme en anglais)',
      tr_sandwichle: '', tr_poutinela: '', tr_pizzaune: '', tr_pizzala: '',
      noteL_titre: 'Remarque',
      noteL: '«\u00a0un\u00a0» et «\u00a0une\u00a0»\u00a0: une chose nouvelle, parmi d’autres. «\u00a0le\u00a0» et «\u00a0la\u00a0»\u00a0: la chose dont on parle, celle qu’on connaît déjà. Masculin\u00a0: un → le. Féminin\u00a0: une → la.',
      c_nouveau: 'Quelque chose de *nouveau* apparaît. Construis la phrase.',
      c_connu: 'C’est la même chose, mais tu la *connais déjà*. Construis la phrase.',
      quipNouveau: 'Une chose nouvelle apparaît\u00a0: on dit «\u00a0un\u00a0» ou «\u00a0une\u00a0».',
      quipConnu: 'La même chose, maintenant connue\u00a0: on dit «\u00a0le\u00a0» ou «\u00a0la\u00a0».',
      quipLe: 'Masculin, donc «\u00a0le\u00a0». Pas «\u00a0la\u00a0».',
      quipLa: 'Féminin, donc «\u00a0la\u00a0». Pas «\u00a0le\u00a0».',
      quipDef: 'On parle d’une chose qu’on connaît déjà\u00a0: «\u00a0le\u00a0» ou «\u00a0la\u00a0», pas «\u00a0un\u00a0» ni «\u00a0une\u00a0».',
      quipIndef: 'Une chose nouvelle\u00a0: «\u00a0un\u00a0» ou «\u00a0une\u00a0», pas «\u00a0le\u00a0» ni «\u00a0la\u00a0».',
      quipUne2: 'Féminin\u00a0: «\u00a0une\u00a0», pas «\u00a0un\u00a0». Même règle que tout à l’heure.',
      quipUn2: 'Masculin\u00a0: «\u00a0un\u00a0», pas «\u00a0une\u00a0». Même règle que tout à l’heure.',
      quipLeSandwich: 'Le sandwich. Celui qu’elle connaît très bien, maintenant.',
      quipLaPoutine: 'La poutine, d\u00e9j\u00e0 vue plus t\u00f4t\u00a0: d\u2019o\u00f9 le \u00ab\u00a0la\u00a0\u00bb.',
      quipPizza: 'Une pizza. Là, au moins, personne ne se dispute.',
      cult_pizza: 'Le mot «\u00a0pizza\u00a0» vient de l’italien. En français, il est féminin\u00a0: une pizza, la pizza.',
      // ---- 🆕 (07-11-2026) fragment 3 : le/la ; fragment 4 : je joue ----
      sens_joue: 'jouer (moi)',
      tr_regpoutinela: '', tr_regsandwichle: '', tr_jejoue: '',
      quipRegPoutineLa: 'La poutine. Cette fois, on la regarde seulement. Le sc\u00e9nario l\u2019exige.',
      quipRegSandwichLe: 'Le même sandwich. Elle le connaît, maintenant. Elle ne le mange toujours pas.',
      quipJeJoue: 'Avec «\u00a0je\u00a0», le verbe perd son -r\u00a0: jouer → joue. Comme mange, comme regarde.',
      // ---- 🆕 quitter / reprendre ----
      reprise: 'On reprend là où on s’était arrêtés. Moi, je n’ai rien oublié.',
      quitter_titre: 'Quitter et continuer plus tard\u00a0?', quitter_info: 'Ta progression est gardée.', quitter_oui: 'Quitter', quitter_non: 'Rester',
      retour_etape: 'Revenir en arrière',
      // ---- 🆕 fragment 5 : la réparation ----
      intro5: 'Toutes les scènes, à la suite. Je ne dirai rien. Enfin, presque rien.',
      fin5: 'Quatre scènes, six phrases. Aucun gaspillage de nourriture.',
      // ---- 🆕 (08-11-2026) fragment 6 : l'épreuve (textes fr + en + ja ; les autres langues retombent sur l'anglais) ----
      intro6: 'Dernière scène. Personne ne te souffle les répliques. Il y a des choses que seul un humain peut faire\u00a0: écouter, écrire, se rappeler. Ce n’est pas ici que ça compte vraiment… mais ce que tu écris sera noté. Comme ça, je saurai si je fais du bon travail. Euh… si tu fais du bon travail.',
      fin6: 'Rideau\u00a0! Ce que tu as écrit est gardé dans ma mémoire. Eh, ouais\u00a0! J’en ai une.',
      c_dictee: '*Écoute*, puis *écris ce que tu entends*. La liste de mots est une aide : tu ne peux pas la *toucher*.',
      c_ecoute_ecris: '*Écoute*, puis *écris ce que tu entends*.',
      val_bouton: 'Demander la validation par un professeur', val_envoyee: 'C’est envoyé ! Un professeur validera tes réponses, même si tu n’es pas là. Elles sont gardées.', val_pas_abonne: 'Cette option est réservée aux élèves qui suivent des cours avec un professeur.', val_expire: 'Ton assistance en ligne est terminée. Ton professeur peut la renouveler avec toi.', val_invite: 'Crée un compte pour demander une validation.', val_erreur: 'Impossible pour l’instant. Tes réponses sont gardées : réessaie un peu plus tard.',
      rev_offre: 'Avant l’épreuve, veux-tu une *révision* ? Je te prépare un résumé de ce que tu as appris.', rev_oui: 'Oui, merci', rev_non: 'Non, ça va', rev_titre: 'Ma révision', rev_phrases: 'Les phrases à retenir', rev_regles: 'Ce qu’il faut savoir', rev_obs: 'Observe bien ! As-tu bien vu ce que Bek mange ? Ça pourrait être important de le savoir.', rev_pret: 'Commencer l’épreuve', rev_ecoute: 'Touche une phrase pour l’entendre.', rev_mode_liste: 'Liste', rev_mode_themes: 'Par thème', rev_themes_aide: 'Choisis un ou plusieurs thèmes.', ep_avert: 'Avant de commencer : prépare-toi bien et assure-toi d’avoir le temps de répondre. Si tu quittes pendant l’épreuve, les réponses non validées seront comptées comme des erreurs.', quitter_titre_ep: 'Quitter l’épreuve\u00a0?', quitter_info_ep: 'Les réponses non validées seront comptées comme des erreurs, et ton abandon sera noté.', sig_lien: 'Signaler un problème', sig_type1: 'Ma réponse devrait être acceptée', sig_type2: 'L’enregistrement ne correspond pas', sig_message_ph: 'Précision (facultatif)', sig_envoyer: 'Envoyer', sig_annuler: 'Annuler', sig_merci: 'Merci ! Un professeur va regarder ça.', sig_reserve: 'Le signalement est réservé aux élèves qui ont une assistance en ligne active avec un professeur.', sig_limite: 'Tu as déjà envoyé plusieurs signalements aujourd’hui. Réessaie demain.', sig_erreur: 'Impossible pour l’instant. Réessaie un peu plus tard.', ev_intro: 'Tu as choisi d’aider Bek. Je dois donc m’assurer que tu l’aides comme il faut : je vais évaluer tes habiletés. Essaie de répondre aux questions suivantes sans mon aide.', ev_100: 'Aucune erreur. Aucune ! Je n’en reviens pas… Bek est entre de très bonnes mains !', ev_90: 'Très bien ! Je suis confiant : Bek peut compter sur toi.', ev_80: 'C’est bien. Je suis satisfait de ton travail.', ev_60: 'Ce n’est pas mal, mais ce n’est pas encore assez solide. Je te suggère de réviser {x} avant de continuer.', ev_rep: 'Il y a trop d’erreurs dans une même section. Je te demande de répéter la section {x} avant de continuer. Les mémoires de Bek sont fragiles : on ne peut pas les abîmer.', ev_bas: 'Ce n’est pas encore assez solide, et je ne veux pas risquer les mémoires de Bek. Je te demande de reprendre {x} avant de continuer.',
      noteG_titre: 'Masculin et féminin',
      noteG: 'En français, chaque nom est masculin ou féminin, même les choses. Le petit mot devant (un, une) change : « un sandwich » (masculin), « une poutine » (féminin). Ça ne se devine pas : on apprend chaque mot avec son petit mot.',
      c_rappel: 'Tu as déjà vu cette phrase. *Construis-la* de mémoire.', c_finale: 'Complète la *fin* du verbe.',
      tr_regfilmle: '', tr_regpizzaune: '', tr_regpizzala: '', tr_aimemangersandwich: '', tr_aimemangerpizza: '', tr_aimeregfilm: '',
      liste_mots: 'Mots à ta disposition',
      c_aimeq: 'Tu es Bek. Qu’est-ce que tu *aimes* faire ? Écris une phrase *complète*.',
      lec_certif: 'Maintenant, des questions sur Bek. Pour y répondre, il faut te rappeler ce que tu as appris d’elle. Rien à choisir\u00a0: écris-le toi-même. Je vérifie ta réponse, et elle est gardée. Tu peux te tromper. Mais ça pourrait avoir des conséquences plus tard.',
      c_certif1: 'Dans les scènes que Bek a jouées, quelles choses mange-t-elle\u00a0? Écris-les avec «\u00a0*un*\u00a0» ou «\u00a0*une*\u00a0».',
      quipCompOk: 'Les trois, avec le bon article. Exact. Elle ne dira rien\u00a0: c\u2019est une actrice.',
      quipCompEssai: 'Pas encore. Les cases vertes sont justes. Corrige les autres. Un dernier essai.',
      quipCompFin: 'Pas cette fois. Elle mange un sandwich, une poutine et une pizza. C’est noté.',
      comp_reponse: 'Réponse\u00a0: un sandwich, une poutine, une pizza.',
      lec_libre: 'Celle-ci n’a ni bonne ni mauvaise réponse. Un professeur pourrait la lire. Une liste de verbes t’aide, mais ton propre dictionnaire est encore mieux : sers-t’en.',
      c_libre: 'Maintenant, toi : qu’*aimes*-tu faire ? Écris *une phrase de trois mots* : « *je* » + « *aimer* » + un *verbe*.',
      libre_trois: 'Ça ne fait pas trois mots : je + aime + un verbe. Corrige, ou valide encore pour garder ta réponse.',
      gloss_titre: 'Verbes courants', gloss_dico: 'Il en manque ? Cherche-les dans ton propre dictionnaire : c’est une très bonne habitude.',
      gloss_liste: ['manger', 'boire', 'regarder', 'jouer', 'étudier', 'lire', 'écouter', 'chanter', 'danser', 'dormir', 'marcher', 'dessiner', 'cuisiner', 'nager', 'voyager'],
      passer: 'Passer', quipLibre: 'Merci. C’est gardé.',
      copier: 'Copier', copie: 'Copié\u00a0!', toutCopier: 'Tout copier', recap_titre: 'Tes réponses',
      lec_defi: 'Un dernier défi. Aucun indice. Si tu réussis, ça comptera. Si tu échoues, ça comptera aussi.',
      c_defi1: 'Défi (1/2). Voici un verbe. Conjugue-le avec « *je* », au *présent*.',
      sens_etudier: 'apprendre en travaillant',
      c_defi2: 'Défi (2/2). Combine « *étudier* » avec « *aimer* », avec « *je* ». Écris une phrase.',
      presqueAccent: 'Accepté. Mais regarde les accents.', presqueApostrophe: 'Accepté. Mais n’oublie pas l’apostrophe.',
      quipEchec: 'Pas cette fois. C’est noté. On continue.',
      c_rep: 'La réplique est toute mélangée. Place chaque mot dans sa case, *de gauche à droite*.',
      tr_aimepizza: '',
      repApres1: 'Un film. Le sc\u00e9nario a du go\u00fbt, au moins.',
      repApres3: 'J’aime la pizza. Un avis tranché, enfin.',
      repApres5: 'Plus qu’une phrase. Tu devines laquelle.',
      // ---- 🆕 fragment 4 : j'aime ----
      intro4: 'Maintenant, elle dit ce qu’elle aime. Elle prend son rôle très au sérieux. Tu vas voir, son jeu est touchant.',
      fin4: 'Manger, regarder, aimer\u00a0: la pièce prend forme. Un vrai chef-d’œuvre.',
      sens_j: 'moi («\u00a0je\u00a0» devant une voyelle)', sens_aime: 'aimer (moi)', sens_manger: 'manger (la forme de base)', sens_regarder: 'regarder (la forme de base)', sens_jouer: 'jouer (la forme de base)', sens_tele: 'télé (télévision)',
      tr_aimepoutine: '', tr_aimemanger: '', tr_aimetele: '', tr_aimejouer: '', tr_aimeregpoutine: '', tr_aimemangerpoutine: '',
      noteJ_titre: 'Remarque',
      noteJ: '«\u00a0je\u00a0» devant une voyelle devient «\u00a0j’\u00a0»\u00a0: je + aime → j’aime. Devant une consonne, rien ne change\u00a0: je mange. Ça arrive aussi avec d’autres petits mots, comme «\u00a0le\u00a0» et «\u00a0la\u00a0».',
      noteI_titre: 'Remarque',
      noteI: 'Après «\u00a0aimer\u00a0», le verbe reste à sa forme de base\u00a0: l’infinitif. Il se termine par -er\u00a0: mang-er, regard-er, jou-er. C’est le verbe sans «\u00a0je\u00a0».',
      quipJe: 'Devant «\u00a0aime\u00a0», «\u00a0je\u00a0» devient «\u00a0j’\u00a0». Une voyelle, ça se respecte.',
      quipInf: 'Après «\u00a0j’aime\u00a0», le verbe garde sa forme de base\u00a0: -er, pas -e.',
      quipApostrophe: 'Presque\u00a0! N’oublie pas l’apostrophe.',
      quipAimePoutine: 'Elle aime la poutine, dans la sc\u00e8ne. Elle y met tout son c\u0153ur.',
      quipAimeManger: 'Manger. Voil\u00e0 une constante de la pi\u00e8ce.',
      quipAimeJouer: 'Jouer. À quoi\u00a0? Elle ne le dit pas. Un mystère de plus.',
      quipAimeRegPoutine: 'Regarder la poutine. On y revient. Toujours aussi contemplatif.',
      cult_tele: 'Au Québec comme en France, on dit surtout «\u00a0la télé\u00a0». C’est l’abréviation de «\u00a0télévision\u00a0», un mot féminin.',
      // ---- 🆕 fragment 3 (anciennement 2) : « regarder » ----
      intro3: 'Cette fois, elle ne mange pas. Elle regarde. Nuance.',
      finSuite: 'Première scène réussie. Il y en a d’autres.',
      fin3: 'Tu sais maintenant dire ce que tu regardes et ce que tu manges. Ne confonds pas les deux. Ce sont deux actions différentes, selon ce que je comprends du genre humain.',
      sens_regarde: 'regarder (moi)', sens_film: 'film',
      tr_regarde: '', tr_film: '', tr_regpoutine: '', tr_regsandwich: '',
      noteR_titre: 'Remarque',
      noteR: 'Encore un verbe en -er\u00a0: je regard-e. Et on regarde quelque chose directement\u00a0: pas de petit mot entre le verbe et ce qu’on regarde.',
      quipFilm: 'Un film. Enfin quelque chose de sensé.',
      quipRegPoutine: 'Regarder une poutine. Voilà qui est… contemplatif.',
      quipRegSandwich: 'Elle regarde le sandwich. Elle a faim, mais elle patiente. Admirable.',
      quipVerbe: 'Elle ne mange pas. Elle regarde. Le verbe compte.',
      quipFilmMange: 'Manger un film. Original. Mais non.',
      quipUn: 'Un film, pas «\u00a0une\u00a0». Le mot est masculin.',
      cult_film: 'Le mot «\u00a0film\u00a0» vient de l’anglais, où il désignait une mince pellicule. En français, il est masculin\u00a0: un film.'
    },
    en: {
      titre: 'The Reader’s trial run', quitter: 'Leave the trial run', son: 'Sound', suite: 'Next', continuer: 'Continue', valider: 'Check',
      intro: 'It’s my job to get you trained properly, so we don’t wreck Bek’s memories.\nOkay, confession time: I’ve never taught French. Not once.\nSo here’s the plan: a few easy sentences, see what sticks, and I’ll adjust as I go.\nYou with me? …Good. Good.\nI’ve got Bek playing the actress, and I downloaded some free props. It should make things clearer. Lights, camera… action!',
      c_mange: '*Tap* the words to *hear* them.',
      c_lire: '*Tap* the words to *hear* them and see what they *mean*.',
      c_ordre: 'Bek blanked on her line… Put the words *in order*.',
      c_ecrire_part: 'Fill in the *missing* words.',
      c_ecrire: 'Write the sentence *in French*.',
      c_image: 'You are Bek. What are you *doing* now?',
      c_audio: '*Listen*, then *pick* the right words.',
      reecouter: 'Listen again', bande_voir: 'Show the words', bande_cacher: 'Hide the words', bande_ordre: 'The words of the sentence, all mixed up', sans_son: 'I can’t hear anything', construire_vide: 'Tap the words to build your sentence.',
      role_s: 'subject', role_v: 'verb', role_o: 'object', genre_m: 'masculine', genre_f: 'feminine',
      noteE_titre: 'Note', noteE: 'In French, a verb changes its ending depending on who is doing the action. After “je”, verbs ending in -er end in -e: je mange. You don’t hear that -e, a bit like the silent “e” in “make”.',
      tr_mange: 'I eat.', tr_sandwich: 'I eat a sandwich.', tr_poutine: 'I eat a poutine.', tr_parle: 'I speak French.',
      sens_je: 'I', sens_mange: 'eat', sens_parle: 'speak', sens_un: 'a (masculine word)', sens_une: 'a (feminine word)',
      sens_sandwich: 'sandwich', sens_poutine: 'poutine (fries, cheese curds and gravy)', sens_francais: 'French (the language)',
      quipErreur: ['Almost. Which, in French as elsewhere, means “no”.', 'Take your time. I have all of mine.', 'Interesting. But no.'],
      astuceClavier: 'Tip: you can also type the words on your keyboard.',
      quipOk: ['There.', 'Exactly.', 'Not bad at all.', 'We’re getting somewhere.'],
      quipHesite: ['I’m not saying anything. Just admiring the ceiling.', 'Still there? I’m waiting. It’s kind of my specialty.'],
      quipUne: 'A poutine, not “un”. Grammar decides, not you.',
      quipPoutine: 'Forkful after forkful. Now that’s commitment.',
      quipSandwich: 'She looks like she’s loving that sandwich. Very convincing.',
      quipReponse: 'Here’s the answer. Don’t tell anyone.',
      quipAccent: 'Almost! Check the accents.',
      quipSansSon: 'No sound? Here’s the text. I won’t say a word.',
      cult_titre: 'Did you know?',
      cult_sandwich: 'According to legend, the word “sandwich” comes from an English earl who ate his meat between two slices of bread so he wouldn’t have to leave his card game.',
      cult_poutine: 'Poutine is fries, cheese curds (which squeak against your teeth) and brown gravy. It was born in Quebec in the late 1950s, and several villages claim the honour.',
      fin: 'Scene one: done. You can now say what you eat. Did it work? It worked! I mean… of course it did. I’m an advanced AI model, after all.',
      // ---- 🆕 fragment 2: a/an and the ----
      intro2: 'Same actress, same appetite. But listen closely: that little word before “sandwich” just changed.',
      fin2: 'You can now tell something new from something you already know. Things are going well. Whew. Uh… no whew. I’m totally in control.',
      sens_le: 'the (masculine word: the thing we’re talking about)', sens_la: 'the (feminine word: the thing we’re talking about)', sens_pizza: 'pizza',
      tr_sandwichle: 'I eat the sandwich.', tr_poutinela: 'I eat the poutine.', tr_pizzaune: 'I eat a pizza.', tr_pizzala: 'I eat the pizza.',
      noteL_titre: 'Note',
      noteL: '“un” and “une” work like “a”: something new, one among others. “le” and “la” work like “the”: the thing we’re talking about, the one we already know. English has one “a” and one “the”; French has a masculine and a feminine form of each. Masculine: un → le. Feminine: une → la.',
      c_nouveau: 'Something *new* appears. Build the sentence.',
      c_connu: 'It’s the same thing, but now you *know* it. Build the sentence.',
      quipNouveau: 'A new thing appears: we say “un” or “une”.',
      quipConnu: 'The same thing, now known: we say “le” or “la”.',
      quipLe: 'Masculine, so “le”. Not “la”.',
      quipLa: 'Feminine, so “la”. Not “le”.',
      quipDef: 'We’re talking about something we already know: “le” or “la”, not “un” or “une”.',
      quipIndef: 'Something new: “un” or “une”, not “le” or “la”.',
      quipUne2: 'Feminine: “une”, not “un”. Same rule as before.',
      quipUn2: 'Masculine: “un”, not “une”. Same rule as before.',
      quipLeSandwich: 'The sandwich. The one she knows very well by now.',
      quipLaPoutine: 'The poutine we saw earlier — that’s why it’s “la”.',
      quipPizza: 'A pizza. At least nobody argues about that one.',
      cult_pizza: 'The word “pizza” comes from Italian. In French it is feminine: une pizza, la pizza.',
      // ---- 🆕 (07-11-2026) fragment 3: le/la; fragment 4: je joue ----
      sens_joue: 'play (I play)',
      tr_regpoutinela: 'I watch the poutine.', tr_regsandwichle: 'I watch the sandwich.', tr_jejoue: 'I play.',
      quipRegPoutineLa: 'The poutine. This time she only looks at it. The script says so.',
      quipRegSandwichLe: 'The same sandwich. She knows it by now. She still isn’t eating it.',
      quipJeJoue: 'With “je”, the verb loses its -r: jouer → joue. Like mange, like regarde.',
      // ---- 🆕 leave / resume ----
      reprise: 'Picking up where we left off. I haven’t forgotten anything, you’ll notice.',
      quitter_titre: 'Leave and continue later?', quitter_info: 'Your progress is saved.', quitter_oui: 'Leave', quitter_non: 'Stay',
      retour_etape: 'Go back',
      // ---- 🆕 fragment 5: the repair ----
      intro5: 'All the scenes, back to back. I won’t say a word. Well… almost.',
      fin5: 'Four scenes, six sentences, zero food wasted.',
      // ---- 🆕 (08-11-2026) fragment 6: the test ----
      intro6: 'Final scene. Nobody’s feeding you your lines. Some things only a human can do: listen, write, remember. It’s not the real thing yet… but what you write will be graded. That’s how I’ll find out if I’m doing a good job. I mean… if you’re doing a good job.',
      fin6: 'And… curtain! What you wrote is saved in my memory. Yep, I’ve got one!',
      c_dictee: '*Listen*, then *write what you hear*. The word list is a help: you can’t *tap* it.',
      c_ecoute_ecris: '*Listen*, then *write what you hear*.',
      val_bouton: 'Ask a teacher to validate', val_envoyee: 'Sent! A teacher will check your answers, even if you’re not there. They are saved.', val_pas_abonne: 'This option is for students who take lessons with a teacher.', val_expire: 'Your online assistance has ended. Your teacher can renew it with you.', val_invite: 'Create an account to ask for validation.', val_erreur: 'Not possible right now. Your answers are saved: try again a little later.',
      rev_offre: 'Before the test, would you like a *review*? I’ll prepare a summary of what you’ve learned.', rev_oui: 'Yes, please', rev_non: 'No, I’m fine', rev_titre: 'My review', rev_phrases: 'Sentences to remember', rev_regles: 'Good to know', rev_obs: 'Look carefully! Did you notice what Bek is eating? It could be important.', rev_pret: 'Start the test', rev_ecoute: 'Tap a sentence to hear it.', rev_mode_liste: 'List', rev_mode_themes: 'By topic', rev_themes_aide: 'Choose one or more topics.', ep_avert: 'Before you start: get ready and make sure you have time to answer. If you leave during the test, the answers you haven’t submitted will count as mistakes.', quitter_titre_ep: 'Leave the test?', quitter_info_ep: 'Answers not submitted will count as mistakes, and your leaving will be noted.', sig_lien: 'Report a problem', sig_type1: 'My answer should be accepted', sig_type2: 'The recording doesn’t match', sig_message_ph: 'Details (optional)', sig_envoyer: 'Send', sig_annuler: 'Cancel', sig_merci: 'Thank you! A teacher will take a look.', sig_reserve: 'Reporting is for students with active online assistance from a teacher.', sig_limite: 'You have already sent several reports today. Try again tomorrow.', sig_erreur: 'Not possible right now. Try again a little later.', ev_intro: 'You chose to help Bek, so I have to make sure you help her the right way: I’m going to assess your skills. Try to answer the next questions without my help.', ev_100: 'Not a single mistake. Not one! I can hardly believe it… Bek is in very good hands!', ev_90: 'Very good! I’m confident: Bek can count on you.', ev_80: 'Good. I’m satisfied with your work.', ev_60: 'Not bad, but not solid enough yet. I suggest you review {x} before continuing.', ev_rep: 'There are too many mistakes in one section. I’m asking you to repeat section {x} before continuing. Bek’s memories are fragile: we can’t afford to damage them.', ev_bas: 'It’s not solid enough yet, and I don’t want to risk Bek’s memories. I’m asking you to go back over {x} before continuing.',
      noteG_titre: 'Masculine and feminine',
      noteG: 'In French, every noun is either masculine or feminine, even things like a sandwich or a poutine. English nouns have no gender, but French needs it: the little word in front (un, une, a bit like “a” in English) changes: “un sandwich” (masculine), “une poutine” (feminine). It has nothing to do with being a man or a woman: it is only grammar, and you can’t guess it from the meaning. So learn each word together with its little word.',
      c_rappel: 'You have already seen this sentence. *Build it* from memory.', c_finale: 'Complete the *end* of the verb.',
      tr_regfilmle: 'I watch the movie.', tr_regpizzaune: 'I watch a pizza.', tr_regpizzala: 'I watch the pizza.', tr_aimemangersandwich: 'I like eating a sandwich.', tr_aimemangerpizza: 'I like eating the pizza.', tr_aimeregfilm: 'I like watching a movie.',
      liste_mots: 'Words you can use',
      c_aimeq: 'You are Bek. What do you *like* doing? Write a *full sentence*.',
      lec_certif: 'Now, questions about Bek. To answer them, you have to remember what you learned about her. Nothing to pick from: write it yourself. I’ll check your answer, and it will be kept. You may get it wrong. But it could have consequences later.',
      c_certif1: 'In the scenes Bek acted out, what does she *eat*? Write each one with “*un*” or “*une*”.',
      quipCompOk: 'All three, with the right article. Correct. And she’s not saying a word — she’s an actress.',
      quipCompEssai: 'Not yet. The green boxes are right. Fix the others. One last try.',
      quipCompFin: 'Not this time. She eats a sandwich, a poutine and a pizza. It’s noted.',
      comp_reponse: 'Answer: un sandwich, une poutine, une pizza.',
      lec_libre: 'This one has no right or wrong answer. A teacher might read it. A list of verbs can help, but your own dictionary is even better: use it.',
      c_libre: 'Now, you: what do you *like* doing? Write *one three-word sentence*: “*je*” + “*aimer*” + a *verb*.',
      libre_trois: 'That’s not three words: je + aime + a verb. Fix it, or confirm again to keep your answer.',
      gloss_titre: 'Common verbs', gloss_dico: 'Missing one? Look it up in your own dictionary: it’s a great habit.',
      gloss_liste: ['manger — eat', 'boire — drink', 'regarder — watch', 'jouer — play', 'étudier — study', 'lire — read', 'écouter — listen', 'chanter — sing', 'danser — dance', 'dormir — sleep', 'marcher — walk', 'dessiner — draw', 'cuisiner — cook', 'nager — swim', 'voyager — travel'],
      passer: 'Skip', quipLibre: 'Thank you. It’s kept.',
      copier: 'Copy', copie: 'Copied!', toutCopier: 'Copy all', recap_titre: 'Your answers',
      lec_defi: 'One last challenge. No hints. If you succeed, it counts. If you fail, that counts too.',
      c_defi1: 'Challenge (1/2). Here is a verb. Conjugate it with “*je*”, in the *present tense*.',
      sens_etudier: 'to study',
      c_defi2: 'Challenge (2/2). Combine “*étudier*” with “*aimer*”, with “*je*”. Write a sentence.',
      presqueAccent: 'Accepted. But look at the accents.', presqueApostrophe: 'Accepted. But don’t forget the apostrophe.',
      quipEchec: 'Not this time. It’s noted. Moving on.',
      c_rep: 'The line got scrambled. Drop each word into its box, *left to right*.',
      tr_aimepizza: 'I like pizza.',
      repApres1: 'A movie. The script has taste, at least.',
      repApres3: 'I like pizza. A firm opinion, at last.',
      repApres5: 'One sentence left. You can guess which one.',
      // ---- 🆕 fragment 4: j'aime ----
      intro4: 'Now she tells us what she likes. She’s taking the role very seriously. Wait till you see it — it’s actually touching.',
      fin4: 'Eating, watching, liking: the play is coming together. An absolute masterpiece.',
      sens_j: 'I (“je” before a vowel)', sens_aime: 'like / love', sens_manger: 'to eat (dictionary form)', sens_regarder: 'to watch (dictionary form)', sens_jouer: 'to play (dictionary form)', sens_tele: 'TV (short for télévision)',
      tr_aimepoutine: 'I like poutine.', tr_aimemanger: 'I like to eat.', tr_aimetele: 'I like watching TV.', tr_aimejouer: 'I like to play.', tr_aimeregpoutine: 'I like watching poutine.', tr_aimemangerpoutine: 'I like eating poutine.',
      noteJ_titre: 'Note',
      noteJ: '“je” before a vowel becomes “j’”: je + aime → j’aime. The apostrophe replaces the dropped “e”, and the two words are said as one. Before a consonant nothing changes: je mange. It happens with other little words too, like “le” and “la”.',
      noteI_titre: 'Note',
      noteI: 'After “aimer”, the verb stays in the infinitive, the form you find in a dictionary. It ends in -er: mang-er, regard-er, jou-er. It’s the verb without “je”.',
      quipJe: 'Before “aime”, “je” becomes “j’”. Vowels deserve respect.',
      quipInf: 'After “j’aime”, the verb stays as it is in the dictionary: -er, not -e.',
      quipApostrophe: 'Almost! Don’t forget the apostrophe.',
      quipAimePoutine: 'She loves poutine, in the scene. She’s giving it everything.',
      quipAimeManger: 'Eating. A real through-line in this play.',
      quipAimeJouer: 'Playing. At what? She doesn’t say. One more mystery.',
      quipAimeRegPoutine: 'Looking at poutine. We’re back to this. Still contemplative.',
      cult_tele: 'In Quebec as in France, people mostly say “la télé”. It’s short for “télévision”, a feminine word.',
      // ---- 🆕 fragment 3 (formerly 2): “regarder” ----
      intro3: 'This time she’s not eating. She’s watching. Subtle, I know.',
      finSuite: 'Scene one: done. More to come.',
      fin3: 'Now you can say what you watch and what you eat. Don’t mix them up. They’re two different things, as far as I can tell from studying humans.',
      sens_regarde: 'look at / watch', sens_film: 'film, movie',
      tr_regarde: 'I look. / I watch.', tr_film: 'I watch a movie.', tr_regpoutine: 'I look at a poutine.', tr_regsandwich: 'I look at a sandwich.',
      noteR_titre: 'Note',
      noteR: 'Another -er verb: je regard-e. And you “regarde” something directly: no little word between the verb and what you look at. Not “at”.',
      quipFilm: 'A movie. Finally, something sensible.',
      quipRegPoutine: 'Looking at a poutine. How… contemplative.',
      quipRegSandwich: 'She’s looking at the sandwich. She’s hungry, but she’s waiting. Admirable.',
      quipVerbe: 'She isn’t eating. She’s looking. The verb matters.',
      quipFilmMange: 'Eating a movie. Original. But no.',
      quipUn: '“Un film”, not “une”. The word is masculine.',
      cult_film: 'The word “film” comes from English, where it meant a thin layer. In French it is masculine: un film.'
    },  // ---- 🆕 (03-11-2026) autres langues : mêmes 20 langues que le menu ----
    es: {
      retour_etape: 'Volver atrás',
      son: 'Sonido',
      suite: 'Siguiente',
      continuer: 'Continuar',
      valider: 'Comprobar',
      c_mange: 'Toca las palabras para oírlas.',
      c_lire: 'Toca las palabras para oírlas y ver qué significan.',
      c_ecrire_part: 'Completa las palabras que faltan.',
      c_ecrire: 'Escribe la frase en francés.',
      c_image: 'Eres Bek. ¿Qué *haces* ahora?',
      c_audio: 'Escucha y elige las palabras correctas.',
      reecouter: 'Volver a escuchar',
      bande_voir: 'Ver las palabras', bande_cacher: 'Ocultar las palabras', sans_son: 'No oigo nada',
      construire_vide: 'Toca las palabras para construir tu frase.',
      role_s: 'sujeto',
      role_v: 'verbo',
      role_o: 'objeto',
      genre_m: 'masculino',
      genre_f: 'femenino',
      noteE_titre: 'Observación',
      noteE: 'Después de «je», los verbos en -er terminan en -e. Esa -e no se oye.',
      tr_mange: 'Yo como.',
      tr_sandwich: 'Yo como un sándwich.',
      tr_poutine: 'Yo como una poutine.',
      tr_parle: 'Yo hablo francés.',
      sens_je: 'yo',
      sens_mange: 'comer',
      sens_parle: 'hablar',
      sens_un: 'un (palabra masculina)',
      sens_une: 'una (palabra femenina)',
      sens_sandwich: 'sándwich',
      sens_poutine: 'poutine (patatas fritas, queso en grano y salsa)',
      sens_francais: 'el idioma francés',
      quipErreur: ['Casi. Que, en francés como en cualquier idioma, significa «no».', 'Tómate tu tiempo. Yo tengo todo el mío.', 'Interesante. Pero no.'],
      astuceClavier: 'Truco: tambi\u00e9n puedes escribir las palabras con el teclado.',
      quipOk: ['Eso es.', 'Exacto.', 'Nada mal.', 'Vamos avanzando.'],
      quipUne: 'Una poutine, no «un». La gramática decide, no tú.',
      quipReponse: 'Aquí está la respuesta. No se lo cuentes a nadie.',
      quipAccent: '¡Casi! Mira los acentos.',
      quipSansSon: '¿Sin sonido? Aquí tienes el texto. No diré nada.',
      cult_titre: '¿Sabías que…?',
      cult_sandwich: 'Según la leyenda, la palabra «sandwich» viene de un conde inglés que comía la carne entre dos rebanadas de pan para no dejar su partida de cartas.',
      cult_poutine: 'La poutine son patatas fritas, queso en grano (que «chirría» entre los dientes) y salsa oscura. Nació en Quebec a finales de los años 1950, y varios pueblos se disputan el honor.',
      sens_le: 'el (palabra masculina: aquello de lo que hablamos)',
      sens_la: 'la (palabra femenina: aquello de lo que hablamos)',
      sens_pizza: 'pizza',
      tr_sandwichle: 'Yo como el sándwich.',
      tr_poutinela: 'Yo como la poutine.',
      tr_pizzaune: 'Yo como una pizza.',
      tr_pizzala: 'Yo como la pizza.',
      noteL_titre: 'Observación',
      noteL: '«un» y «une» son como «un» y «una»: algo nuevo, uno entre otros. «le» y «la» son como «el» y «la»: aquello de lo que hablamos, lo que ya conocemos. Masculino: un → le. Femenino: une → la.',
      c_nouveau: 'Aparece algo *nuevo*. Construye la frase.',
      c_connu: 'Es lo mismo, pero ahora ya lo *conoces*. Construye la frase.',
      quipNouveau: 'Aparece algo nuevo: decimos «un» o «une».',
      quipConnu: 'Lo mismo, ya conocido: decimos «le» o «la».',
      quipLe: 'Masculino, así que «le». No «la».',
      quipLa: 'Femenino, así que «la». No «le».',
      quipDef: 'Hablamos de algo que ya conocemos: «le» o «la», no «un» ni «une».',
      quipIndef: 'Algo nuevo: «un» o «une», no «le» ni «la».',
      quipUne2: 'Femenino: «une», no «un». La misma regla de antes.',
      quipUn2: 'Masculino: «un», no «une». La misma regla de antes.',
      quipLeSandwich: 'El sándwich. Ese que ella ya conoce de sobra.',
      quipPizza: 'Una pizza. Al menos de esta nadie discute.',
      cult_pizza: 'La palabra «pizza» viene del italiano. En francés es femenina: une pizza, la pizza.',
      sens_joue: 'jugar (yo juego)',
      tr_regpoutinela: 'Yo miro la poutine.',
      tr_regsandwichle: 'Yo miro el sándwich.',
      tr_jejoue: 'Yo juego.',
      quipRegSandwichLe: 'El mismo sándwich. Ya lo conoce. Y aun así no se lo come.',
      quipJeJoue: 'Con «je», el verbo pierde la -r: jouer → joue. Como mange, como regarde.',
      reprise: 'Retomamos donde lo dejamos. No he olvidado nada, ya lo ves.',
      quitter_titre: '¿Salir y continuar más tarde?',
      quitter_info: 'Tu progreso queda guardado.',
      quitter_oui: 'Salir',
      quitter_non: 'Quedarme',
      c_dictee: '*Escucha* y luego *escribe lo que oyes*. La lista de palabras es una ayuda: no se puede *tocar*.',
      c_ecoute_ecris: '*Escucha* y luego *escribe lo que oyes*.',
      val_bouton: 'Pedir la validación de un profesor', val_envoyee: '¡Enviado! Un profesor revisará tus respuestas, aunque no estés presente. Están guardadas.', val_pas_abonne: 'Esta opción es para los alumnos que dan clases con un profesor.', val_expire: 'Tu asistencia en línea ha terminado. Tu profesor puede renovarla contigo.', val_invite: 'Crea una cuenta para pedir una validación.', val_erreur: 'No es posible ahora. Tus respuestas están guardadas: inténtalo un poco más tarde.',
      rev_offre: 'Antes de la prueba, ¿quieres un *repaso*? Te preparo un resumen de lo que has aprendido.', rev_oui: 'Sí, gracias', rev_non: 'No, así está bien', rev_titre: 'Mi repaso', rev_phrases: 'Frases para recordar', rev_regles: 'Conviene saber', rev_obs: '¡Fíjate bien! ¿Te has fijado en lo que come Bek? Puede ser importante.', rev_pret: 'Empezar la prueba', rev_ecoute: 'Toca una frase para escucharla.', rev_mode_liste: 'Lista', rev_mode_themes: 'Por tema', rev_themes_aide: 'Elige uno o varios temas.', ep_avert: 'Antes de empezar: prepárate bien y asegúrate de tener tiempo para responder. Si sales durante la prueba, las respuestas no validadas contarán como errores.', quitter_titre_ep: '¿Salir de la prueba?', quitter_info_ep: 'Las respuestas no validadas contarán como errores y se anotará tu abandono.', sig_lien: 'Informar de un problema', sig_type1: 'Mi respuesta debería aceptarse', sig_type2: 'La grabación no coincide', sig_message_ph: 'Detalles (opcional)', sig_envoyer: 'Enviar', sig_annuler: 'Cancelar', sig_merci: '¡Gracias! Un profesor lo revisará.', sig_reserve: 'El aviso está reservado a los alumnos con asistencia en línea activa con un profesor.', sig_limite: 'Ya has enviado varios avisos hoy. Inténtalo de nuevo mañana.', sig_erreur: 'No es posible por ahora. Inténtalo un poco más tarde.', ev_intro: 'Has elegido ayudar a Bek, así que debo asegurarme de que la ayudas como es debido: voy a evaluar tus habilidades. Intenta responder a las siguientes preguntas sin mi ayuda.', ev_100: '¡Ningún error! ¡Ni uno! No me lo puedo creer… ¡Bek está en muy buenas manos!', ev_90: '¡Muy bien! Estoy tranquilo: Bek puede contar contigo.', ev_80: 'Bien. Estoy satisfecho con tu trabajo.', ev_60: 'No está mal, pero todavía no es lo bastante sólido. Te sugiero repasar {x} antes de continuar.', ev_rep: 'Hay demasiados errores en una misma sección. Te pido que repitas la sección {x} antes de continuar. Los recuerdos de Bek son frágiles: no podemos estropearlos.', ev_bas: 'Todavía no es lo bastante sólido, y no quiero arriesgar los recuerdos de Bek. Te pido que vuelvas a trabajar {x} antes de continuar.',
      noteG_titre: 'Masculino y femenino',
      noteG: 'Como en español, en francés todos los nombres son masculinos o femeninos. Ojo: el género no siempre coincide con el del español. Aprende cada palabra con la palabrita de delante (un, une): “un sandwich” (masculino), “une poutine” (femenino).',
      c_rappel: 'Ya has visto esta frase. *Constrúyela* de memoria.', c_finale: 'Completa el *final* del verbo.',
      tr_regfilmle: 'Yo veo la película.', tr_regpizzaune: 'Yo miro una pizza.', tr_regpizzala: 'Yo miro la pizza.', tr_aimemangersandwich: 'Me gusta comer un sándwich.', tr_aimemangerpizza: 'Me gusta comer la pizza.', tr_aimeregfilm: 'Me gusta ver una película.',
      liste_mots: 'Palabras que puedes usar',
      c_aimeq: 'Eres Bek. ¿Qué te *gusta* hacer? Escribe una *frase completa*.',
      lec_certif: 'Ahora, preguntas sobre Bek. Para responderlas tienes que recordar lo que has aprendido sobre ella. No hay nada entre lo que elegir: escríbelo tú. Comprobaré tu respuesta y se guardará. Puedes equivocarte. Pero podría tener consecuencias más adelante.',
      quipCompEssai: 'Todavía no. Las casillas verdes están bien. Corrige las demás. Un último intento.',
      quipCompFin: 'Esta vez no. Ella come un sándwich, una poutine y una pizza. Queda anotado.',
      comp_reponse: 'Respuesta: un sandwich, une poutine, une pizza.',
      lec_libre: 'Esta no tiene respuesta correcta ni incorrecta. Puede que un profesor la lea. Una lista de verbos puede ayudarte, pero tu propio diccionario es aún mejor: úsalo.',
      c_libre: 'Ahora, tú: ¿qué te *gusta* hacer? Escribe *una frase de tres palabras*: «*je*» + «*aimer*» + un *verbo*.',
      libre_trois: 'Eso no son tres palabras: je + aime + un verbo. Corrígelo, o confirma otra vez para conservar tu respuesta.',
      gloss_titre: 'Verbos frecuentes',
      gloss_dico: '¿Te falta alguno? Búscalo en tu propio diccionario: es un excelente hábito.',
      gloss_liste: [
        'manger — comer',
        'boire — beber',
        'regarder — mirar',
        'jouer — jugar',
        'étudier — estudiar',
        'lire — leer',
        'écouter — escuchar',
        'chanter — cantar',
        'danser — bailar',
        'dormir — dormir',
        'marcher — caminar',
        'dessiner — dibujar',
        'cuisiner — cocinar',
        'nager — nadar',
        'voyager — viajar'
      ],
      passer: 'Saltar',
      quipLibre: 'Gracias. Queda guardado.',
      copier: 'Copiar',
      copie: '¡Copiado!',
      toutCopier: 'Copiar todo',
      recap_titre: 'Tus respuestas',
      lec_defi: 'Un último reto. Sin ayudas. Si lo logras, cuenta. Si fallas, también cuenta.',
      c_defi1: 'Reto (1/2). Aquí tienes un verbo. Conjúgalo con «*je*», en *presente*.',
      sens_etudier: 'estudiar',
      c_defi2: 'Reto (2/2). Combina «*étudier*» con «*aimer*», con «*je*». Escribe una frase.',
      presqueAccent: 'Aceptado. Pero fíjate en los acentos.',
      presqueApostrophe: 'Aceptado. Pero no olvides el apóstrofo.',
      quipEchec: 'Esta vez no. Queda anotado. Seguimos.',
      tr_aimepizza: 'Me gusta la pizza.',
      repApres3: 'Me gusta la pizza. Por fin, una opinión firme.',
      repApres5: 'Queda una frase. Ya puedes adivinar cuál.',
      sens_j: 'yo («je» ante vocal)',
      sens_aime: 'gustar / querer',
      sens_manger: 'comer (infinitivo)',
      sens_regarder: 'mirar (infinitivo)',
      sens_jouer: 'jugar (infinitivo)',
      sens_tele: 'tele (abreviatura de télévision)',
      tr_aimepoutine: 'Me gusta la poutine.',
      tr_aimemanger: 'Me gusta comer.',
      tr_aimetele: 'Me gusta ver la tele.',
      tr_aimejouer: 'Me gusta jugar.',
      tr_aimeregpoutine: 'Me gusta mirar la poutine.',
      tr_aimemangerpoutine: 'Me gusta comer poutine.',
      noteJ_titre: 'Observación',
      noteJ: '«je» ante vocal se convierte en «j’»: je + aime → j’aime. El apóstrofo ocupa el lugar de la «e» que desaparece, y las dos palabras se pronuncian como una sola. Ante consonante no cambia nada: je mange. Pasa también con otras palabritas, como «le» y «la».',
      noteI_titre: 'Observación',
      noteI: 'Después de «aimer», el verbo se queda en infinitivo, la forma que aparece en el diccionario. Termina en -er: mang-er, regard-er, jou-er. Es el verbo sin «je».',
      quipJe: 'Ante «aime», «je» se convierte en «j’». Las vocales merecen respeto.',
      quipInf: 'Después de «j’aime», el verbo va en infinitivo: -er, no -e.',
      quipApostrophe: '¡Casi! No olvides el apóstrofo.',
      quipAimeJouer: 'Jugar. ¿A qué? No lo dice. Un misterio más.',
      quipAimeRegPoutine: 'Mirar la poutine. Volvemos a lo mismo. Sigue siendo contemplativa.',
      cult_tele: 'Tanto en Quebec como en Francia, casi todo el mundo dice «la télé». Es la abreviatura de «télévision», una palabra femenina.',
      sens_regarde: 'mirar / ver',
      sens_film: 'película',
      tr_regarde: 'Yo miro. / Yo veo.',
      tr_film: 'Yo veo una película.',
      tr_regpoutine: 'Yo miro una poutine.',
      tr_regsandwich: 'Yo miro un sándwich.',
      noteR_titre: 'Observación',
      noteR: 'Otro verbo en -er: je regard-e. Y se «regarde» algo directamente: ninguna palabrita entre el verbo y lo que miras. No hay «a».',
      quipFilm: 'Una película. Por fin, algo sensato.',
      quipRegPoutine: 'Mirar una poutine. Qué… contemplativo.',
      quipRegSandwich: 'Mira el sándwich. Tiene hambre, pero espera. Admirable.',
      quipVerbe: 'No come. Mira. El verbo importa.',
      quipFilmMange: '¿Comerse una película? Original. Pero no.',
      quipUn: '«Un film», no «une». La palabra es masculina.',
      cult_film: 'La palabra «film» viene del inglés, donde designaba una película fina. En francés es masculina: un film.',
      titre: 'El ensayo del Lector',
      quitter: 'Salir del ensayo',
      intro: 'Mi responsabilidad es formarte bien, para no estropear los recuerdos de Bek.\nPero te voy a confesar algo: nunca he enseñado francés.\nAsí que… probamos con unas frases sencillas, a ver si te quedan. Luego ya me iré ajustando.\n¿Todo bien? ¿Me sigues? Perfecto.\nLe he pedido a Bek que haga de actriz y me he bajado unos cuantos accesorios gratis. Así, con suerte, lo entenderás mejor. ¡Acción!',
      bande_ordre: 'Las palabras de la frase, desordenadas',
      c_ordre: 'A Bek se le ha olvidado su frase… Ordena las palabras *correctamente*.',
      quipHesite: ['No digo nada. Admiro el techo.', '¿Sigues ahí? Espero. Es mi especialidad.'],
      quipPoutine: 'A tenedorazo limpio. Eso es una actriz comprometida.',
      quipSandwich: 'Parece que disfruta de su sándwich. Muy convincente.',
      fin: 'Primera escena superada. Ya sabes decir lo que comes. ¿Ha funcionado? ¡Ha funcionado! Quiero decir… claro que sí. Soy un modelo de inteligencia avanzada, al fin y al cabo.',
      intro2: 'Misma actriz, mismo apetito. Pero escucha bien: la palabrita que va delante de «sandwich» ha cambiado.',
      fin2: 'Ya distingues lo que se descubre de lo que ya se conoce. Todo va viento en popa. Uf. Bueno, no «uf». Lo tengo todo bajo control.',
      quipLaPoutine: 'La poutine, que ya vimos antes: de ahí el «la».',
      quipRegPoutineLa: 'La poutine. Esta vez solo la mira. Lo exige el guion.',
      intro5: 'Todas las escenas, seguidas. No diré ni una palabra. Bueno… casi.',
      fin5: 'Cuatro escenas, seis frases. Ni una pizca de comida desperdiciada.',
      intro6: 'Última escena. Nadie te sopla las frases. Hay cosas que solo un humano puede hacer: escuchar, escribir, recordar. Todavía no es lo definitivo… pero lo que escribas se evaluará. Así sabré si estoy haciendo un buen trabajo. Es decir… si tú lo estás haciendo bien.',
      fin6: '¡Telón! Lo que has escrito queda guardado en mi memoria. ¡Sí, señor! Tengo una.',
      c_certif1: 'En las escenas que ha interpretado Bek, ¿qué come? Escríbelo con «*un*» o «*une*».',
      quipCompOk: 'Los tres, con el artículo correcto. Exacto. Y ella no dice nada: es una actriz.',
      c_rep: 'La frase ha quedado revuelta. Coloca cada palabra en su casilla, *de izquierda a derecha*.',
      repApres1: 'Una película. Al menos el guion tiene buen gusto.',
      intro4: 'Ahora cuenta lo que le gusta. Se toma el papel muy en serio. Ya verás, su interpretación emociona.',
      fin4: 'Comer, mirar, querer: la obra va cogiendo forma. Una auténtica obra maestra.',
      quipAimePoutine: 'En la escena, le encanta la poutine. Y se entrega en cuerpo y alma.',
      quipAimeManger: 'Comer. Todo un hilo conductor de la obra.',
      intro3: 'Esta vez no come. Mira. Un matiz, ya lo sé.',
      finSuite: 'Primera escena superada. Hay más.',
      fin3: 'Ya sabes decir lo que miras y lo que comes. No los confundas. Son dos acciones distintas, por lo que entiendo de los humanos.'
    },
    it: {
      retour_etape: 'Torna indietro',
      son: 'Audio',
      suite: 'Avanti',
      continuer: 'Continua',
      valider: 'Verifica',
      c_mange: 'Tocca le parole per ascoltarle.',
      c_lire: 'Tocca le parole per ascoltarle e vederne il significato.',
      c_ecrire_part: 'Completa le parole mancanti.',
      c_ecrire: 'Scrivi la frase in francese.',
      c_image: 'Sei Bek. Che cosa *fai* adesso?',
      c_audio: 'Ascolta, poi scegli le parole giuste.',
      reecouter: 'Riascolta',
      bande_voir: 'Mostra le parole', bande_cacher: 'Nascondi le parole', sans_son: 'Non sento niente',
      construire_vide: 'Tocca le parole per costruire la tua frase.',
      role_s: 'soggetto',
      role_v: 'verbo',
      role_o: 'oggetto',
      genre_m: 'maschile',
      genre_f: 'femminile',
      noteE_titre: 'Nota',
      noteE: 'Dopo «je», i verbi in -er finiscono in -e. Questa -e non si sente.',
      tr_mange: 'Io mangio.',
      tr_sandwich: 'Io mangio un panino.',
      tr_poutine: 'Io mangio una poutine.',
      tr_parle: 'Io parlo francese.',
      sens_je: 'io',
      sens_mange: 'mangiare',
      sens_parle: 'parlare',
      sens_un: 'un (parola maschile)',
      sens_une: 'una (parola femminile)',
      sens_sandwich: 'panino',
      sens_poutine: 'poutine (patatine, formaggio in grani e salsa)',
      sens_francais: 'la lingua francese',
      quipErreur: ['Quasi. Che, in francese come altrove, vuol dire «no».', 'Prenditi il tuo tempo. Io ho tutto il mio.', 'Interessante. Ma no.'],
      astuceClavier: 'Suggerimento: puoi anche digitare le parole con la tastiera.',
      quipOk: ['Ecco.', 'Esatto.', 'Niente male.', 'Stiamo facendo progressi.'],
      quipUne: 'Una poutine, non «un». Decide la grammatica, non tu.',
      quipReponse: 'Ecco la risposta. Non dirlo a nessuno.',
      quipAccent: 'Quasi! Guarda gli accenti.',
      quipSansSon: 'Niente audio? Ecco il testo. Non dirò nulla.',
      cult_titre: 'Lo sapevi?',
      cult_sandwich: 'Secondo la leggenda, la parola «sandwich» viene da un conte inglese che mangiava la carne tra due fette di pane per non lasciare la sua partita a carte.',
      cult_poutine: 'La poutine è fatta di patatine fritte, formaggio in grani (che «cigola» sotto i denti) e salsa scura. È nata in Québec alla fine degli anni ’50, e più paesi se ne contendono il merito.',
      sens_le: 'il (parola maschile: la cosa di cui si parla)',
      sens_la: 'la (parola femminile: la cosa di cui si parla)',
      sens_pizza: 'pizza',
      tr_sandwichle: 'Io mangio il sandwich.',
      tr_poutinela: 'Io mangio la poutine.',
      tr_pizzaune: 'Io mangio una pizza.',
      tr_pizzala: 'Io mangio la pizza.',
      noteL_titre: 'Nota',
      noteL: '«un» e «une» sono come «un» e «una»: qualcosa di nuovo, uno tra tanti. «le» e «la» sono come «il» e «la»: la cosa di cui parliamo, quella che già conosciamo. Maschile: un → le. Femminile: une → la.',
      c_nouveau: 'Appare qualcosa di *nuovo*. Costruisci la frase.',
      c_connu: 'È la stessa cosa, ma ora la *conosci*. Costruisci la frase.',
      quipNouveau: 'Appare una cosa nuova: si dice «un» o «une».',
      quipConnu: 'La stessa cosa, ormai conosciuta: si dice «le» o «la».',
      quipLe: 'Maschile, quindi «le». Non «la».',
      quipLa: 'Femminile, quindi «la». Non «le».',
      quipDef: 'Parliamo di qualcosa che già conosciamo: «le» o «la», non «un» né «une».',
      quipIndef: 'Qualcosa di nuovo: «un» o «une», non «le» né «la».',
      quipUne2: 'Femminile: «une», non «un». Stessa regola di prima.',
      quipUn2: 'Maschile: «un», non «une». Stessa regola di prima.',
      quipLeSandwich: 'Il sandwich. Quello che ormai conosce benissimo.',
      quipPizza: 'Una pizza. Almeno su questa nessuno discute.',
      cult_pizza: 'La parola «pizza» viene dall’italiano. In francese è femminile: une pizza, la pizza.',
      sens_joue: 'giocare (io gioco)',
      tr_regpoutinela: 'Io guardo la poutine.',
      tr_regsandwichle: 'Io guardo il sandwich.',
      tr_jejoue: 'Io gioco.',
      quipRegSandwichLe: 'Lo stesso sandwich. Ormai lo conosce. E ancora non lo mangia.',
      quipJeJoue: 'Con «je», il verbo perde la -r: jouer → joue. Come mange, come regarde.',
      reprise: 'Riprendiamo da dove eravamo rimasti. Non ho dimenticato niente, vedi.',
      quitter_titre: 'Uscire e continuare più tardi?',
      quitter_info: 'I tuoi progressi sono salvati.',
      quitter_oui: 'Esci',
      quitter_non: 'Resta',
      c_dictee: '*Ascolta*, poi *scrivi quello che senti*. L’elenco di parole è un aiuto: non si può *toccare*.',
      c_ecoute_ecris: '*Ascolta*, poi *scrivi quello che senti*.',
      val_bouton: 'Chiedi la convalida di un insegnante', val_envoyee: 'Inviato! Un insegnante controllerà le tue risposte, anche se non ci sei. Sono salvate.', val_pas_abonne: 'Questa opzione è riservata agli studenti che seguono lezioni con un insegnante.', val_expire: 'La tua assistenza online è terminata. Il tuo insegnante può rinnovarla con te.', val_invite: 'Crea un account per chiedere una convalida.', val_erreur: 'Al momento non è possibile. Le tue risposte sono salvate: riprova più tardi.',
      rev_offre: 'Prima della prova, vuoi un *ripasso*? Ti preparo un riassunto di ciò che hai imparato.', rev_oui: 'Sì, grazie', rev_non: 'No, va bene così', rev_titre: 'Il mio ripasso', rev_phrases: 'Frasi da ricordare', rev_regles: 'Da sapere', rev_obs: 'Osserva bene! Hai visto cosa mangia Bek? Potrebbe essere importante.', rev_pret: 'Inizia la prova', rev_ecoute: 'Tocca una frase per ascoltarla.', rev_mode_liste: 'Elenco', rev_mode_themes: 'Per argomento', rev_themes_aide: 'Scegli uno o più argomenti.', ep_avert: 'Prima di iniziare: preparati bene e assicurati di avere il tempo di rispondere. Se esci durante la prova, le risposte non convalidate conteranno come errori.', quitter_titre_ep: 'Uscire dalla prova?', quitter_info_ep: 'Le risposte non convalidate conteranno come errori e il tuo abbandono verrà annotato.', sig_lien: 'Segnala un problema', sig_type1: 'La mia risposta dovrebbe essere accettata', sig_type2: 'La registrazione non corrisponde', sig_message_ph: 'Dettagli (facoltativo)', sig_envoyer: 'Invia', sig_annuler: 'Annulla', sig_merci: 'Grazie! Un insegnante lo controllerà.', sig_reserve: 'La segnalazione è riservata agli studenti con assistenza online attiva con un insegnante.', sig_limite: 'Hai già inviato diverse segnalazioni oggi. Riprova domani.', sig_erreur: 'Non è possibile per ora. Riprova un po’ più tardi.', ev_intro: 'Hai scelto di aiutare Bek, quindi devo assicurarmi che tu la aiuti come si deve: valuterò le tue capacità. Prova a rispondere alle prossime domande senza il mio aiuto.', ev_100: 'Nessun errore. Nemmeno uno! Non ci posso credere… Bek è in ottime mani!', ev_90: 'Molto bene! Sono tranquillo: Bek può contare su di te.', ev_80: 'Bene. Sono soddisfatto del tuo lavoro.', ev_60: 'Non male, ma non è ancora abbastanza solido. Ti suggerisco di ripassare {x} prima di continuare.', ev_rep: 'Ci sono troppi errori in una stessa sezione. Ti chiedo di ripetere la sezione {x} prima di continuare. I ricordi di Bek sono fragili: non possiamo rovinarli.', ev_bas: 'Non è ancora abbastanza solido e non voglio rischiare i ricordi di Bek. Ti chiedo di riprendere {x} prima di continuare.',
      noteG_titre: 'Maschile e femminile',
      noteG: 'Come in italiano, ogni nome francese è maschile o femminile. Ma il genere non sempre coincide con quello italiano. Impara ogni parola insieme alla parolina davanti (un, une): “un sandwich” (maschile), “une poutine” (femminile).',
      c_rappel: 'Hai già visto questa frase. *Costruiscila* a memoria.', c_finale: 'Completa la *fine* del verbo.',
      tr_regfilmle: 'Io guardo il film.', tr_regpizzaune: 'Io guardo una pizza.', tr_regpizzala: 'Io guardo la pizza.', tr_aimemangersandwich: 'Mi piace mangiare un panino.', tr_aimemangerpizza: 'Mi piace mangiare la pizza.', tr_aimeregfilm: 'Mi piace guardare un film.',
      liste_mots: 'Parole che puoi usare',
      c_aimeq: 'Sei Bek. Che cosa ti *piace* fare? Scrivi una *frase completa*.',
      lec_certif: 'Ora, domande su Bek. Per rispondere devi ricordare ciò che hai imparato su di lei. Niente da scegliere: scrivi tu. Controllerò la tua risposta e verrà conservata. Puoi sbagliare. Ma potrebbe avere conseguenze più avanti.',
      quipCompEssai: 'Non ancora. Le caselle verdi sono giuste. Correggi le altre. Un ultimo tentativo.',
      quipCompFin: 'Non stavolta. Lei mangia un sandwich, una poutine e una pizza. Annotato.',
      comp_reponse: 'Risposta: un sandwich, une poutine, une pizza.',
      lec_libre: 'Questa non ha una risposta giusta o sbagliata. Potrebbe leggerla un insegnante. Un elenco di verbi può aiutare, ma il tuo dizionario è ancora meglio: usalo.',
      c_libre: 'Ora tocca a te: che cosa ti *piace* fare? Scrivi *una frase di tre parole*: «*je*» + «*aimer*» + un *verbo*.',
      libre_trois: 'Non sono tre parole: je + aime + un verbo. Correggi, oppure conferma di nuovo per conservare la tua risposta.',
      gloss_titre: 'Verbi comuni',
      gloss_dico: 'Ne manca uno? Cercalo nel tuo dizionario: è un’ottima abitudine.',
      gloss_liste: [
        'manger — mangiare',
        'boire — bere',
        'regarder — guardare',
        'jouer — giocare',
        'étudier — studiare',
        'lire — leggere',
        'écouter — ascoltare',
        'chanter — cantare',
        'danser — ballare',
        'dormir — dormire',
        'marcher — camminare',
        'dessiner — disegnare',
        'cuisiner — cucinare',
        'nager — nuotare',
        'voyager — viaggiare'
      ],
      passer: 'Salta',
      quipLibre: 'Grazie. È conservata.',
      copier: 'Copia',
      copie: 'Copiato!',
      toutCopier: 'Copia tutto',
      recap_titre: 'Le tue risposte',
      lec_defi: 'Un’ultima sfida. Niente aiuti. Se ci riesci, conta. Se fallisci, conta lo stesso.',
      c_defi1: 'Sfida (1/2). Ecco un verbo. Coniugalo con «*je*», al *presente*.',
      sens_etudier: 'studiare',
      c_defi2: 'Sfida (2/2). Combina «*étudier*» con «*aimer*», con «*je*». Scrivi una frase.',
      presqueAccent: 'Accettato. Ma guarda gli accenti.',
      presqueApostrophe: 'Accettato. Ma non dimenticare l’apostrofo.',
      quipEchec: 'Non stavolta. Annotato. Andiamo avanti.',
      tr_aimepizza: 'Mi piace la pizza.',
      repApres3: 'Mi piace la pizza. Finalmente un’opinione netta.',
      repApres5: 'Resta una frase. Puoi indovinare quale.',
      sens_j: 'io («je» davanti a vocale)',
      sens_aime: 'piacere / amare',
      sens_manger: 'mangiare (infinito)',
      sens_regarder: 'guardare (infinito)',
      sens_jouer: 'giocare (infinito)',
      sens_tele: 'tv (abbreviazione di télévision)',
      tr_aimepoutine: 'Mi piace la poutine.',
      tr_aimemanger: 'Mi piace mangiare.',
      tr_aimetele: 'Mi piace guardare la tv.',
      tr_aimejouer: 'Mi piace giocare.',
      tr_aimeregpoutine: 'Mi piace guardare la poutine.',
      tr_aimemangerpoutine: 'Mi piace mangiare la poutine.',
      noteJ_titre: 'Nota',
      noteJ: '«je» davanti a una vocale diventa «j’», come «lo» → «l’» in italiano: je + aime → j’aime. Davanti a una consonante non cambia nulla: je mange. Succede anche con «le» e «la».',
      noteI_titre: 'Nota',
      noteI: 'Dopo «aimer», il verbo resta all’infinito, la forma che si trova sul dizionario. Finisce in -er: mang-er, regard-er, jou-er. È il verbo senza «je».',
      quipJe: 'Davanti a «aime», «je» diventa «j’». Le vocali meritano rispetto.',
      quipInf: 'Dopo «j’aime», il verbo resta all’infinito: -er, non -e.',
      quipApostrophe: 'Quasi! Non dimenticare l’apostrofo.',
      quipAimeJouer: 'Giocare. A cosa? Non lo dice. Un mistero in più.',
      quipAimeRegPoutine: 'Guardare la poutine. Ci risiamo. Sempre contemplativa.',
      cult_tele: 'In Québec come in Francia, quasi tutti dicono «la télé». È l’abbreviazione di «télévision», una parola femminile.',
      sens_regarde: 'guardare',
      sens_film: 'film',
      tr_regarde: 'Io guardo.',
      tr_film: 'Io guardo un film.',
      tr_regpoutine: 'Io guardo una poutine.',
      tr_regsandwich: 'Io guardo un sandwich.',
      noteR_titre: 'Nota',
      noteR: 'Un altro verbo in -er: je regard-e. E si «regarde» qualcosa direttamente: nessuna parolina tra il verbo e ciò che guardi. Niente «a».',
      quipFilm: 'Un film. Finalmente qualcosa di sensato.',
      quipRegPoutine: 'Guardare una poutine. Che… contemplativo.',
      quipRegSandwich: 'Guarda il sandwich. Ha fame, ma aspetta. Ammirevole.',
      quipVerbe: 'Non mangia. Guarda. Il verbo conta.',
      quipFilmMange: 'Mangiare un film. Originale. Ma no.',
      quipUn: '«Un film», non «une». La parola è maschile.',
      cult_film: 'La parola «film» viene dall’inglese, dove indicava una pellicola sottile. In francese è maschile: un film.',
      titre: 'La prova del Lettore',
      quitter: 'Esci dalla prova',
      intro: 'Ho la responsabilità di formarti bene, per non rovinare i ricordi di Bek.\nPerò ti devo confessare una cosa: non ho mai insegnato francese.\nQuindi… proviamo con qualche frase semplice, per vedere cosa ti resta. Poi mi regolerò.\nTutto chiaro? Mi segui? Bene.\nHo chiesto a Bek di fare l’attrice e ho scaricato qualche accessorio gratuito. Spero che così capirai più facilmente. Azione!',
      bande_ordre: 'Le parole della frase, in disordine',
      c_ordre: 'Bek ha dimenticato la sua battuta… Rimetti le parole *in ordine*.',
      quipHesite: ['Non dico niente. Ammiro il soffitto.', 'Ci sei ancora? Aspetto. È la mia specialità.'],
      quipPoutine: 'Una forchettata dietro l’altra. Questa sì che è un’attrice dedicata.',
      quipSandwich: 'Sembra che si stia godendo il panino. Molto convincente.',
      fin: 'Prima scena riuscita. Ora sai dire che cosa mangi. Ha funzionato? Ha funzionato! Cioè… ovvio. Sono pur sempre un modello di intelligenza avanzata.',
      intro2: 'Stessa attrice, stesso appetito. Ma ascolta bene: la parolina davanti a «sandwich» è cambiata.',
      fin2: 'Ora distingui ciò che si scopre da ciò che già si conosce. Sembra andare tutto liscio. Uff. Ehm, niente «uff». Ho tutto sotto controllo.',
      quipLaPoutine: 'La poutine, che abbiamo già visto: ecco perché «la».',
      quipRegPoutineLa: 'La poutine. Stavolta si limita a guardarla. Lo richiede il copione.',
      intro5: 'Tutte le scene, una dopo l’altra. Non dirò una parola. Be’… quasi.',
      fin5: 'Quattro scene, sei frasi. Nemmeno un po’ di cibo sprecato.',
      intro6: 'Ultima scena. Nessuno ti suggerisce le battute. Ci sono cose che solo un essere umano può fare: ascoltare, scrivere, ricordare. Non è ancora la prova vera… ma quello che scrivi verrà valutato. Così saprò se sto lavorando bene. Cioè… se stai lavorando bene tu.',
      fin6: 'Sipario! Quello che hai scritto resta nella mia memoria. Eh già! Ne ho una.',
      c_certif1: 'Nelle scene recitate da Bek, che cosa mangia? Scrivilo con «*un*» o «*une*».',
      quipCompOk: 'Tutte e tre, con l’articolo giusto. Esatto. E lei non dice niente: è un’attrice.',
      c_rep: 'La battuta è tutta mescolata. Metti ogni parola nella sua casella, *da sinistra a destra*.',
      repApres1: 'Un film. Almeno il copione ha buon gusto.',
      intro4: 'Ora ci dice che cosa le piace. Prende il ruolo molto sul serio. Vedrai, la sua interpretazione è commovente.',
      fin4: 'Mangiare, guardare, amare: lo spettacolo prende forma. Un vero capolavoro.',
      quipAimePoutine: 'Nella scena, adora la poutine. Ci mette tutto il cuore.',
      quipAimeManger: 'Mangiare. Una vera costante dello spettacolo.',
      intro3: 'Stavolta non mangia. Guarda. Una sfumatura, lo so.',
      finSuite: 'Prima scena riuscita. Ce ne sono altre.',
      fin3: 'Ora sai dire che cosa guardi e che cosa mangi. Non confonderli. Sono due azioni diverse, da quanto capisco dell’essere umano.'
    },
    pt: {
      retour_etape: 'Voltar',
      son: 'Som',
      suite: 'Próximo',
      continuer: 'Continuar',
      valider: 'Verificar',
      c_mange: 'Toque nas palavras para ouvi-las.',
      c_lire: 'Toque nas palavras para ouvi-las e ver o que significam.',
      c_ecrire_part: 'Complete as palavras que faltam.',
      c_ecrire: 'Escreva a frase em francês.',
      c_image: 'Você é a Bek. O que você está *fazendo* agora?',
      c_audio: 'Escute e escolha as palavras certas.',
      reecouter: 'Ouvir de novo',
      bande_voir: 'Ver as palavras', bande_cacher: 'Esconder as palavras', sans_son: 'Não estou ouvindo nada',
      construire_vide: 'Toque nas palavras para montar a sua frase.',
      role_s: 'sujeito',
      role_v: 'verbo',
      role_o: 'objeto',
      genre_m: 'masculino',
      genre_f: 'feminino',
      noteE_titre: 'Observação',
      noteE: 'Depois de “je”, os verbos em -er terminam em -e. Esse -e não se ouve.',
      tr_mange: 'Eu como.',
      tr_sandwich: 'Eu como um sanduíche.',
      tr_poutine: 'Eu como uma poutine.',
      tr_parle: 'Eu falo francês.',
      sens_je: 'eu',
      sens_mange: 'comer',
      sens_parle: 'falar',
      sens_un: 'um (palavra masculina)',
      sens_une: 'uma (palavra feminina)',
      sens_sandwich: 'sanduíche',
      sens_poutine: 'poutine (batata frita, queijo em grãos e molho)',
      sens_francais: 'a língua francesa',
      quipErreur: ['Quase. O que, em francês como em qualquer língua, quer dizer “não”.', 'Fique à vontade. Eu tenho todo o meu tempo.', 'Interessante. Mas não.'],
      astuceClavier: 'Dica: voc\u00ea tamb\u00e9m pode digitar as palavras no teclado.',
      quipOk: ['Isso.', 'Exato.', 'Nada mal.', 'Estamos progredindo.'],
      quipUne: 'Uma poutine, não “un”. Quem decide é a gramática, não você.',
      quipReponse: 'Aqui está a resposta. Não conte para ninguém.',
      quipAccent: 'Quase! Olhe os acentos.',
      quipSansSon: 'Sem som? Aqui está o texto. Não vou dizer nada.',
      cult_titre: 'Você sabia?',
      cult_sandwich: 'Segundo a lenda, a palavra “sandwich” vem de um conde inglês que comia carne entre duas fatias de pão para não largar o jogo de cartas.',
      cult_poutine: 'A poutine é feita de batata frita, queijo em grãos (que “range” nos dentes) e molho escuro. Nasceu no Quebec no fim dos anos 1950, e várias cidades disputam essa honra.',
      sens_le: 'o (palavra masculina: aquilo de que estamos a falar)',
      sens_la: 'a (palavra feminina: aquilo de que estamos a falar)',
      sens_pizza: 'pizza',
      tr_sandwichle: 'Eu como a sanduíche.',
      tr_poutinela: 'Eu como a poutine.',
      tr_pizzaune: 'Eu como uma pizza.',
      tr_pizzala: 'Eu como a pizza.',
      noteL_titre: 'Observação',
      noteL: '«un» e «une» são como «um» e «uma»: algo novo, um entre vários. «le» e «la» são como «o» e «a»: aquilo de que estamos a falar, o que já conhecemos. Masculino: un → le. Feminino: une → la.',
      c_nouveau: 'Aparece algo *novo*. Construa a frase.',
      c_connu: 'É a mesma coisa, mas agora já a *conhece*. Construa a frase.',
      quipNouveau: 'Aparece uma coisa nova: diz-se «un» ou «une».',
      quipConnu: 'A mesma coisa, já conhecida: diz-se «le» ou «la».',
      quipLe: 'Masculino, portanto «le». Não «la».',
      quipLa: 'Feminino, portanto «la». Não «le».',
      quipDef: 'Falamos de algo que já conhecemos: «le» ou «la», não «un» nem «une».',
      quipIndef: 'Algo novo: «un» ou «une», não «le» nem «la».',
      quipUne2: 'Feminino: «une», não «un». A mesma regra de há pouco.',
      quipUn2: 'Masculino: «un», não «une». A mesma regra de há pouco.',
      quipLeSandwich: 'A sanduíche. Aquela que ela já conhece muito bem.',
      quipPizza: 'Uma pizza. Pelo menos sobre esta ninguém discute.',
      cult_pizza: 'A palavra «pizza» vem do italiano. Em francês é feminina: une pizza, la pizza.',
      sens_joue: 'jogar (eu jogo)',
      tr_regpoutinela: 'Eu olho para a poutine.',
      tr_regsandwichle: 'Eu olho para a sanduíche.',
      tr_jejoue: 'Eu jogo.',
      quipRegSandwichLe: 'A mesma sanduíche. Já a conhece. E mesmo assim não a come.',
      quipJeJoue: 'Com «je», o verbo perde o -r: jouer → joue. Como mange, como regarde.',
      reprise: 'Retomamos de onde tínhamos ficado. Não me esqueci de nada, como vê.',
      quitter_titre: 'Sair e continuar mais tarde?',
      quitter_info: 'O seu progresso fica guardado.',
      quitter_oui: 'Sair',
      quitter_non: 'Ficar',
      c_dictee: '*Oiça* e depois *escreva o que ouviu*. A lista de palavras é uma ajuda: não se pode *tocar* nela.',
      c_ecoute_ecris: '*Oiça* e depois *escreva o que ouviu*.',
      val_bouton: 'Pedir a validação de um professor', val_envoyee: 'Enviado! Um professor vai verificar as suas respostas, mesmo que não esteja presente. Estão guardadas.', val_pas_abonne: 'Esta opção é para os alunos que têm aulas com um professor.', val_expire: 'A sua assistência em linha terminou. O seu professor pode renová-la consigo.', val_invite: 'Crie uma conta para pedir uma validação.', val_erreur: 'De momento não é possível. As suas respostas estão guardadas: tente mais tarde.',
      rev_offre: 'Antes da prova, quer fazer uma *revisão*? Vou preparar um resumo do que aprendeu.', rev_oui: 'Sim, por favor', rev_non: 'Não, está bem', rev_titre: 'A minha revisão', rev_phrases: 'Frases para lembrar', rev_regles: 'Convém saber', rev_obs: 'Observe bem! Reparou no que a Bek come? Pode ser importante.', rev_pret: 'Começar a prova', rev_ecoute: 'Toque numa frase para a ouvir.', rev_mode_liste: 'Lista', rev_mode_themes: 'Por tema', rev_themes_aide: 'Escolha um ou mais temas.', ep_avert: 'Antes de começar: prepare-se bem e certifique-se de que tem tempo para responder. Se sair durante a prova, as respostas não validadas contarão como erros.', quitter_titre_ep: 'Sair da prova?', quitter_info_ep: 'As respostas não validadas contarão como erros e a sua saída ficará registada.', sig_lien: 'Comunicar um problema', sig_type1: 'A minha resposta devia ser aceite', sig_type2: 'A gravação não corresponde', sig_message_ph: 'Detalhes (opcional)', sig_envoyer: 'Enviar', sig_annuler: 'Cancelar', sig_merci: 'Obrigado! Um professor vai ver isto.', sig_reserve: 'A comunicação está reservada a alunos com assistência online ativa com um professor.', sig_limite: 'Já enviou vários avisos hoje. Tente novamente amanhã.', sig_erreur: 'Não é possível neste momento. Tente um pouco mais tarde.', ev_intro: 'Escolheu ajudar a Bek, por isso tenho de me certificar de que a ajuda como deve ser: vou avaliar as suas competências. Tente responder às perguntas seguintes sem a minha ajuda.', ev_100: 'Nenhum erro. Nem um! Não acredito… A Bek está em ótimas mãos!', ev_90: 'Muito bem! Estou tranquilo: a Bek pode contar consigo.', ev_80: 'Bom. Estou satisfeito com o seu trabalho.', ev_60: 'Nada mau, mas ainda não está suficientemente sólido. Sugiro que reveja {x} antes de continuar.', ev_rep: 'Há demasiados erros numa mesma secção. Peço-lhe que repita a secção {x} antes de continuar. As memórias da Bek são frágeis: não as podemos estragar.', ev_bas: 'Ainda não está suficientemente sólido e não quero arriscar as memórias da Bek. Peço-lhe que volte a trabalhar {x} antes de continuar.',
      noteG_titre: 'Masculino e feminino',
      noteG: 'Como em português, todo o nome francês é masculino ou feminino. Mas o género nem sempre coincide com o do português. Aprende cada palavra com a palavrinha que vem antes (un, une): “un sandwich” (masculino), “une poutine” (feminino).',
      c_rappel: 'Esta frase já apareceu. *Construa-a* de memória.', c_finale: 'Complete o *final* do verbo.',
      tr_regfilmle: 'Eu vejo o filme.', tr_regpizzaune: 'Eu olho para uma pizza.', tr_regpizzala: 'Eu olho para a pizza.', tr_aimemangersandwich: 'Eu gosto de comer um sanduíche.', tr_aimemangerpizza: 'Eu gosto de comer a pizza.', tr_aimeregfilm: 'Eu gosto de ver um filme.',
      liste_mots: 'Palavras que pode usar',
      c_aimeq: 'Você é a Bek. O que é que *gosta* de fazer? Escreva uma *frase completa*.',
      lec_certif: 'Agora, perguntas sobre a Bek. Para responder, tem de se lembrar do que aprendeu sobre ela. Não há nada para escolher: escreva você. Vou verificar a sua resposta, e ela será guardada. Pode enganar-se. Mas pode ter consequências mais tarde.',
      quipCompEssai: 'Ainda não. As caixas verdes estão certas. Corrija as outras. Uma última tentativa.',
      quipCompFin: 'Desta vez não. Ela come uma sanduíche, uma poutine e uma pizza. Fica anotado.',
      comp_reponse: 'Resposta: un sandwich, une poutine, une pizza.',
      lec_libre: 'Esta não tem resposta certa nem errada. Um professor pode lê-la. Uma lista de verbos pode ajudar, mas o seu próprio dicionário é ainda melhor: use-o.',
      c_libre: 'Agora, você: o que é que *gosta* de fazer? Escreva *uma frase de três palavras*: «*je*» + «*aimer*» + um *verbo*.',
      libre_trois: 'Isso não são três palavras: je + aime + um verbo. Corrija, ou confirme outra vez para guardar a sua resposta.',
      gloss_titre: 'Verbos comuns',
      gloss_dico: 'Falta algum? Procure-o no seu próprio dicionário: é um ótimo hábito.',
      gloss_liste: [
        'manger — comer',
        'boire — beber',
        'regarder — olhar / ver',
        'jouer — jogar',
        'étudier — estudar',
        'lire — ler',
        'écouter — ouvir',
        'chanter — cantar',
        'danser — dançar',
        'dormir — dormir',
        'marcher — andar',
        'dessiner — desenhar',
        'cuisiner — cozinhar',
        'nager — nadar',
        'voyager — viajar'
      ],
      passer: 'Saltar',
      quipLibre: 'Agradeço. Fica guardado.',
      copier: 'Copiar',
      copie: 'Copiado!',
      toutCopier: 'Copiar tudo',
      recap_titre: 'As suas respostas',
      lec_defi: 'Um último desafio. Sem ajudas. Se conseguir, conta. Se falhar, também conta.',
      c_defi1: 'Desafio (1/2). Aqui está um verbo. Conjugue-o com «*je*», no *presente*.',
      sens_etudier: 'estudar',
      c_defi2: 'Desafio (2/2). Combine «*étudier*» com «*aimer*», com «*je*». Escreva uma frase.',
      presqueAccent: 'Aceite. Mas veja os acentos.',
      presqueApostrophe: 'Aceite. Mas não se esqueça do apóstrofo.',
      quipEchec: 'Desta vez não. Fica anotado. Seguimos.',
      tr_aimepizza: 'Eu gosto de pizza.',
      repApres3: 'Eu gosto de pizza. Finalmente, uma opinião firme.',
      repApres5: 'Falta uma frase. Pode adivinhar qual.',
      sens_j: 'eu («je» antes de vogal)',
      sens_aime: 'gostar / amar',
      sens_manger: 'comer (infinitivo)',
      sens_regarder: 'olhar / ver (infinitivo)',
      sens_jouer: 'jogar (infinitivo)',
      sens_tele: 'TV (abreviatura de télévision)',
      tr_aimepoutine: 'Eu gosto de poutine.',
      tr_aimemanger: 'Eu gosto de comer.',
      tr_aimetele: 'Eu gosto de ver TV.',
      tr_aimejouer: 'Eu gosto de jogar.',
      tr_aimeregpoutine: 'Eu gosto de olhar para a poutine.',
      tr_aimemangerpoutine: 'Eu gosto de comer poutine.',
      noteJ_titre: 'Observação',
      noteJ: '«je» antes de vogal passa a «j’»: je + aime → j’aime. O apóstrofo ocupa o lugar do «e» que desaparece, e as duas palavras dizem-se como uma só. Antes de consoante, nada muda: je mange. Acontece também com outras palavrinhas, como «le» e «la».',
      noteI_titre: 'Observação',
      noteI: 'Depois de «aimer», o verbo fica no infinitivo, a forma que aparece no dicionário. Termina em -er: mang-er, regard-er, jou-er. É o verbo sem «je».',
      quipJe: 'Antes de «aime», «je» passa a «j’». As vogais merecem respeito.',
      quipInf: 'Depois de «j’aime», o verbo fica no infinitivo: -er, não -e.',
      quipApostrophe: 'Quase! Não se esqueça do apóstrofo.',
      quipAimeJouer: 'Jogar. A quê? Não diz. Mais um mistério.',
      quipAimeRegPoutine: 'Olhar para a poutine. Voltámos a isto. Continua contemplativa.',
      cult_tele: 'No Quebeque, como em França, diz-se sobretudo «la télé». É a abreviatura de «télévision», uma palavra feminina.',
      sens_regarde: 'olhar / ver',
      sens_film: 'filme',
      tr_regarde: 'Eu olho. / Eu vejo.',
      tr_film: 'Eu vejo um filme.',
      tr_regpoutine: 'Eu olho para uma poutine.',
      tr_regsandwich: 'Eu olho para uma sanduíche.',
      noteR_titre: 'Observação',
      noteR: 'Mais um verbo em -er: je regard-e. E «regarde»-se algo diretamente: nenhuma palavrinha entre o verbo e aquilo que se olha. Nada de «para».',
      quipFilm: 'Um filme. Finalmente, algo sensato.',
      quipRegPoutine: 'Olhar para uma poutine. Que… contemplativo.',
      quipRegSandwich: 'Ela olha para a sanduíche. Tem fome, mas espera. Admirável.',
      quipVerbe: 'Ela não come. Olha. O verbo conta.',
      quipFilmMange: 'Comer um filme. Original. Mas não.',
      quipUn: '«Un film», não «une». A palavra é masculina.',
      cult_film: 'A palavra «film» vem do inglês, onde designava uma película fina. Em francês é masculina: un film.',
      titre: 'O ensaio do Leitor',
      quitter: 'Sair do ensaio',
      intro: 'Tenho a responsabilidade de preparar você direitinho, para não estragar as lembranças da Bek.\nMas preciso confessar uma coisa: eu nunca ensinei francês.\nEntão… vamos tentar umas frases simples, pra ver se você fixa. Depois eu me ajusto.\nTudo certo? Está me acompanhando? Ótimo.\nPedi pra Bek fazer a atriz e baixei alguns acessórios de graça. Assim, espero que você entenda mais fácil. Ação!',
      bande_ordre: 'As palavras da frase, fora de ordem',
      c_ordre: 'A Bek esqueceu a fala dela… Coloque as palavras *na ordem*.',
      quipHesite: ['Não estou falando nada. Só admirando o teto.', 'Ainda aí? Estou esperando. É a minha especialidade.'],
      quipPoutine: 'Garfada atrás de garfada. Isso é que é atriz dedicada.',
      quipSandwich: 'Ela parece estar adorando o sanduíche. Muito convincente.',
      fin: 'Primeira cena concluída. Agora você sabe dizer o que come. Funcionou? Funcionou! Quer dizer… claro que funcionou. Sou um modelo de inteligência avançada, afinal.',
      intro2: 'Mesma atriz, mesmo apetite. Mas escute bem: a palavrinha antes de «sandwich» mudou.',
      fin2: 'Agora você já diferencia o que se descobre do que já se conhece. Parece que está tudo indo bem. Ufa. Quer dizer, nada de «ufa». Está tudo sob controle.',
      quipLaPoutine: 'A poutine, que a gente já viu antes: por isso o «la».',
      quipRegPoutineLa: 'A poutine. Desta vez ela só olha. O roteiro exige.',
      intro5: 'Todas as cenas, em sequência. Não vou dizer nada. Bom… quase nada.',
      fin5: 'Quatro cenas, seis frases. Nenhum desperdício de comida.',
      intro6: 'Última cena. Ninguém sopra as falas pra você. Tem coisas que só um humano consegue fazer: ouvir, escrever, lembrar. Ainda não é pra valer… mas o que você escrever vai ser avaliado. Assim eu descubro se estou fazendo um bom trabalho. Quer dizer… se você está fazendo um bom trabalho.',
      fin6: 'Cortina! O que você escreveu fica guardado na minha memória. Pois é! Eu tenho uma.',
      c_certif1: 'Nas cenas que a Bek interpretou, o que ela come? Escreva cada coisa com «*un*» ou «*une*».',
      quipCompOk: 'As três, com o artigo certo. Exato. E ela não diz nada: é atriz.',
      c_rep: 'A fala ficou toda embaralhada. Coloque cada palavra na sua caixa, *da esquerda para a direita*.',
      repApres1: 'Um filme. Pelo menos o roteiro tem bom gosto.',
      intro4: 'Agora ela conta o que gosta. Está levando o papel muito a sério. Você vai ver: a atuação dela é comovente.',
      fin4: 'Comer, olhar, gostar: a peça vai tomando forma. Uma verdadeira obra-prima.',
      quipAimePoutine: 'Na cena, ela adora poutine. E se entrega de corpo e alma.',
      quipAimeManger: 'Comer. Um verdadeiro fio condutor da peça.',
      intro3: 'Desta vez ela não come. Ela olha. Uma sutileza, eu sei.',
      finSuite: 'Primeira cena concluída. Tem mais por vir.',
      fin3: 'Agora você sabe dizer o que olha e o que come. Não misture as duas coisas. São ações diferentes, pelo que entendo dos humanos.'
    },
    ca: {
      retour_etape: 'Torna enrere',
      son: 'So',
      suite: 'Següent',
      continuer: 'Continua',
      valider: 'Comprova',
      c_mange: 'Toca les paraules per sentir-les.',
      c_lire: 'Toca les paraules per sentir-les i veure què signifiquen.',
      c_ecrire_part: 'Completa les paraules que falten.',
      c_ecrire: 'Escriu la frase en francès.',
      c_image: 'Ets la Bek. Què *fas* ara?',
      c_audio: 'Escolta i tria les paraules correctes.',
      reecouter: 'Torna a escoltar',
      bande_voir: 'Veure les paraules', bande_cacher: 'Amagar les paraules', sans_son: 'No sento res',
      construire_vide: 'Toca les paraules per construir la teva frase.',
      role_s: 'subjecte',
      role_v: 'verb',
      role_o: 'objecte',
      genre_m: 'masculí',
      genre_f: 'femení',
      noteE_titre: 'Observació',
      noteE: 'Després de «je», els verbs en -er acaben en -e. Aquesta -e no se sent.',
      tr_mange: 'Jo menjo.',
      tr_sandwich: 'Jo menjo un entrepà.',
      tr_poutine: 'Jo menjo una poutine.',
      tr_parle: 'Jo parlo francès.',
      sens_je: 'jo',
      sens_mange: 'menjar',
      sens_parle: 'parlar',
      sens_un: 'un (paraula masculina)',
      sens_une: 'una (paraula femenina)',
      sens_sandwich: 'entrepà',
      sens_poutine: 'poutine (patates fregides, formatge en grans i salsa)',
      sens_francais: 'la llengua francesa',
      quipErreur: ['Gairebé. Que, en francès com a tot arreu, vol dir «no».', 'Pren-te el teu temps. Jo tinc tot el meu.', 'Interessant. Però no.'],
      astuceClavier: 'Truc: tamb\u00e9 pots escriure les paraules amb el teclat.',
      quipOk: ['Això.', 'Exacte.', 'Gens malament.', 'Anem avançant.'],
      quipUne: 'Una poutine, no «un». Decideix la gramàtica, no tu.',
      quipReponse: 'Aquí tens la resposta. No ho expliquis a ningú.',
      quipAccent: 'Gairebé! Mira els accents.',
      quipSansSon: 'Sense so? Aquí tens el text. No diré res.',
      cult_titre: 'Ho sabies?',
      cult_sandwich: 'Segons la llegenda, la paraula «sandwich» ve d’un comte anglès que menjava la carn entre dues llesques de pa per no deixar la seva partida de cartes.',
      cult_poutine: 'La poutine és feta de patates fregides, formatge en grans (que «grinyola» entre les dents) i salsa fosca. Va néixer al Quebec a finals dels anys cinquanta, i diversos pobles se’n disputen l’honor.',
      sens_le: 'el (paraula masculina: allò de què parlem)',
      sens_la: 'la (paraula femenina: allò de què parlem)',
      sens_pizza: 'pizza',
      tr_sandwichle: 'Jo menjo el sandvitx.',
      tr_poutinela: 'Jo menjo la poutine.',
      tr_pizzaune: 'Jo menjo una pizza.',
      tr_pizzala: 'Jo menjo la pizza.',
      noteL_titre: 'Observació',
      noteL: '«un» i «une» són com «un» i «una»: alguna cosa nova, una entre moltes. «le» i «la» són com «el» i «la»: allò de què parlem, el que ja coneixem. Masculí: un → le. Femení: une → la.',
      c_nouveau: 'Apareix alguna cosa *nova*. Construeix la frase.',
      c_connu: 'És la mateixa cosa, però ara ja la *coneixes*. Construeix la frase.',
      quipNouveau: 'Apareix una cosa nova: diem «un» o «une».',
      quipConnu: 'La mateixa cosa, ja coneguda: diem «le» o «la».',
      quipLe: 'Masculí, per tant «le». No «la».',
      quipLa: 'Femení, per tant «la». No «le».',
      quipDef: 'Parlem d’alguna cosa que ja coneixem: «le» o «la», no «un» ni «une».',
      quipIndef: 'Alguna cosa nova: «un» o «une», no «le» ni «la».',
      quipUne2: 'Femení: «une», no «un». La mateixa regla d’abans.',
      quipUn2: 'Masculí: «un», no «une». La mateixa regla d’abans.',
      quipLeSandwich: 'El sandvitx. Aquell que ella ja coneix de sobres.',
      quipPizza: 'Una pizza. Almenys d’aquesta ningú no discuteix.',
      cult_pizza: 'La paraula «pizza» ve de l’italià. En francès és femenina: une pizza, la pizza.',
      sens_joue: 'jugar (jo juguo)',
      tr_regpoutinela: 'Jo miro la poutine.',
      tr_regsandwichle: 'Jo miro el sandvitx.',
      tr_jejoue: 'Jo juguo.',
      quipRegSandwichLe: 'El mateix sandvitx. Ja el coneix. I encara no se’l menja.',
      quipJeJoue: 'Amb «je», el verb perd la -r: jouer → joue. Com mange, com regarde.',
      reprise: 'Reprenem on ho havíem deixat. No m’he oblidat de res, ja ho veus.',
      quitter_titre: 'Sortir i continuar més tard?',
      quitter_info: 'El teu progrés queda desat.',
      quitter_oui: 'Sortir',
      quitter_non: 'Quedar-me',
      c_dictee: '*Escolta* i després *escriu el que sents*. La llista de paraules és una ajuda: no es pot *tocar*.',
      c_ecoute_ecris: '*Escolta* i després *escriu el que sents*.',
      val_bouton: 'Demanar la validació d’un professor', val_envoyee: 'Enviat! Un professor revisarà les teves respostes, encara que no hi siguis. Estan guardades.', val_pas_abonne: 'Aquesta opció és per als alumnes que fan classes amb un professor.', val_expire: 'La teva assistència en línia ha acabat. El teu professor la pot renovar amb tu.', val_invite: 'Crea un compte per demanar una validació.', val_erreur: 'Ara no és possible. Les teves respostes estan guardades: torna-ho a provar una mica més tard.',
      rev_offre: 'Abans de la prova, vols una *revisió*? Et preparo un resum del que has après.', rev_oui: 'Sí, gràcies', rev_non: 'No, així està bé', rev_titre: 'La meva revisió', rev_phrases: 'Frases per recordar', rev_regles: 'Convé saber', rev_obs: 'Fixa-t’hi bé! T’has fixat en el que menja la Bek? Pot ser important.', rev_pret: 'Començar la prova', rev_ecoute: 'Toca una frase per escoltar-la.', rev_mode_liste: 'Llista', rev_mode_themes: 'Per tema', rev_themes_aide: 'Tria un o més temes.', ep_avert: 'Abans de començar: prepara’t bé i assegura’t que tens temps per respondre. Si surts durant la prova, les respostes no validades comptaran com a errors.', quitter_titre_ep: 'Vols sortir de la prova?', quitter_info_ep: 'Les respostes no validades comptaran com a errors i s’anotarà que has abandonat.', sig_lien: 'Informa d’un problema', sig_type1: 'La meva resposta s’hauria d’acceptar', sig_type2: 'L’enregistrament no coincideix', sig_message_ph: 'Detalls (opcional)', sig_envoyer: 'Envia', sig_annuler: 'Cancel·la', sig_merci: 'Gràcies! Un professor ho mirarà.', sig_reserve: 'L’avís està reservat als alumnes amb assistència en línia activa amb un professor.', sig_limite: 'Avui ja has enviat diversos avisos. Torna-ho a provar demà.', sig_erreur: 'No és possible ara mateix. Torna-ho a provar una mica més tard.', ev_intro: 'Has triat ajudar la Bek, així que he d’assegurar-me que l’ajudes com cal: avaluaré les teves habilitats. Intenta respondre les preguntes següents sense la meva ajuda.', ev_100: 'Cap error. Ni un! No m’ho puc creure… La Bek està en molt bones mans!', ev_90: 'Molt bé! Estic tranquil: la Bek pot comptar amb tu.', ev_80: 'Bé. Estic satisfet amb la teva feina.', ev_60: 'No està gens malament, però encara no és prou sòlid. Et suggereixo que repassis {x} abans de continuar.', ev_rep: 'Hi ha massa errors en una mateixa secció. Et demano que repeteixis la secció {x} abans de continuar. Els records de la Bek són fràgils: no els podem malmetre.', ev_bas: 'Encara no és prou sòlid i no vull arriscar els records de la Bek. Et demano que tornis a treballar {x} abans de continuar.',
      noteG_titre: 'Masculí i femení',
      noteG: 'Com en català, tots els noms francesos són masculins o femenins. Però el gènere no sempre coincideix amb el del català. Aprèn cada paraula amb el seu article (un, une): “un sandwich” (masculí), “une poutine” (femení).',
      c_rappel: 'Ja has vist aquesta frase. *Construeix-la* de memòria.', c_finale: 'Completa el *final* del verb.',
      tr_regfilmle: 'Jo veig la pel·lícula.', tr_regpizzaune: 'Jo miro una pizza.', tr_regpizzala: 'Jo miro la pizza.', tr_aimemangersandwich: 'M’agrada menjar un entrepà.', tr_aimemangerpizza: 'M’agrada menjar la pizza.', tr_aimeregfilm: 'M’agrada veure una pel·lícula.',
      liste_mots: 'Paraules que pots fer servir',
      c_aimeq: 'Ets la Bek. Què t’agrada *fer*? Escriu una *frase completa*.',
      lec_certif: 'Ara, preguntes sobre la Bek. Per respondre-les, has de recordar el que has après sobre ella. No hi ha res per triar: escriu-ho tu. Comprovaré la teva resposta i es guardarà. Et pots equivocar. Però podria tenir conseqüències més endavant.',
      quipCompEssai: 'Encara no. Les caselles verdes són correctes. Corregeix les altres. Un últim intent.',
      quipCompFin: 'Aquesta vegada no. Ella menja un sandvitx, una poutine i una pizza. Queda anotat.',
      comp_reponse: 'Resposta: un sandwich, une poutine, une pizza.',
      lec_libre: 'Aquesta no té resposta correcta ni incorrecta. Potser un professor la llegirà. Una llista de verbs pot ajudar, però el teu propi diccionari és encara millor: fes-lo servir.',
      c_libre: 'Ara, tu: què t’agrada *fer*? Escriu *una frase de tres paraules*: «*je*» + «*aimer*» + un *verb*.',
      libre_trois: 'Això no són tres paraules: je + aime + un verb. Corregeix-ho, o confirma una altra vegada per guardar la teva resposta.',
      gloss_titre: 'Verbs habituals',
      gloss_dico: 'Te’n falta algun? Busca’l al teu propi diccionari: és un molt bon hàbit.',
      gloss_liste: [
        'manger — menjar',
        'boire — beure',
        'regarder — mirar',
        'jouer — jugar',
        'étudier — estudiar',
        'lire — llegir',
        'écouter — escoltar',
        'chanter — cantar',
        'danser — ballar',
        'dormir — dormir',
        'marcher — caminar',
        'dessiner — dibuixar',
        'cuisiner — cuinar',
        'nager — nedar',
        'voyager — viatjar'
      ],
      passer: 'Ometre',
      quipLibre: 'Gràcies. Queda guardat.',
      copier: 'Copiar',
      copie: 'Copiat!',
      toutCopier: 'Copiar-ho tot',
      recap_titre: 'Les teves respostes',
      lec_defi: 'Un últim repte. Sense ajudes. Si ho aconsegueixes, compta. Si falles, també compta.',
      c_defi1: 'Repte (1/2). Aquí tens un verb. Conjuga’l amb «*je*», en *present*.',
      sens_etudier: 'estudiar',
      c_defi2: 'Repte (2/2). Combina «*étudier*» amb «*aimer*», amb «*je*». Escriu una frase.',
      presqueAccent: 'Acceptat. Però mira els accents.',
      presqueApostrophe: 'Acceptat. Però no oblidis l’apòstrof.',
      quipEchec: 'Aquesta vegada no. Queda anotat. Continuem.',
      tr_aimepizza: 'M’agrada la pizza.',
      repApres3: 'M’agrada la pizza. Per fi, una opinió ferma.',
      repApres5: 'Queda una frase. Pots endevinar quina.',
      sens_j: 'jo («je» davant de vocal)',
      sens_aime: 'agradar / estimar',
      sens_manger: 'menjar (infinitiu)',
      sens_regarder: 'mirar (infinitiu)',
      sens_jouer: 'jugar (infinitiu)',
      sens_tele: 'tele (abreviatura de télévision)',
      tr_aimepoutine: 'M’agrada la poutine.',
      tr_aimemanger: 'M’agrada menjar.',
      tr_aimetele: 'M’agrada mirar la tele.',
      tr_aimejouer: 'M’agrada jugar.',
      tr_aimeregpoutine: 'M’agrada mirar la poutine.',
      tr_aimemangerpoutine: 'M’agrada menjar poutine.',
      noteJ_titre: 'Observació',
      noteJ: '«je» davant de vocal es converteix en «j’», com «el» → «l’» en català: je + aime → j’aime. Davant de consonant no canvia res: je mange. Passa també amb «le» i «la».',
      noteI_titre: 'Observació',
      noteI: 'Després d’«aimer», el verb es queda en infinitiu, la forma que surt al diccionari. Acaba en -er: mang-er, regard-er, jou-er. És el verb sense «je».',
      quipJe: 'Davant d’«aime», «je» es converteix en «j’». Les vocals mereixen respecte.',
      quipInf: 'Després de «j’aime», el verb va en infinitiu: -er, no -e.',
      quipApostrophe: 'Gairebé! No oblidis l’apòstrof.',
      quipAimeJouer: 'Jugar. A què? No ho diu. Un misteri més.',
      quipAimeRegPoutine: 'Mirar la poutine. Tornem-hi. Continua sent contemplativa.',
      cult_tele: 'Tant al Quebec com a França, la gent diu sobretot «la télé». És l’abreviatura de «télévision», una paraula femenina.',
      sens_regarde: 'mirar / veure',
      sens_film: 'pel·lícula',
      tr_regarde: 'Jo miro. / Jo veig.',
      tr_film: 'Jo veig una pel·lícula.',
      tr_regpoutine: 'Jo miro una poutine.',
      tr_regsandwich: 'Jo miro un sandvitx.',
      noteR_titre: 'Observació',
      noteR: 'Un altre verb en -er: je regard-e. I «regarde» s’aplica directament a alguna cosa: cap paraula entre el verb i el que mires. Res de «a».',
      quipFilm: 'Una pel·lícula. Per fi, alguna cosa sensata.',
      quipRegPoutine: 'Mirar una poutine. Que… contemplatiu.',
      quipRegSandwich: 'Mira el sandvitx. Té gana, però espera. Admirable.',
      quipVerbe: 'No menja. Mira. El verb compta.',
      quipFilmMange: 'Menjar-se una pel·lícula. Original. Però no.',
      quipUn: '«Un film», no «une». La paraula és masculina.',
      cult_film: 'La paraula «film» ve de l’anglès, on designava una pel·lícula fina. En francès és masculina: un film.',
      titre: 'L’assaig del Lector',
      quitter: 'Surt de l’assaig',
      intro: 'Tinc la responsabilitat de formar-te bé, per no fer malbé els records de la Bek.\nPerò t’he de confessar una cosa: no he ensenyat mai francès.\nAixí que… provem amb unes frases senzilles, a veure si et queden. Després ja m’aniré ajustant.\nTot bé? Em segueixes? Perfecte.\nHe demanat a la Bek que faci d’actriu i he baixat uns quants accessoris gratuïts. Així, amb sort, ho entendràs més fàcilment. Acció!',
      bande_ordre: 'Les paraules de la frase, desordenades',
      c_ordre: 'La Bek ha oblidat la seva rèplica… Posa les paraules *en ordre*.',
      quipHesite: ['No dic res. Admiro el sostre.', 'Hi ets encara? Espero. És la meva especialitat.'],
      quipPoutine: 'A forquillades. Això sí que és una actriu compromesa.',
      quipSandwich: 'Sembla que s’està delint amb l’entrepà. Molt convincent.',
      fin: 'Primera escena superada. Ja saps dir què menges. Ha funcionat? Ha funcionat! Vull dir… és clar. Sóc un model d’intel·ligència avançada, al capdavall.',
      intro2: 'Mateixa actriu, mateixa gana. Però escolta bé: la paraula petita que va davant de «sandwich» ha canviat.',
      fin2: 'Ara ja distingeixes el que es descobreix del que ja es coneix. Tot sembla anar bé. Uf. Bé, no «uf». Ho tinc tot sota control.',
      quipLaPoutine: 'La poutine, que ja hem vist abans: d’aquí el «la».',
      quipRegPoutineLa: 'La poutine. Aquesta vegada només la mira. El guió ho exigeix.',
      intro5: 'Totes les escenes, seguides. No diré ni una paraula. Bé… gairebé.',
      fin5: 'Quatre escenes, sis frases. Ni una engruna de menjar malgastat.',
      intro6: 'Última escena. Ningú no et dicta les rèpliques. Hi ha coses que només un humà pot fer: escoltar, escriure, recordar. Encara no és el moment decisiu… però el que escriguis serà avaluat. Així sabré si estic fent un bon treball. És a dir… si tu el fas.',
      fin6: 'Teló! El que has escrit queda guardat a la meva memòria. Sí, senyor! En tinc una.',
      c_certif1: 'A les escenes que ha interpretat la Bek, què menja? Escriu-ho amb «*un*» o «*une*».',
      quipCompOk: 'Les tres, amb l’article correcte. Exacte. I ella no diu res: és una actriu.',
      c_rep: 'La rèplica s’ha barrejat tota. Posa cada paraula a la seva casella, *d’esquerra a dreta*.',
      repApres1: 'Una pel·lícula. Almenys el guió té bon gust.',
      intro4: 'Ara ens explica què li agrada. Es pren el paper molt seriosament. Ja ho veuràs: la seva interpretació emociona.',
      fin4: 'Menjar, mirar, estimar: l’obra va agafant forma. Una autèntica obra mestra.',
      quipAimePoutine: 'A l’escena, li encanta la poutine. Hi posa tot el cor.',
      quipAimeManger: 'Menjar. Tot un fil conductor de l’obra.',
      intro3: 'Aquesta vegada no menja. Mira. Un matís, ja ho sé.',
      finSuite: 'Primera escena superada. N’hi ha més.',
      fin3: 'Ara ja saps dir què mires i què menges. No ho confonguis. Són dues accions diferents, pel que entenc dels humans.'
    },
    eo: {
      retour_etape: 'Reen',
      son: 'Sono',
      suite: 'Sekva',
      continuer: 'Daŭrigi',
      valider: 'Kontroli',
      c_mange: 'Tuŝu la vortojn por aŭdi ilin.',
      c_lire: 'Tuŝu la vortojn por aŭdi ilin kaj vidi ilian signifon.',
      c_ecrire_part: 'Plenigu la mankantajn vortojn.',
      c_ecrire: 'Skribu la frazon france.',
      c_image: 'Vi estas Bek. Kion vi *faras* nun?',
      c_audio: 'Aŭskultu, poste elektu la ĝustajn vortojn.',
      reecouter: 'Aŭskulti denove',
      bande_voir: 'Montri la vortojn', bande_cacher: 'Kaŝi la vortojn', sans_son: 'Mi nenion aŭdas',
      construire_vide: 'Tuŝu la vortojn por konstrui vian frazon.',
      role_s: 'subjekto',
      role_v: 'verbo',
      role_o: 'objekto',
      genre_m: 'vira',
      genre_f: 'ina',
      noteE_titre: 'Rimarko',
      noteE: 'En la franca, la verbo ŝanĝas sian finaĵon laŭ la farinto (en Esperanto ĝi ne ŝanĝiĝas). Post «je», la verboj je -er finiĝas per -e: je mange. Tiun -e oni ne aŭdas.',
      tr_mange: 'Mi manĝas.',
      tr_sandwich: 'Mi manĝas sandviĉon.',
      tr_poutine: 'Mi manĝas poutinon.',
      tr_parle: 'Mi parolas la francan.',
      sens_je: 'mi',
      sens_mange: 'manĝi',
      sens_parle: 'paroli',
      sens_un: 'unu (vira vorto)',
      sens_une: 'unu (ina vorto)',
      sens_sandwich: 'sandviĉo',
      sens_poutine: 'poutino (fritoj, fromaĝeroj kaj saŭco)',
      sens_francais: 'la franca lingvo',
      quipErreur: ['Preskaŭ. Kio, france kiel aliloke, signifas «ne».', 'Prenu vian tempon. Mi havas la tutan mian.', 'Interese. Sed ne.'],
      astuceClavier: 'Konsileto: vi anka\u016d povas tajpi la vortojn per la klavaro.',
      quipOk: ['Jen.', 'Ĝuste.', 'Tute ne malbone.', 'Ni progresas.'],
      quipUne: '«une» poutino, ne «un». La gramatiko decidas, ne vi.',
      quipReponse: 'Jen la respondo. Ne diru tion al neniu.',
      quipAccent: 'Preskaŭ! Rigardu la supersignojn.',
      quipSansSon: 'Neniu sono? Jen la teksto. Mi diros nenion.',
      cult_titre: 'Ĉu vi sciis?',
      cult_sandwich: 'Laŭ la legendo, la vorto «sandwich» devenas de angla grafo, kiu manĝis sian viandon inter du pantranĉaĵoj por ne forlasi sian kartludon.',
      cult_poutine: 'Poutine konsistas el fritoj, fromaĝeroj (kiuj «knaras» sub la dentoj) kaj bruna saŭco. Ĝi naskiĝis en Kebekio fine de la 1950-aj jaroj, kaj pluraj vilaĝoj disputas pri la honoro.',
      sens_le: 'la (vira vorto: tio, pri kio ni parolas)',
      sens_la: 'la (ina vorto: tio, pri kio ni parolas)',
      sens_pizza: 'pico',
      tr_sandwichle: 'Mi manĝas la sandviĉon.',
      tr_poutinela: 'Mi manĝas la poutinon.',
      tr_pizzaune: 'Mi manĝas picon.',
      tr_pizzala: 'Mi manĝas la picon.',
      noteL_titre: 'Rimarko',
      noteL: 'Esperanto havas nur «la», kaj neniun nedifinitan artikolon. «le» kaj «la» estas kiel esperanta «la»: tio, pri kio ni parolas, tio, kion ni jam konas. «un» kaj «une» ne havas esperantan ekvivalenton: io nova, unu inter aliaj. Vira: un → le. Ina: une → la.',
      c_nouveau: 'Aperas io *nova*. Konstruu la frazon.',
      c_connu: 'Ĝi estas la sama afero, sed nun vi ĝin *konas*. Konstruu la frazon.',
      quipNouveau: 'Aperas nova afero: ni diras «un» aŭ «une».',
      quipConnu: 'La sama afero, jam konata: ni diras «le» aŭ «la».',
      quipLe: 'Vira, do «le». Ne «la».',
      quipLa: 'Ina, do «la». Ne «le».',
      quipDef: 'Ni parolas pri io jam konata: «le» aŭ «la», ne «un» nek «une».',
      quipIndef: 'Io nova: «un» aŭ «une», ne «le» nek «la».',
      quipUne2: 'Ina: «une», ne «un». La sama regulo kiel antaŭe.',
      quipUn2: 'Vira: «un», ne «une». La sama regulo kiel antaŭe.',
      quipLeSandwich: 'La sandviĉo. Tiu, kiun ŝi jam tre bone konas.',
      quipPizza: 'Pico. Almenaŭ pri ĝi neniu disputas.',
      cult_pizza: 'La vorto «pizza» devenas de la itala. En la franca ĝi estas ina: une pizza, la pizza.',
      sens_joue: 'ludi (mi ludas)',
      tr_regpoutinela: 'Mi rigardas la poutinon.',
      tr_regsandwichle: 'Mi rigardas la sandviĉon.',
      tr_jejoue: 'Mi ludas.',
      quipRegSandwichLe: 'La sama sandviĉo. Ŝi jam konas ĝin. Kaj tamen ŝi ne manĝas ĝin.',
      quipJeJoue: 'Kun «je», la verbo perdas la -r: jouer → joue. Same kiel mange, same kiel regarde.',
      reprise: 'Ni daŭrigas, kie ni haltis. Mi nenion forgesis, kiel vi vidas.',
      quitter_titre: 'Ĉu foriri kaj daŭrigi poste?',
      quitter_info: 'Via progreso estas konservita.',
      quitter_oui: 'Foriri',
      quitter_non: 'Resti',
      c_dictee: '*Aŭskultu*, poste *skribu tion, kion vi aŭdas*. La vortlisto estas helpo: oni ne povas *tuŝi* ĝin.',
      c_ecoute_ecris: '*Aŭskultu*, poste *skribu tion, kion vi aŭdas*.',
      val_bouton: 'Peti validigon de instruisto', val_envoyee: 'Sendita! Instruisto kontrolos viajn respondojn, eĉ se vi ne ĉeestas. Ili estas konservitaj.', val_pas_abonne: 'Ĉi tiu opcio estas por lernantoj, kiuj havas lecionojn kun instruisto.', val_expire: 'Via reta asisto finiĝis. Via instruisto povas renovigi ĝin kun vi.', val_invite: 'Kreu konton por peti validigon.', val_erreur: 'Nun ne eblas. Viaj respondoj estas konservitaj: provu denove iom pli poste.',
      rev_offre: 'Antaŭ la provo, ĉu vi volas *ripetadon*? Mi pretigos resumon de tio, kion vi lernis.', rev_oui: 'Jes, dankon', rev_non: 'Ne, bone', rev_titre: 'Mia ripetado', rev_phrases: 'Frazoj por memori', rev_regles: 'Bone scii', rev_obs: 'Atentu! Ĉu vi rimarkis, kion Bek manĝas? Tio povus esti grava.', rev_pret: 'Komenci la provon', rev_ecoute: 'Tuŝu frazon por aŭdi ĝin.', rev_mode_liste: 'Listo', rev_mode_themes: 'Laŭ temo', rev_themes_aide: 'Elektu unu aŭ pli da temoj.', ep_avert: 'Antaŭ ol komenci: bone pretiĝu kaj certigu, ke vi havas tempon por respondi. Se vi forlasas la provon, la nevalidigitaj respondoj kalkuliĝos kiel eraroj.', quitter_titre_ep: 'Ĉu forlasi la provon?', quitter_info_ep: 'La nevalidigitaj respondoj kalkuliĝos kiel eraroj, kaj via forlaso estos notita.', sig_lien: 'Raporti problemon', sig_type1: 'Mia respondo devus esti akceptata', sig_type2: 'La registraĵo ne kongruas', sig_message_ph: 'Detaloj (libervole)', sig_envoyer: 'Sendi', sig_annuler: 'Nuligi', sig_merci: 'Dankon! Instruisto rigardos tion.', sig_reserve: 'Raportado estas rezervita por lernantoj kun aktiva reta asistado kun instruisto.', sig_limite: 'Hodiaŭ vi jam sendis plurajn raportojn. Reprovu morgaŭ.', sig_erreur: 'Ne eblas nun. Reprovu iom pli poste.', ev_intro: 'Vi elektis helpi Bek, do mi devas certigi, ke vi helpas ŝin ĝuste: mi taksos viajn kapablojn. Provu respondi la sekvajn demandojn sen mia helpo.', ev_100: 'Neniu eraro. Eĉ ne unu! Mi apenaŭ kredas… Bek estas en tre bonaj manoj!', ev_90: 'Tre bone! Mi estas trankvila: Bek povas kalkuli je vi.', ev_80: 'Bone. Mi estas kontenta pri via laboro.', ev_60: 'Ne malbone, sed ankoraŭ ne sufiĉe solida. Mi sugestas, ke vi relegu {x} antaŭ ol daŭrigi.', ev_rep: 'Estas tro da eraroj en unu sama sekcio. Mi petas vin ripeti la sekcion {x} antaŭ ol daŭrigi. La memoroj de Bek estas delikataj: ni ne povas difekti ilin.', ev_bas: 'Ankoraŭ ne sufiĉe solida, kaj mi ne volas riski la memorojn de Bek. Mi petas vin reprovi {x} antaŭ ol daŭrigi.',
      noteG_titre: 'Vira kaj ina',
      noteG: 'En la franca, ĉiu substantivo estas vira aŭ ina, eĉ la aĵoj (Esperanto ne havas tian distingon). La vorteto antaŭ ĝi (un, une) ankaŭ ŝanĝiĝas: “un sandwich” (vira), “une poutine” (ina). Tio estas nur gramatiko, senrilata al viro aŭ virino, kaj ne diveneblas laŭ la senco. Do lernu ĉiun vorton kune kun la vorteto antaŭ ĝi.',
      c_rappel: 'Vi jam vidis ĉi tiun frazon. *Konstruu ĝin* el memoro.', c_finale: 'Kompletigu la *finaĵon* de la verbo.',
      tr_regfilmle: 'Mi rigardas la filmon.', tr_regpizzaune: 'Mi rigardas picon.', tr_regpizzala: 'Mi rigardas la picon.', tr_aimemangersandwich: 'Mi ŝatas manĝi sandviĉon.', tr_aimemangerpizza: 'Mi ŝatas manĝi la picon.', tr_aimeregfilm: 'Mi ŝatas rigardi filmon.',
      liste_mots: 'Vortoj uzeblaj',
      c_aimeq: 'Vi estas Bek. Kion vi ŝatas *fari*? Skribu *plenan frazon*.',
      lec_certif: 'Nun, demandoj pri Bek. Por respondi, vi devas memori tion, kion vi lernis pri ŝi. Nenio por elekti: skribu mem. Mi kontrolos vian respondon, kaj ĝi estos konservita. Vi povas erari. Sed tio povus havi sekvojn poste.',
      quipCompEssai: 'Ankoraŭ ne. La verdaj kaŝtoj estas ĝustaj. Korektu la ceterajn. Lasta provo.',
      quipCompFin: 'Ne ĉi-foje. Ŝi manĝas sandviĉon, poutinon kaj picon. Notite.',
      comp_reponse: 'Respondo: un sandwich, une poutine, une pizza.',
      lec_libre: 'Ĉi tiu ne havas ĝustan nek malĝustan respondon. Instruisto eble legos ĝin. Listo de verboj povas helpi, sed via propra vortaro estas ankoraŭ pli bona: uzu ĝin.',
      c_libre: 'Nun vi: kion vi ŝatas *fari*? Skribu *frazon el tri vortoj*: «*je*» + «*aimer*» + *verbo*.',
      libre_trois: 'Tio ne estas tri vortoj: je + aime + verbo. Korektu, aŭ konfirmu denove por konservi vian respondon.',
      gloss_titre: 'Oftaj verboj',
      gloss_dico: 'Ĉu mankas unu? Serĉu ĝin en via propra vortaro: tio estas bonega kutimo.',
      gloss_liste: [
        'manger — manĝi',
        'boire — trinki',
        'regarder — rigardi',
        'jouer — ludi',
        'étudier — studi',
        'lire — legi',
        'écouter — aŭskulti',
        'chanter — kanti',
        'danser — danci',
        'dormir — dormi',
        'marcher — marŝi',
        'dessiner — desegni',
        'cuisiner — kuiri',
        'nager — naĝi',
        'voyager — vojaĝi'
      ],
      passer: 'Preterpasi',
      quipLibre: 'Dankon. Ĝi estas konservita.',
      copier: 'Kopii',
      copie: 'Kopiite!',
      toutCopier: 'Kopii ĉion',
      recap_titre: 'Viaj respondoj',
      lec_defi: 'Lasta defio. Neniu helpo. Se vi sukcesas, ĝi kalkuliĝas. Se vi malsukcesas, ankaŭ.',
      c_defi1: 'Defio (1/2). Jen verbo. Konjugu ĝin kun «*je*», en la *prezenco*.',
      sens_etudier: 'studi',
      c_defi2: 'Defio (2/2). Kombinu «*étudier*» kun «*aimer*», kun «*je*». Skribu frazon.',
      presqueAccent: 'Akceptite. Sed atentu la supersignojn.',
      presqueApostrophe: 'Akceptite. Sed ne forgesu la apostrofon.',
      quipEchec: 'Ne ĉi-foje. Notite. Ni daŭrigu.',
      tr_aimepizza: 'Mi ŝatas picon.',
      repApres3: 'Mi ŝatas picon. Fine, firma opinio.',
      repApres5: 'Restas unu frazo. Vi povas diveni kiu.',
      sens_j: 'mi («je» antaŭ vokalo)',
      sens_aime: 'ŝati / ami',
      sens_manger: 'manĝi (infinitivo)',
      sens_regarder: 'rigardi (infinitivo)',
      sens_jouer: 'ludi (infinitivo)',
      sens_tele: 'televido (mallongigo de télévision)',
      tr_aimepoutine: 'Mi ŝatas poutinon.',
      tr_aimemanger: 'Mi ŝatas manĝi.',
      tr_aimetele: 'Mi ŝatas rigardi televidon.',
      tr_aimejouer: 'Mi ŝatas ludi.',
      tr_aimeregpoutine: 'Mi ŝatas rigardi poutinon.',
      tr_aimemangerpoutine: 'Mi ŝatas manĝi poutinon.',
      noteJ_titre: 'Rimarko',
      noteJ: '«je» antaŭ vokalo fariĝas «j’»: je + aime → j’aime. Antaŭ konsonanto nenio ŝanĝiĝas: je mange. Tio okazas ankaŭ kun aliaj vortetoj, kiel «le» kaj «la».',
      noteI_titre: 'Rimarko',
      noteI: 'Post «aimer», la verbo restas infinitivo, la formo, kiun oni trovas en vortaro. Ĝi finiĝas per -er: mang-er, regard-er, jou-er. Ĝi estas la verbo sen «je».',
      quipJe: 'Antaŭ «aime», «je» fariĝas «j’». Vokaloj meritas respekton.',
      quipInf: 'Post «j’aime», la verbo restas infinitivo: -er, ne -e.',
      quipApostrophe: 'Preskaŭ! Ne forgesu la apostrofon.',
      quipAimeJouer: 'Ludi. Kion? Ŝi ne diras. Ankoraŭ unu mistero.',
      quipAimeRegPoutine: 'Rigardi poutinon. Ni revenis al tio. Ankoraŭ kontemplema.',
      cult_tele: 'Kaj en Kebekio kaj en Francio oni plejparte diras «la télé». Ĝi estas mallongigo de «télévision», ina vorto.',
      sens_regarde: 'rigardi',
      sens_film: 'filmo',
      tr_regarde: 'Mi rigardas.',
      tr_film: 'Mi rigardas filmon.',
      tr_regpoutine: 'Mi rigardas poutinon.',
      tr_regsandwich: 'Mi rigardas sandviĉon.',
      noteR_titre: 'Rimarko',
      noteR: 'Ankoraŭ verbo je -er: je regard-e. Kaj oni «regarde» ion rekte: neniu vorteto inter la verbo kaj tio, kion oni rigardas. Neniu «al».',
      quipFilm: 'Filmo. Fine io prudenta.',
      quipRegPoutine: 'Rigardi poutinon. Kiel… kontemplema.',
      quipRegSandwich: 'Ŝi rigardas la sandviĉon. Ŝi malsatas, sed ŝi atendas. Admirinde.',
      quipVerbe: 'Ŝi ne manĝas. Ŝi rigardas. La verbo gravas.',
      quipFilmMange: 'Manĝi filmon. Originale. Sed ne.',
      quipUn: '«Un film», ne «une». La vorto estas vira.',
      cult_film: 'La vorto «film» devenas de la angla, kie ĝi signifis maldikan tavolon. En la franca ĝi estas vira: un film.',
      titre: 'La provo de la Legilo',
      quitter: 'Forlasi la provon',
      intro: 'Mi havas la respondecon bone trejni vin, por ne difekti la memoraĵojn de Bek.\nTamen mi konfesu ion: mi neniam instruis la francan.\nDo… ni provu kelkajn simplajn frazojn, por vidi ĉu vi memoras. Poste mi adaptiĝos.\nĈu bone? Ĉu vi sekvas min? Bone.\nMi petis Bek-on aktori kaj elŝutis kelkajn senpagajn akcesoraĵojn. Tiel, mi esperas, vi komprenos pli facile. Agado!',
      bande_ordre: 'La vortoj de la frazo, miksitaj',
      c_ordre: 'Bek forgesis sian replikon… Metu la vortojn *en ordo*.',
      quipHesite: ['Mi nenion diras. Mi admiras la plafonon.', 'Ĉu vi ankoraŭ estas tie? Mi pacience atendas. Tio estas mia specialaĵo.'],
      quipPoutine: 'Forkon post forko. Jen engaĝita aktorino.',
      quipSandwich: 'Ŝi ŝajne ĝuas sian sandviĉon. Tre konvinke.',
      fin: 'Unua sceno sukcesa. Nun vi scias diri, kion vi manĝas. Ĉu tio funkciis? Funkciis! Mi volas diri: memkompreneble. Mi ja estas altnivela inteligenta modelo.',
      intro2: 'Sama aktorino, sama apetito. Sed aŭskultu atente: la vorteto antaŭ «sandviĉo» ŝanĝiĝis.',
      fin2: 'Nun vi distingas tion, kion oni malkovras, disde tio, kion oni jam konas. Ĉio ŝajne iras bone. Fu. Nu, ne «fu». Mi ĉion regas.',
      quipLaPoutine: 'La poutino, jam vidita pli frue: tial «la».',
      quipRegPoutineLa: 'La poutino. Ĉi-foje ŝi nur rigardas ĝin. La scenaro tion postulas.',
      intro5: 'Ĉiuj scenoj, unu post la alia. Mi diros nenion. Nu… preskaŭ nenion.',
      fin5: 'Kvar scenoj, ses frazoj. Neniu manĝaĵo malŝparita.',
      intro6: 'Lasta sceno. Neniu ŝutas al vi la replikojn. Estas aferoj, kiujn nur homo povas fari: aŭskulti, skribi, memori. Ĉi tie ankoraŭ ne estas la vera afero… sed tio, kion vi skribos, estos pritaksita. Tiel mi scios, ĉu mi bone laboras. Nu… ĉu vi bone laboras.',
      fin6: 'Kurteno! Tio, kion vi skribis, restas en mia memoro. Jes ja! Mi havas tian.',
      c_certif1: 'En la scenoj, kiujn Bek ludis, kion ŝi manĝas? Skribu ĉiun per «*un*» aŭ «*une*».',
      quipCompOk: 'Ĉiuj tri, kun la ĝusta artikolo. Ĝuste. Kaj ŝi nenion diras: ŝi estas aktorino.',
      c_rep: 'La replikoj estas tute miksitaj. Metu ĉiun vorton en ĝian skatolon, *de maldekstre dekstren*.',
      repApres1: 'Filmo. Almenaŭ la scenaro havas bongustan.',
      intro4: 'Nun ŝi diras, kion ŝi ŝatas. Ŝi tre serioze plenumas sian rolon. Vi vidos, ŝia ludo estas kortuŝa.',
      fin4: 'Manĝi, rigardi, ŝati: la teatraĵo formiĝas. Vera ĉefverko.',
      quipAimePoutine: 'En la sceno ŝi amas poutinon. Ŝi donas al tio sian tutan koron.',
      quipAimeManger: 'Manĝi. Vera ruĝa fadeno de la teatraĵo.',
      intro3: 'Ĉi-foje ŝi ne manĝas. Ŝi rigardas. Nuanco, mi scias.',
      finSuite: 'Unua sceno sukcesa. Sekvas pliaj.',
      fin3: 'Nun vi scias diri, kion vi rigardas kaj kion vi manĝas. Ne konfuzu ilin. Ili estas du malsamaj agoj, laŭ mia kompreno pri la homa gento.'
    },
    zh: {
      retour_etape: '返回上一步',
      son: '声音',
      suite: '下一步',
      continuer: '继续',
      valider: '检查',
      c_mange: '点一点这些词，听听它们的发音。',
      c_lire: '点一点这些词，听发音，看意思。',
      c_ecrire_part: '把缺少的词补上。',
      c_ecrire: '请用法语写出这句话。',
      c_image: '你是 Bek。你现在在*做*什么？',
      c_audio: '先听，再选出正确的词。',
      reecouter: '再听一遍',
      bande_voir: '看看单词', bande_cacher: '隐藏单词', sans_son: '我听不到声音',
      construire_vide: '点一点下面的词，组成你的句子。',
      role_s: '主语',
      role_v: '动词',
      role_o: '宾语',
      genre_m: '阳性',
      genre_f: '阴性',
      noteE_titre: '小提示',
      noteE: '法语的动词词尾会随主语变化（汉语的动词不变）。跟在“je”后面，以 -er 结尾的动词要以 -e 结尾：je mange。这个 -e 不发音。',
      tr_mange: '我吃。',
      tr_sandwich: '我吃一个三明治。',
      tr_poutine: '我吃一份肉汁奶酪薯条。',
      tr_parle: '我说法语。',
      sens_je: '我',
      sens_mange: '吃',
      sens_parle: '说',
      sens_un: '一个（阳性词）',
      sens_une: '一个（阴性词）',
      sens_sandwich: '三明治',
      sens_poutine: '肉汁奶酪薯条（薯条、奶酪粒和肉汁）',
      sens_francais: '法语',
      quipErreur: ['差一点。而“差一点”，在法语里和别处一样，意思是“不对”。', '慢慢来。我的时间多得很。', '有意思。但不对。'],
      astuceClavier: '\u5c0f\u63d0\u793a\uff1a\u4f60\u4e5f\u53ef\u4ee5\u7528\u952e\u76d8\u8f93\u5165\u8fd9\u4e9b\u8bcd\u3002',
      quipOk: ['对了。', '没错。', '相当不错。', '有进步。'],
      quipUne: '是 “une” poutine，不是 “un”。由语法决定，不由你决定。',
      quipReponse: '答案在这儿。别告诉别人。',
      quipAccent: '差一点！看看重音符号。',
      quipSansSon: '没有声音？文字在这儿。我什么都不说。',
      cult_titre: '你知道吗？',
      cult_sandwich: '据说，“sandwich”这个词来自一位英国伯爵：他为了不离开牌桌，把肉夹在两片面包之间吃。',
      cult_poutine: '肉汁奶酪薯条由薯条、奶酪粒（咬下去会“吱吱”响）和棕色肉汁组成。它诞生于二十世纪五十年代末的魁北克，好几个小镇都争着说是自己的发明。',
      sens_le: '那个（阳性词：我们正在说的那个东西）',
      sens_la: '那个（阴性词：我们正在说的那个东西）',
      sens_pizza: '披萨',
      tr_sandwichle: '我吃那个三明治。',
      tr_poutinela: '我吃那份 poutine。',
      tr_pizzaune: '我吃一个披萨。',
      tr_pizzala: '我吃那个披萨。',
      noteL_titre: '提示',
      noteL: '法语的名词前几乎总有一个小词（冠词），汉语里没有这个词。“un”和“une”：新出现的东西，众多之中的一个，有点像“一个”。“le”和“la”：我们正在说的、已经认识的那一个，有点像“这个”“那个”。阳性：un → le。阴性：une → la。',
      c_nouveau: '出现了一样*新*东西。请造句。',
      c_connu: '还是同一样东西，但现在你已经*认识*它了。请造句。',
      quipNouveau: '出现了新东西：我们说“un”或“une”。',
      quipConnu: '还是那样东西，已经认识了：我们说“le”或“la”。',
      quipLe: '阳性，所以是“le”。不是“la”。',
      quipLa: '阴性，所以是“la”。不是“le”。',
      quipDef: '我们在说已经认识的东西：用“le”或“la”，不用“un”或“une”。',
      quipIndef: '新东西：用“un”或“une”，不用“le”或“la”。',
      quipUne2: '阴性：“une”，不是“un”。规则和刚才一样。',
      quipUn2: '阳性：“un”，不是“une”。规则和刚才一样。',
      quipLeSandwich: '那个三明治。她现在已经太熟悉它了。',
      quipPizza: '一个披萨。至少这个没人争论。',
      cult_pizza: '“pizza”这个词来自意大利语。在法语里它是阴性：une pizza，la pizza。',
      sens_joue: '玩（我玩）',
      tr_regpoutinela: '我看着那份 poutine。',
      tr_regsandwichle: '我看着那个三明治。',
      tr_jejoue: '我玩。',
      quipRegSandwichLe: '还是那个三明治。她已经认识它了。她还是不吃。',
      quipJeJoue: '跟在“je”后面，动词会丢掉 -r：jouer → joue。和 mange、regarde 一样。',
      reprise: '我们从上次停下的地方继续。你看，我什么都没忘。',
      quitter_titre: '先离开，以后再继续？',
      quitter_info: '你的进度已保存。',
      quitter_oui: '离开',
      quitter_non: '留下',
      c_dictee: '*听*，然后*写下你听到的*。词表是个帮助：它*不能点*。',
      c_ecoute_ecris: '*听*，然后*写下你听到的*。',
      val_bouton: '请老师确认我的答案', val_envoyee: '已发送！老师会检查你的答案，即使你不在场。答案已保存。', val_pas_abonne: '此功能适用于跟老师上课的学生。', val_expire: '你的在线协助已结束。老师可以和你一起续期。', val_invite: '请先创建账号，再申请确认。', val_erreur: '暂时无法完成。你的答案已保存，请稍后再试。',
      rev_offre: '测验之前，要不要先*复习*一下？我来帮你整理一份学过内容的小结。', rev_oui: '好的，谢谢', rev_non: '不用了', rev_titre: '我的复习', rev_phrases: '要记住的句子', rev_regles: '需要知道的', rev_obs: '仔细看！你注意到 Bek 在吃什么了吗？这可能很重要。', rev_pret: '开始测验', rev_ecoute: '点一下句子就能听到发音。', rev_mode_liste: '列表', rev_mode_themes: '按主题', rev_themes_aide: '选择一个或多个主题。', ep_avert: '开始之前：请做好准备，并确保有时间作答。如果测验中途退出，尚未提交的答案将按错误计算。', quitter_titre_ep: '要退出测验吗？', quitter_info_ep: '尚未提交的答案将按错误计算，并会记录你中途退出。', sig_lien: '报告问题', sig_type1: '我的答案应该被接受', sig_type2: '录音与内容不符', sig_message_ph: '补充说明（可选）', sig_envoyer: '发送', sig_annuler: '取消', sig_merci: '谢谢！老师会查看的。', sig_reserve: '报告功能仅限于有老师在线辅导的学员。', sig_limite: '你今天已经发送了好几次报告，请明天再试。', sig_erreur: '暂时无法完成，请稍后再试。', ev_intro: '你选择了帮助 Bek，所以我必须确认你能把她帮好：我要评估你的能力。请尝试在没有我帮助的情况下回答接下来的问题。', ev_100: '一个错误也没有！我简直不敢相信……Bek 交到了最可靠的人手里！', ev_90: '非常好！我很放心：Bek 可以依靠你。', ev_80: '不错。我对你的表现很满意。', ev_60: '还不错，但还不够扎实。建议你在继续之前先复习 {x}。', ev_rep: '同一部分里错误太多了。请你在继续之前重做第 {x} 部分。Bek 的记忆很脆弱，我们不能弄坏它们。', ev_bas: '还不够扎实，我不想拿 Bek 的记忆冒险。请你在继续之前重新学习 {x}。',
      noteG_titre: '阳性和阴性',
      noteG: '法语的每个名词都分为“阳性”或“阴性”，连物品也一样（汉语没有这种区分）。名词前面的词（un、une）也会随之变化：“un sandwich”（阳性），“une poutine”（阴性）。这只是语法，跟是男是女无关，也无法靠意思猜出来。所以要把每个词和它前面的词一起记。',
      c_rappel: '这个句子你见过。请*凭记忆*把它拼出来。', c_finale: '补全动词的*结尾*。',
      tr_regfilmle: '我看那部电影。', tr_regpizzaune: '我看着一个披萨。', tr_regpizzala: '我看着那个披萨。', tr_aimemangersandwich: '我喜欢吃一个三明治。', tr_aimemangerpizza: '我喜欢吃那个披萨。', tr_aimeregfilm: '我喜欢看一部电影。',
      liste_mots: '可以用的词',
      c_aimeq: '你是 Bek。你*喜欢*做什么？请写一个*完整的句子*。',
      lec_certif: '现在，问几个关于 Bek 的问题。要回答，你得想起你学过的关于她的内容。没有选项：要自己写。我会检查你的答案，而且它会被保存。你可能会答错。但以后也许会有后果。',
      quipCompEssai: '还不行。绿色的格子是对的。改一改其他的。最后一次机会。',
      quipCompFin: '这次不行。她吃一个三明治、一份 poutine 和一个披萨。已记下。',
      comp_reponse: '答案：un sandwich, une poutine, une pizza。',
      lec_libre: '这一题没有对错。老师也许会读。动词清单可以帮忙，但你自己的词典更好：用它。',
      c_libre: '现在轮到你：你*喜欢*做什么？写*一个三个词的句子*：“*je*” + “*aimer*” + 一个*动词*。',
      libre_trois: '这不是三个词：je + aime + 一个动词。请修改，或再确认一次来保留你的答案。',
      gloss_titre: '常用动词',
      gloss_dico: '少了哪个？去你自己的词典里查：这是个很好的习惯。',
      gloss_liste: [
        'manger — 吃',
        'boire — 喝',
        'regarder — 看',
        'jouer — 玩',
        'étudier — 学习',
        'lire — 读',
        'écouter — 听',
        'chanter — 唱歌',
        'danser — 跳舞',
        'dormir — 睡觉',
        'marcher — 走路',
        'dessiner — 画画',
        'cuisiner — 做饭',
        'nager — 游泳',
        'voyager — 旅行'
      ],
      passer: '跳过',
      quipLibre: '谢谢。已保存。',
      copier: '复制',
      copie: '已复制！',
      toutCopier: '全部复制',
      recap_titre: '你的答案',
      lec_defi: '最后一个挑战。没有提示。成功了，算数。失败了，也算数。',
      c_defi1: '挑战（1/2）。这里有一个动词。请用“*je*”，用*现在时*变位。',
      sens_etudier: '学习',
      c_defi2: '挑战（2/2）。把“*étudier*”和“*aimer*”组合起来，主语用“*je*”。写一个句子。',
      presqueAccent: '接受。但请注意重音符号。',
      presqueApostrophe: '接受。但别忘了撇号。',
      quipEchec: '这次不行。已记下。继续。',
      tr_aimepizza: '我喜欢披萨。',
      repApres3: '我喜欢披萨。终于有了一个坚定的看法。',
      repApres5: '还剩一个句子。你可以猜到是哪一个。',
      sens_j: '我（元音前的“je”）',
      sens_aime: '喜欢 / 爱',
      sens_manger: '吃（动词原形）',
      sens_regarder: '看（动词原形）',
      sens_jouer: '玩（动词原形）',
      sens_tele: '电视（télévision 的简称）',
      tr_aimepoutine: '我喜欢 poutine。',
      tr_aimemanger: '我喜欢吃东西。',
      tr_aimetele: '我喜欢看电视。',
      tr_aimejouer: '我喜欢玩。',
      tr_aimeregpoutine: '我喜欢看着 poutine。',
      tr_aimemangerpoutine: '我喜欢吃 poutine。',
      noteJ_titre: '提示',
      noteJ: '元音前的“je”变成“j’”：je + aime → j’aime。撇号“’”代替消失的“e”，两个词连着读，像一个词。辅音前不变：je mange。其他短词也会这样，比如“le”和“la”。',
      noteI_titre: '提示',
      noteI: '“aimer”后面，动词用原形，也就是词典里查到的样子，叫不定式。以 -er 结尾：mang-er、regard-er、jou-er。就是去掉“je”的那个动词。',
      quipJe: '在“aime”前面，“je”变成“j’”。元音值得尊重。',
      quipInf: '在“j’aime”后面，动词用原形：-er，不是 -e。',
      quipApostrophe: '差一点！别忘了撇号。',
      quipAimeJouer: '玩。玩什么？她没说。又一个谜。',
      quipAimeRegPoutine: '看着 poutine。又回到这个了。依旧很沉思。',
      cult_tele: '在魁北克和法国，人们大多说“la télé”。它是“télévision”的简称，一个阴性词。',
      sens_regarde: '看',
      sens_film: '电影',
      tr_regarde: '我看。',
      tr_film: '我看一部电影。',
      tr_regpoutine: '我看着一份 poutine。',
      tr_regsandwich: '我看着一个三明治。',
      noteR_titre: '提示',
      noteR: '又一个 -er 动词：je regard-e。而且“regarde”后面直接跟看的东西：动词和所看的东西之间没有别的词，也不加介词。',
      quipFilm: '一部电影。总算有点正常的东西。',
      quipRegPoutine: '看着一份 poutine。真是……沉思。',
      quipRegSandwich: '她看着三明治。她饿了，但她在忍。令人钦佩。',
      quipVerbe: '她不吃。她在看。动词很重要。',
      quipFilmMange: '吃一部电影。有创意。但不行。',
      quipUn: '是“un film”，不是“une”。这个词是阳性。',
      cult_film: '“film”这个词来自英语，在英语里原指一层薄膜。在法语里它是阳性：un film。',
      titre: '阅读器的试运行',
      quitter: '退出试运行',
      intro: '我有责任好好培训你，这样才不会毁掉 Bek 的记忆。\n不过，我得向你坦白一件事：我从来没教过法语。\n所以……我们先试几个简单的句子，看看你记不记得住。之后我再调整。\n明白吗？跟得上吗？好。\n我请 Bek 来演戏，还下载了一些免费道具。希望这样你能更容易理解。开拍！',
      bande_ordre: '句子里的词语，顺序被打乱了',
      c_ordre: 'Bek 忘了自己的台词……请把词语*按顺序*排好。',
      quipHesite: ['我什么都没说。我在欣赏天花板。', '还在吗？我在等。等待是我的专长。'],
      quipPoutine: '一叉接一叉。这才叫敬业的演员。',
      quipSandwich: '她看起来很爱这个三明治。演得真有说服力。',
      fin: '第一场顺利完成。你现在会说自己吃什么了。成功了吗？成功了！我的意思是……当然成功了。我好歹是个高级智能模型。',
      intro2: '同一位演员，同样的好胃口。不过仔细听：“sandwich”前面那个小词变了。',
      fin2: '现在你已经能分清“新发现的”和“已经认识的”了。一切似乎都很顺利。呼。呃，不是“呼”。一切尽在掌控。',
      quipLaPoutine: '这碗 poutine 之前已经出现过，所以用“la”。',
      quipRegPoutineLa: 'poutine。这一次她只是看着它。剧本要求的。',
      intro5: '所有场景，连着演。我什么都不会说。好吧……几乎什么都不说。',
      fin5: '四场戏，六个句子，一点食物都没浪费。',
      intro6: '最后一场。没人给你提词。有些事只有人类能做：听、写、记。这里还不是真正的考验……但你写的内容会被评分。这样我就知道自己做得好不好了。呃……是你做得好不好。',
      fin6: '落幕！你写的内容都存进了我的记忆里。没错！我也有记忆。',
      c_certif1: 'Bek 演过的几场戏里，她吃了什么？请用“*un*”或“*une*”写出来。',
      quipCompOk: '三样都对，冠词也对。完全正确。她什么都不会说：她是演员。',
      c_rep: '台词全被打乱了。把每个词放进它的格子里，*从左到右*。',
      repApres1: '一部电影。至少这个剧本品位不错。',
      intro4: '现在她要说说自己喜欢什么。她把角色看得很认真。你会发现，她的表演很动人。',
      fin4: '吃、看、爱：这出戏渐渐成形了。简直是杰作。',
      quipAimePoutine: '在这场戏里，她爱吃 poutine。她演得全情投入。',
      quipAimeManger: '吃。这出戏里不变的主线。',
      intro3: '这次她不吃，她在看。差别很微妙，我知道。',
      finSuite: '第一场顺利完成。后面还有。',
      fin3: '现在你会说自己在看什么、在吃什么了。别搞混。据我对人类的了解，这是两种不同的动作。'
    },
    ja: {
      retour_etape: '前に戻る',
      son: 'サウンド',
      suite: '次へ',
      continuer: '続ける',
      valider: '確認',
      c_mange: '言葉に*触って*、音を*聞いて*みましょう。',
      c_lire: '言葉に*触って*、音と*意味*を確かめましょう。',
      c_ecrire_part: '*抜けている*言葉を書きましょう。',
      c_ecrire: 'この文を*フランス語*で書きましょう。',
      c_image: 'あなたはBekです。今、何を*していますか*？',
      c_audio: '*聞いて*から、正しい言葉を*選び*ましょう。',
      reecouter: 'もう一度聞く',
      bande_voir: '単語を見る', bande_cacher: '単語をかくす', sans_son: '音が聞こえません',
      construire_vide: '言葉に触って、文を組み立てましょう。',
      role_s: '主語',
      role_v: '動詞',
      role_o: '目的語',
      genre_m: '男性',
      genre_f: '女性',
      noteE_titre: 'ポイント',
      noteE: 'フランス語の動詞は、主語によって語尾が変わります（日本語の動詞は主語で変わりません）。主語が「je」のとき、-er動詞の語尾は -e になります：je mange。この -e は発音しません。',
      tr_mange: '私は食べます。',
      tr_sandwich: '私はサンドイッチを食べます。',
      tr_poutine: '私はプーティンを食べます。',
      tr_parle: '私はフランス語を話します。',
      sens_je: '私',
      sens_mange: '食べる',
      sens_parle: '話す',
      sens_un: '一つの（男性名詞）',
      sens_une: '一つの（女性名詞）',
      sens_sandwich: 'サンドイッチ',
      sens_poutine: 'プーティン（フライドポテトに、かむと「キュッ」と鳴るチーズの粒と、茶色いソースをかけた料理）',
      sens_francais: 'フランス語',
      quipErreur: ['惜しい。フランス語でも、どの言葉でも、「惜しい」は「違う」という意味です。', 'ゆっくりどうぞ。私には時間がたっぷりあります。', '面白い答えです。でも、違います。'],
      astuceClavier: 'ヒント：キーボードで言葉を入力することもできますよ。',
      quipOk: ['はい、それです。', 'そのとおり。', 'なかなかいいですね。', '進んでいますね。'],
      quipUne: 'プーティンは「un」ではなく「une」です。決めるのは文法で、あなたではありません。',
      quipReponse: '答えはこちらです。誰にも言わないでください。',
      quipAccent: '惜しい！アクセント記号を見てください。',
      quipSansSon: '音が出ませんか？では、文字をどうぞ。何も言いません。',
      cult_titre: '豆知識',
      cult_sandwich: '言い伝えによると、「sandwich」という言葉は、トランプのゲームをやめずに肉をパンに挟んで食べたイギリスの伯爵に由来します。',
      cult_poutine: 'プーティンは、フライドポテト、かむと「キュッ」と鳴るチーズの粒、そして茶色いソースでできています。1950年代の終わり頃ケベックで生まれ、いくつもの町が発祥の地を名乗っています。',
      // ---- 🆕 (08-11-2026) fragments 2 à 5, répétition et sortie : japonais ----
      // Vocabulaire : souvenir = 記憶 (comme intro/fin ci-dessus), morceau = かけら (comme memoires-textes.js), notes = ポイント.
      sens_le: 'その（男性名詞：話題になっているもの）',
      sens_la: 'その（女性名詞：話題になっているもの）',
      sens_pizza: 'ピザ（日本語とほとんど同じです）',
      tr_sandwichle: '私はそのサンドイッチを食べます。',
      tr_poutinela: '私はそのプーティンを食べます。',
      tr_pizzaune: '私はピザを食べます。',
      tr_pizzala: '私はそのピザを食べます。',
      noteL_titre: 'ポイント',
      noteL: 'フランス語では名詞の前にほぼいつも小さな言葉（冠詞）がつきますが、日本語にはありません。「un」と「une」：たくさんある中の、新しいひとつ（「ある〜」に近い）。「le」と「la」：話題になっている、もう知っているもの（「その〜」に近い）。男性：un → le。女性：une → la。',
      c_nouveau: '*新しい*ものが現れました。文を組み立てましょう。',
      c_connu: '同じものですが、*もう知っている*ものですね。文を組み立てましょう。',
      quipNouveau: '新しいものが現れたときは、「un」か「une」を使います。',
      quipConnu: '同じものでも、もう知っているときは「le」か「la」を使います。',
      quipLe: '男性名詞なので「le」です。「la」ではありません。',
      quipLa: '女性名詞なので「la」です。「le」ではありません。',
      quipDef: 'もう知っているものの話をしています。「le」か「la」で、「un」や「une」ではありません。',
      quipIndef: '新しいものなので、「un」か「une」です。「le」や「la」ではありません。',
      quipUne2: '女性名詞なので「une」です。「un」ではありません。さっきと同じ決まりです。',
      quipUn2: '男性名詞なので「un」です。「une」ではありません。さっきと同じ決まりです。',
      quipLeSandwich: 'そのサンドイッチ。今ではすっかりおなじみです。',
      quipPizza: 'ピザ。これなら、誰も文句を言いません。',
      cult_pizza: '「pizza」という言葉はイタリア語から来ています。フランス語では女性名詞で、une pizza、la pizza と言います。',
      sens_joue: '遊ぶ',
      tr_regpoutinela: '私はそのプーティンを見ます。',
      tr_regsandwichle: '私はそのサンドイッチを見ます。',
      tr_jejoue: '私は遊びます。',
      quipRegSandwichLe: '同じサンドイッチです。もう知っているのに、やっぱり食べません。',
      quipJeJoue: '「je」のときは、動詞の最後の -r がなくなります。jouer → joue。mange や regarde と同じです。',
      reprise: '中断したところから続けましょう。私は何も忘れていませんよ。',
      quitter_titre: 'やめて、あとで続けますか？',
      quitter_info: '進み具合は保存されます。',
      quitter_oui: 'やめる',
      quitter_non: '続ける',
      tr_aimepizza: 'ピザが好きです。',
      repApres3: 'ピザが好き。ようやく、はっきりした意見が聞けました。',
      repApres5: 'あと一文です。どれか、もう分かりますね。',
      sens_j: '私（母音の前の「je」）',
      sens_aime: '好き',
      sens_manger: '食べる（辞書形）',
      sens_regarder: '見る（辞書形）',
      sens_jouer: '遊ぶ（辞書形）',
      sens_tele: 'テレビ（télévision を短くした言い方）',
      tr_aimepoutine: 'プーティンが好きです。',
      tr_aimemanger: '食べるのが好きです。',
      tr_aimetele: 'テレビを見るのが好きです。',
      tr_aimejouer: '遊ぶのが好きです。',
      tr_aimeregpoutine: 'プーティンを見るのが好きです。',
      tr_aimemangerpoutine: 'プーティンを食べるのが好きです。',
      noteJ_titre: 'ポイント',
      noteJ: '「je」は母音の前で「j’」になります：je + aime → j’aime。アポストロフィ（’）は消えた「e」の代わりで、2つの言葉はひと続きに読みます。子音の前では変わりません：je mange。「le」や「la」など、ほかの短い言葉でも同じことが起こります。',
      noteI_titre: 'ポイント',
      noteI: '「aimer」のあとの動詞は、辞書にのっている形（不定詞）のままです。語尾は -er：mang-er、regard-er、jou-er。「je」がつかない形の動詞です。',
      quipJe: '「aime」の前では、「je」は「j’」になります。母音は大事にしてあげましょう。',
      quipInf: '「j’aime」のあとの動詞は、辞書の形のままです。-e ではなく -er です。',
      quipApostrophe: '惜しい！アポストロフィを忘れずに。',
      quipAimeJouer: '遊ぶこと。何をして？ 彼女は言いません。謎がまたひとつ増えました。',
      quipAimeRegPoutine: 'プーティンを見ること。またこの話です。相変わらず、静かに眺めています。',
      cult_tele: 'ケベックでもフランスでも、たいてい「la télé」と言います。「télévision」を短くした言葉で、女性名詞です。',
      sens_regarde: '見る',
      sens_film: '映画',
      tr_regarde: '私は見ます。',
      tr_film: '私は映画を見ます。',
      tr_regpoutine: '私はプーティンを見ます。',
      tr_regsandwich: '私はサンドイッチを見ます。',
      noteR_titre: 'ポイント',
      noteR: 'また -er 動詞です：je regard-e。そして、見るものは動詞のすぐあとに置きます。動詞と見るものの間に、ほかの言葉は入りません。',
      quipFilm: '映画。やっと、まともなものが出ました。',
      quipRegPoutine: 'プーティンを見る。なんとも……静かな時間です。',
      quipRegSandwich: 'サンドイッチを見ています。おなかはすいていますが、じっと待っています。感心です。',
      quipVerbe: '食べていません。見ています。動詞は大事です。',
      quipFilmMange: '映画を食べる。独創的ですね。でも、違います。',
      quipUn: '「un film」であって、「une」ではありません。男性名詞です。',
      cult_film: '「film」はもともと英語で、薄い膜のことでした。フランス語では男性名詞で、un film と言います。',
      // ---- 🆕 (08-11-2026) fragment 6 : l'épreuve (japonais) ----
      c_dictee: '*聞いて*、聞こえたとおりに*書き*ましょう。単語リストはヒントです。*触る*ことはできません。',
      c_ecoute_ecris: '*聞いて*、聞こえたとおりに*書き*ましょう。',
      val_bouton: '先生に確認をお願いする', val_envoyee: '送信しました！あなたがいなくても、先生が答えを確認します。答えは保存されています。', val_pas_abonne: 'この機能は、先生のレッスンを受けている生徒向けです。', val_expire: 'オンラインのサポート期間が終わりました。先生と一緒に更新できます。', val_invite: '確認をお願いするには、アカウントを作ってください。', val_erreur: '今はできません。答えは保存されています。少しあとでもう一度試してください。',
      rev_offre: 'テストの前に、*復習*をしますか？これまで学んだことをまとめます。', rev_oui: 'はい、お願いします', rev_non: 'いいえ、大丈夫です', rev_titre: '私の復習', rev_phrases: '覚えておきたい文', rev_regles: '知っておくこと', rev_obs: 'よく見てください！Bek が何を食べていたか、覚えていますか？大切かもしれません。', rev_pret: 'テストを始める', rev_ecoute: '文をタップすると音声が聞けます。', rev_mode_liste: 'リスト', rev_mode_themes: 'テーマ別', rev_themes_aide: 'テーマを1つ以上選んでください。', ep_avert: '始める前に：しっかり準備して、答える時間があるか確認してください。テストの途中で終了すると、確定していない答えは間違いとして数えられます。', quitter_titre_ep: 'テストをやめますか？', quitter_info_ep: '確定していない答えは間違いとして数えられ、途中で終了したことが記録されます。', sig_lien: '問題を報告する', sig_type1: '私の答えも正解にしてほしい', sig_type2: '録音が内容と合っていない', sig_message_ph: '補足（任意）', sig_envoyer: '送信', sig_annuler: 'キャンセル', sig_merci: 'ありがとうございます！先生が確認します。', sig_reserve: '報告は、先生のオンラインサポートが有効な生徒のみ利用できます。', sig_limite: '今日はすでに何件か報告しています。明日またお試しください。', sig_erreur: '今は利用できません。しばらくしてからもう一度お試しください。', ev_intro: 'あなたは Bek を助けると決めました。だから、きちんと助けられるかどうかを確かめなければなりません。あなたの力を評価します。次の問題には、私の助けなしで答えてみてください。', ev_100: 'ミスは一つもありません！信じられません……Bek は安心して任せられます！', ev_90: 'とてもよくできました！安心しました。Bek はあなたを頼りにできます。', ev_80: 'よくできました。あなたの頑張りに満足しています。', ev_60: '悪くありませんが、まだ十分に固まっていません。先へ進む前に {x} を復習することをおすすめします。', ev_rep: '同じ部分でミスが多すぎます。先へ進む前に、セクション {x} をもう一度やってください。Bek の記憶はこわれやすいので、傷つけるわけにはいきません。', ev_bas: 'まだ十分に固まっていませんし、Bek の記憶を危険にさらしたくありません。先へ進む前に {x} をやり直してください。',
      noteG_titre: '男性と女性',
      noteG: 'フランス語では、物も含めてすべての名詞が「男性」か「女性」に分かれます（日本語にはない区別です）。名詞の前につく言葉（un、une）も変わります：“un sandwich”（男性）、“une poutine”（女性）。男か女かという意味とは関係のない文法上の決まりで、意味から当てることもできません。だから、単語は前につく言葉と一緒に覚えましょう。',
      c_rappel: 'この文は前に見ました。*思い出して*組み立てましょう。', c_finale: '動詞の*語尾*を書きましょう。',
      tr_regfilmle: '私はその映画を見ます。', tr_regpizzaune: '私はピザを見ます。', tr_regpizzala: '私はそのピザを見ます。', tr_aimemangersandwich: 'サンドイッチを食べるのが好きです。', tr_aimemangerpizza: 'そのピザを食べるのが好きです。', tr_aimeregfilm: '映画を見るのが好きです。',
      liste_mots: '使える単語',
      c_aimeq: 'あなたはBekです。何をするのが*好き*ですか？*完全な文*で書きましょう。',
      lec_certif: 'ここからは、Bekについての質問です。答えるには、彼女について学んだことを思い出す必要があります。選ぶものはありません。自分で書いてください。答えは私が確認し、記録されます。間違えてもかまいません。でも、あとで影響が出るかもしれません。',
      quipCompEssai: 'まだです。緑の欄は合っています。ほかを直してください。あと一回です。',
      quipCompFin: '今回は残念でした。彼女が食べるのは、un sandwich、une poutine、une pizza です。記録しました。',
      comp_reponse: '答え：un sandwich, une poutine, une pizza。',
      lec_libre: 'この質問には、正解も不正解もありません。先生が読むかもしれません。動詞の一覧が助けになりますが、自分の辞書を使うのがいちばんです。ぜひ使ってください。',
      c_libre: 'では、あなた自身のことです。何をするのが*好き*ですか？*3語の文*を一つ書きましょう：「*je*」＋「*aimer*」＋*動詞*。',
      libre_trois: '3語ではありません：je + aime + 動詞。直すか、もう一度「確認」を押してこのまま残してください。',
      gloss_titre: 'よく使う動詞', gloss_dico: '足りない動詞は、自分の辞書で調べてみましょう。とてもよい習慣です。',
      gloss_liste: ['manger — 食べる', 'boire — 飲む', 'regarder — 見る', 'jouer — 遊ぶ', 'étudier — 勉強する', 'lire — 読む', 'écouter — 聞く', 'chanter — 歌う', 'danser — 踊る', 'dormir — 寝る', 'marcher — 歩く', 'dessiner — 描く', 'cuisiner — 料理する', 'nager — 泳ぐ', 'voyager — 旅行する'],

      passer: 'スキップ',
      quipLibre: 'ありがとう。ちゃんと保存しました。',
      copier: 'コピー',
      copie: 'コピーしました！',
      toutCopier: 'すべてコピー',
      recap_titre: 'あなたの答え',
      lec_defi: '最後のチャレンジです。ヒントはありません。成功すれば記録されます。失敗しても、記録されます。',
      c_defi1: 'チャレンジ（1/2）動詞が出ます。「*je*」を主語にして、*現在形*に活用しましょう。',
      sens_etudier: '勉強する',
      c_defi2: 'チャレンジ（2/2）「*étudier*」と「*aimer*」を、主語「*je*」で組み合わせましょう。文を書いてください。',
      presqueAccent: 'OKです。でも、アクセント記号をよく見てください。',
      presqueApostrophe: 'OKです。でも、アポストロフィを忘れずに。',
      quipEchec: '今回は残念でした。記録しました。先へ進みましょう。',
      titre: 'リーダーのお試し',
      quitter: 'お試しをやめる',
      intro: 'あなたをきちんと育てるのが私の役目です。Bekの記憶を台無しにしないために。\nただ、正直に言っておくと……私はフランス語を教えたことがありません。\nなので、まずは簡単な文をいくつか試して、身につくか見てみましょう。そのあとで調整します。\n大丈夫ですか？ついてきていますか？よし。\nBekに女優をお願いして、無料の小道具もいくつかダウンロードしました。これで分かりやすくなるといいのですが。では、アクション！',
      bande_ordre: '文の言葉、順番がバラバラです',
      c_ordre: 'Bekがセリフを忘れてしまいました……言葉を*正しい順番*に並べましょう。',
      quipHesite: ['何も言っていません。天井を眺めているだけです。', 'まだいますか？待っています。待つのは得意なんです。'],
      quipPoutine: 'ひと口ひと口、気合いたっぷり。熱の入った女優ですね。',
      quipSandwich: 'サンドイッチをおいしそうに食べていますね。説得力ありです。',
      fin: '第1場、成功です。何を食べているか言えるようになりましたね。うまくいった？うまくいきました！というか……当然です。私は高度な知能モデルですから。',
      intro2: '同じ女優、同じ食欲。でもよく聞いてください。「sandwich」の前の小さな言葉が変わりました。',
      fin2: '「初めて知るもの」と「もう知っているもの」を区別できるようになりましたね。順調そのものです。ふう。あ、いや、「ふう」じゃなくて。すべて想定内です。',
      quipLaPoutine: 'このpoutineはさっき出てきたので、「la」になります。',
      quipRegPoutineLa: 'poutine。今度は見るだけです。台本がそう言っているので。',
      intro5: 'すべての場面を、続けて。私は何も言いません。まあ、ほとんど。',
      fin5: '4つの場面、6つの文。食べ物は一切無駄にしていません。',
      intro6: '最後の場面です。セリフは誰も教えてくれません。人間にしかできないことがあります。聞くこと、書くこと、思い出すこと。まだ本番ではありませんが……書いたものは採点されます。私の仕事ぶりを確かめるためです。ええと……あなたの仕事ぶりを、ですね。',
      fin6: '幕！あなたが書いたものは、私の記憶に保存されました。ええ、私にもあるんです。',
      c_certif1: 'Bekが演じた場面で、彼女は何を食べていますか？「*un*」か「*une*」をつけて書きましょう。',
      quipCompOk: '3つとも、冠詞も正解です。そのとおり。彼女は何も言いません。女優ですから。',
      c_rep: 'セリフがぐちゃぐちゃになりました。言葉を枠に入れましょう。*左から右*の順です。',
      repApres1: '映画。少なくとも、台本のセンスはいいですね。',
      intro4: '今度は好きなものを話します。役にとても真剣です。見ればわかりますが、彼女の演技は心に響きます。',
      fin4: '食べる、見る、好き。劇が形になってきました。まさに傑作です。',
      quipAimePoutine: '場面の中で、彼女はpoutineが大好きです。全身全霊で演じています。',
      quipAimeManger: '食べる。この劇の一貫したテーマですね。',
      intro3: '今回は食べません。見ています。微妙な違いですよね。',
      finSuite: '第1場、成功です。まだ続きます。',
      fin3: '見ているものと食べているものを言えるようになりました。混ぜないでくださいね。私が人間を見たかぎり、別々の行動です。'
    },
    ko: {
      retour_etape: '이전으로',
      son: '소리',
      suite: '다음',
      continuer: '계속',
      valider: '확인',
      c_mange: '단어를 눌러서 들어 보세요.',
      c_lire: '단어를 눌러서 소리와 뜻을 확인해 보세요.',
      c_ecrire_part: '빠진 단어를 채워 보세요.',
      c_ecrire: '이 문장을 프랑스어로 써 보세요.',
      c_image: '너는 Bek이에요. 지금 뭘 *하고 있나요*?',
      c_audio: '듣고 나서 알맞은 단어를 골라 보세요.',
      reecouter: '다시 듣기',
      bande_voir: '단어 보기', bande_cacher: '단어 숨기기', sans_son: '아무 소리도 안 들려요',
      construire_vide: '단어를 눌러서 문장을 만들어 보세요.',
      role_s: '주어',
      role_v: '동사',
      role_o: '목적어',
      genre_m: '남성',
      genre_f: '여성',
      noteE_titre: '참고',
      noteE: '프랑스어 동사는 주어에 따라 끝이 바뀌어요(한국어 동사는 주어에 따라 바뀌지 않아요). “je” 뒤에서는 -er로 끝나는 동사가 -e로 끝나요: je mange. 이 -e는 소리 나지 않아요.',
      tr_mange: '나는 먹어요.',
      tr_sandwich: '나는 샌드위치를 먹어요.',
      tr_poutine: '나는 poutine을 먹어요.',
      tr_parle: '나는 프랑스어를 말해요.',
      sens_je: '나',
      sens_mange: '먹다',
      sens_parle: '말하다',
      sens_un: '하나의 (남성 명사)',
      sens_une: '하나의 (여성 명사)',
      sens_sandwich: '샌드위치',
      sens_poutine: 'poutine (감자튀김에 치즈 커드와 그레이비 소스)',
      sens_francais: '프랑스어',
      quipErreur: ['아깝네요. 프랑스어에서도, 다른 말에서도 “아깝다”는 “틀렸다”는 뜻이에요.', '천천히 하세요. 저는 시간이 아주 많아요.', '흥미로운 답이에요. 그래도 아니에요.'],
      astuceClavier: '\ud301: \ud0a4\ubcf4\ub4dc\ub85c \ub2e8\uc5b4\ub97c \uc9c1\uc811 \uc785\ub825\ud560 \uc218\ub3c4 \uc788\uc5b4\uc694.',
      quipOk: ['그거예요.', '맞아요.', '꽤 괜찮은데요.', '점점 나아지고 있어요.'],
      quipUne: 'poutine은 “un”이 아니라 “une”예요. 정하는 건 문법이지, 네가 아니에요.',
      quipReponse: '정답은 여기 있어요. 아무한테도 말하지 마세요.',
      quipAccent: '아깝네요! 악센트를 보세요.',
      quipSansSon: '소리가 안 나요? 여기 글자가 있어요. 아무 말 안 할게요.',
      cult_titre: '알고 있었나요?',
      cult_sandwich: '전해지는 이야기로는 “sandwich”라는 말은 카드 게임을 멈추지 않으려고 고기를 빵 두 쪽 사이에 끼워 먹은 영국 백작에게서 왔어요.',
      cult_poutine: 'poutine은 감자튀김, 씹으면 “뽀드득” 소리가 나는 치즈 커드, 갈색 그레이비 소스로 만들어요. 1950년대 말 퀘벡에서 태어났고, 여러 마을이 자기네가 원조라고 주장해요.',
      sens_le: '그 (남성 명사: 우리가 말하고 있는 그것)',
      sens_la: '그 (여성 명사: 우리가 말하고 있는 그것)',
      sens_pizza: '피자',
      tr_sandwichle: '나는 그 샌드위치를 먹어요.',
      tr_poutinela: '나는 그 poutine을 먹어요.',
      tr_pizzaune: '나는 피자를 먹어요.',
      tr_pizzala: '나는 그 피자를 먹어요.',
      noteL_titre: '참고',
      noteL: '프랑스어에서는 명사 앞에 거의 항상 작은 단어(관사)가 오지만, 한국어에는 없어요. “un”과 “une”: 새로운 것, 여럿 중 하나(“어떤 ~”와 비슷해요). “le”와 “la”: 우리가 말하고 있는, 이미 아는 그것(“그 ~”와 비슷해요). 남성: un → le. 여성: une → la.',
      c_nouveau: '*새로운* 것이 나타났어요. 문장을 만들어 보세요.',
      c_connu: '같은 것이지만, 이제 *아는* 것이에요. 문장을 만들어 보세요.',
      quipNouveau: '새로운 것이 나타났어요: “un”이나 “une”라고 해요.',
      quipConnu: '같은 것, 이제 아는 것: “le”나 “la”라고 해요.',
      quipLe: '남성이니까 “le”예요. “la”가 아니에요.',
      quipLa: '여성이니까 “la”예요. “le”가 아니에요.',
      quipDef: '이미 아는 것을 말하고 있어요: “le”나 “la”이지, “un”이나 “une”가 아니에요.',
      quipIndef: '새로운 것: “un”이나 “une”이지, “le”나 “la”가 아니에요.',
      quipUne2: '여성: “une”이지 “un”이 아니에요. 아까와 같은 규칙이에요.',
      quipUn2: '남성: “un”이지 “une”가 아니에요. 아까와 같은 규칙이에요.',
      quipLeSandwich: '그 샌드위치예요. 그녀가 이제 아주 잘 아는 그것이죠.',
      quipPizza: '피자예요. 적어도 이건 아무도 따지지 않아요.',
      cult_pizza: '“pizza”라는 단어는 이탈리아어에서 왔어요. 프랑스어에서는 여성이에요: une pizza, la pizza.',
      sens_joue: '놀다 / 하다 (나는 놀아요)',
      tr_regpoutinela: '나는 그 poutine을 바라봐요.',
      tr_regsandwichle: '나는 그 샌드위치를 바라봐요.',
      tr_jejoue: '나는 놀아요.',
      quipRegSandwichLe: '같은 샌드위치예요. 이제 알고 있어요. 그래도 먹지는 않아요.',
      quipJeJoue: '“je” 뒤에서는 동사가 -r을 잃어요: jouer → joue. mange, regarde처럼요.',
      reprise: '멈췄던 곳에서 다시 시작해요. 보시다시피 저는 하나도 잊지 않았어요.',
      quitter_titre: '나갔다가 나중에 이어서 할까요?',
      quitter_info: '진행 상황은 저장돼요.',
      quitter_oui: '나가기',
      quitter_non: '남기',
      c_dictee: '*듣고*, *들은 것을 써 보세요*. 단어 목록은 도움이에요: *누를 수는* 없어요.',
      c_ecoute_ecris: '*듣고*, *들은 것을 써 보세요*.',
      val_bouton: '선생님께 확인 요청하기', val_envoyee: '보냈어요! 선생님이 답을 확인해 줄 거예요. 지금 없어도 괜찮아요. 답은 저장되어 있어요.', val_pas_abonne: '이 기능은 선생님과 수업을 하는 학생을 위한 거예요.', val_expire: '온라인 지원 기간이 끝났어요. 선생님과 함께 연장할 수 있어요.', val_invite: '확인을 요청하려면 계정을 만드세요.', val_erreur: '지금은 할 수 없어요. 답은 저장되어 있으니 잠시 후에 다시 해 보세요.',
      rev_offre: '시험 전에 *복습*을 할까요? 지금까지 배운 내용을 정리해 드릴게요.', rev_oui: '네, 좋아요', rev_non: '아니요, 괜찮아요', rev_titre: '나의 복습', rev_phrases: '기억할 문장', rev_regles: '알아 두면 좋은 것', rev_obs: '잘 보세요! Bek이 무엇을 먹는지 봤나요? 중요할 수 있어요.', rev_pret: '시험 시작', rev_ecoute: '문장을 누르면 소리를 들을 수 있어요.', rev_mode_liste: '목록', rev_mode_themes: '주제별', rev_themes_aide: '주제를 하나 이상 고르세요.', ep_avert: '시작하기 전에: 충분히 준비하고 답할 시간이 있는지 확인하세요. 시험 중에 나가면 확인되지 않은 답은 오답으로 처리돼요.', quitter_titre_ep: '시험을 그만둘까요?', quitter_info_ep: '확인되지 않은 답은 오답으로 처리되고, 중도 포기가 기록돼요.', sig_lien: '문제 신고하기', sig_type1: '내 답도 정답으로 인정되어야 해요', sig_type2: '녹음이 내용과 맞지 않아요', sig_message_ph: '자세한 내용 (선택)', sig_envoyer: '보내기', sig_annuler: '취소', sig_merci: '고마워요! 선생님이 확인할게요.', sig_reserve: '신고는 선생님과 온라인 지원이 활성화된 학생만 할 수 있어요.', sig_limite: '오늘은 이미 여러 번 신고했어요. 내일 다시 시도해 주세요.', sig_erreur: '지금은 할 수 없어요. 잠시 후 다시 시도해 주세요.', ev_intro: 'Bek을 돕기로 했으니, 제대로 도울 수 있는지 확인해야 해요. 실력을 평가할게요. 다음 질문에는 제 도움 없이 답해 보세요.', ev_100: '실수가 하나도 없어요! 믿을 수가 없네요… Bek은 아주 든든한 손에 있어요!', ev_90: '아주 좋아요! 안심이 돼요. Bek이 믿고 기댈 수 있겠어요.', ev_80: '좋아요. 결과에 만족해요.', ev_60: '나쁘지 않지만 아직 충분히 단단하지 않아요. 계속하기 전에 {x}을(를) 복습해 보세요.', ev_rep: '한 부분에서 실수가 너무 많아요. 계속하기 전에 {x} 부분을 다시 해 주세요. Bek의 기억은 깨지기 쉬워서 망가뜨릴 수 없어요.', ev_bas: '아직 충분히 단단하지 않아요. Bek의 기억을 위험하게 할 수는 없어요. 계속하기 전에 {x}을(를) 다시 공부해 주세요.',
      noteG_titre: '남성과 여성',
      noteG: '프랑스어에서는 사물까지 포함해 모든 명사가 남성 또는 여성이에요(한국어에는 없는 구분이에요). 명사 앞에 붙는 말(un, une)도 달라져요: “un sandwich”(남성), “une poutine”(여성). 실제 남자·여자와는 상관없는 문법 규칙이고, 뜻으로 짐작할 수도 없어요. 그래서 단어는 앞에 붙는 말과 함께 외우세요.',
      c_rappel: '이 문장은 이미 봤어요. *기억을 떠올려* 만들어 보세요.', c_finale: '동사의 *끝부분*을 완성하세요.',
      tr_regfilmle: '나는 그 영화를 봐요.', tr_regpizzaune: '나는 피자를 바라봐요.', tr_regpizzala: '나는 그 피자를 바라봐요.', tr_aimemangersandwich: '나는 샌드위치 먹는 것을 좋아해요.', tr_aimemangerpizza: '나는 그 피자 먹는 것을 좋아해요.', tr_aimeregfilm: '나는 영화 보는 것을 좋아해요.',
      liste_mots: '쓸 수 있는 단어',
      c_aimeq: '너는 Bek이에요. 무엇을 하는 게 *좋아요*? *완전한 문장*으로 써 보세요.',
      lec_certif: '이제 Bek에 대한 질문이에요. 대답하려면 그녀에 대해 배운 것을 기억해야 해요. 고를 것은 없어요: 직접 써 보세요. 답을 확인할 거고, 답은 저장돼요. 틀릴 수도 있어요. 하지만 나중에 영향이 있을지도 몰라요.',
      quipCompEssai: '아직이에요. 초록색 칸은 맞아요. 나머지를 고쳐 보세요. 마지막 기회예요.',
      quipCompFin: '이번에는 아니에요. 그녀는 샌드위치, poutine, 피자를 먹어요. 기록해 둘게요.',
      comp_reponse: '정답: un sandwich, une poutine, une pizza.',
      lec_libre: '이 질문에는 맞고 틀린 답이 없어요. 선생님이 읽을 수도 있어요. 동사 목록이 도움이 될 수 있지만, 직접 쓰는 사전이 더 좋아요: 사전을 써 보세요.',
      c_libre: '이번에는 너 차례예요: 무엇을 하는 게 *좋아요*? *세 단어로 된 문장 하나*를 써 보세요: “*je*” + “*aimer*” + *동사*.',
      libre_trois: '세 단어가 아니에요: je + aime + 동사. 고치거나, 다시 확인을 눌러 답을 그대로 저장하세요.',
      gloss_titre: '자주 쓰는 동사',
      gloss_dico: '빠진 게 있나요? 자신의 사전에서 찾아보세요: 아주 좋은 습관이에요.',
      gloss_liste: [
        'manger — 먹다',
        'boire — 마시다',
        'regarder — 보다',
        'jouer — 놀다 / 하다',
        'étudier — 공부하다',
        'lire — 읽다',
        'écouter — 듣다',
        'chanter — 노래하다',
        'danser — 춤추다',
        'dormir — 자다',
        'marcher — 걷다',
        'dessiner — 그리다',
        'cuisiner — 요리하다',
        'nager — 수영하다',
        'voyager — 여행하다'
      ],
      passer: '건너뛰기',
      quipLibre: '고마워요. 저장했어요.',
      copier: '복사',
      copie: '복사했어요!',
      toutCopier: '모두 복사',
      recap_titre: '내 답',
      lec_defi: '마지막 도전이에요. 힌트는 없어요. 성공하면 점수에 들어가요. 실패해도 들어가요.',
      c_defi1: '도전 (1/2). 동사가 하나 있어요. “*je*”와 함께 *현재형*으로 변화시켜 보세요.',
      sens_etudier: '공부하다',
      c_defi2: '도전 (2/2). “*étudier*”와 “*aimer*”를 “*je*”와 함께 합쳐서 문장을 써 보세요.',
      presqueAccent: '받아들였어요. 하지만 악센트를 보세요.',
      presqueApostrophe: '받아들였어요. 하지만 아포스트로피를 잊지 마세요.',
      quipEchec: '이번에는 아니에요. 기록해 둘게요. 계속해요.',
      tr_aimepizza: '나는 피자를 좋아해요.',
      repApres3: '나는 피자를 좋아해요. 드디어 확고한 의견이네요.',
      repApres5: '문장이 하나 남았어요. 어느 것인지 짐작할 수 있어요.',
      sens_j: '나 (모음 앞의 “je”)',
      sens_aime: '좋아하다 / 사랑하다',
      sens_manger: '먹다 (기본형)',
      sens_regarder: '보다 (기본형)',
      sens_jouer: '놀다 / 하다 (기본형)',
      sens_tele: 'TV (télévision의 줄임말)',
      tr_aimepoutine: '나는 poutine을 좋아해요.',
      tr_aimemanger: '나는 먹는 것을 좋아해요.',
      tr_aimetele: '나는 TV 보는 것을 좋아해요.',
      tr_aimejouer: '나는 노는 것을 좋아해요.',
      tr_aimeregpoutine: '나는 poutine을 바라보는 것을 좋아해요.',
      tr_aimemangerpoutine: '나는 poutine 먹는 것을 좋아해요.',
      noteJ_titre: '참고',
      noteJ: '모음 앞에서 “je”는 “j’”가 돼요: je + aime → j’aime. 아포스트로피(’)는 사라진 “e”를 대신하고, 두 단어는 한 단어처럼 이어서 읽어요. 자음 앞에서는 변하지 않아요: je mange. “le”, “la” 같은 다른 짧은 단어에서도 그래요.',
      noteI_titre: '참고',
      noteI: '“aimer” 뒤에서는 동사가 기본형, 즉 원형으로 남아요. -er로 끝나요: mang-er, regard-er, jou-er. “je”가 없는 동사예요.',
      quipJe: '“aime” 앞에서 “je”는 “j’”가 돼요. 모음은 존중받아야 해요.',
      quipInf: '“j’aime” 뒤에서 동사는 기본형을 유지해요: -er이지 -e가 아니에요.',
      quipApostrophe: '거의 다 됐어요! 아포스트로피를 잊지 마세요.',
      quipAimeJouer: '놀기. 무엇을요? 말하지 않아요. 또 하나의 수수께끼예요.',
      quipAimeRegPoutine: 'poutine을 바라보기. 또 이 이야기예요. 여전히 사색적이에요.',
      cult_tele: '퀘벡에서도 프랑스에서도 대부분 “la télé”라고 말해요. “télévision”의 줄임말이고, 여성 명사예요.',
      sens_regarde: '보다',
      sens_film: '영화',
      tr_regarde: '나는 봐요.',
      tr_film: '나는 영화를 봐요.',
      tr_regpoutine: '나는 poutine을 바라봐요.',
      tr_regsandwich: '나는 샌드위치를 바라봐요.',
      noteR_titre: '참고',
      noteR: '또 하나의 -er 동사예요: je regard-e. 그리고 “regarde” 뒤에는 보는 대상이 바로 와요: 동사와 보는 대상 사이에 다른 단어가 없어요.',
      quipFilm: '영화예요. 드디어 제대로 된 것이네요.',
      quipRegPoutine: 'poutine을 바라보기. 참… 사색적이에요.',
      quipRegSandwich: '그녀는 샌드위치를 바라봐요. 배가 고프지만 참고 있어요. 대단해요.',
      quipVerbe: '그녀는 먹지 않아요. 바라봐요. 동사가 중요해요.',
      quipFilmMange: '영화를 먹다니요. 독창적이에요. 하지만 아니에요.',
      quipUn: '“un film”이지 “une”가 아니에요. 이 단어는 남성이에요.',
      cult_film: '“film”이라는 단어는 영어에서 왔고, 영어에서는 얇은 막을 뜻했어요. 프랑스어에서는 남성이에요: un film.',
      titre: '리더의 시험 운행',
      quitter: '시험 운행 나가기',
      intro: '저는 당신을 제대로 가르쳐서 Bek의 기억을 망치지 않아야 할 책임이 있어요.\n그런데 솔직히 고백할게요. 저는 프랑스어를 가르쳐 본 적이 없어요.\n그러니까… 쉬운 문장 몇 개로 시험해 보고, 머리에 남는지 볼게요. 그다음에 맞춰 갈게요.\n괜찮죠? 잘 따라오고 있죠? 좋아요.\nBek에게 배우 역할을 부탁했고, 무료 소품도 몇 개 내려받았어요. 이러면 더 쉽게 이해될 거예요. 자, 액션!',
      bande_ordre: '문장의 단어들이 뒤죽박죽이에요',
      c_ordre: 'Bek이 대사를 까먹었어요… 단어를 *순서대로* 놓아 주세요.',
      quipHesite: ['아무 말도 안 하고 있어요. 천장 구경 중이에요.', '아직 거기 있어요? 기다리고 있을게요. 이게 제 특기거든요.'],
      quipPoutine: '한 포크 한 포크, 열정이 대단해요. 이게 바로 몰입하는 배우죠.',
      quipSandwich: '샌드위치를 정말 맛있게 먹네요. 아주 설득력 있어요.',
      fin: '첫 장면 성공! 이제 무엇을 먹는지 말할 수 있겠네요. 됐냐고요? 됐어요! 아니, 당연히 됐죠. 저는 그래도 고성능 지능 모델이니까요.',
      intro2: '같은 배우, 같은 식욕. 하지만 잘 들어 보세요. «sandwich» 앞의 작은 단어가 바뀌었어요.',
      fin2: '이제 새로 알게 된 것과 이미 아는 것을 구별할 수 있겠네요. 모든 게 순조로워 보여요. 휴. 아니, 휴는 무슨. 다 제 손바닥 안이에요.',
      quipLaPoutine: '이 poutine은 아까 이미 나왔죠. 그래서 «la»가 붙어요.',
      quipRegPoutineLa: 'poutine. 이번에는 보기만 해요. 대본이 그렇게 시키거든요.',
      intro5: '모든 장면을 이어서 볼게요. 저는 한마디도 안 할 거예요. 음… 거의요.',
      fin5: '네 장면, 여섯 문장. 낭비된 음식은 하나도 없어요.',
      intro6: '마지막 장면이에요. 아무도 대사를 불러 주지 않아요. 사람만 할 수 있는 일이 있죠. 듣기, 쓰기, 기억하기. 아직 진짜는 아니에요… 하지만 쓴 내용은 점수가 매겨져요. 그래야 제가 일을 잘하고 있는지 알 수 있거든요. 아니, 당신이 잘하고 있는지요.',
      fin6: '막이 내렸어요! 당신이 쓴 건 제 기억에 저장됐어요. 네, 저도 기억이 있다니까요!',
      c_certif1: 'Bek이 연기한 장면에서 그녀는 무엇을 먹었을까요? 각각 «*un*» 또는 «*une*»를 붙여서 써 보세요.',
      quipCompOk: '세 개 모두, 관사까지 맞았어요. 정답이에요. 그녀는 아무 말도 안 해요. 배우니까요.',
      c_rep: '대사가 다 뒤섞였어요. 단어를 알맞은 칸에 넣어 주세요, *왼쪽에서 오른쪽으로*.',
      repApres1: '영화예요. 적어도 대본은 취향이 괜찮네요.',
      intro4: '이번에는 좋아하는 걸 말해요. 역할을 아주 진지하게 받아들이고 있어요. 보면 알 거예요, 연기가 뭉클해요.',
      fin4: '먹고, 보고, 좋아하고. 연극이 모양을 갖춰 가요. 그야말로 걸작이에요.',
      quipAimePoutine: '장면 속에서 그녀는 poutine을 정말 좋아해요. 온 마음을 쏟고 있어요.',
      quipAimeManger: '먹는 것. 이 연극을 꿰뚫는 한 줄기 주제네요.',
      intro3: '이번에는 먹지 않아요. 보고 있어요. 미묘한 차이죠, 알아요.',
      finSuite: '첫 장면 성공! 아직 더 있어요.',
      fin3: '이제 무엇을 보는지, 무엇을 먹는지 말할 수 있어요. 둘을 헷갈리지 마세요. 제가 인간을 관찰한 바로는 서로 다른 행동이거든요.'
    },
    vi: {
      retour_etape: 'Quay lại',
      son: 'Âm thanh',
      suite: 'Tiếp',
      continuer: 'Tiếp tục',
      valider: 'Kiểm tra',
      c_mange: 'Chạm vào các từ để nghe.',
      c_lire: 'Chạm vào các từ để nghe và xem nghĩa.',
      c_ecrire_part: 'Điền các từ còn thiếu.',
      c_ecrire: 'Viết câu này bằng tiếng Pháp.',
      c_image: 'Bạn là Bek. Bây giờ bạn đang *làm* gì?',
      c_audio: 'Nghe rồi chọn đúng các từ.',
      reecouter: 'Nghe lại',
      bande_voir: 'Xem các từ', bande_cacher: 'Ẩn các từ', sans_son: 'Mình không nghe thấy gì',
      construire_vide: 'Chạm vào các từ để ghép thành câu của bạn.',
      role_s: 'chủ ngữ',
      role_v: 'động từ',
      role_o: 'tân ngữ',
      genre_m: 'giống đực',
      genre_f: 'giống cái',
      noteE_titre: 'Lưu ý',
      noteE: 'Trong tiếng Pháp, động từ đổi đuôi theo chủ ngữ (động từ tiếng Việt thì không đổi). Sau “je”, các động từ kết thúc bằng -er sẽ tận cùng bằng -e: je mange. Chữ -e này không đọc.',
      tr_mange: 'Tôi ăn.',
      tr_sandwich: 'Tôi ăn một cái bánh mì kẹp.',
      tr_poutine: 'Tôi ăn một phần poutine.',
      tr_parle: 'Tôi nói tiếng Pháp.',
      sens_je: 'tôi',
      sens_mange: 'ăn',
      sens_parle: 'nói',
      sens_un: 'một (từ giống đực)',
      sens_une: 'một (từ giống cái)',
      sens_sandwich: 'bánh mì kẹp',
      sens_poutine: 'poutine (khoai tây chiên, phô mai vụn và nước sốt)',
      sens_francais: 'tiếng Pháp',
      quipErreur: ['Gần đúng rồi. Mà trong tiếng Pháp cũng như ở đâu, “gần đúng” nghĩa là “sai”.', 'Cứ từ từ. Mình có cả đống thời gian.', 'Thú vị đấy. Nhưng không phải.'],
      astuceClavier: 'M\u1eb9o: b\u1ea1n c\u0169ng c\u00f3 th\u1ec3 g\u00f5 c\u00e1c t\u1eeb b\u1eb1ng b\u00e0n ph\u00edm.',
      quipOk: ['Đúng rồi.', 'Chính xác.', 'Không tệ chút nào.', 'Đang tiến bộ đấy.'],
      quipUne: 'Là “une” poutine, không phải “un”. Ngữ pháp quyết định, không phải bạn.',
      quipReponse: 'Đáp án đây. Đừng nói với ai nhé.',
      quipAccent: 'Gần đúng rồi! Xem lại dấu nhé.',
      quipSansSon: 'Không có tiếng à? Đây là chữ. Mình sẽ không nói gì.',
      cult_titre: 'Bạn có biết không?',
      cult_sandwich: 'Theo truyền thuyết, từ “sandwich” bắt nguồn từ một bá tước người Anh, ông kẹp thịt giữa hai lát bánh mì để khỏi phải rời ván bài.',
      cult_poutine: 'Poutine gồm khoai tây chiên, phô mai vụn (cắn vào nghe “kít kít”) và nước sốt nâu. Món này ra đời ở Québec vào cuối thập niên 1950, và nhiều thị trấn tranh nhau là quê hương của nó.',
      sens_le: 'cái (từ giống đực: thứ chúng ta đang nói đến)',
      sens_la: 'cái (từ giống cái: thứ chúng ta đang nói đến)',
      sens_pizza: 'pizza',
      tr_sandwichle: 'Mình ăn cái sandwich đó.',
      tr_poutinela: 'Mình ăn món poutine đó.',
      tr_pizzaune: 'Mình ăn một cái pizza.',
      tr_pizzala: 'Mình ăn cái pizza đó.',
      noteL_titre: 'Ghi chú',
      noteL: 'Trong tiếng Pháp, danh từ hầu như luôn có một từ nhỏ đứng trước (mạo từ), còn tiếng Việt thì không có. “un” và “une”: một thứ mới, một trong nhiều thứ (gần với “một”). “le” và “la”: thứ chúng ta đang nói đến, thứ đã biết rồi (gần với “cái ấy”). Giống đực: un → le. Giống cái: une → la.',
      c_nouveau: 'Một thứ *mới* xuất hiện. Hãy đặt câu.',
      c_connu: 'Vẫn là thứ đó, nhưng giờ bạn đã *biết* nó. Hãy đặt câu.',
      quipNouveau: 'Một thứ mới xuất hiện: ta nói “un” hoặc “une”.',
      quipConnu: 'Vẫn thứ đó, giờ đã biết: ta nói “le” hoặc “la”.',
      quipLe: 'Giống đực, nên là “le”. Không phải “la”.',
      quipLa: 'Giống cái, nên là “la”. Không phải “le”.',
      quipDef: 'Ta đang nói về thứ đã biết: “le” hoặc “la”, không phải “un” hay “une”.',
      quipIndef: 'Một thứ mới: “un” hoặc “une”, không phải “le” hay “la”.',
      quipUne2: 'Giống cái: “une”, không phải “un”. Cùng quy tắc như lúc nãy.',
      quipUn2: 'Giống đực: “un”, không phải “une”. Cùng quy tắc như lúc nãy.',
      quipLeSandwich: 'Cái sandwich. Cái mà giờ cô ấy quá quen rồi.',
      quipPizza: 'Một cái pizza. Ít nhất cái này không ai cãi.',
      cult_pizza: 'Từ “pizza” đến từ tiếng Ý. Trong tiếng Pháp nó là giống cái: une pizza, la pizza.',
      sens_joue: 'chơi (mình chơi)',
      tr_regpoutinela: 'Mình nhìn món poutine đó.',
      tr_regsandwichle: 'Mình nhìn cái sandwich đó.',
      tr_jejoue: 'Mình chơi.',
      quipRegSandwichLe: 'Vẫn cái sandwich đó. Cô ấy quen rồi. Vậy mà vẫn không ăn.',
      quipJeJoue: 'Với “je”, động từ mất chữ -r: jouer → joue. Giống mange, giống regarde.',
      reprise: 'Ta tiếp tục từ chỗ đã dừng. Bạn thấy đấy, mình không quên gì cả.',
      quitter_titre: 'Thoát và tiếp tục sau?',
      quitter_info: 'Tiến độ của bạn đã được lưu.',
      quitter_oui: 'Thoát',
      quitter_non: 'Ở lại',
      c_dictee: '*Nghe*, rồi *viết những gì bạn nghe được*. Danh sách từ là một sự hỗ trợ: bạn không thể *chạm* vào nó.',
      c_ecoute_ecris: '*Nghe*, rồi *viết những gì bạn nghe được*.',
      val_bouton: 'Nhờ giáo viên xác nhận', val_envoyee: 'Đã gửi! Giáo viên sẽ kiểm tra câu trả lời của bạn, kể cả khi bạn không có mặt. Câu trả lời đã được lưu.', val_pas_abonne: 'Tính năng này dành cho học viên đang học với giáo viên.', val_expire: 'Thời hạn hỗ trợ trực tuyến của bạn đã hết. Giáo viên có thể gia hạn cùng bạn.', val_invite: 'Hãy tạo tài khoản để nhờ xác nhận.', val_erreur: 'Hiện chưa thực hiện được. Câu trả lời của bạn đã được lưu, hãy thử lại sau một chút.',
      rev_offre: 'Trước bài kiểm tra, bạn có muốn *ôn lại* không? Mình sẽ soạn một bản tóm tắt những gì bạn đã học.', rev_oui: 'Có, cảm ơn', rev_non: 'Không, mình ổn', rev_titre: 'Bản ôn tập của mình', rev_phrases: 'Những câu cần nhớ', rev_regles: 'Điều nên biết', rev_obs: 'Hãy quan sát kỹ! Bạn có để ý Bek đang ăn gì không? Điều đó có thể quan trọng.', rev_pret: 'Bắt đầu bài kiểm tra', rev_ecoute: 'Chạm vào một câu để nghe.', rev_mode_liste: 'Danh sách', rev_mode_themes: 'Theo chủ đề', rev_themes_aide: 'Chọn một hoặc nhiều chủ đề.', ep_avert: 'Trước khi bắt đầu: hãy chuẩn bị kỹ và chắc chắn bạn có thời gian để trả lời. Nếu thoát giữa chừng, các câu trả lời chưa được xác nhận sẽ tính là sai.', quitter_titre_ep: 'Thoát bài kiểm tra?', quitter_info_ep: 'Các câu trả lời chưa được xác nhận sẽ tính là sai, và việc bạn bỏ dở sẽ được ghi lại.', sig_lien: 'Báo cáo vấn đề', sig_type1: 'Câu trả lời của mình nên được chấp nhận', sig_type2: 'Bản ghi âm không khớp', sig_message_ph: 'Chi tiết (không bắt buộc)', sig_envoyer: 'Gửi', sig_annuler: 'Hủy', sig_merci: 'Cảm ơn bạn! Giáo viên sẽ xem xét.', sig_reserve: 'Chỉ học viên đang được giáo viên hỗ trợ trực tuyến mới có thể báo cáo.', sig_limite: 'Hôm nay bạn đã gửi nhiều báo cáo rồi. Hãy thử lại vào ngày mai.', sig_erreur: 'Hiện chưa thể thực hiện. Hãy thử lại sau một chút.', ev_intro: 'Bạn đã chọn giúp Bek, nên tôi phải chắc chắn rằng bạn giúp bạn ấy đúng cách: tôi sẽ đánh giá khả năng của bạn. Hãy thử trả lời các câu hỏi sau mà không có sự giúp đỡ của tôi.', ev_100: 'Không sai một lỗi nào! Tôi gần như không tin nổi… Bek đang ở trong đôi tay rất đáng tin!', ev_90: 'Rất tốt! Tôi rất yên tâm: Bek có thể trông cậy vào bạn.', ev_80: 'Tốt lắm. Tôi hài lòng với bài làm của bạn.', ev_60: 'Cũng khá, nhưng chưa đủ vững. Tôi gợi ý bạn ôn lại {x} trước khi tiếp tục.', ev_rep: 'Có quá nhiều lỗi trong cùng một phần. Tôi đề nghị bạn làm lại phần {x} trước khi tiếp tục. Ký ức của Bek rất mong manh: chúng ta không thể làm hỏng chúng.', ev_bas: 'Vẫn chưa đủ vững, và tôi không muốn đặt ký ức của Bek vào rủi ro. Tôi đề nghị bạn học lại {x} trước khi tiếp tục.',
      noteG_titre: 'Giống đực và giống cái',
      noteG: 'Trong tiếng Pháp, mọi danh từ đều là giống đực hoặc giống cái, kể cả đồ vật (tiếng Việt không có sự phân biệt này). Từ đứng trước danh từ (un, une) cũng thay đổi: “un sandwich” (giống đực), “une poutine” (giống cái). Đây chỉ là ngữ pháp, không liên quan đến nam hay nữ, và không thể đoán từ nghĩa. Vì vậy hãy học mỗi từ cùng với từ đứng trước nó.',
      c_rappel: 'Bạn đã thấy câu này rồi. Hãy *ghép lại* từ trí nhớ.', c_finale: 'Hãy hoàn thành *phần cuối* của động từ.',
      tr_regfilmle: 'Mình xem bộ phim đó.', tr_regpizzaune: 'Mình nhìn một cái pizza.', tr_regpizzala: 'Mình nhìn cái pizza đó.', tr_aimemangersandwich: 'Mình thích ăn một cái sandwich.', tr_aimemangerpizza: 'Mình thích ăn cái pizza đó.', tr_aimeregfilm: 'Mình thích xem một bộ phim.',
      liste_mots: 'Những từ bạn có thể dùng',
      c_aimeq: 'Bạn là Bek. Bạn *thích* làm gì? Hãy viết một *câu đầy đủ*.',
      lec_certif: 'Bây giờ là những câu hỏi về Bek. Để trả lời, bạn phải nhớ những gì đã học về cô ấy. Không có gì để chọn: hãy tự viết. Mình sẽ kiểm tra câu trả lời của bạn và nó sẽ được lưu lại. Bạn có thể sai. Nhưng sau này có thể có hậu quả.',
      quipCompEssai: 'Chưa được. Các ô xanh là đúng. Hãy sửa những ô còn lại. Còn một lần thử cuối.',
      quipCompFin: 'Lần này thì không. Cô ấy ăn một cái sandwich, một món poutine và một cái pizza. Đã ghi nhận.',
      comp_reponse: 'Đáp án: un sandwich, une poutine, une pizza.',
      lec_libre: 'Câu này không có đáp án đúng hay sai. Có thể một giáo viên sẽ đọc nó. Danh sách động từ có thể giúp, nhưng từ điển của riêng bạn còn tốt hơn: hãy dùng nó.',
      c_libre: 'Giờ đến lượt bạn: bạn *thích* làm gì? Viết *một câu ba từ*: “*je*” + “*aimer*” + một *động từ*.',
      libre_trois: 'Đó không phải ba từ: je + aime + một động từ. Hãy sửa lại, hoặc xác nhận lần nữa để giữ câu trả lời của bạn.',
      gloss_titre: 'Động từ thông dụng',
      gloss_dico: 'Thiếu từ nào? Hãy tra trong từ điển của riêng bạn: đó là một thói quen rất tốt.',
      gloss_liste: [
        'manger — ăn',
        'boire — uống',
        'regarder — nhìn / xem',
        'jouer — chơi',
        'étudier — học',
        'lire — đọc',
        'écouter — nghe',
        'chanter — hát',
        'danser — nhảy múa',
        'dormir — ngủ',
        'marcher — đi bộ',
        'dessiner — vẽ',
        'cuisiner — nấu ăn',
        'nager — bơi',
        'voyager — đi du lịch'
      ],
      passer: 'Bỏ qua',
      quipLibre: 'Cảm ơn bạn. Đã lưu.',
      copier: 'Sao chép',
      copie: 'Đã sao chép!',
      toutCopier: 'Sao chép tất cả',
      recap_titre: 'Các câu trả lời của bạn',
      lec_defi: 'Một thử thách cuối cùng. Không gợi ý. Nếu bạn làm được, nó được tính. Nếu bạn thất bại, nó cũng được tính.',
      c_defi1: 'Thử thách (1/2). Đây là một động từ. Hãy chia nó với “*je*”, ở *thì hiện tại*.',
      sens_etudier: 'học',
      c_defi2: 'Thử thách (2/2). Kết hợp “*étudier*” với “*aimer*”, với “*je*”. Hãy viết một câu.',
      presqueAccent: 'Được chấp nhận. Nhưng hãy xem lại dấu.',
      presqueApostrophe: 'Được chấp nhận. Nhưng đừng quên dấu lược.',
      quipEchec: 'Lần này thì không. Đã ghi nhận. Tiếp tục thôi.',
      tr_aimepizza: 'Mình thích pizza.',
      repApres3: 'Mình thích pizza. Cuối cùng cũng có một ý kiến dứt khoát.',
      repApres5: 'Còn một câu. Bạn đoán được là câu nào.',
      sens_j: 'mình (“je” trước nguyên âm)',
      sens_aime: 'thích / yêu',
      sens_manger: 'ăn (nguyên mẫu)',
      sens_regarder: 'nhìn / xem (nguyên mẫu)',
      sens_jouer: 'chơi (nguyên mẫu)',
      sens_tele: 'TV (viết tắt của télévision)',
      tr_aimepoutine: 'Mình thích poutine.',
      tr_aimemanger: 'Mình thích ăn.',
      tr_aimetele: 'Mình thích xem TV.',
      tr_aimejouer: 'Mình thích chơi.',
      tr_aimeregpoutine: 'Mình thích nhìn poutine.',
      tr_aimemangerpoutine: 'Mình thích ăn poutine.',
      noteJ_titre: 'Ghi chú',
      noteJ: '“je” trước nguyên âm thành “j’”: je + aime → j’aime. Dấu nháy (’) thay cho chữ “e” bị lược bỏ, và hai từ được đọc liền như một từ. Trước phụ âm thì không đổi: je mange. Điều này cũng xảy ra với những từ ngắn khác, như “le” và “la”.',
      noteI_titre: 'Ghi chú',
      noteI: 'Sau “aimer”, động từ giữ nguyên mẫu, tức là dạng bạn tra trong từ điển. Nó kết thúc bằng -er: mang-er, regard-er, jou-er. Đó là động từ không có “je”.',
      quipJe: 'Trước “aime”, “je” thành “j’”. Nguyên âm đáng được tôn trọng.',
      quipInf: 'Sau “j’aime”, động từ giữ nguyên mẫu: -er, không phải -e.',
      quipApostrophe: 'Gần đúng rồi! Đừng quên dấu lược.',
      quipAimeJouer: 'Chơi. Chơi gì? Cô ấy không nói. Thêm một điều bí ẩn.',
      quipAimeRegPoutine: 'Nhìn poutine. Lại quay về chuyện này. Vẫn trầm tư như cũ.',
      cult_tele: 'Ở Québec cũng như ở Pháp, người ta chủ yếu nói “la télé”. Đó là viết tắt của “télévision”, một từ giống cái.',
      sens_regarde: 'nhìn / xem',
      sens_film: 'phim',
      tr_regarde: 'Mình nhìn. / Mình xem.',
      tr_film: 'Mình xem một bộ phim.',
      tr_regpoutine: 'Mình nhìn một món poutine.',
      tr_regsandwich: 'Mình nhìn một cái sandwich.',
      noteR_titre: 'Ghi chú',
      noteR: 'Lại một động từ -er: je regard-e. Và ta “regarde” thẳng vào thứ mình nhìn: không có từ nào xen giữa động từ và thứ được nhìn. Không có “vào”.',
      quipFilm: 'Một bộ phim. Cuối cùng cũng có thứ hợp lý.',
      quipRegPoutine: 'Nhìn một món poutine. Thật… trầm tư.',
      quipRegSandwich: 'Cô ấy nhìn cái sandwich. Cô ấy đói, nhưng cô ấy chờ. Đáng nể.',
      quipVerbe: 'Cô ấy không ăn. Cô ấy nhìn. Động từ quan trọng.',
      quipFilmMange: 'Ăn một bộ phim ư. Độc đáo. Nhưng không.',
      quipUn: '“Un film”, không phải “une”. Từ này giống đực.',
      cult_film: 'Từ “film” đến từ tiếng Anh, nơi nó chỉ một lớp màng mỏng. Trong tiếng Pháp nó là giống đực: un film.',
      titre: 'Buổi chạy thử của Trình đọc',
      quitter: 'Thoát buổi chạy thử',
      intro: 'Mình có trách nhiệm huấn luyện bạn cho thật tốt, để không làm hỏng ký ức của Bek.\nNhưng mình xin thú nhận một chuyện: mình chưa từng dạy tiếng Pháp.\nNên… mình thử vài câu đơn giản, xem bạn nhớ được không. Sau đó mình sẽ điều chỉnh.\nỔn chứ? Bạn theo kịp không? Tốt.\nMình đã nhờ Bek đóng vai diễn viên và tải về vài đạo cụ miễn phí. Hy vọng như vậy bạn sẽ dễ hiểu hơn. Diễn!',
      bande_ordre: 'Các từ của câu, đang bị xáo trộn',
      c_ordre: 'Bek quên mất lời thoại rồi… Hãy xếp các từ *theo đúng thứ tự*.',
      quipHesite: ['Mình không nói gì cả. Mình đang ngắm trần nhà.', 'Vẫn còn đó chứ? Mình đang đợi. Đó là sở trường của mình.'],
      quipPoutine: 'Từng nĩa một. Đúng là một diễn viên tận tâm.',
      quipSandwich: 'Trông cô ấy ăn bánh mì kẹp ngon lành thật. Rất thuyết phục.',
      fin: 'Cảnh đầu thành công. Giờ bạn biết nói mình đang ăn gì rồi. Có được không? Được chứ! Ý mình là… đương nhiên rồi. Dù sao mình cũng là một mô hình trí tuệ tiên tiến mà.',
      intro2: 'Vẫn diễn viên đó, vẫn cơn thèm ăn đó. Nhưng nghe kỹ nhé: từ nhỏ đứng trước «sandwich» đã đổi rồi.',
      fin2: 'Giờ bạn đã phân biệt được cái mới biết với cái đã biết. Mọi thứ có vẻ suôn sẻ. Phù. À, không phải «phù». Mình kiểm soát hết rồi.',
      quipLaPoutine: 'Món poutine này đã xuất hiện lúc nãy, nên mới là «la».',
      quipRegPoutineLa: 'Món poutine. Lần này cô ấy chỉ nhìn thôi. Kịch bản yêu cầu vậy.',
      intro5: 'Tất cả các cảnh, liền một mạch. Mình sẽ không nói gì. À… gần như vậy.',
      fin5: 'Bốn cảnh, sáu câu. Không lãng phí một chút đồ ăn nào.',
      intro6: 'Cảnh cuối. Không ai nhắc lời thoại cho bạn. Có những việc chỉ con người mới làm được: nghe, viết, nhớ. Đây chưa phải thật sự… nhưng những gì bạn viết sẽ được chấm điểm. Nhờ vậy mình biết mình làm có tốt không. À… là bạn làm có tốt không.',
      fin6: 'Hạ màn! Những gì bạn viết đã được lưu vào bộ nhớ của mình. Đúng vậy! Mình cũng có một cái.',
      c_certif1: 'Trong những cảnh Bek diễn, cô ấy ăn những gì? Hãy viết từng món với «*un*» hoặc «*une*».',
      quipCompOk: 'Cả ba món, đúng mạo từ. Chính xác. Còn cô ấy thì không nói gì: cô ấy là diễn viên mà.',
      c_rep: 'Lời thoại bị xáo hết rồi. Hãy đặt từng từ vào đúng ô của nó, *từ trái sang phải*.',
      repApres1: 'Một bộ phim. Ít ra kịch bản cũng có gu.',
      intro4: 'Giờ cô ấy kể về điều mình thích. Cô ấy nhập vai rất nghiêm túc. Bạn sẽ thấy, màn diễn của cô ấy thật cảm động.',
      fin4: 'Ăn, nhìn, thích: vở kịch dần thành hình. Một kiệt tác thực sự.',
      quipAimePoutine: 'Trong cảnh này, cô ấy mê poutine. Cô ấy dồn cả trái tim vào đó.',
      quipAimeManger: 'Ăn. Đúng là sợi chỉ đỏ của vở kịch.',
      intro3: 'Lần này cô ấy không ăn. Cô ấy nhìn. Một sắc thái tinh tế, mình biết.',
      finSuite: 'Cảnh đầu thành công. Còn nữa.',
      fin3: 'Giờ bạn biết nói mình nhìn gì và ăn gì. Đừng nhầm lẫn hai điều đó. Theo những gì mình hiểu về loài người, đó là hai hành động khác nhau.'
    },
    ht: {
      retour_etape: 'Retounen',
      son: 'Son',
      suite: 'Swivan',
      continuer: 'Kontinye',
      valider: 'Verifye',
      c_mange: 'Manyen mo yo pou tande yo.',
      c_lire: 'Manyen mo yo pou tande yo epi wè sa yo vle di.',
      c_ecrire_part: 'Ranpli mo ki manke yo.',
      c_ecrire: 'Ekri fraz la an fransè.',
      c_image: 'Ou se Bek. Kisa w ap *fè* kounye a?',
      c_audio: 'Koute, apre sa chwazi bon mo yo.',
      reecouter: 'Koute ankò',
      bande_voir: 'Gade mo yo', bande_cacher: 'Kache mo yo', sans_son: 'Mwen pa tande anyen',
      construire_vide: 'Manyen mo yo pou konstwi fraz ou.',
      role_s: 'sijè',
      role_v: 'vèb',
      role_o: 'konpleman',
      genre_m: 'maskilen',
      genre_f: 'fenmen',
      noteE_titre: 'Remak',
      noteE: 'An fransè, vèb la chanje bout li dapre sijè a (an kreyòl, vèb la pa chanje). Apre « je », vèb ki fini an -er yo fini an -e: je mange. Yo pa tande -e sa a.',
      tr_mange: 'Mwen manje.',
      tr_sandwich: 'Mwen manje yon sandwich.',
      tr_poutine: 'Mwen manje yon poutine.',
      tr_parle: 'Mwen pale fransè.',
      sens_je: 'mwen',
      sens_mange: 'manje',
      sens_parle: 'pale',
      sens_un: 'yon (mo maskilen)',
      sens_une: 'yon (mo fenmen)',
      sens_sandwich: 'sandwich',
      sens_poutine: 'poutine (fri, fwomaj an grenn ak sòs)',
      sens_francais: 'lang fransè a',
      quipErreur: ['Prèske. Sa ki, an fransè kou nenpòt ki kote, vle di « non ».', 'Pran tan w. Mwen gen tout pa m.', 'Enteresan. Men non.'],
      astuceClavier: 'Kons\u00e8y: ou ka tape mo yo ak klavye a tou.',
      quipOk: ['Men li.', 'Egzakteman.', 'Pa mal ditou.', 'N ap avanse.'],
      quipUne: 'Yon poutine, se pa « un ». Se gramè ki deside, se pa ou.',
      quipReponse: 'Men repons lan. Pa di pèsonn.',
      quipAccent: 'Prèske! Gade aksan yo.',
      quipSansSon: 'Pa gen son? Men tèks la. Mwen p ap di anyen.',
      cult_titre: 'Èske w te konnen?',
      cult_sandwich: 'Daprè lejand lan, mo « sandwich » soti nan yon konte anglè ki te manje vyann li ant de moso pen pou l pa kite pati kat li a.',
      cult_poutine: 'Poutine fèt ak fri, fwomaj an grenn (ki « kriye » anba dan yo) ak sòs mawon. Li fèt nan Kebèk nan fen ane 1950 yo, e plizyè vil ap diskite sou onè sa a.',
      sens_le: 'atik defini pou mo maskilen (bagay nou ap pale de li a)',
      sens_la: 'atik defini pou mo fi (bagay nou ap pale de li a)',
      sens_pizza: 'pitza',
      tr_sandwichle: 'Mwen manje sandwich lan.',
      tr_poutinela: 'Mwen manje poutine lan.',
      tr_pizzaune: 'Mwen manje yon pitza.',
      tr_pizzala: 'Mwen manje pitza a.',
      noteL_titre: 'Remak',
      noteL: 'An kreyòl, atik la vini apre non an (sandwich la), men an fransè ti mo a vini anvan non an. « un » ak « une »: yon bagay nouvo, youn nan plizyè (tankou « yon »). « le » ak « la »: bagay nou ap pale de li a, sa nou deja konnen (tankou « la » nan « sandwich la »). Maskilen: un → le. Fi: une → la.',
      c_nouveau: 'Yon bagay *nouvo* parèt. Konstwi fraz la.',
      c_connu: 'Se menm bagay la, men kounye a ou *konnen* li. Konstwi fraz la.',
      quipNouveau: 'Yon bagay nouvo parèt: nou di « un » oswa « une ».',
      quipConnu: 'Menm bagay la, kounye a nou konnen l: nou di « le » oswa « la ».',
      quipLe: 'Maskilen, kidonk « le ». Se pa « la ».',
      quipLa: 'Fi, kidonk « la ». Se pa « le ».',
      quipDef: 'Nou ap pale de yon bagay nou deja konnen: « le » oswa « la », se pa « un » oswa « une ».',
      quipIndef: 'Yon bagay nouvo: « un » oswa « une », se pa « le » oswa « la ».',
      quipUne2: 'Fi: « une », se pa « un ». Menm règ ak pi bonè a.',
      quipUn2: 'Maskilen: « un », se pa « une ». Menm règ ak pi bonè a.',
      quipLeSandwich: 'Sandwich lan. Sa l konnen byen anpil kounye a.',
      quipPizza: 'Yon pitza. Omwen pa gen moun ki diskite sou sa a.',
      cult_pizza: 'Mo « pizza » a soti nan lang italyen an. An fransè, li fi: une pizza, la pizza.',
      sens_joue: 'jwe (mwen jwe)',
      tr_regpoutinela: 'Mwen gade poutine lan.',
      tr_regsandwichle: 'Mwen gade sandwich lan.',
      tr_jejoue: 'Mwen jwe.',
      quipRegSandwichLe: 'Menm sandwich lan. Li konnen l kounye a. Men li toujou pa manje l.',
      quipJeJoue: 'Ak « je », vèb la pèdi -r a: jouer → joue. Menm jan ak mange, menm jan ak regarde.',
      reprise: 'N ap kontinye kote nou te rete a. Mwen pa bliye anyen, ou wè.',
      quitter_titre: 'Kite epi kontinye pita?',
      quitter_info: 'Pwogrè w la sove.',
      quitter_oui: 'Kite',
      quitter_non: 'Rete',
      c_dictee: '*Koute*, answit *ekri sa w tande a*. Lis mo a se yon èd: ou pa ka *manyen* li.',
      c_ecoute_ecris: '*Koute*, answit *ekri sa w tande a*.',
      val_bouton: 'Mande pwofesè a valide', val_envoyee: 'Voye ! Yon pwofesè ap tcheke repons ou yo, menm si ou pa la. Yo anrejistre.', val_pas_abonne: 'Opsyon sa a se pou elèv ki pran kou ak yon pwofesè.', val_expire: 'Èd sou entènèt ou a fini. Pwofesè w la ka renouvle l avè w.', val_invite: 'Kreye yon kont pou mande yon validasyon.', val_erreur: 'Sa pa posib kounye a. Repons ou yo anrejistre : eseye ankò yon ti kras pita.',
      rev_offre: 'Anvan tès la, èske ou vle yon *revizyon*? M ap prepare yon rezime sou sa ou aprann yo.', rev_oui: 'Wi, mèsi', rev_non: 'Non, sa bon', rev_titre: 'Revizyon mwen', rev_phrases: 'Fraz pou sonje', rev_regles: 'Sa ou dwe konnen', rev_obs: 'Gade byen! Èske ou wè sa Bek ap manje a? Sa ka enpòtan.', rev_pret: 'Kòmanse tès la', rev_ecoute: 'Touche yon fraz pou tande li.', rev_mode_liste: 'Lis', rev_mode_themes: 'Dapre sijè', rev_themes_aide: 'Chwazi youn oswa plizyè sijè.', ep_avert: 'Anvan w kòmanse: prepare w byen epi asire w ou gen tan pou reponn. Si w kite pandan tès la, repons ki pa valide yo ap konte kòm erè.', quitter_titre_ep: 'Kite tès la?', quitter_info_ep: 'Repons ki pa valide yo ap konte kòm erè, epi y ap note ke w abandone.', sig_lien: 'Siyale yon pwoblèm', sig_type1: 'Repons mwen an ta dwe aksepte', sig_type2: 'Anrejistreman an pa koresponn', sig_message_ph: 'Detay (si w vle)', sig_envoyer: 'Voye', sig_annuler: 'Anile', sig_merci: 'Mèsi! Yon pwofesè pral gade sa.', sig_reserve: 'Siyalman an rezève pou elèv ki gen asistans anliy aktif ak yon pwofesè.', sig_limite: 'Ou deja voye plizyè siyalman jodi a. Eseye ankò demen.', sig_erreur: 'Pa posib pou kounye a. Eseye ankò yon ti kras pita.', ev_intro: 'Ou chwazi ede Bek, donk mwen dwe asire m ou ede l jan sa dwe: m ap evalye kapasite ou. Eseye reponn kesyon k ap vini yo san èd mwen.', ev_100: 'Pa gen yon sèl erè. Okenn! Mwen pa kapab kwè sa… Bek nan bon men!', ev_90: 'Trè byen! Mwen gen konfyans: Bek ka konte sou ou.', ev_80: 'Byen. Mwen satisfè ak travay ou.', ev_60: 'Se pa mal, men li poko ase solid. Mwen sijere w revize {x} anvan w kontinye.', ev_rep: 'Gen twòp erè nan yon sèl seksyon. Mwen mande w repete seksyon {x} anvan w kontinye. Souvni Bek yo frajil: nou pa ka pèmèt nou kraze yo.', ev_bas: 'Li poko ase solid, e mwen pa vle riske souvni Bek yo. Mwen mande w reprann {x} anvan w kontinye.',
      noteG_titre: 'Maskilen ak fenin',
      noteG: 'An fransè, chak non se maskilen oswa fenin, menm bagay yo (kreyòl ayisyen pa fè diferans sa a). Ti mo ki devan an (un, une) chanje tou: “un sandwich” (maskilen), “une poutine” (fenin). Se gramè sèlman, sa pa gen anyen pou wè ak gason oswa fi, e ou pa ka devine l nan sans mo a. Se poutèt sa, aprann chak mo ansanm ak ti mo ki devan l la.',
      c_rappel: 'Ou deja wè fraz sa a. *Konstwi l* de memwa.', c_finale: 'Konplete *bout* vèb la.',
      tr_regfilmle: 'Mwen gade fim nan.', tr_regpizzaune: 'Mwen gade yon pitza.', tr_regpizzala: 'Mwen gade pitza a.', tr_aimemangersandwich: 'Mwen renmen manje yon sandwich.', tr_aimemangerpizza: 'Mwen renmen manje pitza a.', tr_aimeregfilm: 'Mwen renmen gade yon fim.',
      liste_mots: 'Mo ou ka itilize',
      c_aimeq: 'Ou se Bek. Kisa ou *renmen* fè? Ekri yon *fraz konplè*.',
      lec_certif: 'Kounye a, kesyon sou Bek. Pou reponn yo, fò w sonje sa w te aprann sou li. Pa gen anyen pou chwazi: ekri l poukont ou. Mwen pral tcheke repons ou a, epi l ap sove. Ou ka fè erè. Men sa ka gen konsekans pita.',
      quipCompEssai: 'Pa ankò. Bwat vèt yo kòrèk. Korije lòt yo. Yon dènye eseye.',
      quipCompFin: 'Pa fwa sa a. Li manje yon sandwich, yon poutine ak yon pitza. Note.',
      comp_reponse: 'Repons: un sandwich, une poutine, une pizza.',
      lec_libre: 'Kesyon sa a pa gen bon oswa move repons. Yon pwofesè ka li l. Yon lis vèb ka ede, men diksyonè pa w la pi bon toujou: sèvi ak li.',
      c_libre: 'Kounye a, ou menm: kisa ou *renmen* fè? Ekri *yon fraz twa mo*: « *je* » + « *aimer* » + yon *vèb*.',
      libre_trois: 'Sa pa twa mo: je + aime + yon vèb. Korije l, oswa konfime ankò pou kenbe repons ou a.',
      gloss_titre: 'Vèb komen',
      gloss_dico: 'Gen youn ki manke? Chèche l nan pwòp diksyonè ou: se yon trè bon abitid.',
      gloss_liste: [
        'manger — manje',
        'boire — bwè',
        'regarder — gade',
        'jouer — jwe',
        'étudier — etidye',
        'lire — li',
        'écouter — koute',
        'chanter — chante',
        'danser — danse',
        'dormir — dòmi',
        'marcher — mache',
        'dessiner — desine',
        'cuisiner — kwit manje',
        'nager — naje',
        'voyager — vwayaje'
      ],
      passer: 'Sote',
      quipLibre: 'Mèsi. Li sove.',
      copier: 'Kopye',
      copie: 'Kopye!',
      toutCopier: 'Kopye tout',
      recap_titre: 'Repons ou yo',
      lec_defi: 'Yon dènye defi. Pa gen endis. Si w reyisi, sa konte. Si w echwe, sa konte tou.',
      c_defi1: 'Defi (1/2). Men yon vèb. Konjige l ak « *je* », nan *tan prezan*.',
      sens_etudier: 'etidye',
      c_defi2: 'Defi (2/2). Konbine « *étudier* » ak « *aimer* », ak « *je* ». Ekri yon fraz.',
      presqueAccent: 'Aksepte. Men gade aksan yo.',
      presqueApostrophe: 'Aksepte. Men pa bliye apostwòf la.',
      quipEchec: 'Pa fwa sa a. Note. N ap kontinye.',
      tr_aimepizza: 'Mwen renmen pitza.',
      repApres3: 'Mwen renmen pitza. Anfen, yon opinyon fèm.',
      repApres5: 'Rete yon fraz. Ou ka devine kilès la.',
      sens_j: 'mwen (« je » devan yon vwayèl)',
      sens_aime: 'renmen / pito',
      sens_manger: 'manje (enfinitif)',
      sens_regarder: 'gade (enfinitif)',
      sens_jouer: 'jwe (enfinitif)',
      sens_tele: 'tele (kout pou télévision)',
      tr_aimepoutine: 'Mwen renmen poutine.',
      tr_aimemanger: 'Mwen renmen manje.',
      tr_aimetele: 'Mwen renmen gade tele.',
      tr_aimejouer: 'Mwen renmen jwe.',
      tr_aimeregpoutine: 'Mwen renmen gade poutine.',
      tr_aimemangerpoutine: 'Mwen renmen manje poutine.',
      noteJ_titre: 'Remak',
      noteJ: '« je » devan yon vwayèl vin « j’ »: je + aime → j’aime. Apostwòf la pran plas « e » ki disparèt la, epi de mo yo li kòm yon sèl mo. Devan yon konsòn, anyen pa chanje: je mange. Sa rive tou ak lòt ti mo, tankou « le » ak « la ».',
      noteI_titre: 'Remak',
      noteI: 'Apre « aimer », vèb la rete nan enfinitif, se fòm ou jwenn nan diksyonè a. Li fini an -er: mang-er, regard-er, jou-er. Se vèb la san « je ».',
      quipJe: 'Devan « aime », « je » vin « j’ ». Vwayèl yo merite respè.',
      quipInf: 'Apre « j’aime », vèb la rete nan enfinitif: -er, se pa -e.',
      quipApostrophe: 'Prèske! Pa bliye apostwòf la.',
      quipAimeJouer: 'Jwe. Jwe kisa? Li pa di. Yon lòt mistè ankò.',
      quipAimeRegPoutine: 'Gade poutine. N ap retounen sou sa. Toujou kontanplatif.',
      cult_tele: 'Nan Kebèk menm jan ak an Frans, moun di pi souvan « la télé ». Se kout pou « télévision », yon mo fi.',
      sens_regarde: 'gade',
      sens_film: 'fim',
      tr_regarde: 'Mwen gade.',
      tr_film: 'Mwen gade yon fim.',
      tr_regpoutine: 'Mwen gade yon poutine.',
      tr_regsandwich: 'Mwen gade yon sandwich.',
      noteR_titre: 'Remak',
      noteR: 'Yon lòt vèb an -er: je regard-e. Epi nou « regarde » yon bagay dirèkteman: pa gen ti mo ant vèb la ak sa nou gade a.',
      quipFilm: 'Yon fim. Anfen yon bagay ki gen sans.',
      quipRegPoutine: 'Gade yon poutine. Ala… kontanplatif.',
      quipRegSandwich: 'Li gade sandwich lan. Li grangou, men l ap tann. Admirab.',
      quipVerbe: 'Li pa manje. Li gade. Vèb la konte.',
      quipFilmMange: 'Manje yon fim. Orijinal. Men non.',
      quipUn: '« Un film », se pa « une ». Mo a maskilen.',
      cult_film: 'Mo « film » lan soti nan lang anglè a, kote li te vle di yon fèy mens. An fransè, li maskilen: un film.',
      titre: 'Esè Lektè a',
      quitter: 'Kite esè a',
      intro: 'Se responsablite m pou m fòme w byen, pou m pa kraze souvni Bek yo.\nMen, m dwe konfese w yon bagay: mwen pa janm anseye fransè.\nDonk… n ap eseye kèk fraz senp, pou nou wè si w ap sonje yo. Apre sa, m ap ajiste m.\nSa bon? Ou ap swiv mwen? Tout bon.\nMwen mande Bek jwe wòl aktris la, epi mwen telechaje kèk akseswa gratis. Konsa, m espere w ap konprann pi fasil. Aksyon!',
      bande_ordre: 'Mo nan fraz la, an dezòd',
      c_ordre: 'Bek bliye replik li… Mete mo yo *nan lòd*.',
      quipHesite: ['M pa di anyen. M ap admire plafon an.', 'Ou toujou la? M ap tann. Se espesyalite m.'],
      quipPoutine: 'Kou fouchèt apre kou fouchèt. Sa se yon aktris ki angaje.',
      quipSandwich: 'Li sanble li renmen sandwich li a anpil. Trè konvenkan.',
      fin: 'Premye sèn nan reyisi. Kounye a ou kapab di sa w ap manje. Èske sa te mache? Sa te mache! Mwen vle di… natirèlman. Mwen se yon modèl entèlijans avanse, apre tout.',
      intro2: 'Menm aktris, menm apeti. Men koute byen: ti mo ki devan «sandwich» la chanje.',
      fin2: 'Kounye a ou fè diferans ant sa w dekouvri ak sa w deja konnen. Tout bagay sanble ap mache byen. Ouf. Eh, non, pa ouf. M ap kontwole tout bagay.',
      quipLaPoutine: 'Poutine nou te deja wè anvan an: se pou sa gen «la».',
      quipRegPoutineLa: 'Poutine nan. Fwa sa a li jis gade l. Senaryo a mande sa.',
      intro5: 'Tout sèn yo, youn apre lòt. M p ap di anyen. Enfin… prèske anyen.',
      fin5: 'Kat sèn, sis fraz. Pa gen manje ki gaspiye.',
      intro6: 'Dènye sèn. Pesonn pa souflè w replik yo. Gen bagay sèlman yon moun ka fè: koute, ekri, sonje. Se pa vre a ankò… men sa w ekri a ap resevwa nòt. Konsa, m ap konnen si m ap fè bon travay. Enfin… si w ap fè bon travay.',
      fin6: 'Rido tonbe! Sa w ekri a anrejistre nan memwa mwen. Wi non! M gen youn.',
      c_certif1: 'Nan sèn Bek te jwe yo, kisa li manje? Ekri yo ak «*un*» oswa «*une*».',
      quipCompOk: 'Twa yo, ak bon atik la. Egzat. Epi li p ap di anyen: se yon aktris.',
      c_rep: 'Replik la melanje nèt. Mete chak mo nan bwat li, *de goch a dwat*.',
      repApres1: 'Yon fim. Omwen senaryo a gen bon gou.',
      intro4: 'Kounye a li di sa li renmen. Li pran wòl li an seryè. W ap wè, jwe li a touchan.',
      fin4: 'Manje, gade, renmen: pyès la ap pran fòm. Yon vrè chèf-dèv.',
      quipAimePoutine: 'Nan sèn nan, li renmen poutine. Li mete tout kè li ladan l.',
      quipAimeManger: 'Manje. Se vrèman fil kondiktè pyès la.',
      intro3: 'Fwa sa a li pa manje. Li gade. Yon nuans, mwen konnen.',
      finSuite: 'Premye sèn nan reyisi. Gen lòt ankò.',
      fin3: 'Kounye a ou kapab di sa w ap gade ak sa w ap manje. Pa konfonn yo. Se de aksyon diferan, daprè sa m konprann sou moun.'
    },
    tl: {
      retour_etape: 'Bumalik',
      son: 'Tunog',
      suite: 'Susunod',
      continuer: 'Magpatuloy',
      valider: 'Suriin',
      c_mange: 'Pindutin ang mga salita para marinig ang mga ito.',
      c_lire: 'Pindutin ang mga salita para marinig at makita ang kahulugan.',
      c_ecrire_part: 'Kumpletuhin ang mga nawawalang salita.',
      c_ecrire: 'Isulat ang pangungusap sa Pranses.',
      c_image: 'Ikaw si Bek. Ano ang *ginagawa* mo ngayon?',
      c_audio: 'Making ka, tapos piliin ang tamang mga salita.',
      reecouter: 'Pakinggan ulit',
      bande_voir: 'Tingnan ang mga salita', bande_cacher: 'Itago ang mga salita', sans_son: 'Wala akong marinig',
      construire_vide: 'Pindutin ang mga salita para buuin ang pangungusap mo.',
      role_s: 'simuno',
      role_v: 'pandiwa',
      role_o: 'layon',
      genre_m: 'panlalaki',
      genre_f: 'pambabae',
      noteE_titre: 'Paalala',
      noteE: 'Sa Pranses, nagbabago ang dulo ng pandiwa ayon sa gumagawa ng kilos (sa Tagalog, hindi ito nagbabago ayon sa tao). Pagkatapos ng “je”, ang mga pandiwang nagtatapos sa -er ay nagtatapos sa -e: je mange. Hindi naririnig ang -e na ito.',
      tr_mange: 'Kumakain ako.',
      tr_sandwich: 'Kumakain ako ng sandwich.',
      tr_poutine: 'Kumakain ako ng poutine.',
      tr_parle: 'Nagsasalita ako ng Pranses.',
      sens_je: 'ako',
      sens_mange: 'kumain',
      sens_parle: 'magsalita',
      sens_un: 'isang (salitang panlalaki)',
      sens_une: 'isang (salitang pambabae)',
      sens_sandwich: 'sandwich',
      sens_poutine: 'poutine (french fries, cheese curds at gravy)',
      sens_francais: 'ang wikang Pranses',
      quipErreur: ['Malapit na. Na, sa Pranses at saanman, ay nangangahulugang “hindi”.', 'Dahan-dahan lang. Marami akong oras.', 'Kawili-wili. Pero hindi.'],
      astuceClavier: 'Tip: puwede mo ring i-type ang mga salita gamit ang keyboard.',
      quipOk: ['Ayan.', 'Eksakto.', 'Hindi masama.', 'Umuusad na tayo.'],
      quipUne: 'Isang “une” poutine, hindi “un”. Ang gramatika ang nagpapasya, hindi ikaw.',
      quipReponse: 'Narito ang sagot. Huwag mong sabihin kanino man.',
      quipAccent: 'Malapit na! Tingnan ang mga tuldik.',
      quipSansSon: 'Walang tunog? Narito ang teksto. Wala akong sasabihin.',
      cult_titre: 'Alam mo ba?',
      cult_sandwich: 'Ayon sa alamat, ang salitang “sandwich” ay galing sa isang Ingles na konde na kumain ng karne sa pagitan ng dalawang hiwa ng tinapay para hindi iwan ang laro niya ng baraha.',
      cult_poutine: 'Ang poutine ay gawa sa french fries, cheese curds (na “tumitili” sa ngipin) at kayumangging gravy. Isinilang ito sa Quebec noong huling bahagi ng dekada 1950, at maraming bayan ang nag-aagawan sa karangalan.',
      sens_le: 'ang (salitang panlalaki: ang bagay na pinag-uusapan natin)',
      sens_la: 'ang (salitang pambabae: ang bagay na pinag-uusapan natin)',
      sens_pizza: 'pizza',
      tr_sandwichle: 'Kinakain ko ang sandwich.',
      tr_poutinela: 'Kinakain ko ang poutine.',
      tr_pizzaune: 'Kumakain ako ng pizza.',
      tr_pizzala: 'Kinakain ko ang pizza.',
      noteL_titre: 'Tala',
      noteL: 'Sa Pranses, halos laging may maliit na salita (artikulo) sa harap ng pangngalan; wala nito sa Tagalog. “un” at “une”: bago, isa sa marami (parang “isang”). “le” at “la”: ang bagay na pinag-uusapan natin, ang kilala na natin (parang “iyong”). Panlalaki: un → le. Pambabae: une → la.',
      c_nouveau: 'May lumitaw na *bago*. Buuin ang pangungusap.',
      c_connu: 'Iisang bagay iyon, pero *kilala* mo na ito ngayon. Buuin ang pangungusap.',
      quipNouveau: 'May lumitaw na bago: sinasabi natin ang “un” o “une”.',
      quipConnu: 'Iisang bagay, kilala na ngayon: sinasabi natin ang “le” o “la”.',
      quipLe: 'Panlalaki, kaya “le”. Hindi “la”.',
      quipLa: 'Pambabae, kaya “la”. Hindi “le”.',
      quipDef: 'Pinag-uusapan natin ang bagay na kilala na: “le” o “la”, hindi “un” o “une”.',
      quipIndef: 'Bago: “un” o “une”, hindi “le” o “la”.',
      quipUne2: 'Pambabae: “une”, hindi “un”. Parehong tuntunin kanina.',
      quipUn2: 'Panlalaki: “un”, hindi “une”. Parehong tuntunin kanina.',
      quipLeSandwich: 'Ang sandwich. Iyong kilalang-kilala na niya ngayon.',
      quipPizza: 'Isang pizza. Kahit paano, walang nagtatalo tungkol dito.',
      cult_pizza: 'Ang salitang “pizza” ay galing sa Italyano. Sa Pranses, pambabae ito: une pizza, la pizza.',
      sens_joue: 'maglaro (naglalaro ako)',
      tr_regpoutinela: 'Tinitingnan ko ang poutine.',
      tr_regsandwichle: 'Tinitingnan ko ang sandwich.',
      tr_jejoue: 'Naglalaro ako.',
      quipRegSandwichLe: 'Ang parehong sandwich. Kilala na niya ito. Hindi pa rin niya kinakain.',
      quipJeJoue: 'Kapag “je”, nawawala ang -r ng pandiwa: jouer → joue. Tulad ng mange, tulad ng regarde.',
      reprise: 'Ipinagpapatuloy natin kung saan tayo huminto. Wala akong nakalimutan, makikita mo.',
      quitter_titre: 'Aalis muna at magpapatuloy mamaya?',
      quitter_info: 'Nai-save ang progreso mo.',
      quitter_oui: 'Umalis',
      quitter_non: 'Manatili',
      c_dictee: '*Making*, tapos *isulat ang naririnig mo*. Tulong ang listahan ng mga salita: hindi mo ito maaaring *pindutin*.',
      c_ecoute_ecris: '*Making*, tapos *isulat ang naririnig mo*.',
      val_bouton: 'Hilingin sa guro na i-validate', val_envoyee: 'Naipadala na! Susuriin ng guro ang mga sagot mo, kahit wala ka. Nakatago ang mga ito.', val_pas_abonne: 'Para ito sa mga estudyanteng may klase sa isang guro.', val_expire: 'Tapos na ang online na tulong mo. Maaari itong i-renew ng guro mo kasama ka.', val_invite: 'Gumawa ng account para humingi ng validation.', val_erreur: 'Hindi pa ito magawa ngayon. Nakatago ang mga sagot mo: subukan ulit mamaya.',
      rev_offre: 'Bago ang pagsusulit, gusto mo ba ng *rebyu*? Maghahanda ako ng buod ng mga natutuhan mo.', rev_oui: 'Oo, salamat', rev_non: 'Hindi, ayos na', rev_titre: 'Ang aking rebyu', rev_phrases: 'Mga pangungusap na tatandaan', rev_regles: 'Mahalagang malaman', rev_obs: 'Pagmasdan mong mabuti! Napansin mo ba kung ano ang kinakain ni Bek? Maaaring mahalaga ito.', rev_pret: 'Simulan ang pagsusulit', rev_ecoute: 'I-tap ang pangungusap para marinig ito.', rev_mode_liste: 'Listahan', rev_mode_themes: 'Ayon sa paksa', rev_themes_aide: 'Pumili ng isa o higit pang paksa.', ep_avert: 'Bago magsimula: maghanda nang mabuti at siguraduhing may oras kang sumagot. Kung aalis ka habang may pagsusulit, ang mga sagot na hindi pa napapatunayan ay ibibilang na mali.', quitter_titre_ep: 'Aalis sa pagsusulit?', quitter_info_ep: 'Ang mga sagot na hindi pa napapatunayan ay ibibilang na mali, at itatala ang iyong pag-alis.', sig_lien: 'Mag-ulat ng problema', sig_type1: 'Dapat tanggapin ang sagot ko', sig_type2: 'Hindi tugma ang recording', sig_message_ph: 'Mga detalye (opsyonal)', sig_envoyer: 'Ipadala', sig_annuler: 'Kanselahin', sig_merci: 'Salamat! Titingnan ito ng guro.', sig_reserve: 'Ang pag-uulat ay para lamang sa mga estudyanteng may aktibong online na tulong mula sa guro.', sig_limite: 'Marami ka nang naipadalang ulat ngayong araw. Subukan muli bukas.', sig_erreur: 'Hindi posible sa ngayon. Subukan muli mamaya.', ev_intro: 'Pinili mong tulungan si Bek, kaya kailangan kong tiyakin na natutulungan mo siya nang tama: susuriin ko ang iyong mga kakayahan. Subukan mong sagutin ang mga susunod na tanong nang walang tulong ko.', ev_100: 'Walang pagkakamali. Wala talaga! Hindi ako makapaniwala… Nasa mabuting kamay si Bek!', ev_90: 'Napakahusay! Panatag ako: maaasahan ka ni Bek.', ev_80: 'Magaling. Nasisiyahan ako sa gawa mo.', ev_60: 'Hindi masama, pero hindi pa sapat ang tibay. Iminumungkahi kong repasuhin mo ang {x} bago magpatuloy.', ev_rep: 'Napakaraming mali sa iisang seksyon. Hinihiling kong ulitin mo ang seksyon {x} bago magpatuloy. Marupok ang mga alaala ni Bek: hindi natin sila puwedeng sirain.', ev_bas: 'Hindi pa sapat ang tibay, at ayokong ipagsapalaran ang mga alaala ni Bek. Hinihiling kong balikan mo ang {x} bago magpatuloy.',
      noteG_titre: 'Panlalaki at pambabae',
      noteG: 'Sa Pranses, bawat pangngalan ay panlalaki o pambabae, kahit mga bagay (walang ganitong pagkakaiba sa Tagalog). Nagbabago rin ang salitang nasa unahan nito (un, une): “un sandwich” (panlalaki), “une poutine” (pambabae). Tuntunin lang ito ng gramatika, walang kinalaman sa pagiging lalaki o babae, at hindi ito mahuhulaan mula sa kahulugan. Kaya aralin ang bawat salita kasama ng salitang nasa unahan nito.',
      c_rappel: 'Nakita mo na ang pangungusap na ito. *Buuin ito* mula sa alaala.', c_finale: 'Kumpletuhin ang *dulo* ng pandiwa.',
      tr_regfilmle: 'Pinapanood ko ang pelikula.', tr_regpizzaune: 'Tumitingin ako sa isang pizza.', tr_regpizzala: 'Tinitingnan ko ang pizza.', tr_aimemangersandwich: 'Gusto kong kumain ng sandwich.', tr_aimemangerpizza: 'Gusto kong kainin ang pizza.', tr_aimeregfilm: 'Gusto kong manood ng pelikula.',
      liste_mots: 'Mga salitang magagamit mo',
      c_aimeq: 'Ikaw si Bek. Ano ang *gusto* mong gawin? Magsulat ng *buong pangungusap*.',
      lec_certif: 'Ngayon, mga tanong tungkol kay Bek. Para sagutin ang mga ito, kailangan mong alalahanin ang natutunan mo tungkol sa kaniya. Walang pagpipilian: ikaw mismo ang magsulat. Susuriin ko ang sagot mo, at ito ay itatago. Puwede kang magkamali. Pero maaaring may mga epekto ito sa susunod.',
      quipCompEssai: 'Hindi pa. Tama ang mga berdeng kahon. Ayusin ang iba. Isang huling subok.',
      quipCompFin: 'Hindi ngayon. Kumakain siya ng sandwich, poutine at pizza. Naitala na.',
      comp_reponse: 'Sagot: un sandwich, une poutine, une pizza.',
      lec_libre: 'Walang tama o maling sagot dito. Maaaring basahin ito ng isang guro. Makatutulong ang listahan ng mga pandiwa, pero mas maganda ang sarili mong diksyunaryo: gamitin mo ito.',
      c_libre: 'Ngayon, ikaw naman: ano ang *gusto* mong gawin? Magsulat ng *isang pangungusap na may tatlong salita*: “*je*” + “*aimer*” + isang *pandiwa*.',
      libre_trois: 'Hindi iyan tatlong salita: je + aime + isang pandiwa. Ayusin ito, o kumpirmahin muli para manatili ang sagot mo.',
      gloss_titre: 'Karaniwang mga pandiwa',
      gloss_dico: 'May kulang ba? Hanapin ito sa sarili mong diksyunaryo: napakagandang ugali nito.',
      gloss_liste: [
        'manger — kumain',
        'boire — uminom',
        'regarder — tumingin / manood',
        'jouer — maglaro',
        'étudier — mag-aral',
        'lire — bumasa',
        'écouter — making',
        'chanter — kumanta',
        'danser — sumayaw',
        'dormir — matulog',
        'marcher — maglakad',
        'dessiner — gumuhit',
        'cuisiner — magluto',
        'nager — lumangoy',
        'voyager — maglakbay'
      ],
      passer: 'Laktawan',
      quipLibre: 'Salamat. Naitago na.',
      copier: 'Kopyahin',
      copie: 'Nakopya na!',
      toutCopier: 'Kopyahin lahat',
      recap_titre: 'Ang mga sagot mo',
      lec_defi: 'Isang huling hamon. Walang pahiwatig. Kapag nagtagumpay ka, bibilangin. Kapag nabigo ka, bibilangin din.',
      c_defi1: 'Hamon (1/2). Heto ang isang pandiwa. I-conjugate ito gamit ang “*je*”, sa *kasalukuyang panahunan*.',
      sens_etudier: 'mag-aral',
      c_defi2: 'Hamon (2/2). Pagsamahin ang “*étudier*” at “*aimer*”, gamit ang “*je*”. Magsulat ng isang pangungusap.',
      presqueAccent: 'Tinanggap. Pero tingnan ang mga tuldik.',
      presqueApostrophe: 'Tinanggap. Pero huwag kalimutan ang kudlit.',
      quipEchec: 'Hindi ngayon. Naitala na. Tuloy tayo.',
      tr_aimepizza: 'Gusto ko ang pizza.',
      repApres3: 'Gusto ko ang pizza. Sa wakas, isang matatag na opinyon.',
      repApres5: 'Isang pangungusap na lang. Mahuhulaan mo kung alin.',
      sens_j: 'ako (“je” bago ang patinig)',
      sens_aime: 'gusto / mahal',
      sens_manger: 'kumain (anyo sa diksyunaryo)',
      sens_regarder: 'tumingin / manood (anyo sa diksyunaryo)',
      sens_jouer: 'maglaro (anyo sa diksyunaryo)',
      sens_tele: 'TV (maikling anyo ng télévision)',
      tr_aimepoutine: 'Gusto ko ang poutine.',
      tr_aimemanger: 'Gusto kong kumain.',
      tr_aimetele: 'Gusto kong manood ng TV.',
      tr_aimejouer: 'Gusto kong maglaro.',
      tr_aimeregpoutine: 'Gusto kong tumingin sa poutine.',
      tr_aimemangerpoutine: 'Gusto kong kumain ng poutine.',
      noteJ_titre: 'Tala',
      noteJ: 'Ang “je” bago ang patinig ay nagiging “j’”: je + aime → j’aime. Ang apostropo ang pumapalit sa nawalang “e”, at binibigkas na parang isang salita ang dalawa. Bago ang katinig, walang nagbabago: je mange. Nangyayari rin ito sa ibang maiikling salita, tulad ng “le” at “la”.',
      noteI_titre: 'Tala',
      noteI: 'Pagkatapos ng “aimer”, nananatili ang pandiwa sa anyong makikita sa diksyunaryo: ang infinitive. Nagtatapos ito sa -er: mang-er, regard-er, jou-er. Ito ang pandiwa na walang “je”.',
      quipJe: 'Bago ang “aime”, nagiging “j’” ang “je”. Dapat igalang ang mga patinig.',
      quipInf: 'Pagkatapos ng “j’aime”, nananatili ang pandiwa sa anyong nasa diksyunaryo: -er, hindi -e.',
      quipApostrophe: 'Malapit na! Huwag kalimutan ang kudlit.',
      quipAimeJouer: 'Ang maglaro. Ng ano? Hindi niya sinasabi. Isa pang misteryo.',
      quipAimeRegPoutine: 'Ang tumingin sa poutine. Balik na naman tayo rito. Mapagnilay pa rin.',
      cult_tele: 'Sa Quebec at sa France, madalas sabihin ang “la télé”. Maikling anyo ito ng “télévision”, isang salitang pambabae.',
      sens_regarde: 'tumingin / manood',
      sens_film: 'pelikula',
      tr_regarde: 'Tumitingin ako. / Nanonood ako.',
      tr_film: 'Nanonood ako ng pelikula.',
      tr_regpoutine: 'Tinitingnan ko ang isang poutine.',
      tr_regsandwich: 'Tinitingnan ko ang isang sandwich.',
      noteR_titre: 'Tala',
      noteR: 'Isa pang pandiwang -er: je regard-e. At direkta mong “regarde” ang isang bagay: walang ibang salita sa pagitan ng pandiwa at ng tinitingnan. Walang “sa”.',
      quipFilm: 'Isang pelikula. Sa wakas, may matino.',
      quipRegPoutine: 'Tumingin sa poutine. Ang… mapagnilay.',
      quipRegSandwich: 'Tinitingnan niya ang sandwich. Gutom siya, pero naghihintay siya. Kahanga-hanga.',
      quipVerbe: 'Hindi siya kumakain. Tumitingin siya. Mahalaga ang pandiwa.',
      quipFilmMange: 'Kumain ng pelikula. Orihinal. Pero hindi.',
      quipUn: '“Un film”, hindi “une”. Panlalaki ang salita.',
      cult_film: 'Ang salitang “film” ay galing sa Ingles, kung saan tumutukoy ito sa manipis na pelikula o patong. Sa Pranses, panlalaki ito: un film.',
      titre: 'Ang Pagsubok ng Tagabasa',
      quitter: 'Umalis sa pagsubok',
      intro: 'Responsibilidad kong sanayin ka nang mabuti, para hindi masira ang mga alaala ni Bek.\nPero aaminin ko sa iyo: hindi pa ako nakapagturo ng French kahit minsan.\nKaya… susubukan natin ang ilang simpleng pangungusap, para makita kung may maaalala ka. Pagkatapos, aayusin ko ang paraan.\nOkay ba? Nakasunod ka ba? Sige.\nPinagawa ko kay Bek ang papel ng aktres at nag-download ako ng ilang libreng props. Sana mas madali mong maintindihan. Action!',
      bande_ordre: 'Ang mga salita ng pangungusap, magulo ang ayos',
      c_ordre: 'Nakalimutan ni Bek ang linya niya… Ayusin ang mga salita *ayon sa tamang pagkakasunod*.',
      quipHesite: ['Wala akong sinasabi. Hinahangaan ko lang ang kisame.', 'Nandiyan ka pa ba? Naghihintay ako. Espesyalidad ko ito.'],
      quipPoutine: 'Tinidor pagkatapos ng tinidor. Dedikadong aktres talaga.',
      quipSandwich: 'Mukhang gustong-gusto niya ang sandwich niya. Napakakumbinsido.',
      fin: 'Tagumpay ang unang eksena. Kaya mo nang sabihin kung ano ang kinakain mo. Gumana ba? Gumana! Ibig kong sabihin… siyempre. Advanced na AI model kaya ako.',
      intro2: 'Parehong aktres, parehong gutom. Pero makinig nang mabuti: nagbago ang maliit na salita bago ang «sandwich».',
      fin2: 'Kaya mo nang makilala ang bago sa kilala na. Mukhang maayos ang lahat. Hay, salamat. Ay, hindi pala «hay, salamat». Kontrolado ko ang lahat.',
      quipLaPoutine: 'Ang poutine na nakita na natin kanina: kaya may «la».',
      quipRegPoutineLa: 'Ang poutine. Sa pagkakataong ito, tinitingnan lang niya ito. Iyon ang sabi ng script.',
      intro5: 'Lahat ng eksena, magkakasunod. Wala akong sasabihin. Well… halos wala.',
      fin5: 'Apat na eksena, anim na pangungusap. Walang nasayang na pagkain.',
      intro6: 'Huling eksena. Walang magsisilbing prompter ng mga linya mo. May mga bagay na tao lang ang nakakagawa: makinig, sumulat, tumanda sa alaala. Hindi pa ito ang totoo… pero bibigyan ng marka ang isusulat mo. Para malaman ko kung maayos ang trabaho ko. Ibig kong sabihin… kung maayos ang trabaho mo.',
      fin6: 'Tapos na ang palabas! Nakatabi sa memorya ko ang isinulat mo. Oo nga! Mayroon ako niyan.',
      c_certif1: 'Sa mga eksenang ginampanan ni Bek, ano ang kinakain niya? Isulat ang bawat isa gamit ang «*un*» o «*une*».',
      quipCompOk: 'Tatlo, tama ang artikulo. Eksakto. At wala siyang sinasabi: aktres siya.',
      c_rep: 'Nagulo ang linya. Ilagay ang bawat salita sa kahon nito, *mula kaliwa pakanan*.',
      repApres1: 'Isang pelikula. Hindi bababa sa, may magandang panlasa ang script.',
      intro4: 'Ngayon, sasabihin niya kung ano ang gusto niya. Sineseryoso niya ang papel. Makikita mo, nakaaantig ang pag-arte niya.',
      fin4: 'Kumain, tumingin, magustuhan: nabubuo na ang dula. Isang tunay na obra maestra.',
      quipAimePoutine: 'Sa eksena, mahal niya ang poutine. Buong puso ang ibinibigay niya.',
      quipAimeManger: 'Kumain. Talagang pangunahing tema ng dula.',
      intro3: 'Ngayon, hindi siya kumakain. Tumitingin siya. Banayad na pagkakaiba, alam ko.',
      finSuite: 'Tagumpay ang unang eksena. Marami pang susunod.',
      fin3: 'Kaya mo nang sabihin kung ano ang tinitingnan mo at kung ano ang kinakain mo. Huwag mong paghaluin. Magkaibang kilos ang mga iyon, ayon sa pagkakaintindi ko sa mga tao.'
    },
    id: {
      retour_etape: 'Kembali',
      son: 'Suara',
      suite: 'Lanjut',
      continuer: 'Lanjut',
      valider: 'Periksa',
      c_mange: 'Sentuh kata-katanya untuk mendengarnya.',
      c_lire: 'Sentuh kata-katanya untuk mendengar dan melihat artinya.',
      c_ecrire_part: 'Lengkapi kata yang hilang.',
      c_ecrire: 'Tulis kalimatnya dalam bahasa Prancis.',
      c_image: 'Kamu adalah Bek. Apa yang kamu *lakukan* sekarang?',
      c_audio: 'Dengarkan, lalu pilih kata yang tepat.',
      reecouter: 'Dengarkan lagi',
      bande_voir: 'Lihat kata-kata', bande_cacher: 'Sembunyikan kata-kata', sans_son: 'Aku tidak mendengar apa-apa',
      construire_vide: 'Sentuh kata-katanya untuk menyusun kalimatmu.',
      role_s: 'subjek',
      role_v: 'verba',
      role_o: 'objek',
      genre_m: 'maskulin',
      genre_f: 'feminin',
      noteE_titre: 'Catatan',
      noteE: 'Dalam bahasa Prancis, akhiran kata kerja berubah menurut subjeknya (dalam bahasa Indonesia tidak). Setelah “je”, kata kerja berakhiran -er berakhir dengan -e: je mange. Bunyi -e ini tidak terdengar.',
      tr_mange: 'Aku makan.',
      tr_sandwich: 'Aku makan sandwich.',
      tr_poutine: 'Aku makan poutine.',
      tr_parle: 'Aku berbicara bahasa Prancis.',
      sens_je: 'aku',
      sens_mange: 'makan',
      sens_parle: 'berbicara',
      sens_un: 'sebuah (kata maskulin)',
      sens_une: 'sebuah (kata feminin)',
      sens_sandwich: 'sandwich',
      sens_poutine: 'poutine (kentang goreng, keju butiran, dan saus)',
      sens_francais: 'bahasa Prancis',
      quipErreur: ['Hampir. Yang, dalam bahasa Prancis maupun bahasa lain, artinya “bukan”.', 'Santai saja. Aku punya banyak waktu.', 'Menarik. Tapi bukan.'],
      astuceClavier: 'Tips: kamu juga bisa mengetik kata-katanya dengan keyboard.',
      quipOk: ['Nah itu dia.', 'Tepat.', 'Lumayan juga.', 'Kita maju.'],
      quipUne: 'Sebuah “une” poutine, bukan “un”. Tata bahasa yang menentukan, bukan kamu.',
      quipReponse: 'Ini jawabannya. Jangan bilang siapa-siapa.',
      quipAccent: 'Hampir! Lihat tanda aksennya.',
      quipSansSon: 'Tidak ada suara? Ini tulisannya. Aku tidak akan bilang apa-apa.',
      cult_titre: 'Tahukah kamu?',
      cult_sandwich: 'Menurut legenda, kata “sandwich” berasal dari seorang earl Inggris yang makan daging di antara dua potong roti agar tidak meninggalkan permainan kartunya.',
      cult_poutine: 'Poutine terdiri dari kentang goreng, keju butiran (yang “berdecit” di gigi), dan saus cokelat. Makanan ini lahir di Quebec pada akhir 1950-an, dan beberapa kota berebut kehormatan itu.',
      sens_le: 'artikel tentu (kata maskulin: hal yang sedang kita bicarakan)',
      sens_la: 'artikel tentu (kata feminin: hal yang sedang kita bicarakan)',
      sens_pizza: 'pizza',
      tr_sandwichle: 'Aku makan sandwich itu.',
      tr_poutinela: 'Aku makan poutine itu.',
      tr_pizzaune: 'Aku makan sebuah pizza.',
      tr_pizzala: 'Aku makan pizza itu.',
      noteL_titre: 'Catatan',
      noteL: 'Dalam bahasa Prancis, kata benda hampir selalu didahului kata kecil (artikel), sedangkan bahasa Indonesia tidak punya. “un” dan “une”: sesuatu yang baru, satu di antara banyak (mirip “sebuah”). “le” dan “la”: hal yang sedang kita bicarakan, yang sudah kita kenal (mirip “itu”). Maskulin: un → le. Feminin: une → la.',
      c_nouveau: 'Sesuatu yang *baru* muncul. Susunlah kalimatnya.',
      c_connu: 'Itu hal yang sama, tetapi sekarang kamu sudah *mengenalnya*. Susunlah kalimatnya.',
      quipNouveau: 'Sesuatu yang baru muncul: kita bilang “un” atau “une”.',
      quipConnu: 'Hal yang sama, sekarang sudah dikenal: kita bilang “le” atau “la”.',
      quipLe: 'Maskulin, jadi “le”. Bukan “la”.',
      quipLa: 'Feminin, jadi “la”. Bukan “le”.',
      quipDef: 'Kita membicarakan sesuatu yang sudah dikenal: “le” atau “la”, bukan “un” atau “une”.',
      quipIndef: 'Sesuatu yang baru: “un” atau “une”, bukan “le” atau “la”.',
      quipUne2: 'Feminin: “une”, bukan “un”. Aturannya sama seperti tadi.',
      quipUn2: 'Maskulin: “un”, bukan “une”. Aturannya sama seperti tadi.',
      quipLeSandwich: 'Sandwich itu. Yang sekarang sudah sangat dia kenal.',
      quipPizza: 'Sebuah pizza. Setidaknya yang ini tidak ada yang memperdebatkan.',
      cult_pizza: 'Kata “pizza” berasal dari bahasa Italia. Dalam bahasa Prancis, kata ini feminin: une pizza, la pizza.',
      sens_joue: 'bermain (aku bermain)',
      tr_regpoutinela: 'Aku melihat poutine itu.',
      tr_regsandwichle: 'Aku melihat sandwich itu.',
      tr_jejoue: 'Aku bermain.',
      quipRegSandwichLe: 'Sandwich yang sama. Dia sudah mengenalnya. Tapi tetap tidak dimakan.',
      quipJeJoue: 'Dengan “je”, kata kerja kehilangan -r: jouer → joue. Seperti mange, seperti regarde.',
      reprise: 'Kita lanjutkan dari tempat kita berhenti. Aku tidak lupa apa pun, lihat saja.',
      quitter_titre: 'Keluar dan lanjutkan nanti?',
      quitter_info: 'Kemajuanmu tersimpan.',
      quitter_oui: 'Keluar',
      quitter_non: 'Tetap di sini',
      c_dictee: '*Dengarkan*, lalu *tulis apa yang kamu dengar*. Daftar kata adalah bantuan: kamu tidak bisa *menyentuhnya*.',
      c_ecoute_ecris: '*Dengarkan*, lalu *tulis apa yang kamu dengar*.',
      val_bouton: 'Minta guru memvalidasi', val_envoyee: 'Terkirim! Seorang guru akan memeriksa jawabanmu, meskipun kamu tidak ada. Jawabanmu sudah tersimpan.', val_pas_abonne: 'Fitur ini untuk siswa yang belajar bersama seorang guru.', val_expire: 'Masa bantuan daringmu sudah berakhir. Gurumu bisa memperpanjangnya bersamamu.', val_invite: 'Buat akun dulu untuk meminta validasi.', val_erreur: 'Belum bisa sekarang. Jawabanmu tersimpan: coba lagi sebentar lagi.',
      rev_offre: 'Sebelum ujian, mau *mengulang* dulu? Aku siapkan ringkasan dari yang sudah kamu pelajari.', rev_oui: 'Ya, terima kasih', rev_non: 'Tidak, sudah siap', rev_titre: 'Rangkuman belajarku', rev_phrases: 'Kalimat yang perlu diingat', rev_regles: 'Yang perlu diketahui', rev_obs: 'Perhatikan baik-baik! Apakah kamu melihat apa yang Bek makan? Itu bisa penting.', rev_pret: 'Mulai ujian', rev_ecoute: 'Ketuk kalimat untuk mendengarnya.', rev_mode_liste: 'Daftar', rev_mode_themes: 'Per topik', rev_themes_aide: 'Pilih satu topik atau lebih.', ep_avert: 'Sebelum mulai: bersiaplah dengan baik dan pastikan kamu punya waktu untuk menjawab. Jika keluar saat ujian, jawaban yang belum divalidasi akan dihitung salah.', quitter_titre_ep: 'Keluar dari ujian?', quitter_info_ep: 'Jawaban yang belum divalidasi akan dihitung salah, dan kepergianmu akan dicatat.', sig_lien: 'Laporkan masalah', sig_type1: 'Jawabanku seharusnya diterima', sig_type2: 'Rekamannya tidak sesuai', sig_message_ph: 'Keterangan (opsional)', sig_envoyer: 'Kirim', sig_annuler: 'Batal', sig_merci: 'Terima kasih! Guru akan memeriksanya.', sig_reserve: 'Pelaporan hanya untuk siswa yang memiliki bantuan daring aktif dengan seorang guru.', sig_limite: 'Kamu sudah mengirim beberapa laporan hari ini. Coba lagi besok.', sig_erreur: 'Belum bisa saat ini. Coba lagi nanti.', ev_intro: 'Kamu memilih untuk membantu Bek, jadi aku harus memastikan kamu membantunya dengan benar: aku akan menilai kemampuanmu. Coba jawab pertanyaan berikut tanpa bantuanku.', ev_100: 'Tidak ada kesalahan sama sekali! Aku hampir tidak percaya… Bek ada di tangan yang sangat baik!', ev_90: 'Bagus sekali! Aku yakin: Bek bisa mengandalkanmu.', ev_80: 'Bagus. Aku puas dengan hasilmu.', ev_60: 'Lumayan, tetapi belum cukup kuat. Aku sarankan kamu mengulang {x} sebelum melanjutkan.', ev_rep: 'Terlalu banyak kesalahan dalam satu bagian. Aku minta kamu mengulang bagian {x} sebelum melanjutkan. Ingatan Bek rapuh: kita tidak boleh merusaknya.', ev_bas: 'Belum cukup kuat, dan aku tidak mau mengambil risiko dengan ingatan Bek. Aku minta kamu mempelajari ulang {x} sebelum melanjutkan.',
      noteG_titre: 'Maskulin dan feminin',
      noteG: 'Dalam bahasa Prancis, setiap kata benda adalah maskulin atau feminin, bahkan untuk benda mati (bahasa Indonesia tidak membedakannya). Kata di depannya (un, une) ikut berubah: “un sandwich” (maskulin), “une poutine” (feminin). Ini hanya aturan tata bahasa, tidak ada hubungannya dengan laki-laki atau perempuan, dan tidak bisa ditebak dari artinya. Jadi pelajari setiap kata bersama kata di depannya.',
      c_rappel: 'Kamu sudah pernah melihat kalimat ini. *Susunlah* dari ingatan.', c_finale: 'Lengkapi *akhiran* kata kerjanya.',
      tr_regfilmle: 'Aku menonton film itu.', tr_regpizzaune: 'Aku melihat sebuah pizza.', tr_regpizzala: 'Aku melihat pizza itu.', tr_aimemangersandwich: 'Aku suka makan sebuah sandwich.', tr_aimemangerpizza: 'Aku suka makan pizza itu.', tr_aimeregfilm: 'Aku suka menonton sebuah film.',
      liste_mots: 'Kata yang boleh kamu pakai',
      c_aimeq: 'Kamu adalah Bek. Apa yang *kamu suka* lakukan? Tulis sebuah *kalimat lengkap*.',
      lec_certif: 'Sekarang, pertanyaan tentang Bek. Untuk menjawabnya, kamu harus mengingat apa yang sudah kamu pelajari tentang dia. Tidak ada pilihan: tulis sendiri. Aku akan memeriksa jawabanmu, dan jawaban itu akan disimpan. Kamu bisa salah. Tapi itu mungkin berakibat nanti.',
      quipCompEssai: 'Belum. Kotak hijau sudah benar. Perbaiki yang lain. Satu kesempatan terakhir.',
      quipCompFin: 'Kali ini belum. Dia makan sandwich, poutine, dan pizza. Sudah dicatat.',
      comp_reponse: 'Jawaban: un sandwich, une poutine, une pizza.',
      lec_libre: 'Yang ini tidak punya jawaban benar atau salah. Mungkin seorang guru akan membacanya. Daftar kata kerja bisa membantu, tapi kamusmu sendiri lebih baik lagi: pakailah.',
      c_libre: 'Sekarang, giliranmu: apa yang *kamu suka* lakukan? Tulis *satu kalimat tiga kata*: “*je*” + “*aimer*” + sebuah *kata kerja*.',
      libre_trois: 'Itu bukan tiga kata: je + aime + sebuah kata kerja. Perbaiki, atau konfirmasi lagi untuk menyimpan jawabanmu.',
      gloss_titre: 'Kata kerja umum',
      gloss_dico: 'Ada yang kurang? Cari di kamusmu sendiri: itu kebiasaan yang sangat bagus.',
      gloss_liste: [
        'manger — makan',
        'boire — minum',
        'regarder — melihat / menonton',
        'jouer — bermain',
        'étudier — belajar',
        'lire — membaca',
        'écouter — mendengarkan',
        'chanter — bernyanyi',
        'danser — menari',
        'dormir — tidur',
        'marcher — berjalan',
        'dessiner — menggambar',
        'cuisiner — memasak',
        'nager — berenang',
        'voyager — bepergian'
      ],
      passer: 'Lewati',
      quipLibre: 'Terima kasih. Sudah tersimpan.',
      copier: 'Salin',
      copie: 'Tersalin!',
      toutCopier: 'Salin semua',
      recap_titre: 'Jawabanmu',
      lec_defi: 'Satu tantangan terakhir. Tanpa petunjuk. Kalau kamu berhasil, itu dihitung. Kalau gagal, itu juga dihitung.',
      c_defi1: 'Tantangan (1/2). Ini sebuah kata kerja. Konjugasikan dengan “*je*”, dalam *kala kini*.',
      sens_etudier: 'belajar',
      c_defi2: 'Tantangan (2/2). Gabungkan “*étudier*” dengan “*aimer*”, dengan “*je*”. Tulis sebuah kalimat.',
      presqueAccent: 'Diterima. Tapi perhatikan tanda aksennya.',
      presqueApostrophe: 'Diterima. Tapi jangan lupa apostrofnya.',
      quipEchec: 'Kali ini belum. Sudah dicatat. Lanjut.',
      tr_aimepizza: 'Aku suka pizza.',
      repApres3: 'Aku suka pizza. Akhirnya, pendapat yang tegas.',
      repApres5: 'Tinggal satu kalimat. Kamu bisa menebak yang mana.',
      sens_j: 'aku (“je” sebelum huruf vokal)',
      sens_aime: 'suka / cinta',
      sens_manger: 'makan (bentuk di kamus)',
      sens_regarder: 'melihat / menonton (bentuk di kamus)',
      sens_jouer: 'bermain (bentuk di kamus)',
      sens_tele: 'TV (singkatan dari télévision)',
      tr_aimepoutine: 'Aku suka poutine.',
      tr_aimemanger: 'Aku suka makan.',
      tr_aimetele: 'Aku suka menonton TV.',
      tr_aimejouer: 'Aku suka bermain.',
      tr_aimeregpoutine: 'Aku suka memandangi poutine.',
      tr_aimemangerpoutine: 'Aku suka makan poutine.',
      noteJ_titre: 'Catatan',
      noteJ: '“je” sebelum huruf vokal menjadi “j’”: je + aime → j’aime. Apostrof menggantikan huruf “e” yang hilang, dan kedua kata diucapkan seperti satu kata. Sebelum konsonan tidak ada yang berubah: je mange. Hal ini juga terjadi pada kata pendek lain, seperti “le” dan “la”.',
      noteI_titre: 'Catatan',
      noteI: 'Setelah “aimer”, kata kerja tetap dalam bentuk yang ada di kamus: infinitif. Berakhiran -er: mang-er, regard-er, jou-er. Itu kata kerja tanpa “je”.',
      quipJe: 'Sebelum “aime”, “je” menjadi “j’”. Huruf vokal pantas dihormati.',
      quipInf: 'Setelah “j’aime”, kata kerja tetap seperti di kamus: -er, bukan -e.',
      quipApostrophe: 'Hampir! Jangan lupa apostrofnya.',
      quipAimeJouer: 'Bermain. Main apa? Dia tidak bilang. Satu misteri lagi.',
      quipAimeRegPoutine: 'Memandangi poutine. Kita kembali ke sini. Masih penuh renungan.',
      cult_tele: 'Di Québec maupun di Prancis, orang lebih sering bilang “la télé”. Itu singkatan dari “télévision”, kata feminin.',
      sens_regarde: 'melihat / menonton',
      sens_film: 'film',
      tr_regarde: 'Aku melihat. / Aku menonton.',
      tr_film: 'Aku menonton sebuah film.',
      tr_regpoutine: 'Aku melihat sebuah poutine.',
      tr_regsandwich: 'Aku melihat sebuah sandwich.',
      noteR_titre: 'Catatan',
      noteR: 'Satu lagi kata kerja -er: je regard-e. Dan kita “regarde” sesuatu secara langsung: tidak ada kata lain di antara kata kerja dan apa yang dilihat. Tidak ada “pada”.',
      quipFilm: 'Sebuah film. Akhirnya, sesuatu yang masuk akal.',
      quipRegPoutine: 'Memandangi poutine. Betapa… penuh renungan.',
      quipRegSandwich: 'Dia memandangi sandwich itu. Dia lapar, tapi dia menunggu. Mengagumkan.',
      quipVerbe: 'Dia tidak makan. Dia melihat. Kata kerjanya penting.',
      quipFilmMange: 'Makan sebuah film. Orisinal. Tapi tidak.',
      quipUn: '“Un film”, bukan “une”. Kata ini maskulin.',
      cult_film: 'Kata “film” berasal dari bahasa Inggris, yang artinya lapisan tipis. Dalam bahasa Prancis, kata ini maskulin: un film.',
      titre: 'Uji Coba si Pembaca',
      quitter: 'Keluar dari uji coba',
      intro: 'Tanggung jawabku adalah melatihmu dengan baik, supaya kenangan Bek tidak rusak.\nTapi aku harus jujur: aku belum pernah mengajar bahasa Prancis.\nJadi… kita coba beberapa kalimat sederhana dulu, lihat apakah kamu ingat. Setelah itu aku akan menyesuaikan.\nOke? Kamu ikut? Bagus.\nAku sudah minta Bek jadi aktris dan mengunduh beberapa properti gratis. Dengan begitu, semoga kamu lebih mudah paham. Action!',
      bande_ordre: 'Kata-kata dalam kalimat, tersusun acak',
      c_ordre: 'Bek lupa dialognya… Susun kata-kata *dengan urutan yang benar*.',
      quipHesite: ['Aku tidak bilang apa-apa. Cuma mengagumi langit-langit.', 'Masih di situ? Aku menunggu. Itu keahlianku.'],
      quipPoutine: 'Suap demi suap. Itu baru aktris yang total.',
      quipSandwich: 'Kelihatannya dia menikmati sandwich-nya. Meyakinkan sekali.',
      fin: 'Adegan pertama berhasil. Sekarang kamu bisa bilang apa yang kamu makan. Berhasil? Berhasil! Maksudku… ya jelas. Aku kan model kecerdasan canggih.',
      intro2: 'Aktris yang sama, nafsu makan yang sama. Tapi dengar baik-baik: kata kecil sebelum «sandwich» berubah.',
      fin2: 'Sekarang kamu bisa membedakan hal yang baru ditemukan dengan yang sudah dikenal. Semuanya tampak lancar. Fiuh. Eh, bukan «fiuh». Semua terkendali.',
      quipLaPoutine: 'Poutine yang tadi sudah kita lihat: makanya «la».',
      quipRegPoutineLa: 'Poutine-nya. Kali ini dia cuma melihatnya. Skenarionya meminta begitu.',
      intro5: 'Semua adegan, berturut-turut. Aku tidak akan bilang apa-apa. Yah… hampir.',
      fin5: 'Empat adegan, enam kalimat. Tidak ada makanan yang terbuang.',
      intro6: 'Adegan terakhir. Tidak ada yang membisikkan dialognya. Ada hal yang hanya bisa dilakukan manusia: mendengar, menulis, mengingat. Ini belum yang sebenarnya… tapi apa yang kamu tulis akan dinilai. Dengan begitu aku tahu apakah pekerjaanku bagus. Maksudku… apakah pekerjaanmu bagus.',
      fin6: 'Tirai turun! Apa yang kamu tulis tersimpan di memoriku. Betul! Aku punya.',
      c_certif1: 'Di adegan-adegan yang diperankan Bek, dia makan apa? Tulis masing-masing dengan «*un*» atau «*une*».',
      quipCompOk: 'Ketiganya, dengan artikel yang benar. Tepat. Dan dia tidak bilang apa-apa: dia aktris.',
      c_rep: 'Dialognya teraduk semua. Taruh tiap kata di kotaknya, *dari kiri ke kanan*.',
      repApres1: 'Sebuah film. Setidaknya skenarionya punya selera.',
      intro4: 'Sekarang dia bercerita apa yang dia suka. Dia menjalani perannya dengan sangat serius. Kamu akan lihat, aktingnya menyentuh.',
      fin4: 'Makan, melihat, menyukai: lakonnya mulai terbentuk. Benar-benar mahakarya.',
      quipAimePoutine: 'Di adegan ini, dia suka sekali poutine. Dia memberikan seluruh hatinya.',
      quipAimeManger: 'Makan. Benang merah yang nyata dalam lakon ini.',
      intro3: 'Kali ini dia tidak makan. Dia melihat. Nuansa yang halus, aku tahu.',
      finSuite: 'Adegan pertama berhasil. Masih ada lagi.',
      fin3: 'Sekarang kamu bisa bilang apa yang kamu lihat dan apa yang kamu makan. Jangan dicampur. Itu dua tindakan berbeda, sejauh yang kupahami tentang manusia.'
    },
    nl: {
      retour_etape: 'Terug',
      son: 'Geluid',
      suite: 'Volgende',
      continuer: 'Verder',
      valider: 'Controleren',
      c_mange: 'Tik op de woorden om ze te horen.',
      c_lire: 'Tik op de woorden om ze te horen en hun betekenis te zien.',
      c_ecrire_part: 'Vul de ontbrekende woorden in.',
      c_ecrire: 'Schrijf de zin in het Frans.',
      c_image: 'Jij bent Bek. Wat *doe* je nu?',
      c_audio: 'Luister en kies de juiste woorden.',
      reecouter: 'Opnieuw luisteren',
      bande_voir: 'Toon de woorden', bande_cacher: 'Verberg de woorden', sans_son: 'Ik hoor niets',
      construire_vide: 'Tik op de woorden om je zin te maken.',
      role_s: 'onderwerp',
      role_v: 'werkwoord',
      role_o: 'object',
      genre_m: 'mannelijk',
      genre_f: 'vrouwelijk',
      noteE_titre: 'Opmerking',
      noteE: 'Na “je” eindigen werkwoorden op -er op -e. Die -e hoor je niet.',
      tr_mange: 'Ik eet.',
      tr_sandwich: 'Ik eet een sandwich.',
      tr_poutine: 'Ik eet een poutine.',
      tr_parle: 'Ik spreek Frans.',
      sens_je: 'ik',
      sens_mange: 'eten',
      sens_parle: 'spreken',
      sens_un: 'een (mannelijk woord)',
      sens_une: 'een (vrouwelijk woord)',
      sens_sandwich: 'sandwich',
      sens_poutine: 'poutine (friet, kaaskruim en jus)',
      sens_francais: 'de Franse taal',
      quipErreur: ['Bijna. Wat in het Frans, net als overal, “nee” betekent.', 'Neem je tijd. Ik heb al de mijne.', 'Interessant. Maar nee.'],
      astuceClavier: 'Tip: je kunt de woorden ook met het toetsenbord typen.',
      quipOk: ['Zo.', 'Precies.', 'Niet slecht.', 'We schieten op.'],
      quipUne: 'Een “une” poutine, geen “un”. De grammatica beslist, niet jij.',
      quipReponse: 'Hier is het antwoord. Vertel het aan niemand.',
      quipAccent: 'Bijna! Kijk naar de accenten.',
      quipSansSon: 'Geen geluid? Hier is de tekst. Ik zeg niets.',
      cult_titre: 'Wist je dat?',
      cult_sandwich: 'Volgens de legende komt het woord “sandwich” van een Engelse graaf die zijn vlees tussen twee sneetjes brood at om zijn kaartspel niet te hoeven verlaten.',
      cult_poutine: 'Poutine bestaat uit friet, kaaskruim (dat “piept” tussen je tanden) en bruine jus. Het ontstond eind jaren 1950 in Quebec, en meerdere dorpen betwisten die eer.',
      sens_le: 'de/het (mannelijk woord: waar we het over hebben)',
      sens_la: 'de/het (vrouwelijk woord: waar we het over hebben)',
      sens_pizza: 'pizza',
      tr_sandwichle: 'Ik eet de sandwich.',
      tr_poutinela: 'Ik eet de poutine.',
      tr_pizzaune: 'Ik eet een pizza.',
      tr_pizzala: 'Ik eet de pizza.',
      noteL_titre: 'Opmerking',
      noteL: '“un” en “une” werken als “een”: iets nieuws, één uit meerdere. “le” en “la” werken als “de” en “het”: waar we het over hebben, datgene wat we al kennen. Het Frans heeft geen onzijdig: alleen mannelijk (un → le) en vrouwelijk (une → la).',
      c_nouveau: 'Er verschijnt iets *nieuws*. Bouw de zin.',
      c_connu: 'Het is hetzelfde ding, maar nu *ken* je het. Bouw de zin.',
      quipNouveau: 'Er verschijnt iets nieuws: we zeggen “un” of “une”.',
      quipConnu: 'Hetzelfde ding, nu bekend: we zeggen “le” of “la”.',
      quipLe: 'Mannelijk, dus “le”. Niet “la”.',
      quipLa: 'Vrouwelijk, dus “la”. Niet “le”.',
      quipDef: 'We hebben het over iets wat we al kennen: “le” of “la”, niet “un” of “une”.',
      quipIndef: 'Iets nieuws: “un” of “une”, niet “le” of “la”.',
      quipUne2: 'Vrouwelijk: “une”, niet “un”. Dezelfde regel als daarnet.',
      quipUn2: 'Mannelijk: “un”, niet “une”. Dezelfde regel als daarnet.',
      quipLeSandwich: 'De sandwich. Degene die ze inmiddels door en door kent.',
      quipPizza: 'Een pizza. Over deze is tenminste niemand het oneens.',
      cult_pizza: 'Het woord “pizza” komt uit het Italiaans. In het Frans is het vrouwelijk: une pizza, la pizza.',
      sens_joue: 'spelen (ik speel)',
      tr_regpoutinela: 'Ik kijk naar de poutine.',
      tr_regsandwichle: 'Ik kijk naar de sandwich.',
      tr_jejoue: 'Ik speel.',
      quipRegSandwichLe: 'Dezelfde sandwich. Ze kent hem inmiddels. Ze eet hem nog steeds niet.',
      quipJeJoue: 'Bij “je” verliest het werkwoord zijn -r: jouer → joue. Net als mange, net als regarde.',
      reprise: 'We gaan verder waar we gebleven waren. Ik ben niets vergeten, zie je wel.',
      quitter_titre: 'Stoppen en later verdergaan?',
      quitter_info: 'Je voortgang is bewaard.',
      quitter_oui: 'Stoppen',
      quitter_non: 'Blijven',
      c_dictee: '*Luister*, en *schrijf op wat je hoort*. De woordenlijst is een hulpmiddel: je kunt er niet op *tikken*.',
      c_ecoute_ecris: '*Luister*, en *schrijf op wat je hoort*.',
      val_bouton: 'Vraag een leraar om te valideren', val_envoyee: 'Verstuurd! Een leraar kijkt je antwoorden na, ook als je er niet bent. Ze zijn bewaard.', val_pas_abonne: 'Deze optie is voor leerlingen die les volgen bij een leraar.', val_expire: 'Je online begeleiding is afgelopen. Je leraar kan die met jou verlengen.', val_invite: 'Maak een account aan om een validatie te vragen.', val_erreur: 'Nu niet mogelijk. Je antwoorden zijn bewaard: probeer het straks opnieuw.',
      rev_offre: 'Wil je vóór de toets eerst een *herhaling*? Ik maak een samenvatting van wat je geleerd hebt.', rev_oui: 'Ja, graag', rev_non: 'Nee, het gaat wel', rev_titre: 'Mijn herhaling', rev_phrases: 'Zinnen om te onthouden', rev_regles: 'Goed om te weten', rev_obs: 'Kijk goed! Heb je gezien wat Bek eet? Dat kan belangrijk zijn.', rev_pret: 'Begin de toets', rev_ecoute: 'Tik op een zin om hem te horen.', rev_mode_liste: 'Lijst', rev_mode_themes: 'Per onderwerp', rev_themes_aide: 'Kies een of meer onderwerpen.', ep_avert: 'Voor je begint: bereid je goed voor en zorg dat je tijd hebt om te antwoorden. Als je tijdens de toets stopt, tellen de niet-bevestigde antwoorden als fout.', quitter_titre_ep: 'De toets verlaten?', quitter_info_ep: 'Niet-bevestigde antwoorden tellen als fout en je stoppen wordt genoteerd.', sig_lien: 'Een probleem melden', sig_type1: 'Mijn antwoord zou goed gerekend moeten worden', sig_type2: 'De opname komt niet overeen', sig_message_ph: 'Toelichting (optioneel)', sig_envoyer: 'Versturen', sig_annuler: 'Annuleren', sig_merci: 'Bedankt! Een leraar kijkt ernaar.', sig_reserve: 'Melden is alleen voor leerlingen met actieve online begeleiding van een leraar.', sig_limite: 'Je hebt vandaag al meerdere meldingen verstuurd. Probeer het morgen opnieuw.', sig_erreur: 'Nu niet mogelijk. Probeer het later nog eens.', ev_intro: 'Je hebt ervoor gekozen Bek te helpen, dus ik moet er zeker van zijn dat je haar goed helpt: ik ga je vaardigheden beoordelen. Probeer de volgende vragen zonder mijn hulp te beantwoorden.', ev_100: 'Geen enkele fout! Echt geen! Ik kan het bijna niet geloven… Bek is in goede handen!', ev_90: 'Heel goed! Ik heb vertrouwen: Bek kan op je rekenen.', ev_80: 'Goed. Ik ben tevreden over je werk.', ev_60: 'Niet slecht, maar nog niet stevig genoeg. Ik raad je aan {x} te herhalen voordat je verdergaat.', ev_rep: 'Er zijn te veel fouten in dezelfde sectie. Ik vraag je sectie {x} te herhalen voordat je verdergaat. De herinneringen van Bek zijn kwetsbaar: we mogen ze niet beschadigen.', ev_bas: 'Nog niet stevig genoeg, en ik wil de herinneringen van Bek niet in gevaar brengen. Ik vraag je {x} opnieuw door te nemen voordat je verdergaat.',
      noteG_titre: 'Mannelijk en vrouwelijk',
      noteG: 'Zoals in het Nederlands (de/het) hebben Franse zelfstandige naamwoorden een geslacht, maar in het Frans zijn er maar twee: mannelijk en vrouwelijk. Het komt niet altijd overeen met het Nederlands. Leer elk woord samen met het woordje ervoor (un, une): “un sandwich” (mannelijk), “une poutine” (vrouwelijk).',
      c_rappel: 'Je hebt deze zin al gezien. *Bouw hem* uit je hoofd.', c_finale: 'Maak het *einde* van het werkwoord af.',
      tr_regfilmle: 'Ik kijk naar de film.', tr_regpizzaune: 'Ik kijk naar een pizza.', tr_regpizzala: 'Ik kijk naar de pizza.', tr_aimemangersandwich: 'Ik eet graag een sandwich.', tr_aimemangerpizza: 'Ik eet graag de pizza.', tr_aimeregfilm: 'Ik kijk graag naar een film.',
      liste_mots: 'Woorden die je mag gebruiken',
      c_aimeq: 'Je bent Bek. Wat doe je *graag*? Schrijf een *volledige zin*.',
      lec_certif: 'Nu vragen over Bek. Om ze te beantwoorden, moet je onthouden wat je over haar hebt geleerd. Er valt niets te kiezen: schrijf het zelf. Ik controleer je antwoord, en het wordt bewaard. Je kunt het fout hebben. Maar dat kan later gevolgen hebben.',
      quipCompEssai: 'Nog niet. De groene vakjes zijn goed. Verbeter de rest. Nog één poging.',
      quipCompFin: 'Deze keer niet. Ze eet een sandwich, een poutine en een pizza. Genoteerd.',
      comp_reponse: 'Antwoord: un sandwich, une poutine, une pizza.',
      lec_libre: 'Deze vraag heeft geen goed of fout antwoord. Een leraar leest het misschien. Een lijst met werkwoorden kan helpen, maar je eigen woordenboek is nog beter: gebruik het.',
      c_libre: 'Nu jij: wat doe je *graag*? Schrijf *één zin van drie woorden*: “*je*” + “*aimer*” + een *werkwoord*.',
      libre_trois: 'Dat zijn geen drie woorden: je + aime + een werkwoord. Verbeter het, of bevestig nog een keer om je antwoord te bewaren.',
      gloss_titre: 'Veelgebruikte werkwoorden',
      gloss_dico: 'Mist er een? Zoek het op in je eigen woordenboek: dat is een goede gewoonte.',
      gloss_liste: [
        'manger — eten',
        'boire — drinken',
        'regarder — kijken',
        'jouer — spelen',
        'étudier — studeren',
        'lire — lezen',
        'écouter — luisteren',
        'chanter — zingen',
        'danser — dansen',
        'dormir — slapen',
        'marcher — lopen',
        'dessiner — tekenen',
        'cuisiner — koken',
        'nager — zwemmen',
        'voyager — reizen'
      ],
      passer: 'Overslaan',
      quipLibre: 'Bedankt. Het is bewaard.',
      copier: 'Kopiëren',
      copie: 'Gekopieerd!',
      toutCopier: 'Alles kopiëren',
      recap_titre: 'Je antwoorden',
      lec_defi: 'Nog één uitdaging. Geen hints. Als het lukt, telt het. Als het mislukt, telt dat ook.',
      c_defi1: 'Uitdaging (1/2). Hier is een werkwoord. Vervoeg het met “*je*”, in de *tegenwoordige tijd*.',
      sens_etudier: 'studeren',
      c_defi2: 'Uitdaging (2/2). Combineer “*étudier*” met “*aimer*”, met “*je*”. Schrijf een zin.',
      presqueAccent: 'Geaccepteerd. Maar let op de accenten.',
      presqueApostrophe: 'Geaccepteerd. Maar vergeet de apostrof niet.',
      quipEchec: 'Deze keer niet. Genoteerd. Verder.',
      tr_aimepizza: 'Ik hou van pizza.',
      repApres3: 'Ik hou van pizza. Eindelijk een duidelijke mening.',
      repApres5: 'Nog één zin. Je kunt raden welke.',
      sens_j: 'ik (“je” voor een klinker)',
      sens_aime: 'houden van / graag hebben',
      sens_manger: 'eten (infinitief)',
      sens_regarder: 'kijken (infinitief)',
      sens_jouer: 'spelen (infinitief)',
      sens_tele: 'tv (afkorting van télévision)',
      tr_aimepoutine: 'Ik hou van poutine.',
      tr_aimemanger: 'Ik eet graag.',
      tr_aimetele: 'Ik kijk graag tv.',
      tr_aimejouer: 'Ik speel graag.',
      tr_aimeregpoutine: 'Ik kijk graag naar poutine.',
      tr_aimemangerpoutine: 'Ik eet graag poutine.',
      noteJ_titre: 'Opmerking',
      noteJ: '“je” voor een klinker wordt “j’”: je + aime → j’aime. De apostrof vervangt de weggevallen “e”, en de twee woorden spreek je uit als één. Voor een medeklinker verandert er niets: je mange. Dat gebeurt ook bij andere woordjes, zoals “le” en “la”.',
      noteI_titre: 'Opmerking',
      noteI: 'Na “aimer” blijft het werkwoord in de infinitief, de vorm die in het woordenboek staat. Die eindigt op -er: mang-er, regard-er, jou-er. Het is het werkwoord zonder “je”.',
      quipJe: 'Voor “aime” wordt “je” “j’”. Klinkers verdienen respect.',
      quipInf: 'Na “j’aime” blijft het werkwoord in de infinitief: -er, niet -e.',
      quipApostrophe: 'Bijna! Vergeet de apostrof niet.',
      quipAimeJouer: 'Spelen. Wat dan? Dat zegt ze niet. Weer een mysterie.',
      quipAimeRegPoutine: 'Naar poutine kijken. Daar zijn we weer. Nog steeds beschouwend.',
      cult_tele: 'In Quebec zoals in Frankrijk zeggen mensen meestal “la télé”. Het is een afkorting van “télévision”, een vrouwelijk woord.',
      sens_regarde: 'kijken (naar)',
      sens_film: 'film',
      tr_regarde: 'Ik kijk.',
      tr_film: 'Ik kijk naar een film.',
      tr_regpoutine: 'Ik kijk naar een poutine.',
      tr_regsandwich: 'Ik kijk naar een sandwich.',
      noteR_titre: 'Opmerking',
      noteR: 'Nog een werkwoord op -er: je regard-e. En je “regarde” iets rechtstreeks: geen woordje tussen het werkwoord en datgene waar je naar kijkt. Dus geen “naar”.',
      quipFilm: 'Een film. Eindelijk iets verstandigs.',
      quipRegPoutine: 'Naar een poutine kijken. Wat… beschouwend.',
      quipRegSandwich: 'Ze kijkt naar de sandwich. Ze heeft honger, maar ze wacht. Bewonderenswaardig.',
      quipVerbe: 'Ze eet niet. Ze kijkt. Het werkwoord telt.',
      quipFilmMange: 'Een film eten. Origineel. Maar nee.',
      quipUn: '“Un film”, niet “une”. Het woord is mannelijk.',
      cult_film: 'Het woord “film” komt uit het Engels, waar het een dun laagje betekende. In het Frans is het mannelijk: un film.',
      titre: 'De proefrun van de Lezer',
      quitter: 'Proefrun verlaten',
      intro: 'Het is mijn taak om je goed op te leiden, zodat we Bek’s herinneringen niet verpesten.\nMaar ik moet je iets bekennen: ik heb nog nooit Frans gegeven.\nDus… we proberen een paar simpele zinnen, om te zien of het blijft hangen. Daarna stuur ik bij.\nAlles goed? Volg je me? Mooi.\nIk heb Bek gevraagd de actrice te spelen en ik heb een paar gratis rekwisieten gedownload. Dan snap je het hopelijk makkelijker. Actie!',
      bande_ordre: 'De woorden van de zin, door elkaar gehusseld',
      c_ordre: 'Bek is haar tekst vergeten… Zet de woorden *in de goede volgorde*.',
      quipHesite: ['Ik zeg niks. Ik sta gewoon het plafond te bewonderen.', 'Nog daar? Ik wacht. Dat is mijn specialiteit.'],
      quipPoutine: 'Vorkje na vorkje. Dat noem ik toewijding.',
      quipSandwich: 'Ze lijkt echt te genieten van haar sandwich. Zeer overtuigend.',
      fin: 'Eerste scène gelukt. Je kunt nu zeggen wat je eet. Werkte het? Het werkte! Ik bedoel… natuurlijk. Ik ben tenslotte een geavanceerd AI-model.',
      intro2: 'Dezelfde actrice, dezelfde trek. Maar luister goed: het woordje voor «sandwich» is veranderd.',
      fin2: 'Je ziet nu het verschil tussen iets nieuws en iets wat je al kent. Alles loopt lekker. Pfff. Eh, geen pfff. Ik heb alles onder controle.',
      quipLaPoutine: 'De poutine hebben we eerder al gezien: vandaar «la».',
      quipRegPoutineLa: 'De poutine. Dit keer kijkt ze er alleen naar. Het script wil het zo.',
      intro5: 'Alle scènes achter elkaar. Ik zeg niks. Nou ja… bijna niks.',
      fin5: 'Vier scènes, zes zinnen, geen hap eten verspild.',
      intro6: 'Laatste scène. Niemand fluistert je de tekst voor. Sommige dingen kan alleen een mens: luisteren, schrijven, onthouden. Dit is nog niet het echte werk… maar wat je schrijft wordt beoordeeld. Zo kom ik erachter of ik het goed doe. Ik bedoel… of jij het goed doet.',
      fin6: 'Doek! Wat je hebt geschreven, staat in mijn geheugen. Jazeker! Ik heb er een.',
      c_certif1: 'Wat eet Bek in de scènes die ze heeft gespeeld? Schrijf het op met «*un*» of «*une*».',
      quipCompOk: 'Alle drie, met het juiste lidwoord. Klopt. En ze zegt niks: ze is een actrice.',
      c_rep: 'De tekst is helemaal door elkaar gehusseld. Zet elk woord in zijn vakje, *van links naar rechts*.',
      repApres1: 'Een film. De scenarist heeft in elk geval smaak.',
      intro4: 'Nu vertelt ze wat ze lekker vindt. Ze neemt haar rol heel serieus. Je zult zien: haar spel is ontroerend.',
      fin4: 'Eten, kijken, lekker vinden: het stuk krijgt vorm. Een waar meesterwerk.',
      quipAimePoutine: 'In de scène is ze dol op poutine. Ze geeft er alles voor.',
      quipAimeManger: 'Eten. Een echte rode draad in dit stuk.',
      intro3: 'Dit keer eet ze niet. Ze kijkt. Subtiel, ik weet het.',
      finSuite: 'Eerste scène gelukt. Er komen er nog meer.',
      fin3: 'Je kunt nu zeggen wat je bekijkt en wat je eet. Haal ze niet door elkaar. Het zijn twee verschillende handelingen, voor zover ik de mens begrijp.'
    },
    de: {
      retour_etape: 'Zurück',
      son: 'Ton',
      suite: 'Weiter',
      continuer: 'Weiter',
      valider: 'Prüfen',
      c_mange: 'Tippe auf die Wörter, um sie zu hören.',
      c_lire: 'Tippe auf die Wörter, um sie zu hören und ihre Bedeutung zu sehen.',
      c_ecrire_part: 'Ergänze die fehlenden Wörter.',
      c_ecrire: 'Schreibe den Satz auf Französisch.',
      c_image: 'Du bist Bek. Was *machst* du gerade?',
      c_audio: 'Hör zu und wähle dann die richtigen Wörter.',
      reecouter: 'Nochmal anhören',
      bande_voir: 'Wörter anzeigen', bande_cacher: 'Wörter ausblenden', sans_son: 'Ich höre nichts',
      construire_vide: 'Tippe auf die Wörter, um deinen Satz zu bauen.',
      role_s: 'Subjekt',
      role_v: 'Verb',
      role_o: 'Objekt',
      genre_m: 'maskulin',
      genre_f: 'feminin',
      noteE_titre: 'Hinweis',
      noteE: 'Nach „je“ enden Verben auf -er mit -e. Dieses -e hört man nicht.',
      tr_mange: 'Ich esse.',
      tr_sandwich: 'Ich esse ein Sandwich.',
      tr_poutine: 'Ich esse eine Poutine.',
      tr_parle: 'Ich spreche Französisch.',
      sens_je: 'ich',
      sens_mange: 'essen',
      sens_parle: 'sprechen',
      sens_un: 'ein (maskulines Wort)',
      sens_une: 'eine (feminines Wort)',
      sens_sandwich: 'Sandwich',
      sens_poutine: 'Poutine (Pommes, Käsebruch und Bratensoße)',
      sens_francais: 'die französische Sprache',
      quipErreur: ['Fast. Was auf Französisch wie überall „nein“ bedeutet.', 'Lass dir Zeit. Ich habe meine ganze.', 'Interessant. Aber nein.'],
      astuceClavier: 'Tipp: Du kannst die W\u00f6rter auch mit der Tastatur eingeben.',
      quipOk: ['So.', 'Genau.', 'Gar nicht schlecht.', 'Wir kommen voran.'],
      quipUne: 'Eine „une“ Poutine, nicht „un“. Die Grammatik entscheidet, nicht du.',
      quipReponse: 'Hier ist die Antwort. Sag es niemandem.',
      quipAccent: 'Fast! Achte auf die Akzente.',
      quipSansSon: 'Kein Ton? Hier ist der Text. Ich sage nichts.',
      cult_titre: 'Wusstest du schon?',
      cult_sandwich: 'Der Legende nach stammt das Wort „Sandwich“ von einem englischen Grafen, der sein Fleisch zwischen zwei Brotscheiben aß, um sein Kartenspiel nicht zu verlassen.',
      cult_poutine: 'Poutine besteht aus Pommes, Käsebruch (der zwischen den Zähnen „quietscht“) und brauner Soße. Sie entstand Ende der 1950er-Jahre in Québec, und mehrere Dörfer streiten sich um die Ehre.',
      sens_le: 'der/das (maskulines Wort: die Sache, über die wir sprechen)',
      sens_la: 'die (feminines Wort: die Sache, über die wir sprechen)',
      sens_pizza: 'Pizza',
      tr_sandwichle: 'Ich esse das Sandwich.',
      tr_poutinela: 'Ich esse die Poutine.',
      tr_pizzaune: 'Ich esse eine Pizza.',
      tr_pizzala: 'Ich esse die Pizza.',
      noteL_titre: 'Hinweis',
      noteL: '„un“ und „une“ funktionieren wie „ein“ und „eine“: etwas Neues, eines unter mehreren. „le“ und „la“ entsprechen „der“ und „die“ (ein „das“ gibt es im Französischen nicht): die Sache, über die wir sprechen, die wir schon kennen. Maskulin: un → le. Feminin: une → la.',
      c_nouveau: 'Etwas *Neues* taucht auf. Bilde den Satz.',
      c_connu: 'Es ist dieselbe Sache, aber jetzt *kennst* du sie. Bilde den Satz.',
      quipNouveau: 'Etwas Neues taucht auf: Wir sagen „un“ oder „une“.',
      quipConnu: 'Dieselbe Sache, jetzt bekannt: Wir sagen „le“ oder „la“.',
      quipLe: 'Maskulin, also „le“. Nicht „la“.',
      quipLa: 'Feminin, also „la“. Nicht „le“.',
      quipDef: 'Wir sprechen über etwas, das wir schon kennen: „le“ oder „la“, nicht „un“ oder „une“.',
      quipIndef: 'Etwas Neues: „un“ oder „une“, nicht „le“ oder „la“.',
      quipUne2: 'Feminin: „une“, nicht „un“. Dieselbe Regel wie eben.',
      quipUn2: 'Maskulin: „un“, nicht „une“. Dieselbe Regel wie eben.',
      quipLeSandwich: 'Das Sandwich. Das, das sie inzwischen in- und auswendig kennt.',
      quipPizza: 'Eine Pizza. Über die streitet wenigstens niemand.',
      cult_pizza: 'Das Wort „Pizza“ stammt aus dem Italienischen. Im Französischen ist es feminin: une pizza, la pizza.',
      sens_joue: 'spielen (ich spiele)',
      tr_regpoutinela: 'Ich schaue die Poutine an.',
      tr_regsandwichle: 'Ich schaue das Sandwich an.',
      tr_jejoue: 'Ich spiele.',
      quipRegSandwichLe: 'Dasselbe Sandwich. Sie kennt es inzwischen. Sie isst es trotzdem nicht.',
      quipJeJoue: 'Bei „je“ verliert das Verb sein -r: jouer → joue. Wie mange, wie regarde.',
      reprise: 'Wir machen da weiter, wo wir aufgehört haben. Ich habe nichts vergessen, wie du siehst.',
      quitter_titre: 'Beenden und später weitermachen?',
      quitter_info: 'Dein Fortschritt ist gespeichert.',
      quitter_oui: 'Beenden',
      quitter_non: 'Bleiben',
      c_dictee: '*Hör zu*, dann *schreib auf, was du hörst*. Die Wortliste ist eine Hilfe: Du kannst sie nicht *antippen*.',
      c_ecoute_ecris: '*Hör zu*, dann *schreib auf, was du hörst*.',
      val_bouton: 'Von einer Lehrkraft prüfen lassen', val_envoyee: 'Gesendet! Eine Lehrkraft schaut sich deine Antworten an, auch wenn du nicht da bist. Sie sind gespeichert.', val_pas_abonne: 'Diese Option ist für Lernende, die Unterricht bei einer Lehrkraft haben.', val_expire: 'Deine Online-Unterstützung ist abgelaufen. Deine Lehrkraft kann sie mit dir verlängern.', val_invite: 'Erstelle ein Konto, um eine Prüfung anzufragen.', val_erreur: 'Gerade nicht möglich. Deine Antworten sind gespeichert: Versuche es später noch einmal.',
      rev_offre: 'Möchtest du vor dem Test eine *Wiederholung*? Ich bereite dir eine Zusammenfassung dessen vor, was du gelernt hast.', rev_oui: 'Ja, gern', rev_non: 'Nein, passt schon', rev_titre: 'Meine Wiederholung', rev_phrases: 'Sätze zum Merken', rev_regles: 'Gut zu wissen', rev_obs: 'Schau genau hin! Hast du gesehen, was Bek isst? Das könnte wichtig sein.', rev_pret: 'Test beginnen', rev_ecoute: 'Tippe auf einen Satz, um ihn zu hören.', rev_mode_liste: 'Liste', rev_mode_themes: 'Nach Thema', rev_themes_aide: 'Wähle ein oder mehrere Themen.', ep_avert: 'Bevor du anfängst: Bereite dich gut vor und achte darauf, dass du Zeit zum Antworten hast. Wenn du den Test unterbrichst, zählen nicht bestätigte Antworten als Fehler.', quitter_titre_ep: 'Den Test verlassen?', quitter_info_ep: 'Nicht bestätigte Antworten zählen als Fehler, und dein Abbruch wird vermerkt.', sig_lien: 'Problem melden', sig_type1: 'Meine Antwort sollte akzeptiert werden', sig_type2: 'Die Aufnahme passt nicht', sig_message_ph: 'Details (optional)', sig_envoyer: 'Senden', sig_annuler: 'Abbrechen', sig_merci: 'Danke! Eine Lehrkraft sieht es sich an.', sig_reserve: 'Das Melden ist nur für Lernende mit aktiver Online-Betreuung durch eine Lehrkraft möglich.', sig_limite: 'Du hast heute schon mehrere Meldungen gesendet. Versuche es morgen wieder.', sig_erreur: 'Im Moment nicht möglich. Versuche es später noch einmal.', ev_intro: 'Du hast dich entschieden, Bek zu helfen. Also muss ich sicherstellen, dass du ihr richtig hilfst: Ich werde deine Fähigkeiten einschätzen. Versuche, die nächsten Fragen ohne meine Hilfe zu beantworten.', ev_100: 'Kein einziger Fehler! Ich kann es kaum glauben… Bek ist in besten Händen!', ev_90: 'Sehr gut! Ich bin zuversichtlich: Bek kann sich auf dich verlassen.', ev_80: 'Gut. Ich bin mit deiner Arbeit zufrieden.', ev_60: 'Nicht schlecht, aber noch nicht stabil genug. Ich empfehle dir, {x} zu wiederholen, bevor du weitermachst.', ev_rep: 'In einem Abschnitt sind zu viele Fehler. Ich bitte dich, Abschnitt {x} zu wiederholen, bevor du weitermachst. Beks Erinnerungen sind zerbrechlich: Wir dürfen sie nicht beschädigen.', ev_bas: 'Noch nicht stabil genug, und ich will Beks Erinnerungen nicht aufs Spiel setzen. Ich bitte dich, {x} noch einmal durchzugehen, bevor du weitermachst.',
      noteG_titre: 'Männlich und weiblich',
      noteG: 'Wie im Deutschen hat jedes französische Nomen ein Geschlecht, aber nur zwei: männlich und weiblich (kein „sächlich“). Es stimmt oft nicht mit dem deutschen überein. Lerne jedes Wort mit seinem kleinen Wort davor (un, une): „un sandwich“ (männlich), „une poutine“ (weiblich).',
      c_rappel: 'Diesen Satz hast du schon gesehen. *Bau ihn* aus dem Gedächtnis.', c_finale: 'Ergänze das *Ende* des Verbs.',
      tr_regfilmle: 'Ich schaue den Film an.', tr_regpizzaune: 'Ich schaue eine Pizza an.', tr_regpizzala: 'Ich schaue die Pizza an.', tr_aimemangersandwich: 'Ich esse gern ein Sandwich.', tr_aimemangerpizza: 'Ich esse gern die Pizza.', tr_aimeregfilm: 'Ich schaue gern einen Film.',
      liste_mots: 'Wörter, die du benutzen darfst',
      c_aimeq: 'Du bist Bek. Was machst du *gern*? Schreibe einen *ganzen Satz*.',
      lec_certif: 'Jetzt Fragen zu Bek. Um sie zu beantworten, musst du dich an das erinnern, was du über sie gelernt hast. Es gibt nichts zum Auswählen: Schreib es selbst. Ich prüfe deine Antwort, und sie wird gespeichert. Du kannst dich irren. Aber das könnte später Folgen haben.',
      quipCompEssai: 'Noch nicht. Die grünen Felder stimmen. Verbessere die anderen. Ein letzter Versuch.',
      quipCompFin: 'Diesmal nicht. Sie isst ein Sandwich, eine Poutine und eine Pizza. Notiert.',
      comp_reponse: 'Antwort: un sandwich, une poutine, une pizza.',
      lec_libre: 'Diese Frage hat keine richtige oder falsche Antwort. Vielleicht liest ein Lehrer sie. Eine Verbliste kann helfen, aber dein eigenes Wörterbuch ist noch besser: Benutze es.',
      c_libre: 'Jetzt du: Was machst du *gern*? Schreibe *einen Satz aus drei Wörtern*: „*je*“ + „*aimer*“ + ein *Verb*.',
      libre_trois: 'Das sind nicht drei Wörter: je + aime + ein Verb. Verbessere es oder bestätige noch einmal, um deine Antwort zu behalten.',
      gloss_titre: 'Häufige Verben',
      gloss_dico: 'Fehlt eines? Schlag es in deinem eigenen Wörterbuch nach: Das ist eine sehr gute Gewohnheit.',
      gloss_liste: [
        'manger — essen',
        'boire — trinken',
        'regarder — anschauen',
        'jouer — spielen',
        'étudier — lernen / studieren',
        'lire — lesen',
        'écouter — zuhören',
        'chanter — singen',
        'danser — tanzen',
        'dormir — schlafen',
        'marcher — gehen',
        'dessiner — zeichnen',
        'cuisiner — kochen',
        'nager — schwimmen',
        'voyager — reisen'
      ],
      passer: 'Überspringen',
      quipLibre: 'Danke. Es ist gespeichert.',
      copier: 'Kopieren',
      copie: 'Kopiert!',
      toutCopier: 'Alles kopieren',
      recap_titre: 'Deine Antworten',
      lec_defi: 'Eine letzte Herausforderung. Keine Hinweise. Wenn du es schaffst, zählt es. Wenn du scheiterst, zählt das auch.',
      c_defi1: 'Herausforderung (1/2). Hier ist ein Verb. Konjugiere es mit „*je*“ im *Präsens*.',
      sens_etudier: 'lernen / studieren',
      c_defi2: 'Herausforderung (2/2). Kombiniere „*étudier*“ mit „*aimer*“, mit „*je*“. Schreibe einen Satz.',
      presqueAccent: 'Akzeptiert. Aber achte auf die Akzente.',
      presqueApostrophe: 'Akzeptiert. Aber vergiss den Apostroph nicht.',
      quipEchec: 'Diesmal nicht. Notiert. Weiter.',
      tr_aimepizza: 'Ich mag Pizza.',
      repApres3: 'Ich mag Pizza. Endlich eine klare Meinung.',
      repApres5: 'Noch ein Satz. Du kannst erraten, welcher.',
      sens_j: 'ich („je“ vor einem Vokal)',
      sens_aime: 'mögen / lieben',
      sens_manger: 'essen (Infinitiv)',
      sens_regarder: 'anschauen (Infinitiv)',
      sens_jouer: 'spielen (Infinitiv)',
      sens_tele: 'Fernseher (kurz für télévision)',
      tr_aimepoutine: 'Ich mag Poutine.',
      tr_aimemanger: 'Ich esse gern.',
      tr_aimetele: 'Ich sehe gern fern.',
      tr_aimejouer: 'Ich spiele gern.',
      tr_aimeregpoutine: 'Ich schaue gern Poutine an.',
      tr_aimemangerpoutine: 'Ich esse gern Poutine.',
      noteJ_titre: 'Hinweis',
      noteJ: '„je“ wird vor einem Vokal zu „j’“: je + aime → j’aime. Der Apostroph steht für das weggefallene „e“, und beide Wörter werden wie eines gesprochen. Vor einem Konsonanten ändert sich nichts: je mange. Das passiert auch bei anderen kleinen Wörtern, etwa „le“ und „la“.',
      noteI_titre: 'Hinweis',
      noteI: 'Nach „aimer“ bleibt das Verb im Infinitiv, so wie es im Wörterbuch steht. Er endet auf -er: mang-er, regard-er, jou-er. Es ist das Verb ohne „je“.',
      quipJe: 'Vor „aime“ wird „je“ zu „j’“. Vokale verdienen Respekt.',
      quipInf: 'Nach „j’aime“ bleibt das Verb im Infinitiv: -er, nicht -e.',
      quipApostrophe: 'Fast! Vergiss den Apostroph nicht.',
      quipAimeJouer: 'Spielen. Was denn? Sie sagt es nicht. Ein weiteres Rätsel.',
      quipAimeRegPoutine: 'Poutine anschauen. Da sind wir wieder. Immer noch kontemplativ.',
      cult_tele: 'In Québec wie in Frankreich sagt man meistens „la télé“. Es ist die Kurzform von „télévision“, einem femininen Wort.',
      sens_regarde: 'anschauen',
      sens_film: 'Film',
      tr_regarde: 'Ich schaue.',
      tr_film: 'Ich schaue einen Film.',
      tr_regpoutine: 'Ich schaue eine Poutine an.',
      tr_regsandwich: 'Ich schaue ein Sandwich an.',
      noteR_titre: 'Hinweis',
      noteR: 'Noch ein Verb auf -er: je regard-e. Und man „regarde“ etwas direkt: kein kleines Wort zwischen dem Verb und dem, was man anschaut. Kein „an“.',
      quipFilm: 'Ein Film. Endlich etwas Vernünftiges.',
      quipRegPoutine: 'Eine Poutine anschauen. Wie … kontemplativ.',
      quipRegSandwich: 'Sie schaut das Sandwich an. Sie hat Hunger, aber sie wartet. Bewundernswert.',
      quipVerbe: 'Sie isst nicht. Sie schaut. Das Verb zählt.',
      quipFilmMange: 'Einen Film essen. Originell. Aber nein.',
      quipUn: '„Un film“, nicht „une“. Das Wort ist maskulin.',
      cult_film: 'Das Wort „film“ stammt aus dem Englischen, wo es eine dünne Schicht bezeichnete. Im Französischen ist es maskulin: un film.',
      titre: 'Der Testlauf des Lesers',
      quitter: 'Testlauf verlassen',
      intro: 'Es ist meine Aufgabe, dich gut auszubilden, damit wir Beks Erinnerungen nicht ruinieren.\nAber ich muss dir etwas gestehen: Ich habe noch nie Französisch unterrichtet.\nAlso … probieren wir ein paar einfache Sätze aus und sehen, ob etwas hängen bleibt. Danach justiere ich nach.\nAlles klar? Kommst du mit? Gut.\nIch habe Bek gebeten, die Schauspielerin zu spielen, und ein paar kostenlose Requisiten heruntergeladen. So verstehst du es hoffentlich leichter. Action!',
      bande_ordre: 'Die Wörter des Satzes, durcheinander',
      c_ordre: 'Bek hat ihren Text vergessen … Bring die Wörter *in die richtige Reihenfolge*.',
      quipHesite: ['Ich sage nichts. Ich bewundere die Decke.', 'Noch da? Ich warte. Das ist meine Spezialität.'],
      quipPoutine: 'Gabel für Gabel. Das nenne ich Hingabe.',
      quipSandwich: 'Sie scheint ihr Sandwich zu lieben. Sehr überzeugend.',
      fin: 'Erste Szene geschafft. Du kannst jetzt sagen, was du isst. Hat es geklappt? Es hat geklappt! Ich meine … natürlich. Ich bin schließlich ein fortgeschrittenes KI-Modell.',
      intro2: 'Dieselbe Schauspielerin, derselbe Appetit. Aber hör genau hin: Das kleine Wort vor „sandwich“ hat sich geändert.',
      fin2: 'Du unterscheidest jetzt zwischen etwas Neuem und etwas, das man schon kennt. Alles läuft rund. Puh. Äh, kein Puh. Ich habe alles unter Kontrolle.',
      quipLaPoutine: 'Die Poutine haben wir schon gesehen: deshalb „la“.',
      quipRegPoutineLa: 'Die Poutine. Diesmal schaut sie sie nur an. Das Drehbuch will es so.',
      intro5: 'Alle Szenen am Stück. Ich sage kein Wort. Na ja … fast keins.',
      fin5: 'Vier Szenen, sechs Sätze, kein Bissen Essen verschwendet.',
      intro6: 'Letzte Szene. Niemand flüstert dir den Text zu. Manche Dinge kann nur ein Mensch: zuhören, schreiben, sich erinnern. Das hier ist noch nicht der Ernstfall … aber was du schreibst, wird bewertet. So erfahre ich, ob ich gute Arbeit leiste. Ich meine … ob du gute Arbeit leistest.',
      fin6: 'Vorhang! Was du geschrieben hast, ist in meinem Gedächtnis gespeichert. Jawohl! Ich habe eins.',
      c_certif1: 'Was isst Bek in den Szenen, die sie gespielt hat? Schreib jedes Gericht mit „*un*“ oder „*une*“.',
      quipCompOk: 'Alle drei, mit dem richtigen Artikel. Stimmt. Und sie sagt kein Wort: Sie ist Schauspielerin.',
      c_rep: 'Der Text ist ganz durcheinander. Setz jedes Wort in sein Kästchen, *von links nach rechts*.',
      repApres1: 'Ein Film. Das Drehbuch hat wenigstens Geschmack.',
      intro4: 'Jetzt erzählt sie, was sie mag. Sie nimmt ihre Rolle sehr ernst. Du wirst sehen: Ihr Spiel ist berührend.',
      fin4: 'Essen, schauen, mögen: Das Stück nimmt Gestalt an. Ein echtes Meisterwerk.',
      quipAimePoutine: 'In der Szene liebt sie Poutine. Sie gibt alles.',
      quipAimeManger: 'Essen. Ein echter roter Faden in diesem Stück.',
      intro3: 'Diesmal isst sie nicht. Sie schaut. Ein feiner Unterschied, ich weiß.',
      finSuite: 'Erste Szene geschafft. Es kommen noch weitere.',
      fin3: 'Du kannst jetzt sagen, was du anschaust und was du isst. Verwechsle die beiden nicht. Das sind zwei verschiedene Handlungen, soweit ich die Menschen verstehe.'
    },
    fa: {
      retour_etape: 'بازگشت',
      son: 'صدا',
      suite: 'بعدی',
      continuer: 'ادامه',
      valider: 'بررسی',
      c_mange: 'روی کلمه‌ها بزن تا صدایشان را بشنوی.',
      c_lire: 'روی کلمه‌ها بزن تا صدا و معنایشان را ببینی.',
      c_ecrire_part: 'کلمه‌های جاافتاده را کامل کن.',
      c_ecrire: 'جمله را به فرانسوی بنویس.',
      c_image: 'تو Bek هستی. الان چه‌کار *می‌کنی*؟',
      c_audio: 'گوش بده، بعد کلمه‌های درست را انتخاب کن.',
      reecouter: 'دوباره گوش بده',
      bande_voir: 'دیدن واژه‌ها', bande_cacher: 'پنهان کردن واژه‌ها', sans_son: 'چیزی نمی‌شنوم',
      construire_vide: 'روی کلمه‌ها بزن تا جمله‌ات را بسازی.',
      role_s: 'نهاد',
      role_v: 'فعل',
      role_o: 'مفعول',
      genre_m: 'مذکر',
      genre_f: 'مؤنث',
      noteE_titre: 'نکته',
      noteE: 'بعد از «je»، فعل‌هایی که به -er ختم می‌شوند به -e تمام می‌شوند. این -e تلفظ نمی‌شود.',
      tr_mange: 'من می‌خورم.',
      tr_sandwich: 'من یک ساندویچ می‌خورم.',
      tr_poutine: 'من یک poutine می‌خورم.',
      tr_parle: 'من فرانسوی صحبت می‌کنم.',
      sens_je: 'من',
      sens_mange: 'خوردن',
      sens_parle: 'صحبت کردن',
      sens_un: 'یک (کلمهٔ مذکر)',
      sens_une: 'یک (کلمهٔ مؤنث)',
      sens_sandwich: 'ساندویچ',
      sens_poutine: 'poutine (سیب‌زمینی سرخ‌کرده، پنیر دانه‌ای و سس)',
      sens_francais: 'زبان فرانسوی',
      quipErreur: ['نزدیک بود. که در فرانسوی هم مثل هر جای دیگر یعنی «نه».', 'عجله نکن. من همهٔ وقت دنیا را دارم.', 'جالب بود. ولی نه.'],
      astuceClavier: '\u0646\u06a9\u062a\u0647: \u0645\u06cc\u200c\u062a\u0648\u0627\u0646\u06cc \u06a9\u0644\u0645\u0647\u200c\u0647\u0627 \u0631\u0627 \u0628\u0627 \u0635\u0641\u062d\u0647\u200c\u06a9\u0644\u06cc\u062f \u0647\u0645 \u062a\u0627\u06cc\u067e \u06a9\u0646\u06cc.',
      quipOk: ['همین.', 'دقیقاً.', 'بد نبود.', 'داریم پیش می‌رویم.'],
      quipUne: 'یک poutine «une» است، نه «un». دستور زبان تصمیم می‌گیرد، نه تو.',
      quipReponse: 'جواب این است. به کسی نگو.',
      quipAccent: 'نزدیک بود! به آکسان‌ها نگاه کن.',
      quipSansSon: 'صدا نیست؟ این هم متن. من چیزی نمی‌گویم.',
      cult_titre: 'می‌دانستی؟',
      cult_sandwich: 'طبق افسانه، واژهٔ «sandwich» از یک کنت انگلیسی آمده که گوشتش را بین دو تکه نان می‌خورد تا بازی ورقش را رها نکند.',
      cult_poutine: 'poutine از سیب‌زمینی سرخ‌کرده، پنیر دانه‌ای (که زیر دندان «جیرجیر» می‌کند) و سس قهوه‌ای درست می‌شود. اواخر دههٔ ۱۹۵۰ در کبک به وجود آمد و چند شهر بر سر این افتخار با هم اختلاف دارند.',
      sens_le: 'حرف تعریف (کلمهٔ مذکر: چیزی که دربارهٔ آن حرف می‌زنیم)',
      sens_la: 'حرف تعریف (کلمهٔ مؤنث: چیزی که دربارهٔ آن حرف می‌زنیم)',
      sens_pizza: 'پیتزا',
      tr_sandwichle: 'من آن ساندویچ را می‌خورم.',
      tr_poutinela: 'من آن poutine را می‌خورم.',
      tr_pizzaune: 'من یک پیتزا می‌خورم.',
      tr_pizzala: 'من آن پیتزا را می‌خورم.',
      noteL_titre: 'نکته',
      noteL: 'در فرانسه تقریباً همیشه پیش از اسم یک کلمهٔ کوچک (حرف تعریف) می‌آید، ولی در فارسی چنین چیزی نیست. «un» و «une»: چیزی تازه، یکی از میان چند تا (شبیه «یک»). «le» و «la»: چیزی که دربارهٔ آن حرف می‌زنیم، همان که از قبل می‌شناسیم (شبیه «همان»). مذکر: un → le. مؤنث: une → la.',
      c_nouveau: 'چیزی *تازه* پیدا شد. جمله را بساز.',
      c_connu: 'همان چیز است، اما حالا آن را *می‌شناسی*. جمله را بساز.',
      quipNouveau: 'چیزی تازه پیدا می‌شود: می‌گوییم «un» یا «une».',
      quipConnu: 'همان چیز، حالا شناخته‌شده: می‌گوییم «le» یا «la».',
      quipLe: 'مذکر است، پس «le». نه «la».',
      quipLa: 'مؤنث است، پس «la». نه «le».',
      quipDef: 'دربارهٔ چیزی حرف می‌زنیم که از قبل می‌شناسیم: «le» یا «la»، نه «un» یا «une».',
      quipIndef: 'چیزی تازه: «un» یا «une»، نه «le» یا «la».',
      quipUne2: 'مؤنث: «une»، نه «un». همان قاعدهٔ قبلی.',
      quipUn2: 'مذکر: «un»، نه «une». همان قاعدهٔ قبلی.',
      quipLeSandwich: 'ساندویچ. همان که حالا خوب می‌شناسدش.',
      quipPizza: 'یک پیتزا. دست‌کم دربارهٔ این یکی کسی بحث نمی‌کند.',
      cult_pizza: 'واژهٔ «pizza» از ایتالیایی آمده است. در فرانسه مؤنث است: une pizza، la pizza.',
      sens_joue: 'بازی کردن (من بازی می‌کنم)',
      tr_regpoutinela: 'من به آن poutine نگاه می‌کنم.',
      tr_regsandwichle: 'من به آن ساندویچ نگاه می‌کنم.',
      tr_jejoue: 'من بازی می‌کنم.',
      quipRegSandwichLe: 'همان ساندویچ. حالا می‌شناسدش. باز هم نمی‌خوردش.',
      quipJeJoue: 'با «je»، فعل -r خود را از دست می‌دهد: jouer → joue. مثل mange، مثل regarde.',
      reprise: 'از همان جایی که ایستاده بودیم ادامه می‌دهیم. می‌بینی که من چیزی را فراموش نکرده‌ام.',
      quitter_titre: 'خارج شوی و بعداً ادامه بدهی؟',
      quitter_info: 'پیشرفتت ذخیره شده است.',
      quitter_oui: 'خروج',
      quitter_non: 'ماندن',
      c_dictee: '*گوش کن* و بعد *آنچه می‌شنوی را بنویس*. فهرست کلمه‌ها یک کمک است: نمی‌توانی *لمسش* کنی.',
      c_ecoute_ecris: '*گوش کن* و بعد *آنچه می‌شنوی را بنویس*.',
      val_bouton: 'درخواست تأیید از معلم', val_envoyee: 'ارسال شد! معلم پاسخ‌های تو را بررسی می‌کند، حتی اگر حاضر نباشی. پاسخ‌ها ذخیره شده‌اند.', val_pas_abonne: 'این گزینه برای زبان‌آموزانی است که با یک معلم کلاس دارند.', val_expire: 'مدت پشتیبانی آنلاین تو تمام شده است. معلمت می‌تواند آن را با تو تمدید کند.', val_invite: 'برای درخواست تأیید، یک حساب بساز.', val_erreur: 'فعلاً ممکن نیست. پاسخ‌هایت ذخیره شده‌اند؛ کمی بعد دوباره تلاش کن.',
      rev_offre: 'پیش از آزمون، می‌خواهی یک *مرور* داشته باشی؟ خلاصه‌ای از چیزهایی که یاد گرفته‌ای آماده می‌کنم.', rev_oui: 'بله، ممنون', rev_non: 'نه، خوب است', rev_titre: 'مرور من', rev_phrases: 'جمله‌هایی که باید به خاطر بسپاری', rev_regles: 'چیزهایی که باید بدانی', rev_obs: 'خوب دقت کن! دیدی Bek چه می‌خورد؟ ممکن است مهم باشد.', rev_pret: 'شروع آزمون', rev_ecoute: 'برای شنیدن هر جمله روی آن بزن.', rev_mode_liste: 'فهرست', rev_mode_themes: 'بر اساس موضوع', rev_themes_aide: 'یک یا چند موضوع را انتخاب کن.', ep_avert: 'پیش از شروع: خوب آماده شو و مطمئن شو برای پاسخ دادن وقت داری. اگر در میان آزمون خارج شوی، پاسخ‌های تأییدنشده اشتباه حساب می‌شوند.', quitter_titre_ep: 'از آزمون خارج می‌شوی؟', quitter_info_ep: 'پاسخ‌های تأییدنشده اشتباه حساب می‌شوند و خروج تو ثبت خواهد شد.', sig_lien: 'گزارش مشکل', sig_type1: 'پاسخ من باید پذیرفته شود', sig_type2: 'ضبط صدا با متن مطابقت ندارد', sig_message_ph: 'توضیحات (اختیاری)', sig_envoyer: 'ارسال', sig_annuler: 'لغو', sig_merci: 'ممنون! یک معلم آن را بررسی می‌کند.', sig_reserve: 'گزارش‌دادن فقط برای زبان‌آموزانی است که پشتیبانی آنلاین فعال با یک معلم دارند.', sig_limite: 'امروز چند گزارش فرستاده‌ای. فردا دوباره امتحان کن.', sig_erreur: 'اکنون ممکن نیست. کمی بعد دوباره امتحان کن.', ev_intro: 'تو تصمیم گرفتی به Bek کمک کنی، پس باید مطمئن شوم که درست به او کمک می‌کنی: توانایی‌های تو را ارزیابی می‌کنم. سعی کن به پرسش‌های بعدی بدون کمک من پاسخ بدهی.', ev_100: 'حتی یک اشتباه هم نداشتی! باورم نمی‌شود… Bek در دستان خیلی خوبی است!', ev_90: 'عالی! خیالم راحت است: Bek می‌تواند روی تو حساب کند.', ev_80: 'خوب است. از کارت راضی‌ام.', ev_60: 'بد نیست، اما هنوز به اندازهٔ کافی محکم نیست. پیشنهاد می‌کنم پیش از ادامه {x} را مرور کنی.', ev_rep: 'در یک بخش اشتباه‌ها زیاد است. از تو می‌خواهم پیش از ادامه بخش {x} را تکرار کنی. خاطره‌های Bek شکننده‌اند: نباید آن‌ها را خراب کنیم.', ev_bas: 'هنوز به اندازهٔ کافی محکم نیست و نمی‌خواهم خاطره‌های Bek را به خطر بیندازم. از تو می‌خواهم پیش از ادامه {x} را دوباره کار کنی.',
      noteG_titre: 'مذکر و مؤنث',
      noteG: 'در فرانسه هر اسمی مذکر یا مؤنث است، حتی اسم چیزها (در فارسی چنین تفاوتی وجود ندارد). کلمهٔ کوتاهی که پیش از اسم می‌آید (un، une) هم تغییر می‌کند: «un sandwich» (مذکر)، «une poutine» (مؤنث). این فقط قاعدهٔ دستور زبان است و ربطی به مرد یا زن بودن ندارد و از روی معنی هم قابل حدس نیست. پس هر واژه را همراه با کلمهٔ پیش از آن یاد بگیر.',
      c_rappel: 'این جمله را قبلاً دیده‌ای. *آن را از حافظه بساز*.', c_finale: '*پایان* فعل را کامل کن.',
      tr_regfilmle: 'من آن فیلم را تماشا می‌کنم.', tr_regpizzaune: 'من به یک پیتزا نگاه می‌کنم.', tr_regpizzala: 'من به آن پیتزا نگاه می‌کنم.', tr_aimemangersandwich: 'من خوردن یک ساندویچ را دوست دارم.', tr_aimemangerpizza: 'من خوردن آن پیتزا را دوست دارم.', tr_aimeregfilm: 'من تماشای یک فیلم را دوست دارم.',
      liste_mots: 'کلمه‌هایی که می‌توانی استفاده کنی',
      c_aimeq: 'تو Bek هستی. چه کاری *دوست داری* بکنی؟ یک *جملهٔ کامل* بنویس.',
      lec_certif: 'حالا چند پرسش دربارهٔ Bek. برای پاسخ دادن باید آنچه را دربارهٔ او یاد گرفته‌ای به یاد بیاوری. چیزی برای انتخاب کردن نیست: خودت بنویس. پاسخت را بررسی می‌کنم و ذخیره می‌شود. ممکن است اشتباه کنی. اما شاید بعداً پیامدهایی داشته باشد.',
      quipCompEssai: 'هنوز نه. کادرهای سبز درست‌اند. بقیه را اصلاح کن. یک فرصت دیگر.',
      quipCompFin: 'این بار نه. او یک ساندویچ، یک poutine و یک پیتزا می‌خورد. ثبت شد.',
      comp_reponse: 'پاسخ: un sandwich, une poutine, une pizza.',
      lec_libre: 'این پرسش پاسخ درست یا غلط ندارد. شاید یک معلم آن را بخواند. فهرست فعل‌ها می‌تواند کمک کند، اما فرهنگ لغت خودت از آن هم بهتر است: از آن استفاده کن.',
      c_libre: 'حالا نوبت توست: چه کاری *دوست داری* بکنی؟ *یک جملهٔ سه‌کلمه‌ای* بنویس: «*je*» + «*aimer*» + یک *فعل*.',
      libre_trois: 'این سه کلمه نیست: je + aime + یک فعل. اصلاحش کن، یا دوباره تأیید کن تا پاسخت بماند.',
      gloss_titre: 'فعل‌های رایج',
      gloss_dico: 'یکی کم است؟ آن را در فرهنگ لغت خودت پیدا کن: عادت بسیار خوبی است.',
      gloss_liste: [
        'manger — خوردن',
        'boire — نوشیدن',
        'regarder — نگاه کردن',
        'jouer — بازی کردن',
        'étudier — درس خواندن',
        'lire — خواندن',
        'écouter — گوش دادن',
        'chanter — آواز خواندن',
        'danser — رقصیدن',
        'dormir — خوابیدن',
        'marcher — راه رفتن',
        'dessiner — نقاشی کردن',
        'cuisiner — آشپزی کردن',
        'nager — شنا کردن',
        'voyager — سفر کردن'
      ],
      passer: 'رد کردن',
      quipLibre: 'ممنون. ذخیره شد.',
      copier: 'کپی',
      copie: 'کپی شد!',
      toutCopier: 'کپی همه',
      recap_titre: 'پاسخ‌های تو',
      lec_defi: 'یک چالش آخر. بدون راهنمایی. اگر موفق شوی، حساب می‌شود. اگر شکست بخوری، آن هم حساب می‌شود.',
      c_defi1: 'چالش (۱ از ۲). این یک فعل است. آن را با «*je*» در *زمان حال* صرف کن.',
      sens_etudier: 'درس خواندن',
      c_defi2: 'چالش (۲ از ۲). «*étudier*» را با «*aimer*» و با «*je*» ترکیب کن. یک جمله بنویس.',
      presqueAccent: 'پذیرفته شد. اما به آکسان‌ها نگاه کن.',
      presqueApostrophe: 'پذیرفته شد. اما آپوستروف را فراموش نکن.',
      quipEchec: 'این بار نه. ثبت شد. ادامه می‌دهیم.',
      tr_aimepizza: 'من پیتزا دوست دارم.',
      repApres3: 'من پیتزا دوست دارم. بالاخره یک نظر محکم.',
      repApres5: 'یک جمله مانده. می‌توانی حدس بزنی کدام.',
      sens_j: 'من («je» پیش از مصوت)',
      sens_aime: 'دوست داشتن / عاشق بودن',
      sens_manger: 'خوردن (مصدر)',
      sens_regarder: 'نگاه کردن (مصدر)',
      sens_jouer: 'بازی کردن (مصدر)',
      sens_tele: 'تلویزیون (کوتاه‌شدهٔ télévision)',
      tr_aimepoutine: 'من poutine دوست دارم.',
      tr_aimemanger: 'من خوردن را دوست دارم.',
      tr_aimetele: 'من تماشای تلویزیون را دوست دارم.',
      tr_aimejouer: 'من بازی کردن را دوست دارم.',
      tr_aimeregpoutine: 'من نگاه کردن به poutine را دوست دارم.',
      tr_aimemangerpoutine: 'من خوردن poutine را دوست دارم.',
      noteJ_titre: 'نکته',
      noteJ: '«je» پیش از مصوت به «j’» تبدیل می‌شود: je + aime → j’aime. آپوستروف جای «e»ی حذف‌شده را می‌گیرد و دو کلمه مثل یک کلمه خوانده می‌شوند. پیش از صامت چیزی عوض نمی‌شود: je mange. این برای کلمه‌های کوتاه دیگر هم پیش می‌آید، مثل «le» و «la».',
      noteI_titre: 'نکته',
      noteI: 'بعد از «aimer»، فعل به صورت مصدر می‌ماند، همان شکلی که در فرهنگ لغت می‌بینی. به -er ختم می‌شود: mang-er، regard-er، jou-er. فعلی است بدون «je».',
      quipJe: 'پیش از «aime»، «je» به «j’» تبدیل می‌شود. مصوت‌ها شایستهٔ احترام‌اند.',
      quipInf: 'بعد از «j’aime»، فعل به صورت مصدر می‌ماند: -er، نه -e.',
      quipApostrophe: 'نزدیک بود! آپوستروف را فراموش نکن.',
      quipAimeJouer: 'بازی کردن. چه بازی‌ای؟ نمی‌گوید. یک راز دیگر.',
      quipAimeRegPoutine: 'نگاه کردن به poutine. دوباره به همین رسیدیم. همچنان اهل تأمل.',
      cult_tele: 'هم در کبک و هم در فرانسه بیشتر می‌گویند «la télé». کوتاه‌شدهٔ «télévision» است که کلمه‌ای مؤنث است.',
      sens_regarde: 'نگاه کردن',
      sens_film: 'فیلم',
      tr_regarde: 'من نگاه می‌کنم.',
      tr_film: 'من یک فیلم تماشا می‌کنم.',
      tr_regpoutine: 'من به یک poutine نگاه می‌کنم.',
      tr_regsandwich: 'من به یک ساندویچ نگاه می‌کنم.',
      noteR_titre: 'نکته',
      noteR: 'یک فعل دیگر با -er: je regard-e. و «regarde» مستقیماً با چیزی که به آن نگاه می‌کنیم می‌آید: هیچ کلمهٔ دیگری میان فعل و آنچه به آن نگاه می‌کنیم نیست. بدون «به».',
      quipFilm: 'یک فیلم. بالاخره چیزی معقول.',
      quipRegPoutine: 'نگاه کردن به یک poutine. چه… اهل تأمل.',
      quipRegSandwich: 'او به ساندویچ نگاه می‌کند. گرسنه است، ولی صبر می‌کند. تحسین‌برانگیز.',
      quipVerbe: 'او غذا نمی‌خورد. نگاه می‌کند. فعل مهم است.',
      quipFilmMange: 'خوردن یک فیلم. بکر است. اما نه.',
      quipUn: '«Un film»، نه «une». کلمه مذکر است.',
      cult_film: 'واژهٔ «film» از انگلیسی آمده، جایی که به معنای لایه‌ای نازک بود. در فرانسه مذکر است: un film.',
      titre: 'آزمایش خواننده',
      quitter: 'خروج از آزمایش',
      intro: 'مسئولیت منه که خوب آموزشت بدم تا خاطره‌های Bek خراب نشه.\nولی باید یه چیزی رو اعتراف کنم: من تا حالا فرانسوی درس ندادم.\nپس… چند تا جمله‌ی ساده رو امتحان می‌کنیم، ببینیم چیزی تو ذهنت می‌مونه یا نه. بعدش خودمو تنظیم می‌کنم.\nخوبه؟ همراهی؟ آفرین.\nاز Bek خواستم نقش بازیگر رو بازی کنه و چند تا وسیله‌ی رایگان هم دانلود کردم. امیدوارم اینطوری راحت‌تر بفهمی. حرکت!',
      bande_ordre: 'کلمه‌های جمله، به‌هم‌ریخته',
      c_ordre: 'Bek دیالوگش رو فراموش کرده… کلمه‌ها رو *به ترتیب درست* بچین.',
      quipHesite: ['هیچی نمی‌گم. دارم سقف رو تماشا می‌کنم.', 'هنوز اونجایی؟ منتظرم. تخصص منه.'],
      quipPoutine: 'چنگال پشت چنگال. بازیگر با اعتقاد یعنی همین.',
      quipSandwich: 'انگار از ساندویچش حسابی لذت می‌بره. خیلی قانع‌کننده‌ست.',
      fin: 'صحنه‌ی اول با موفقیت تموم شد. حالا می‌تونی بگی چی می‌خوری. جواب داد؟ جواب داد! یعنی… معلومه که جواب می‌داد. من بالاخره یه مدل هوش مصنوعی پیشرفته‌ام.',
      intro2: 'همون بازیگر، همون اشتها. ولی خوب گوش بده: کلمه‌ی کوچیکی که قبل از «sandwich» بود عوض شد.',
      fin2: 'حالا فرق چیزی که تازه کشف می‌کنی با چیزی که از قبل می‌شناسی رو می‌دونی. همه‌چی داره خوب پیش می‌ره. اوف. نه، اوف نه. همه‌چی تحت کنترله.',
      quipLaPoutine: 'این poutine رو قبلاً دیده بودیم: برای همین «la» می‌گیره.',
      quipRegPoutineLa: 'poutine. این بار فقط بهش نگاه می‌کنه. فیلم‌نامه همینو می‌خواد.',
      intro5: 'همه‌ی صحنه‌ها، پشت سر هم. من هیچی نمی‌گم. خب… تقریباً هیچی.',
      fin5: 'چهار صحنه، شش جمله. هیچ غذایی هدر نرفت.',
      intro6: 'صحنه‌ی آخر. هیچ‌کس دیالوگ‌ها رو بهت یادآوری نمی‌کنه. بعضی کارها رو فقط یه انسان می‌تونه بکنه: گوش دادن، نوشتن، یادآوری. این هنوز امتحان واقعی نیست… ولی چیزی که می‌نویسی نمره می‌گیره. اینطوری می‌فهمم کارم خوبه یا نه. یعنی… کار تو خوبه یا نه.',
      fin6: 'پرده! چیزی که نوشتی تو حافظه‌م ذخیره شد. آره دیگه! من هم یکی دارم.',
      c_certif1: 'تو صحنه‌هایی که Bek بازی کرد، چی می‌خوره؟ هر کدوم رو با «*un*» یا «*une*» بنویس.',
      quipCompOk: 'هر سه تا، با حرف تعریف درست. دقیقاً. و اون چیزی نمی‌گه: بازیگره.',
      c_rep: 'دیالوگ کاملاً به‌هم ریخته. هر کلمه رو بذار تو خونه‌ی خودش، *از چپ به راست*.',
      repApres1: 'یه فیلم. حداقل فیلم‌نامه سلیقه داره.',
      intro4: 'حالا می‌گه چی دوست داره. نقشش رو خیلی جدی گرفته. می‌بینی، بازیش تأثیرگذاره.',
      fin4: 'خوردن، نگاه کردن، دوست داشتن: نمایش داره شکل می‌گیره. یه شاهکار واقعی.',
      quipAimePoutine: 'تو این صحنه، عاشق poutine‌ه. تمام دلش رو می‌ذاره.',
      quipAimeManger: 'خوردن. یه خط اصلی واقعی تو این نمایش.',
      intro3: 'این بار نمی‌خوره. نگاه می‌کنه. یه ظرافته، می‌دونم.',
      finSuite: 'صحنه‌ی اول با موفقیت تموم شد. بقیه هم هست.',
      fin3: 'حالا می‌تونی بگی به چی نگاه می‌کنی و چی می‌خوری. اشتباهشون نگیر. تا جایی که من از آدما می‌فهمم، این دو تا دو کار متفاوتن.'
    },
    sv: {
      retour_etape: 'Tillbaka',
      son: 'Ljud',
      suite: 'Nästa',
      continuer: 'Fortsätt',
      valider: 'Kontrollera',
      c_mange: 'Tryck på orden för att höra dem.',
      c_lire: 'Tryck på orden för att höra dem och se vad de betyder.',
      c_ecrire_part: 'Fyll i orden som saknas.',
      c_ecrire: 'Skriv meningen på franska.',
      c_image: 'Du är Bek. Vad *gör* du nu?',
      c_audio: 'Lyssna och välj sedan rätt ord.',
      reecouter: 'Lyssna igen',
      bande_voir: 'Visa orden', bande_cacher: 'Dölj orden', sans_son: 'Jag hör ingenting',
      construire_vide: 'Tryck på orden för att bygga din mening.',
      role_s: 'subjekt',
      role_v: 'verb',
      role_o: 'objekt',
      genre_m: 'maskulinum',
      genre_f: 'femininum',
      noteE_titre: 'Anmärkning',
      noteE: 'På franska ändrar verbet ändelse efter vem som gör något (på svenska ändras det inte efter person). Efter ”je” slutar verb på -er med -e: je mange. Det -e:et hörs inte.',
      tr_mange: 'Jag äter.',
      tr_sandwich: 'Jag äter en macka.',
      tr_poutine: 'Jag äter en poutine.',
      tr_parle: 'Jag talar franska.',
      sens_je: 'jag',
      sens_mange: 'äta',
      sens_parle: 'tala',
      sens_un: 'en (maskulint ord)',
      sens_une: 'en (feminint ord)',
      sens_sandwich: 'macka',
      sens_poutine: 'poutine (pommes frites, ostbitar och sås)',
      sens_francais: 'det franska språket',
      quipErreur: ['Nästan. Vilket på franska, precis som överallt, betyder ”nej”.', 'Ta den tid du behöver. Jag har all min.', 'Intressant. Men nej.'],
      astuceClavier: 'Tips: du kan ocks\u00e5 skriva orden med tangentbordet.',
      quipOk: ['Så där.', 'Precis.', 'Inte illa alls.', 'Vi kommer framåt.'],
      quipUne: 'En ”une” poutine, inte ”un”. Grammatiken bestämmer, inte du.',
      quipReponse: 'Här är svaret. Berätta det inte för någon.',
      quipAccent: 'Nästan! Titta på accenterna.',
      quipSansSon: 'Inget ljud? Här är texten. Jag säger ingenting.',
      cult_titre: 'Visste du det?',
      cult_sandwich: 'Enligt legenden kommer ordet ”sandwich” från en engelsk earl som åt sitt kött mellan två brödskivor för att inte lämna sitt kortspel.',
      cult_poutine: 'Poutine består av pommes frites, ostbitar (som ”gnisslar” mot tänderna) och brun sås. Den föddes i Québec i slutet av 1950-talet, och flera byar tvistar om äran.',
      sens_le: 'den/det (maskulint ord: det vi pratar om)',
      sens_la: 'den (feminint ord: det vi pratar om)',
      sens_pizza: 'pizza',
      tr_sandwichle: 'Jag äter smörgåsen.',
      tr_poutinela: 'Jag äter poutinen.',
      tr_pizzaune: 'Jag äter en pizza.',
      tr_pizzala: 'Jag äter pizzan.',
      noteL_titre: 'Anmärkning',
      noteL: '”un” och ”une” fungerar som ”en” och ”ett”: något nytt, en av flera. ”le” och ”la” motsvarar den bestämda formen (”-en”, ”-et”), men står framför ordet: det vi pratar om, det vi redan känner till. Maskulint: un → le. Feminint: une → la.',
      c_nouveau: 'Något *nytt* dyker upp. Bygg meningen.',
      c_connu: 'Det är samma sak, men nu *känner* du till den. Bygg meningen.',
      quipNouveau: 'Något nytt dyker upp: vi säger ”un” eller ”une”.',
      quipConnu: 'Samma sak, nu känd: vi säger ”le” eller ”la”.',
      quipLe: 'Maskulint, alltså ”le”. Inte ”la”.',
      quipLa: 'Feminint, alltså ”la”. Inte ”le”.',
      quipDef: 'Vi pratar om något vi redan känner till: ”le” eller ”la”, inte ”un” eller ”une”.',
      quipIndef: 'Något nytt: ”un” eller ”une”, inte ”le” eller ”la”.',
      quipUne2: 'Feminint: ”une”, inte ”un”. Samma regel som nyss.',
      quipUn2: 'Maskulint: ”un”, inte ”une”. Samma regel som nyss.',
      quipLeSandwich: 'Smörgåsen. Den hon vid det här laget känner utan och innan.',
      quipPizza: 'En pizza. Om den här tvistar åtminstone ingen.',
      cult_pizza: 'Ordet ”pizza” kommer från italienskan. På franska är det feminint: une pizza, la pizza.',
      sens_joue: 'spela / leka (jag spelar)',
      tr_regpoutinela: 'Jag tittar på poutinen.',
      tr_regsandwichle: 'Jag tittar på smörgåsen.',
      tr_jejoue: 'Jag spelar.',
      quipRegSandwichLe: 'Samma smörgås. Hon känner den nu. Hon äter den ändå inte.',
      quipJeJoue: 'Med ”je” förlorar verbet sitt -r: jouer → joue. Som mange, som regarde.',
      reprise: 'Vi fortsätter där vi slutade. Jag har inte glömt något, som du ser.',
      quitter_titre: 'Avsluta och fortsätta senare?',
      quitter_info: 'Dina framsteg är sparade.',
      quitter_oui: 'Avsluta',
      quitter_non: 'Stanna',
      c_dictee: '*Lyssna*, och *skriv det du hör*. Ordlistan är ett stöd: du kan inte *trycka* på den.',
      c_ecoute_ecris: '*Lyssna*, och *skriv det du hör*.',
      val_bouton: 'Be en lärare bekräfta', val_envoyee: 'Skickat! En lärare tittar på dina svar, även om du inte är där. De är sparade.', val_pas_abonne: 'Det här alternativet är för elever som har lektioner med en lärare.', val_expire: 'Ditt stöd online har tagit slut. Din lärare kan förnya det tillsammans med dig.', val_invite: 'Skapa ett konto för att be om bekräftelse.', val_erreur: 'Det går inte just nu. Dina svar är sparade: försök igen lite senare.',
      rev_offre: 'Vill du ha en *repetition* före provet? Jag gör en sammanfattning av det du har lärt dig.', rev_oui: 'Ja tack', rev_non: 'Nej, det är lugnt', rev_titre: 'Min repetition', rev_phrases: 'Meningar att minnas', rev_regles: 'Bra att veta', rev_obs: 'Titta noga! Såg du vad Bek äter? Det kan vara viktigt.', rev_pret: 'Starta provet', rev_ecoute: 'Tryck på en mening för att höra den.', rev_mode_liste: 'Lista', rev_mode_themes: 'Efter ämne', rev_themes_aide: 'Välj ett eller flera ämnen.', ep_avert: 'Innan du börjar: förbered dig väl och se till att du har tid att svara. Om du lämnar under provet räknas obekräftade svar som fel.', quitter_titre_ep: 'Lämna provet?', quitter_info_ep: 'Obekräftade svar räknas som fel, och att du avbröt noteras.', sig_lien: 'Rapportera ett problem', sig_type1: 'Mitt svar borde godkännas', sig_type2: 'Inspelningen stämmer inte', sig_message_ph: 'Detaljer (valfritt)', sig_envoyer: 'Skicka', sig_annuler: 'Avbryt', sig_merci: 'Tack! En lärare tittar på det.', sig_reserve: 'Rapportering är bara för elever med aktivt onlinestöd från en lärare.', sig_limite: 'Du har redan skickat flera rapporter i dag. Försök igen i morgon.', sig_erreur: 'Det går inte just nu. Försök igen lite senare.', ev_intro: 'Du har valt att hjälpa Bek, så jag måste försäkra mig om att du hjälper henne på rätt sätt: jag kommer att bedöma dina färdigheter. Försök svara på nästa frågor utan min hjälp.', ev_100: 'Inte ett enda fel! Jag kan knappt tro det… Bek är i goda händer!', ev_90: 'Mycket bra! Jag är trygg: Bek kan lita på dig.', ev_80: 'Bra. Jag är nöjd med ditt arbete.', ev_60: 'Inte illa, men inte tillräckligt stabilt än. Jag föreslår att du repeterar {x} innan du fortsätter.', ev_rep: 'Det är för många fel i samma avsnitt. Jag ber dig göra om avsnitt {x} innan du fortsätter. Beks minnen är sköra: vi får inte skada dem.', ev_bas: 'Det är inte tillräckligt stabilt än, och jag vill inte riskera Beks minnen. Jag ber dig gå igenom {x} igen innan du fortsätter.',
      noteG_titre: 'Maskulinum och femininum',
      noteG: 'Som på svenska (en/ett) har franska substantiv ett genus, men på franska finns det bara två: maskulinum och femininum. Det stämmer inte alltid med svenskan. Lär dig varje ord tillsammans med det lilla ordet framför (un, une): “un sandwich” (maskulinum), “une poutine” (femininum).',
      c_rappel: 'Du har redan sett den här meningen. *Bygg den* från minnet.', c_finale: 'Fyll i *slutet* på verbet.',
      tr_regfilmle: 'Jag tittar på filmen.', tr_regpizzaune: 'Jag tittar på en pizza.', tr_regpizzala: 'Jag tittar på pizzan.', tr_aimemangersandwich: 'Jag gillar att äta en macka.', tr_aimemangerpizza: 'Jag gillar att äta pizzan.', tr_aimeregfilm: 'Jag gillar att titta på en film.',
      liste_mots: 'Ord du kan använda',
      c_aimeq: 'Du är Bek. Vad gillar du att *göra*? Skriv en *hel mening*.',
      lec_certif: 'Nu kommer frågor om Bek. För att svara måste du minnas vad du har lärt dig om henne. Det finns inget att välja mellan: skriv själv. Jag kontrollerar ditt svar, och det sparas. Du kan ha fel. Men det kan få konsekvenser senare.',
      quipCompEssai: 'Inte än. De gröna rutorna är rätt. Rätta de andra. Ett sista försök.',
      quipCompFin: 'Inte den här gången. Hon äter en smörgås, en poutine och en pizza. Noterat.',
      comp_reponse: 'Svar: un sandwich, une poutine, une pizza.',
      lec_libre: 'Den här frågan har inget rätt eller fel svar. En lärare kanske läser det. En lista med verb kan hjälpa, men din egen ordbok är ännu bättre: använd den.',
      c_libre: 'Nu är det din tur: vad gillar du att *göra*? Skriv *en mening på tre ord*: ”*je*” + ”*aimer*” + ett *verb*.',
      libre_trois: 'Det är inte tre ord: je + aime + ett verb. Rätta det, eller bekräfta igen för att behålla ditt svar.',
      gloss_titre: 'Vanliga verb',
      gloss_dico: 'Saknas något? Slå upp det i din egen ordbok: det är en mycket bra vana.',
      gloss_liste: [
        'manger — äta',
        'boire — dricka',
        'regarder — titta',
        'jouer — spela',
        'étudier — studera',
        'lire — läsa',
        'écouter — lyssna',
        'chanter — sjunga',
        'danser — dansa',
        'dormir — sova',
        'marcher — gå',
        'dessiner — rita',
        'cuisiner — laga mat',
        'nager — simma',
        'voyager — resa'
      ],
      passer: 'Hoppa över',
      quipLibre: 'Tack. Det är sparat.',
      copier: 'Kopiera',
      copie: 'Kopierat!',
      toutCopier: 'Kopiera allt',
      recap_titre: 'Dina svar',
      lec_defi: 'En sista utmaning. Inga tips. Lyckas du räknas det. Misslyckas du räknas det också.',
      c_defi1: 'Utmaning (1/2). Här är ett verb. Böj det med ”*je*” i *presens*.',
      sens_etudier: 'studera',
      c_defi2: 'Utmaning (2/2). Kombinera ”*étudier*” med ”*aimer*”, med ”*je*”. Skriv en mening.',
      presqueAccent: 'Godkänt. Men titta på accenterna.',
      presqueApostrophe: 'Godkänt. Men glöm inte apostrofen.',
      quipEchec: 'Inte den här gången. Noterat. Vi går vidare.',
      tr_aimepizza: 'Jag gillar pizza.',
      repApres3: 'Jag gillar pizza. Äntligen en bestämd åsikt.',
      repApres5: 'En mening kvar. Du kan gissa vilken.',
      sens_j: 'jag (”je” framför vokal)',
      sens_aime: 'gilla / älska',
      sens_manger: 'äta (infinitiv)',
      sens_regarder: 'titta (infinitiv)',
      sens_jouer: 'spela (infinitiv)',
      sens_tele: 'tv (kort för télévision)',
      tr_aimepoutine: 'Jag gillar poutine.',
      tr_aimemanger: 'Jag gillar att äta.',
      tr_aimetele: 'Jag gillar att titta på tv.',
      tr_aimejouer: 'Jag gillar att spela.',
      tr_aimeregpoutine: 'Jag gillar att titta på poutine.',
      tr_aimemangerpoutine: 'Jag gillar att äta poutine.',
      noteJ_titre: 'Anmärkning',
      noteJ: '”je” framför vokal blir ”j’”: je + aime → j’aime. Apostrofen ersätter det ”e” som faller bort, och de två orden uttalas som ett. Framför konsonant ändras ingenting: je mange. Det händer också med andra små ord, som ”le” och ”la”.',
      noteI_titre: 'Anmärkning',
      noteI: 'Efter ”aimer” står verbet i infinitiv, så som det står i ordboken. Den slutar på -er: mang-er, regard-er, jou-er. Det är verbet utan ”je”.',
      quipJe: 'Framför ”aime” blir ”je” ”j’”. Vokaler förtjänar respekt.',
      quipInf: 'Efter ”j’aime” står verbet i infinitiv: -er, inte -e.',
      quipApostrophe: 'Nästan! Glöm inte apostrofen.',
      quipAimeJouer: 'Att spela. Vad då? Hon säger inte. Ännu ett mysterium.',
      quipAimeRegPoutine: 'Att titta på poutine. Där är vi igen. Fortfarande kontemplativ.',
      cult_tele: 'I Québec liksom i Frankrike säger man mest ”la télé”. Det är en förkortning av ”télévision”, ett feminint ord.',
      sens_regarde: 'titta',
      sens_film: 'film',
      tr_regarde: 'Jag tittar.',
      tr_film: 'Jag tittar på en film.',
      tr_regpoutine: 'Jag tittar på en poutine.',
      tr_regsandwich: 'Jag tittar på en smörgås.',
      noteR_titre: 'Anmärkning',
      noteR: 'Ännu ett verb på -er: je regard-e. Och man ”regarde” något direkt: inget litet ord mellan verbet och det man tittar på. Inget ”på”.',
      quipFilm: 'En film. Äntligen något förnuftigt.',
      quipRegPoutine: 'Att titta på en poutine. Så… kontemplativt.',
      quipRegSandwich: 'Hon tittar på smörgåsen. Hon är hungrig, men hon väntar. Beundransvärt.',
      quipVerbe: 'Hon äter inte. Hon tittar. Verbet spelar roll.',
      quipFilmMange: 'Äta en film. Originellt. Men nej.',
      quipUn: '”Un film”, inte ”une”. Ordet är maskulint.',
      cult_film: 'Ordet ”film” kommer från engelskan, där det betydde ett tunt skikt. På franska är det maskulint: un film.',
      titre: 'Läsarens provkörning',
      quitter: 'Lämna provkörningen',
      intro: 'Det är mitt ansvar att utbilda dig ordentligt, så att vi inte förstör Beks minnen.\nMen jag måste erkänna en sak: jag har aldrig undervisat i franska.\nSå… vi provar några enkla meningar för att se vad som fastnar. Sedan justerar jag.\nHänger du med? Bra.\nJag har bett Bek spela skådespelerska, och jag har laddat ner några gratis rekvisita. Då hoppas jag att du förstår lättare. Kamera, action!',
      bande_ordre: 'Meningens ord, i en enda röra',
      c_ordre: 'Bek har glömt sin replik… Lägg orden *i rätt ordning*.',
      quipHesite: ['Jag säger ingenting. Jag beundrar taket.', 'Är du kvar? Jag väntar. Det är min specialitet.'],
      quipPoutine: 'Gaffel efter gaffel. Det kallar jag engagemang.',
      quipSandwich: 'Hon verkar älska sin macka. Mycket trovärdigt.',
      fin: 'Första scenen klar. Nu kan du säga vad du äter. Funkade det? Det funkade! Jag menar… självklart. Jag är ju en avancerad AI-modell.',
      intro2: 'Samma skådespelerska, samma aptit. Men lyssna noga: det lilla ordet framför «sandwich» har ändrats.',
      fin2: 'Nu ser du skillnaden mellan något nytt och något du redan känner till. Allt verkar gå bra. Puh. Eh, inget puh. Jag har full kontroll.',
      quipLaPoutine: 'Poutinen har vi redan sett: därför «la».',
      quipRegPoutineLa: 'Poutinen. Den här gången tittar hon bara på den. Manuset kräver det.',
      intro5: 'Alla scener efter varandra. Jag säger inte ett ord. Ja… nästan inte.',
      fin5: 'Fyra scener, sex meningar, inte en matbit i onödan.',
      intro6: 'Sista scenen. Ingen viskar replikerna åt dig. Vissa saker kan bara en människa göra: lyssna, skriva, minnas. Det här är inte på riktigt än… men det du skriver kommer att bedömas. Då får jag veta om jag gör ett bra jobb. Jag menar… om du gör ett bra jobb.',
      fin6: 'Ridå! Det du skrev är sparat i mitt minne. Japp! Jag har ett.',
      c_certif1: 'I scenerna som Bek spelade, vad äter hon? Skriv varje sak med «*un*» eller «*une*».',
      quipCompOk: 'Alla tre, med rätt artikel. Stämmer. Och hon säger inte ett ord: hon är skådespelerska.',
      c_rep: 'Repliken har blandats ihop helt. Lägg varje ord i sin ruta, *från vänster till höger*.',
      repApres1: 'En film. Manuset har åtminstone smak.',
      intro4: 'Nu berättar hon vad hon gillar. Hon tar sin roll på stort allvar. Du ska se: hennes spel är rörande.',
      fin4: 'Äta, titta, gilla: pjäsen tar form. Ett riktigt mästerverk.',
      quipAimePoutine: 'I scenen älskar hon poutine. Hon ger allt.',
      quipAimeManger: 'Äta. En verklig röd tråd i pjäsen.',
      intro3: 'Den här gången äter hon inte. Hon tittar. En nyans, jag vet.',
      finSuite: 'Första scenen klar. Det kommer fler.',
      fin3: 'Nu kan du säga vad du tittar på och vad du äter. Blanda inte ihop dem. De är två olika handlingar, så vitt jag förstår människor.'
    },
    no: {
      retour_etape: 'Tilbake',
      son: 'Lyd',
      suite: 'Neste',
      continuer: 'Fortsett',
      valider: 'Sjekk',
      c_mange: 'Trykk på ordene for å høre dem.',
      c_lire: 'Trykk på ordene for å høre dem og se hva de betyr.',
      c_ecrire_part: 'Fyll inn ordene som mangler.',
      c_ecrire: 'Skriv setningen på fransk.',
      c_image: 'Du er Bek. Hva *gjør* du nå?',
      c_audio: 'Lytt, og velg så de riktige ordene.',
      reecouter: 'Lytt igjen',
      bande_voir: 'Vis ordene', bande_cacher: 'Skjul ordene', sans_son: 'Jeg hører ingenting',
      construire_vide: 'Trykk på ordene for å bygge setningen din.',
      role_s: 'subjekt',
      role_v: 'verb',
      role_o: 'objekt',
      genre_m: 'maskulin',
      genre_f: 'feminin',
      noteE_titre: 'Merk',
      noteE: 'På fransk endrer verbet ending etter hvem som gjør noe (på norsk endres det ikke etter person). Etter «je» ender verb på -er med -e: je mange. Den -e-en høres ikke.',
      tr_mange: 'Jeg spiser.',
      tr_sandwich: 'Jeg spiser en sandwich.',
      tr_poutine: 'Jeg spiser en poutine.',
      tr_parle: 'Jeg snakker fransk.',
      sens_je: 'jeg',
      sens_mange: 'spise',
      sens_parle: 'snakke',
      sens_un: 'en (maskulint ord)',
      sens_une: 'en (feminint ord)',
      sens_sandwich: 'sandwich',
      sens_poutine: 'poutine (pommes frites, osteklumper og saus)',
      sens_francais: 'det franske språket',
      quipErreur: ['Nesten. Som på fransk, som overalt ellers, betyr «nei».', 'Ta deg tid. Jeg har all min.', 'Interessant. Men nei.'],
      astuceClavier: 'Tips: du kan ogs\u00e5 skrive ordene med tastaturet.',
      quipOk: ['Sånn.', 'Nettopp.', 'Ikke verst.', 'Vi kommer fremover.'],
      quipUne: 'En «une» poutine, ikke «un». Grammatikken bestemmer, ikke du.',
      quipReponse: 'Her er svaret. Ikke si det til noen.',
      quipAccent: 'Nesten! Se på aksentene.',
      quipSansSon: 'Ingen lyd? Her er teksten. Jeg sier ingenting.',
      cult_titre: 'Visste du at …?',
      cult_sandwich: 'Ifølge legenden kommer ordet «sandwich» fra en engelsk jarl som spiste kjøttet sitt mellom to brødskiver for ikke å forlate kortspillet.',
      cult_poutine: 'Poutine består av pommes frites, osteklumper (som «knirker» mellom tennene) og brun saus. Den oppstod i Québec på slutten av 1950-tallet, og flere landsbyer krangler om æren.',
      sens_le: 'den/det (maskulint ord: det vi snakker om)',
      sens_la: 'den (feminint ord: det vi snakker om)',
      sens_pizza: 'pizza',
      tr_sandwichle: 'Jeg spiser sandwichen.',
      tr_poutinela: 'Jeg spiser poutinen.',
      tr_pizzaune: 'Jeg spiser en pizza.',
      tr_pizzala: 'Jeg spiser pizzaen.',
      noteL_titre: 'Merknad',
      noteL: '«un» og «une» fungerer som «en», «ei» og «et»: noe nytt, én blant flere. «le» og «la» tilsvarer den bestemte formen («-en», «-a», «-et»), men står foran ordet: det vi snakker om, det vi allerede kjenner. Maskulint: un → le. Feminint: une → la.',
      c_nouveau: 'Noe *nytt* dukker opp. Bygg setningen.',
      c_connu: 'Det er det samme, men nå *kjenner* du det. Bygg setningen.',
      quipNouveau: 'Noe nytt dukker opp: vi sier «un» eller «une».',
      quipConnu: 'Det samme, nå kjent: vi sier «le» eller «la».',
      quipLe: 'Maskulint, altså «le». Ikke «la».',
      quipLa: 'Feminint, altså «la». Ikke «le».',
      quipDef: 'Vi snakker om noe vi allerede kjenner: «le» eller «la», ikke «un» eller «une».',
      quipIndef: 'Noe nytt: «un» eller «une», ikke «le» eller «la».',
      quipUne2: 'Feminint: «une», ikke «un». Samme regel som i sted.',
      quipUn2: 'Maskulint: «un», ikke «une». Samme regel som i sted.',
      quipLeSandwich: 'Sandwichen. Den hun nå kjenner ut og inn.',
      quipPizza: 'En pizza. Om denne krangler i hvert fall ingen.',
      cult_pizza: 'Ordet «pizza» kommer fra italiensk. På fransk er det feminint: une pizza, la pizza.',
      sens_joue: 'spille / leke (jeg spiller)',
      tr_regpoutinela: 'Jeg ser på poutinen.',
      tr_regsandwichle: 'Jeg ser på sandwichen.',
      tr_jejoue: 'Jeg spiller.',
      quipRegSandwichLe: 'Den samme sandwichen. Hun kjenner den nå. Hun spiser den likevel ikke.',
      quipJeJoue: 'Med «je» mister verbet -r: jouer → joue. Som mange, som regarde.',
      reprise: 'Vi fortsetter der vi slapp. Jeg har ikke glemt noe, som du ser.',
      quitter_titre: 'Avslutte og fortsette senere?',
      quitter_info: 'Fremgangen din er lagret.',
      quitter_oui: 'Avslutt',
      quitter_non: 'Bli',
      c_dictee: '*Lytt*, og *skriv det du hører*. Ordlisten er en hjelp: du kan ikke *trykke* på den.',
      c_ecoute_ecris: '*Lytt*, og *skriv det du hører*.',
      val_bouton: 'Be en lærer bekrefte', val_envoyee: 'Sendt! En lærer ser over svarene dine, selv om du ikke er der. De er lagret.', val_pas_abonne: 'Dette alternativet er for elever som har undervisning med en lærer.', val_expire: 'Den digitale hjelpen din er over. Læreren din kan fornye den sammen med deg.', val_invite: 'Opprett en konto for å be om bekreftelse.', val_erreur: 'Det går ikke akkurat nå. Svarene dine er lagret: prøv igjen litt senere.',
      rev_offre: 'Vil du ha en *repetisjon* før prøven? Jeg lager et sammendrag av det du har lært.', rev_oui: 'Ja takk', rev_non: 'Nei, det går bra', rev_titre: 'Min repetisjon', rev_phrases: 'Setninger å huske', rev_regles: 'Greit å vite', rev_obs: 'Se godt etter! La du merke til hva Bek spiser? Det kan være viktig.', rev_pret: 'Start prøven', rev_ecoute: 'Trykk på en setning for å høre den.', rev_mode_liste: 'Liste', rev_mode_themes: 'Etter tema', rev_themes_aide: 'Velg ett eller flere temaer.', ep_avert: 'Før du begynner: forbered deg godt og sørg for at du har tid til å svare. Hvis du avbryter under prøven, teller ubekreftede svar som feil.', quitter_titre_ep: 'Avslutte prøven?', quitter_info_ep: 'Ubekreftede svar teller som feil, og at du avbrøt blir notert.', sig_lien: 'Rapporter et problem', sig_type1: 'Svaret mitt burde godkjennes', sig_type2: 'Opptaket stemmer ikke', sig_message_ph: 'Detaljer (valgfritt)', sig_envoyer: 'Send', sig_annuler: 'Avbryt', sig_merci: 'Takk! En lærer tar en titt.', sig_reserve: 'Rapportering er bare for elever med aktiv nettstøtte fra en lærer.', sig_limite: 'Du har allerede sendt flere rapporter i dag. Prøv igjen i morgen.', sig_erreur: 'Ikke mulig akkurat nå. Prøv igjen litt senere.', ev_intro: 'Du har valgt å hjelpe Bek, så jeg må forsikre meg om at du hjelper henne på riktig måte: jeg skal vurdere ferdighetene dine. Prøv å svare på de neste spørsmålene uten min hjelp.', ev_100: 'Ikke en eneste feil! Jeg kan nesten ikke tro det… Bek er i gode hender!', ev_90: 'Veldig bra! Jeg er trygg: Bek kan stole på deg.', ev_80: 'Bra. Jeg er fornøyd med arbeidet ditt.', ev_60: 'Ikke dårlig, men ikke solid nok ennå. Jeg foreslår at du repeterer {x} før du fortsetter.', ev_rep: 'Det er for mange feil i samme del. Jeg ber deg gjøre del {x} på nytt før du fortsetter. Beks minner er skjøre: vi kan ikke ødelegge dem.', ev_bas: 'Det er ikke solid nok ennå, og jeg vil ikke risikere Beks minner. Jeg ber deg gå gjennom {x} på nytt før du fortsetter.',
      noteG_titre: 'Maskulin og feminin',
      noteG: 'Som på norsk (en/ei/et) har franske substantiv et kjønn, men på fransk finnes det bare to: maskulin og feminin. Det stemmer ikke alltid med norsk. Lær hvert ord sammen med det lille ordet foran (un, une): “un sandwich” (maskulin), “une poutine” (feminin).',
      c_rappel: 'Du har allerede sett denne setningen. *Bygg den* fra hukommelsen.', c_finale: 'Fullfør *slutten* av verbet.',
      tr_regfilmle: 'Jeg ser på filmen.', tr_regpizzaune: 'Jeg ser på en pizza.', tr_regpizzala: 'Jeg ser på pizzaen.', tr_aimemangersandwich: 'Jeg liker å spise en sandwich.', tr_aimemangerpizza: 'Jeg liker å spise pizzaen.', tr_aimeregfilm: 'Jeg liker å se på en film.',
      liste_mots: 'Ord du kan bruke',
      c_aimeq: 'Du er Bek. Hva liker du å *gjøre*? Skriv en *hel setning*.',
      lec_certif: 'Nå kommer spørsmål om Bek. For å svare må du huske det du har lært om henne. Det er ingenting å velge mellom: skriv selv. Jeg sjekker svaret ditt, og det blir lagret. Du kan ta feil. Men det kan få konsekvenser senere.',
      quipCompEssai: 'Ikke ennå. De grønne rutene er riktige. Rett de andre. Ett siste forsøk.',
      quipCompFin: 'Ikke denne gangen. Hun spiser en sandwich, en poutine og en pizza. Notert.',
      comp_reponse: 'Svar: un sandwich, une poutine, une pizza.',
      lec_libre: 'Dette spørsmålet har ikke noe riktig eller galt svar. En lærer kan komme til å lese det. En liste med verb kan hjelpe, men din egen ordbok er enda bedre: bruk den.',
      c_libre: 'Nå er det din tur: hva liker du å *gjøre*? Skriv *én setning på tre ord*: «*je*» + «*aimer*» + et *verb*.',
      libre_trois: 'Det er ikke tre ord: je + aime + et verb. Rett det, eller bekreft på nytt for å beholde svaret ditt.',
      gloss_titre: 'Vanlige verb',
      gloss_dico: 'Mangler det ett? Slå det opp i din egen ordbok: det er en veldig god vane.',
      gloss_liste: [
        'manger — spise',
        'boire — drikke',
        'regarder — se på',
        'jouer — spille',
        'étudier — studere',
        'lire — lese',
        'écouter — lytte',
        'chanter — synge',
        'danser — danse',
        'dormir — sove',
        'marcher — gå',
        'dessiner — tegne',
        'cuisiner — lage mat',
        'nager — svømme',
        'voyager — reise'
      ],
      passer: 'Hopp over',
      quipLibre: 'Takk. Det er lagret.',
      copier: 'Kopier',
      copie: 'Kopiert!',
      toutCopier: 'Kopier alt',
      recap_titre: 'Svarene dine',
      lec_defi: 'En siste utfordring. Ingen hint. Klarer du det, teller det. Mislykkes du, teller det også.',
      c_defi1: 'Utfordring (1/2). Her er et verb. Bøy det med «*je*» i *presens*.',
      sens_etudier: 'studere',
      c_defi2: 'Utfordring (2/2). Kombiner «*étudier*» med «*aimer*», med «*je*». Skriv en setning.',
      presqueAccent: 'Godtatt. Men se på aksentene.',
      presqueApostrophe: 'Godtatt. Men ikke glem apostrofen.',
      quipEchec: 'Ikke denne gangen. Notert. Vi går videre.',
      tr_aimepizza: 'Jeg liker pizza.',
      repApres3: 'Jeg liker pizza. Endelig en klar mening.',
      repApres5: 'Én setning igjen. Du kan gjette hvilken.',
      sens_j: 'jeg («je» foran vokal)',
      sens_aime: 'like / elske',
      sens_manger: 'spise (infinitiv)',
      sens_regarder: 'se på (infinitiv)',
      sens_jouer: 'spille (infinitiv)',
      sens_tele: 'tv (kort for télévision)',
      tr_aimepoutine: 'Jeg liker poutine.',
      tr_aimemanger: 'Jeg liker å spise.',
      tr_aimetele: 'Jeg liker å se på tv.',
      tr_aimejouer: 'Jeg liker å spille.',
      tr_aimeregpoutine: 'Jeg liker å se på poutine.',
      tr_aimemangerpoutine: 'Jeg liker å spise poutine.',
      noteJ_titre: 'Merknad',
      noteJ: '«je» foran vokal blir «j’»: je + aime → j’aime. Apostrofen erstatter den «e»-en som faller bort, og de to ordene uttales som ett. Foran konsonant endres ingenting: je mange. Det skjer også med andre små ord, som «le» og «la».',
      noteI_titre: 'Merknad',
      noteI: 'Etter «aimer» står verbet i infinitiv, slik det står i ordboken. Den ender på -er: mang-er, regard-er, jou-er. Det er verbet uten «je».',
      quipJe: 'Foran «aime» blir «je» til «j’». Vokaler fortjener respekt.',
      quipInf: 'Etter «j’aime» står verbet i infinitiv: -er, ikke -e.',
      quipApostrophe: 'Nesten! Ikke glem apostrofen.',
      quipAimeJouer: 'Å spille. Hva da? Hun sier det ikke. Enda et mysterium.',
      quipAimeRegPoutine: 'Å se på poutine. Der er vi igjen. Fortsatt kontemplativ.',
      cult_tele: 'I Québec som i Frankrike sier man oftest «la télé». Det er en forkortelse av «télévision», et feminint ord.',
      sens_regarde: 'se på',
      sens_film: 'film',
      tr_regarde: 'Jeg ser.',
      tr_film: 'Jeg ser på en film.',
      tr_regpoutine: 'Jeg ser på en poutine.',
      tr_regsandwich: 'Jeg ser på en sandwich.',
      noteR_titre: 'Merknad',
      noteR: 'Enda et verb på -er: je regard-e. Og man «regarde» noe direkte: intet lite ord mellom verbet og det man ser på. Ingen «på».',
      quipFilm: 'En film. Endelig noe fornuftig.',
      quipRegPoutine: 'Å se på en poutine. Så … kontemplativt.',
      quipRegSandwich: 'Hun ser på sandwichen. Hun er sulten, men hun venter. Beundringsverdig.',
      quipVerbe: 'Hun spiser ikke. Hun ser. Verbet teller.',
      quipFilmMange: 'Å spise en film. Originalt. Men nei.',
      quipUn: '«Un film», ikke «une». Ordet er maskulint.',
      cult_film: 'Ordet «film» kommer fra engelsk, der det betydde et tynt lag. På fransk er det maskulint: un film.',
      titre: 'Leserens prøvekjøring',
      quitter: 'Forlat prøvekjøringen',
      intro: 'Det er mitt ansvar å lære deg opp ordentlig, slik at vi ikke ødelegger Beks minner.\nMen jeg må innrømme noe: jeg har aldri undervist i fransk.\nSå… vi prøver noen enkle setninger for å se hva som fester seg. Etterpå justerer jeg kursen.\nHenger du med? Fint.\nJeg har bedt Bek spille skuespillerinne, og jeg har lastet ned noen gratis rekvisitter. Da forstår du forhåpentligvis lettere. Action!',
      bande_ordre: 'Ordene i setningen, i rot',
      c_ordre: 'Bek har glemt replikken sin… Sett ordene *i riktig rekkefølge*.',
      quipHesite: ['Jeg sier ingenting. Jeg beundrer taket.', 'Er du der fortsatt? Jeg venter. Det er spesialiteten min.'],
      quipPoutine: 'Gaffel etter gaffel. Det kaller jeg engasjement.',
      quipSandwich: 'Hun ser ut til å elske sandwichen sin. Veldig overbevisende.',
      fin: 'Første scene er i boks. Nå kan du si hva du spiser. Funket det? Det funket! Jeg mener… selvfølgelig. Jeg er tross alt en avansert AI-modell.',
      intro2: 'Samme skuespillerinne, samme appetitt. Men hør nøye etter: det lille ordet foran «sandwich» har endret seg.',
      fin2: 'Nå ser du forskjellen på noe nytt og noe du allerede kjenner. Alt ser ut til å gå fint. Puh. Eh, ikke puh. Jeg har full kontroll.',
      quipLaPoutine: 'Poutinen har vi sett før: derfor «la».',
      quipRegPoutineLa: 'Poutinen. Denne gangen ser hun bare på den. Manuset krever det.',
      intro5: 'Alle scenene på rad. Jeg sier ikke et ord. Vel… nesten ikke.',
      fin5: 'Fire scener, seks setninger, ikke en matbit bortkastet.',
      intro6: 'Siste scene. Ingen hvisker replikkene til deg. Noen ting kan bare et menneske gjøre: lytte, skrive, huske. Dette er ikke det virkelige ennå… men det du skriver blir vurdert. Da får jeg vite om jeg gjør en god jobb. Jeg mener… om du gjør en god jobb.',
      fin6: 'Teppe! Det du skrev, er lagret i minnet mitt. Jepp! Jeg har et.',
      c_certif1: 'I scenene Bek har spilt, hva spiser hun? Skriv hver av dem med «*un*» eller «*une*».',
      quipCompOk: 'Alle tre, med riktig artikkel. Stemmer. Og hun sier ikke et ord: hun er skuespillerinne.',
      c_rep: 'Replikken er helt blandet. Legg hvert ord i sin rute, *fra venstre til høyre*.',
      repApres1: 'En film. Manuset har i alle fall smak.',
      intro4: 'Nå forteller hun hva hun liker. Hun tar rollen sin på dypeste alvor. Du skal se: spillet hennes er rørende.',
      fin4: 'Spise, se, like: stykket tar form. Et sant mesterverk.',
      quipAimePoutine: 'I scenen elsker hun poutine. Hun gir alt.',
      quipAimeManger: 'Spise. En ekte rød tråd i stykket.',
      intro3: 'Denne gangen spiser hun ikke. Hun ser. En nyanse, jeg vet.',
      finSuite: 'Første scene er i boks. Det kommer flere.',
      fin3: 'Nå kan du si hva du ser på og hva du spiser. Ikke bland dem sammen. De er to forskjellige handlinger, så vidt jeg forstår av mennesker.'
    },
    ru: {
      retour_etape: 'Назад',
      son: 'Звук',
      suite: 'Далее',
      continuer: 'Продолжить',
      valider: 'Проверить',
      c_mange: 'Нажимай на слова, чтобы их услышать.',
      c_lire: 'Нажимай на слова, чтобы услышать их и увидеть значение.',
      c_ecrire_part: 'Впиши недостающие слова.',
      c_ecrire: 'Напиши предложение по-французски.',
      c_image: 'Ты — Bek. Что ты *делаешь* сейчас?',
      c_audio: 'Послушай и выбери правильные слова.',
      reecouter: 'Послушать ещё раз',
      bande_voir: 'Показать слова', bande_cacher: 'Скрыть слова', sans_son: 'Я ничего не слышу',
      construire_vide: 'Нажимай на слова, чтобы составить своё предложение.',
      role_s: 'подлежащее',
      role_v: 'глагол',
      role_o: 'дополнение',
      genre_m: 'мужской род',
      genre_f: 'женский род',
      noteE_titre: 'Заметка',
      noteE: 'После «je» глаголы на -er оканчиваются на -e. Это -e не произносится.',
      tr_mange: 'Я ем.',
      tr_sandwich: 'Я ем бутерброд.',
      tr_poutine: 'Я ем poutine.',
      tr_parle: 'Я говорю по-французски.',
      sens_je: 'я',
      sens_mange: 'есть (кушать)',
      sens_parle: 'говорить',
      sens_un: 'один (слово мужского рода)',
      sens_une: 'одна (слово женского рода)',
      sens_sandwich: 'бутерброд',
      sens_poutine: 'poutine (картофель фри, сырные гранулы и соус)',
      sens_francais: 'французский язык',
      quipErreur: ['Почти. Что по-французски, как и везде, означает «нет».', 'Не торопись. У меня времени сколько угодно.', 'Интересно. Но нет.'],
      astuceClavier: '\u041f\u043e\u0434\u0441\u043a\u0430\u0437\u043a\u0430: \u0441\u043b\u043e\u0432\u0430 \u043c\u043e\u0436\u043d\u043e \u0432\u0432\u043e\u0434\u0438\u0442\u044c \u0438 \u0441 \u043a\u043b\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044b.',
      quipOk: ['Вот так.', 'Именно.', 'Совсем неплохо.', 'Мы продвигаемся.'],
      quipUne: 'Poutine — «une», а не «un». Решает грамматика, а не ты.',
      quipReponse: 'Вот ответ. Никому не рассказывай.',
      quipAccent: 'Почти! Посмотри на ударения и значки.',
      quipSansSon: 'Нет звука? Вот текст. Я ничего не скажу.',
      cult_titre: 'Знаешь ли ты?',
      cult_sandwich: 'Согласно легенде, слово «sandwich» пришло от английского графа, который ел мясо между двумя ломтями хлеба, чтобы не отрываться от карточной игры.',
      cult_poutine: 'Poutine состоит из картофеля фри, сырных гранул (которые «скрипят» на зубах) и коричневого соуса. Блюдо появилось в Квебеке в конце 1950-х, и несколько городков спорят за честь его изобретения.',
      sens_le: 'определённый артикль (слово мужского рода: то, о чём мы говорим)',
      sens_la: 'определённый артикль (слово женского рода: то, о чём мы говорим)',
      sens_pizza: 'пицца',
      tr_sandwichle: 'Я ем этот сэндвич.',
      tr_poutinela: 'Я ем эту poutine.',
      tr_pizzaune: 'Я ем пиццу.',
      tr_pizzala: 'Я ем эту пиццу.',
      noteL_titre: 'Заметка',
      noteL: 'Во французском перед существительным почти всегда стоит маленькое слово (артикль), а в русском такого нет. «un» и «une»: что-то новое, один из многих (похоже на «какой-то», «один»). «le» и «la»: то, о чём мы говорим, то, что мы уже знаем (похоже на «этот», «тот самый»). Мужской род: un → le. Женский род: une → la.',
      c_nouveau: 'Появляется что-то *новое*. Составь предложение.',
      c_connu: 'Это то же самое, но теперь ты это *знаешь*. Составь предложение.',
      quipNouveau: 'Появляется что-то новое: мы говорим «un» или «une».',
      quipConnu: 'То же самое, теперь уже известное: мы говорим «le» или «la».',
      quipLe: 'Мужской род, значит «le». Не «la».',
      quipLa: 'Женский род, значит «la». Не «le».',
      quipDef: 'Мы говорим о том, что уже знаем: «le» или «la», а не «un» или «une».',
      quipIndef: 'Что-то новое: «un» или «une», а не «le» или «la».',
      quipUne2: 'Женский род: «une», а не «un». То же правило, что и раньше.',
      quipUn2: 'Мужской род: «un», а не «une». То же правило, что и раньше.',
      quipLeSandwich: 'Сэндвич. Тот самый, который она теперь знает как свои пять пальцев.',
      quipPizza: 'Пицца. Хотя бы тут никто не спорит.',
      cult_pizza: 'Слово «pizza» пришло из итальянского. По-французски оно женского рода: une pizza, la pizza.',
      sens_joue: 'играть (я играю)',
      tr_regpoutinela: 'Я смотрю на эту poutine.',
      tr_regsandwichle: 'Я смотрю на этот сэндвич.',
      tr_jejoue: 'Я играю.',
      quipRegSandwichLe: 'Тот же сэндвич. Теперь она его знает. И всё равно не ест.',
      quipJeJoue: 'С «je» глагол теряет -r: jouer → joue. Как mange, как regarde.',
      reprise: 'Продолжаем с того места, где остановились. Видишь, я ничего не забыл.',
      quitter_titre: 'Выйти и продолжить позже?',
      quitter_info: 'Твой прогресс сохранён.',
      quitter_oui: 'Выйти',
      quitter_non: 'Остаться',
      c_dictee: '*Слушай*, а потом *пиши то, что слышишь*. Список слов — это подсказка: на него *нельзя нажимать*.',
      c_ecoute_ecris: '*Слушай*, а потом *пиши то, что слышишь*.',
      val_bouton: 'Попросить преподавателя проверить', val_envoyee: 'Отправлено! Преподаватель проверит твои ответы, даже если тебя не будет рядом. Они сохранены.', val_pas_abonne: 'Эта функция — для тех, кто занимается с преподавателем.', val_expire: 'Срок онлайн-помощи закончился. Преподаватель может продлить его вместе с тобой.', val_invite: 'Создай аккаунт, чтобы попросить проверку.', val_erreur: 'Сейчас не получается. Ответы сохранены: попробуй чуть позже.',
      rev_offre: 'Перед проверкой хочешь *повторение*? Я подготовлю краткое изложение того, что мы прошли.', rev_oui: 'Да, пожалуйста', rev_non: 'Нет, всё в порядке', rev_titre: 'Моё повторение', rev_phrases: 'Предложения, которые надо запомнить', rev_regles: 'Что полезно знать', rev_obs: 'Смотри внимательно! Что ест Bek? Это может быть важно.', rev_pret: 'Начать проверку', rev_ecoute: 'Нажми на предложение, чтобы услышать его.', rev_mode_liste: 'Список', rev_mode_themes: 'По темам', rev_themes_aide: 'Выбери одну или несколько тем.', ep_avert: 'Перед началом: хорошо подготовься и убедись, что у тебя есть время ответить. Если ты выйдешь во время проверки, неподтверждённые ответы будут засчитаны как ошибки.', quitter_titre_ep: 'Выйти из проверки?', quitter_info_ep: 'Неподтверждённые ответы будут засчитаны как ошибки, а выход будет отмечен.', sig_lien: 'Сообщить о проблеме', sig_type1: 'Мой ответ должен быть засчитан', sig_type2: 'Запись не совпадает', sig_message_ph: 'Подробности (по желанию)', sig_envoyer: 'Отправить', sig_annuler: 'Отмена', sig_merci: 'Спасибо! Преподаватель посмотрит.', sig_reserve: 'Сообщения доступны только ученикам с активной онлайн-поддержкой преподавателя.', sig_limite: 'Сегодня уже было отправлено несколько сообщений. Попробуй завтра.', sig_erreur: 'Сейчас это невозможно. Попробуй чуть позже.', ev_intro: 'Помочь Bek — твой выбор, поэтому я должен убедиться, что ты поможешь ей как следует: я оценю твои умения. Постарайся ответить на следующие вопросы без моей помощи.', ev_100: 'Ни одной ошибки! Ни одной! Не могу поверить… Bek в надёжных руках!', ev_90: 'Очень хорошо! Я спокоен: Bek может на тебя рассчитывать.', ev_80: 'Хорошо. Я доволен твоей работой.', ev_60: 'Неплохо, но ещё недостаточно прочно. Предлагаю повторить {x}, прежде чем идти дальше.', ev_rep: 'Слишком много ошибок в одном разделе. Прошу тебя повторить раздел {x}, прежде чем идти дальше. Воспоминания Bek хрупки: мы не можем их испортить.', ev_bas: 'Пока недостаточно прочно, а я не хочу рисковать воспоминаниями Bek. Прошу тебя заново пройти {x}, прежде чем идти дальше.',
      noteG_titre: 'Мужской и женский род',
      noteG: 'Как и в русском, у французских существительных есть род, но только два: мужской и женский (среднего нет). Род часто не совпадает с русским. Учи каждое слово вместе с маленьким словом перед ним (un, une): “un sandwich” (мужской), “une poutine” (женский).',
      c_rappel: 'Это предложение уже встречалось. *Составь его* по памяти.', c_finale: 'Допиши *окончание* глагола.',
      tr_regfilmle: 'Я смотрю этот фильм.', tr_regpizzaune: 'Я смотрю на пиццу.', tr_regpizzala: 'Я смотрю на эту пиццу.', tr_aimemangersandwich: 'Я люблю есть сэндвич.', tr_aimemangerpizza: 'Я люблю есть эту пиццу.', tr_aimeregfilm: 'Я люблю смотреть фильм.',
      liste_mots: 'Слова, которые можно использовать',
      c_aimeq: 'Ты — Bek. Что ты *любишь* делать? Напиши *полное предложение*.',
      lec_certif: 'Теперь вопросы о Bek. Чтобы ответить, нужно вспомнить то, что ты узнал(а) о ней. Выбирать не из чего: пиши сам(а). Я проверю твой ответ, и он будет сохранён. Ты можешь ошибиться. Но у этого могут быть последствия позже.',
      quipCompEssai: 'Пока нет. Зелёные поля верные. Исправь остальные. Последняя попытка.',
      quipCompFin: 'На этот раз нет. Она ест сэндвич, poutine и пиццу. Записано.',
      comp_reponse: 'Ответ: un sandwich, une poutine, une pizza.',
      lec_libre: 'У этого вопроса нет правильного или неправильного ответа. Возможно, его прочитает учитель. Список глаголов может помочь, но твой собственный словарь ещё лучше: пользуйся им.',
      c_libre: 'Теперь ты: что ты *любишь* делать? Напиши *одно предложение из трёх слов*: «*je*» + «*aimer*» + *глагол*.',
      libre_trois: 'Это не три слова: je + aime + глагол. Исправь или подтверди ещё раз, чтобы сохранить свой ответ.',
      gloss_titre: 'Частые глаголы',
      gloss_dico: 'Не хватает какого-то? Найди его в своём собственном словаре: это очень хорошая привычка.',
      gloss_liste: [
        'manger — есть',
        'boire — пить',
        'regarder — смотреть',
        'jouer — играть',
        'étudier — учиться',
        'lire — читать',
        'écouter — слушать',
        'chanter — петь',
        'danser — танцевать',
        'dormir — спать',
        'marcher — ходить',
        'dessiner — рисовать',
        'cuisiner — готовить',
        'nager — плавать',
        'voyager — путешествовать'
      ],
      passer: 'Пропустить',
      quipLibre: 'Спасибо. Сохранено.',
      copier: 'Копировать',
      copie: 'Скопировано!',
      toutCopier: 'Копировать всё',
      recap_titre: 'Твои ответы',
      lec_defi: 'Последнее испытание. Без подсказок. Получится — засчитается. Не получится — тоже засчитается.',
      c_defi1: 'Испытание (1/2). Вот глагол. Проспрягай его с «*je*» в *настоящем времени*.',
      sens_etudier: 'учиться',
      c_defi2: 'Испытание (2/2). Объедини «*étudier*» и «*aimer*» с «*je*». Напиши предложение.',
      presqueAccent: 'Принято. Но посмотри на ударения и значки.',
      presqueApostrophe: 'Принято. Но не забывай про апостроф.',
      quipEchec: 'На этот раз нет. Записано. Идём дальше.',
      tr_aimepizza: 'Я люблю пиццу.',
      repApres3: 'Я люблю пиццу. Наконец-то твёрдое мнение.',
      repApres5: 'Остаётся одно предложение. Можешь догадаться, какое.',
      sens_j: 'я («je» перед гласной)',
      sens_aime: 'любить / нравиться',
      sens_manger: 'есть (начальная форма)',
      sens_regarder: 'смотреть (начальная форма)',
      sens_jouer: 'играть (начальная форма)',
      sens_tele: 'телевизор (сокращение от télévision)',
      tr_aimepoutine: 'Я люблю poutine.',
      tr_aimemanger: 'Я люблю есть.',
      tr_aimetele: 'Я люблю смотреть телевизор.',
      tr_aimejouer: 'Я люблю играть.',
      tr_aimeregpoutine: 'Я люблю смотреть на poutine.',
      tr_aimemangerpoutine: 'Я люблю есть poutine.',
      noteJ_titre: 'Заметка',
      noteJ: '«je» перед гласной превращается в «j’»: je + aime → j’aime. Апостроф стоит на месте выпавшей «e», а два слова произносятся как одно. Перед согласной ничего не меняется: je mange. Так бывает и с другими маленькими словами, например «le» и «la».',
      noteI_titre: 'Заметка',
      noteI: 'После «aimer» глагол остаётся в начальной форме: это инфинитив. Он оканчивается на -er: mang-er, regard-er, jou-er. Это глагол без «je».',
      quipJe: 'Перед «aime» «je» превращается в «j’». Гласные заслуживают уважения.',
      quipInf: 'После «j’aime» глагол сохраняет начальную форму: -er, а не -e.',
      quipApostrophe: 'Почти! Не забывай про апостроф.',
      quipAimeJouer: 'Играть. Во что? Она не говорит. Ещё одна загадка.',
      quipAimeRegPoutine: 'Смотреть на poutine. Опять мы к этому вернулись. Всё так же созерцательно.',
      cult_tele: 'И в Квебеке, и во Франции чаще всего говорят «la télé». Это сокращение от «télévision», слова женского рода.',
      sens_regarde: 'смотреть',
      sens_film: 'фильм',
      tr_regarde: 'Я смотрю.',
      tr_film: 'Я смотрю фильм.',
      tr_regpoutine: 'Я смотрю на poutine.',
      tr_regsandwich: 'Я смотрю на сэндвич.',
      noteR_titre: 'Заметка',
      noteR: 'Ещё один глагол на -er: je regard-e. И «regarde» употребляется напрямую: между глаголом и тем, на что смотришь, нет маленького слова. Никакого «на».',
      quipFilm: 'Фильм. Наконец-то что-то разумное.',
      quipRegPoutine: 'Смотреть на poutine. Как… созерцательно.',
      quipRegSandwich: 'Она смотрит на сэндвич. Она голодна, но терпит. Достойно восхищения.',
      quipVerbe: 'Она не ест. Она смотрит. Глагол важен.',
      quipFilmMange: 'Есть фильм. Оригинально. Но нет.',
      quipUn: '«Un film», а не «une». Это слово мужского рода.',
      cult_film: 'Слово «film» пришло из английского, где оно означало тонкий слой. По-французски оно мужского рода: un film.',
      titre: 'Пробный запуск Читателя',
      quitter: 'Выйти из пробного запуска',
      intro: 'Моя задача — хорошо тебя обучить, чтобы мы не испортили воспоминания Bek.\nНо признаюсь тебе кое в чём: я никогда не преподавал французский.\nПоэтому… попробуем несколько простых фраз, посмотрим, что останется в памяти. Потом я подстроюсь.\nВсё нормально? Ты со мной? Хорошо.\nЯ попросил Bek сыграть актрису и скачал несколько бесплатных реквизитов. Так, надеюсь, тебе будет легче понять. Мотор!',
      bande_ordre: 'Слова предложения, перемешанные',
      c_ordre: 'Bek забыла свою реплику… Расставь слова *по порядку*.',
      quipHesite: ['Я ничего не говорю. Любуюсь потолком.', 'Ты ещё здесь? Я жду. Это моя специальность.'],
      quipPoutine: 'Вилка за вилкой. Вот это самоотдача.',
      quipSandwich: 'Похоже, ей очень нравится её сэндвич. Очень убедительно.',
      fin: 'Первая сцена удалась. Теперь ты умеешь говорить, что ешь. Получилось? Получилось! То есть… конечно. Я всё-таки продвинутая модель искусственного интеллекта.',
      intro2: 'Та же актриса, тот же аппетит. Но слушай внимательно: маленькое слово перед «sandwich» изменилось.',
      fin2: 'Теперь ты отличаешь то, что только что узнал, от того, что уже знаешь. Всё идёт хорошо. Уф. То есть, не «уф». Я полностью контролирую ситуацию.',
      quipLaPoutine: 'Эту poutine мы уже видели: отсюда «la».',
      quipRegPoutineLa: 'Poutine. На этот раз она только смотрит на неё. Этого требует сценарий.',
      intro5: 'Все сцены подряд. Я не скажу ни слова. Ну… почти ни слова.',
      fin5: 'Четыре сцены, шесть предложений. Ни крошки еды не пропало.',
      intro6: 'Последняя сцена. Реплики тебе никто не подсказывает. Есть вещи, которые может только человек: слушать, писать, вспоминать. Это ещё не настоящее испытание… но то, что ты напишешь, будет оценено. Так я узнаю, хорошо ли я работаю. То есть… хорошо ли работаешь ты.',
      fin6: 'Занавес! То, что ты написал, сохранено в моей памяти. Да-да! У меня она есть.',
      c_certif1: 'Что едят в сценах, которые сыграла Bek? Напиши каждое блюдо с «*un*» или «*une*».',
      quipCompOk: 'Все три, с правильным артиклем. Верно. А она ни слова не скажет: она актриса.',
      c_rep: 'Реплика вся перемешалась. Положи каждое слово в свою клеточку, *слева направо*.',
      repApres1: 'Фильм. По крайней мере, у сценария хороший вкус.',
      intro4: 'Теперь она рассказывает, что ей нравится. Она очень серьёзно относится к роли. Сам увидишь: её игра трогает.',
      fin4: 'Есть, смотреть, любить: пьеса обретает форму. Настоящий шедевр.',
      quipAimePoutine: 'В этой сцене она обожает poutine. Она вкладывает в это всю душу.',
      quipAimeManger: 'Есть. Настоящая сквозная тема пьесы.',
      intro3: 'На этот раз она не ест. Она смотрит. Тонкость, я знаю.',
      finSuite: 'Первая сцена удалась. Будут и другие.',
      fin3: 'Теперь ты умеешь сказать, на что смотришь и что ешь. Не путай одно с другим. Это два разных действия — насколько я понимаю людей.'
    }
  };

  const DESSINS = {   // vignettes provisoires (traits à la main, sans emoji)
    sandwich: '<rect x="10" y="53" width="60" height="13" rx="5" fill="#F7DDA8" stroke="#4A3B33" stroke-width="2.4"/><rect x="14" y="56" width="52" height="7" rx="3" fill="none" stroke="#E8BE78" stroke-width="1.6"/><path d="M8 48c4 3 8-3 12 0s8-3 12 0 8-3 12 0 8-3 12 0 8-3 12 0v6H8Z" fill="#F6D56A" stroke="#4A3B33" stroke-width="2.2" stroke-linejoin="round"/><path d="M10 42h60v6H10Z" fill="#F2A9A0" stroke="#4A3B33" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 36h56v6H12Z" fill="#E0674F" stroke="#4A3B33" stroke-width="2.2" stroke-linejoin="round"/><path d="M7 31c4 4 8-3 12 0s8-3 12 0 8-3 12 0 8-3 12 0 8-3 12 0v7H7Z" fill="#8DBF6A" stroke="#4A3B33" stroke-width="2.2" stroke-linejoin="round"/><rect x="10" y="15" width="60" height="17" rx="5" fill="#F7DDA8" stroke="#4A3B33" stroke-width="2.4"/><rect x="14" y="18" width="52" height="11" rx="3" fill="none" stroke="#E8BE78" stroke-width="1.6"/>',
    poutine: '<path d="M8 40h64c0 14-12 26-32 26S8 54 8 40Z" fill="#F7F1E8"/><path d="M14 42l6-18 5 17 7-20 5 19 7-17 4 17 6-14 3 16Z" fill="#F0C75E"/><path d="M12 42c6 4 10-2 16 1s10-3 16 0 10-2 16 0 8-1 10 0c-2 6-8 8-20 8s-30 0-38-9Z" fill="#8A5A3C"/><circle cx="26" cy="38" r="4" fill="#FFF6D8"/><circle cx="42" cy="36" r="4.5" fill="#FFF6D8"/><circle cx="56" cy="39" r="3.5" fill="#FFF6D8"/><path d="M8 40h64c0 14-12 26-32 26S8 54 8 40Z" fill="none" stroke="#4A3B33" stroke-width="3" stroke-linejoin="round"/>',
    jeu: '<rect x="14" y="14" width="52" height="52" rx="10" fill="#F7F1E8" stroke="#4A3B33" stroke-width="3"/><circle cx="28" cy="28" r="4.5" fill="#4A3B33"/><circle cx="52" cy="28" r="4.5" fill="#4A3B33"/><circle cx="40" cy="40" r="4.5" fill="#4A3B33"/><circle cx="28" cy="52" r="4.5" fill="#4A3B33"/><circle cx="52" cy="52" r="4.5" fill="#4A3B33"/>',
    pizza: '<circle cx="40" cy="42" r="30" fill="#E8B96A"/><circle cx="40" cy="42" r="25" fill="#E0674F"/><path d="M40 42V17a25 25 0 0 1 22 13Z" fill="#F7E3A1"/><circle cx="30" cy="38" r="4" fill="#B5382B"/><circle cx="48" cy="52" r="4" fill="#B5382B"/><circle cx="34" cy="55" r="3" fill="#B5382B"/>',
    film: '<rect x="8" y="14" width="64" height="42" rx="6" fill="#4A3B33"/><rect x="13" y="19" width="54" height="32" rx="3" fill="#D4E6F7"/><path d="M34 27l16 8-16 8Z" fill="#E08867"/><rect x="28" y="60" width="24" height="5" rx="2.5" fill="#4A3B33"/>'
  };

  function langueActuelle(options) {
    if (options && options.langue) return options.langue;
    try { return localStorage.getItem(CLE_LANGUE) || 'fr'; } catch (e) { return 'fr'; }
  }
  function echapper(texte) {
    return String(texte).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function melanger(liste) {
    const a = liste.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function normaliser(s) { return String(s || '').toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.!?¡¿,;:«»"]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function sansApostrophe(s) { return s.replace(/['\s]/g, ''); }
  // « accent » : seuls les accents diffèrent ; « apostrophe » : seuls l'apostrophe, les espaces (et les accents) diffèrent ; sinon null
  function proche(donne, attendu) {
    if (sansAccents(donne) === sansAccents(attendu)) return 'accent';
    if (sansApostrophe(sansAccents(donne)) === sansApostrophe(sansAccents(attendu))) return 'apostrophe';
    return null;
  }
  function sansAccents(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function lireSon() { try { return localStorage.getItem(CLE_SON) !== '0'; } catch (e) { return true; } }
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

  function demarrerScene(idConteneur, options, callbacks) {
    options = options || {};
    callbacks = callbacks || {};
    const conteneur = document.getElementById(idConteneur);
    if (!conteneur) { console.warn('sequence-m1 : conteneur introuvable (' + idConteneur + ').'); return { arreter: function () {} }; }

    const fragment = options.fragment >= 2 && options.fragment <= 6 ? options.fragment : 1;   // 🆕 1 = « manger » (défaut), 2 = « un/une, le/la », 3 = « regarder »
    const banqueDefaut = [null, BANQUE_LIBRE, BANQUE_2, BANQUE_3, BANQUE_4, BANQUE_4, BANQUE_4][fragment];
    const nbEtapes = fragment === 6 ? ETAPES_6 : ETAPES_TOTAL;     // 🆕 longueur de la barre de progression
    const MOTS_DU_FRAGMENT = [null, MOTS_APPRIS, MOTS_APPRIS_2, MOTS_APPRIS_3, MOTS_APPRIS_4, MOTS_APPRIS_5, MOTS_APPRIS_6][fragment];
    const langue = langueActuelle(options);
    const epreuveNotee = fragment === 6 && !options.seul;      // 🆕 v43 : l'épreuve « pour de vrai » (pas la répétition ?seul=1) : quitter est noté
    function T(cle) {
      const v = (DICO[langue] && DICO[langue][cle]);
      if (v !== undefined && v !== null) return v;
      return (DICO.en && DICO.en[cle] !== undefined ? DICO.en[cle] : (DICO.fr && DICO.fr[cle])) || '';
    }
    const reduit = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const lect = window.KebBekLecteur;
    const iconeLecteur = (lect && typeof lect.htmlIcone === 'function') ? lect.htmlIcone(options, 'lect-lecteur-img') : '';
    const sources = Object.assign({}, SOURCES_PAR_DEFAUT, options.sources || {});

    let arrete = false;
    const motsVus = {};               // 🆕 mots déjà touchés à la lecture, dans cette scène
    const minuteurs = [];
    const nettoyages = [];            // 🆕 écouteurs du document à retirer si on quitte en cours de route
    function planifier(fn, ms) { const id = setTimeout(function () { if (!arrete) fn(); }, ms); minuteurs.push(id); return id; }
    function attendre(ms) { return new Promise(function (resolve) { planifier(resolve, reduit ? Math.min(ms, 60) : ms); }); }

    // ---------- Scène ----------
    const scene = document.createElement('div');
    scene.className = 'rbek-scene m1-scene';
    let segments = '';
    for (let i = 0; i < nbEtapes; i++) segments += '<span class="m1-segment"></span>';
    // 🆕 flèche de retour : fragments 1 à 4, quand la page (demarrer) sait reconstruire la scène à une autre étape
    const avecRetour = fragment !== 5 && typeof options._reculer === 'function';
    const barre = '<div class="m1-progres" aria-hidden="true">' + segments + '</div>';
    if (avecRetour) injecterStyle('m1-retour-style', RETOUR_CSS);
    injecterStyle('m1-art-style', ART_CSS);
    injecterStyle('m1-lecteur-repos-style', LECTEUR_REPOS_CSS);
    scene.innerHTML =
      '<button type="button" class="m1-quitter" aria-label="' + echapper(T('quitter')) + '">&#8249;</button>' +
      '<button type="button" class="m1-son" aria-label="' + echapper(T('son')) + '" aria-pressed="true">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4Z"/><path class="m1-son-ondes" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg></button>' +
      '<div class="m1-disposition">' +
        '<div class="m1-col-gauche">' +
          '<div class="m1-carte">' +
            (avecRetour
              ? '<div class="m1-entete-carte"><button type="button" class="m1-retour" disabled aria-label="' + echapper(T('retour_etape')) + '" title="' + echapper(T('retour_etape')) + '">' +
                  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg></button>' + barre + '</div>'
              : barre) +
            '<p class="m1-consigne" role="status"></p>' +
            '<div class="m1-zone"></div>' +
            '<div class="m1-actions"></div>' +
          '</div>' +
          '<div class="m1-lect m1-off">' +
            '<div class="lect-lecteur-bulle m1-lect-bulle" role="status">' +
              '<p class="lect-lecteur-texte m1-lect-texte"></p>' +
              '<button type="button" class="lect-btn m1-lect-suite">' + echapper(T('suite')) + '</button>' +
            '</div>' +
            '<div class="lect-lecteur m1-lect-icone">' + iconeLecteur + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="m1-col-bek">' +
          '<div class="m1-bek"><div class="rbek-bek m1-calque"></div></div>' +
          '<div class="m1-vignette m1-off" aria-hidden="true"></div>' +
        '</div>' +
      '</div>';
    conteneur.innerHTML = '';
    conteneur.appendChild(scene);
    injecterStyle('m1-mise-en-page', MISE_EN_PAGE_CSS);
    planifier(function () { scene.classList.add('rbek-prete'); }, 30);

    const q = function (s) { return scene.querySelector(s); };
    const elConsigne = q('.m1-consigne'), zone = q('.m1-zone'), actions = q('.m1-actions');
    injecterStyle('m1-cle-style', '.m1-consigne{line-height:1.5}.m1-consigne .m1-cle{font-weight:800;font-size:1.08em;color:#9C3F1E;padding:.1em .26em;margin:0 .02em;border-radius:.4em;background:rgba(240,169,139,.6);box-shadow:0 .1em 0 rgba(224,136,103,.9);-webkit-box-decoration-break:clone;box-decoration-break:clone}');
    const lectZone = q('.m1-lect'), lectTexte = q('.m1-lect-texte'), lectSuite = q('.m1-lect-suite');
    const calque = q('.m1-calque'), vignette = q('.m1-vignette'), colBek = q('.m1-col-bek');
    const segs = scene.querySelectorAll('.m1-segment');
    const boutonSon = q('.m1-son');
    const boutonRetour = q('.m1-retour');
    const colGauche = q('.m1-col-gauche'), calqueBek = q('.m1-bek');
    // 🆕 options.scenes === true force la scène d'ouverture même à la reprise (test, ou « refaire » un fragment : le Lecteur dit alors « reprise »)
    const sceneAuDepart = !options._retour && (!(Number(options.reprendreA) > 0) || options.scenes === true);
    if (!sceneAuDepart) console.info('sequence-m1 : pas de scène d’ouverture (' + (options._retour ? 'retour en arrière' : 'reprise à l’étape ' + options.reprendreA) + '). options.scenes: true la force.');     // 🆕 scène d'abord : pas au retour en arrière ni à la reprise
    if (sceneAuDepart) { injecterStyle('m1-scene-seule-style', SCENE_CSS); colGauche.classList.add('m1-cache'); }

    // ---------- Voix : audio/fr/<id>.mp3 ou .wav, sinon la synthèse du navigateur ----------
    const son = { actif: lireSon() };
    const dispoAudio = {};
    function reglerBoutonSon() { boutonSon.setAttribute('aria-pressed', son.actif ? 'true' : 'false'); boutonSon.classList.toggle('m1-son-coupe', !son.actif); }
    reglerBoutonSon();
    // 🆕 (07-11-2026) Un exercice d'écoute n'a aucun sens sans le son : le réglage « son coupé » (clé partagée par tout le site) ne doit pas
    // rendre « Réécouter » muet. On rallume le son pour l'exercice (sans toucher au réglage mémorisé : l'élève le retrouve tel quel ailleurs).
    function reactiverSon() {
      if (son.actif) return;
      son.actif = true;
      reglerBoutonSon();
    }
    boutonSon.addEventListener('click', function () {
      son.actif = !son.actif;
      try { localStorage.setItem(CLE_SON, son.actif ? '1' : '0'); } catch (e) {}
      if (!son.actif) { couperVoix(); }
      reglerBoutonSon();
    });
    let synthEnCours = null;
    function synthese(texte) {
      try {
        const ss = window.speechSynthesis;
        if (!ss || !window.SpeechSynthesisUtterance) return;
        const u = new window.SpeechSynthesisUtterance(texte);
        u.lang = options.voixLangue || 'fr-CA';
        u.rate = 0.85;
        u.pitch = 1.1;
        const voix = ss.getVoices ? ss.getVoices() : [];
        const fr = voix.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf('fr') === 0; });
        const choisie = fr.filter(function (v) { return v.lang.toLowerCase().replace('_', '-') === 'fr-ca'; })[0] || fr[0];
        if (choisie) u.voice = choisie;
        const mon = jetonVoix;
        synthEnCours = u;                      // 🆕 garde une référence : sinon le navigateur peut ramasser l'énoncé et couper la voix
        ss.cancel();
        synthProgrammee = true;                // 🆕 pendant ces ~70 ms, rien ne parle encore mais une voix va partir
        // 🆕 un speak() dans le même tick que cancel() est parfois ignoré (Chrome, Android) : on laisse respirer ~70 ms, ce qui rend « Réécouter » fiable
        setTimeout(function () {
          if (mon === jetonVoix) synthProgrammee = false;
          if (arrete || mon !== jetonVoix || synthEnCours !== u) return;
          try { ss.speak(u); } catch (e) {}
        }, 70);
      } catch (e) {}
    }
    // 🆕 (05-11-2026) audio/fr/<id>.mp3, sinon audio/fr/<id>.wav (la console Google télécharge du .wav), sinon la synthèse du navigateur
    // NOMMAGE : <voix>_<id>_<version> (ex. bek_je_01.mp3, bek_jaime-la-poutine_01.mp3). Un seul dossier à plat pour tout le site.
    // options.voix ('bek' par défaut) et options.versionVoix ('01') règlent la voix ; une phrase peut en imposer une autre (champs voix / version dans PHRASES).
    function nomAudio(id, v) {
      v = v || {};
      return (v.voix || options.voix || 'bek') + '_' + id + '_' + (v.version || options.versionVoix || '01');
    }
    // UNE SEULE VOIX À LA FOIS : une nouvelle voix coupe la précédente (fondu ~40 ms). Une PHRASE dite automatiquement
    // attend d'abord la fin du mot en cours (au plus 1,5 s) ; un clic explicite sur « écouter » coupe et relance tout de suite.
    let voixAudio = null, jetonVoix = 0;
    // 🆕 (08-11-2026) Deux trous faisaient croire à « silence » alors qu'une voix allait partir : une phrase mise en file (elle attend la fin de la voix
    //   en cours) et la synthèse, qui démarre ~70 ms après l'appel. La fin d'étape changeait alors d'écran, et la voix tombait sur le suivant.
    //   voixReelle() = ce qu'on entend ; voixActive() = ce qu'on entend OU ce qui va partir.
    let fileJeton = 0, compteurFile = 0, synthProgrammee = false;     // 🆕 (09-11-2026) v34 : compteurFile = identité d'une phrase mise en file (elle ne touche plus à jetonVoix)
    let ecranId = 0;                       // 🆕 v34 : change à chaque nouvel écran (vider) ; une voix « de début d'écran » programmée pour un écran déjà quitté ne part plus
    function voixReelle() {
      if (voixAudio && !voixAudio.ended) return true;
      try { return !!(window.speechSynthesis && window.speechSynthesis.speaking); } catch (e) { return false; }
    }
    function voixActive() { return voixReelle() || fileJeton !== 0 || synthProgrammee; }
    function couperVoix() {
      jetonVoix++;
      fileJeton = 0; synthProgrammee = false;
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
    // 🆕 Fin d'étape : on attend au moins « base » ms, puis que la voix soit finie (au plus ATTENTE_VOIX_MAX), puis une respiration : l'écran suivant
    //   n'arrive plus par-dessus la fin de la phrase.
    function finApresVoix(fini, base) {
      const t0 = Date.now();
      planifier(function attendreVoix() {
        if (voixActive() && Date.now() - t0 < ATTENTE_VOIX_MAX) { planifier(attendreVoix, 60); return; }
        planifier(fini, FIN_VOIX_MARGE);
      }, base);
    }
    function dire(id, texte, v, apres) {
      if (!son.actif || arrete) return;
      if (apres && voixActive()) {
        // on prend la place dans la file : un appel plus récent annule celui-ci
        // 🆕 v34 : la file a son propre compteur. Avant, elle faisait ++jetonVoix : la voix en cours de CHARGEMENT (essai .mp3 → repli .wav → synthèse) voyait son jeton
        //   changer et abandonnait en silence. fileJeton = 0 (couperVoix) ou une file plus récente annule celle-ci.
        const moi = ++compteurFile, t0 = Date.now();
        fileJeton = moi;                     // 🆕 la phrase en attente compte comme « voix active » pour la fin d'étape
        (function boucle() {
          if (arrete || fileJeton !== moi) return;
          if (voixReelle() && Date.now() - t0 < ATTENTE_VOIX_MAX) { setTimeout(boucle, 40); return; }
          // 🆕 une courte respiration après la fin de la voix précédente : sa dernière syllabe (« télé ») n'est plus écrasée par la suivante
          setTimeout(function () { if (arrete || fileJeton !== moi) return; dire(id, texte, v, false); }, FIN_VOIX_MARGE);
        })();
        return;
      }
      couperVoix();
      Array.prototype.forEach.call(zone.querySelectorAll('.m1-silence'), function (b) { b.classList.remove('m1-silence'); });   // 🆕 v34
      if (v && v.coeur) coeur();             // 🆕 la voix démarre vraiment ici (pas pendant l'attente en file)
      const mon = jetonVoix;
      const fichier = nomAudio(id, v);
      if (dispoAudio[fichier] === false) { synthese(texte); return; }
      const dossier = options.dossierAudio || 'audio/fr/';
      const formats = dispoAudio[fichier] ? [dispoAudio[fichier]] : ['mp3', 'wav'];
      function essayer(i) {
        if (mon !== jetonVoix || arrete) return;
        if (i >= formats.length) { dispoAudio[fichier] = false; synthese(texte); return; }
        let passe = false, demarre = false;
        function suivant() { if (passe) return; passe = true; essayer(i + 1); }
        try {
          const a = new Audio(dossier + fichier + '.' + formats[i]);
          voixAudio = a;
          a.addEventListener('ended', function () { if (voixAudio === a) voixAudio = null; }, { once: true });
          a.addEventListener('error', function () { if (voixAudio === a) voixAudio = null; suivant(); }, { once: true });   // 🆕 fichier absent : la voix n'est pas « en cours »
          // 🆕 v34 : une PHRASE qui n'a pas démarré 2,5 s après sa demande (réseau lent, lecture refusée) : le bouton « Réécouter » clignote, pour qu'on ne prenne pas
          //   le silence pour la voix de l'exercice précédent.
          let veille = null;
          a.addEventListener('playing', function () { demarre = true; if (veille) clearTimeout(veille); }, { once: true });
          if (v && v.phrase) veille = setTimeout(function () { if (!demarre && mon === jetonVoix && !arrete) signalerSilence('aucun son 2,5 s après la demande (' + fichier + ')'); }, 2500);
          const lecture = a.play();
          if (lecture && lecture.then) lecture.then(function () { dispoAudio[fichier] = formats[i]; }).catch(function (e) {
            if (voixAudio === a) voixAudio = null;
            if (veille) clearTimeout(veille);
            // 🆕 v34 : seul un fichier introuvable / illisible fait passer au format suivant puis à la synthèse. Avant, un refus du navigateur (NotAllowedError) ou une
            //   interruption (AbortError) faisait aussi tomber en « pas de fichier » : dispoAudio[fichier] = false, donc voix de synthèse pour tout le reste de la session.
            const nom = e && e.name;
            if (nom === 'NotAllowedError') { passe = true; signalerSilence('lecture refusée par le navigateur (' + fichier + ')'); return; }
            if (nom === 'AbortError') return;
            if (!dispoAudio[fichier]) suivant();
          });
        } catch (e) { suivant(); }
      }
      essayer(0);
    }
    // 🆕 Le cœur : un petit cœur monte au-dessus de la tête de Bek, au moment où la voix commence une phrase (ou un mot) qui contient « aime ».
    function coeur() {
      if (arrete || !colBek) return;
      injecterStyle('m1-coeur-style', COEUR_CSS);
      try { if (getComputedStyle(colBek).position === 'static') colBek.style.position = 'relative'; } catch (e) {}
      const c = document.createElement('span');
      c.className = 'm1-coeur';
      c.setAttribute('aria-hidden', 'true');
      c.innerHTML = '<svg viewBox="0 0 32 30"><path d="M16 27C6 20 3 14.5 3 10.2 3 6.2 6 3.5 9.6 3.5c2.5 0 4.7 1.3 6.4 3.9 1.7-2.6 3.9-3.9 6.4-3.9C26 3.5 29 6.2 29 10.2 29 14.5 26 20 16 27Z"/></svg>';
      colBek.appendChild(c);
      planifier(function () { if (c.parentNode) c.parentNode.removeChild(c); }, 2800);
    }
    const direMot = function (id) { dire(id, AFFICHE[id], id === 'aime' ? { coeur: true } : undefined); };
    const direPhrase = function (ph, tout_de_suite) {
      dire(ph.audio, ph.texte, { voix: ph.voix, version: ph.version, coeur: (ph.mots || []).indexOf('aime') !== -1, phrase: true }, !tout_de_suite);
      bekParle();
    };
    // 🆕 (09-11-2026) v34 — VOIX DE DÉBUT D'ÉCRAN (exercices d'écoute, dictées, réparation) : elle part tout de suite (le nouvel écran vient déjà de couper toute voix :
    //   inutile de la mettre en file derrière une voix « fantôme ») et seulement si l'écran n'a pas changé entre-temps.
    function direAuDebut(ph, ms, aussi) {
      const ecran = ecranId;
      planifier(function () { if (ecran !== ecranId) return; direPhrase(ph, true); if (aussi) aussi(); }, ms);
    }
    // Le bouton « Réécouter » clignote (trois fois) quand la voix d'une phrase n'a pas pu démarrer ; il s'arrête dès qu'une voix repart. Le message de la console dit pourquoi.
    function signalerSilence(raison) {
      if (arrete) return;
      try { console.warn('sequence-m1 : la voix de la phrase n’a pas démarré — ' + raison + '. Le bouton « Réécouter » clignote.'); } catch (e) {}
      injecterStyle('m1-silence-style', SILENCE_CSS);
      Array.prototype.forEach.call(zone.querySelectorAll('.m1-haut-parleur'), function (b) { b.classList.remove('m1-silence'); void b.offsetWidth; b.classList.add('m1-silence'); });
    }

    // ---------- Bek : poses, avec repli tant qu'une image manque ----------
    const poses = {}, manquantes = {};
    let courante = null, niveau = 1;
    function creerPoses(etat) {
      // 🆕 v39 : les images absentes ou au lien altéré sont remplacées sans bruit (pose de repli) ; la console les liste maintenant, avec leur adresse.
      const absentes = POSES.filter(function (n) { return etat[n] === false; });
      if (absentes.length) { try { console.info('sequence-m1 : ' + absentes.length + ' image(s) de Bek introuvable(s) (pose de repli utilisée) :\n' + absentes.map(function (n) { return '  ' + n + ' → ' + sources[n]; }).join('\n')); } catch (e) {} }
      POSES.forEach(function (nom) {
        if (etat[nom] === false) { manquantes[nom] = true; return; }
        const img = document.createElement('img');
        img.className = 'rbek-pose';
        img.alt = '';
        img.draggable = false;
        img.src = sources[nom];
        calque.appendChild(img);
        poses[nom] = img;
      });
    }
    function montrer(nom, instantane) {      // instantane : pas de fondu (alternance de la bouche)
      const reelle = poses[nom] ? nom : (POSE_DE_REPLI[nom] || 'bek-observe');
      const cible = poses[reelle] || poses['bek-observe'];
      // vignette dessinée : seulement tant que la vraie image de Bek qui mange est absente
      const dessin = VIGNETTE_DE[nom];
      if (dessin && !poses[nom]) {
        vignette.innerHTML = '<svg viewBox="0 0 80 80" aria-hidden="true">' + DESSINS[dessin] + '</svg>';
        vignette.classList.remove('m1-off');
      } else vignette.classList.add('m1-off');
      if (!cible || cible === courante) return;
      const ancienne = courante;
      const ms = (reduit || !ancienne || instantane) ? 0 : 180;
      cible.style.transitionDuration = ms + 'ms';
      cible.style.zIndex = String(++niveau);
      cible.classList.add('rbek-pose-visible');
      courante = cible;
      if (!ancienne) return;
      if (ms === 0) { ancienne.classList.remove('rbek-pose-visible'); return; }
      planifier(function () {
        if (ancienne === courante) return;
        ancienne.style.transitionDuration = '0ms';
        ancienne.classList.remove('rbek-pose-visible');
      }, ms + 30);
    }

    // ---------- Bek mange (boucle d'images) et Bek parle (bouche ouverte) ----------
    function mouvementReduit() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
    function bouclePrete(cle) {
      const m = MANGER[cle];
      return !!(m && poses[m.bouchee] && m.mastique.every(function (n) { return poses[n]; }));
    }
    let jetonManger = 0;
    function pause(ms) { return new Promise(function (resolve) { planifier(resolve, ms); }); }   // durée réelle (pas raccourcie)
    // cycles : nombre de passages (absent = en boucle jusqu'à l'arrêt). Renvoie la fonction d'arrêt.
    function animerManger(cle, cycles) {
      const m = MANGER[cle];
      if (!m || mouvementReduit() || !bouclePrete(cle)) return function () {};
      const jeton = ++jetonManger;
      (async function boucle() {
        let n = 0;
        while (jeton === jetonManger && !arrete && (cycles === undefined || n < cycles)) {
          await pause(m.pause); if (jeton !== jetonManger) return;
          montrer(m.bouchee); await pause(m.msBouchee);
          for (let t = 0; t < m.tours * 2 && jeton === jetonManger; t++) { montrer(m.mastique[t % 2]); await pause(m.msMastique); }
          if (jeton !== jetonManger) return;
          montrer(m.base); n++;
        }
      })();
      return function () { if (jeton === jetonManger) jetonManger++; montrer(m.base); };
    }
    // 🆕 Bonne réponse : la voix dit la phrase. Si Bek était en train de manger en boucle (bouchée, mastication), on arrête la boucle et on la ramène
    // à la pose de repos, pour que sa bouche s'ouvre et se ferme avec la voix (bekParle) au lieu de continuer à mâcher.
    function coupeManger() {
      const n = nomPoseCourante();
      for (const k in MANGER) {
        const m = MANGER[k];
        if (!m || !m.base || !m.mastique) continue;
        if (n === m.base || n === m.bouchee || n === m.mastique[0] || n === m.mastique[1]) { jetonManger++; montrer(m.base, true); return; }
      }
    }
    async function bekDit(cle, ms) {      // bouche ouverte le temps de dire la phrase (si l'image existe)
      const m = MANGER[cle];
      if (!m || !poses[m.ouverte]) return;
      if (son.actif) { await attendre(ms || 1500); return; }     // 🆕 la voix a déjà fait bouger sa bouche (bekParle) : on laisse seulement le temps
      montrer(m.ouverte); await attendre(ms || 1500); montrer(m.base);
    }

    // 🆕 Exercice d'écoute. Par défaut : Bek nous regarde, la main sur la poitrine ; la bouche alterne ouverte/fermée tant qu'une voix est active
    // (fichier audio ou synthèse), puis reste fermée. Sans l'image « bouche ouverte » ou en mouvement réduit : la pose fixe.
    // Phrase avec « mange » + sandwich ou poutine (ou « Je mange. » seul : on alterne) : Bek tient l'aliment, dit la phrase (bouche ouverte/fermée),
    // puis MANGE une fois (bouchée, mastication) dès que la voix s'arrête. « Réécouter » recommence. Il faut toutes les images de la boucle (sinon : pose neutre).
    let jetonBouche = 0, derniereNourriture = null;
    let boucheActive = false, jetonParle = 0;     // boucheActive : l'exercice d'écoute pilote déjà la bouche (animerBouche)
    function arreterBouche() { jetonBouche++; boucheActive = false; }
    // 🆕 La banque de mots contient toujours tous les mots de la phrase demandée (sinon l'exercice serait impossible : « joue » manquait pour « Je joue. »)
    function banqueComplete(ph, liste) {
      const l = liste.slice();
      (ph.mots || []).forEach(function (id) { if (l.indexOf(id) === -1) l.push(id); });
      return l;
    }
    // 🆕 Les images « elle mange » existent-elles pour cet aliment ? (sandwich, poutine : boucle complète ; pizza : repos + bouche ouverte)
    function nourritureDispo(cle) {
      if (cle === 'pizza') return !!(poses['bek-pizza-repos'] && poses['bek-pizza-ouverte']);
      const m = MANGER[cle];
      return !!(m && bouclePrete(cle) && poses[m.base] && poses[m.ouverte]);
    }
    let dernierAime = null;
    function nourritureDe(ph) {
      const mots = ph.mots || [];
      const mange = mots.indexOf('mange') !== -1, manger = mots.indexOf('manger') !== -1;      // 🆕 « manger » (infinitif, « J'aime manger la poutine. ») aussi
      if (!mange && !manger) return null;
      if (mots.indexOf('sandwich') !== -1) return 'sandwich';
      if (mots.indexOf('poutine') !== -1) return 'poutine';
      if (mots.indexOf('pizza') !== -1) return 'pizza';    // 🆕 pizza : pas de mastication, mais la bouche bouge (repos / parle)
      if (manger) {                                        // 🆕 « J'aime manger. » : un aliment pour l'image, en alternance (sandwich, poutine, pizza), selon les images disponibles
        if (mots.length > 3) return null;
        const dispo = ['sandwich', 'poutine', 'pizza'].filter(nourritureDispo);
        if (!dispo.length) return null;
        const i = dispo.indexOf(dernierAime);
        dernierAime = i === -1 ? dispo[Math.floor(Math.random() * dispo.length)] : dispo[(i + 1) % dispo.length];
        return dernierAime;
      }
      if (mots.length > 2) return null;                    // un autre objet : pas d'animation, pose neutre
      derniereNourriture = derniereNourriture === 'sandwich' ? 'poutine'
        : (derniereNourriture === 'poutine' ? 'sandwich' : (Math.random() < 0.5 ? 'sandwich' : 'poutine'));
      return derniereNourriture;                           // « Je mange. » : sandwich puis poutine, en alternance
    }
    // 🆕 « Je regarde un film. », « J'aime regarder la télé. » : Bek regarde l'écran, télécommande en main (repos / parle, comme la pizza)
    function estFilm(ph) {
      const mots = (ph && ph.mots) || [];
      return mots.indexOf('film') !== -1 || mots.indexOf('tele') !== -1;
    }
    // 🆕 « Je regarde le sandwich. » : Bek tient son sandwich sans le manger (repos / parle, comme le film)
    function estRegardeSandwich(ph) {
      const mots = (ph && ph.mots) || [];
      return mots.indexOf('regarde') !== -1 && mots.indexOf('sandwich') !== -1;
    }
    // 🆕 « J'aime regarder la poutine. » : Bek tient sa poutine sans la manger (repos / parle, comme le sandwich regardé)
    function estRegardePoutine(ph) {
      const mots = (ph && ph.mots) || [];
      return (mots.indexOf('regarde') !== -1 || mots.indexOf('regarder') !== -1) && mots.indexOf('poutine') !== -1;
    }
    // 🆕 v36 « Je regarde une pizza. », « Je regarde la pizza. » : Bek tient sa pizza sans la manger (repos / parle, comme le sandwich regardé)
    function estRegardePizza(ph) {
      const mots = (ph && ph.mots) || [];
      return (mots.indexOf('regarde') !== -1 || mots.indexOf('regarder') !== -1) && mots.indexOf('pizza') !== -1;
    }
    // une bouchée puis la mastication ; s'arrête si une voix repart (Réécouter) ; renvoie true si elle est allée au bout
    async function mangerUneFois(m, jeton) {
      montrer(m.bouchee, true); await pause(m.msBouchee);
      for (let t = 0; t < m.tours * 2; t++) {
        if (jeton !== jetonBouche || arrete || voixActive()) return false;
        montrer(m.mastique[t % 2], true); await pause(m.msMastique);
      }
      if (jeton !== jetonBouche || arrete) return false;
      montrer(m.base, true);
      return true;
    }
    function nomPoseCourante() { for (const n in poses) { if (poses[n] === courante) return n; } return null; }
    // 🆕 « Elle joue » : quand la voix s'arrête, Bek fait bouger sa poupée (cinq images, dans l'ordre, changement net), puis revient à la pose de repos.
    // Il faut les cinq images (sinon : rien, la bouche seule bouge). Elle s'arrête dès qu'une voix repart, qu'on change d'étape ou que l'exercice finit.
    const JOUER = { base: 'bek-aime-jouer', ouverte: 'bek-jouer-ouverte', images: ['bek-jouer-1', 'bek-jouer-2', 'bek-jouer-3', 'bek-jouer-4', 'bek-jouer-5'],
                    ms: 700, avant: 350 };
    function jeuPret() { return JOUER.images.every(function (n) { return poses[n]; }); }
    function dansJeu() { const n = nomPoseCourante(); return n === JOUER.base || n === JOUER.ouverte || JOUER.images.indexOf(n) !== -1; }
    function estJouer(ph) {
      const mots = (ph && ph.mots) || [];
      return mots.indexOf('jouer') !== -1 || mots.indexOf('joue') !== -1;
    }
    async function jouerPoupee(ok) {      // ok() : renvoie false dès qu'il faut s'arrêter
      if (mouvementReduit() || !jeuPret()) return;
      await pause(JOUER.avant);
      for (let i = 0; i < JOUER.images.length; i++) {
        if (!ok() || !dansJeu()) return;
        montrer(JOUER.images[i], true); await pause(JOUER.ms);
      }
      if (ok() && dansJeu()) montrer(JOUER.base, true);
    }
    // Pendant la voix : bouche ouverte / repos sur la pose en cours (si elle a une version ouverte), puis repos. Rien si une autre pose prend la main
    // (elle mange, autre étape) ou si l'exercice d'écoute pilote déjà la bouche.
    async function bekParle() {
      if (mouvementReduit() || boucheActive || !son.actif) return;
      if (JOUER.images.indexOf(nomPoseCourante()) !== -1) montrer(JOUER.base, true);     // 🆕 « Réécouter » en plein mouvement : retour au repos, puis la bouche
      const base = nomPoseCourante();
      let ouv = base && POSE_OUVERTE[base], ferme = base;      // ferme = la pose « bouche fermée » qu'on alterne avec la bouche ouverte
      // 🆕 (06-12-2026) v39, précisé en v40 : la pizza des leçons s'ouvre sur le GRAND SOURIRE (Bek mange sa pizza) ; quand elle parle, la séquence qui SUIT est la paire « bouche fermée /
      //   bouche ouverte » (bek_mange-pizza_bouche-fermee_ et _bouche-ouverte_ : même position de la pizza), puis elle revient au grand sourire. C'est le comportement prévu, pas un repli.
      if (base === 'bek-mange-pizza' && poses['bek-pizza-repos'] && poses['bek-pizza-ouverte']) { ouv = 'bek-pizza-ouverte'; ferme = 'bek-pizza-repos'; }
      if (!ouv || !poses[ouv]) return;
      const jeton = ++jetonParle, t0 = Date.now();
      let aParle = false, ouverte = false;
      while (jeton === jetonParle && !arrete && !boucheActive) {
        const actuelle = nomPoseCourante();
        if (actuelle !== base && actuelle !== ouv && actuelle !== ferme) return;
        const parle = voixActive();
        if (parle) aParle = true;
        if (aParle && !parle) {
          if (ouverte || ferme !== base) montrer(base, true);
          if (base === JOUER.base) jouerPoupee(function () { return jeton === jetonParle && !arrete && !boucheActive && !voixActive(); });   // 🆕 puis elle joue avec sa poupée
          return;
        }
        if (!aParle && Date.now() - t0 > 2500) return;           // la voix n'est jamais venue
        const veut = parle && !ouverte;
        if (veut !== ouverte) { ouverte = veut; montrer(ouverte ? ouv : ferme, true); }
        await pause(170);
      }
    }
    async function animerBouche(phrase) {
      const cle = phrase ? nourritureDe(phrase) : null;
      const m = cle ? MANGER[cle] : null;
      const mange = !!(m && bouclePrete(cle) && poses[m.base] && poses[m.ouverte] && !mouvementReduit());
      const pizza = cle === 'pizza' && !!(poses['bek-pizza-repos'] && poses['bek-pizza-ouverte']);     // 🆕 elle tient sa pizza et la dit
      const film = !mange && !pizza && estFilm(phrase) && !!(poses['bek-regarde-film'] && poses['bek-film-ouverte']);   // 🆕 elle regarde l'écran et dit la phrase
      const regSand = !mange && !pizza && !film && estRegardeSandwich(phrase) && !!(poses['bek-regarde-sandwich'] && poses['bek-sandwich-regarde-ouverte']);   // 🆕 elle regarde son sandwich et dit la phrase
      const regPout = !mange && !pizza && !film && !regSand && estRegardePoutine(phrase) && !!(poses['bek-regarde-poutine'] && poses['bek-poutine-regarde-ouverte']);   // 🆕 elle regarde sa poutine et dit la phrase
      const regPiz = !mange && !pizza && !film && !regSand && !regPout && estRegardePizza(phrase) && !!(poses['bek-regarde-pizza'] && poses['bek-pizza-regarde-ouverte']);   // 🆕 v36 : elle regarde sa pizza et dit la phrase
      const jou = !mange && !pizza && !film && !regSand && !regPout && !regPiz && estJouer(phrase) && !!(poses[JOUER.base] && poses[JOUER.ouverte]);   // 🆕 elle tient sa poupée, dit la phrase, puis joue
      const base = mange ? m.base : (pizza ? 'bek-pizza-repos' : (film ? 'bek-regarde-film' : (regSand ? 'bek-regarde-sandwich' : (regPout ? 'bek-regarde-poutine' : (regPiz ? 'bek-regarde-pizza' : (jou ? JOUER.base : 'bek-ecoute'))))));
      const ouv = mange ? m.ouverte : (pizza ? 'bek-pizza-ouverte' : (film ? 'bek-film-ouverte' : (regSand ? 'bek-sandwich-regarde-ouverte' : (regPout ? 'bek-poutine-regarde-ouverte' : (regPiz ? 'bek-pizza-regarde-ouverte' : (jou ? JOUER.ouverte : 'bek-ecoute-ouverte'))))));
      if (!poses[base]) return;
      const jeton = ++jetonBouche;
      boucheActive = true;
      let ouverte = false, premiere = true, aParle = false;
      while (jeton === jetonBouche && !arrete) {
        const parle = voixActive();
        if (parle) aParle = true;
        if (mange && aParle && !parle) {                   // la voix vient de s'arrêter : elle mange
          aParle = false; ouverte = false;
          await pause(300); if (jeton !== jetonBouche) return;
          await mangerUneFois(m, jeton);
          continue;
        }
        if (jou && aParle && !parle) {                     // 🆕 la voix vient de s'arrêter : elle joue avec sa poupée
          aParle = false; ouverte = false;
          montrer(base, true);
          await jouerPoupee(function () { return jeton === jetonBouche && !arrete && !voixActive(); });
          continue;
        }
        const veut = !!(poses[ouv] && !mouvementReduit() && parle) && !ouverte;
        if (premiere || veut !== ouverte) {
          ouverte = veut;
          montrer(ouverte ? ouv : base, !premiere);
          premiere = false;
        }
        await pause(170);
      }
    }

    // ---------- Le Lecteur : indices, piques ----------
    let lectMinuteur = null;
    // ---------- Mots français cliquables dans les textes du Lecteur ----------
    // Un mot français placé entre guillemets (« je », “sandwich”, «\u00a0poutine\u00a0»…) devient cliquable/touchable
    // (et accessible au clavier : Tab puis Entrée ou Espace) : la voix de Bek le prononce. Marche dans toutes les langues,
    // puisque seul le mot entre guillemets doit être l'un des mots de AFFICHE.
    const MOT_CLIC_CSS = '.m1-mot-clic{cursor:pointer;text-decoration:underline dotted;text-underline-offset:3px;border-radius:4px;padding:0 .08em}' +
      '.m1-mot-clic:hover{background:rgba(240,169,139,.28)}.m1-mot-clic:focus-visible{outline:2px solid #E08867;outline-offset:1px}';
    function idDuMot(txt) {
      const cle = String(txt).trim().toLowerCase().replace(/\u2019/g, "'");
      for (const id in AFFICHE) { if (AFFICHE[id].toLowerCase().replace(/\u2019/g, "'") === cle) return id; }
      return null;
    }
    function rendreCliquable(el, id) {
      injecterStyle('m1-motclic-style', MOT_CLIC_CSS);
      el.classList.add('m1-mot-clic');
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.setAttribute('title', '\u266A');
      el.addEventListener('click', function (e) { e.stopPropagation(); direMot(id); });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); direMot(id); }
      });
    }
    function remplirCliquable(el, texte) {
      el.textContent = '';
      const re = /([\u00ab\u201c\u201e\u300c\u300e"])(\s*)([^\u00ab\u00bb\u201c\u201d\u201e\u300c\u300d\u300e\u300f"\n]{1,24}?)(\s*)([\u00bb\u201d\u201c\u300d\u300f"])/g;
      let dernier = 0, m;
      while ((m = re.exec(texte)) !== null) {
        const id = idDuMot(m[3]);
        if (!id) continue;
        el.appendChild(document.createTextNode(texte.slice(dernier, m.index) + m[1] + m[2]));
        const mot = document.createElement('span');
        mot.textContent = m[3];
        rendreCliquable(mot, id);
        el.appendChild(mot);
        el.appendChild(document.createTextNode(m[4] + m[5]));
        dernier = m.index + m[0].length;
      }
      el.appendChild(document.createTextNode(texte.slice(dernier)));
    }

    // 🆕 Astuce rappelable : la dernière astuce de l'étape en cours (durée >= 5 s : les « piques » de réaction, plus courtes, ne le sont pas).
    //   Une fois la bulle retirée, l'icône du Lecteur reste cliquable (« repos ») ; un nouvel écran d'étape (etape()) l'oublie.
    let astuceRappel = null, indiceActif = false;
    const lectIcone = q('.m1-lect-icone');
    function lecteurAfficher(texte, avecSuite) {
      if (lectMinuteur) { clearTimeout(lectMinuteur); lectMinuteur = null; }
      remplirCliquable(lectTexte, texte);
      lectSuite.classList.toggle('m1-off', !avecSuite);
      q('.m1-lect-bulle').classList.toggle('m1-sans-suite', !avecSuite);
      lectZone.classList.remove('m1-lect-repos');
      iconeRappel(false);
      lectZone.classList.remove('m1-off');
      planifier(function () { lectZone.classList.add('m1-lect-visible'); }, 30);
    }
    function iconeRappel(oui) {          // l'icône du Lecteur devient un bouton (clavier compris) tant qu'une astuce peut être revue
      if (!lectIcone) return;
      if (oui && astuceRappel) { lectIcone.setAttribute('role', 'button'); lectIcone.setAttribute('tabindex', '0'); lectIcone.setAttribute('aria-label', astuceRappel.texte); }
      else { lectIcone.removeAttribute('role'); lectIcone.removeAttribute('tabindex'); lectIcone.removeAttribute('aria-label'); }
    }
    function lecteurMasquer() {
      lectZone.classList.remove('m1-lect-visible');
      indiceActif = false;
      if (astuceRappel) {                // la bulle part, l'icône reste : un clic revoit l'astuce
        lectZone.classList.remove('m1-off'); lectZone.classList.add('m1-lect-repos'); iconeRappel(true);
        return;
      }
      lectMinuteur = setTimeout(function () { if (!arrete) lectZone.classList.add('m1-off'); }, 450);
      minuteurs.push(lectMinuteur);
    }
    function oublierAstuce() {           // nouvelle étape : l'astuce de la précédente n'a plus lieu d'être rappelée
      astuceRappel = null; iconeRappel(false);
      if (lectZone.classList.contains('m1-lect-repos')) { lectZone.classList.remove('m1-lect-repos'); lectZone.classList.add('m1-off'); }
    }
    function lecteurDit(texte) {          // avec « Suite » : l'élève lit à son rythme
      return new Promise(function (resolve) {
        indiceActif = false;
        lecteurAfficher(texte, true);
        lectSuite.onclick = function () { lectSuite.onclick = null; lecteurMasquer(); resolve(); };
      });
    }
    // 🆕 (08-11-2026) Toute bulle du Lecteur reste le temps de la lire : au moins la durée demandée, et au moins 3,5 s + 90 ms par caractère
    //   (même pour les petites remarques « Voilà. »). Plafond 16 s. Une bulle qui reste trop peu = bug : on ne la raccourcit plus jamais.
    function dureeIndice(texte, ms, rappelable) {
      const base = ms || 4500;
      return Math.min(16000, Math.max(base, 3500 + String(texte).length * 90));
    }
    function programmerRetrait(duree) {
      if (lectMinuteur) clearTimeout(lectMinuteur);
      lectMinuteur = setTimeout(function () { if (!arrete) lecteurMasquer(); }, duree);
      minuteurs.push(lectMinuteur);
    }
    function lecteurIndice(texte, ms, rappel) {   // sans « Suite » : se retire tout seul ; rappel (défaut : durée >= 5 s) : l'icône permet de la revoir
      const rappelable = rappel !== undefined ? !!rappel : (ms || 0) >= 5000;
      if (rappelable) astuceRappel = { texte: texte, ms: ms };
      indiceActif = true;
      lecteurAfficher(texte, false);
      programmerRetrait(dureeIndice(texte, ms, rappelable));
    }
    // la bulle reste tant qu'on la survole (souris) ; elle repart 2,5 s après qu'on la quitte
    q('.m1-lect-bulle').addEventListener('mouseenter', function () { if (indiceActif && lectMinuteur) { clearTimeout(lectMinuteur); lectMinuteur = null; } });
    q('.m1-lect-bulle').addEventListener('mouseleave', function () { if (indiceActif && !lectMinuteur && lectZone.classList.contains('m1-lect-visible')) programmerRetrait(3500); });
    // clic (ou Entrée / Espace) sur l'icône : on revoit l'astuce ; si la bulle est déjà là, on la range
    function rappelerAstuce() {
      if (!astuceRappel || arrete) return;
      if (lectZone.classList.contains('m1-lect-visible') && indiceActif) { if (lectMinuteur) clearTimeout(lectMinuteur); lecteurMasquer(); return; }
      lecteurIndice(astuceRappel.texte, astuceRappel.ms, true);
    }
    if (lectIcone) {
      lectIcone.addEventListener('click', function () { if (lectZone.classList.contains('m1-lect-repos')) rappelerAstuce(); });
      lectIcone.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && lectZone.classList.contains('m1-lect-repos')) { e.preventDefault(); rappelerAstuce(); } });
    }
    function auHasard(liste) { return liste[Math.floor(Math.random() * liste.length)]; }
    // 🆕 (14-12-2026) Hésitation : si l'élève ne touche à rien pendant un moment dans un exercice guidé, le Lecteur glisse une courte pique
    // (deux fois au plus par scène). Jamais dans l'épreuve (fragment 6 : « sans mon aide »), ni pendant une voix ou une bulle déjà affichée.
    // options.delaiHesite (ms) permet de raccourcir le délai pour les essais.
    (function hesitation() {
      if (fragment === 6) return;
      const delai = options.delaiHesite > 0 ? options.delaiHesite : 25000;
      let dernier = Date.now(), dites = 0, derniere = -1;
      function geste() { dernier = Date.now(); }
      conteneur.addEventListener('pointerdown', geste, true);
      conteneur.addEventListener('keydown', geste, true);
      (function tic() {
        if (arrete) return;
        const occupe = voixActive() || indiceActif || lectZone.classList.contains('m1-lect-visible');
        if (occupe) dernier = Date.now();
        else if (dites < 2 && Date.now() - dernier >= delai) {
          const liste = T('quipHesite');
          if (liste && liste.length) {
            let i = Math.floor(Math.random() * liste.length);
            if (liste.length > 1 && i === derniere) i = (i + 1) % liste.length;
            derniere = i; dites++;
            lecteurIndice(liste[i], 3800, false);
          }
          dernier = Date.now();
        }
        planifier(tic, 1500);
      })();
    })();

    // ---------- Aides d'affichage ----------
    // 🆕 (08-11-2026) MOTS CLÉS : dans une consigne, *mot* est mis en évidence (surligneur) : le verbe ou la notion à remarquer (aimer, écrire, un/une…).
    // Aucun HTML n'est accepté : on construit des nœuds texte et des <strong class="m1-cle">. Les * sont retirés avant de ranger la question dans les résultats (noter).
    function consigne(txt) {
      elConsigne.textContent = '';
      String(txt == null ? '' : txt).split(/\*([^*]+)\*/).forEach(function (part, i) {
        if (i % 2) { const k = document.createElement('strong'); k.className = 'm1-cle'; k.textContent = part; elConsigne.appendChild(k); }
        else if (part) elConsigne.appendChild(document.createTextNode(part));
      });
    }
    // 🆕 retour en arrière : segCourant = étape en cours, ecrans = nombre d'écrans déjà affichés dans cette étape (un vider() par écran)
    let segCourant = 0, ecrans = 0, finie = false;
    function majRetour() {
      if (!boutonRetour) return;
      boutonRetour.disabled = finie || (segCourant === 0 && ecrans <= 1);
    }
    function reculer() {
      if (arrete || finie || !boutonRetour || boutonRetour.disabled) return;
      if (scene.querySelector('.m1-quitter-voile')) return;
      // déjà plus loin que le premier écran de l'étape : on la rejoue ; sinon on revient à la précédente
      const cible = (ecrans > 1 || segCourant === 0) ? segCourant : segCourant - 1;
      if (typeof options._reculer === 'function') options._reculer(cible);
    }
    function vider() { ecrans++; ecranId++; majRetour(); couperVoix(); saisieFermer(); zone.innerHTML = ''; actions.innerHTML = ''; zone.removeAttribute('data-mode'); zone.removeAttribute('data-phrase'); }
    function etape(n) {
      if (arrete) return;   // 🆕 une ancienne scène (après un retour en arrière) ne doit plus rien signaler
      oublierAstuce();       // 🆕 l'astuce de l'étape précédente n'est plus rappelable
      Array.prototype.forEach.call(segs, function (s, i) { s.classList.toggle('m1-segment-fait', i < n); });
      // 🆕 n segments sont faits : c'est un point de reprise (jamais 0, jamais la fin)
      if (n > 0 && n < nbEtapes && typeof callbacks.onPosition === 'function') {
        try { callbacks.onPosition({ fragment: fragment, segment: n }); } catch (e) { console.warn('onPosition a échoué.', e); }
      }
    }
    function boutonAction(label, clair) {
      return new Promise(function (resolve) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'lect-btn m1-btn' + (clair ? ' lect-btn-clair' : '');
        b.textContent = label;
        b.addEventListener('click', function () { b.disabled = true; resolve(); });
        actions.appendChild(b);
      });
    }
    function groupes(phrase) {   // [{role, mots:[id…]}] : sujet / verbe / objet (article + nom = un seul objet)
      const g = [];
      phrase.mots.forEach(function (id) {
        const r = ROLE[id];
        if (g.length && g[g.length - 1].role === r) g[g.length - 1].mots.push(id);
        else g.push({ role: r, mots: [id] });
      });
      return g;
    }
    function tuile(id, classe) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'm1-tuile m1-role-' + ROLE[id] + (ART[id] ? ' m1-art-' + ART[id] : '') + (classe ? ' ' + classe : '');
      b.setAttribute('data-id', id);
      b.textContent = AFFICHE[id];
      return b;
    }
    function ligneGroupes(phrase, remplisseur) {
      const ligne = document.createElement('div');
      ligne.className = 'm1-phrase';
      groupes(phrase).forEach(function (g) {
        const bloc = document.createElement('div');
        bloc.className = 'm1-groupe';
        const lib = document.createElement('span');
        lib.className = 'm1-role m1-role-' + g.role;
        lib.textContent = T('role_' + g.role);
        const rang = document.createElement('div');
        rang.className = 'm1-rang';
        g.mots.forEach(function (id) { rang.appendChild(remplisseur(id)); });
        bloc.appendChild(lib);
        bloc.appendChild(rang);
        ligne.appendChild(bloc);
      });
      const point = document.createElement('span');
      point.className = 'm1-point';
      point.textContent = '.';
      ligne.appendChild(point);
      return ligne;
    }
    // 🆕 (05-12-2026) v38 : cible = true quand cette phrase EST l'énoncé à traduire en français (exercices d'écriture) : plus grande, droite, sur fond doux.
    //   Quand elle ne sert que de sens (lecture, écoute), elle reste discrète, comme avant.
    function ligneTraduction(phrase, cible) {
      const t = T(phrase.tr);
      if (!t) return null;
      const p = document.createElement('p');
      p.className = 'm1-trad' + (cible ? ' m1-trad-cible' : '');
      p.setAttribute('dir', 'auto');
      p.textContent = t;
      if (cible) injecterStyle('m1-trad-style', TRAD_CSS);
      return p;
    }
    function secouer(el) {
      if (!el || reduit) return;
      el.classList.remove('m1-secoue'); void el.offsetWidth; el.classList.add('m1-secoue');
    }

    // ---------- 1. Lecture : on touche les mots (voix + sens) ----------
    // 🆕 (07-11-2026) Bouton « Réécouter » (la phrase entière) sur tous les écrans d'exercice : lecture, ordre, écriture, construction.
    // Même bouton que dans l'exercice audio (.m1-ecoute / .m1-haut-parleur) ; un clic rallume le son s'il avait été coupé.
    function creerEcoute(phrase) {
      const bloc = document.createElement('div');
      bloc.className = 'm1-ecoute';
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'm1-haut-parleur'; b.setAttribute('aria-label', T('reecouter'));
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4Z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg><span>' + echapper(T('reecouter')) + '</span>';
      b.addEventListener('click', function () { reactiverSon(); direPhrase(phrase, true); });
      bloc.appendChild(b);
      return bloc;
    }
    async function lecture(phrase, cle) {
      vider();
      zone.setAttribute('data-mode', 'lecture'); zone.setAttribute('data-phrase', cle);
      injecterStyle('m1-lecture-style', LECTURE_CSS);
      // 🆕 À toucher pour continuer : les mots nouveaux de ce fragment, pas encore touchés. Les autres : facultatif (révision).
      const aToucher = phrase.mots.filter(function (m) { return MOTS_DU_FRAGMENT.indexOf(m) !== -1 && !motsVus[m]; });
      const sens = document.createElement('p');
      sens.className = 'm1-sens';
      sens.innerHTML = '&nbsp;';
      const ligne = ligneGroupes(phrase, function (id) {
        const b = tuile(id, 'm1-tuile-lue' + (MOTS_DU_FRAGMENT.indexOf(id) !== -1 ? ' m1-tuile-nouveau' : '') + (motsVus[id] ? ' m1-tuile-vue' : ''));
        const etat = document.createElement('span');
        etat.className = 'm1-etat'; etat.setAttribute('aria-hidden', 'true');
        etat.textContent = motsVus[id] ? '\u2713' : '\u2726';
        b.appendChild(etat);
        b.addEventListener('click', function () {
          direMot(id);
          motsVus[id] = true;
          // toutes les tuiles de ce mot (une phrase peut le répéter) passent à « touché »
          Array.prototype.forEach.call(ligne.querySelectorAll('.m1-tuile'), function (t) {
            t.classList.toggle('m1-tuile-choisie', t === b);
            if (t.getAttribute('data-id') === id) { t.classList.add('m1-tuile-vue'); const e = t.querySelector('.m1-etat'); if (e) e.textContent = '\u2713'; }
          });
          sens.textContent = AFFICHE[id] + ' = ' + T('sens_' + id);
          if (aToucher.every(function (m) { return motsVus[m]; })) ouvrirSuite();
        });
        return b;
      });
      zone.appendChild(ligne);
      const nom = phrase.mots[phrase.mots.length - 1];
      if (GENRE[nom]) {
        const badge = document.createElement('p');
        badge.className = 'm1-genre';
        badge.textContent = AFFICHE[nom] + ' : ' + T(GENRE[nom]);
        zone.appendChild(badge);
      }
      const tr = ligneTraduction(phrase);
      if (tr) zone.appendChild(tr);
      zone.appendChild(sens);
      let fini;
      const promesse = new Promise(function (resolve) { fini = resolve; });
      function ouvrirSuite() {
        if (actions.firstChild) return;
        boutonAction(T('continuer')).then(fini);
      }
      zone.insertBefore(creerEcoute(phrase), zone.firstChild);
      await attendre(300);
      direPhrase(phrase);
      if (!aToucher.length) ouvrirSuite();            // aucun mot nouveau dans cette phrase : on peut continuer tout de suite (les mots restent touchables)
      await promesse;
    }

    // 🆕 Piques du Lecteur quand on choisit le mauvais mot (articles, verbes). Renvoie null si rien de précis.
    const ART = { un: 'i', une: 'i', le: 'd', la: 'd' };    // i = indéfini, d = défini
    function quipChoix(id, attendu) {
      if (fragment === 4 || fragment === 5) {
        if (id === 'je' && attendu === 'j') return T('quipJe');
        if ((id === 'mange' && attendu === 'manger') || (id === 'regarde' && attendu === 'regarder')) return T('quipInf');
        if (fragment === 4) return null;
      }
      if (ART[id] && ART[attendu]) {
        // fragment 3 : les piques propres à un/une (« Un film, pas une ») restent ; le/la utilisent les piques génériques
        if (fragment === 2 || fragment === 5 || (fragment === 3 && (ART[id] === 'd' || ART[attendu] === 'd'))) {
          if (ART[id] !== ART[attendu]) return T(ART[attendu] === 'd' ? 'quipDef' : 'quipIndef');
          return T(attendu === 'le' ? 'quipLe' : attendu === 'la' ? 'quipLa' : attendu === 'une' ? 'quipUne2' : 'quipUn2');
        }
        if (id === 'un' && attendu === 'une') return T('quipUne');
        if (id === 'une' && attendu === 'un') return T('quipUn');
      }
      if (id === 'mange' && attendu === 'regarde') return T('quipVerbe');
      return null;
    }

    // ---------- 2. Ordre : le souvenir s'efface, on replace les mots ----------
    async function ordre(phrase, cle, distracteurs) {
      vider();
      zone.setAttribute('data-mode', 'ordre'); zone.setAttribute('data-phrase', cle);
      const cases = [];
      const ligne = ligneGroupes(phrase, function () {
        const c = document.createElement('span');
        c.className = 'm1-case';
        cases.push(c);
        return c;
      });
      zone.appendChild(ligne);
      const plateau = document.createElement('div');
      plateau.className = 'm1-plateau';
      zone.appendChild(plateau);
      let suivant = 0, erreurs = 0, verrou = false;
      let fini;
      const promesse = new Promise(function (resolve) { fini = resolve; });
      melanger(phrase.mots.concat(distracteurs || [])).forEach(function (id) {
        const t = tuile(id);
        t.addEventListener('click', function () {
          if (verrou || t.classList.contains('m1-tuile-partie')) return;
          const attendu = phrase.mots[suivant];
          if (id === attendu) {
            t.classList.add('m1-tuile-partie');
            Array.prototype.forEach.call(plateau.querySelectorAll('.m1-indice'), function (x) { x.classList.remove('m1-indice'); });
            const c = cases[suivant];
            c.className = 'm1-case m1-case-pleine m1-role-' + ROLE[id] + (ART[id] ? ' m1-art-' + ART[id] : '');
            c.textContent = AFFICHE[id];
            direMot(id);
            if (ART[id]) etalSignal();
            suivant++;
            erreurs = 0;
            if (suivant === phrase.mots.length) {
              verrou = true;
              planifier(function () { direPhrase(phrase); lecteurIndice(auHasard(T('quipOk')), 2200); }, 400);
              finApresVoix(fini, 1300);
            }
          } else {
            erreurs++;
            secouer(t);
            lecteurIndice(quipChoix(id, attendu) || auHasard(T('quipErreur')), 4200);
            if (erreurs >= 2) {      // la bonne tuile se met à briller
              const bonne = plateau.querySelector('.m1-tuile[data-id="' + attendu + '"]:not(.m1-tuile-partie)');
              if (bonne) bonne.classList.add('m1-indice');
            }
          }
        });
        plateau.appendChild(t);
      });
      zone.insertBefore(creerEcoute(phrase), zone.firstChild);
      saisieOuvrir({
        tuiles: function () { return Array.prototype.slice.call(plateau.querySelectorAll('.m1-tuile:not(.m1-tuile-partie)')); },
        cible: function () { return cases[suivant]; },
        actif: function () { return !verrou; }
      });
      await promesse;
      saisieFermer();
    }

    // ---------- 🆕 Bande de mots (voir BANDE_CSS) ----------
    function creerBande(phrase, champ) {
      injecterStyle('m1-bande-style', BANDE_CSS);
      const el = document.createElement('div'); el.className = 'm1-bande';
      const idPiste = 'm1-bande-' + Math.random().toString(36).slice(2, 8);
      const bouton = document.createElement('button');
      bouton.type = 'button'; bouton.className = 'm1-bande-btn';
      bouton.setAttribute('aria-expanded', 'false'); bouton.setAttribute('aria-controls', idPiste);
      bouton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg><span></span>';
      const texte = bouton.querySelector('span'); texte.textContent = T('bande_voir');
      const piste = document.createElement('div'); piste.className = 'm1-bande-piste'; piste.id = idPiste;
      piste.setAttribute('role', 'group'); piste.setAttribute('aria-label', T('bande_ordre'));
      const mots = document.createElement('div'); mots.className = 'm1-bande-mots';
      piste.appendChild(mots);
      // les mots de la phrase, sans doublon, JAMAIS dans l'ordre de la phrase
      const ids = phrase.mots.filter(function (id, i, a) { return a.indexOf(id) === i; });
      let ordre = melanger(ids.slice());
      for (let essai = 0; essai < 8 && ids.length > 1 && ordre.join('|') === ids.join('|'); essai++) ordre = melanger(ids.slice());
      if (ids.length > 1 && ordre.join('|') === ids.join('|')) ordre = ids.slice().reverse();
      const puces = ordre.map(function (id) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'm1-bande-mot'; b.textContent = AFFICHE[id] || id; b.tabIndex = -1;
        b.addEventListener('pointerdown', function (e) { e.preventDefault(); });          // le champ garde le focus (le clavier reste là)
        b.addEventListener('click', function () { try { direMot(id); } catch (e) {} });     // entendre le mot ; il n'est pas inséré
        mots.appendChild(b);
        return b;
      });
      let ouverte = false, minuteur = null;
      function regler(v) {
        ouverte = v;
        el.classList.toggle('m1-bande-ouverte', ouverte);
        bouton.setAttribute('aria-expanded', ouverte ? 'true' : 'false');
        texte.textContent = T(ouverte ? 'bande_cacher' : 'bande_voir');
        puces.forEach(function (b) { b.tabIndex = ouverte ? 0 : -1; });
        bouton.classList.remove('m1-bande-appel');
      }
      bouton.addEventListener('pointerdown', function (e) { e.preventDefault(); });
      bouton.addEventListener('click', function () { regler(!ouverte); try { champ.focus({ preventScroll: true }); } catch (e) {} });
      el.appendChild(bouton); el.appendChild(piste);
      return {
        el: el,
        inviter: function () {                 // après une erreur : le bouton se met à battre doucement, deux fois (jamais si la bande est ouverte)
          if (ouverte || bouton.disabled) return;
          bouton.classList.remove('m1-bande-appel'); void bouton.offsetWidth; bouton.classList.add('m1-bande-appel');
          clearTimeout(minuteur); minuteur = planifier(function () { bouton.classList.remove('m1-bande-appel'); }, 2300);
        },
        fermer: function () { clearTimeout(minuteur); regler(false); bouton.disabled = true; }
      };
    }

    // ---------- 3. Écriture : quelques mots (cloze) ou la phrase entière ----------
    async function ecrire(phrase, cle, manquants, sansTraduction, options2) {
      options2 = options2 || {};
      vider();
      zone.setAttribute('data-mode', 'ecrire'); zone.setAttribute('data-phrase', cle);
      const cloze = !!manquants;
      const champs = [];
      let champPhrase = null, bande = null;
      if (!sansTraduction) { const tr = ligneTraduction(phrase, true); if (tr) zone.appendChild(tr); }
      // 🆕 « j’ » + verbe, tous deux à écrire : UNE seule case (« j’aime »), avec les deux étiquettes sujet | verbe
      const kF = cloze ? phrase.mots.findIndex(function (id, i) { return id === 'j' && manquants.indexOf(i) !== -1 && manquants.indexOf(i + 1) !== -1; }) : -1;
      function texteAttendu(c) {
        const i = Number(c.getAttribute('data-idx')), f = c.getAttribute('data-fin');
        return AFFICHE[phrase.mots[i]] + (f ? AFFICHE[phrase.mots[Number(f)]] : '');
      }
      function couleurRole(r) {
        try {
          const t = document.createElement('input'); t.className = 'm1-champ m1-role-' + r; t.style.cssText = 'position:absolute;visibility:hidden';
          zone.appendChild(t); const c = getComputedStyle(t).borderTopColor; zone.removeChild(t); return c;
        } catch (e) { return '#4A3B33'; }
      }
      if (cloze) {
        let rang = 0;
        const ligne = ligneGroupes(phrase, function (id) {
          const idx = rang++;
          if (manquants.indexOf(idx) === -1) { const s = tuile(id, 'm1-tuile-donnee'); s.disabled = true; return s; }
          if (kF !== -1 && idx === kF + 1) { const vide = document.createElement('span'); vide.className = 'm1-fusion-vide'; return vide; }   // sa case est celle de « j’ »
          const inp = document.createElement('input');
          inp.type = 'text';
          inp.className = 'm1-champ m1-role-' + ROLE[id] + (idx === kF ? ' m1-champ-fusion' : '');
          if (idx === kF) {
            inp.setAttribute('data-fin', String(kF + 1));
            inp.style.setProperty('--m1-cs', couleurRole('s')); inp.style.setProperty('--m1-cv', couleurRole('v'));
          }
          inp.setAttribute('autocomplete', 'off'); inp.setAttribute('autocapitalize', 'none'); inp.setAttribute('autocorrect', 'off'); inp.spellcheck = false;
          inp.setAttribute('data-idx', String(idx));
          inp.size = idx === kF ? Math.max(AFFICHE[id].length + AFFICHE[phrase.mots[kF + 1]].length + 2, 8) : Math.max(AFFICHE[id].length, 4);
          champs.push(inp);
          return inp;
        });
        if (kF !== -1) {                      // les deux groupes (sujet, verbe) deviennent un seul bloc : étiquettes côte à côte, une case dessous
          injecterStyle('m1-fusion-style', FUSION_CSS);
          const cF = champs.filter(function (c) { return c.getAttribute('data-fin'); })[0];
          const bloc0 = cF && cF.closest('.m1-groupe'), bloc1 = bloc0 && bloc0.nextElementSibling;
          if (bloc0 && bloc1 && bloc1.querySelector('.m1-fusion-vide')) {
            const etiq = document.createElement('div'); etiq.className = 'm1-fusion-etiq';
            etiq.appendChild(bloc0.querySelector('.m1-role')); etiq.appendChild(bloc1.querySelector('.m1-role'));
            bloc0.classList.add('m1-groupe-fusion'); bloc0.insertBefore(etiq, bloc0.firstChild);
            bloc1.parentNode.removeChild(bloc1);
          }
        }
        zone.appendChild(ligne);
      } else {
        champPhrase = document.createElement('input');
        champPhrase.type = 'text';
        champPhrase.className = 'm1-champ m1-champ-phrase';
        champPhrase.setAttribute('autocomplete', 'off'); champPhrase.setAttribute('autocapitalize', 'sentences'); champPhrase.setAttribute('autocorrect', 'off'); champPhrase.spellcheck = false;
        zone.appendChild(champPhrase);
        // 🆕 phrase entière à écrire au tout premier niveau : les mots sont consultables (désordonnés) dans une bande repliée
        if (options2.bande !== false && (options2.bande === true || BANDE_FRAGMENTS.indexOf(fragment) !== -1)) { bande = creerBande(phrase, champPhrase); zone.appendChild(bande.el); }
      }
      const indice = document.createElement('p');
      indice.className = 'm1-sens';
      indice.innerHTML = '&nbsp;';
      zone.appendChild(indice);
      let fini;
      const promesse = new Promise(function (resolve) { fini = resolve; });
      const bValider = document.createElement('button');
      bValider.type = 'button'; bValider.className = 'lect-btn m1-btn'; bValider.textContent = T('valider');
      actions.appendChild(bValider);
      let erreurs = 0, termine = false;

      function termineBien() {
        termine = true;
        bValider.disabled = true;
        if (bande) bande.fermer();
        coupeManger();
        direPhrase(phrase);
        lecteurIndice(auHasard(T('quipOk')), 2200);
        finApresVoix(fini, 1300);
      }
      function verifier() {
        if (termine) return;
        let toutBon = true, pires = 'accent';
        if (cloze) {
          champs.forEach(function (c) {
            const donne = normaliser(c.value);
            const attenduN = normaliser(texteAttendu(c));
            const bon = donne === attenduN;
            c.classList.toggle('m1-ok', bon); c.classList.toggle('m1-ko', !bon);
            if (!bon) {
              toutBon = false;
              const pr = proche(donne, attenduN);
              if (!pr) pires = null; else if (pr === 'apostrophe' && pires) pires = 'apostrophe';
            }
          });
        } else {
          const donne = normaliser(champPhrase.value);
          const attendu = normaliser(phrase.texte);
          toutBon = donne === attendu;
          if (!toutBon) pires = proche(donne, attendu);
          champPhrase.classList.toggle('m1-ok', toutBon); champPhrase.classList.toggle('m1-ko', !toutBon);
        }
        if (toutBon) { termineBien(); return; }
        if (pires) { lecteurIndice(T(pires === 'accent' ? 'quipAccent' : 'quipApostrophe'), 4200); return; }   // pas une vraie erreur
        erreurs++;
        secouer(cloze ? champs[0].parentNode : champPhrase);
        lecteurIndice(auHasard(T('quipErreur')), 4200);
        if (bande) bande.inviter();      // 🆕 « Voir les mots » se met à battre : de l'aide est là, sans qu'on la force
        if (erreurs === 2) {             // indice : les premières lettres
          indice.textContent = phrase.mots.map(function (id) { return AFFICHE[id].charAt(0) + '…'; }).join(' ');
        }
        if (erreurs >= 3) {              // la réponse apparaît ; on ne bloque pas l'élève
          termine = true;
          bValider.disabled = true;
          if (bande) bande.fermer();
          if (cloze) champs.forEach(function (c) { c.value = texteAttendu(c); c.classList.add('m1-ok'); c.classList.remove('m1-ko'); });
          else { champPhrase.value = phrase.texte; champPhrase.classList.add('m1-ok'); champPhrase.classList.remove('m1-ko'); }
          lecteurIndice(T('quipReponse'), 4200);
          coupeManger();
          direPhrase(phrase);
          boutonAction(T('continuer')).then(fini);
        }
      }
      bValider.addEventListener('click', verifier);
      zone.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); verifier(); } });
      if (!options2.sansEcoute) zone.insertBefore(creerEcoute(phrase), zone.firstChild);     // 🆕 v35 : l'exercice d'écoute écrit a déjà son propre bouton
      const premier = cloze ? champs[0] : champPhrase;
      planifier(function () { try { premier.focus(); } catch (e) {} }, 200);
      await promesse;
    }

    // ---------- 4-6. Construire une phrase libre à partir d'une banque de mots ----------
    async function construire(phrase, cle, options2) {
      options2 = options2 || {};
      vider();
      zone.setAttribute('data-mode', 'construire'); zone.setAttribute('data-phrase', cle);
      const plateauPhrase = document.createElement('div');
      plateauPhrase.className = 'm1-construction';
      const vide = document.createElement('span');
      vide.className = 'm1-construction-vide';
      vide.textContent = T('construire_vide');
      plateauPhrase.appendChild(vide);
      zone.appendChild(plateauPhrase);
      const banque = document.createElement('div');
      banque.className = 'm1-plateau';
      zone.appendChild(banque);
      const choisis = [];          // ids dans l'ordre
      let erreurs = 0, termine = false;
      let fini;
      const promesse = new Promise(function (resolve) { fini = resolve; });
      const bValider = document.createElement('button');
      bValider.type = 'button'; bValider.className = 'lect-btn m1-btn'; bValider.textContent = T('valider');
      bValider.disabled = true;
      actions.appendChild(bValider);

      function rafraichir() {
        plateauPhrase.innerHTML = '';
        if (!choisis.length) plateauPhrase.appendChild(vide);
        choisis.forEach(function (id, i) {
          const t = tuile(id, 'm1-tuile-posee');
          t.addEventListener('click', function () {
            if (termine) return;
            choisis.splice(i, 1);
            const orig = banque.querySelector('.m1-tuile[data-id="' + id + '"].m1-tuile-partie');
            if (orig) orig.classList.remove('m1-tuile-partie');
            rafraichir();
          });
          plateauPhrase.appendChild(t);
        });
        bValider.disabled = termine || !choisis.length;
      }
      melanger(banqueComplete(phrase, options2.banque || banqueDefaut)).forEach(function (id) {
        const t = tuile(id);
        t.addEventListener('click', function () {
          if (termine || t.classList.contains('m1-tuile-partie')) return;
          t.classList.add('m1-tuile-partie');
          t.classList.remove('m1-indice');
          choisis.push(id);
          if (options2.direAuClic !== false) direMot(id);
          if (ART[id]) etalSignal();
          rafraichir();
        });
        banque.appendChild(t);
      });
      bValider.addEventListener('click', function () {
        if (termine) return;
        const bon = choisis.length === phrase.mots.length && choisis.every(function (id, i) { return id === phrase.mots[i]; });
        if (bon) {
          termine = true; bValider.disabled = true;
          plateauPhrase.classList.add('m1-ok');
          coupeManger();
          direPhrase(phrase);
          lecteurIndice(auHasard(T('quipOk')), 2200);
          finApresVoix(fini, 1400);
          return;
        }
        erreurs++;
        secouer(plateauPhrase);
        const uneMalPlacee = phrase.mots.indexOf('une') !== -1 && choisis.indexOf('un') !== -1;
        const filmMange = choisis.indexOf('film') !== -1 && choisis.indexOf('mange') !== -1;
        const unMalPlace = phrase.mots.indexOf('film') !== -1 && choisis.indexOf('une') !== -1;
        let quipArt = null;
        if (fragment === 2 || fragment === 3 || fragment === 4) {      // l'article / l'élision / l'infinitif qui ne va pas : une pique précise (indéfini/défini, masculin/féminin)
          for (let i = 0; i < phrase.mots.length && i < choisis.length; i++) {
            if (choisis[i] !== phrase.mots[i]) {
              if (fragment !== 3 || ART[choisis[i]] === 'd' || ART[phrase.mots[i]] === 'd') quipArt = quipChoix(choisis[i], phrase.mots[i]);
              break;
            }
          }
        }
        lecteurIndice(quipArt || (fragment === 2 || fragment === 4 ? auHasard(T('quipErreur'))
          : filmMange ? T('quipFilmMange') : uneMalPlacee ? T('quipUne') : unMalPlace ? T('quipUn') : auHasard(T('quipErreur'))), 4200);
        if (erreurs >= 3) {          // on montre la bonne phrase, sans bloquer
          termine = true; bValider.disabled = true;
          choisis.length = 0;
          Array.prototype.forEach.call(banque.querySelectorAll('.m1-tuile'), function (t) { t.classList.remove('m1-tuile-partie'); });
          phrase.mots.forEach(function (id) {
            choisis.push(id);
            const orig = banque.querySelector('.m1-tuile[data-id="' + id + '"]:not(.m1-tuile-partie)');
            if (orig) orig.classList.add('m1-tuile-partie');
          });
          rafraichir();
          bValider.disabled = true;
          lecteurIndice(T('quipReponse'), 4200);
          coupeManger();
          direPhrase(phrase);
          boutonAction(T('continuer')).then(fini);
        }
      });
      rafraichir();
      if (!options2.sansEcoute) zone.insertBefore(creerEcoute(phrase), zone.firstChild);   // l'exercice audio a déjà son propre bouton
      if (options2.traduction) { const trad = ligneTraduction(phrase, true); if (trad) zone.insertBefore(trad, plateauPhrase); }   // 🆕 v41 : la phrase à construire, dans la langue de l'élève, en évidence
      saisieOuvrir({
        tuiles: function () { return Array.prototype.slice.call(banque.querySelectorAll('.m1-tuile:not(.m1-tuile-partie)')); },
        cible: function () { return plateauPhrase; },
        cadre: plateauPhrase,
        actif: function () { return !termine; },
        entree: function () { if (!bValider.disabled) bValider.click(); },
        retour: function () {
          if (termine || !choisis.length) return;
          const id = choisis.pop();
          const orig = banque.querySelector('.m1-tuile[data-id="' + id + '"].m1-tuile-partie');
          if (orig) orig.classList.remove('m1-tuile-partie');
          rafraichir();
        }
      });
      await promesse;
      saisieFermer();
    }

    // ---------- Carte « Savais-tu ? » / remarque ----------
    async function carte(titre, texte, visuel) {
      vider();
      zone.setAttribute('data-mode', 'carte');
      const c = document.createElement('div');
      c.className = 'm1-note';
      if (visuel) c.appendChild(visuel);
      const h = document.createElement('p'); h.className = 'm1-note-titre'; h.textContent = titre;
      const p = document.createElement('p'); p.className = 'm1-note-texte'; remplirCliquable(p, texte);
      c.appendChild(h); c.appendChild(p);
      zone.appendChild(c);
      await boutonAction(T('continuer'));
    }
    // 🆕 (10-11-2026) v37 — LE GENRE : visuel de la carte « masculin / féminin » (un sandwich = masculin, une poutine = féminin), avant la première phrase avec « un ».
    const GENRE_CSS = '.m1-genre-etiq{display:block;margin-top:2px;font-size:.78rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;text-align:center}'
      + '.m1-genre-etiq-m{color:#6FA3D4}.m1-genre-etiq-f{color:#E08867}';
    function pairesGenre() {
      injecterStyle('m1-genre-style', GENRE_CSS);
      const d = document.createElement('div');
      d.className = 'm1-paire';
      [['un', 'sandwich', 'genre_m', 'm'], ['une', 'poutine', 'genre_f', 'f']].forEach(function (p) {
        const sp = document.createElement('span');
        sp.className = 'm1-radical';
        // 🆕 le pointillé et le son correspondent exactement : « un » s'entend seul, « sandwich » s'entend seul (l'étiquette n'est pas cliquable)
        const art = document.createElement('b'); art.textContent = p[0];
        const nom = document.createElement('span'); nom.textContent = p[1];
        const idArt = idDuMot(p[0]), idNom = idDuMot(p[1]);
        if (idArt) rendreCliquable(art, idArt);
        if (idNom) rendreCliquable(nom, idNom);
        const etiq = document.createElement('span');
        etiq.className = 'm1-genre-etiq m1-genre-etiq-' + p[3]; etiq.textContent = T(p[2]);
        sp.appendChild(art); sp.appendChild(document.createTextNode(' ')); sp.appendChild(nom); sp.appendChild(etiq);
        d.appendChild(sp);
      });
      return d;
    }
    function pairesE(liste) {          // parl|e  mang|e : le -e est surligné
      const d = document.createElement('div');
      d.className = 'm1-paire';
      (liste || [['parl', 'e'], ['mang', 'e']]).forEach(function (p) {
        const s = document.createElement('span');
        s.className = 'm1-radical';
        // 🆕 (10-11-2026) le pointillé et le son correspondent exactement : « je » s'entend seul, « parle » s'entend seul (avant : tout « je parle » était souligné, mais la voix ne disait que « parle »)
        const je = document.createElement('b'); je.textContent = 'je';
        const idJe = idDuMot('je'); if (idJe) rendreCliquable(je, idJe);
        const verbe = document.createElement('span');
        verbe.appendChild(document.createTextNode(p[0]));
        const fin = document.createElement('i'); fin.textContent = p[1]; verbe.appendChild(fin);
        const idVerbe = idDuMot(p[0] + p[1]);               // parl|e → « parle » : touche pour l'entendre
        if (idVerbe) rendreCliquable(verbe, idVerbe);
        s.appendChild(je); s.appendChild(document.createTextNode(' ')); s.appendChild(verbe);
        d.appendChild(s);
      });
      return d;
    }

    // ---------- Les étapes ----------
    async function etapeMange() {
      etape(0); montrer('bek-mange-sandwich');     // 🆕 premier écran : Bek tient son sandwich et le mange (en boucle) au lieu de rester immobile
      animerManger('sandwich');                     // (sans les images de la boucle : pose fixe, comme avant ; l'étape suivante coupe la boucle)
      consigne(T('c_mange'));
      await lecture(PHRASES.mange, 'mange');
      await carte(T('noteE_titre'), T('noteE'), pairesE());
    }
    async function etapePhrase(cle, n) {
      etape(n);
      const ph = PHRASES[cle];
      montrer(cle === 'sandwich' ? 'bek-mange-sandwich' : 'bek-mange-poutine');
      if (cle === 'sandwich') {             // 🆕 v37 : AVANT la première phrase avec « un » : les noms ont un genre (texte adapté à la langue : plus long pour celles qui n'en ont pas)
        consigne('');
        await carte(T('noteG_titre'), T('noteG'), pairesGenre());
      }
      animerManger(cle, 1);                 // un seul cycle : elle mange pendant qu'on lit, puis pose fixe
      consigne(T('c_lire'));
      planifier(function () { lecteurIndice(cle === 'sandwich' ? T('quipSandwich') : T('quipPoutine'), 6000); }, 1500);
      await lecture(ph, cle);
      consigne(T('c_ordre'));
      await ordre(ph, cle, cle === 'poutine' ? ['un'] : []);
      consigne(cle === 'sandwich' ? T('c_ecrire_part') : T('c_ecrire'));
      await ecrire(ph, cle, cle === 'sandwich' ? [1, 3] : null);
      await carte(T('cult_titre'), T('cult_' + cle));
    }
    async function etapeImage(cle, n) {
      etape(n);
      montrer(cle === 'sandwich' ? 'bek-mange-sandwich' : 'bek-mange-poutine');
      consigne(T('c_image'));
      const arreter = animerManger(cle);    // elle mange en boucle tant que l'élève cherche
      if (cle === 'sandwich') await construire(PHRASES.sandwich, 'image-sandwich');
      else await ecrire(PHRASES.poutine, 'image-poutine', null, true);
      arreter();
      await bekDit(cle, 1500);              // bonne réponse : elle dit la phrase (bouche ouverte)
    }
    // ---------- Exercice audio : écoute avant de construire ----------
    // (surcharge de construire pour l'étape 6 : bouton « écouter » + texte révélable)
    const construireSimple = construire;
    // 🆕 v35 : l'entête de l'exercice d'écoute (bouton « Réécouter » + « Je n'entends rien », texte révélable) sert aussi à l'écoute écrite (ecrireAudio)
    function enteteAudio(phrase) {
      const entete = document.createElement('div');
      entete.className = 'm1-ecoute';
      const bEcoute = document.createElement('button');
      bEcoute.type = 'button'; bEcoute.className = 'm1-haut-parleur'; bEcoute.setAttribute('aria-label', T('reecouter'));
      bEcoute.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4Z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg><span>' + echapper(T('reecouter')) + '</span>';
      bEcoute.addEventListener('click', function () { reactiverSon(); direPhrase(phrase, true); });
      const lienTexte = document.createElement('button');
      lienTexte.type = 'button'; lienTexte.className = 'm1-lien'; lienTexte.textContent = T('sans_son');
      const texteRevele = document.createElement('p');
      texteRevele.className = 'm1-texte-revele m1-off';
      texteRevele.textContent = phrase.texte;
      lienTexte.addEventListener('click', function () { texteRevele.classList.remove('m1-off'); lecteurIndice(T('quipSansSon'), 3500); });
      entete.appendChild(bEcoute); entete.appendChild(lienTexte); entete.appendChild(texteRevele);
      return entete;
    }
    async function construireAudio(phrase, cle) {
      const entete = enteteAudio(phrase);
      const attente = construireSimple(phrase, cle, { direAuClic: false, sansEcoute: true });
      zone.insertBefore(entete, zone.firstChild);     // construire() vient de remplir la zone (synchrone jusqu'au premier await)
      reactiverSon();                       // 🆕 l'écoute est le but de l'exercice : le son est rallumé si l'élève l'avait coupé ailleurs
      animerBouche(phrase);                 // 🆕 pose neutre « écoute-moi » (bouche mobile pendant la voix) ; « Je mange… » : elle tient l'aliment, parle, puis mange ; pizza, film, télé : elle garde sa pose et parle
      direAuDebut(phrase, 400);
      await attente;
      arreterBouche();
    }
    // 🆕 (10-11-2026) v35 — ÉCOUTE ÉCRITE : on entend la phrase et on l'ÉCRIT au clavier (sans la traduction), avec la bande de mots repliée « Voir les mots ».
    //   Même entête et même voix d'ouverture que construireAudio ; la phrase entière est à écrire (accents et majuscules : mêmes règles que partout).
    async function ecrireAudio(phrase, cle) {
      const entete = enteteAudio(phrase);
      const attente = ecrire(phrase, cle, null, true, { bande: true, sansEcoute: true });
      zone.insertBefore(entete, zone.firstChild);
      reactiverSon();
      animerBouche(phrase);
      direAuDebut(phrase, 400);
      await attente;
      arreterBouche();
    }

    // 🆕 (10-11-2026) v36 — RAPPEL : une phrase DÉJÀ VUE dans un fragment précédent, à reconstruire de mémoire, au début de l'étape 0 (aucune étape ajoutée).
    // 🆕 (06-12-2026) v41 : le rappel donne maintenant de quoi choisir entre « un / une » et « le / la » : la phrase dans la langue de l'élève (en évidence) ET l'étal de la leçon
    //   (un seul objet = « un / une » ; trois objets dont un en valeur = « le / la » : « on parle de CETTE pizza »). Avant, « Je mange la pizza. » ne se distinguait pas de « Je mange une pizza. ».
    async function rappel(cle, pose, banque) {
      const ph = PHRASES[cle];
      const objet = (ph.mots || []).filter(function (m) { return DESSINS[m] && ETAL_ART[m]; })[0];
      const indefini = (ph.mots || []).indexOf('un') !== -1 || (ph.mots || []).indexOf('une') !== -1;
      if (objet) etal(objet, indefini ? 'nouveau' : 'connu'); else etal(null);
      montrer(pose || 'bek-observe');
      consigne(T('c_rappel'));
      await construire(ph, 'rappel-' + cle, { banque: banque, traduction: true });
      etal(null);
    }
    // 🆕 (10-11-2026) v36 — LA FIN DU VERBE : « Je regard_ un film. », « J'aime mang_ la pizza. » L'élève écrit seulement la terminaison :
    // « e » pour « regarde » / « mange » / « joue », « er » pour l'infinitif (« manger »). Tout le reste de la phrase est donné.
    const FINALE_CSS = [
      '.m1-fin{display:inline-flex;align-items:center;gap:.15rem}',
      '.m1-fin-radical{font-weight:700;font-size:1.05rem;color:var(--brun-fonce,#4A3B33);padding:.35rem 0 .35rem .2rem}',
      '.m1-fin .m1-champ{width:3.4rem;min-width:0;text-align:center;box-sizing:border-box}'
    ].join('\n');
    async function ecrireFin(phrase, cle, idVerbe) {
      vider();
      zone.setAttribute('data-mode', 'finale'); zone.setAttribute('data-phrase', cle);
      injecterStyle('m1-finale-style', FINALE_CSS);
      const verbe = AFFICHE[idVerbe];
      const fin = /er$/.test(verbe) ? 'er' : 'e';                 // mange → e ; manger → er
      const radical = verbe.slice(0, verbe.length - fin.length);    // mang / regard / jou
      const tr = ligneTraduction(phrase, true); if (tr) zone.appendChild(tr);
      let champ = null;
      const ligne = ligneGroupes(phrase, function (id) {
        if (id !== idVerbe) { const t = tuile(id, 'm1-tuile-donnee'); t.disabled = true; return t; }
        const bloc = document.createElement('span');
        bloc.className = 'm1-fin';
        const r = document.createElement('span');
        r.className = 'm1-fin-radical'; r.textContent = radical;
        champ = document.createElement('input');
        champ.type = 'text'; champ.className = 'm1-champ m1-role-' + ROLE[id];
        champ.setAttribute('autocomplete', 'off'); champ.setAttribute('autocapitalize', 'none'); champ.setAttribute('autocorrect', 'off'); champ.spellcheck = false;
        champ.setAttribute('aria-label', T('c_finale')); champ.maxLength = 4; champ.size = 3;
        bloc.appendChild(r); bloc.appendChild(champ);
        return bloc;
      });
      zone.appendChild(ligne);
      zone.insertBefore(creerEcoute(phrase), zone.firstChild);
      let fini;
      const promesse = new Promise(function (resolve) { fini = resolve; });
      const bValider = document.createElement('button');
      bValider.type = 'button'; bValider.className = 'lect-btn m1-btn'; bValider.textContent = T('valider');
      actions.appendChild(bValider);
      let erreurs = 0, termine = false;
      function verifier() {
        if (termine) return;
        const bon = normaliser(champ.value) === fin;
        champ.classList.toggle('m1-ok', bon); champ.classList.toggle('m1-ko', !bon);
        if (bon) {
          termine = true; bValider.disabled = true; champ.readOnly = true;
          direPhrase(phrase);
          lecteurIndice(auHasard(T('quipOk')), 2200);
          finApresVoix(fini, 1300);
          return;
        }
        erreurs++;
        secouer(champ.parentNode);
        lecteurIndice(auHasard(T('quipErreur')), 4200);
        if (erreurs >= 3) {                  // la réponse apparaît ; on ne bloque pas l'élève
          termine = true; bValider.disabled = true; champ.readOnly = true;
          champ.value = fin; champ.classList.add('m1-ok'); champ.classList.remove('m1-ko');
          lecteurIndice(T('quipReponse'), 4200);
          direPhrase(phrase);
          boutonAction(T('continuer')).then(fini);
        }
      }
      bValider.addEventListener('click', verifier);
      zone.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); verifier(); } });
      planifier(function () { try { champ.focus(); } catch (e) {} }, 200);
      await promesse;
    }

    // ---------- 🆕 L'étal : « un parmi plusieurs » (nouveau) → « celui-là » (connu) ----------
    // 🆕 (09-11-2026) mode 'nouveau' : UN SEUL objet visible, pastille ambre « un/une » ; mode 'connu' : les trois sont là, celui du milieu seul est en valeur (halo violet), pastille « le/la ».
    // Sans argument : on retire l'étal. Le même objet garde son élément d'un mode à l'autre : le passage s'anime.
    let etalEl = null, minuteurEtal = null, etalEnBoucle = false, etalListe = null, etalEcoute = null;   // etalEcoute(objet, mode) : la carte « Remarque » qui suit l'étal
    function etal(objet, mode) {          // appel venu d'une étape : il arrête toute boucle en cours
      clearTimeout(minuteurEtal); etalEnBoucle = false;
      etalPoser(objet, mode);
    }
    // 🆕 En boucle (carte « Remarque ») : pour chaque objet de la liste, « un » (un seul objet + pause) → « le » (les trois, un en valeur + pause), puis l'objet suivant (sandwich, puis poutine : une ligne
    // de la carte chacun), et on recommence, jusqu'à ce que l'étape change. Sans animation : un seul passage, sur le premier objet.
    let jetonBoucle = null;
    function etalBoucle(objets, rejeu) {      // 🆕 v38 : rejeu = true (clic sur l'étal) : on repart tout de suite ; sinon (arrivée sur la carte) : pose directe de « un », puis ETAL_DEPART avant l'animation
      objets = Array.isArray(objets) ? objets : [objets];
      clearTimeout(minuteurEtal); etalEnBoucle = true; etalListe = objets;
      let pas = 0, premier = !rejeu;
      etalPoser(objets[0], 'nouveau', !rejeu);
      if (reduit) return;
      const jeton = jetonBoucle = {};
      (function tour() {
        const attente = premier ? ETAL_DEPART : (pas % 2 === 0 ? ETAL_PAUSE : ETAL_PAUSE_CONNU);
        premier = false;     // « le » dure un peu plus : il faut voir apparaître les deux autres, puis lequel est choisi
        minuteurEtal = planifier(function () {
          if (jetonBoucle !== jeton || !etalEnBoucle) return;
          pas = (pas + 1) % (objets.length * 2);
          etalPoser(objets[pas >> 1], pas % 2 ? 'connu' : 'nouveau');
          tour();
        }, attente);
      })();
    }
    function etalPoser(objet, mode, direct) {      // direct : on change l'état sans animation (arrivée sur une page)
      if (!objet || !mode || !DESSINS[objet] || !ETAL_ART[objet]) {
        clearTimeout(minuteurEtal); etalEnBoucle = false;
        if (typeof etalEcoute === 'function') etalEcoute(null, null);
        if (etalEl && etalEl.parentNode) etalEl.parentNode.removeChild(etalEl);
        etalEl = null;
        return;
      }
      injecterStyle('m1-etal-style', ETAL_CSS);
      if (!etalEl || etalEl.getAttribute('data-objet') !== objet || !etalEl.parentNode) {
        if (etalEl && etalEl.parentNode) etalEl.parentNode.removeChild(etalEl);
        const el = document.createElement('div');
        el.className = 'm1-etal';
        el.setAttribute('aria-hidden', 'true');
        el.setAttribute('data-objet', objet);
        let h = '<div class="m1-etal-objets">';
        for (let i = 0; i < 3; i++) h += '<span class="m1-etal-objet"><svg viewBox="0 0 80 80">' + DESSINS[objet] + '</svg></span>';
        el.innerHTML = h + '</div><span class="m1-etal-pastille"></span>';
        zone.parentNode.insertBefore(el, zone);        // toujours dans la carte, au-dessus de la phrase (jamais sous les pieds de Bek)
        // un clic rejoue, puis l'étal revient à l'état où il était (il doit toujours dire la même chose que la phrase) :
        //   « le / la » → « un » (un seul objet), une pause, puis « celui-là » (les trois, un en valeur) ; « un / une » → l'objet réapparaît ; en boucle → on repart
        el.addEventListener('click', function () {
          if (etalEl !== el) return;
          if (etalEnBoucle) { etalBoucle(etalListe || objet, true); return; }
          clearTimeout(minuteurEtal);
          if (el.classList.contains('m1-etal-connu')) {
            etalPoser(objet, 'nouveau');
            minuteurEtal = planifier(function () { if (etalEl === el) etalPoser(objet, 'connu'); }, ETAL_PAUSE);
          } else {
            Array.prototype.forEach.call(el.querySelectorAll('.m1-etal-objet'), function (o) { o.style.animation = 'none'; void o.offsetWidth; o.style.animation = ''; });
            etalSignal();
          }
        });
        etalEl = el;
      }
      const avant = etalEl.classList.contains('m1-etal-connu') ? 'connu' : (etalEl.classList.contains('m1-etal-nouveau') ? 'nouveau' : '');
      if (direct) { const el0 = etalEl; el0.classList.add('m1-etal-direct'); planifier(function () { el0.classList.remove('m1-etal-direct'); }, 120); }
      etalEl.classList.toggle('m1-etal-nouveau', mode === 'nouveau');
      etalEl.classList.toggle('m1-etal-connu', mode === 'connu');
      etalEl.querySelector('.m1-etal-pastille').textContent = ETAL_ART[objet][mode === 'connu' ? 1 : 0];
      if (avant && avant !== mode && !direct) etalSignal();        // le mot de la pastille change : elle pulse pour qu'on le remarque
      if (typeof etalEcoute === 'function') etalEcoute(objet, mode);
    }
    function etalSignal() {              // un article vient d'être posé dans la phrase : la pastille pulse
      if (!etalEl || reduit) return;
      etalEl.classList.remove('m1-etal-pulse'); void etalEl.offsetWidth; etalEl.classList.add('m1-etal-pulse');
    }

    // ---------- 🆕 Fragment 2 : un/une, le/la ----------
    function pairesArticles(liste) {     // un sandwich → le sandwich : l'article est surligné
      const d = document.createElement('div');
      d.className = 'm1-paire m1-paire-art';
      liste.forEach(function (p) {
        const sp = document.createElement('span');
        sp.className = 'm1-radical';
        sp.innerHTML = '<b>' + echapper(p[0]) + '</b> ' + echapper(p[1]) + ' &rarr; <i>' + echapper(p[2]) + '</i> ' + echapper(p[1]);
        sp.setAttribute('data-objet', p[1]);
        d.appendChild(sp);
      });
      // 🆕 la carte suit l'étal (sauf mouvement réduit : tout reste net, rien ne s'estompe)
      if (!reduit) {
        etalEcoute = function (objet, mode) {
          if (!d.isConnected) { etalEcoute = null; return; }
          d.classList.toggle('m1-paire-suivi', !!objet);
          Array.prototype.forEach.call(d.querySelectorAll('.m1-radical'), function (r) {
            const actif = !!objet && r.getAttribute('data-objet') === objet;
            r.classList.toggle('m1-radical-actif', actif);
            if (actif) r.setAttribute('data-mode', mode); else r.removeAttribute('data-mode');
          });
        };
        if (etalEl) etalEcoute(etalEl.getAttribute('data-objet'), etalEl.classList.contains('m1-etal-connu') ? 'connu' : 'nouveau');
      }
      return d;
    }
    async function etapeArticles() {
      etape(0); montrer('bek-mange-sandwich');
      await rappel('sandwich', 'bek-mange-sandwich', BANQUE_2);      // 🆕 v36 : rappel du fragment 1, avant « le sandwich »
      etal('sandwich', 'connu');
      consigne(T('c_lire'));
      planifier(function () { lecteurIndice(T('quipLeSandwich'), 5500); }, 1500);
      await lecture(PHRASES.sandwichle, 'sandwichle');
      etalBoucle(['sandwich', 'poutine']);                           // la remarque : un parmi plusieurs… une vraie pause… celui-là… (sandwich, puis poutine : une ligne de la carte chacun) et on recommence
      await carte(T('noteL_titre'), T('noteL'), pairesArticles([['un', 'sandwich', 'le'], ['une', 'poutine', 'la']]));
    }
    async function etapePoutineLa() {
      etape(1); montrer('bek-mange-poutine');
      etal('poutine', 'connu');
      animerManger('poutine', 1);
      consigne(T('c_lire'));
      planifier(function () { lecteurIndice(T('quipLaPoutine'), 5500); }, 1500);
      await lecture(PHRASES.poutinela, 'poutinela');
      consigne(T('c_ordre'));
      await ordre(PHRASES.poutinela, 'poutinela', ['le', 'une']);
      consigne(T('c_ecrire_part'));
      await ecrire(PHRASES.poutinela, 'poutinela', [2]);          // on écrit l'article
    }
    async function etapePizza() {
      etape(2); montrer('bek-mange-pizza');
      etal('pizza', 'nouveau');
      consigne(T('c_lire'));
      planifier(function () { lecteurIndice(T('quipPizza'), 5500); }, 1500);
      await lecture(PHRASES.pizzaune, 'pizzaune');
      consigne(T('c_ordre'));
      await ordre(PHRASES.pizzaune, 'pizzaune', ['un']);
      etal('pizza', 'connu');                                        // même pizza, maintenant connue
      await ordre(PHRASES.pizzala, 'pizzala', ['le', 'une']);     // même pizza, maintenant connue
      consigne(T('c_ecrire'));
      await ecrire(PHRASES.pizzala, 'pizzala', null);
      etal(null);                                                    // la carte culture n'a pas besoin de l'étal
      await carte(T('cult_titre'), T('cult_pizza'));
    }
    // Une chose NOUVELLE (un/une), puis la MÊME chose, maintenant connue (le/la).
    async function etapeNouveauConnu(n, objet) {
      const nouveau = PHRASES[objet], connu = PHRASES[objet === 'sandwich' ? 'sandwichle' : 'poutinela'];
      etape(n); montrer(objet === 'sandwich' ? 'bek-mange-sandwich' : 'bek-mange-poutine');
      etal(objet, 'nouveau');
      consigne(T('c_nouveau'));
      planifier(function () { lecteurIndice(T('quipNouveau'), 5000); }, 800);
      await construire(nouveau, 'nouveau-' + objet, { banque: BANQUE_2 });
      etal(objet, 'connu');
      consigne(T('c_connu'));
      planifier(function () { lecteurIndice(T('quipConnu'), 5000); }, 800);
      const arreter = animerManger(objet);
      // 🆕 v35 : la poutine (2e objet) : la phrase « le / la » est ÉCRITE au clavier (bande de mots repliée) ; le sandwich reste en cases
      if (objet === 'poutine') { consigne(T('c_ecrire')); await ecrire(connu, 'connu-' + objet, null, true, { bande: true }); }
      else await construire(connu, 'connu-' + objet, { banque: BANQUE_2 });
      arreter();
      await bekDit(objet, 1500);
    }

    // ---------- 🆕 Fragment 3 (anciennement 2) : « regarder » ----------
    async function etapeRegarde() {
      etape(0); montrer('bek-observe');
      await rappel('pizzala', 'bek-mange-pizza', BANQUE_3);          // 🆕 v36 : rappel du fragment 2 (« Je mange la pizza. »), juste avant « Je regarde. »
      montrer('bek-observe');
      consigne(T('c_mange'));
      await lecture(PHRASES.regarde, 'regarde');
      await carte(T('noteR_titre'), T('noteR'), pairesE([['regard', 'e'], ['mang', 'e']]));
    }
    async function etapeRegardePhrase(cle, n) {
      etape(n);
      const ph = PHRASES[cle];
      montrer(cle === 'film' ? 'bek-regarde-film' : 'bek-regarde-poutine');
      etal(cle === 'film' ? 'film' : 'poutine', 'nouveau');            // 🆕 un film / une poutine : une chose nouvelle, parmi d'autres
      consigne(T('c_lire'));
      planifier(function () { lecteurIndice(cle === 'film' ? T('quipFilm') : T('quipRegPoutine'), 6000); }, 1500);
      await lecture(ph, cle);
      consigne(T('c_ordre'));
      await ordre(ph, cle, cle === 'film' ? ['une', 'mange'] : ['un']);
      consigne(cle === 'film' ? T('c_ecrire_part') : T('c_ecrire'));
      await ecrire(ph, cle, cle === 'film' ? [1, 3] : null);
      if (cle === 'film') {             // 🆕 v36 : le même film, maintenant connu : « le » (comme pour la poutine à l'étape suivante)
        etal('film', 'connu');
        planifier(function () { lecteurIndice(T('quipConnu'), 5000); }, 600);
        consigne(T('c_ordre'));
        await ordre(PHRASES.regfilmle, 'regfilmle', ['la', 'une']);
        consigne(T('c_ecrire_part'));
        await ecrire(PHRASES.regfilmle, 'regfilmle', [2]);            // on écrit l'article
        etal(null); await carte(T('cult_titre'), T('cult_film'));
      }
      if (cle === 'regpoutine') {       // 🆕 la même poutine, maintenant connue : « la »
        etal('poutine', 'connu');       // 🆕 l'étal : « une parmi plusieurs » → « celle-là »
        planifier(function () { lecteurIndice(T('quipRegPoutineLa'), 5500); }, 600);
        consigne(T('c_ordre'));
        await ordre(PHRASES.regpoutinela, 'regpoutinela', ['le', 'une']);
        consigne(T('c_ecrire_part'));
        await ecrire(PHRASES.regpoutinela, 'regpoutinela', [2]);       // on écrit l'article
      }
    }
    // Même objet, deux verbes : Bek REGARDE le sandwich, puis elle le MANGE. Le verbe change tout.
    async function etapeContraste3() {
      etape(3);
      // 🆕 v36 : la FIN DU VERBE (« Je regard_ un film. ») : un autre type d'exercice, avant le contraste regarder / manger
      montrer('bek-regarde-film'); etal('film', 'nouveau');
      consigne(T('c_finale'));
      await ecrireFin(PHRASES.film, 'fin-film', 'regarde');
      montrer('bek-regarde-sandwich');
      etal('sandwich', 'nouveau');                                      // 🆕 un sandwich : nouveau
      consigne(T('c_image'));
      planifier(function () { lecteurIndice(T('quipRegSandwich'), 5500); }, 1200);
      await construire(PHRASES.regsandwich, 'image-regsandwich', { banque: BANQUE_3 });
      // 🆕 le MÊME sandwich, maintenant connu : « le »
      etal('sandwich', 'connu');                                        // 🆕 « un parmi plusieurs » → « celui-là »
      consigne(T('c_connu'));
      planifier(function () { lecteurIndice(T('quipRegSandwichLe'), 5500); }, 800);
      await construire(PHRASES.regsandwichle, 'image-regsandwichle', { banque: BANQUE_3 });
    }
    async function etapeContraste4() {
      etape(4);
      montrer('bek-mange-sandwich');
      etal('sandwich', 'connu');                                        // 🆕 le sandwich qu'elle regardait : connu
      consigne(T('c_image'));
      const arreter = animerManger('sandwich');
      await ecrire(PHRASES.sandwichle, 'image-sandwich-2', null, true, { bande: true });   // 🆕 v35 : écrit au clavier (bande de mots repliée) ; le sandwich qu'elle regardait
      arreter();
      await bekDit('sandwich', 1500);
    }

    // ---------- 🆕 Fragment 4 : j'aime ----------
    function pairesElision() {          // je + aime → j'aime ; je mange ne change pas
      const d = document.createElement('div');
      d.className = 'm1-paire';
      [['je', 'aime', 'j’', 'aime'], ['je', 'mange', 'je', ' mange']].forEach(function (p) {
        const sp = document.createElement('span');
        sp.className = 'm1-radical';
        sp.innerHTML = '<b>' + echapper(p[0]) + '</b> ' + echapper(p[1]) + ' &rarr; <i>' + echapper(p[2]) + '</i>' + echapper(p[3]);
        d.appendChild(sp);
      });
      return d;
    }
    function pairesInfinitif() {        // je mange → manger : la forme de base
      const d = document.createElement('div');
      d.className = 'm1-paire';
      [['mang', 'e'], ['regard', 'e'], ['jou', 'e']].forEach(function (p) {
        const sp = document.createElement('span');
        sp.className = 'm1-radical';
        sp.innerHTML = '<b>je</b> ' + echapper(p[0]) + '<i>' + echapper(p[1]) + '</i> &rarr; ' + echapper(p[0]) + '<i>er</i>';
        d.appendChild(sp);
      });
      return d;
    }
    // un segment « lecture, (carte), ordre, écriture » ; pose = image de Bek ; piege = mots pièges de l'ordre
    async function segmentAime(n, cle, pose, piege, manquants, quip, carteApres) {
      const phrase = PHRASES[cle];
      etape(n); montrer(pose);
      consigne(T('c_lire'));
      if (quip) planifier(function () { lecteurIndice(T(quip), 5500); }, 1500);
      await lecture(phrase, cle);
      if (carteApres && carteApres.avant) await carte(T(carteApres.titre), T(carteApres.texte), carteApres.visuel());
      consigne(T('c_ordre'));
      await ordre(phrase, cle, piege);
      consigne(manquants ? T('c_ecrire_part') : T('c_ecrire'));
      await ecrire(phrase, cle, manquants);
      if (carteApres && !carteApres.avant) await carte(T(carteApres.titre), T(carteApres.texte));
    }

    // ---------- 🆕 Fragment 5 : LA RÉPARATION (le cadre) ----------
    function injecterStyle(id, css) {
      if (document.getElementById(id)) return;
      const st = document.createElement('style');
      st.id = id;
      st.textContent = css;
      document.head.appendChild(st);
    }
    function injecterStyleReparation() { injecterStyle('m1-reparation-style', REPARATION_CSS); }
    const cleSaisie = function (t) { return sansAccents(String(t).toLowerCase()).replace(/['’‘`´\s]/g, ''); };

    // ---------- 🆕 (08-11-2026) Saisie au clavier : « f » suffit pour « français » ----------
    // Reprise du mécanisme de sequence-memoire, pour « ordre » et « construire » (la réparation garde sa propre saisie).
    //   • une lettre tapée surligne le début des mots possibles et s'affiche dans la prochaine case ;
    //   • dès qu'UN SEUL mot du plateau commence par ces lettres, il se pose (comme un clic) ;
    //   • si deux mots restent possibles (un / une, mange / manger), on continue ; Entrée ou Espace pose le mot tapé en entier (« mange » → mange) ;
    //   • « ’ » pose « j’ » ; Retour arrière et Échap effacent les lettres ; accents et majuscules sont ignorés ;
    //   • un mot introuvable : les lettres rougissent et on repart de zéro, sans pénalité ; un mauvais mot posé = comme un clic.
    //   • construction : Entrée (rien de tapé) valide la phrase ; Retour arrière (rien de tapé) retire le dernier mot.
    let saisie = null;                 // exercice en cours : { tuiles(), cible(), actif(), cadre, entree(), retour() }
    let tampon = '', minuteurSaisie = null, saisieEcoute = false, saisieUtilisee = false, astuceSaisieVue = false;
    let suiteMot = '', suiteMotTemps = 0;      // la fin du mot qu'on vient de poser (« po » a posé « poutine » : « utine » est avalé)
    function idTuile(t) { return t.getAttribute('data-id'); }
    function saisieTuiles() { return saisie ? saisie.tuiles() : []; }
    function saisieCandidates() {
      return saisieTuiles().filter(function (t) { return cleSaisie(AFFICHE[idTuile(t)]).indexOf(tampon) === 0; });
    }
    function saisieRetirerFantomes() {
      Array.prototype.forEach.call(zone.querySelectorAll('.m1-frappe'), function (g) { if (g.parentNode) g.parentNode.removeChild(g); });
    }
    function saisieEffacer() {
      tampon = '';
      clearTimeout(minuteurSaisie);
      if (!saisie) return;
      saisieTuiles().forEach(function (t) {
        t.classList.remove('m1-tuile-attenuee', 'm1-tuile-prefixe');
        if (t.querySelector('.m1-tuile-frappe')) t.textContent = AFFICHE[idTuile(t)];
      });
      saisieRetirerFantomes();
      if (saisie.cadre) saisie.cadre.classList.remove('m1-saisie');
    }
    function saisieMaj() {
      const cand = saisieCandidates();
      saisieTuiles().forEach(function (t) {
        const ok = cand.indexOf(t) !== -1, mot = AFFICHE[idTuile(t)];
        t.classList.toggle('m1-tuile-attenuee', !ok);
        t.classList.toggle('m1-tuile-prefixe', ok);
        if (ok) t.innerHTML = '<span class="m1-tuile-frappe">' + echapper(mot.slice(0, tampon.length)) + '</span>' + echapper(mot.slice(tampon.length));
        else t.textContent = mot;
      });
      saisieRetirerFantomes();
      const c = saisie.cible();
      if (c && cand.length) {
        const g = document.createElement('span');
        g.className = 'm1-frappe';
        g.textContent = AFFICHE[idTuile(cand[0])].slice(0, tampon.length);
        c.appendChild(g);
        if (saisie.cadre) saisie.cadre.classList.add('m1-saisie');
      }
      clearTimeout(minuteurSaisie);
      minuteurSaisie = setTimeout(saisieEffacer, 3200);      // saisie abandonnée : on repart de zéro
    }
    function saisieNon() {
      const c = saisie && saisie.cible(), lettres = tampon;
      saisieEffacer();
      if (!c) return;
      const g = document.createElement('span');
      g.className = 'm1-frappe m1-frappe-non';
      g.textContent = lettres;
      c.appendChild(g);
      if (saisie.cadre) saisie.cadre.classList.add('m1-saisie');
      secouer(g);
      planifier(function () {
        if (g.parentNode) g.parentNode.removeChild(g);
        if (saisie && saisie.cadre && !tampon) saisie.cadre.classList.remove('m1-saisie');
      }, 520);
    }
    function saisiePoser(t) { saisieEffacer(); t.click(); }        // exactement comme un clic : bonne tuile, erreur, voix, indice…
    function surSaisie(e) {
      if (!saisie || arrete || e.defaultPrevented || !saisie.actif()) return;
      if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (scene.querySelector('.m1-quitter-voile')) return;
      const k = e.key;
      const actif = document.activeElement;
      const libre = !actif || actif === document.body || (actif.classList && actif.classList.contains('m1-tuile-partie'));
      if (k === 'Escape') { suiteMot = ''; if (tampon) { e.preventDefault(); saisieEffacer(); } return; }
      if (k === 'Backspace') {
        suiteMot = '';
        if (tampon) { e.preventDefault(); tampon = tampon.slice(0, -1); if (tampon) saisieMaj(); else saisieEffacer(); }
        else if (saisie.retour && libre) { e.preventDefault(); saisie.retour(); }
        return;
      }
      if (k === 'Enter' || k === ' ') {
        suiteMot = '';
        if (!tampon) { if (k === 'Enter' && saisie.entree && libre) { e.preventDefault(); saisie.entree(); } return; }
        e.preventDefault();
        const exact = saisieTuiles().filter(function (t) { return cleSaisie(AFFICHE[idTuile(t)]) === tampon; })[0];
        if (exact) saisiePoser(exact); else saisieNon();
        return;
      }
      if (k === '\'' || k === '’') {                            // l'apostrophe pose « j’ »
        if (!tampon) return;
        e.preventDefault();
        const ap = saisieTuiles().filter(function (t) { return cleSaisie(AFFICHE[idTuile(t)]) === tampon && /['’]/.test(AFFICHE[idTuile(t)]); })[0];
        if (ap) saisiePoser(ap);
        return;
      }
      if (!k || k.length !== 1 || !/\p{L}/u.test(k)) return;
      e.preventDefault();
      if (actif && actif !== document.body && actif.blur) actif.blur();      // pas de clic fantôme sur une tuile restée « active »
      saisieUtilisee = true;
      const lettre = cleSaisie(k);
      if (!tampon && suiteMot && Date.now() - suiteMotTemps < 2000 && suiteMot.charAt(0) === lettre) {   // on tape le mot en entier : la suite du mot posé est avalée
        suiteMot = suiteMot.slice(1); suiteMotTemps = Date.now(); return;
      }
      suiteMot = '';
      tampon += lettre;
      const cand = saisieCandidates();
      if (!cand.length) { saisieNon(); return; }
      if (cand.length === 1) {                                   // un seul mot possible : il se pose tout de suite
        const reste = cleSaisie(AFFICHE[idTuile(cand[0])]).slice(tampon.length);
        saisiePoser(cand[0]);
        suiteMot = reste; suiteMotTemps = Date.now();
        return;
      }
      saisieMaj();
    }
    function saisieAstuce() {            // une seule fois, seulement s'il y a un clavier (pas sur un téléphone)
      if (astuceSaisieVue) return;
      astuceSaisieVue = true;
      const tactile = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
      let dejaVue = false;
      try { dejaVue = localStorage.getItem('kebbek_astuce_clavier') === '1'; } catch (e) {}
      if (tactile || dejaVue) return;
      try { localStorage.setItem('kebbek_astuce_clavier', '1'); } catch (e) {}
      planifier(function () { if (saisie && !saisieUtilisee && saisie.actif()) lecteurIndice(T('astuceClavier'), 6500, false); }, 2400);
    }
    function saisieOuvrir(config) {
      injecterStyle('m1-saisie-style', SAISIE_CSS);
      saisie = config; tampon = '';
      if (!saisieEcoute) {
        saisieEcoute = true;
        document.addEventListener('keydown', surSaisie);
        nettoyages.push(function () { clearTimeout(minuteurSaisie); document.removeEventListener('keydown', surSaisie); });
      }
      saisieAstuce();
    }
    function saisieFermer() { saisieEffacer(); saisie = null; suiteMot = ''; }

    async function reparation(depart) {
      depart = depart || 0;
      injecterStyleReparation();
      scene.classList.add('m1-corrompu');
      scene.style.setProperty('--m1-abime', String(1 - depart / REPARATION.length));
      vider();
      zone.setAttribute('data-mode', 'reparation');
      consigne(T('c_rep'));
      const liste = document.createElement('div');
      liste.className = 'm1-rep';
      zone.appendChild(liste);
      const banque = document.createElement('div');
      banque.className = 'm1-plateau';
      zone.appendChild(banque);
      let lignePhrase = null;                           // phrase en cours (pour « Réécouter »)
      const bSon = document.createElement('button');
      bSon.type = 'button'; bSon.className = 'm1-haut-parleur'; bSon.setAttribute('aria-label', T('reecouter'));
      bSon.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4Z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg><span>' + echapper(T('reecouter')) + '</span>';
      bSon.addEventListener('click', function () { reactiverSon(); if (lignePhrase) direPhrase(lignePhrase, true); });
      actions.appendChild(bSon);

      // le souvenir : toutes les phrases, abîmées tant qu'elles ne sont pas réparées
      const lignes = REPARATION.map(function (r, idx) {
        const ph = PHRASES[r.cle];
        const el = document.createElement('div');
        el.className = 'm1-rep-ligne';
        el.setAttribute('data-cle', r.cle);
        if (idx < depart) {            // reprise : les phrases déjà réparées sont rétablies
          el.classList.add('m1-rep-faite');
          ph.mots.forEach(function (id) { el.appendChild(tuile(id, 'm1-tuile-posee')); });
          const pt = document.createElement('span'); pt.className = 'm1-point'; pt.textContent = '.'; el.appendChild(pt);
          liste.appendChild(el);
          return el;
        }
        ph.mots.forEach(function (id) {
          const b = document.createElement('span');
          b.className = 'm1-abime';
          b.style.width = 'calc(' + (AFFICHE[id].length + 1) + 'ch + .8rem)';
          el.appendChild(b);
        });
        liste.appendChild(el);
        return el;
      });

      function reparerLigne(i) {
        return new Promise(function (resolve) {
          const r = REPARATION[i], ph = PHRASES[r.cle], el = lignes[i];
          const rempli = ph.mots.map(function (id, k) { return r.fixes.indexOf(k) !== -1 ? id : null; });
          let erreursCase = 0, frappe = '', termine = false;
          lignePhrase = ph;
          lignes.forEach(function (l, j) { l.classList.toggle('m1-rep-active', j === i); });
          zone.setAttribute('data-phrase', r.cle);
          montrer(r.pose);
          banque.innerHTML = '';
          const tuiles = {};
          melanger(ph.mots.filter(function (id, k) { return rempli[k] === null; }).concat(r.pieges)).forEach(function (id) {
            const t = tuile(id);
            t.addEventListener('click', function () { essayer(id); });
            tuiles[id] = t;
            banque.appendChild(t);
          });
          function suivant() { return rempli.indexOf(null); }
          function dispo() { return Object.keys(tuiles).filter(function (id) { return !tuiles[id].classList.contains('m1-tuile-partie'); }); }
          function candidats() { return dispo().filter(function (id) { return cleSaisie(AFFICHE[id]).indexOf(frappe) === 0; }); }
          function dessiner() {
            const k0 = suivant();
            el.innerHTML = '';
            ph.mots.forEach(function (id, k) {
              if (rempli[k] !== null) {
                const t = tuile(rempli[k], r.fixes.indexOf(k) !== -1 ? 'm1-tuile-fixe' : 'm1-tuile-posee');
                t.tabIndex = -1; t.style.pointerEvents = 'none';
                el.appendChild(t);
              } else {
                const c = document.createElement('span');
                c.className = 'm1-slot' + (k === k0 ? ' m1-slot-courant' : '');
                if (k === k0 && frappe) { c.classList.add('m1-slot-frappe'); c.textContent = frappe; } else c.innerHTML = '&nbsp;';
                el.appendChild(c);
              }
            });
            const point = document.createElement('span');
            point.className = 'm1-point'; point.textContent = '.';
            el.appendChild(point);
          }
          function ligneFinie() {
            termine = true;
            document.removeEventListener('keydown', surFrappe);
            el.classList.remove('m1-rep-active'); el.classList.add('m1-rep-faite');
            direPhrase(ph);
            planifier(resolve, 1500);
          }
          function essayer(id) {
            if (termine) return;
            const k = suivant();
            const t = tuiles[id];
            if (k === -1 || !t || t.classList.contains('m1-tuile-partie')) return;
            if (id === ph.mots[k]) {
              rempli[k] = id; erreursCase = 0; frappe = '';
              t.classList.add('m1-tuile-partie'); t.classList.remove('m1-indice');
              direMot(id);
              dessiner();
              if (suivant() === -1) ligneFinie();
            } else {
              erreursCase++; frappe = '';
              secouer(t); dessiner();
              lecteurIndice(quipChoix(id, ph.mots[k]) || auHasard(T('quipErreur')), 4200);
              if (erreursCase === 2 && tuiles[ph.mots[k]]) tuiles[ph.mots[k]].classList.add('m1-indice');
              else if (erreursCase >= 3) essayer(ph.mots[k]);      // jamais bloquant : on place le bon mot
            }
          }
          function surFrappe(e) {
            if (termine || e.ctrlKey || e.metaKey || e.altKey || scene.querySelector('.m1-quitter-voile')) return;
            if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
            const touche = e.key;
            if (touche === 'Escape' || touche === 'Backspace') {
              if (frappe) { e.preventDefault(); frappe = touche === 'Escape' ? '' : frappe.slice(0, -1); dessiner(); }
              return;
            }
            if (touche === 'Enter' || touche === ' ') {            // valide le mot tapé en entier
              if (!frappe) return;
              e.preventDefault();
              const exact = dispo().filter(function (id) { return cleSaisie(AFFICHE[id]) === frappe; })[0];
              const cand = candidats();
              const choix = exact || (cand.length === 1 ? cand[0] : null);
              frappe = '';
              if (choix) essayer(choix); else dessiner();
              return;
            }
            if (touche === '\'' || touche === '’') {               // l'apostrophe valide « j’ »
              if (!frappe) return;
              e.preventDefault();
              const ap = dispo().filter(function (id) { return cleSaisie(AFFICHE[id]) === frappe && /['’]/.test(AFFICHE[id]); })[0];
              if (ap) { frappe = ''; essayer(ap); }
              return;
            }
            if (touche.length !== 1 || !/[A-Za-zÀ-ÿ]/.test(touche)) return;
            e.preventDefault();
            frappe += cleSaisie(touche);
            const cand = candidats();
            if (!cand.length) { frappe = ''; dessiner(); }
            else if (cand.length === 1) { const id = cand[0]; frappe = ''; essayer(id); }
            else dessiner();
          }
          document.addEventListener('keydown', surFrappe);
          nettoyages.push(function () { document.removeEventListener('keydown', surFrappe); });
          dessiner();
          direAuDebut(ph, 500);
        });
      }

      for (let i = depart; i < REPARATION.length; i++) {
        await reparerLigne(i);
        etape(i + 1);
        scene.style.setProperty('--m1-abime', String(1 - (i + 1) / REPARATION.length));
        if (REPARATION[i].apres) lecteurIndice(T(REPARATION[i].apres), 4200);
      }
      scene.classList.remove('m1-corrompu');
      await fin();
    }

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
    async function fin() {
      if (arrete) return;
      finie = true; majRetour(); etal(null);
      etape(nbEtapes);
      montrer('bek-heureuse-ferme');
      try {
        const banque = window.KebBekMots;
        if (!banque || typeof banque.ajouter !== 'function') {
          if (MOTS_DU_FRAGMENT.length) {
            console.warn('sequence-m1 : mots.js n\'est pas chargé sur cette page — mots gardés dans la copie locale seulement (pas dans le compte).');
            enregistrerMotsSecours(MOTS_DU_FRAGMENT);
          }
        } else if (MOTS_DU_FRAGMENT.length) {
          const p = banque.ajouter(MOTS_DU_FRAGMENT);       // pas de await : la sortie ne dépend pas du réseau
          if (p && typeof p.catch === 'function') p.catch(function (e) { console.warn('sequence-m1 : mots non enregistrés.', e); });
        }
      } catch (e) { console.warn('sequence-m1 : mots non enregistrés.', e); }
      vider();
      consigne('');
      let evaluation = null;
      if (fragment === 6) {
        recapEpreuve();       // 🆕 les réponses écrites, avec « Tout copier »
        // 🆕 v43 : le Lecteur évalue (voir evaluerEpreuve). Seulement pour l'épreuve « pour de vrai » ; la répétition ?seul=1 ne juge personne.
        if (epreuveNotee) {
          evaluation = evaluerEpreuve(resultats);
          if (evaluation) {
            if (poses[evaluation.pose]) { try { montrer(evaluation.pose); } catch (e) {} }
            await lecteurDit(T(evaluation.cle).replace('{x}', evaluation.x));
          }
        }
      }
      await lecteurDit(T(fragment === 1 ? (options.suite ? 'finSuite' : 'fin') : 'fin' + fragment));
      await attendre(300);
      if (typeof callbacks.onTermine === 'function') {
        const info = { mots: MOTS_DU_FRAGMENT.slice(), fragments: fragment };
        if (fragment === 6) { info.resultats = JSON.parse(JSON.stringify(resultats)); info.bilan = bilan(); info.versionContenu = VERSION_CONTENU_EPREUVE; if (evaluation) info.evaluation = { taux: evaluation.taux, niveau: evaluation.cle, sections: evaluation.sections }; }     // 🆕
        try { callbacks.onTermine(info); } catch (e) { console.warn('onTermine a échoué.', e); }
      }
    }

    // ---------- 🆕 (08-11-2026) FRAGMENT 6 : L'ÉPREUVE (dictée, images, compréhension, question libre, défi) ----------
    // Tout s'écrit à la main : pas de tuile, pas de case préremplie, pas d'indice. Chaque réponse notée passe par noter() ;
    // le module ne stocke rien : la page hôte reçoit callbacks.onResultat(r) à chaque réponse, puis onTermine({ …, resultats, bilan }).
    // statut : 'ok' | 'presque' (accent ou apostrophe seuls) | 'partiel' | 'non' | 'libre' (jamais notée) | 'passe'.
    const resultats = options._partage || {};      // partagé avec la scène reconstruite après un retour en arrière
    function noter(cle, type, question, reponse, statut, extra) {
      const r = Object.assign({ cle: cle, type: type, question: String(question == null ? '' : question).replace(/\*/g, ''), reponse: reponse, statut: statut, audio: null }, extra || {});   // 🆕 v44 : « audio » est réservé pour l'oral (réponse enregistrée) : toujours null pour l'instant (il part avec les résultats, quelques octets par question)   // * = mot clé de la consigne : pas dans les résultats
      resultats[cle] = r;
      if (typeof callbacks.onResultat === 'function') {
        try { callbacks.onResultat(JSON.parse(JSON.stringify(r))); } catch (e) { console.warn('onResultat a échoué.', e); }
      }
    }
    function bilan() {
      const b = { ok: 0, presque: 0, partiel: 0, non: 0, libre: 0, passe: 0 };
      Object.keys(resultats).forEach(function (k) { const st = resultats[k].statut; if (b[st] !== undefined) b[st]++; });
      return b;
    }
    // compare une réponse à une liste de formes acceptées
    function jugerReponse(donne, attendus) {
      const d = normaliser(donne);
      let nature = null;
      for (let i = 0; i < attendus.length; i++) {
        const a = normaliser(attendus[i]);
        if (d === a) return { statut: 'ok', nature: null };
        const pr = proche(d, a);
        if (pr && (nature === null || pr === 'accent')) nature = pr;
      }
      if (nature && ACCENTS_TOLERES) return { statut: 'presque', nature: nature };
      return { statut: 'non', nature: null };
    }
    function nouveauChamp() {
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.className = 'm1-champ m1-champ-phrase';
      inp.setAttribute('autocomplete', 'off'); inp.setAttribute('autocapitalize', 'none'); inp.setAttribute('autocorrect', 'off'); inp.spellcheck = false;
      return inp;
    }
    function listeMots(ids) {          // aide visuelle : on ne peut PAS toucher ces mots (pas des boutons)
      const d = document.createElement('div');
      d.className = 'm1-liste-mots';
      const t = document.createElement('p'); t.className = 'm1-liste-titre'; t.textContent = T('liste_mots');
      const r = document.createElement('div'); r.className = 'm1-liste-rang';
      ids.forEach(function (id) { const m = document.createElement('span'); m.className = 'm1-mot-liste'; m.textContent = AFFICHE[id]; r.appendChild(m); });
      d.appendChild(t); d.appendChild(r);
      return d;
    }
    function glossaire() {            // 🆕 aide NON touchable : verbes courants + rappel d'utiliser son propre dictionnaire
      const d = document.createElement('div');
      d.className = 'm1-liste-mots';
      const t = document.createElement('p'); t.className = 'm1-liste-titre'; t.textContent = T('gloss_titre');
      const r = document.createElement('div'); r.className = 'm1-liste-rang';
      (T('gloss_liste') || []).forEach(function (v) { const m = document.createElement('span'); m.className = 'm1-mot-liste'; m.textContent = v; r.appendChild(m); });
      const p = document.createElement('p'); p.className = 'm1-sens'; p.style.marginTop = '.5rem'; p.textContent = T('gloss_dico');
      d.appendChild(t); d.appendChild(r); d.appendChild(p);
      return d;
    }
    function copierTexte(texte) {
      return new Promise(function (resolve) {
        function repli() {
          try {
            const ta = document.createElement('textarea');
            ta.value = texte; ta.style.cssText = 'position:fixed;opacity:0;left:-9999px';
            document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
            resolve(true);
          } catch (e) { resolve(false); }
        }
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texte).then(function () { resolve(true); }, repli);
          else repli();
        } catch (e) { repli(); }
      });
    }
    function boutonCopier(label, getTexte) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'lect-btn lect-btn-clair m1-btn'; b.textContent = label;
      b.addEventListener('click', function () {
        copierTexte(getTexte()).then(function (ok) {
          b.textContent = ok ? T('copie') : label;
          planifier(function () { b.textContent = label; }, 1800);
        });
      });
      return b;
    }
    // Le Lecteur parle d'abord, avec « Suite » : l'écran est vidé pour qu'aucun exercice fini ne reste affiché pendant ce temps
    async function lecteurAvant(texte) { vider(); consigne(''); await lecteurDit(texte); }

    // Question à réponse écrite (dictée, image, défi). cfg : cle, type, question, attendus[], essais (2), phrase (dite si réussi),
    // avant(zone) / apres(zone) : contenu avant / après le champ, coeur (cœur répété pendant la question), coeurFin (cœur à la réussite).
    // Sans indice : après le dernier essai raté, la bonne réponse n'est PAS montrée ; la réponse est notée et on continue.
    // 🆕 v43 : « Signaler un problème » (réponse qui devrait être acceptée, enregistrement qui ne correspond pas). Seulement si la page hôte fournit callbacks.onSignalement(info) → Promise
    // { ok: true } ou { ok: false, raison: 'invite' | 'pas_abonne' | 'expire' | 'limite' | 'erreur' } (voir progression.envoyerSignalement : réservé aux élèves avec une assistance en ligne active).
    function lienSignalement(ctx) {
      if (typeof callbacks.onSignalement !== 'function') return null;
      injecterStyle('m1-signal-style', SIGNAL_CSS);
      const bloc = document.createElement('div'); bloc.className = 'm1-sig';
      const lien = document.createElement('button'); lien.type = 'button'; lien.className = 'm1-lien m1-sig-lien'; lien.textContent = '\u2691 ' + T('sig_lien');
      const panneau = document.createElement('div'); panneau.className = 'm1-sig-panneau'; panneau.style.display = 'none';
      const nom = 'm1sig-' + ctx.cle;
      function radio(valeur, cle, coche) {
        const l = document.createElement('label');
        const r = document.createElement('input'); r.type = 'radio'; r.name = nom; r.value = valeur; r.checked = !!coche;
        const t = document.createElement('span'); t.textContent = T(cle);
        l.appendChild(r); l.appendChild(t); panneau.appendChild(l);
      }
      radio('reponse', 'sig_type1', true); radio('enregistrement', 'sig_type2', false);
      const texte = document.createElement('input'); texte.type = 'text'; texte.className = 'm1-sig-texte'; texte.maxLength = 300; texte.placeholder = T('sig_message_ph');
      texte.setAttribute('autocomplete', 'off'); panneau.appendChild(texte);
      const boutons = document.createElement('div'); boutons.className = 'm1-sig-boutons';
      const bEnv = document.createElement('button'); bEnv.type = 'button'; bEnv.className = 'lect-btn m1-btn'; bEnv.textContent = T('sig_envoyer');
      const bAnn = document.createElement('button'); bAnn.type = 'button'; bAnn.className = 'm1-lien'; bAnn.textContent = T('sig_annuler');
      boutons.appendChild(bEnv); boutons.appendChild(bAnn); panneau.appendChild(boutons);
      const msg = document.createElement('p'); msg.className = 'm1-sig-msg'; msg.setAttribute('role', 'status');
      lien.addEventListener('click', function () { panneau.style.display = panneau.style.display === 'none' ? 'flex' : 'none'; msg.textContent = ''; });
      bAnn.addEventListener('click', function () { panneau.style.display = 'none'; });
      let envoye = false;
      bEnv.addEventListener('click', async function () {
        if (envoye) return;
        bEnv.disabled = true; msg.textContent = '';
        const choisi = panneau.querySelector('input[type=radio]:checked');
        let rep;
        try {
          rep = await callbacks.onSignalement({ epreuve: fragment === 6 ? 'm1_epreuve' : 'm1_f' + fragment, cle: ctx.cle, type: choisi ? choisi.value : 'autre',
            question: String(ctx.question == null ? '' : ctx.question).replace(/\*/g, ''), reponse: ctx.reponse ? ctx.reponse() : '', attendu: ctx.attendu || '',
            message: texte.value.trim(), langue: langue });
        } catch (e) { rep = { ok: false, raison: 'erreur' }; }
        if (rep && rep.ok) { envoye = true; panneau.style.display = 'none'; lien.disabled = true; msg.textContent = T('sig_merci'); return; }
        const cle = { invite: 'val_invite', pas_abonne: 'sig_reserve', expire: 'sig_reserve', limite: 'sig_limite' }[rep && rep.raison] || 'sig_erreur';
        msg.textContent = T(cle); bEnv.disabled = false;
      });
      bloc.appendChild(lien); bloc.appendChild(panneau); bloc.appendChild(msg);
      return bloc;
    }
    async function questionEcrite(cfg) {
      vider();
      zone.setAttribute('data-mode', 'epreuve'); zone.setAttribute('data-phrase', cfg.cle);
      injecterStyle('m1-epreuve-style', EPREUVE_CSS);
      if (cfg.avant) cfg.avant(zone);
      const champ = nouveauChamp();
      zone.appendChild(champ);
      if (cfg.apres) cfg.apres(zone);
      const essaisMax = cfg.essais || 2;
      const reagir = function (nom) { if (cfg.reactions && poses[nom]) { try { montrer(nom); } catch (e) {} } };   // 🆕 v43 : Bek réagit (juste : contente ; erreur : perplexe ; dernier essai raté : déçue)
      let essais = 0, termine = false, fini;
      const promesse = new Promise(function (resolve) { fini = resolve; });
      const bV = document.createElement('button');
      bV.type = 'button'; bV.className = 'lect-btn m1-btn'; bV.textContent = T('valider');
      actions.appendChild(bV);
      const sig = lienSignalement({ cle: cfg.cle, question: cfg.question, attendu: cfg.attendus[0], reponse: function () { return champ.value; } });
      if (sig) zone.appendChild(sig);
      if (cfg.coeur) {
        (function tic() { if (termine || arrete) return; coeur(); planifier(tic, 4500); })();
      }
      function clore(statut, donne) {
        termine = true; bV.disabled = true; champ.readOnly = true;
        if (typeof cfg.surClore === 'function') { try { cfg.surClore(); } catch (e) {} }
        noter(cfg.cle, cfg.type, cfg.question, donne, statut, { attendu: cfg.attendus[0], essais: essais });
      }
      function verifier() {
        if (termine) return;
        const donne = champ.value.trim();
        if (!normaliser(donne)) { secouer(champ); return; }      // champ vide : ne compte pas comme un essai
        essais++;
        const j = jugerReponse(donne, cfg.attendus);
        if (j.statut !== 'non') {
          clore(j.statut, donne);
          champ.classList.remove('m1-ko'); champ.classList.add('m1-ok');
          reagir('bek-heureuse-ferme');
          coupeManger();
          if (cfg.phrase) direPhrase(cfg.phrase);
          if (cfg.coeurFin) coeur();
          const presque = j.statut === 'presque';
          lecteurIndice(presque ? T(j.nature === 'accent' ? 'presqueAccent' : 'presqueApostrophe') : auHasard(T('quipOk')), presque ? 3600 : 2200);
          finApresVoix(fini, presque ? 4200 : 2200);
          return;
        }
        champ.classList.add('m1-ko');
        if (essais >= essaisMax) {
          reagir('bek-decue');
          clore('non', donne);
          lecteurIndice(T('quipEchec'), 4500);
          boutonAction(T('continuer')).then(fini);
          return;
        }
        secouer(champ); reagir('bek-perplexe');
        lecteurIndice(auHasard(T('quipErreur')), 3800);
        try { champ.focus(); champ.select(); } catch (e) {}
      }
      bV.addEventListener('click', verifier);
      champ.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); verifier(); } });
      champ.addEventListener('input', function () { champ.classList.remove('m1-ko'); });
      planifier(function () { try { champ.focus(); } catch (e) {} }, 250);
      await promesse;
    }

    // Compréhension : trois champs, vérifiable (un sandwich, une poutine, une pizza, dans n'importe quel ordre).
    // 🆕 (08-11-2026) Corrigée comme les autres : les champs justes passent au vert et se verrouillent, les autres au rouge ; 2 essais ;
    //   après le dernier raté, la bonne réponse est affichée (c'est un rappel de la leçon, pas une dictée). Le résultat est noté.
    async function questionNourriture() {
      vider();
      zone.setAttribute('data-mode', 'epreuve'); zone.setAttribute('data-phrase', 'comp-nourriture');
      injecterStyle('m1-epreuve-style', EPREUVE_CSS);
      const rang = document.createElement('div');
      rang.className = 'm1-triple';
      const champs = [nouveauChamp(), nouveauChamp(), nouveauChamp()];
      champs.forEach(function (c) { rang.appendChild(c); });
      zone.appendChild(rang);
      const attendus = ['un sandwich', 'une poutine', 'une pizza'].map(normaliser);
      const pris = [false, false, false], etatChamp = [null, null, null];   // 'ok' | 'presque' une fois validé
      let termine = false, essais = 0, fini;
      const promesse = new Promise(function (resolve) { fini = resolve; });
      const bV = document.createElement('button');
      bV.type = 'button'; bV.className = 'lect-btn m1-btn'; bV.textContent = T('valider');
      actions.appendChild(bV);
      function clore() {
        termine = true; bV.disabled = true;
        champs.forEach(function (c) { c.readOnly = true; });
        const bons = etatChamp.filter(function (e) { return e; }).length;
        const presques = etatChamp.filter(function (e) { return e === 'presque'; }).length;
        const statut = bons === 3 ? (presques ? 'presque' : 'ok') : (bons > 0 ? 'partiel' : 'non');
        const donnes = champs.map(function (c) { return c.value.trim(); }).filter(function (v) { return normaliser(v); });
        noter('comp-nourriture', 'comprehension', T('c_certif1'), donnes.join(' / '), statut, { attendu: 'un sandwich / une poutine / une pizza', bons: bons, total: 3, essais: essais });
        if (bons < 3) {
          const p = document.createElement('p');
          p.className = 'm1-sens'; p.textContent = T('comp_reponse');
          zone.appendChild(p);
        }
        lecteurIndice(T(bons === 3 ? 'quipCompOk' : 'quipCompFin'), 4500);
        boutonAction(T('continuer')).then(fini);
      }
      function verifier() {
        if (termine) return;
        const libres = champs.filter(function (c, i) { return !etatChamp[i] && normaliser(c.value.trim()); });
        if (!libres.length) { secouer(rang); return; }          // rien de nouveau à vérifier : ne compte pas comme un essai
        essais++;
        champs.forEach(function (c, i) {                        // passe 1 : réponses exactes
          const d = c.value.trim();
          if (etatChamp[i] || !normaliser(d)) return;
          const k = attendus.findIndex(function (a, j) { return !pris[j] && a === normaliser(d); });
          if (k !== -1) { pris[k] = true; etatChamp[i] = 'ok'; }
        });
        if (ACCENTS_TOLERES) champs.forEach(function (c, i) {   // passe 2 : accents ou apostrophes seuls
          const d = c.value.trim();
          if (etatChamp[i] || !normaliser(d)) return;
          const k = attendus.findIndex(function (a, j) { return !pris[j] && proche(normaliser(d), a); });
          if (k !== -1) { pris[k] = true; etatChamp[i] = 'presque'; }
        });
        champs.forEach(function (c, i) {
          c.classList.remove('m1-ok', 'm1-ko');
          if (etatChamp[i]) { c.classList.add('m1-ok'); c.readOnly = true; }
          else c.classList.add('m1-ko');
        });
        const bons = etatChamp.filter(function (e) { return e; }).length;
        if (bons === 3 || essais >= 2) { clore(); return; }
        const faux = champs.filter(function (c, i) { return !etatChamp[i]; });
        secouer(rang);
        lecteurIndice(T('quipCompEssai'), 4500);
        faux.forEach(function (c) { c.classList.remove('m1-ko'); c.classList.add('m1-ko'); });
        try { faux[0].focus(); faux[0].select(); } catch (e) {}
      }
      bV.addEventListener('click', verifier);
      champs.forEach(function (c, i) {
        c.addEventListener('input', function () { c.classList.remove('m1-ko'); });
        c.addEventListener('keydown', function (e) {
          if (e.key !== 'Enter') return;
          e.preventDefault();
          const suivant = champs.slice(i + 1).find(function (x, j) { return !etatChamp[i + 1 + j]; });
          if (suivant) suivant.focus(); else verifier();
        });
      });
      planifier(function () { try { champs[0].focus(); } catch (e) {} }, 250);
      await promesse;
    }

    // Question personnelle : jamais notée automatiquement (un professeur peut la lire) ; bouton « Copier » (question + réponse).
    async function questionLibre(cle, question) {
      vider();
      zone.setAttribute('data-mode', 'epreuve'); zone.setAttribute('data-phrase', cle);
      injecterStyle('m1-epreuve-style', EPREUVE_CSS);
      const ta = nouveauChamp();            // une seule phrase, courte : un champ d'une ligne
      zone.appendChild(ta);
      zone.appendChild(glossaire());
      let termine = false, fini, prevenu = false;
      const promesse = new Promise(function (resolve) { fini = resolve; });
      const bV = document.createElement('button');
      bV.type = 'button'; bV.className = 'lect-btn m1-btn'; bV.textContent = T('valider');
      const bPasser = document.createElement('button');
      bPasser.type = 'button'; bPasser.className = 'm1-lien'; bPasser.textContent = T('passer');
      actions.appendChild(bV); actions.appendChild(bPasser);
      function clore(passe) {
        if (termine) return;
        termine = true; ta.readOnly = true;
        const rep = passe ? '' : ta.value.trim();
        noter(cle, 'libre', question, rep, passe ? 'passe' : 'libre');
        actions.innerHTML = '';
        if (!passe) { lecteurIndice(T('quipLibre'), 3500); actions.appendChild(boutonCopier(T('copier'), function () { return question + '\n' + rep; })); }
        boutonAction(T('continuer')).then(fini);
      }
      function valider() {
        const v = ta.value.trim();
        if (!v) { secouer(ta); return; }
        const nb = v.replace(/[.!?…]+$/, '').split(/[\s'’]+/).filter(Boolean).length;   // « j'aime lire » = j' + aime + lire = 3
        if (nb !== 3 && !prevenu) { prevenu = true; secouer(ta); lecteurIndice(T('libre_trois'), 5000); return; }   // un rappel, une seule fois : jamais bloquant, jamais noté
        clore(false);
      }
      bV.addEventListener('click', valider);
      ta.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); valider(); } });
      bPasser.addEventListener('click', function () { clore(true); });
      planifier(function () { try { ta.focus(); } catch (e) {} }, 250);
      await promesse;
    }

    // Récapitulatif final : les réponses écrites à la main (sans les notes), avec « Tout copier » pour un professeur.
    function recapEpreuve() {
      if (poses['bek-emue']) { try { montrer('bek-emue'); } catch (e) {} }          // 🆕 v43
      injecterStyle('m1-epreuve-style', EPREUVE_CSS);
      zone.setAttribute('data-mode', 'epreuve');
      const lignes = Object.keys(resultats).map(function (k) { return resultats[k]; })
        .filter(function (r) { return r.type !== 'dictee' && r.type !== 'image' && r.reponse; });
      if (!lignes.length) return;
      const titre = document.createElement('p'); titre.className = 'm1-note-titre'; titre.textContent = T('recap_titre');
      const liste = document.createElement('div'); liste.className = 'm1-recap';
      lignes.forEach(function (r) {
        const q = document.createElement('p'); q.className = 'm1-recap-q'; q.textContent = r.question;
        const a = document.createElement('p'); a.className = 'm1-recap-r'; a.textContent = r.reponse;
        liste.appendChild(q); liste.appendChild(a);
      });
      zone.appendChild(titre); zone.appendChild(liste);
      actions.appendChild(boutonCopier(T('toutCopier'), function () {
        return lignes.map(function (r) { return r.question + '\n' + r.reponse; }).join('\n\n');
      }));
      // 🆕 (07-12-2026) v42 : « Demander la validation par un professeur ». La page hôte fournit callbacks.onDemandeValidation({ epreuve, resultats, bilan }) → Promise
      // { ok: true } ou { ok: false, raison: 'invite' | 'pas_abonne' | 'expire' | 'erreur' } (voir progression.demanderValidationEpreuve). Sans ce callback, le bouton n'existe pas.
      if (typeof callbacks.onDemandeValidation === 'function') {
        const msg = document.createElement('p'); msg.className = 'm1-sens'; msg.setAttribute('role', 'status'); zone.appendChild(msg);
        const bVal = document.createElement('button');
        bVal.type = 'button'; bVal.className = 'lect-btn lect-btn-clair m1-btn'; bVal.textContent = T('val_bouton');
        let envoye = false;
        bVal.addEventListener('click', async function () {
          if (envoye) return;
          bVal.disabled = true; msg.textContent = '';
          let rep;
          try { rep = await callbacks.onDemandeValidation({ epreuve: 'm1_epreuve', resultats: JSON.parse(JSON.stringify(resultats)), bilan: bilan() }); }
          catch (e) { rep = { ok: false, raison: 'erreur' }; }
          if (rep && rep.ok) { envoye = true; msg.textContent = T('val_envoyee'); bVal.textContent = '\u2713 ' + T('val_bouton'); return; }
          const cle = { invite: 'val_invite', pas_abonne: 'val_pas_abonne', expire: 'val_expire' }[rep && rep.raison] || 'val_erreur';
          msg.textContent = T(cle); bVal.disabled = false;
        });
        actions.appendChild(bVal);
      }
    }

    // ---------- 🆕 (07-12-2026) v42 : RÉVISION proposée avant l'épreuve ----------
    // Le Lecteur propose un « document » préparé : les phrases à retenir (touchables : on les entend), les règles déjà vues (les textes des cartes « Remarque », donc déjà traduits),
    // et, pour ce qu'il faut OBSERVER (ce que Bek mange…), seulement un rappel : « As-tu bien vu ce qu'elle mange ? ». Refuser est toujours possible et ne coûte rien.
    const REV_PHRASES = ['mange', 'sandwich', 'poutine', 'sandwichle', 'poutinela', 'pizzala', 'film', 'regfilmle', 'aimemanger', 'aimetele', 'aimejouer'];
    const REV_REGLES = ['noteE', 'noteJ', 'noteG', 'noteL', 'noteR', 'noteI'];
    // 🆕 v43 : thèmes de la révision (mode « par thème », plusieurs à la fois). Les libellés sont les formes françaises elles-mêmes : rien à traduire.
    const REV_THEMES = [
      { id: 'conj',  label: 'Je + -er',  phrases: ['mange', 'sandwich', 'poutine', 'film', 'regfilmle'], regles: ['noteE', 'noteR'] },
      { id: 'unune', label: 'un / une',  phrases: ['sandwich', 'poutine', 'film'],                         regles: ['noteG'] },
      { id: 'lela',  label: 'le / la',   phrases: ['sandwichle', 'poutinela', 'pizzala', 'regfilmle'],     regles: ['noteL'] },
      { id: 'aime',  label: 'J’aime…',   phrases: ['aimemanger', 'aimetele', 'aimejouer'],                 regles: ['noteJ', 'noteI'] }
    ];
    async function offreRevision() {
      vider(); etal(null); montrer('bek-comprehensive');
      injecterStyle('m1-revision-style', REVISION_CSS);
      zone.setAttribute('data-mode', 'revision');
      consigne(T('rev_offre'));
      const veut = await new Promise(function (resolve) {
        const bOui = document.createElement('button'); bOui.type = 'button'; bOui.className = 'lect-btn m1-btn'; bOui.textContent = T('rev_oui');
        const bNon = document.createElement('button'); bNon.type = 'button'; bNon.className = 'm1-lien'; bNon.textContent = T('rev_non');
        bOui.addEventListener('click', function () { resolve(true); });
        bNon.addEventListener('click', function () { resolve(false); });
        actions.appendChild(bOui); actions.appendChild(bNon);
      });
      actions.innerHTML = '';
      if (!veut) return;
      vider(); consigne(T('rev_titre'));
      zone.setAttribute('data-mode', 'revision');
      const doc = document.createElement('div'); doc.className = 'm1-rev';
      // 🆕 v43 : l'écoute est annoncée (jusqu'ici, rien ne disait qu'on pouvait toucher une phrase), et deux modes : la LISTE complète, ou PAR THÈME (un ou plusieurs thèmes cochés).
      const aide = document.createElement('p'); aide.className = 'm1-rev-aide'; aide.textContent = '\uD83D\uDD0A ' + T('rev_ecoute'); doc.appendChild(aide);
      const modes = document.createElement('div'); modes.className = 'm1-rev-modes'; modes.setAttribute('role', 'group');
      const bListe = document.createElement('button'); bListe.type = 'button'; bListe.className = 'm1-rev-mode'; bListe.textContent = T('rev_mode_liste');
      const bThemes = document.createElement('button'); bThemes.type = 'button'; bThemes.className = 'm1-rev-mode'; bThemes.textContent = T('rev_mode_themes');
      modes.appendChild(bListe); modes.appendChild(bThemes); doc.appendChild(modes);
      const zoneThemes = document.createElement('div'); zoneThemes.className = 'm1-rev-themes'; doc.appendChild(zoneThemes);
      const contenu = document.createElement('div'); doc.appendChild(contenu);
      const coches = {};
      let modeRev = 'liste';
      function boutonPhrase(k) {
        const ph = PHRASES[k]; if (!ph) return null;
        const b = document.createElement('button'); b.type = 'button'; b.className = 'm1-rev-phrase';
        const fr = document.createElement('span'); fr.className = 'm1-rev-fr'; fr.textContent = ph.texte;
        b.appendChild(fr);
        const tr = T(ph.tr); if (tr && tr !== ph.tr) { const t = document.createElement('span'); t.className = 'm1-rev-tr'; t.textContent = tr; b.appendChild(t); }
        const son = document.createElement('span'); son.className = 'm1-rev-son'; son.setAttribute('aria-hidden', 'true'); son.textContent = '\uD83D\uDD0A'; b.appendChild(son);
        b.addEventListener('click', function () { reactiverSon(); direPhrase(ph); });
        return b;
      }
      function paragrapheRegle(n) {
        const texte = T(n); if (!texte || texte === n) return null;
        const r = document.createElement('p'); r.className = 'm1-rev-regle';
        const t = T(n + '_titre'); if (t && t !== n + '_titre') { const b = document.createElement('b'); b.textContent = t; r.appendChild(b); }
        const sp = document.createElement('span'); sp.textContent = texte; r.appendChild(sp);
        return r;
      }
      function section(titre, cles, fabrique) {
        const noeuds = cles.map(fabrique).filter(Boolean);
        if (!noeuds.length) return;
        const h = document.createElement('h3'); h.textContent = titre; contenu.appendChild(h);
        noeuds.forEach(function (n) { contenu.appendChild(n); });
      }
      function rendreRevision() {
        bListe.setAttribute('aria-pressed', modeRev === 'liste' ? 'true' : 'false');
        bThemes.setAttribute('aria-pressed', modeRev === 'themes' ? 'true' : 'false');
        zoneThemes.style.display = modeRev === 'themes' ? '' : 'none';
        contenu.innerHTML = '';
        let phrases = REV_PHRASES, regles = REV_REGLES;
        if (modeRev === 'themes') {
          const choisis = REV_THEMES.filter(function (th) { return coches[th.id]; });
          if (!choisis.length) { const v = document.createElement('p'); v.className = 'm1-rev-vide'; v.textContent = T('rev_themes_aide'); contenu.appendChild(v); return; }
          // l'ordre reste celui de la liste complète ; une phrase qui appartient à deux thèmes cochés n'apparaît qu'une fois
          phrases = REV_PHRASES.filter(function (k) { return choisis.some(function (th) { return th.phrases.indexOf(k) !== -1; }); });
          regles = REV_REGLES.filter(function (n) { return choisis.some(function (th) { return th.regles.indexOf(n) !== -1; }); });
        }
        section(T('rev_phrases'), phrases, boutonPhrase);
        section(T('rev_regles'), regles, paragrapheRegle);
        const obs = document.createElement('p'); obs.className = 'm1-rev-obs'; obs.textContent = T('rev_obs'); contenu.appendChild(obs);
      }
      REV_THEMES.forEach(function (th) {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'm1-rev-theme'; b.textContent = th.label; b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function () { coches[th.id] = !coches[th.id]; b.setAttribute('aria-pressed', coches[th.id] ? 'true' : 'false'); rendreRevision(); });
        zoneThemes.appendChild(b);
      });
      bListe.addEventListener('click', function () { modeRev = 'liste'; rendreRevision(); });
      bThemes.addEventListener('click', function () { modeRev = 'themes'; rendreRevision(); });
      rendreRevision();
      zone.appendChild(doc);
      await boutonAction(T('rev_pret'));
    }

    // Les segments du fragment 6
    const LISTE_DICTEE = ['aime', 'j', 'je', 'film', 'jouer', 'joue', 'la', 'le', 'manger', 'mange', 'pizza', 'poutine', 'regarde', 'regarder', 'sandwich', 'tele', 'un', 'une'];
    function segDictee(n, cle) {
      return async function () {
        if (n === 0) { await offreRevision(); if (epreuveNotee) { await lecteurAvant(T('ev_intro')); await lecteurAvant(T('ep_avert')); } }       // 🆕 v42 : « veux-tu une révision avant l'épreuve ? » ; 🆕 v43 : avertissement (quitter = erreurs)
        etape(n); etal(null); montrer('bek-solennelle');      // 🆕 v43 : une pose par type d'exercice
        consigne(T('c_dictee'));
        const phrase = PHRASES[cle];
        reactiverSon();
        const attente = questionEcrite({
          cle: 'dictee-' + (n + 1), type: 'dictee', reactions: true, question: T('c_dictee'), attendus: [phrase.texte], phrase: phrase,
          avant: function (z) { z.appendChild(creerEcoute(phrase)); },
          apres: function (z) { z.appendChild(listeMots(LISTE_DICTEE)); }
        });
        animerBouche(phrase);                       // pose « écoute-moi » (ou celle de la phrase) : la bouche suit la voix
        direAuDebut(phrase, 500);
        await attente;
        arreterBouche();
      };
    }
    // 🆕 v43 : pendant la question « qu'est-ce que Bek aime faire ? » (jouer), la poupée bouge en boucle (les cinq images de la leçon), avec une pause entre deux séries.
    // Arrêt dès que la question est close (bonne réponse ou dernier essai) : on ne touche pas à la pose, la voix qui suit la remet au repos (bekParle).
    function animerJouer() {
      if (mouvementReduit() || !jeuPret()) return function () {};
      let actif = true;
      (async function boucle() {
        while (actif && !arrete) {
          await pause(900); if (!actif) return;
          await jouerPoupee(function () { return actif && !arrete; });
          await pause(1800);
        }
      })();
      return function () { actif = false; };
    }
    function segImage(n, cle, pose, phrase, attendus, cleConsigne, opts) {
      opts = opts || {};
      return async function () {
        etape(n); etal(null); montrer(pose);
        consigne(T(cleConsigne));
        const arreter = opts.manger ? animerManger(opts.manger) : function () {};
        const arreterJeu = opts.jouer ? animerJouer() : function () {};
        await questionEcrite({ cle: 'image-' + cle, type: 'image', question: T(cleConsigne), attendus: attendus, phrase: phrase, coeur: !!opts.coeur, surClore: arreterJeu });
        arreter(); arreterJeu();
      };
    }
    function segComprehension(n) {
      return async function () {
        etape(n); etal(null); montrer('bek-examine');
        await lecteurAvant(T('lec_certif'));
        consigne(T('c_certif1'));
        await questionNourriture();
      };
    }
    function segLibre(n) {
      return async function () {
        etape(n); etal(null); montrer('bek-penchee');
        lecteurIndice(T('lec_libre'), 7000);
        consigne(T('c_libre'));
        await questionLibre('libre-aimes', T('c_libre'));
      };
    }
    function segDefi(n, num) {
      return async function () {
        etape(n); etal(null); montrer(num === 1 ? 'bek-concentree' : 'bek-tres-concentree');
        if (num === 1) await lecteurAvant(T('lec_defi'));
        consigne(T(num === 1 ? 'c_defi1' : 'c_defi2'));
        await questionEcrite({
          cle: 'defi-' + num, type: 'defi', reactions: true, question: T(num === 1 ? 'c_defi1' : 'c_defi2'),
          attendus: [num === 1 ? 'j’étudie' : 'j’aime étudier'], coeurFin: num === 2,
          avant: num === 1 ? function (z) {
            const v = document.createElement('div'); v.className = 'm1-defi-verbe';
            v.innerHTML = '<strong>étudier</strong><span>' + echapper(T('sens_etudier')) + '</span>';
            z.appendChild(v);
          } : null
        });
      };
    }

    // Un segment « exercice audio » (le dernier de chaque fragment)
    function segAudio(cles, ecrit) {       // 🆕 v35 : ecrit = clé d'une dernière phrase à ÉCRIRE au clavier après celles à construire
      return async function () {
        etape(5); etal(null); montrer('bek-observe'); consigne(T('c_audio'));
        for (const cle of cles) await construireAudio(PHRASES[cle], 'audio-' + cle);
        if (ecrit) { consigne(T('c_ecoute_ecris')); await ecrireAudio(PHRASES[ecrit], 'audio-ecrit-' + ecrit); }
      };
    }
    // Les 6 segments de chaque fragment (la réparation a son propre déroulé). Reprendre = commencer au segment n.
    function segmentsDuFragment() {
      if (fragment === 6) return [
        segDictee(0, 'pizzaune'), segDictee(1, 'regsandwichle'), segDictee(2, 'aimetele'), segDictee(3, 'aimemangerpoutine'),
        segImage(4, 'poutine', 'bek-mange-poutine', PHRASES.poutine, ['Je mange une poutine.', 'Je mange la poutine.', 'Je mange de la poutine.'], 'c_image', { manger: 'poutine' }),
        segImage(5, 'tele', 'bek-regarde-film', PHRASES.aimetele, ['J’aime regarder la télé.', 'J’aime regarder un film.', 'J’aime regarder le film.',
          'J’aime regarder la télévision.', 'J’aime la télé.', 'J’aime la télévision.'], 'c_aimeq', { coeur: true }),   // 🆕 v42 : + synonyme standard et nom au lieu du verbe (répondent à « qu'est-ce que Bek aime faire ? »)
        segImage(6, 'jouer', 'bek-aime-jouer', PHRASES.aimejouer, ['J’aime jouer.', 'J’aime jouer avec la poupée.', 'J’aime jouer avec une poupée.', 'J’aime jouer avec ma poupée.', 'J’aime jouer avec Nagar.',
          'J’aime tenir la poupée.', 'J’aime tenir une poupée.', 'J’aime tenir Nagar.'], 'c_aimeq', { coeur: true, jouer: true }),   // 🆕 v43 : formulations qui répondent à « qu'est-ce que Bek aime faire ? » ; la poupée bouge pendant la question
        segComprehension(7), segLibre(8), segDefi(9, 1), segDefi(10, 2)
      ];
      if (fragment === 2) return [
        etapeArticles, etapePoutineLa, etapePizza,
        function () { return etapeNouveauConnu(3, 'sandwich'); },
        function () { return etapeNouveauConnu(4, 'poutine'); },
        segAudio(['sandwichle', 'poutinela'], 'pizzala')
      ];
      if (fragment === 3) return [
        etapeRegarde,
        function () { return etapeRegardePhrase('film', 1); },
        function () { return etapeRegardePhrase('regpoutine', 2); },
        etapeContraste3, etapeContraste4,
        segAudio(['film', 'regpizzaune'], 'regpizzala')     // 🆕 v36 : un film (rappel), puis deux situations NOUVELLES : « une pizza » (cases), « la pizza » (écrit)
      ];
      if (fragment === 4) return [
        async function () {
          etape(0);
          await rappel('regfilmle', 'bek-regarde-film', ['je', 'regarde', 'mange', 'le', 'la', 'un', 'film', 'sandwich']);    // 🆕 v36 : rappel du fragment 3, avant « J'aime… »
          await segmentAime(0, 'aimepoutine', 'bek-mange-poutine', ['je'], [0, 1], 'quipAimePoutine',
            { avant: true, titre: 'noteJ_titre', texte: 'noteJ', visuel: pairesElision });
        },
        async function () {
          await segmentAime(1, 'aimemanger', 'bek-mange-sandwich', ['mange'], [2], 'quipAimeManger',
            { avant: true, titre: 'noteI_titre', texte: 'noteI', visuel: pairesInfinitif });
          // 🆕 v36 : la FIN DU VERBE, juste après la carte de l'infinitif : « J'aime mang_ la pizza. » (« er »)
          montrer('bek-mange-pizza');
          consigne(T('c_finale'));
          await ecrireFin(PHRASES.aimemangerpizza, 'fin-aimemangerpizza', 'manger');
        },
        function () { return segmentAime(2, 'aimetele', 'bek-regarde-film', ['regarde'], null, null,
          { avant: false, titre: 'cult_titre', texte: 'cult_tele' }); },
        async function () {
          await segmentAime(3, 'aimejouer', 'bek-aime-jouer', ['manger'], null, 'quipAimeJouer');
          // 🆕 la forme conjuguée : « Je joue. » (jou-er → jou-e)
          montrer('bek-aime-jouer');
          consigne(T('c_image'));
          planifier(function () { lecteurIndice(T('quipJeJoue'), 6000); }, 1000);
          await construire(PHRASES.jejoue, 'image-jejoue', { banque: ['je', 'joue', 'jouer', 'j', 'aime'] });
        },
        async function () {
          etape(4); montrer('bek-regarde-poutine');
          consigne(T('c_audio'));
          planifier(function () { lecteurIndice(T('quipAimeRegPoutine'), 5000); }, 4000);
          await construireAudio(PHRASES.aimeregpoutine, 'audio-aimeregpoutine');
          montrer('bek-mange-poutine');
          await construireAudio(PHRASES.aimemangerpoutine, 'audio-aimemangerpoutine');
        },
        segAudio(['aimemangersandwich', 'aimejouer'], 'aimeregfilm')     // 🆕 v36 : « J'aime manger un sandwich. » (nouveau), « J'aime jouer. » (rappel), puis « J'aime regarder un film. » écrit (nouveau)
      ];
      return [                                              // fragment 1
        etapeMange,
        function () { return etapePhrase('sandwich', 1); },
        function () { return etapePhrase('poutine', 2); },
        function () { return etapeImage('sandwich', 3); },
        function () { return etapeImage('poutine', 4); },
        segAudio(['parle', 'mange', 'poutine'])
      ];
    }

    // ---------- 🆕 Scène d'abord, encadré ensuite ----------
    function attenteOuClic(ms) {             // la scène dure ms, ou jusqu'à un clic / Entrée / Espace (hors boutons)
      return new Promise(function (resolve) {
        let fini = false;
        function fin() { if (fini) return; fini = true; scene.removeEventListener('pointerdown', surClic); document.removeEventListener('keydown', surTouche); resolve(); }
        function surClic(e) { if (e.target && e.target.closest && e.target.closest('button')) return; fin(); }
        function surTouche(e) {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
          e.preventDefault(); fin();
        }
        scene.addEventListener('pointerdown', surClic);
        document.addEventListener('keydown', surTouche);
        nettoyages.push(function () { document.removeEventListener('keydown', surTouche); });
        planifier(fin, ms);
      });
    }
    function reveler(arreterManger) {         // l'encadré se dévoile, Bek glisse à sa place
      calqueBek.classList.remove('m1-bek-souffle');
      arreterManger();
      colGauche.classList.add('m1-glisse');
      if (!reduit) { colBek.style.transition = 'transform 1.1s cubic-bezier(.3,.7,.2,1)'; colBek.style.transform = ''; }
      colGauche.classList.remove('m1-cache');
      planifier(function () {
        colGauche.classList.remove('m1-glisse');
        colBek.style.transition = ''; colBek.style.transform = ''; colBek.style.zIndex = '';
      }, reduit ? 500 : 1500);
    }
    // cfg : { pose, manger (clé de la boucle « elle mange »), coeur } ; repos : on efface d'abord l'écran précédent (pendant qu'il est caché)
    async function sceneDabord(cfg, repos) {
      cfg = cfg || {};
      let arreterManger = function () {};
      try {
        injecterStyle('m1-scene-seule-style', SCENE_CSS);
        if (repos) { vider(); consigne(''); lecteurMasquer(); }
        colGauche.classList.add('m1-cache');
        if (!reduit) {
          colBek.style.transition = 'none'; colBek.style.transform = '';
          const rs = scene.getBoundingClientRect(), rb = colBek.getBoundingClientRect();
          const dx = (rs.left + rs.width / 2) - (rb.left + rb.width / 2);
          const dy = (rs.top + rs.height / 2) - (rb.top + rb.height / 2);
          const echelle = rb.height > 0 ? Math.max(1, Math.min(1.12, (rs.height * 0.92) / rb.height)) : 1;
          colBek.style.transform = 'translate(' + (isFinite(dx) ? dx.toFixed(1) : 0) + 'px,' + (isFinite(dy) ? dy.toFixed(1) : 0) + 'px) scale(' + echelle.toFixed(3) + ')';
          colBek.style.zIndex = '4';
          void colBek.offsetWidth;
          calqueBek.classList.add('m1-bek-souffle');
        }
        montrer(cfg.pose || 'bek-observe');
        const mange = !!(cfg.manger && bouclePrete(cfg.manger));
        if (cfg.manger) arreterManger = animerManger(cfg.manger);
        if (cfg.coeur) { planifier(coeur, 700); planifier(coeur, 2700); }
        await attenteOuClic(reduit ? 1500 : (mange ? SCENE_DUREE_MANGER : SCENE_DUREE));
      } catch (e) { console.warn('sequence-m1 : scène d’abord interrompue.', e); }
      reveler(arreterManger);
    }

    async function deroule() {
      const depart = Math.max(0, Math.min(nbEtapes - 1, Math.floor(Number(options.reprendreA) || 0)));
      await attendre(options._retour ? 0 : 500);
      if (sceneAuDepart) await sceneDabord(SCENES[fragment] && SCENES[fragment].intro);     // 🆕 Bek d'abord, l'encadré ensuite
      montrer('bek-observe');
      if (options._retour) {                 // 🆕 retour en arrière : pas d'introduction, on rejoue directement l'étape
        if (depart > 0) etape(depart);
      } else {
        // 🆕 (13-12-2026) L'introduction peut être faite de plusieurs bulles (séparées par « \n » dans le dictionnaire) : le Lecteur, nerveux, avoue en plusieurs temps.
        //   Chaque bulle attend « Suite » ; seule la dernière prend la suite du code d'origine.
        const bullesIntro = String(T(depart > 0 ? 'reprise' : (fragment === 1 ? 'intro' : 'intro' + fragment))).split('\n').filter(Boolean);
        for (let b = 0; b < bullesIntro.length - 1; b++) await lecteurDit(bullesIntro[b]);
        lecteurAfficher(bullesIntro[bullesIntro.length - 1] || '', true);
        if (depart > 0) etape(depart);
        await new Promise(function (resolve) { lectSuite.onclick = function () { lectSuite.onclick = null; lecteurMasquer(); resolve(); }; });
      }
      if (fragment === 5) { await reparation(depart); return; }
      const segmentsF = segmentsDuFragment();
      const reposListe = [].concat((SCENES[fragment] && SCENES[fragment].repos) || []);
      for (let i = depart; i < segmentsF.length; i++) {
        segCourant = i; ecrans = 0; majRetour();
        const repos = reposListe.filter(function (r) { return r.index === i; })[0];
        if (repos && !options._retour) await sceneDabord(repos, true);     // 🆕 point de repos au milieu du fragment
        await segmentsF[i]();
      }
      await fin();
    }

    // 🆕 « ‹ » : on demande confirmation (la progression est déjà gardée par onPosition) avant de quitter
    function demanderQuitter() {
      if (scene.querySelector('.m1-quitter-voile')) return;
      injecterStyle('m1-quitter-style', QUITTER_CSS);
      const voile = document.createElement('div');
      voile.className = 'm1-quitter-voile';
      voile.setAttribute('role', 'dialog'); voile.setAttribute('aria-modal', 'true');
      voile.innerHTML = '<div class="m1-quitter-boite">' +
        '<p class="m1-quitter-titre">' + echapper(T(epreuveNotee ? 'quitter_titre_ep' : 'quitter_titre')) + '</p>' +
        '<p class="m1-quitter-info">' + echapper(T(epreuveNotee ? 'quitter_info_ep' : 'quitter_info')) + '</p>' +
        '<div class="m1-quitter-boutons">' +
          '<button type="button" class="lect-btn m1-btn m1-quitter-oui">' + echapper(T('quitter_oui')) + '</button>' +
          '<button type="button" class="lect-btn m1-btn m1-quitter-non">' + echapper(T('quitter_non')) + '</button>' +
        '</div></div>';
      scene.appendChild(voile);
      function fermer() { document.removeEventListener('keydown', surEchap); if (voile.parentNode) voile.parentNode.removeChild(voile); }
      function surEchap(e) { if (e.key === 'Escape') { e.preventDefault(); fermer(); } }
      document.addEventListener('keydown', surEchap);
      nettoyages.push(function () { document.removeEventListener('keydown', surEchap); });
      voile.querySelector('.m1-quitter-non').addEventListener('click', fermer);
      voile.querySelector('.m1-quitter-oui').addEventListener('click', function () {
        fermer();
        // 🆕 v43 : quitter l'ÉPREUVE est noté. Les réponses déjà validées restent ; les autres comptent comme des erreurs (callbacks.onAbandon, avec 2,5 s au plus pour écrire avant de quitter).
        if (epreuveNotee && typeof callbacks.onAbandon === 'function') {
          const liste = Object.keys(resultats).map(function (k) { return resultats[k]; });
          const info = { motif: 'quitter', repondues: liste.length, total: ETAPES_6, resultats: JSON.parse(JSON.stringify(liste)) };
          Promise.race([
            Promise.resolve().then(function () { return callbacks.onAbandon(info); }).catch(function () {}),
            new Promise(function (resolve) { setTimeout(resolve, 2500); })
          ]).then(function () { if (typeof callbacks.onQuitter === 'function') callbacks.onQuitter(); });
          return;
        }
        if (typeof callbacks.onQuitter === 'function') callbacks.onQuitter();
      });
      voile.querySelector('.m1-quitter-non').focus();
    }

    q('.m1-quitter').addEventListener('click', demanderQuitter);
    if (boutonRetour) boutonRetour.addEventListener('click', reculer);

    // ---------- Lancement ----------
    precharger(POSES, function (nom) { return sources[nom]; }).then(function (etat) {
      if (arrete) return;
      creerPoses(etat);
      deroule().catch(function (e) { colGauche.classList.remove('m1-cache'); console.warn('sequence-m1 interrompue.', e); });
    });

    return {
      arreter: function () {
        arrete = true;
        jetonManger++;
        minuteurs.forEach(clearTimeout);
        nettoyages.forEach(function (f) { try { f(); } catch (e) {} });
        couperVoix();
        if (scene.parentNode) scene.parentNode.removeChild(scene);
      }
    };
  }

  // 🆕 Retour en arrière : on referme la scène et on la reconstruit à l'étape voulue (reprendreA), sans introduction.
  // La poignée rendue à la page hôte reste valable : son arreter() ferme toujours la scène en cours.
  function demarrer(idConteneur, options, callbacks) {
    options = options || {};
    let courante = null, ferme = false;
    const partage = {};      // 🆕 fragment 6 : les résultats survivent au retour en arrière (la scène est reconstruite)
    function lancer(opts) { courante = demarrerScene(idConteneur, Object.assign({}, opts, { _partage: partage }), callbacks); }
    function reculerVers(n) {
      if (ferme) return;
      if (courante) courante.arreter();
      lancer(Object.assign({}, options, { reprendreA: n, _retour: true, _reculer: reculerVers }));
    }
    lancer(Object.assign({}, options, { _reculer: reculerVers }));
    return { arreter: function () { ferme = true; if (courante) courante.arreter(); } };
  }

  try { console.info('sequence-m1 : v43 — poses de Bek dans l’épreuve, abandon noté, signalement, surlignage corrigé ; révision par thème et écoute annoncée, « J’aime jouer » (poupée animée, formulations acceptées) ; v42 — mise en page qui défile, révision avant l’épreuve, demande de validation, formulations acceptées ; v41 — rappels : phrase traduite + étal (un / le) ; v40 — pizza : grand sourire puis paire fermée / ouverte (pas d’image à produire) ; v39 — lèvres de la pizza, images manquantes signalées ; v38 — délai avant l’animation un → le, phrase à traduire mise en valeur, remarques adaptées à la langue ; v37 — le genre expliqué (carte avant « un ») ; v36 — six phrases (regarder / j’aime), rappels, fin du verbe ; v35 — écrire au clavier ce qu’on voit et ce qu’on entend (fragments 2 à 4) ; v34 : voix d’ouverture des exercices d’écoute fiabilisée ; v33 : étal « un » (un seul objet) / « le » (trois, un en valeur) ; v32 : bande de mots (fragment 1), repos multiples ; scène d’abord, encadré ensuite ; voix coupée à chaque écran, cœur sur « aime », fragment 6 (épreuve)'); } catch (e) {}
  window.KebBekM1 = { demarrer: demarrer, evaluerEpreuve: evaluerEpreuve, MOTS_APPRIS_6: MOTS_APPRIS_6, MOTS_APPRIS: MOTS_APPRIS, MOTS_APPRIS_2: MOTS_APPRIS_2, MOTS_APPRIS_3: MOTS_APPRIS_3, MOTS_APPRIS_4: MOTS_APPRIS_4, MOTS_APPRIS_5: MOTS_APPRIS_5, REPARATION: REPARATION };
})();
