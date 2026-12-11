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
    visit: 'Visiter le site ↗',
    logoAlt: 'Logo',
    items: [
      { category: 'Restauration · Commande en ligne', tagline: 'Formules, panier, livraison et retrait sur place', text: 'Menu digital et prise de commande en ligne, avec espace d’administration.' },
      { category: 'Clinique & pharmacie vétérinaire', tagline: 'Consultations · Ordonnances · Stocks · Caisse', text: 'Plateforme de gestion complète pour cabinets vétérinaires, avec espace sécurisé.' },
      { category: 'Site institutionnel · Entreprise TIC', tagline: 'Digitalisation · IA · Cybersécurité · IoT', text: 'Site bilingue FR/EN : services, réalisations, partenaires, contact et carte d’accès.' },
    ],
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
