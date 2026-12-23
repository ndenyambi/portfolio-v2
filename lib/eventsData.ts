export interface PortfolioEvent {
  id: string;
  category: 'research' | 'mentorship' | 'interviews' | 'jury';
  date: string;
  /** ISO date (YYYY-MM-DD) used purely for sorting events latest-first. */
  dateSort: string;
  title: {
    en: string;
    fr: string;
  };
  subtitle?: {
    en: string;
    fr: string;
  };
  summary: {
    en: string;
    fr: string;
  };
  fullWriteUp: {
    en: string;
    fr: string;
  };
  tools?: string[];
  links?: {
    label: string;
    url: string;
    type: 'linkedin' | 'github' | 'live' | 'tiktok' | 'website';
  }[];
  media?: {
    type: 'image' | 'video' | 'pdf' | 'pptx' | 'linkedin-embed';
    url: string;
    caption: {
      en: string;
      fr: string;
    };
    alt: {
      en: string;
      fr: string;
    };
  }[];
  featuredImage?: string;
  references?: {
    name: string;
    role: string;
    contact?: string;
    socials?: { label: string; url: string }[];
  }[];
}

const rawPortfolioEvents = [
  {
    id: 'mtech-defence',
    category: 'research',
    date: 'July 29, 2026',
    dateSort: '2026-07-29',
    title: {
      en: 'Defence of Master of Technology (MTech) in Software Engineering - University of Buea',
      fr: 'Soutenance de Master of Technology (MTech) en Génie Logiciel - Université de Buea',
    },
    subtitle: {
      en: 'Defended with the Highest Distinction at College of Technology (COT)',
      fr: 'Soutenu avec la Plus Haute Distinction au College of Technology (COT)',
    },
    summary: {
      en: 'Nfor Nde Nyambi successfully defended his Master thesis titled "The Design and Implementation of an AI-Powered CRM Integration Chatbot, Interaction and Personalized Recommendation Engines", earning the highest grade.',
      fr: 'Nfor Nde Nyambi a soutenu avec succès sa thèse de Master intitulée "Conception et mise en œuvre d\'une intégration CRM propulsée par l\'IA avec Chatbot et moteurs de recommandation personnalisés", obtenant la plus haute mention.',
    },
    fullWriteUp: {
      en: `Wednesday, 29 July 2026, marked the close of one of the most demanding chapters of Nfor Nde Nyambi's academic journey. At the College of Technology (COT), University of Buea, he formally defended his Master of Technology (MTech) in Software Engineering before an academic jury, and walked away with the highest possible grade the programme awards.

Research Topic:

"The Design and Implementation of an AI-Powered CRM Integration Chatbot, Interaction and Personalized Recommendation Engines."

What the Research Set Out to Solve:

The thesis addressed a problem familiar to any organization managing large volumes of customer or student relationships: how to combine a traditional CRM workflow with real-time conversational support and recommendations that actually reflect each user's history, rather than generic, one-size-fits-all suggestions. Nfor's research proposed an architecture where a chatbot is not bolted onto a CRM as an afterthought, but integrated directly into its data layer, so every interaction the system handles can inform the recommendations it generates next.

From Research to a Working System:

Over several months, the work moved through architectural design, full-stack implementation, iterative testing, machine learning integration, and performance benchmarking. The result was EduPulse, a production-grade platform built on Next.js and TypeScript for the frontend and API layer, Prisma ORM over MySQL for structured data, and Python-driven machine learning models handling the recommendation and chatbot-routing logic. EduPulse was designed to manage the full lifecycle of an academic CRM: student directories, financial clearance tracking, marketing campaigns and notifications, an automated support and ticketing system, and a resource repository, all wired into a single AI-assisted interface.

The Defense:

Before the jury, Nfor presented and justified each architectural decision, from database schema design to how the recommendation engine weighs signals to personalize its output, and fielded detailed technical questioning on the system's design trade-offs. The jury's assessment reflected the depth of the implementation: the highest possible grade awarded under the MTech programme.

Beyond the Grade:

For Nfor, the defense capped a period defined by late nights, difficult debugging sessions, and a great deal of revision, alongside consistent support from supervisors, lecturers, and peers at the University of Buea. The full 60+ page thesis document and the presentation slides used during the defense are available below for anyone who wants to go deeper into the system's architecture, methodology, or evaluation results.`,
      fr: `Le mercredi 29 juillet 2026 a marqué la fin de l'un des chapitres les plus exigeants du parcours académique de Nfor Nde Nyambi. Au College of Technology (COT) de l'Université de Buea, il a formellement soutenu son Master of Technology (MTech) en Génie Logiciel devant un jury académique, et en est ressorti avec la plus haute mention que décerne le programme.

Sujet de Recherche :

« Conception et mise en œuvre d'une intégration CRM propulsée par l'IA avec Chatbot, interactions et moteurs de recommandation personnalisés. »

Le Problème Adressé :

La thèse s'attaquait à un défi bien connu de toute organisation gérant un grand volume de relations clients ou étudiants : comment combiner un flux de travail CRM classique avec un support conversationnel en temps réel et des recommandations qui reflètent réellement l'historique de chaque utilisateur, plutôt que des suggestions génériques. La recherche de Nfor proposait une architecture où le chatbot n'est pas ajouté après coup au CRM, mais intégré directement à sa couche de données, afin que chaque interaction traitée par le système alimente les recommandations suivantes.

De la Recherche à un Système Fonctionnel :

Sur plusieurs mois, le travail a traversé les étapes de conception architecturale, d'implémentation full-stack, de tests itératifs, d'intégration du machine learning et d'analyse des performances. Le résultat est EduPulse, une plateforme de qualité production construite avec Next.js et TypeScript pour le frontend et la couche API, Prisma ORM sur MySQL pour les données structurées, et des modèles de machine learning en Python pour la logique de recommandation et de routage du chatbot. EduPulse a été conçu pour gérer l'ensemble du cycle de vie d'un CRM académique : annuaires étudiants, suivi des quitus financiers, campagnes marketing et notifications, système de support et de tickets automatisé, ainsi qu'un dépôt de ressources, le tout relié à une interface unique assistée par IA.

La Soutenance :

Devant le jury, Nfor a présenté et justifié chaque choix architectural, du schéma de base de données à la manière dont le moteur de recommandation pondère les signaux pour personnaliser ses résultats, et a répondu à des questions techniques approfondies sur les compromis de conception du système. L'évaluation du jury a reflété la profondeur de cette implémentation : la plus haute mention possible dans le cadre du programme MTech.

Au-delà de la Note :

Pour Nfor, cette soutenance a couronné une période marquée par des nuits tardives, des sessions de débogage difficiles et de nombreuses révisions, soutenue par l'accompagnement constant de ses superviseurs, enseignants et pairs à l'Université de Buea. Le document de thèse complet (plus de 60 pages) ainsi que les diapositives utilisées lors de la soutenance sont disponibles ci-dessous pour quiconque souhaite approfondir l'architecture, la méthodologie ou les résultats d'évaluation du système.`,
    },
    tools: ['Next.js', 'Tailwind CSS', 'TypeScript', 'MySQL', 'Prisma ORM', 'Python (Machine Learning)', 'AI Chatbot APIs'],
    featuredImage: '/media/mtech_defence/media/nde_mtech_defence.jpeg',
    links: [
      {
        label: 'linkedin_defense_post',
        url: 'https://www.linkedin.com/posts/nfor-nde_mtech-softwareengineering-artificialintelligence-activity-7489256579758804992-oiIw',
        type: 'linkedin',
      },
      {
        label: 'linkedin_video_post',
        url: 'https://www.linkedin.com/posts/nfor-nde_mtech-softwareengineering-artificialintelligence-activity-7489255247165440000-eG5O',
        type: 'linkedin',
      },
      {
        label: 'edupulse_live',
        url: 'https://edupulse-umber.vercel.app',
        type: 'live',
      },
      {
        label: 'edupulse_github',
        url: 'https://github.com/nfor-nde/EduPulse',
        type: 'github',
      },
    ],
    media: [
      {
        type: 'pdf',
        url: '/media/mtech_defence/media/MTech_Thesis.pdf',
        caption: {
          en: 'Complete MTech Thesis Document - Nfor Nde Nyambi',
          fr: 'Document complet de thèse MTech - Nfor Nde Nyambi',
        },
        alt: {
          en: 'MTech Thesis PDF by Nfor Nde Nyambi',
          fr: 'Document PDF de thèse MTech de Nfor Nde Nyambi',
        },
      },
      {
        type: 'pptx',
        url: '/media/mtech_defence/media/MTech_Thesis_Presentation.pptx',
        caption: {
          en: 'MTech Thesis Defense Presentation Slides',
          fr: 'Diapositives de présentation de soutien MTech',
        },
        alt: {
          en: 'MTech Presentation Slides by Nfor Nde Nyambi',
          fr: 'Diapositives de présentation MTech de Nfor Nde Nyambi',
        },
      },
      {
        type: 'image',
        url: '/media/mtech_defence/media/nde_mtech_defence.jpeg',
        caption: {
          en: 'Nfor Nde Nyambi presenting MTech thesis at University of Buea',
          fr: 'Nfor Nde Nyambi soutenant sa thèse de MTech à l\'Université de Buea',
        },
        alt: {
          en: 'Nfor Nde Nyambi at his MTech defense',
          fr: 'Nfor Nde Nyambi lors de sa soutenance de MTech',
        },
      },
      {
        type: 'image',
        url: '/media/mtech_defence/media/Nde_presenting.jpeg',
        caption: {
          en: 'Nfor Nde Nyambi demonstrating system architecture to jury',
          fr: 'Nfor Nde Nyambi démontrant l\'architecture du système au jury',
        },
        alt: {
          en: 'Nfor Nde Nyambi presenting his system architecture',
          fr: 'Nfor Nde Nyambi présentant l\'architecture de son système',
        },
      },
      {
        type: 'image',
        url: '/media/mtech_defence/media/Nde_with_jury.jpeg',
        caption: {
          en: 'Nfor Nde Nyambi with academic jury members after defense',
          fr: 'Nfor Nde Nyambi avec les membres du jury après la soutenance',
        },
        alt: {
          en: 'Nfor Nde Nyambi with the academic jury panel',
          fr: 'Nfor Nde Nyambi avec le jury académique',
        },
      },
      {
        type: 'image',
        url: '/media/mtech_defence/media/Nde_greeting_jury.jpeg',
        caption: {
          en: 'Nfor Nde Nyambi greeting the academic jury panel',
          fr: 'Nfor Nde Nyambi saluant le panel du jury académique',
        },
        alt: {
          en: 'Nfor Nde Nyambi greeting the jury members',
          fr: 'Nfor Nde Nyambi saluant les membres du jury',
        },
      },
      {
        type: 'image',
        url: '/media/mtech_defence/media/Nde_greeting_jury_2.jpeg',
        caption: {
          en: 'Exchange with jury during defense Q&A session',
          fr: 'Échange avec le jury pendant la session de questions-réponses',
        },
        alt: {
          en: 'Nfor Nde Nyambi answering jury questions during defence',
          fr: 'Nfor Nde Nyambi répondant aux questions du jury lors de la soutenance',
        },
      },
      {
        type: 'image',
        url: '/media/mtech_defence/media/nde_with_thesis.jpeg',
        caption: {
          en: 'Nfor Nde Nyambi holding bound copy of MTech thesis',
          fr: 'Nfor Nde Nyambi tenant l\'exemplaire relié de sa thèse de MTech',
        },
        alt: {
          en: 'Nfor Nde Nyambi holding his printed MTech thesis book',
          fr: 'Nfor Nde Nyambi tenant son livre de thèse MTech imprimé',
        },
      },
      {
        type: 'image',
        url: '/media/mtech_defence/screenshots/home_with_chatbot.png',
        caption: {
          en: 'EduPulse Platform - Interactive AI Chatbot Interface',
          fr: 'Plateforme EduPulse - Interface Chatbot IA interactive',
        },
        alt: {
          en: 'EduPulse platform homepage with integrated AI chatbot',
          fr: 'Page d\'accueil de la plateforme EduPulse avec chatbot IA intégré',
        },
      },
      {
        type: 'image',
        url: '/media/mtech_defence/screenshots/crm_overview.png',
        caption: {
          en: 'EduPulse CRM Dashboard Overview',
          fr: 'Aperçu du tableau de bord CRM EduPulse',
        },
        alt: {
          en: 'EduPulse CRM dashboard interface',
          fr: 'Tableau de bord CRM de la plateforme EduPulse',
        },
      },
      {
        type: 'image',
        url: '/media/mtech_defence/screenshots/student_directory.png',
        caption: {
          en: 'EduPulse Student Directory Management Module',
          fr: 'Module de gestion de l\'annuaire étudiant EduPulse',
        },
        alt: {
          en: 'EduPulse student directory management screen',
          fr: 'Écran de gestion de l\'annuaire étudiant EduPulse',
        },
      },
      {
        type: 'image',
        url: '/media/mtech_defence/screenshots/finance_and_clearance.png',
        caption: {
          en: 'EduPulse Financial Clearance Verification Module',
          fr: 'Module de vérification des quitus financiers EduPulse',
        },
        alt: {
          en: 'EduPulse financial clearance tracking module',
          fr: 'Module de suivi des quitus financiers EduPulse',
        },
      },
      {
        type: 'image',
        url: '/media/mtech_defence/screenshots/campaign.png',
        caption: {
          en: 'EduPulse Marketing Campaign & Notification Module',
          fr: 'Module de campagne marketing et notifications EduPulse',
        },
        alt: {
          en: 'EduPulse marketing campaign module',
          fr: 'Module de campagnes marketing EduPulse',
        },
      },
      {
        type: 'image',
        url: '/media/mtech_defence/screenshots/support.png',
        caption: {
          en: 'EduPulse Automated Support & Ticket System',
          fr: 'Système de support automatisé et tickets EduPulse',
        },
        alt: {
          en: 'EduPulse automated support and ticketing system',
          fr: 'Système de support et tickets automatisé EduPulse',
        },
      },
      {
        type: 'image',
        url: '/media/mtech_defence/screenshots/resources.png',
        caption: {
          en: 'EduPulse Resource Distribution & Academic File Repository',
          fr: 'Dépôt de fichiers académiques et ressources EduPulse',
        },
        alt: {
          en: 'EduPulse resources repository page',
          fr: 'Page du dépôt de ressources EduPulse',
        },
      },
    ],
  },
  {
    id: 'odc-php-training',
    category: 'mentorship',
    date: 'August 4, 2026',
    dateSort: '2026-08-04',
    title: {
      en: 'Leading PHP & MySQL Backend Training at Orange Digital Center',
      fr: 'Formation de développement Backend PHP & MySQL au Centre Digital Orange',
    },
    subtitle: {
      en: 'Facilitated training session for software engineering interns at University of Buea ODC',
      fr: 'Session de formation facilitée pour stagiaires en génie logiciel à l\'ODC Université de Buea',
    },
    summary: {
      en: 'Nfor Nde Nyambi led a practical backend web development training session at the Orange Digital Center (ODC), guiding trainees to build and deploy a live PHP Authentication & Product Management System.',
      fr: 'Nfor Nde Nyambi a dirigé une formation pratique en développement backend au Centre Digital Orange (ODC), guidant les stagiaires dans la création et le déploiement d\'un système complet PHP & MySQL.',
    },
    fullWriteUp: {
      en: `On Tuesday, 4 August 2026, Nfor Nde Nyambi facilitated a hands-on backend web development training session at the Orange Digital Center (ODC), University of Buea, guiding a cohort of internship trainees through the fundamentals of PHP and MySQL.

Why a Project-Based Approach:

Rather than teaching backend concepts in the abstract, Nfor structured the entire session around a single, real application built from scratch during the workshop: a PHP Authentication & Product Management System. The goal was for trainees to see how the pieces of a backend, authentication, session handling, and data management, actually fit together in a working codebase, not just in slides.

What Trainees Built:

The session walked through designing a secure user authentication flow, including signup, login, and session-based route guards, followed by a dashboard displaying live inventory statistics. From there, trainees implemented full CRUD (create, read, update, delete) operations for a product catalog, complete with image uploads and client-side previews. Nfor also covered how to structure a maintainable PHP codebase by cleanly separating configuration, shared includes, and request handlers, a pattern that scales well beyond a single training exercise.

Live Deployment:

By the end of the session, the application wasn't just running locally; it was deployed to a live production server so trainees could see and use the finished product outside the classroom. The deployed app and its source code are both linked below.

Why It Matters:

For Nfor, sessions like this reinforce a belief that technical leadership isn't only about writing code, it's about breaking down complex systems clearly enough that others can build real, working software with confidence. The Orange Digital Center at the University of Buea, operated by Orange Cameroun, continues to be a recurring venue for this kind of practical, project-first mentorship.`,
      fr: `Le mardi 4 août 2026, Nfor Nde Nyambi a animé une session de formation pratique en développement backend au Centre Digital Orange (ODC) de l'Université de Buea, guidant un groupe de stagiaires à travers les fondamentaux de PHP et MySQL.

Une Approche par le Projet :

Plutôt que d'enseigner les concepts backend de façon abstraite, Nfor a structuré toute la session autour d'une application réelle construite de zéro pendant l'atelier : un système d'authentification et de gestion de produits en PHP. L'objectif était que les stagiaires voient concrètement comment les différentes briques d'un backend, authentification, gestion de session et gestion des données, s'assemblent dans une base de code fonctionnelle, et non seulement sur des diapositives.

Ce que les Stagiaires ont Construit :

La session a couvert la conception d'un flux d'authentification sécurisé (inscription, connexion, contrôle d'accès par session), suivi d'un tableau de bord affichant des statistiques d'inventaire en temps réel. Les stagiaires ont ensuite implémenté des opérations CRUD complètes (création, lecture, mise à jour, suppression) pour un catalogue de produits, avec téléversement d'images et prévisualisation côté client. Nfor a également montré comment structurer une base de code PHP maintenable en séparant clairement la configuration, les fichiers inclus partagés et les gestionnaires de requêtes, une architecture qui reste pertinente bien au-delà d'un simple exercice de formation.

Déploiement en Direct :

À la fin de la session, l'application ne tournait pas seulement en local : elle a été déployée sur un serveur de production afin que les stagiaires puissent voir et utiliser le produit fini en dehors de la salle de classe. L'application déployée et son code source sont tous deux accessibles ci-dessous.

Pourquoi Cela Compte :

Pour Nfor, ce type de session renforce une conviction : le leadership technique ne consiste pas seulement à écrire du code, mais à décomposer des systèmes complexes de façon suffisamment claire pour que d'autres puissent construire, avec confiance, des logiciels réellement fonctionnels. Le Centre Digital Orange de l'Université de Buea, opéré par Orange Cameroun, demeure un lieu récurrent pour ce type de mentorat pratique, centré sur le projet.`,
    },
    tools: ['PHP', 'MySQL', 'JavaScript', 'HTML5/CSS3', 'Web Hosting & Deployment'],
    featuredImage: '/images/covers/odc_php_cover.jpg',
    links: [
      {
        label: 'live_php_app',
        url: 'https://odc.ct.ws',
        type: 'live',
      },
      {
        label: 'github_code_repo',
        url: 'https://github.com/nfor-nde/odc-php',
        type: 'github',
      },
      {
        label: 'linkedin_event_post',
        url: 'https://www.linkedin.com/posts/nfor-nde_orangedigitalcenter-universityofbuea-php-activity-7490930254396588032-t6Gq',
        type: 'linkedin',
      },
    ],
    media: [
      {
        type: 'image',
        url: '/media/odc_php/media/1785976926313.jpeg',
        caption: {
          en: 'Nfor Nde Nyambi explaining backend architecture at ODC',
          fr: 'Nfor Nde Nyambi expliquant l\'architecture backend à l\'ODC',
        },
        alt: {
          en: 'Nfor Nde Nyambi teaching PHP at Orange Digital Center',
          fr: 'Nfor Nde Nyambi enseignant PHP à l\'Orange Digital Center',
        },
      },
      {
        type: 'image',
        url: '/media/odc_php/media/1785976922706.jpeg',
        caption: {
          en: 'Nfor Nde Nyambi conducting code review with trainees',
          fr: 'Nfor Nde Nyambi effectuant la revue de code avec les stagiaires',
        },
        alt: {
          en: 'Nfor Nde Nyambi conducting a code review at ODC',
          fr: 'Nfor Nde Nyambi effectuant une revue de code à l\'ODC',
        },
      },
      {
        type: 'image',
        url: '/media/odc_php/media/1785976922827.jpeg',
        caption: {
          en: 'ODC trainees collaborating on PHP database schema design',
          fr: 'Stagiaires ODC collaborant sur le schéma de base de données PHP',
        },
        alt: {
          en: 'ODC trainees during a database schema workshop',
          fr: 'Stagiaires ODC lors d\'un atelier sur les schémas de base de données',
        },
      },
      {
        type: 'image',
        url: '/media/odc_php/media/1785976923131.jpeg',
        caption: {
          en: 'Hands-on debugging session during ODC training',
          fr: 'Session de débogage pratique pendant la formation ODC',
        },
        alt: {
          en: 'Debugging session during the PHP training program',
          fr: 'Session de débogage lors de la formation PHP',
        },
      },
      {
        type: 'image',
        url: '/media/odc_php/media/1785976923998.jpeg',
        caption: {
          en: 'Demonstrating session security & authentication flow',
          fr: 'Démonstration de la sécurité de session et d\'authentification',
        },
        alt: {
          en: 'Nfor Nde Nyambi demonstrating PHP authentication',
          fr: 'Nfor Nde Nyambi démontrant l\'authentification PHP',
        },
      },
      {
        type: 'image',
        url: '/media/odc_php/media/1785976925593.jpeg',
        caption: {
          en: 'Trainees engaged during hands-on coding workshop',
          fr: 'Stagiaires attentifs pendant l\'atelier pratique de programmation',
        },
        alt: {
          en: 'ODC internship trainees building a PHP application',
          fr: 'Stagiaires ODC en train de développer une application PHP',
        },
      },
      {
        type: 'image',
        url: '/media/odc_php/media/1785976925903.jpeg',
        caption: {
          en: 'Live deployment walk-through on cloud hosting',
          fr: 'Présentation du déploiement en direct sur hébergement cloud',
        },
        alt: {
          en: 'Live PHP application deployment workshop at ODC',
          fr: 'Atelier de déploiement d\'application PHP en direct à l\'ODC',
        },
      },
      {
        type: 'image',
        url: '/media/odc_php/screenshots/home.jpeg',
        caption: {
          en: 'Deployed PHP Web App - Live Homepage',
          fr: 'Application Web PHP déployée - Page d\'accueil en direct',
        },
        alt: {
          en: 'Homepage of the PHP web application deployed by ODC trainees',
          fr: 'Page d\'accueil de l\'application PHP déployée par les stagiaires ODC',
        },
      },
      {
        type: 'image',
        url: '/media/odc_php/screenshots/login.jpeg',
        caption: {
          en: 'Deployed PHP Web App - User Login Interface',
          fr: 'Application Web PHP déployée - Interface de connexion',
        },
        alt: {
          en: 'Login page of the PHP application built during ODC training',
          fr: 'Page de connexion de l\'application PHP développée lors de la formation ODC',
        },
      },
      {
        type: 'image',
        url: '/media/odc_php/screenshots/signup.jpeg',
        caption: {
          en: 'Deployed PHP Web App - User Registration Page',
          fr: 'Application Web PHP déployée - Page d\'inscription',
        },
        alt: {
          en: 'Sign-up page of the PHP web application built during ODC training',
          fr: 'Page d\'inscription de l\'application PHP développée lors de la formation ODC',
        },
      },
      {
        type: 'image',
        url: '/media/odc_php/screenshots/dashboard.jpeg',
        caption: {
          en: 'Deployed PHP Web App - Admin Dashboard',
          fr: 'Application Web PHP déployée - Tableau de bord administration',
        },
        alt: {
          en: 'Dashboard of the PHP application developed by ODC trainees',
          fr: 'Tableau de bord de l\'application PHP développée par les stagiaires ODC',
        },
      },
      {
        type: 'image',
        url: '/media/odc_php/screenshots/products.jpeg',
        caption: {
          en: 'Deployed PHP Web App - Product Catalog Management',
          fr: 'Application Web PHP déployée - Gestion du catalogue de produits',
        },
        alt: {
          en: 'Product list page of the PHP application deployed during ODC training',
          fr: 'Page liste des produits de l\'application PHP déployée lors de la formation ODC',
        },
      },
    ],
  },
  {
    id: 'odc-internship-first-ever',
    category: 'mentorship',
    date: 'August 8, 2023',
    dateSort: '2023-08-08',
    title: {
      en: 'Co-Coordinating the 1st Ever Internship Program at Orange Digital Center',
      fr: 'Co-coordination de la toute 1ère promotion de stage au Centre Digital Orange',
    },
    subtitle: {
      en: '1-Month Intensive Full-Stack (MERN) Development Bootcamp for 20 Interns',
      fr: 'Bootcamp intensif Full-Stack MERN de 1 mois pour 20 stagiaires',
    },
    summary: {
      en: 'Nfor Nde Nyambi co-designed, coordinated, and led the first-ever full-stack software development internship hosted at ODC University of Buea, culminating in an official award of 80,000 XAF to top interns.',
      fr: 'Nfor Nde Nyambi a co-conçu, coordonné et dirigé le premier stage en développement logiciel full-stack hébergé à l\'ODC Université de Buea, récompensé par un prix de 80 000 XAF.',
    },
    fullWriteUp: {
      en: `On 8 August 2023, days after completing his BTech in Software Engineering, Nfor Nde Nyambi stood in front of 20 interns, university leadership, and three co-founders to launch something that had never existed at the University of Buea before: a structured, full-stack internship program hosted at the Orange Digital Center (ODC).

Building the Program from Scratch:

Rather than stepping directly into the job market, Nfor chose to co-design and co-coordinate a one-month intensive bootcamp centered on the MERN stack, MongoDB, Express, React, and Node.js, built from the ground up alongside three fellow colleagues. As one of the team leads, he supervised a cohort of interns through the complete product cycle: idea validation, project selection, and hands-on development of a working digital solution.

Mentorship Beyond the Codebase:

The program's scope extended past technical instruction. Nfor also mentored interns on professional CV writing and job-market readiness, preparing them not just to ship code, but to present themselves credibly to future employers, a detail that mattered given many were about to enter the tech job market for the first time.

Final Assessment and Recognition:

On the closing day, the cohort's work was evaluated by a panel led by Prof. Ekonde Sone Michael, PhD, then Director of the College of Technology, University of Buea, and now the university's Deputy Vice-Chancellor in charge of Teaching, Professionalization and ICT. The panel was impressed enough by the interns' output that an exceptional cash prize of 80,000 XAF was awarded in recognition of their work.

A First Test in Technical Leadership:

Looking back, Nfor describes this program as his first real test of managing people, timelines, and outcomes, not just writing code, and says it shaped how he has approached every engineering team he has led since. It also marked the very first internship cohort ever hosted at the ODC, University of Buea, a program that has continued to run in subsequent years.`,
      fr: `Le 8 août 2023, quelques jours après avoir achevé son BTech en Génie Logiciel, Nfor Nde Nyambi se tenait devant 20 stagiaires, la direction universitaire et trois co-fondateurs pour lancer un programme inédit à l'Université de Buea : un stage structuré en développement full-stack, hébergé au Centre Digital Orange (ODC).

Construire le Programme de Zéro :

Plutôt que de rejoindre immédiatement le marché du travail, Nfor a choisi de co-concevoir et de co-coordonner un bootcamp intensif d'un mois centré sur la stack MERN (MongoDB, Express, React, Node.js), bâti de A à Z avec trois autres collègues. En tant que l'un des responsables d'équipe, il a supervisé une cohorte de stagiaires à travers l'ensemble du cycle produit : validation d'idée, sélection de projet et développement pratique d'une solution numérique fonctionnelle.

Un Mentorat qui Dépasse le Code :

La portée du programme allait au-delà de l'enseignement technique. Nfor a également encadré les stagiaires sur la rédaction de CV professionnels et la préparation au marché de l'emploi, les préparant non seulement à livrer du code, mais à se présenter avec crédibilité auprès de futurs employeurs, un détail important puisque beaucoup s'apprêtaient à entrer pour la première fois dans le secteur technologique.

Évaluation Finale et Reconnaissance :

Le jour de clôture, le travail de la cohorte a été évalué par un panel présidé par le Prof. Ekonde Sone Michael, PhD, alors Directeur du College of Technology de l'Université de Buea, et aujourd'hui Vice-Chancelier Adjoint chargé de l'Enseignement, de la Professionnalisation et des TIC de l'université. Le panel a été suffisamment impressionné par le travail des stagiaires pour leur attribuer un prix exceptionnel de 80 000 XAF.

Un Premier Test de Leadership Technique :

Avec du recul, Nfor décrit ce programme comme son premier véritable test de gestion de personnes, de délais et de résultats, au-delà de la simple écriture de code, et affirme qu'il a façonné sa façon d'aborder chaque équipe d'ingénierie qu'il a dirigée depuis. Ce fut également la toute première cohorte de stage jamais organisée à l'ODC de l'Université de Buea, un programme qui s'est poursuivi les années suivantes.`,
    },
    tools: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Technical Leadership'],
    featuredImage: '/media/odc_final_internship_day/media/1786640034715.jpeg',
    links: [
      {
        label: 'linkedin_commemorative_post',
        url: 'https://www.linkedin.com/posts/nfor-nde_leadership-fullstackdevelopment-mernstack-activity-7493711453892517888-l-Zh',
        type: 'linkedin',
      },
    ],
    media: [
      {
        type: 'image',
        url: '/media/odc_final_internship_day/media/1786640034715.jpeg',
        caption: {
          en: 'Nfor Nde Nyambi presenting internship results to University Leadership',
          fr: 'Nfor Nde Nyambi présentant les résultats aux responsables universitaires',
        },
        alt: {
          en: 'Nfor Nde Nyambi with ODC and University of Buea leadership',
          fr: 'Nfor Nde Nyambi avec la direction de l\'ODC et de l\'Université de Buea',
        },
      },
      {
        type: 'image',
        url: '/media/odc_final_internship_day/media/1786640034645.jpeg',
        caption: {
          en: 'Coordinators & jury members assessing intern team presentations',
          fr: 'Coordinateurs et membres du jury évaluant les présentations des stagiaires',
        },
        alt: {
          en: 'Jury panel reviewing intern projects at the ODC final day',
          fr: 'Le jury évaluant les projets des stagiaires lors du dernier jour à l\'ODC',
        },
      },
      {
        type: 'image',
        url: '/media/odc_final_internship_day/media/1786640034802.jpeg',
        caption: {
          en: 'Group photo of interns and coordinators on final day',
          fr: 'Photo de groupe des stagiaires et encadrants le jour final',
        },
        alt: {
          en: 'Group photo of the ODC internship cohort on the final day',
          fr: 'Photo de groupe de la cohorte de stagiaires ODC lors du dernier jour',
        },
      },
      {
        type: 'image',
        url: '/media/odc_final_internship_day/media/1786640034859.jpeg',
        caption: {
          en: 'Interns receiving official certificates of completion',
          fr: 'Stagiaires recevant les attestations officielles de fin de stage',
        },
        alt: {
          en: 'Certificate presentation ceremony for ODC internship graduates',
          fr: 'Cérémonie de remise des certificats aux stagiaires diplômés de l\'ODC',
        },
      },
      {
        type: 'image',
        url: '/media/odc_final_internship_day/media/1786640034936.jpeg',
        caption: {
          en: 'Presentation of 80,000 XAF special cash award to outstanding interns',
          fr: 'Remise du prix spécial de 80 000 XAF aux stagiaires méritants',
        },
        alt: {
          en: 'Cash prize award presentation to outstanding ODC interns',
          fr: 'Remise des prix en espèces aux meilleurs stagiaires ODC',
        },
      },
      {
        type: 'image',
        url: '/media/odc_final_internship_day/media/1786640035699.jpeg',
        caption: {
          en: 'Nfor Nde Nyambi with co-coordinator and academic supervisor',
          fr: 'Nfor Nde Nyambi avec son co-coordinateur et le superviseur académique',
        },
        alt: {
          en: 'Nfor Nde Nyambi with his academic supervisors',
          fr: 'Nfor Nde Nyambi avec ses superviseurs académiques',
        },
      },
    ],
  },
  {
    id: 'crtv-techfusion-interview',
    category: 'interviews',
    date: 'April - June 2025',
    dateSort: '2025-06-30',
    title: {
      en: 'TechFusion Broadcast Interview on CRTV with Nfor Nde Nyambi of NdeTek',
      fr: 'Interview TV sur TechFusion (CRTV) avec Nfor Nde Nyambi de NdeTek',
    },
    subtitle: {
      en: 'Showcasing NdeTek Papers, Startup Vision, and AI-Driven Education in Cameroon',
      fr: 'Présentation de NdeTek Papers, vision start-up et l\'IA dans l\'éducation au Cameroun',
    },
    summary: {
      en: 'Nfor Nde Nyambi was featured on national television (CRTV TechFusion) by tech journalist Ms. Fame Bunyui Ayiseh to discuss his career, his work at NdeTek, and to demo NdeTek Papers.',
      fr: 'Nfor Nde Nyambi a été interviewé à la télévision nationale (CRTV TechFusion) par la journaliste tech Ms. Fame Bunyui Ayiseh pour discuter de son parcours et présenter NdeTek Papers.',
    },
    fullWriteUp: {
      en: `Sometime between April and June 2025, Nfor Nde Nyambi, lead engineer at NdeTek, sat down for a television interview broadcast on CRTV, Cameroon's national broadcaster, and shared across TechFusion's media channels, to talk through his journey in software engineering and the company he had built.

From Student Developer to Engineering Lead:

Nfor traced his path back to 2020, when he enrolled at the College of Technology, University of Buea to study software engineering. Over the course of his degree, he worked with several companies, locally and abroad, as well as on a freelance basis, building a range of technical solutions. It was during his undergraduate years that he identified a recurring problem: students across the university struggled to access past continuous assessment (CA) and exam papers to prepare efficiently. That observation, made while still a student himself, became the starting point for NdeTek Papers.

The Product and Its Growth:

By the time of the interview, NdeTek Papers had already reached more than 1,000 active users across four major institutions: the University of Buea, the University of Bamenda, HIBMAT University Institute of Buea (HUIB), and Landmark Metropolitan University Institute of Buea. The platform serves past continuous assessment and examination papers, along with proposed solutions, to Cameroonian university students.

Where AI Fits In:

Nfor also discussed how his team uses AI to shape and speed up their engineering work, specifically how they leverage AI tools to generate proposed solutions for the past papers hosted on the platform, a detail that speaks directly to how NdeTek approaches building at a small team's scale.

Looking Beyond EdTech:

Beyond the current product, Nfor spoke about NdeTek's ambitions to expand into other sectors, including FinTech and HealthTech, pointing to the broader market potential he sees across Africa and internationally. The segment closed with a live walkthrough of NdeTek Papers V1, the version of the platform in production at the time.

The Interviewer:

The interview was conducted by Ms. Fame Bunyui Ayiseh, CEO of TechFusion and host of TechTalkWithFame, and, at the time of the interview, the only dedicated tech journalist working at CRTV Cameroon.`,
      fr: `Entre avril et juin 2025, Nfor Nde Nyambi, ingénieur principal chez NdeTek, a accordé une interview télévisée diffusée sur CRTV, la chaîne nationale camerounaise, et relayée sur les réseaux de TechFusion, pour revenir sur son parcours en génie logiciel et sur l'entreprise qu'il a bâtie.

D'Étudiant Développeur à Responsable Technique :

Nfor a retracé son parcours depuis 2020, année où il a intégré le College of Technology de l'Université de Buea pour étudier le génie logiciel. Au fil de sa formation, il a travaillé avec plusieurs entreprises, au Cameroun comme à l'étranger, ainsi qu'en freelance, développant diverses solutions techniques. C'est durant ses années de licence qu'il a identifié un problème récurrent : les étudiants de l'université peinaient à accéder aux épreuves de contrôle continu (CA) et d'examens passées pour préparer efficacement leurs évaluations. Cette observation, faite alors qu'il était encore étudiant, est devenue le point de départ de NdeTek Papers.

Le Produit et sa Croissance :

Au moment de l'interview, NdeTek Papers comptait déjà plus de 1 000 utilisateurs actifs répartis sur quatre établissements majeurs : l'Université de Buea, l'Université de Bamenda, HIBMAT University Institute of Buea (HUIB) et Landmark Metropolitan University Institute of Buea. La plateforme met à disposition des épreuves de contrôle continu et d'examens passées, accompagnées de solutions proposées, pour les étudiants universitaires camerounais.

La Place de l'IA :

Nfor a également expliqué comment son équipe utilise l'IA pour façonner et accélérer son travail d'ingénierie, en particulier comment ils exploitent des outils d'IA pour générer des solutions proposées aux épreuves hébergées sur la plateforme, un détail qui illustre bien la manière dont NdeTek conçoit son développement à l'échelle d'une petite équipe.

Au-delà de l'EdTech :

Au-delà du produit actuel, Nfor a évoqué les ambitions de NdeTek de s'étendre vers d'autres secteurs, notamment la FinTech et la HealthTech, soulignant le vaste potentiel de marché qu'il perçoit en Afrique comme à l'international. Le segment s'est conclu par une démonstration en direct de NdeTek Papers V1, la version de la plateforme alors en production.

La Journaliste :

L'interview a été menée par Mme Fame Bunyui Ayiseh, PDG de TechFusion et animatrice de TechTalkWithFame, et, au moment de l'interview, la seule journaliste tech en poste à CRTV Cameroun.`,
    },
    tools: ['Next.js', 'AI Platform', 'Product Demo', 'CRTV Broadcast'],
    featuredImage: '/images/covers/crtv_interview_cover.jpg',
    links: [
      {
        label: 'linkedin_post',
        url: 'https://www.linkedin.com/posts/nfor-nde_softwareengineering-startups-edtech-ugcPost-7495431684885233664-y0uZ/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADWiMJ4BlP3c9TGn1v3PIuxcZabHu2RX2Q8',
        type: 'linkedin',
      },
    ],
    references: [
      {
        name: 'Ms. Fame Bunyui Ayiseh',
        role: 'CEO of TechFusion | TechTalkWithFame, Journalist at CRTV Cameroon',
        socials: [
          { label: 'linkedin', url: 'https://cm.linkedin.com/in/fame-bunyui-0457345b' },
          { label: 'instagram', url: 'https://www.instagram.com/fameb.ayiseh/' },
          { label: 'youtube', url: 'https://www.youtube.com/@TechTalkwithFame' },
          { label: 'website', url: 'https://techfusionmagazine.com' },
        ],
      },
    ],
    media: [
      {
        type: 'linkedin-embed',
        url: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7495431684885233664?compact=1',
        caption: {
          en: 'Full CRTV TechFusion Broadcast Interview with Nfor Nde Nyambi',
          fr: 'Interview complète diffusée sur CRTV TechFusion avec Nfor Nde Nyambi',
        },
        alt: {
          en: 'LinkedIn embed of Nfor Nde Nyambi interviewed on CRTV TechFusion',
          fr: 'Vidéo LinkedIn de l\'interview de Nfor Nde Nyambi sur CRTV TechFusion',
        },
      },
    ],
  },
  {
    id: 'interview-nel-smith',
    category: 'interviews',
    date: 'March 2026',
    dateSort: '2026-03-15',
    title: {
      en: 'Executive Interview with Eyong Nelvine (Nel Smith) at Wandaprep',
      fr: 'Interview Executive avec Eyong Nelvine (Nel Smith) à Wandaprep',
    },
    subtitle: {
      en: 'Insights on Software Engineering, Mentorship, and Transitioning to Tech Entrepreneurship',
      fr: 'Réflexions sur le Génie Logiciel, le Mentorat et l\'Entrepreneuriat Tech',
    },
    summary: {
      en: 'In an exclusive interview filmed at Wandaprep coworking space in Buea, Nfor Nde Nyambi reflected on his early mentorship by Cloud Engineer Gwei Michael Wawa and offered advice to people starting out in tech.',
      fr: 'Dans une interview exclusive réalisée à Wandaprep Buea, Nfor Nde Nyambi revient sur son mentorat et partage ses conseils pour réussir sa transition dans le secteur technologique.',
    },
    fullWriteUp: {
      en: `In March 2026, Nfor Nde Nyambi, lead engineer at NdeTek, sat down with Eyong Nelvine (known online as Nel Smith) at Wandaprep, a coworking space in Great Soppo, Buea, South West Region, Cameroon, for a conversation about his path through software engineering and into tech entrepreneurship.

A Journey Rooted in Mentorship:

Nfor traced his story back to his early days at the College of Technology, University of Buea, where he first learned to build software, and credited much of his early direction to the guidance of Mr. Gwei Michael Wawa, a Cloud Platform Engineer who mentored him during that period. It's a detail Nfor returns to often: the emphasis that technical skill alone rarely gets someone from student developer to founder without someone further along the path pointing the way.

Building NdeTek Papers:

The conversation moved into how NdeTek Papers, the company's first product, went from concept to a platform used by thousands of students, and what that build-out actually looked like from the inside: the technical decisions, the early iterations, and the practical realities of running a product used daily by a real user base.

Advice for Career Changers:

A significant part of the interview focused on people transitioning into tech from other backgrounds, whether as senior professionals switching careers or first-time entrepreneurs. Nfor shared practical, experience-based guidance for that transition, drawing directly from his own path from student developer to startup CEO.

Where to Watch:

The full conversation was published as a LinkedIn video post and cross-posted to TikTok; both are linked below, along with an embedded player for the LinkedIn version.`,
      fr: `En mars 2026, Nfor Nde Nyambi, ingénieur principal chez NdeTek, s'est entretenu avec Eyong Nelvine (connu en ligne sous le nom de Nel Smith) à Wandaprep, un espace de coworking situé à Great Soppo, Buea, dans la Région du Sud-Ouest du Cameroun, pour une conversation sur son parcours en génie logiciel et son entrée dans l'entrepreneuriat technologique.

Un Parcours Ancré dans le Mentorat :

Nfor est revenu sur ses débuts au College of Technology de l'Université de Buea, où il a appris à développer des logiciels, et a attribué une grande partie de son orientation initiale aux conseils de M. Gwei Michael Wawa, ingénieur en plateformes cloud qui l'a encadré durant cette période. C'est un point sur lequel Nfor revient souvent : la compétence technique seule suffit rarement à faire passer quelqu'un du statut d'étudiant développeur à celui de fondateur, sans quelqu'un de plus expérimenté pour indiquer la voie.

Construire NdeTek Papers :

La conversation a ensuite porté sur la manière dont NdeTek Papers, le premier produit de l'entreprise, est passé du concept à une plateforme utilisée par des milliers d'étudiants, et sur ce que ce développement a réellement impliqué en coulisses : les choix techniques, les premières itérations et les réalités pratiques de la gestion d'un produit utilisé quotidiennement par une véritable base d'utilisateurs.

Conseils pour une Reconversion :

Une part importante de l'interview a été consacrée aux personnes en reconversion vers le secteur technologique, qu'il s'agisse de professionnels seniors changeant de carrière ou d'entrepreneurs à leurs débuts. Nfor a partagé des conseils pratiques, issus de sa propre expérience, tirés directement de son parcours d'étudiant développeur devenu PDG de start-up.

Où Regarder :

L'intégralité de la conversation a été publiée sous forme de vidéo LinkedIn et republiée sur TikTok ; les deux liens sont disponibles ci-dessous, accompagnés d'un lecteur intégré pour la version LinkedIn.`,
    },
    featuredImage: '/images/covers/nel_smith_cover.jpg',
    references: [
      {
        name: 'Eyong Nelvine (Nel Smith)',
        role: 'Tech Interviewer & Content Creator',
        socials: [
          { label: 'linkedin_profile', url: 'https://www.linkedin.com/in/eyong-nelvine-0a52a238a/' },
          { label: 'tiktok_profile', url: 'https://www.tiktok.com/@an3lka_n3lv1ne' },
        ],
      },
    ],
    links: [
      {
        label: 'linkedin_post_video',
        url: 'https://www.linkedin.com/posts/nfor-nde_ndetek-ndetekpapers-softwareengineering-activity-7435031203457593345-3z-8',
        type: 'linkedin',
      },
      {
        label: 'tiktok_video_post',
        url: 'https://www.tiktok.com/@nfornde/video/7613475965095693588',
        type: 'tiktok',
      },
    ],
    media: [
      {
        type: 'linkedin-embed',
        url: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7435026439810301952?compact=1',
        caption: {
          en: 'LinkedIn Video Interview: Nfor Nde Nyambi at Wandaprep',
          fr: 'Vidéo LinkedIn Interview: Nfor Nde Nyambi à Wandaprep',
        },
        alt: {
          en: 'LinkedIn video interview between Nfor Nde Nyambi and Eyong Nelvine at Wandaprep',
          fr: 'Vidéo LinkedIn de l\'interview entre Nfor Nde Nyambi et Eyong Nelvine à Wandaprep',
        },
      },
    ],
  },
  {
    id: 'interview-emmanuella-curioscope',
    category: 'interviews',
    date: 'May 28, 2026',
    dateSort: '2026-05-28',
    title: {
      en: 'The Curioscope Magazine Interview: "Success Is Not a Straight Line"',
      fr: 'Interview Magazine The Curioscope: "Le Succès N\'est Pas Une Ligne Droite"',
    },
    subtitle: {
      en: 'How Nfor Nde Nyambi Turned a Student Struggle into NdeTek Papers (2,500+ Users)',
      fr: 'Comment Nfor Nde Nyambi a transformé une difficulté étudiante en NdeTek Papers (2 400+ Utilisateurs)',
    },
    summary: {
      en: 'Featured on the front page of The Curioscope First Edition by journalists Esunge Melvin Akella & Nah Emmanuella, detailing the growth of NdeTek Papers to 2,500+ registered university students.',
      fr: 'À la une de la première édition du journal The Curioscope par Esunge Melvin Akella & Nah Emmanuella, détaillant l\'essor de NdeTek Papers auprès de 2 400+ étudiants.',
    },
    fullWriteUp: {
      en: `"Success Is Not a Straight Line: How Nfor Nde Nyambi Built NdeTek Papers" ran as the front-page interview feature in The Curioscope's First Edition, written by journalists Esunge Melvin Akella and Nah Emmanuella.

A Problem Every Student Recognizes:

The article opens with a scene familiar to almost any university student: exam season arriving alongside the scramble to find past questions, students moving hostel to hostel asking classmates for materials, spending money photocopying worn-out papers, or carrying thick bundles of documents while trying to prepare. Nfor experienced that reality firsthand as a student himself, and it became the seed for NdeTek Papers.

From Idea to Platform:

NdeTek Papers was founded in 2023 and officially launched in 2024. By the time of this interview, it served students at the University of Buea, the University of Bamenda, HIBMAT (HUIB) Buea, and Landmark Buea, with more than 2,500 registered users. Access runs on a semester-based subscription: 1,050 FCFA to unlock past questions from a student's department and other departments within the same faculty. To keep the paper archive growing, the platform also pays contributors 50 FCFA per verified paper uploaded, a crowdsourcing model that makes the archive a shared effort rather than something maintained by one team alone.

"My inspiration was the fact that, during exam periods, there was no easy way to get past questions," Nyambi told the journalists. "Those who managed to get them often had to buy them, while others had to carry around large bundles of papers."

Before NdeTek: Where the Journey Started:

The article traces Nfor's roots back to Mamfe, where he was born, and the North-West Region, where he was raised. He began his education at GNS Mbonkoh-Kake in Ndop, before moving to CBNPS Ndop, where he obtained his First School Leaving Certificate in 2013. He later attended GBHS Ndop, earning his GCE Ordinary Level certificate in the Science stream, and continued to CBI Dschang for his Advanced Level studies in the S1 Science stream, a path that laid the groundwork long before he ever wrote a line of code professionally.

On Resilience:

"Never see failure as the end. Keep moving," Nyambi said. "It is important to understand how to manage your staff and finances, and to know when and how to invest. The race to the goal is not about who wins first, but about who lasts in the race."

Why the Feature Matters:

The Curioscope frames NdeTek Papers as part of a broader shift in Cameroon's university system toward student-driven academic tools, solutions built by people who lived the problem firsthand rather than observed it from the outside. The full nine-page feature, including the complete interview text, is available as a PDF below.`,
      fr: `« Le succès n'est pas une ligne droite : comment Nfor Nde Nyambi a créé NdeTek Papers » a fait la une de la première édition de The Curioscope, sous la plume des journalistes Esunge Melvin Akella et Nah Emmanuella.

Un Problème que Chaque Étudiant Reconnaît :

L'article s'ouvre sur une scène familière à presque tout étudiant universitaire : la période des examens qui s'accompagne de la course aux sujets d'années passées, des étudiants allant d'auberge en auberge demander des documents à leurs camarades, dépensant de l'argent en photocopies de vieilles épreuves, ou transportant d'épaisses liasses de documents pour se préparer. Nfor a vécu cette réalité de première main en tant qu'étudiant, et c'est devenu le point de départ de NdeTek Papers.

De l'Idée à la Plateforme :

NdeTek Papers a été fondée en 2023 et officiellement lancée en 2024. Au moment de cette interview, la plateforme desservait des étudiants de l'Université de Buea, de l'Université de Bamenda, de HIBMAT (HUIB) Buea et de Landmark Buea, avec plus de 2 400 utilisateurs inscrits. L'accès fonctionne sur un modèle d'abonnement semestriel : 1 050 FCFA pour débloquer les épreuves passées de son département et des autres départements de la même faculté. Pour continuer à enrichir les archives, la plateforme rémunère également les contributeurs à hauteur de 50 FCFA par épreuve vérifiée téléversée, un modèle participatif qui fait de l'archive un effort collectif plutôt qu'une tâche gérée par une seule équipe.

« Mon inspiration venait du fait que, pendant les périodes d'examens, il n'y avait aucun moyen simple d'obtenir les épreuves passées », a confié Nyambi aux journalistes. « Ceux qui parvenaient à les obtenir devaient souvent les acheter, tandis que d'autres devaient transporter de grosses liasses de documents. »

Avant NdeTek : Aux Origines du Parcours :

L'article retrace les origines de Nfor à Mamfe, où il est né, et dans la Région du Nord-Ouest, où il a grandi. Il a débuté sa scolarité à GNS Mbonkoh-Kake à Ndop, avant de rejoindre CBNPS Ndop, où il a obtenu son First School Leaving Certificate en 2013. Il a ensuite fréquenté GBHS Ndop, y obtenant son GCE Ordinary Level en filière scientifique, avant de poursuivre au CBI Dschang pour ses études d'Advanced Level en filière S1 Science, un parcours qui a posé les bases bien avant qu'il n'écrive sa première ligne de code professionnelle.

Sur la Résilience :

« Ne voyez jamais l'échec comme une fin. Avancez toujours », a déclaré Nyambi. « Il est important de savoir gérer son personnel et ses finances, et de savoir quand et comment investir. La course vers l'objectif ne consiste pas à être le premier à gagner, mais à être celui qui tient le plus longtemps. »

Pourquoi ce Portrait Compte :

The Curioscope situe NdeTek Papers dans un mouvement plus large au sein du système universitaire camerounais vers des outils académiques conçus par les étudiants eux-mêmes, des solutions bâties par des personnes ayant vécu le problème plutôt que par des observateurs extérieurs. L'article complet de neuf pages, incluant l'intégralité de l'interview, est disponible en PDF ci-dessous.`,
    },
    featuredImage: '/images/covers/curioscope_cover.jpg',
    links: [
      {
        label: 'linkedin_post',
        url: 'https://lnkd.in/p/dUxXh8Mn',
        type: 'linkedin',
      },
    ],
    references: [
      {
        name: 'Nah Emmanuella & Esunge Melvin Akella',
        role: 'Journalists & Authors of The Curioscope',
        contact: '+237 6 83 85 96 91',
      },
    ],
    media: [
      {
        type: 'pdf',
        url: '/media/interview_with_emmanuella/The_Curioscope_Interview_Emmanuella.pdf',
        caption: {
          en: 'The Curioscope First Edition PDF Feature Article (Page 9)',
          fr: 'Article complet dans The Curioscope 1ère Édition (Page 9)',
        },
        alt: {
          en: 'The Curioscope first edition PDF featuring the interview with Nfor Nde Nyambi',
          fr: 'PDF de la première édition de The Curioscope avec l\'interview de Nfor Nde Nyambi',
        },
      },
    ],
  },
  {
    id: 'odc-hackathon-jury',
    category: 'jury',
    date: 'June 18 - 20, 2026',
    dateSort: '2026-06-20',
    title: {
      en: 'Jury Member at Orange Cameroun "Let\'s Code for the Planet" Hackathon',
      fr: 'Membre du Jury au Hackathon Orange Cameroun "Let\'s Code for the Planet"',
    },
    subtitle: {
      en: 'Evaluating Tech Innovations for Environmental Sustainability at ODC University of Buea',
      fr: 'Évaluation des innovations technologiques pour l\'environnement à l\'ODC Université de Buea',
    },
    summary: {
      en: 'Nfor Nde Nyambi served as an official Jury Member for the 3-day hackathon organized by Orange Cameroun, evaluating digital solutions for waste management and environmental sustainability.',
      fr: 'Nfor Nde Nyambi a siégé en tant que Membre du Jury lors du hackathon de 3 jours organisé par Orange Cameroun, évaluant les solutions écologiques et durables.',
    },
    fullWriteUp: {
      en: `For three days, 18–20 June 2026, Nfor Nde Nyambi served as an official Jury Member at the "Let's Code for the Planet" Hackathon, organized by Orange Cameroun at the Orange Digital Center (ODC), University of Buea.

The Format:

The hackathon brought together young developers, UI/UX designers, and problem-solvers, all tasked with proposing digital solutions to environmental challenges facing local communities. Over the three days, teams worked through smart waste management systems, energy resource optimization tools, and circular-economy applications, translating environmental concerns into working software prototypes under real time pressure.

What Stood Out:

Nfor described the level of innovation, creativity, and technical skill on display as genuinely impressive, noting the range of approaches teams took to similar problems and the polish many managed to reach within a compressed three-day window. As a jury member, he evaluated submissions on technical feasibility, market viability, scalability, and code architecture, going beyond surface-level demos to assess whether each solution could realistically be built out further.

Why This Kind of Event Matters:

Beyond the competition itself, Nfor pointed to hackathons like this as a meaningful platform for young African innovators to get direct, constructive feedback on their work from people with industry experience, feedback that's often harder to access outside of structured events like this one. He extended his appreciation to Orange Cameroun and the Orange Digital Center, University of Buea for creating that platform, and to every participant who showed up ready to build.`,
      fr: `Pendant trois jours, du 18 au 20 juin 2026, Nfor Nde Nyambi a siégé en tant que Membre officiel du Jury lors du Hackathon « Let's Code for the Planet », organisé par Orange Cameroun au Centre Digital Orange (ODC) de l'Université de Buea.

Le Format :

Le hackathon a rassemblé de jeunes développeurs, designers UI/UX et résolveurs de problèmes, tous chargés de proposer des solutions numériques face aux défis environnementaux rencontrés par les communautés locales. Sur les trois jours, les équipes ont travaillé sur des systèmes intelligents de gestion des déchets, des outils d'optimisation des ressources énergétiques et des applications d'économie circulaire, transformant des préoccupations environnementales en prototypes logiciels fonctionnels, sous une réelle contrainte de temps.

Ce qui a Marqué :

Nfor a décrit le niveau d'innovation, de créativité et de compétence technique observé comme réellement impressionnant, soulignant la diversité des approches adoptées par les équipes face à des problèmes similaires, ainsi que le degré de finition atteint par beaucoup d'entre elles en seulement trois jours. En tant que membre du jury, il a évalué les projets sur la faisabilité technique, la viabilité commerciale, la scalabilité et l'architecture logicielle, allant au-delà des démonstrations superficielles pour juger si chaque solution pouvait raisonnablement être développée davantage.

Pourquoi ce Type d'Événement Compte :

Au-delà de la compétition elle-même, Nfor souligne que des hackathons comme celui-ci offrent aux jeunes innovateurs africains une plateforme précieuse pour recevoir un retour direct et constructif sur leur travail de la part de personnes ayant une expérience du secteur, un retour souvent plus difficile à obtenir en dehors d'événements structurés comme celui-ci. Il a exprimé sa gratitude envers Orange Cameroun et le Centre Digital Orange de l'Université de Buea pour avoir créé cette plateforme, ainsi qu'envers chaque participant venu prêt à construire.`,
    },
    tools: ['Jury Evaluation', 'Technical Assessment', 'Sustainability Tech', 'Orange Cameroun'],
    featuredImage: '/media/odc_hackathon/media/1782152392260.jpeg',
    links: [
      {
        label: 'linkedin_official_event_post',
        url: 'https://www.linkedin.com/posts/nfor-nde_letscodefortheplanet-hackathon-orangecameroun-activity-7474888929822023680-XW5w',
        type: 'linkedin',
      },
    ],
    media: [
      {
        type: 'image',
        url: '/media/odc_hackathon/media/1782152392260.jpeg',
        caption: {
          en: 'Nfor Nde Nyambi with Jury panel and Orange Cameroun representatives',
          fr: 'Nfor Nde Nyambi avec le panel du Jury et les représentants d\'Orange Cameroun',
        },
        alt: {
          en: 'Nfor Nde Nyambi as jury member at Orange Digital Center hackathon',
          fr: 'Nfor Nde Nyambi en tant que membre du jury au hackathon d\'Orange Digital Center',
        },
      },
      {
        type: 'image',
        url: '/media/odc_hackathon/media/1782152389163.jpeg',
        caption: {
          en: 'Opening ceremony of Let\'s Code for the Planet Hackathon',
          fr: 'Cérémonie d\'ouverture du hackathon Let\'s Code for the Planet',
        },
        alt: {
          en: 'Opening ceremony of the ODC hackathon in Buea',
          fr: 'Cérémonie d\'ouverture du hackathon ODC à Buea',
        },
      },
      {
        type: 'image',
        url: '/media/odc_hackathon/media/1782152390072.jpeg',
        caption: {
          en: 'Participants working in teams during 3-day hackathon',
          fr: 'Participants travaillant en équipe pendant le hackathon de 3 jours',
        },
        alt: {
          en: 'Teams during the hacking session at the ODC hackathon',
          fr: 'Équipes lors de la session de développement au hackathon ODC',
        },
      },
      {
        type: 'image',
        url: '/media/odc_hackathon/media/1782152391312.jpeg',
        caption: {
          en: 'Nfor Nde Nyambi evaluating hackathon team project presentations',
          fr: 'Nfor Nde Nyambi évaluant les présentations des équipes du hackathon',
        },
        alt: {
          en: 'Nfor Nde Nyambi evaluating hackathon participants\' projects',
          fr: 'Nfor Nde Nyambi évaluant les projets des participants au hackathon',
        },
      },
      {
        type: 'image',
        url: '/media/odc_hackathon/media/1782152392084.jpeg',
        caption: {
          en: 'Jury deliberation session at Orange Digital Center',
          fr: 'Session de délibération du jury au Centre Digital Orange',
        },
        alt: {
          en: 'Jury deliberation session at the ODC hackathon',
          fr: 'Session de délibération du jury au hackathon ODC',
        },
      },
      {
        type: 'image',
        url: '/media/odc_hackathon/media/1782152394984.jpeg',
        caption: {
          en: 'Final awards ceremony for winning green tech teams',
          fr: 'Cérémonie de remise des prix aux équipes gagnantes en green tech',
        },
        alt: {
          en: 'Awards ceremony for winners of the ODC hackathon',
          fr: 'Cérémonie de remise des prix aux gagnants du hackathon ODC',
        },
      },
    ],
  },
].sort((a, b) => b.dateSort.localeCompare(a.dateSort)) as PortfolioEvent[];

export const portfolioEvents: PortfolioEvent[] = rawPortfolioEvents;

export function slugifyForFilename(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '') // strip accents
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

export function getEventById(id: string): PortfolioEvent | undefined {
  return portfolioEvents.find((evt) => evt.id === id);
}

export function getAllEventIds(): string[] {
  return portfolioEvents.map((evt) => evt.id);
}

/** Event media under /media is served through the media API route; everything else is a public file. */
export function mediaSrc(url: string): string {
  return url.startsWith('/media') ? `/api/media?path=${encodeURIComponent(url)}` : url;
}
