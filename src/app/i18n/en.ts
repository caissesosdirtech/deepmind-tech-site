// Site texts in ENGLISH. Must keep exactly the same structure as fr.ts.
import { Dict } from './fr';

export const EN: Dict = {
  meta: {
    title: 'Deep Mind Technologie — Digital solutions & IT training in Senegal',
    description: 'Deep Mind Technologie supports businesses in Senegal: web and mobile apps, custom software, multimedia design, IT training and maintenance.',
  },
  location: 'Senegal',

  nav: {
    links: { accueil: 'Home', apropos: 'About', services: 'Services', formations: 'Training', realisations: 'Our work', faq: 'FAQ', contact: 'Contact' },
    topAgency: 'Digital agency',
    topWa: 'Available on WhatsApp',
    home: 'Deep Mind Technologie, home',
    callUs: 'Call us',
    callAria: 'Call',
    quote: 'Get a quote',
    menu: 'Menu',
    megaAria: 'Our services',
    megaK: 'Got a project in mind?',
    megaT: 'Let’s talk and get a tailored proposal.',
    megaBtn: 'Book a meeting',
    megaWa: 'or message us on WhatsApp ↗',
    langAria: 'Choose language',
  },

  hero: {
    alt: 'Deep Mind Technologie — Innovate, Develop, Transform',
    motto: 'Innovate · Develop · Transform',
    eyebrow: 'Digital agency in Senegal',
    h1: 'Digital solutions & IT training for your business',
    lead: 'Web and mobile apps, management software, multimedia design and training: Deep Mind Technologie supports you from idea to launch.',
    cta1: 'Explore our services',
    cta2: 'Our work',
  },

  form: {
    title: 'Book a meeting',
    sub: 'Tell us what you need and we’ll get back to you quickly.',
    honeypot: 'Do not fill in',
    name: 'Full name *',
    email: 'Email',
    phone: 'Phone / WhatsApp',
    topic: 'Service needed',
    message: 'Your message *',
    errName: 'Please enter your name.',
    errEmail: 'Invalid email address.',
    errContact: 'Please provide at least an email or a phone number.',
    errMessage: 'A few more words please (10 characters minimum).',
    submit: 'Send my request',
    sending: 'Sending…',
    failText: 'Your message could not be sent. Send the same message in one click:',
    viaWa: 'Via WhatsApp',
    viaEmail: 'Via email',
    orWa: 'or message us directly on WhatsApp',
    consent: 'By sending this form, you agree that your information may be used to contact you back.',
    privacy: 'Privacy policy',
    thanks: 'Thank you',
    doneText: 'Your request has been sent. We’ll get back to you very soon.',
    urgent: 'Urgent? Call us at',
    again: 'Send another request',
    topics: ['Website or web app', 'Mobile app', 'Custom software', 'Multimedia design', 'IT training', 'Maintenance', 'Other'],
    msgHello: 'Hello Deep Mind Technologie,',
    msgName: 'Name', msgPhone: 'Phone', msgEmail: 'Email', msgTopic: 'Service',
    mailSubject: 'Meeting request',
  },

  about: {
    chips: ['Digital solutions & software', 'Apps', 'Data & dashboards'],
    codeHello: 'Hello!', codeSite: 'My first website', codeTag: 'Training · Web development',
    badge: ['areas of', 'expertise'],
    kicker: 'About us',
    h2: 'We help businesses succeed in the digital world.',
    lead: 'Deep Mind Technologie supports companies and professionals in Senegal through their digital transformation: we build efficient, intuitive, tailored tools, and we train your teams to use them.',
    points: ['Web apps & e-commerce', 'Android & iOS mobile apps', 'Custom management software', 'Multimedia design', 'IT & office training', 'Maintenance & support'],
    btn: 'See our services',
  },

  services: {
    kicker: 'Our services',
    h2: 'Digital solutions for every need',
    lead: 'From your website to training your teams, we cover your entire digital transformation.',
    items: [
      { title: 'Web applications', text: 'Showcase websites, e-commerce and full-stack management systems.', tags: 'Showcase · E-commerce · ERP' },
      { title: 'Mobile applications', text: 'Android and iOS apps, native or cross-platform.', tags: 'Android · iOS · Stores' },
      { title: 'Custom development', text: 'Tools built around your business processes.', tags: 'Analysis · Automation · API' },
      { title: 'Digital & cloud solutions', text: 'Hosting, domain names and deployment.', tags: 'Hosting · Deployment' },
      { title: 'Support & maintenance', text: 'Monitoring, upgrades and security for your solutions and equipment.', tags: 'Fixes · Security · IT fleet' },
      { title: 'Multimedia design', text: 'Logos, posters, visuals and videos for your communication.', tags: 'Branding · Print · Video' },
      { title: 'IT training', text: 'Introduction to IT, maintenance, office tools and web development.', tags: 'Basics · Office · Web' },
    ],
    ctaT: 'A specific need?',
    ctaS: 'Let’s talk about your project and find the right solution.',
    ctaGo: 'Contact us →',
  },

  process: {
    kicker: 'Our approach',
    h2: 'Our method, built around our clients',
    steps: [
      { title: 'Listening & analysis', text: 'We understand your business, your goals and your constraints.' },
      { title: 'Concept & design', text: 'Mock-ups approved with you before writing a single line of code.' },
      { title: 'Development', text: 'Step-by-step delivery so you can follow progress continuously.' },
      { title: 'Launch & follow-up', text: 'Go-live, training for your teams and maintenance.' },
    ],
    cta: 'Request a quote',
  },

  callout: { k: 'A project? A question?', t: 'Call us or message us on WhatsApp', btn: 'Let’s talk' },
  stats: ['Projects online', 'Areas of expertise', 'Training modules'],

  formations: {
    kicker: 'Training',
    h2: 'Training to make your teams self-sufficient',
    lead: 'Hands-on introductory courses, for beginners and for those who want to go further, for companies or individuals.',
    btn: 'Sign up for a course',
    sessionsKicker: 'Schedule',
    sessionsTitle: 'Upcoming sessions',
    sessionsEmpty: 'Dates for upcoming sessions are shared on request, for groups or one-to-one training. Contact us to find out the next slot or to organise a session at your organisation.',
    notify: 'Get notified of upcoming dates',
    enroll: 'Sign up',
    seats: 'seats',
    waEnroll: 'Hello Deep Mind Technologie, I would like to sign up for the course',
    waNotify: 'Hello Deep Mind Technologie, I would like to be informed about upcoming training sessions.',
    items: [
      { title: 'Introduction to IT', text: 'Computers, the internet, email and online tools: the basics to feel at ease.' },
      { title: 'Computer maintenance', text: 'Diagnose, maintain and repair your computers and network.' },
      { title: 'Office tools', text: 'Word processing, spreadsheets and presentations for everyday work.' },
      { title: 'Web development', text: 'HTML, CSS, JavaScript: build and publish your first website.' },
    ],
  },

  projects: {
    kicker: 'Our work',
    h2: 'Recently launched projects, live online',
    lead: 'Web apps, management software and corporate websites: every project is built around our clients’ business and used every day.',
    visit: 'Visit website ↗',
    visitBtn: 'Visit website',
    logoAlt: 'Logo',
    featuresTitle: 'Key features',
    moreK: 'And more than 10 projects online',
    moreT: 'Have a similar project in mind?',
    moreS: 'Tell us what you need: we’ll show you examples tailored to your industry.',
    moreBtn: 'Start my project',
    items: [
      { type: 'Web application', category: 'Restaurant · Online ordering', tagline: 'Meal deals, cart, delivery and pickup', text: 'A complete digital menu that lets customers order in a few clicks, for delivery or pickup, while the restaurant manages everything from its admin dashboard.',
        features: ['Digital menu and meal deals', 'Cart and online ordering', 'Delivery or pickup', 'Admin dashboard'] },
      { type: 'Management software', category: 'Veterinary clinic & pharmacy', tagline: 'Consultations · Prescriptions · Stock · Checkout', text: 'A custom management platform that brings the daily work of a veterinary practice together in one simple, secure workspace.',
        features: ['Consultation tracking', 'Prescriptions', 'Medicine stock', 'Checkout and secure area'] },
      { type: 'Corporate website', category: 'Corporate website · IT company', tagline: 'Digitalisation · AI · Cybersecurity · IoT', text: 'A modern, bilingual corporate website that showcases an IT company’s expertise and makes it easy for clients and partners to get in touch.',
        features: ['Bilingual FR / EN website', 'Services showcase', 'Projects and partners', 'Contact form and map'] },
    ],
  },

  training: {
    "ui": {
      "kicker": "Training programme",
      "seeProgram": "See the programme",
      "back": "Back to site",
      "facts": {
        "level": "Level",
        "prereq": "Prerequisites",
        "format": "Format",
        "duration": "Duration",
        "price": "Price"
      },
      "audienceTitle": "Who is it for?",
      "goalsTitle": "By the end of the course, you will be able to…",
      "programTitle": "The programme in 6 modules",
      "methodTitle": "How we teach",
      "methods": [
        {
          "t": "100% hands-on",
          "s": "Every topic is practised straight away on a computer, with real-life exercises."
        },
        {
          "t": "At your own pace",
          "s": "Small groups or one-to-one lessons: the trainer adapts to each person’s level."
        },
        {
          "t": "Handouts included",
          "s": "Summary sheets to keep, so you can repeat the steps after the course."
        }
      ],
      "evalTitle": "Assessment",
      "ctaT": "Ready to get started?",
      "ctaS": "Sign up or request a session for your team: we’ll share the upcoming dates with you.",
      "ctaWa": "Sign up on WhatsApp",
      "ctaQuote": "Session for my company",
      "othersTitle": "Our other courses",
      "othersAria": "Courses",
      "modulesCount": "6-module programme",
      "modulesAria": "Open the modules of",
      "formatV": "Group or one-to-one, for companies or individuals"
    },
    "items": [
      {
        "title": "Introduction to IT",
        "subtitle": "Get started with computers, the internet and everyday digital tools.",
        "levelV": "Beginner",
        "prereqV": "None — able to read and write",
        "audience": [
          "Complete computer beginners",
          "Shop owners and entrepreneurs",
          "Administrative staff and employees",
          "Students and young job seekers",
          "Parents and seniors",
          "Anyone who wants to become more independent"
        ],
        "goals": [
          "Use a computer and Windows with confidence",
          "Organise and easily find your files and folders",
          "Find reliable information on the internet",
          "Create and use an email address, with attachments",
          "Share documents and join a video call",
          "Adopt good online security habits"
        ],
        "modules": [
          {
            "title": "Discovering the computer",
            "points": [
              "The parts of a computer: tower, screen, keyboard, mouse",
              "Switching on, off and restarting properly",
              "Connecting and using a printer or a USB drive",
              "Hands-on mouse and keyboard exercises"
            ]
          },
          {
            "title": "Windows and file management",
            "points": [
              "The desktop, Start menu and windows",
              "File Explorer: create, rename, move, delete",
              "Organising folders and using the Recycle Bin",
              "Copying files to and from a USB drive"
            ]
          },
          {
            "title": "The internet and finding information",
            "points": [
              "The web browser and website addresses",
              "Searching effectively with the right keywords",
              "Saving favourite sites and downloading files",
              "Spotting reliable information and avoiding fake news"
            ]
          },
          {
            "title": "Email",
            "points": [
              "Creating an email address (Gmail)",
              "Writing, replying to and forwarding messages",
              "Sending and opening attachments",
              "Managing contacts and organising your inbox"
            ]
          },
          {
            "title": "Everyday digital tools",
            "points": [
              "Connecting your smartphone to your computer",
              "Using WhatsApp Web to communicate",
              "Sharing documents with Google Drive",
              "Joining an online meeting (Google Meet, Zoom)"
            ]
          },
          {
            "title": "Security and good practice",
            "points": [
              "Creating and remembering strong passwords",
              "Recognising scams and fake messages",
              "Updates, antivirus and backing up your data",
              "Protecting your privacy and personal information"
            ]
          }
        ],
        "evalText": "Practical exercises throughout the course and a final hands-on scenario to check what you have learned.",
        "waMsg": "Hello Deep Mind Technologie, I would like to sign up for the “Introduction to IT” course."
      },
      {
        "title": "Computer maintenance",
        "subtitle": "Diagnose, maintain and repair computers and small networks.",
        "levelV": "Beginner to intermediate",
        "prereqV": "Able to use a computer (or completed Introduction to IT)",
        "audience": [
          "Junior technicians",
          "IT managers in small businesses",
          "Support and helpdesk staff",
          "Computer science students",
          "Cybercafé and office service managers",
          "Enthusiasts who want to fix their own machines"
        ],
        "goals": [
          "Identify computer components and what they do",
          "Install and configure Windows, drivers and software",
          "Diagnose and fix the most common faults",
          "Maintain and protect a computer against viruses",
          "Back up and restore data safely",
          "Set up and troubleshoot a small network and Wi-Fi"
        ],
        "modules": [
          {
            "title": "Computer architecture",
            "points": [
              "Motherboard, processor, RAM, power supply",
              "Storage: hard drives (HDD) and SSDs",
              "Peripherals and connectors",
              "Safely taking apart and reassembling a computer"
            ]
          },
          {
            "title": "Installing the system",
            "points": [
              "Creating a USB installation drive",
              "Installing Windows and drivers",
              "Partitioning and formatting a drive",
              "Installing and configuring essential software"
            ]
          },
          {
            "title": "Diagnosis and repair",
            "points": [
              "Step-by-step diagnostic method",
              "Boot failures and blue screens",
              "Slowdowns, overheating and unusual noises",
              "Using diagnostic tools"
            ]
          },
          {
            "title": "Maintenance and security",
            "points": [
              "Physical and software cleaning of a computer",
              "Antivirus and malware removal",
              "Updates and performance tuning",
              "User accounts and access rights"
            ]
          },
          {
            "title": "Backup and recovery",
            "points": [
              "Backup strategies: external drive and cloud",
              "System restore points",
              "Recovering deleted files",
              "Cloning a drive and migrating to an SSD"
            ]
          },
          {
            "title": "Networks and the internet",
            "points": [
              "Basics: IP address, router, Wi-Fi",
              "Configuring a router and connection sharing",
              "Sharing a printer and folders",
              "Solving connection problems"
            ]
          }
        ],
        "evalText": "Hands-on work on real computers and fault cases to solve at the end of the course.",
        "waMsg": "Hello Deep Mind Technologie, I would like to sign up for the “Computer maintenance” course."
      },
      {
        "title": "Office tools",
        "subtitle": "Master Word, Excel and PowerPoint to work more efficiently.",
        "levelV": "Beginner to intermediate",
        "prereqV": "Able to use a computer and a mouse",
        "audience": [
          "Secretaries and assistants",
          "Office employees",
          "Managers and accountants",
          "Teachers and trainers",
          "Students",
          "Entrepreneurs and shop owners"
        ],
        "goals": [
          "Write and format professional documents",
          "Create letters, reports and a CV",
          "Build spreadsheets with formulas",
          "Analyse data with sorting, filters and charts",
          "Design clear, attractive presentations",
          "Print, export to PDF and share your documents"
        ],
        "modules": [
          {
            "title": "Word processing (Word): the basics",
            "points": [
              "Typing, selecting and correcting text",
              "Formatting characters and paragraphs",
              "Lists, tabs and alignment",
              "Saving, printing and exporting to PDF"
            ]
          },
          {
            "title": "Word: professional documents",
            "points": [
              "Letters and templates",
              "Tables and images in a document",
              "Headers, footers and page numbers",
              "Styles and an automatic table of contents"
            ]
          },
          {
            "title": "Spreadsheets (Excel): the basics",
            "points": [
              "Workbooks, sheets and cells",
              "Entering and formatting data",
              "Simple formulas: sum, average, percentage",
              "Page layout and printing a table"
            ]
          },
          {
            "title": "Excel: calculations and analysis",
            "points": [
              "Relative and absolute references",
              "IF, COUNTIF and VLOOKUP functions",
              "Sorting, filters and conditional formatting",
              "Creating clear charts"
            ]
          },
          {
            "title": "Presentations (PowerPoint)",
            "points": [
              "Creating slides and choosing a theme",
              "Text, images, shapes and tables",
              "Transitions and animations",
              "Presenting effectively to an audience"
            ]
          },
          {
            "title": "Office tools in daily work",
            "points": [
              "Organising and naming your documents",
              "Working online: Google Docs, Sheets and OneDrive",
              "Sharing and collaborating on the same document",
              "Time-saving keyboard shortcuts"
            ]
          }
        ],
        "evalText": "Real-life documents (letter, tracking spreadsheet, presentation) assessed at the end of the course.",
        "waMsg": "Hello Deep Mind Technologie, I would like to sign up for the “Office tools” course."
      },
      {
        "title": "Web development",
        "subtitle": "Build and publish your first website with HTML, CSS and JavaScript.",
        "levelV": "Beginner",
        "prereqV": "Comfortable with computers and the internet",
        "audience": [
          "Students and recent graduates",
          "People changing careers",
          "Entrepreneurs who want their own website",
          "Designers and creatives",
          "Teachers",
          "Anyone curious to learn to code"
        ],
        "goals": [
          "Understand how a website works",
          "Structure pages with HTML",
          "Style a mobile-friendly website with CSS",
          "Add interactivity with JavaScript",
          "Use developer tools (VS Code, Git)",
          "Publish your website online"
        ],
        "modules": [
          {
            "title": "Understanding the web",
            "points": [
              "Browser, server and domain name",
              "Installing and using VS Code",
              "Organising a project’s files",
              "The browser’s developer tools"
            ]
          },
          {
            "title": "HTML: structure",
            "points": [
              "Tags and page structure",
              "Headings, text, lists, links and images",
              "Building forms",
              "Good practice and accessibility"
            ]
          },
          {
            "title": "CSS: styling",
            "points": [
              "Selectors, colours and fonts",
              "The box model: margins and spacing",
              "Layouts with Flexbox and Grid",
              "Making your site mobile-friendly (responsive)"
            ]
          },
          {
            "title": "JavaScript: interactivity",
            "points": [
              "Variables, conditions, loops and functions",
              "Changing the page with the DOM",
              "Reacting to clicks and forms",
              "Building a small interactive project"
            ]
          },
          {
            "title": "Developer tools",
            "points": [
              "Versioning code with Git and GitHub",
              "Organising and commenting your code",
              "Finding help and reading documentation",
              "Discovering frameworks: Angular, React"
            ]
          },
          {
            "title": "Final project and going live",
            "points": [
              "Designing your own showcase website",
              "Building the design step by step",
              "Publishing for free (Netlify, GitHub Pages)",
              "Search engine basics (SEO)"
            ]
          }
        ],
        "evalText": "Final project: each participant builds and publishes their own website.",
        "waMsg": "Hello Deep Mind Technologie, I would like to sign up for the “Web development” course."
      }
    ]
  },

  testimonials: {
    kicker: 'Testimonials',
    h2: 'What our clients say about us',
    draft: 'Draft — to be approved by the client',
    visit: 'See the project ↗',
    items: [
      'We are very happy with the overall result. Deep Mind Technologie turned our identity into a modern, clear, bilingual corporate website that presents our activities exactly the way we wanted. A team that listens and gives good advice.',
      'Our clinic is better organised every day: consultations, prescriptions, medicine stock and checkout are now in a single tool that the whole team finds easy to use. We recommend Deep Mind Technologie without hesitation.',
      'With our digital menu, customers order in just a few clicks, for delivery or pickup, and we track everything from the admin dashboard. The website is beautiful, fast and truly reflects who we are. Thanks to the whole Deep Mind Technologie team!',
    ],
  },

  clients: {
    kicker: 'They trusted us',
    h2: 'Organisations moving forward with us.',
    visit: 'visit',
    subs: ['Restaurant', 'Veterinary clinic', 'Technologies'],
  },

  faq: {
    kicker: 'Frequently asked questions',
    h2: 'Got questions? We have answers.',
    lead: 'Can’t find your answer? Write to us, we reply quickly.',
    btn: 'Ask a question',
    items: [
      { q: 'How much does a website or an app cost?', a: 'Every project is different: the price depends on the features, number of pages, design and timeline. After a first conversation to understand your needs, we send you a free, detailed quote.' },
      { q: 'How long will my project take?', a: 'Timelines depend on the size of the project. The schedule is set in the quote, and we deliver step by step: you follow progress and approve each part as we go.' },
      { q: 'Do you handle hosting and the domain name?', a: 'Yes. We can take care of hosting, the domain name and putting your website or app online, so you have nothing technical to manage.' },
      { q: 'Do you provide maintenance after delivery?', a: 'Yes. We offer follow-up after launch: updates, fixes, security, backups and new features as your business grows.' },
      { q: 'Do you build Android and iOS mobile apps?', a: 'Yes, we build Android and iOS apps, native or cross-platform, and we can support you all the way to publishing them on the stores.' },
      { q: 'Can you improve or rebuild an existing website?', a: 'Yes. We review your current website and suggest a complete redesign or targeted improvements: design, speed, mobile display, new features.' },
      { q: 'How do your training courses work?', a: 'Our introductory courses (IT basics, computer maintenance, office tools, web development) are hands-on and adapted to each participant’s level. They are available for companies or individuals: contact us for upcoming sessions.' },
      { q: 'How do I start a project with you?', a: 'Fill in the “Book a meeting” form, call us or message us on WhatsApp. We discuss your needs, then send you a tailored proposal.' },
    ],
  },

  footer: {
    about: 'Deep Mind Technologie supports companies and professionals in Senegal through their digital transformation: development, multimedia and training.',
    services: 'Our services',
    links: 'Useful links',
    contact: 'Contact',
    phone: 'Phone', wa: 'WhatsApp', waLink: 'Message us on WhatsApp', email: 'Email', locationLabel: 'Location',
    rights: 'All rights reserved.',
    legalAria: 'Legal information',
    mentions: 'Legal notice',
    privacy: 'Privacy policy',
    top: 'Back to top ↑',
  },

  legal: {
    kicker: 'Legal information',
    mentions: 'Legal notice',
    privacyTab: 'Privacy',
    privacyTitle: 'Privacy policy',
    tabsAria: 'Legal pages',
    back: 'Back to site',
    home: 'Back to home',
    updated: 'Last updated',
    frOnly: 'This legal information is published in French, which is the authoritative version under Senegalese law.',
  },

  backTop: { aria: 'Back to top of page' },
  wa: {
    close: 'Close', t: 'Need help?', s: 'Message us on WhatsApp, we reply quickly.',
    aria: 'Chat with us on WhatsApp', msg: 'Hello Deep Mind Technologie, I’m contacting you from your website.',
  },
};
