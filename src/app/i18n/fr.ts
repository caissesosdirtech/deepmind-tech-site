// Textes du site en FRANÇAIS. La version anglaise (en.ts) doit garder exactement la même structure.

export const FR = {
  meta: {
    title: 'Deep Mind Technologie — Solutions numériques & formations TIC au Sénégal',
    description: 'Deep Mind Technologie accompagne les entreprises au Sénégal : applications web et mobiles, logiciels sur mesure, création multimédia, formations TIC et maintenance.',
  },
  location: 'Sénégal',

  nav: {
    links: { accueil: 'Accueil', apropos: 'À propos', services: 'Services', formations: 'Formations', realisations: 'Réalisations', faq: 'FAQ', contact: 'Contact' } as Record<string, string>,
    topAgency: 'Agence numérique',
    topWa: 'Disponible sur WhatsApp',
    home: 'Deep Mind Technologie, accueil',
    callUs: 'Appelez-nous',
    callAria: 'Appeler le',
    quote: 'Demander un devis',
    menu: 'Menu',
    megaAria: 'Nos services',
    megaK: 'Un projet en tête ?',
    megaT: 'Parlons-en et recevez une proposition adaptée.',
    megaBtn: 'Prendre rendez-vous',
    megaWa: 'ou écrire sur WhatsApp ↗',
    langAria: 'Choisir la langue',
  },

  hero: {
    alt: 'Deep Mind Technologie — Innover, Développer, Transformer',
    motto: 'Innover · Développer · Transformer',
    eyebrow: 'Agence numérique au Sénégal',
    h1: 'Solutions numériques & formations TIC pour votre entreprise',
    lead: 'Applications web et mobiles, logiciels de gestion, création multimédia et formations : Deep Mind Technologie vous accompagne de l’idée au déploiement.',
    cta1: 'Découvrir nos services',
    cta2: 'Nos réalisations',
  },

  form: {
    title: 'Prenez rendez-vous',
    sub: 'Décrivez votre besoin, nous vous recontactons rapidement.',
    honeypot: 'Ne pas remplir',
    name: 'Nom complet *',
    email: 'E-mail',
    phone: 'Téléphone / WhatsApp',
    topic: 'Service souhaité',
    message: 'Votre message *',
    errName: 'Merci d’indiquer votre nom.',
    errEmail: 'Adresse e-mail invalide.',
    errContact: 'Indiquez au moins un e-mail ou un téléphone.',
    errMessage: 'Quelques mots de plus (10 caractères minimum).',
    submit: 'Envoyer ma demande',
    sending: 'Envoi en cours…',
    failText: 'L’envoi n’a pas abouti. Envoyez le même message en un clic :',
    viaWa: 'Par WhatsApp',
    viaEmail: 'Par e-mail',
    orWa: 'ou écrire directement sur WhatsApp',
    consent: 'En envoyant ce formulaire, vous acceptez que vos informations soient utilisées pour vous recontacter.',
    privacy: 'Politique de confidentialité',
    thanks: 'Merci',
    doneText: 'Votre demande a bien été envoyée. Nous vous recontactons très rapidement.',
    urgent: 'Urgent ? Appelez-nous au',
    again: 'Envoyer une autre demande',
    topics: ['Site ou application web', 'Application mobile', 'Logiciel sur mesure', 'Création multimédia', 'Formation TIC', 'Maintenance', 'Autre'],
    msgHello: 'Bonjour Deep Mind Technologie,',
    msgName: 'Nom', msgPhone: 'Téléphone', msgEmail: 'E-mail', msgTopic: 'Service',
    mailSubject: 'Rendez-vous',
  },

  about: {
    chips: ['Solutions digitales & logiciels', 'Applications', 'Données & tableaux de bord'],
    codeHello: 'Bonjour !', codeSite: 'Mon premier site', codeTag: 'Formation · Développement web',
    badge: ['domaines', 'd’expertise'],
    kicker: 'À propos de nous',
    h2: 'Nous accompagnons la réussite numérique des entreprises.',
    lead: 'Deep Mind Technologie aide les entreprises et professionnels du Sénégal dans leur transformation numérique : nous concevons des outils performants, intuitifs et adaptés, et nous formons vos équipes à les utiliser.',
    points: ['Applications web & e-commerce', 'Applications mobiles Android & iOS', 'Logiciels de gestion sur mesure', 'Création multimédia', 'Formations TIC & bureautique', 'Maintenance & support'],
    btn: 'Voir nos services',
  },

  services: {
    kicker: 'Nos services',
    h2: 'Des solutions numériques pour chaque besoin',
    lead: 'Du site web à la formation de vos équipes, nous couvrons l’ensemble de votre transformation numérique.',
    items: [
      { title: 'Applications web', text: 'Sites vitrines, e-commerce et systèmes de gestion fullstack.', tags: 'Vitrine · E-commerce · ERP' },
      { title: 'Applications mobiles', text: 'Apps Android et iOS, natives ou cross-platform.', tags: 'Android · iOS · Stores' },
      { title: 'Développement sur mesure', text: 'Des outils construits autour de vos processus métier.', tags: 'Analyse · Automatisation · API' },
      { title: 'Solutions digitales & cloud', text: 'Hébergement, noms de domaine et déploiement.', tags: 'Hébergement · Déploiement' },
      { title: 'Support & maintenance', text: 'Suivi, évolutions et sécurité de vos solutions et de votre parc.', tags: 'Correctifs · Sécurité · Parc' },
      { title: 'Création multimédia', text: 'Logos, affiches, visuels et vidéos pour votre communication.', tags: 'Identité · Print · Vidéo' },
      { title: 'Formations TIC', text: 'Initiation, maintenance, bureautique et développement web.', tags: 'Initiation · Bureautique · Web' },
    ],
    ctaT: 'Un besoin spécifique ?',
    ctaS: 'Parlons de votre projet et trouvons la solution adaptée.',
    ctaGo: 'Nous contacter →',
  },

  process: {
    kicker: 'Notre approche',
    h2: 'Notre méthode au service de nos clients',
    steps: [
      { title: 'Écoute & analyse', text: 'Nous comprenons votre activité, vos objectifs et vos contraintes.' },
      { title: 'Conception & design', text: 'Maquettes validées avec vous avant d’écrire une ligne de code.' },
      { title: 'Développement', text: 'Livraison par étapes pour suivre l’avancement en continu.' },
      { title: 'Déploiement & suivi', text: 'Mise en ligne, formation de vos équipes et maintenance.' },
    ],
    cta: 'Demandez un devis',
  },

  callout: { k: 'Un projet ? Une question ?', t: 'Appelez-nous ou écrivez-nous sur WhatsApp', btn: 'Parlons-en' },
  stats: ['Réalisations en ligne', 'Domaines d’expertise', 'Modules de formation'],

  formations: {
    kicker: 'Formations',
    h2: 'Des formations pour rendre vos équipes autonomes',
    lead: 'Des formations d’initiation pratiques, pour les débutants comme pour ceux qui veulent aller plus loin, en entreprise ou à titre individuel.',
    btn: 'S’inscrire à une formation',
    sessionsKicker: 'Calendrier',
    sessionsTitle: 'Prochaines sessions',
    sessionsEmpty: 'Les dates des prochaines sessions sont communiquées sur demande, en groupe ou en formation individuelle. Contactez-nous pour connaître le prochain créneau ou organiser une session dans votre structure.',
    notify: 'Être informé des prochaines dates',
    enroll: 'S’inscrire',
    seats: 'places',
    waEnroll: 'Bonjour Deep Mind Technologie, je souhaite m’inscrire à la formation',
    waNotify: 'Bonjour Deep Mind Technologie, je souhaite être informé des prochaines sessions de formation.',
    items: [
      { title: 'Initiation aux TIC', text: 'Ordinateur, internet, e-mail et outils en ligne : les bases pour être à l’aise.' },
      { title: 'Maintenance informatique', text: 'Diagnostiquer, entretenir et dépanner ses postes et son réseau.' },
      { title: 'Bureautique', text: 'Traitement de texte, tableur et présentations pour le travail au quotidien.' },
      { title: 'Développement web', text: 'HTML, CSS, JavaScript : créer et mettre en ligne son premier site.' },
    ],
  },

  projects: {
    kicker: 'Nos réalisations',
    h2: 'Nos projets récemment lancés et disponibles en ligne',
    lead: 'Applications web, logiciels de gestion et sites institutionnels : chaque projet est pensé pour le métier de nos clients et utilisé au quotidien.',
    visit: 'Visiter le site ↗',
    visitBtn: 'Visiter le site',
    logoAlt: 'Logo',
    featuresTitle: 'Fonctionnalités clés',
    moreK: 'Et plus de 10 réalisations en ligne',
    moreT: 'Un projet similaire en tête ?',
    moreS: 'Parlons de votre besoin : nous vous montrons des exemples adaptés à votre secteur.',
    moreBtn: 'Démarrer mon projet',
    items: [
      { type: 'Application web', category: 'Restauration · Commande en ligne', tagline: 'Formules, panier, livraison et retrait sur place', text: 'Un menu digital complet qui permet aux clients de commander en quelques clics, en livraison ou à emporter, pendant que le restaurant gère tout depuis son espace d’administration.',
        features: ['Menu digital et formules', 'Panier et commande en ligne', 'Livraison ou retrait sur place', 'Espace d’administration'] },
      { type: 'Logiciel de gestion', category: 'Clinique & pharmacie vétérinaire', tagline: 'Consultations · Ordonnances · Stocks · Caisse', text: 'Une plateforme de gestion sur mesure qui réunit le quotidien d’un cabinet vétérinaire dans un seul espace de travail, simple et sécurisé.',
        features: ['Suivi des consultations', 'Ordonnances', 'Stock de médicaments', 'Caisse et espace sécurisé'] },
      { type: 'Site institutionnel', category: 'Site institutionnel · Entreprise TIC', tagline: 'Digitalisation · IA · Cybersécurité · IoT', text: 'Un site institutionnel moderne et bilingue qui présente l’expertise d’une entreprise TIC et facilite la prise de contact avec ses clients et partenaires.',
        features: ['Site bilingue FR / EN', 'Présentation des services', 'Réalisations et partenaires', 'Formulaire de contact et carte'] },
    ],
  },

  training: {
    "ui": {
      "kicker": "Programme de formation",
      "seeProgram": "Voir le programme",
      "back": "Retour au site",
      "facts": {
        "level": "Niveau",
        "prereq": "Prérequis",
        "format": "Format",
        "duration": "Durée",
        "price": "Tarif"
      },
      "audienceTitle": "Pour qui ?",
      "goalsTitle": "À la fin de la formation, vous saurez…",
      "programTitle": "Le programme en 6 modules",
      "methodTitle": "Notre façon de former",
      "methods": [
        {
          "t": "100 % pratique",
          "s": "Chaque notion est appliquée immédiatement sur ordinateur, avec des exercices tirés de la vie réelle."
        },
        {
          "t": "À votre rythme",
          "s": "Petits groupes ou cours individuels : le formateur s’adapte au niveau de chacun."
        },
        {
          "t": "Supports fournis",
          "s": "Des fiches récapitulatives à garder pour refaire les manipulations après la formation."
        }
      ],
      "evalTitle": "Évaluation",
      "ctaT": "Prêt à vous lancer ?",
      "ctaS": "Inscrivez-vous ou demandez une session pour votre équipe : nous vous communiquons les prochaines dates.",
      "ctaWa": "S’inscrire via WhatsApp",
      "ctaQuote": "Session pour mon entreprise",
      "othersTitle": "Nos autres formations",
      "othersAria": "Formations",
      "modulesCount": "Programme en 6 modules",
      "modulesAria": "Ouvrir les modules de",
      "formatV": "En groupe ou en individuel, en entreprise ou à titre personnel"
    },
    "items": [
      {
        "title": "Initiation aux TIC",
        "subtitle": "Bien démarrer avec l’ordinateur, internet et les outils numériques du quotidien.",
        "levelV": "Débutant",
        "prereqV": "Aucun — savoir lire et écrire",
        "audience": [
          "Grands débutants en informatique",
          "Commerçants et entrepreneurs",
          "Agents administratifs et employés",
          "Étudiants et jeunes en insertion",
          "Parents et seniors",
          "Toute personne qui veut gagner en autonomie"
        ],
        "goals": [
          "Utiliser un ordinateur et Windows en toute confiance",
          "Ranger et retrouver facilement vos fichiers et dossiers",
          "Rechercher une information fiable sur internet",
          "Créer et utiliser une adresse e-mail, avec pièces jointes",
          "Partager des documents et participer à une visioconférence",
          "Adopter les bons réflexes de sécurité en ligne"
        ],
        "modules": [
          {
            "title": "Découvrir l’ordinateur",
            "points": [
              "Les éléments d’un ordinateur : unité centrale, écran, clavier, souris",
              "Allumer, éteindre et redémarrer correctement",
              "Brancher et utiliser une imprimante ou une clé USB",
              "Exercices de prise en main de la souris et du clavier"
            ]
          },
          {
            "title": "Windows et gestion des fichiers",
            "points": [
              "Le bureau, le menu Démarrer et les fenêtres",
              "L’explorateur de fichiers : créer, renommer, déplacer, supprimer",
              "Organiser ses dossiers et utiliser la corbeille",
              "Copier des fichiers vers et depuis une clé USB"
            ]
          },
          {
            "title": "Internet et recherche d’informations",
            "points": [
              "Le navigateur web et les adresses de sites",
              "Faire une recherche efficace avec les bons mots-clés",
              "Enregistrer ses sites favoris et télécharger un fichier",
              "Repérer une information fiable et éviter les fausses nouvelles"
            ]
          },
          {
            "title": "La messagerie électronique",
            "points": [
              "Créer une adresse e-mail (Gmail)",
              "Écrire, répondre et transférer un message",
              "Envoyer et ouvrir des pièces jointes",
              "Gérer ses contacts et organiser sa boîte de réception"
            ]
          },
          {
            "title": "Les outils numériques du quotidien",
            "points": [
              "Relier son smartphone à l’ordinateur",
              "Utiliser WhatsApp Web pour communiquer",
              "Partager des documents avec Google Drive",
              "Participer à une réunion en ligne (Google Meet, Zoom)"
            ]
          },
          {
            "title": "Sécurité et bons usages",
            "points": [
              "Créer et retenir des mots de passe solides",
              "Reconnaître les arnaques et les faux messages",
              "Mises à jour, antivirus et sauvegarde de ses données",
              "Protéger sa vie privée et ses informations personnelles"
            ]
          }
        ],
        "evalText": "Exercices pratiques tout au long de la formation et mise en situation finale pour vérifier les acquis.",
        "waMsg": "Bonjour Deep Mind Technologie, je souhaite m’inscrire à la formation « Initiation aux TIC »."
      },
      {
        "title": "Maintenance informatique",
        "subtitle": "Diagnostiquer, entretenir et dépanner les ordinateurs et les petits réseaux.",
        "levelV": "Débutant à intermédiaire",
        "prereqV": "Savoir utiliser un ordinateur (ou avoir suivi l’Initiation aux TIC)",
        "audience": [
          "Techniciens débutants",
          "Responsables informatiques de PME",
          "Agents de support et d’assistance",
          "Étudiants en informatique",
          "Gérants de cybercafé ou de secrétariat",
          "Passionnés qui veulent réparer leurs machines"
        ],
        "goals": [
          "Identifier les composants d’un ordinateur et leur rôle",
          "Installer et configurer Windows, les pilotes et les logiciels",
          "Diagnostiquer et résoudre les pannes les plus courantes",
          "Entretenir et protéger un poste contre les virus",
          "Sauvegarder et restaurer des données en toute sécurité",
          "Installer et dépanner un petit réseau et le Wi-Fi"
        ],
        "modules": [
          {
            "title": "Architecture de l’ordinateur",
            "points": [
              "Carte mère, processeur, mémoire RAM, alimentation",
              "Stockage : disques durs (HDD) et SSD",
              "Périphériques et connectique",
              "Démonter et remonter un ordinateur en sécurité"
            ]
          },
          {
            "title": "Installation du système",
            "points": [
              "Créer une clé USB d’installation",
              "Installer Windows et les pilotes",
              "Partitionner et formater un disque",
              "Installer et configurer les logiciels essentiels"
            ]
          },
          {
            "title": "Diagnostic et dépannage",
            "points": [
              "Méthode de diagnostic pas à pas",
              "Pannes de démarrage et écrans bleus",
              "Lenteurs, surchauffe et bruits anormaux",
              "Utiliser les outils de diagnostic"
            ]
          },
          {
            "title": "Maintenance et sécurité",
            "points": [
              "Nettoyage physique et logiciel d’un poste",
              "Antivirus et suppression des logiciels malveillants",
              "Mises à jour et optimisation des performances",
              "Comptes utilisateurs et droits d’accès"
            ]
          },
          {
            "title": "Sauvegarde et récupération",
            "points": [
              "Stratégies de sauvegarde : disque externe et cloud",
              "Points de restauration du système",
              "Récupérer des fichiers supprimés",
              "Cloner un disque et migrer vers un SSD"
            ]
          },
          {
            "title": "Réseaux et internet",
            "points": [
              "Notions de base : adresse IP, routeur, Wi-Fi",
              "Configurer une box et un partage de connexion",
              "Partager une imprimante et des dossiers",
              "Résoudre les problèmes de connexion"
            ]
          }
        ],
        "evalText": "Travaux pratiques sur de vrais postes et cas de pannes à résoudre en fin de formation.",
        "waMsg": "Bonjour Deep Mind Technologie, je souhaite m’inscrire à la formation « Maintenance informatique »."
      },
      {
        "title": "Bureautique",
        "subtitle": "Maîtriser Word, Excel et PowerPoint pour gagner en efficacité au travail.",
        "levelV": "Débutant à intermédiaire",
        "prereqV": "Savoir utiliser un ordinateur et la souris",
        "audience": [
          "Secrétaires et assistants",
          "Employés de bureau",
          "Gestionnaires et comptables",
          "Enseignants et formateurs",
          "Étudiants",
          "Entrepreneurs et commerçants"
        ],
        "goals": [
          "Rédiger et mettre en forme des documents professionnels",
          "Créer des courriers, des rapports et un CV",
          "Construire des tableaux de calcul avec des formules",
          "Analyser des données avec tris, filtres et graphiques",
          "Concevoir des présentations claires et attractives",
          "Imprimer, exporter en PDF et partager vos documents"
        ],
        "modules": [
          {
            "title": "Traitement de texte (Word) : les bases",
            "points": [
              "Saisie, sélection et correction du texte",
              "Mise en forme des caractères et des paragraphes",
              "Listes, tabulations et alignements",
              "Enregistrer, imprimer et exporter en PDF"
            ]
          },
          {
            "title": "Word : documents professionnels",
            "points": [
              "Lettres et courriers types",
              "Tableaux et images dans un document",
              "En-têtes, pieds de page et numérotation",
              "Styles et table des matières automatique"
            ]
          },
          {
            "title": "Tableur (Excel) : les bases",
            "points": [
              "Classeurs, feuilles et cellules",
              "Saisie et mise en forme des données",
              "Formules simples : somme, moyenne, pourcentage",
              "Mise en page et impression d’un tableau"
            ]
          },
          {
            "title": "Excel : calculs et analyse",
            "points": [
              "Références relatives et absolues",
              "Fonctions SI, NB.SI et RECHERCHEV",
              "Tris, filtres et mise en forme conditionnelle",
              "Créer des graphiques parlants"
            ]
          },
          {
            "title": "Présentation (PowerPoint)",
            "points": [
              "Créer des diapositives et choisir un thème",
              "Textes, images, formes et tableaux",
              "Transitions et animations",
              "Présenter efficacement devant un public"
            ]
          },
          {
            "title": "La bureautique au quotidien",
            "points": [
              "Organiser et nommer ses documents",
              "Travailler en ligne : Google Docs, Sheets et OneDrive",
              "Partager et collaborer sur un même document",
              "Raccourcis clavier qui font gagner du temps"
            ]
          }
        ],
        "evalText": "Réalisation de documents concrets (courrier, tableau de suivi, présentation) évalués en fin de formation.",
        "waMsg": "Bonjour Deep Mind Technologie, je souhaite m’inscrire à la formation « Bureautique »."
      },
      {
        "title": "Développement web",
        "subtitle": "Créer et mettre en ligne votre premier site web avec HTML, CSS et JavaScript.",
        "levelV": "Débutant",
        "prereqV": "Être à l’aise avec l’ordinateur et internet",
        "audience": [
          "Étudiants et jeunes diplômés",
          "Personnes en reconversion professionnelle",
          "Entrepreneurs qui veulent leur propre site",
          "Designers et créatifs",
          "Enseignants",
          "Curieux qui veulent apprendre à coder"
        ],
        "goals": [
          "Comprendre comment fonctionne un site web",
          "Structurer des pages avec HTML",
          "Mettre en forme un site adapté au mobile avec CSS",
          "Ajouter de l’interactivité avec JavaScript",
          "Utiliser les outils du développeur (VS Code, Git)",
          "Publier votre site sur internet"
        ],
        "modules": [
          {
            "title": "Comprendre le web",
            "points": [
              "Navigateur, serveur et nom de domaine",
              "Installer et utiliser VS Code",
              "Organiser les fichiers d’un projet",
              "Les outils de développement du navigateur"
            ]
          },
          {
            "title": "HTML : la structure",
            "points": [
              "Balises et structure d’une page",
              "Titres, textes, listes, liens et images",
              "Créer des formulaires",
              "Bonnes pratiques et accessibilité"
            ]
          },
          {
            "title": "CSS : la mise en forme",
            "points": [
              "Sélecteurs, couleurs et polices",
              "Le modèle de boîte : marges et espacements",
              "Mises en page avec Flexbox et Grid",
              "Adapter son site au mobile (responsive)"
            ]
          },
          {
            "title": "JavaScript : l’interactivité",
            "points": [
              "Variables, conditions, boucles et fonctions",
              "Modifier la page avec le DOM",
              "Réagir aux clics et aux formulaires",
              "Réaliser un petit projet interactif"
            ]
          },
          {
            "title": "Les outils du développeur",
            "points": [
              "Versionner son code avec Git et GitHub",
              "Organiser et commenter son code",
              "Trouver de l’aide et lire la documentation",
              "Découvrir les frameworks : Angular, React"
            ]
          },
          {
            "title": "Projet final et mise en ligne",
            "points": [
              "Concevoir son propre site vitrine",
              "Intégrer le design pas à pas",
              "Mettre en ligne gratuitement (Netlify, GitHub Pages)",
              "Les bases du référencement sur Google"
            ]
          }
        ],
        "evalText": "Projet final : chaque participant réalise et met en ligne son propre site web.",
        "waMsg": "Bonjour Deep Mind Technologie, je souhaite m’inscrire à la formation « Développement web »."
      }
    ]
  },

  testimonials: {
    kicker: 'Témoignages',
    h2: 'Ce que nos clients disent de nous',
    draft: 'Brouillon — à faire valider par le client',
    visit: 'Voir le projet ↗',
    // Un texte par client, dans le même ordre que TESTIMONIALS (site-data.ts)
    items: [
      'Nous sommes très satisfaits du résultat dans son ensemble. Deep Mind Technologie a su traduire notre identité en un site institutionnel moderne, clair et bilingue, qui présente nos activités exactement comme nous le souhaitions. Une équipe à l’écoute et de bon conseil.',
      'Notre clinique a gagné en organisation au quotidien : consultations, ordonnances, stock de médicaments et caisse sont maintenant réunis dans un seul outil, simple à prendre en main pour toute l’équipe. Nous recommandons Deep Mind Technologie sans hésiter.',
      'Avec notre menu digital, nos clients commandent en quelques clics, en livraison ou à emporter, et nous suivons tout depuis l’espace d’administration. Le site est beau, rapide et à notre image. Merci à toute l’équipe de Deep Mind Technologie !',
    ],
  },

  clients: {
    kicker: 'Ils nous ont fait confiance',
    h2: 'Des structures qui avancent avec nous.',
    visit: 'visiter',
    subs: ['Restauration', 'Clinique vétérinaire', 'Technologies'],
  },

  faq: {
    kicker: 'Questions fréquentes',
    h2: 'Vous avez des questions ? Nous avons les réponses.',
    lead: 'Vous ne trouvez pas votre réponse ? Écrivez-nous, nous vous répondons rapidement.',
    btn: 'Poser une question',
    items: [
      { q: 'Combien coûte un site web ou une application ?', a: 'Chaque projet est différent : le prix dépend des fonctionnalités, du nombre de pages, du design et des délais. Après un premier échange pour comprendre votre besoin, nous vous remettons un devis gratuit et détaillé.' },
      { q: 'Combien de temps faut-il pour réaliser mon projet ?', a: 'Les délais dépendent de la taille du projet. Le planning est fixé dans le devis, et nous livrons par étapes : vous suivez l’avancement et validez chaque partie au fur et à mesure.' },
      { q: 'Vous occupez-vous de l’hébergement et du nom de domaine ?', a: 'Oui. Nous pouvons prendre en charge l’hébergement, le nom de domaine et la mise en ligne de votre site ou application, pour que vous n’ayez rien à gérer techniquement.' },
      { q: 'Assurez-vous la maintenance après la livraison ?', a: 'Oui. Nous proposons un suivi après la mise en ligne : mises à jour, corrections, sécurité, sauvegardes et ajout de nouvelles fonctionnalités selon l’évolution de votre activité.' },
      { q: 'Développez-vous des applications mobiles Android et iOS ?', a: 'Oui, nous développons des applications Android et iOS, natives ou cross-platform, et nous pouvons vous accompagner jusqu’à leur publication sur les stores.' },
      { q: 'Pouvez-vous améliorer ou refaire un site existant ?', a: 'Oui. Nous analysons votre site actuel puis vous proposons une refonte complète ou des améliorations ciblées : design, rapidité, affichage sur mobile, nouvelles fonctionnalités.' },
      { q: 'Comment se déroulent vos formations ?', a: 'Nos formations d’initiation (TIC, maintenance informatique, bureautique, développement web) sont pratiques et adaptées au niveau des participants. Elles se font en entreprise ou à titre individuel : contactez-nous pour connaître les prochaines sessions.' },
      { q: 'Comment démarrer un projet avec vous ?', a: 'Remplissez le formulaire « Prenez rendez-vous », appelez-nous ou écrivez-nous sur WhatsApp. Nous échangeons sur votre besoin, puis nous vous envoyons une proposition adaptée.' },
    ],
  },

  footer: {
    about: 'Deep Mind Technologie accompagne les entreprises et professionnels du Sénégal dans leur transformation numérique : développement, multimédia et formations.',
    services: 'Nos services',
    links: 'Liens utiles',
    contact: 'Contact',
    phone: 'Téléphone', wa: 'WhatsApp', waLink: 'Écrire sur WhatsApp', email: 'E-mail', locationLabel: 'Localisation',
    rights: 'Tous droits réservés.',
    legalAria: 'Informations légales',
    mentions: 'Mentions légales',
    privacy: 'Politique de confidentialité',
    top: 'Retour en haut ↑',
  },

  legal: {
    kicker: 'Informations légales',
    mentions: 'Mentions légales',
    privacyTab: 'Confidentialité',
    privacyTitle: 'Politique de confidentialité',
    tabsAria: 'Pages légales',
    back: 'Retour au site',
    home: 'Retour à l’accueil',
    updated: 'Dernière mise à jour',
    frOnly: '',
  },

  backTop: { aria: 'Retour en haut de la page' },
  wa: {
    close: 'Fermer', t: 'Besoin d’aide ?', s: 'Écrivez-nous sur WhatsApp, nous répondons rapidement.',
    aria: 'Discuter avec nous sur WhatsApp', msg: 'Bonjour Deep Mind Technologie, je vous contacte depuis votre site.',
  },
};

export type Dict = typeof FR;
