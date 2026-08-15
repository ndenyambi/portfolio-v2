export interface PortfolioEvent {
  id: string;
  category: 'research' | 'mentorship' | 'interviews' | 'jury';
  date: string;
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
    alt: string;
  }[];
  featuredImage?: string;
  references?: {
    name: string;
    role: string;
    contact?: string;
    socials?: { label: string; url: string }[];
  }[];
}

export const portfolioEvents: PortfolioEvent[] = [
  {
    id: 'mtech-defence',
    category: 'research',
    date: 'July 29, 2026',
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
      en: `Wednesday, 29 July 2026 — A monumental day marking the completion of an intense academic and research journey. Nfor Nde Nyambi defended his Master of Technology (MTech) in Software Engineering at the College of Technology, University of Buea.

Research Topic:
"The Design and Implementation of an AI-Powered CRM Integration Chatbot, Interaction and Personalized Recommendation Engines."

After months of rigorous architectural design, full-stack implementation, testing, machine learning integration, and performance benchmarking, Nfor Nde Nyambi defended his research before an esteemed jury and walked out with the HIGHEST POSSIBLE GRADE.

The project culminated in EduPulse, an advanced digital system leveraging Next.js, Prisma ORM, MySQL, and Python-driven ML models for dynamic recommendation and intelligent chatbot routing.`,
      fr: `Mercredi 29 juillet 2026 — Une journée monumentale marquant l'aboutissement d'un parcours académique et de recherche intense. Nfor Nde Nyambi a soutenu son Master of Technology (MTech) en Génie Logiciel au College of Technology de l'Université de Buea.

Sujet de Recherche:
"Conception et mise en œuvre d'une intégration CRM propulsée par l'IA avec Chatbot et moteurs de recommandation personnalisés."

Après des mois de conception architecturale rigoureuse, de développement full-stack, de tests, d'intégration du machine learning et d'analyse des performances, Nfor Nde Nyambi a présenté ses travaux devant un jury distingué et s'est vu attribuer la PLUS HAUTE MENTION.

Le projet a abouti à EduPulse, un système numérique avancé utilisant Next.js, Prisma ORM, MySQL et des modèles ML Python pour la recommandation dynamique et le routage intelligent par chatbot.`,
    },
    tools: ['Next.js', 'Tailwind CSS', 'TypeScript', 'MySQL', 'Prisma ORM', 'Python (Machine Learning)', 'AI Chatbot APIs'],
    featuredImage: '/media/mtech_defence/media/nde_mtech_defence.jpeg',
    links: [
      {
        label: 'LinkedIn Defense Post',
        url: 'https://www.linkedin.com/posts/nfor-nde_mtech-softwareengineering-artificialintelligence-activity-7489256579758804992-oiIw',
        type: 'linkedin',
      },
      {
        label: 'LinkedIn Video Post',
        url: 'https://www.linkedin.com/posts/nfor-nde_mtech-softwareengineering-artificialintelligence-activity-7489255247165440000-eG5O',
        type: 'linkedin',
      },
      {
        label: 'EduPulse Live System',
        url: 'https://edupulse-umber.vercel.app',
        type: 'live',
      },
      {
        label: 'EduPulse GitHub Repository',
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
        alt: 'MTech Thesis PDF by Nfor Nde Nyambi',
      },
      {
        type: 'pptx',
        url: '/media/mtech_defence/media/MTech_Thesis_Presentation.pptx',
        caption: {
          en: 'MTech Thesis Defense Presentation Slides',
          fr: 'Diapositives de présentation de soutien MTech',
        },
        alt: 'MTech Presentation Slides by Nfor Nde Nyambi',
      },
      {
        type: 'image',
        url: '/media/mtech_defence/media/nde_mtech_defence.jpeg',
        caption: {
          en: 'Nfor Nde Nyambi presenting MTech thesis at University of Buea',
          fr: 'Nfor Nde Nyambi soutenant sa thèse de MTech à l\'Université de Buea',
        },
        alt: 'Nfor Nde Nyambi MTech defense main photo',
      },
      {
        type: 'image',
        url: '/media/mtech_defence/media/Nde_presenting.jpeg',
        caption: {
          en: 'Nfor Nde Nyambi demonstrating system architecture to jury',
          fr: 'Nfor Nde Nyambi démontrant l\'architecture du système au jury',
        },
        alt: 'Nfor Nde Nyambi presenting system architecture',
      },
      {
        type: 'image',
        url: '/media/mtech_defence/media/Nde_with_jury.jpeg',
        caption: {
          en: 'Nfor Nde Nyambi with academic jury members after defense',
          fr: 'Nfor Nde Nyambi avec les membres du jury après la soutenance',
        },
        alt: 'Nfor Nde Nyambi with academic jury',
      },
      {
        type: 'image',
        url: '/media/mtech_defence/media/Nde_greeting_jury.jpeg',
        caption: {
          en: 'Nfor Nde Nyambi greeting the academic jury panel',
          fr: 'Nfor Nde Nyambi saluant le panel du jury académique',
        },
        alt: 'Nfor Nde Nyambi greeting jury',
      },
      {
        type: 'image',
        url: '/media/mtech_defence/media/Nde_greeting_jury_2.jpeg',
        caption: {
          en: 'Exchange with jury during defense Q&A session',
          fr: 'Échange avec le jury pendant la session de questions-réponses',
        },
        alt: 'Nfor Nde Nyambi answering jury questions',
      },
      {
        type: 'image',
        url: '/media/mtech_defence/media/nde_with_thesis.jpeg',
        caption: {
          en: 'Nfor Nde Nyambi holding bound copy of MTech thesis',
          fr: 'Nfor Nde Nyambi tenant l\'exemplaire relié de sa thèse de MTech',
        },
        alt: 'Nfor Nde Nyambi with printed thesis book',
      },
      {
        type: 'image',
        url: '/media/mtech_defence/screenshots/home_with_chatbot.png',
        caption: {
          en: 'EduPulse Platform - Interactive AI Chatbot Interface',
          fr: 'Plateforme EduPulse - Interface Chatbot IA interactive',
        },
        alt: 'EduPulse platform homepage screenshot with AI chatbot',
      },
      {
        type: 'image',
        url: '/media/mtech_defence/screenshots/crm_overview.png',
        caption: {
          en: 'EduPulse CRM Dashboard Overview',
          fr: 'Aperçu du tableau de bord CRM EduPulse',
        },
        alt: 'EduPulse CRM dashboard screenshot',
      },
      {
        type: 'image',
        url: '/media/mtech_defence/screenshots/student_directory.png',
        caption: {
          en: 'EduPulse Student Directory Management Module',
          fr: 'Module de gestion de l\'annuaire étudiant EduPulse',
        },
        alt: 'EduPulse student directory screenshot',
      },
      {
        type: 'image',
        url: '/media/mtech_defence/screenshots/finance_and_clearance.png',
        caption: {
          en: 'EduPulse Financial Clearance Verification Module',
          fr: 'Module de vérification des quitus financiers EduPulse',
        },
        alt: 'EduPulse finance clearance screenshot',
      },
      {
        type: 'image',
        url: '/media/mtech_defence/screenshots/campaign.png',
        caption: {
          en: 'EduPulse Marketing Campaign & Notification Module',
          fr: 'Module de campagne marketing et notifications EduPulse',
        },
        alt: 'EduPulse campaign module screenshot',
      },
      {
        type: 'image',
        url: '/media/mtech_defence/screenshots/support.png',
        caption: {
          en: 'EduPulse Automated Support & Ticket System',
          fr: 'Système de support automatisé et tickets EduPulse',
        },
        alt: 'EduPulse support ticket screenshot',
      },
      {
        type: 'image',
        url: '/media/mtech_defence/screenshots/resources.png',
        caption: {
          en: 'EduPulse Resource Distribution & Academic File Repository',
          fr: 'Dépôt de fichiers académiques et ressources EduPulse',
        },
        alt: 'EduPulse resources page screenshot',
      },
    ],
  },
  {
    id: 'odc-php-training',
    category: 'mentorship',
    date: 'August 4, 2026',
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
      en: `On Tuesday, 4th August 2026, Nfor Nde Nyambi facilitated an intensive internship training session at the Orange Digital Center (ODC), University of Buea, owned by Orange Cameroun.

Rather than remaining purely theoretical, Nfor structured the session around building a real-world application from scratch: a PHP Authentication & Product Management System.

Key concepts taught & demonstrated:
- Secure User Authentication Flow (Signup, session guards, password hashing)
- Live inventory statistics & dashboard
- Complete CRUD operations for product catalogs with client-side image preview
- Clean PHP project architecture separating configuration, includes, and handlers
- Full deployment to production web server during the workshop.`,
      fr: `Le mardi 4 août 2026, Nfor Nde Nyambi a animé une session de formation intensive au Centre Digital Orange (ODC) de l'Université de Buea, propulsé par Orange Cameroun.

Au lieu de rester théorique, Nfor a structuré la session autour de la construction d'une application réelle: un système d'authentification et de gestion de produits en PHP.

Concepts clés enseignés:
- Flux d'authentification sécurisé (Inscription, contrôle de session, hachage)
- Tableau de bord avec statistiques en direct
- Opérations CRUD avec prévisualisation d'images côté client
- Architecture PHP propre séparant configuration, fichiers inclus et processeurs
- Déploiement en direct sur serveur de production à la fin de la séance.`,
    },
    tools: ['PHP', 'MySQL', 'JavaScript', 'HTML5/CSS3', 'Web Hosting & Deployment'],
    featuredImage: '/media/odc_php/media/1785976926313.jpeg',
    links: [
      {
        label: 'Live Deployed PHP App',
        url: 'https://odc.ct.ws',
        type: 'live',
      },
      {
        label: 'GitHub Code Repository',
        url: 'https://github.com/nfor-nde/odc-php',
        type: 'github',
      },
      {
        label: 'LinkedIn Event Post',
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
        alt: 'Nfor Nde Nyambi teaching PHP at Orange Digital Center',
      },
      {
        type: 'image',
        url: '/media/odc_php/media/1785976922706.jpeg',
        caption: {
          en: 'Nfor Nde Nyambi conducting code review with trainees',
          fr: 'Nfor Nde Nyambi effectuant la revue de code avec les stagiaires',
        },
        alt: 'Nfor Nde Nyambi code review at ODC',
      },
      {
        type: 'image',
        url: '/media/odc_php/media/1785976922827.jpeg',
        caption: {
          en: 'ODC trainees collaborating on PHP database schema design',
          fr: 'Stagiaires ODC collaborant sur le schéma de base de données PHP',
        },
        alt: 'ODC trainees database schema workshop',
      },
      {
        type: 'image',
        url: '/media/odc_php/media/1785976923131.jpeg',
        caption: {
          en: 'Hands-on debugging session during ODC training',
          fr: 'Session de débogage pratique pendant la formation ODC',
        },
        alt: 'Debugging session during PHP training',
      },
      {
        type: 'image',
        url: '/media/odc_php/media/1785976923998.jpeg',
        caption: {
          en: 'Demonstrating session security & authentication flow',
          fr: 'Démonstration de la sécurité de session et d\'authentification',
        },
        alt: 'Demonstrating PHP authentication',
      },
      {
        type: 'image',
        url: '/media/odc_php/media/1785976925593.jpeg',
        caption: {
          en: 'Trainees engaged during hands-on coding workshop',
          fr: 'Stagiaires attentifs pendant l\'atelier pratique de programmation',
        },
        alt: 'ODC internship trainees building PHP app',
      },
      {
        type: 'image',
        url: '/media/odc_php/media/1785976925903.jpeg',
        caption: {
          en: 'Live deployment walk-through on cloud hosting',
          fr: 'Présentation du déploiement en direct sur hébergement cloud',
        },
        alt: 'Live PHP deployment workshop',
      },
      {
        type: 'image',
        url: '/media/odc_php/screenshots/home.jpeg',
        caption: {
          en: 'Deployed PHP Web App - Live Homepage',
          fr: 'Application Web PHP déployée - Page d\'accueil en direct',
        },
        alt: 'Deployed PHP web app homepage',
      },
      {
        type: 'image',
        url: '/media/odc_php/screenshots/login.jpeg',
        caption: {
          en: 'Deployed PHP Web App - User Login Interface',
          fr: 'Application Web PHP déployée - Interface de connexion',
        },
        alt: 'Deployed PHP app login page',
      },
      {
        type: 'image',
        url: '/media/odc_php/screenshots/signup.jpeg',
        caption: {
          en: 'Deployed PHP Web App - User Registration Page',
          fr: 'Application Web PHP déployée - Page d\'inscription',
        },
        alt: 'Deployed PHP app signup page',
      },
      {
        type: 'image',
        url: '/media/odc_php/screenshots/dashboard.jpeg',
        caption: {
          en: 'Deployed PHP Web App - Admin Dashboard',
          fr: 'Application Web PHP déployée - Tableau de bord administration',
        },
        alt: 'Deployed PHP app dashboard',
      },
      {
        type: 'image',
        url: '/media/odc_php/screenshots/products.jpeg',
        caption: {
          en: 'Deployed PHP Web App - Product Catalog Management',
          fr: 'Application Web PHP déployée - Gestion du catalogue de produits',
        },
        alt: 'Deployed PHP app product list screenshot',
      },
    ],
  },
  {
    id: 'odc-internship-first-ever',
    category: 'mentorship',
    date: 'August 8, 2023',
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
      en: `On August 8, 2023, right after earning his BTech in Software Engineering, Nfor Nde Nyambi stepped directly into technical leadership by co-founding and co-coordinating the first intensive 1-month Full Stack (MERN Stack: MongoDB, Express, React, Node.js) Internship at Orange Digital Center, University of Buea.

Nfor supervised project teams through ideation, architecture, and live development, while mentoring interns on CV preparation and tech market readiness.

At the final assessment, the panel led by Prof. Ekonde Sone Michael (PhD) was so impressed by the young leaders and output that an exceptional cash prize of 80,000 XAF was awarded to the interns.`,
      fr: `Le 8 août 2023, juste après l'obtention de son BTech en génie logiciel, Nfor Nde Nyambi a endossé le leadership technique en co-fondant et co-coordonnant le tout premier stage intensif d'un mois en Full Stack (Stack MERN) au Centre Digital Orange de l'Université de Buea.

Nfor a supervisé les équipes de projet, de l'idée à la livraison, tout en encadrant les étudiants sur la rédaction de CV et le marché du travail.

Lors de la présentation finale, le jury présidé par le Prof. Ekonde Sone Michael (PhD) a décerné un prix de 80 000 XAF aux stagiaires en reconnaissance de l'excellence de leurs travaux.`,
    },
    tools: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Technical Leadership'],
    featuredImage: '/media/odc_final_internship_day/media/1786640034715.jpeg',
    links: [
      {
        label: 'LinkedIn Commemorative Post',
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
        alt: 'Nfor Nde Nyambi with ODC university leadership',
      },
      {
        type: 'image',
        url: '/media/odc_final_internship_day/media/1786640034645.jpeg',
        caption: {
          en: 'Coordinators & jury members assessing intern team presentations',
          fr: 'Coordinateurs et membres du jury évaluant les présentations des stagiaires',
        },
        alt: 'Jury panel reviewing intern projects',
      },
      {
        type: 'image',
        url: '/media/odc_final_internship_day/media/1786640034802.jpeg',
        caption: {
          en: 'Group photo of interns and coordinators on final day',
          fr: 'Photo de groupe des stagiaires et encadrants le jour final',
        },
        alt: 'ODC internship cohort final day photo',
      },
      {
        type: 'image',
        url: '/media/odc_final_internship_day/media/1786640034859.jpeg',
        caption: {
          en: 'Interns receiving official certificates of completion',
          fr: 'Stagiaires recevant les attestations officielles de fin de stage',
        },
        alt: 'Interns certificate presentation',
      },
      {
        type: 'image',
        url: '/media/odc_final_internship_day/media/1786640034936.jpeg',
        caption: {
          en: 'Presentation of 80,000 XAF special cash award to outstanding interns',
          fr: 'Remise du prix spécial de 80 000 XAF aux stagiaires méritants',
        },
        alt: 'Cash prize award presentation to interns',
      },
      {
        type: 'image',
        url: '/media/odc_final_internship_day/media/1786640035699.jpeg',
        caption: {
          en: 'Nfor Nde Nyambi with co-coordinator and academic supervisor',
          fr: 'Nfor Nde Nyambi avec son co-coordinateur et le superviseur académique',
        },
        alt: 'Nfor Nde Nyambi with academic supervisors',
      },
    ],
  },
  {
    id: 'crtv-techfusion-interview',
    category: 'interviews',
    date: 'April - June 2025',
    title: {
      en: 'TechFusion Broadcast Interview on CRTV - CEO of NdeTek (Nfor Nde Nyambi)',
      fr: 'Interview TV sur TechFusion (CRTV) - PDG de NdeTek (Nfor Nde Nyambi)',
    },
    subtitle: {
      en: 'Showcasing NdeTek Papers, Startup Vision, and AI-Driven Education in Cameroon',
      fr: 'Présentation de NdeTek Papers, vision start-up et l\'IA dans l\'éducation au Cameroun',
    },
    summary: {
      en: 'Nfor Nde Nyambi was featured on national television (CRTV TechFusion) by tech journalist Ms. Fame Bunyui Ayiseh to discuss his career, founding NdeTek, and demoing NdeTek Papers.',
      fr: 'Nfor Nde Nyambi a été interviewé à la télévision nationale (CRTV TechFusion) par la journaliste tech Ms. Fame Bunyui Ayiseh pour discuter de son parcours et présenter NdeTek Papers.',
    },
    fullWriteUp: {
      en: `Broadcasted on CRTV national television and across TechFusion media channels, Nfor Nde Nyambi (CEO & Founder of NdeTek) shared his inspiring software engineering journey, which began in 2020 at the University of Buea.

During the interview, Nfor discussed:
- The origin story of NdeTek Papers: solving student exam preparation struggles across Cameroon.
- Growth metrics: reaching 1,000+ active university students across UB, UBa, HUIB, and Landmark Metropolitan University.
- AI Integration: how NdeTek leverages AI tools to generate verified solutions for complex past examination papers.
- Future vision: expanding NdeTek into FinTech, HealthTech, and EdTech solutions tailored for Africa and global markets.
- A live product demo of NdeTek Papers V1.`,
      fr: `Diffusée sur la chaîne nationale CRTV et sur les réseaux sociaux de TechFusion, Nfor Nde Nyambi (PDG et fondateur de NdeTek) a partagé son parcours inspirant en génie logiciel initié en 2020 à l'Université de Buea.

Au cours de l'interview, Nfor a abordé:
- La genèse de NdeTek Papers: résoudre les difficultés d'accès aux sujets d'examens pour les étudiants camerounais.
- Croissance: plus de 1 000 étudiants actifs sur 4 universités majeurs (UB, UBa, HIBMAT, Landmark).
- Intégration de l'IA: comment NdeTek utilise l'IA pour générer des solutions vérifiées aux épreuves.
- Vision future: expansion vers la FinTech, la HealthTech et l'EdTech en Afrique.
- Une démonstration en direct de la version 1 de NdeTek Papers.`,
    },
    tools: ['Next.js', 'AI Platform', 'Product Demo', 'CRTV Broadcast'],
    featuredImage: '/media/tech_fusion_crtv_interview/Interview_with_Fame_CRTV.mp4',
    references: [
      {
        name: 'Ms. Fame Bunyui Ayiseh',
        role: 'CEO of TechFusion | TechTalkWithFame, Journalist at CRTV Cameroon',
        contact: '+237 6 70 00 00 00',
        socials: [
          { label: 'LinkedIn', url: 'https://cm.linkedin.com/in/fame-bunyui-0457345b' },
          { label: 'Instagram', url: 'https://www.instagram.com/fameb.ayiseh/' },
          { label: 'YouTube', url: 'https://www.youtube.com/@TechTalkwithFame' },
          { label: 'Website', url: 'https://techfusionmagazine.com' },
        ],
      },
    ],
    media: [
      {
        type: 'video',
        url: '/media/tech_fusion_crtv_interview/Interview_with_Fame_CRTV.mp4',
        caption: {
          en: 'Full HD CRTV TechFusion Broadcast Interview with Nfor Nde Nyambi',
          fr: 'Interview complète diffusée sur CRTV TechFusion avec Nfor Nde Nyambi',
        },
        alt: 'CRTV TechFusion video interview featuring Nfor Nde Nyambi',
      },
    ],
  },
  {
    id: 'interview-nel-smith',
    category: 'interviews',
    date: 'March 2026',
    title: {
      en: 'Executive Interview with Eyong Nelvine (Nel Smith) at Wandaprep',
      fr: 'Interview Executive avec Eyong Nelvine (Nel Smith) à Wandaprep',
    },
    subtitle: {
      en: 'Insights on Software Engineering, Mentorship, and Transitioning to Tech Entrepreneurship',
      fr: 'Réflexions sur le Génie Logiciel, le Mentorat et l\'Entrepreneuriat Tech',
    },
    summary: {
      en: 'In an exclusive interview filmed at Wandaprep coworking space in Buea, Nfor Nde Nyambi reflected on his early mentorship by Cloud Engineer Gwei Michael Wawa and offered advice to aspiring tech founders.',
      fr: 'Dans une interview exclusive réalisée à Wandaprep Buea, Nfor Nde Nyambi revient sur son mentorat et partage ses conseils pour réussir sa transition dans le secteur technologique.',
    },
    fullWriteUp: {
      en: `In March 2026, Nfor Nde Nyambi (CEO of NdeTek) sat down for an engaging interview with Eyong Nelvine at Wandaprep coworking space in Great Soppo, Buea, South West Region, Cameroon.

Key topics covered:
- His journey from student software developer at University of Buea to CEO of NdeTek.
- Crucial guidance received from mentor Mr. Gwei Michael Wawa (Cloud Platform Engineer).
- Building NdeTek Papers from concept to market leader.
- Actionable tips for professionals transitioning into software engineering and tech leadership.`,
      fr: `En mars 2026, Nfor Nde Nyambi (PDG de NdeTek) a accordé une interview captivante à Eyong Nelvine à Wandaprep (Buea, Cameroun).

Thèmes abordés:
- Son parcours de développeur étudiant à l'Université de Buea jusqu'à son rôle de PDG de NdeTek.
- Les conseils précieux de son mentor Mr. Gwei Michael Wawa (Cloud Platform Engineer).
- Le développement et le succès de NdeTek Papers.
- Conseils pratiques pour réussir sa reconversion et sa croissance en ingénierie logicielle.`,
    },
    featuredImage: '/images/nde_in_office.jpeg',
    references: [
      {
        name: 'Eyong Nelvine (Nel Smith)',
        role: 'Tech Interviewer & Content Creator',
        socials: [
          { label: 'LinkedIn Profile', url: 'https://www.linkedin.com/in/eyong-nelvine-0a52a238a/' },
          { label: 'TikTok Profile', url: 'https://www.tiktok.com/@an3lka_n3lv1ne' },
        ],
      },
    ],
    links: [
      {
        label: 'LinkedIn Post & Video',
        url: 'https://www.linkedin.com/posts/nfor-nde_ndetek-ndetekpapers-softwareengineering-activity-7435031203457593345-3z-8',
        type: 'linkedin',
      },
      {
        label: 'TikTok Video Post',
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
        alt: 'LinkedIn embedded video interview with Eyong Nelvine',
      },
    ],
  },
  {
    id: 'interview-emmanuella-curioscope',
    category: 'interviews',
    date: 'May 28, 2026',
    title: {
      en: 'The Curioscope Magazine Interview: "Success Is Not a Straight Line"',
      fr: 'Interview Magazine The Curioscope: "Le Succès N\'est Pas Une Ligne Droite"',
    },
    subtitle: {
      en: 'How Nfor Nde Nyambi Turned a Student Struggle into NdeTek Papers (2,400+ Users)',
      fr: 'Comment Nfor Nde Nyambi a transformé une difficulté étudiante en NdeTek Papers (2 400+ Utilisateurs)',
    },
    summary: {
      en: 'Featured on the front page of The Curioscope First Edition by journalists Esunge Melvin Akella & Nah Emmanuella, detailing the growth of NdeTek Papers to 2,400+ registered university students.',
      fr: 'À la une de la première édition du journal The Curioscope par Esunge Melvin Akella & Nah Emmanuella, détaillant l\'essor de NdeTek Papers auprès de 2 400+ étudiants.',
    },
    fullWriteUp: {
      en: `"Success is not a straight line: How Nfor Nde Nyambi Built NdeTek Papers."

This comprehensive article written by journalists Esunge Melvin Akella and Nah Emmanuella highlights how Nfor Nde Nyambi addressed the chronic shortage of past examination papers across Cameroon universities.

Key highlights:
- Founded in 2023 and officially launched in 2024, NdeTek Papers serves students across University of Buea, University of Bamenda, HIBMAT (HUIB) Buea, and Landmark Metropolitan University.
- Over 2,400 registered students actively preparing for exams.
- Subscription model (1,050 FCFA/semester) and crowdsourced incentive model paying 50 FCFA to students per uploaded verified paper.
- Nfor's background growing up in Ndop/Mamfe and his message: "Never see failure as the end. Keep moving."`,
      fr: `"Le succès n'est pas une ligne droite: Comment Nfor Nde Nyambi a créé NdeTek Papers."

Cet article approfondi rédigé par les journalistes Esunge Melvin Akella et Nah Emmanuella retrace comment Nfor Nde Nyambi a pallié le manque récurrent d'épreuves d'examen dans les universités camerounaises.

Points forts:
- Fondée en 2023 et lancée en 2024, NdeTek Papers dessert les étudiants de l'Université de Buea, Bamenda, HIBMAT et Landmark.
- Plus de 2 400 étudiants inscrits préparant leurs examens.
- Modèle d'abonnement (1 050 FCFA/semestre) et incitation des étudiants par rémunération de 50 FCFA par épreuve vérifiée.
- Message d'espoir: "Ne voyez jamais l'échec comme une fin. Avancez toujours."`,
    },
    featuredImage: '/media/interview_with_emmanuella/nde_in_office.jpeg',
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
        alt: 'The Curioscope PDF interview article with Nfor Nde Nyambi',
      },
    ],
  },
  {
    id: 'odc-hackathon-jury',
    category: 'jury',
    date: 'June 18 - 20, 2026',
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
      en: `For three days (June 18-20, 2026), Nfor Nde Nyambi was honored to serve as an official Jury Member at the "Let's Code for the Planet" Hackathon, organized by Orange Cameroun at the Orange Digital Center (ODC), University of Buea.

The competition convened young developers, UI/UX designers, and innovators pitching software solutions to solve local environmental challenges, including:
- Smart waste management systems
- Energy resource optimization
- Circular economy and sustainability applications

As a jury member, Nfor evaluated projects based on technical feasibility, market viability, scalability, and code architecture, providing critical feedback to emerging African tech talent.`,
      fr: `Pendant trois jours (18-20 juin 2026), Nfor Nde Nyambi a eu le privilège de servir comme Membre officiel du Jury lors du Hackathon "Let's Code for the Planet", organisé par Orange Cameroun à l'ODC de l'Université de Buea.

L'événement a rassemblé de jeunes développeurs et innovateurs présentant des solutions numériques face aux défis environnementaux:
- Gestion intelligente des déchets
- Optimisation des ressources énergétiques
- Applications d'économie circulaire et de développement durable

Nfor a évalué les prototypes selon la faisabilité technique, la viabilité et l'architecture logicielle.`,
    },
    tools: ['Jury Evaluation', 'Technical Assessment', 'Sustainability Tech', 'Orange Cameroun'],
    featuredImage: '/media/odc_hackathon/media/1782152392260.jpeg',
    links: [
      {
        label: 'LinkedIn Official Event Post',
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
        alt: 'Nfor Nde Nyambi Jury member photo Orange Digital Center',
      },
      {
        type: 'image',
        url: '/media/odc_hackathon/media/1782152389163.jpeg',
        caption: {
          en: 'Opening ceremony of Let\'s Code for the Planet Hackathon',
          fr: 'Cérémonie d\'ouverture du hackathon Let\'s Code for the Planet',
        },
        alt: 'Hackathon opening ceremony ODC Buea',
      },
      {
        type: 'image',
        url: '/media/odc_hackathon/media/1782152390072.jpeg',
        caption: {
          en: 'Participants working in teams during 3-day hackathon',
          fr: 'Participants travaillant en équipe pendant le hackathon de 3 jours',
        },
        alt: 'Hackathon team hacking session',
      },
      {
        type: 'image',
        url: '/media/odc_hackathon/media/1782152391312.jpeg',
        caption: {
          en: 'Nfor Nde Nyambi evaluating hackathon team project presentations',
          fr: 'Nfor Nde Nyambi évaluant les présentations des équipes du hackathon',
        },
        alt: 'Nfor Nde Nyambi judging hackathon participants',
      },
      {
        type: 'image',
        url: '/media/odc_hackathon/media/1782152392084.jpeg',
        caption: {
          en: 'Jury deliberation session at Orange Digital Center',
          fr: 'Session de délibération du jury au Centre Digital Orange',
        },
        alt: 'Jury deliberation session',
      },
      {
        type: 'image',
        url: '/media/odc_hackathon/media/1782152394984.jpeg',
        caption: {
          en: 'Final awards ceremony for winning green tech teams',
          fr: 'Cérémonie de remise des prix aux équipes gagnantes en green tech',
        },
        alt: 'Hackathon winners awards ceremony',
      },
    ],
  },
];

export function getEventById(id: string): PortfolioEvent | undefined {
  return portfolioEvents.find((evt) => evt.id === id);
}

export function getAllEventIds(): string[] {
  return portfolioEvents.map((evt) => evt.id);
}
