import photoMeta from "./photos.generated.json";
import { projects as allProjectList } from "./projects";

export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, { label: string; short: string }> = {
  en: { label: "English", short: "EN" },
  fr: { label: "Français", short: "FR" },
};

export const profile = {
  name: "Nzokou Kengne Daren Forlan",
  displayName: "Nk Forlan",
  initials: "NF",
  title: "Full-Stack & DevOps Engineer",
  location: {
    en: "Douala, Cameroon",
    fr: "Douala, Cameroun",
  },
  // Public email: shown on the site, CV and JSON-LD.
  publicEmail: "contact@nkforlan.tech",
  // Form email: where FormSubmit delivers messages. Works before email forwarding is active.
  formEmail: "nzokouforlan@gmail.com",
  phoneDisplay: "+237 690 409 736",
  whatsappNumber: "237690409736",
  whatsappGreeting: {
    en: "Hello Forlan, I visited your portfolio and would like to talk.",
    fr: "Bonjour Forlan, j'ai visité votre portfolio et j'aimerais discuter avec vous.",
  },
  github: "https://github.com/Diego23436",
  // No LinkedIn yet. Components only show the link when this is set.
  linkedin: null as string | null,
  siteUrl: "https://nkforlan.tech",
  resume: {
    en: "/resume/Nk%20Forlan%20CV%20EN.pdf",
    fr: "/resume/Nk%20Forlan%20CV%20FR.pdf",
  },
  photos: {
    portrait: {
      // Made by "npm run photos" from forlan-portrait.jpg (4:5 crop, face in the upper third).
      src: "/images/profile/hero-front.webp",
      width: 720,
      height: 900,
      alt: {
        en: "Portrait of Nk Forlan in a white shirt, smiling with a thumbs up on a village road",
        fr: "Portrait de Nk Forlan en chemise blanche, souriant, pouce levé, sur un chemin de terre",
      },
    },
    headshot: {
      src: "/images/profile/hero-back.webp",
      width: 960,
      height: 1200,
      alt: {
        en: "Close portrait of Nk Forlan in a dark striped polo with a shoulder bag",
        fr: "Portrait rapproché de Nk Forlan en polo rayé sombre avec une sacoche",
      },
    },
    // Transparent cut-out for the hero. Swap public/images/profile/cutout.png, then run "npm run photos".
    // Sizes come from src/data/photos.generated.json (written by that script).
    cutout: photoMeta.cutout
      ? {
          variants: photoMeta.cutout.variants.map((variant) => ({
            src: `/images/profile/${variant.file}`,
            width: variant.width,
            height: variant.height,
          })),
          alt: {
            en: "Nk Forlan, cut-out portrait in a dark striped polo, thumbs up",
            fr: "Nk Forlan, portrait détouré en polo rayé sombre, pouce levé",
          },
        }
      : null,
    fullBody: {
      src: "/images/profile/about.webp",
      width: 560,
      height: 700,
      alt: {
        en: "Nk Forlan standing in front of a green hedge, wearing a knitted sweater",
        fr: "Nk Forlan debout devant une haie verte, portant un pull en maille",
      },
    },
  },
};

export function whatsappLink(lang: Locale): string {
  return `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(profile.whatsappGreeting[lang])}`;
}

export const content = {
  en: {
    meta: {
      title: "Nk Forlan | Full-Stack & DevOps Engineer in Douala",
      description:
        "Portfolio of Nk Forlan, a full-stack and DevOps engineer in Douala, Cameroon. Web apps, APIs, DevOps and business websites, from data model to production server.",
    },
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      services: "Services",
      resume: "Resume",
      contact: "Contact",
    },
    actions: {
      viewProjects: "View Projects",
      contactMe: "Contact Me",
      downloadCv: "Download CV",
      englishCv: "English CV",
      frenchCv: "French CV",
      unavailable: "Coming soon",
      viewCaseStudy: "View Case Study",
      viewLive: "Go live",
      viewRepo: "Repository",
      backToProjects: "Back to Projects",
      emailMe: "Email Me",
      openMailApp: "Open Mail App",
      openGmail: "Open Gmail",
      copyEmail: "Copy Email",
      copiedEmail: "Email copied.",
      whatsapp: "WhatsApp",
      github: "GitHub",
      linkedin: "LinkedIn",
      theme: "Theme",
      menu: "Menu",
      letsTalk: "Let's talk",
      skipToContent: "Skip to content",
      mainNav: "Main navigation",
      mobileNav: "Mobile navigation",
    },
    hero: {
      status: "Available for work · Douala, CM · UTC+1",
      statusShort: "Available · Douala",
      clock: "in Douala",
      lead: "I",
      ship: "ship",
      words: ["SaaS.", "APIs.", "pipelines.", "products."],
      sentence: "I ship SaaS, APIs, pipelines and products.",
      sub: "Full-Stack & DevOps engineer. I build web apps and put them online, from data model to server.",
      primary: "See my work",
      copy: "Copy email",
      copied: "Copied ✓",
      copyFailed: "Copy failed. Use the Contact page.",
      // Team projects: Stocky, Easy Klin, SmartQueue.
      counters: [
        { value: allProjectList.length, label: "projects" },
        { value: 3, label: "team projects" },
        { value: 2, label: "languages" },
      ],
      chips: { work: "Let's work together", chat: "Chat on WhatsApp", lang: "Lire en français" },
      marquee: ["FULL-STACK", "DEVOPS", "SAAS", "API DESIGN", "CI/CD"],
    },
    about: {
      intro: "I build websites and apps for businesses.",
      paragraphs: [
        "I am a full-stack and DevOps engineer in Douala, Cameroon. I build web apps and websites, and I put them online.",
        "I also tutor mathematics, so I am used to explaining things simply.",
      ],
      meta: "Douala, Cameroon · Open to remote work · EN / FR",
      photoCaption: "Douala, 2026",
      now: {
        title: "Now",
        updated: "Updated Nov 2026",
        items: [
          "Building SaaS products with small teams.",
          "BTech year 3 at IUC: DevOps & Kubernetes, Network Management.",
          "Backend work on NestJS APIs.",
        ],
      },
      pathTitle: "Path",
    },
    skills: {
      title: "Tech Stack",
      legendTitle: "Level legend",
      filterLabel: "Filter by group",
      filterAll: "All",
      usedIn: "Used in",
      close: "Close",
      canvasLabel: "Tech stack map. Each logo opens its level and the projects where I used it.",
      levels: {
        expert: { label: "Expert", hint: "daily use in production" },
        advanced: { label: "Advanced", hint: "delivered real projects with it" },
        working: { label: "Working knowledge", hint: "used in course or side projects" },
      },
    },
    proSkills: {
      title: "Professional Skills",
      items: [
        { icon: "lucide:blocks", short: true, title: "Software architecture & system design", proof: "I plan the structure and the data first." },
        { icon: "lucide:file-text", short: false, title: "Requirements & specifications", proof: "I write down what we will build before starting." },
        { icon: "lucide:layout-dashboard", short: false, title: "Agile, ticket-based delivery", proof: "I work in short steps you can follow." },
        { icon: "lucide:git-pull-request", short: true, title: "Code review & Git discipline", proof: "Code is checked before release." },
        { icon: "lucide:flask-conical", short: false, title: "Test-first development", proof: "I test what I build." },
        { icon: "lucide:users", short: true, title: "Technical leadership", proof: "I have led small teams." },
        { icon: "lucide:languages", short: false, title: "Client communication (EN/FR)", proof: "I explain things simply, in English or French." },
        { icon: "lucide:rocket", short: true, title: "Production mindset", proof: "A project is done when it is online." },
      ],
    },
    projects: {
      title: "Selected work",
      all: "All projects",
      allTitle: "Projects",
      count: "projects",
      filterLabel: "Filter projects",
      filters: { all: "All", saas: "SaaS", client: "Client", team: "Team", devops: "DevOps", app: "App" },
      emptyFilter: "No project in this filter yet.",
      seeAll: "See all projects",
      liveTitle: "Live",
      buildingTitle: "In progress",
      live: "Live",
      building: "Building",
      private: "private",
      galleryTitle: "Screens",
      galleryOpen: "Open screenshot",
      galleryClose: "Close",
      galleryPrev: "Previous screenshot",
      galleryNext: "Next screenshot",
      shotDesktop: "desktop",
      shotMobile: "phone",
      shotFull: "full page",
    },
    buildingPage: {
      title: "Still building",
      line: "I am still working on this project.",
      about: "About the project",
      part: "My part",
      progress: "See progress",
      caseStudy: "Read the case study",
      seeLive: "See live projects",
      contact: "Ask me about it",
    },
    projectDetail: {
      back: "All projects",
      role: "My role",
      team: "Team",
      year: "Year",
      status: "Status",
      stack: "Stack",
      problem: "Problem",
      solution: "Solution",
      result: "Result",
      confidential: "Client project, code private",
      nextProject: "Next project",
      onThisPage: "On this page",
      sections: { overview: "Overview", architecture: "Architecture", highlights: "Highlights", learning: "Learning" },
      diagramLabel: "Architecture diagram",
    },
    pipeline: {
      title: "From idea to launch",
      stages: [
        { key: "spec", title: "Plan", line: "We agree on what to build.", proof: "a short written plan" },
        { key: "erd", title: "Data", line: "I plan the data first.", proof: "what to store" },
        { key: "tickets", title: "Tasks", line: "I split the work into small tasks.", proof: "a task board" },
        { key: "code", title: "Build", line: "I build it step by step.", proof: "NestJS · Next.js · TypeScript" },
        { key: "review", title: "Check", line: "I check the code before adding it.", proof: "code review" },
        { key: "ci", title: "Test", line: "Automatic tests run on changes.", proof: "GitLab CI" },
        { key: "deploy", title: "Launch", line: "I put it online.", proof: "domain · server" },
      ],
      terminalLabel: "Deploy log",
    },
    education: {
      title: "Education",
      items: [
        {
          period: "2024 – 2027 (expected)",
          when: "2024–27",
          line: "Year 3 (2026-27). Courses in English, including DevOps & Kubernetes.",
          title: "Bachelor of Technology (BTech) in Computer Science Engineering",
          place: "Institut Universitaire de la Côte (IUC), Douala",
          body: "Now in year 3 (2026-27). Courses are taught in English, including DevOps & Kubernetes and Network Management & Monitoring.",
        },
        {
          period: "2021 – 2023",
          when: "2021–23",
          line: "GCE Advanced Level 2023. GCE Ordinary Level 2021.",
          title: "GCE Advanced Level (2023) and GCE Ordinary Level (2021)",
          place: "GBHS Bobongo Petit Paris",
          body: "GCE Ordinary Level in 2021 and GCE Advanced Level in 2023.",
        },
      ],
    },
    experience: {
      title: "Experience",
      items: [
        {
          period: "24 Aug 2026 – 10 Oct 2026",
          when: "2026",
          line: "Led Stocky's design and build: architecture, data model, auth, deployment on a VPS.",
          cvPoints: [
            "Led a team of 3 building Stocky, a stock and sales platform for electronics shops.",
            "Designed the architecture and data model, with separate data for each shop.",
            "Built authentication, the audit log and subscriptions.",
            "Set up the server (VPS) and the domain, stocky.host.",
          ],
          title: "Software Engineering Intern",
          place: "Fast and Sure Travel SARL, Douala",
          body: "Worked in the IT team at the Douala branch. Led the design and build of Stocky, a multi-tenant SaaS, with a small team: architecture, data model, authentication, and deployment on a VPS with its own domain.",
        },
        {
          // TODO: exact start and end dates of Easy Klin.
          period: "2026 (in progress)",
          when: "2026",
          line: "NestJS API tickets with tests, on GitLab with CI and SonarQube.",
          cvPoints: [
            "Build features on the NestJS API of a laundry platform with several branches.",
            "Delivered customer profiles with addresses, service combinations and sales counting, with tests.",
            "Work in sprints on GitLab: merge requests, code review, CI and SonarQube checks.",
          ],
          title: "Backend Developer (team project)",
          place: "Easy Klin",
          body: "Backend developer on the NestJS API of a multi-agency laundry platform. Self-hosted GitLab, ticket-based sprints, rebase before merge request, CI pipelines, SonarQube quality gate and test-first work. Delivered several tickets (customer profile with addresses, catalogue service-combination logic, sales counting) with their tests.",
        },
        {
          // TODO: add the start year of freelance work.
          period: "Ongoing",
          when: "Ongoing",
          line: "Web apps and websites for local businesses and institutions.",
          cvPoints: [
            "Build websites and web apps directly for clients, in English and French.",
            "Built an online document-ordering platform on my own, from data model to launch.",
            "Built websites for a clinic, and for a car garage in Douala.",
          ],
          title: "Freelance Full-Stack Developer",
          place: "Independent",
          body: "Web apps and websites for local businesses and institutions: back-office tools, online services, education platforms and showcase sites.",
        },
      ],
    },
    services: {
      title: "What I build",
      whatYouGet: "What you get",
      items: [
        {
          icon: "lucide:layers",
          title: "SaaS & Web Applications",
          pitch: "Web platforms and back-office tools that handle real business data.",
          bullets: [
            "Web platforms with roles, data and customer accounts",
            "Dashboards and admin tools",
            "REST APIs with clean documentation",
            "Roles and permissions",
          ],
        },
        {
          icon: "lucide:globe",
          title: "Business Websites",
          pitch: "Fast, bilingual websites for businesses, organisations and professionals.",
          bullets: [
            "French and English versions",
            "Fast and mobile-friendly pages",
            "Ready for search engines (SEO)",
            "Contact form and WhatsApp link",
          ],
        },
        {
          icon: "lucide:server",
          title: "DevOps & Deployment",
          pitch: "I put your app online and keep updates simple.",
          bullets: [
            "Docker containers",
            "CI/CD pipelines",
            "VPS setup and hardening",
            "Domains, DNS and SSL",
          ],
        },
      ],
      cta: {
        title: "Have a project? Let's talk",
        body: "Tell me what you need and I will reply with next steps.",
      },
    },
    contactPage: {
      title: "Contact",
      headBefore: "Let's ",
      headItalic: "build",
      headAfter: " something.",
      reply: "I usually reply within 24h",
      email: { label: "Email", copy: "Copy", mail: "Open mail app", copied: "Copied ✓", failed: "Copy failed. Use the mail app." },
      whatsapp: { label: "WhatsApp", open: "Open" },
      form: {
        label: "Form",
        open: "Write a message",
        close: "Close",
        name: "Name",
        email: "Your email",
        subject: "Subject",
        message: "Message",
        submit: "Send message",
        sending: "Sending...",
        invalidName: "Enter your name.",
        invalidEmail: "Enter a valid email.",
        invalidSubject: "Add a subject.",
        invalidMessage: "Write a message.",
        sent: "message sent · I usually reply within 24h",
        error: "The message could not be sent. Try email or WhatsApp.",
      },
    },
    palette: {
      open: "Open command palette",
      placeholder: "Type a command or search...",
      empty: "No match",
      results: "results",
      close: "Close",
      hint: "↵ to run · esc to close",
      groups: { navigate: "Navigate", projects: "Projects", actions: "Actions" },
      actions: {
        copyEmail: "Copy email",
        whatsapp: "Open WhatsApp",
        cvEn: "Download CV (English)",
        cvFr: "Download CV (French)",
        theme: "Toggle theme",
        lang: "Switch to French",
      },
      egg: {
        label: "sudo hire forlan",
        cmd: "$ sudo hire forlan",
        password: "[sudo] password for recruiter: ********",
        granted: "access granted ✓",
        opening: "opening WhatsApp…",
        link: "tap here if it did not open",
      },
    },
    footer: { build: "deployed from Douala", cv: "CV" },
  },
  fr: {
    meta: {
      title: "Nk Forlan | Ingénieur Full-Stack & DevOps à Douala",
      description:
        "Portfolio de Nk Forlan, ingénieur full-stack et DevOps à Douala, au Cameroun. Applications web, APIs, DevOps et sites d'entreprise, du modèle de données au serveur de production.",
    },
    nav: {
      home: "Accueil",
      about: "À propos",
      projects: "Projets",
      services: "Services",
      resume: "CV",
      contact: "Contact",
    },
    actions: {
      viewProjects: "Voir les projets",
      contactMe: "Me contacter",
      downloadCv: "Télécharger le CV",
      englishCv: "CV anglais",
      frenchCv: "CV français",
      unavailable: "Bientôt disponible",
      viewCaseStudy: "Voir l'étude de cas",
      viewLive: "Voir en ligne",
      viewRepo: "Dépôt",
      backToProjects: "Retour aux projets",
      emailMe: "Email",
      openMailApp: "Ouvrir l'app mail",
      openGmail: "Ouvrir Gmail",
      copyEmail: "Copier l'email",
      copiedEmail: "Email copié.",
      whatsapp: "WhatsApp",
      github: "GitHub",
      linkedin: "LinkedIn",
      theme: "Thème",
      menu: "Menu",
      letsTalk: "Parlons-en",
      skipToContent: "Aller au contenu",
      mainNav: "Navigation principale",
      mobileNav: "Navigation mobile",
    },
    hero: {
      status: "Disponible · Douala, CM · UTC+1",
      statusShort: "Disponible · Douala",
      clock: "à Douala",
      lead: "Je",
      ship: "déploie",
      words: ["des SaaS.", "des API.", "des pipelines.", "des produits."],
      sentence: "Je déploie des SaaS, des API, des pipelines et des produits.",
      sub: "Ingénieur full-stack et DevOps. Je crée des applications web et les mets en ligne, des données au serveur.",
      primary: "Voir mes projets",
      copy: "Copier l'email",
      copied: "Copié ✓",
      copyFailed: "Copie impossible. Utilisez la page Contact.",
      counters: [
        { value: allProjectList.length, label: "projets" },
        { value: 3, label: "projets d'équipe" },
        { value: 2, label: "langues" },
      ],
      chips: { work: "Travaillons ensemble", chat: "Discutons sur WhatsApp", lang: "Read in English" },
      marquee: ["FULL-STACK", "DEVOPS", "SAAS", "CONCEPTION D'API", "CI/CD"],
    },
    about: {
      intro: "Je crée des sites et des applications pour les entreprises.",
      paragraphs: [
        "Je suis ingénieur full-stack et DevOps à Douala. Je crée des applications et des sites web, puis je les mets en ligne.",
        "Je donne aussi des cours de mathématiques : j'ai l'habitude d'expliquer simplement.",
      ],
      meta: "Douala, Cameroun · Ouvert au travail à distance · EN / FR",
      photoCaption: "Douala, 2026",
      now: {
        title: "En ce moment",
        updated: "Mis à jour nov. 2026",
        items: [
          "Création de produits SaaS avec de petites équipes.",
          "BTech 3e année à l'IUC : DevOps & Kubernetes, Administration réseau.",
          "Travail backend sur des APIs NestJS.",
        ],
      },
      pathTitle: "Parcours",
    },
    skills: {
      title: "Stack technique",
      legendTitle: "Légende des niveaux",
      filterLabel: "Filtrer par groupe",
      filterAll: "Tous",
      usedIn: "Utilisé dans",
      close: "Fermer",
      canvasLabel: "Carte de la stack. Chaque logo ouvre son niveau et les projets où je l'ai utilisé.",
      levels: {
        expert: { label: "Expert", hint: "usage quotidien en production" },
        advanced: { label: "Avancé", hint: "utilisé dans de vrais projets mis en ligne" },
        working: { label: "Notions pratiques", hint: "utilisé en cours ou en projets perso" },
      },
    },
    proSkills: {
      title: "Compétences professionnelles",
      items: [
        { icon: "lucide:blocks", short: true, title: "Architecture logicielle & conception de systèmes", proof: "Je prépare d'abord la structure et les données." },
        { icon: "lucide:file-text", short: false, title: "Besoins & spécifications", proof: "J'écris ce qu'on va construire avant de commencer." },
        { icon: "lucide:layout-dashboard", short: false, title: "Méthode agile par tickets", proof: "J'avance par petites étapes que vous pouvez suivre." },
        { icon: "lucide:git-pull-request", short: true, title: "Revue de code & rigueur Git", proof: "Le code est relu avant la mise en ligne." },
        { icon: "lucide:flask-conical", short: false, title: "Développement test-first", proof: "Je teste ce que je construis." },
        { icon: "lucide:users", short: true, title: "Leadership technique", proof: "J'ai dirigé de petites équipes." },
        { icon: "lucide:languages", short: false, title: "Communication client (EN/FR)", proof: "J'explique simplement, en français ou en anglais." },
        { icon: "lucide:rocket", short: true, title: "Esprit production", proof: "Un projet est fini quand il est en ligne." },
      ],
    },
    projects: {
      title: "Projets choisis",
      all: "Tous les projets",
      allTitle: "Projets",
      count: "projets",
      filterLabel: "Filtrer les projets",
      filters: { all: "Tous", saas: "SaaS", client: "Client", team: "Équipe", devops: "DevOps", app: "Application" },
      emptyFilter: "Aucun projet dans ce filtre pour l'instant.",
      seeAll: "Voir tous les projets",
      liveTitle: "En ligne",
      buildingTitle: "En cours",
      live: "En ligne",
      building: "En construction",
      private: "privé",
      galleryTitle: "Écrans",
      galleryOpen: "Ouvrir la capture",
      galleryClose: "Fermer",
      galleryPrev: "Capture précédente",
      galleryNext: "Capture suivante",
      shotDesktop: "ordinateur",
      shotMobile: "téléphone",
      shotFull: "page entière",
    },
    buildingPage: {
      title: "En construction",
      line: "Je travaille encore sur ce projet.",
      about: "À propos du projet",
      part: "Mon rôle",
      progress: "Voir l'avancement",
      caseStudy: "Lire l'étude de cas",
      seeLive: "Voir les projets en ligne",
      contact: "M'en parler",
    },
    projectDetail: {
      back: "Tous les projets",
      role: "Mon rôle",
      team: "Équipe",
      year: "Année",
      status: "Statut",
      stack: "Stack",
      problem: "Problème",
      solution: "Solution",
      result: "Résultat",
      confidential: "Projet client, code privé",
      nextProject: "Projet suivant",
      onThisPage: "Sur cette page",
      sections: { overview: "Aperçu", architecture: "Architecture", highlights: "Points forts", learning: "Apprentissage" },
      diagramLabel: "Schéma d'architecture",
    },
    pipeline: {
      title: "De l'idée au lancement",
      stages: [
        { key: "spec", title: "Plan", line: "On se met d'accord sur quoi construire.", proof: "un court plan écrit" },
        { key: "erd", title: "Données", line: "Je prépare d'abord les données.", proof: "quoi enregistrer" },
        { key: "tickets", title: "Tâches", line: "Je découpe le travail en petites tâches.", proof: "un tableau de tâches" },
        { key: "code", title: "Code", line: "Je construis étape par étape.", proof: "NestJS · Next.js · TypeScript" },
        { key: "review", title: "Relecture", line: "Je relis le code avant de l'ajouter.", proof: "revue de code" },
        { key: "ci", title: "Tests", line: "Des tests automatiques vérifient les changements.", proof: "GitLab CI" },
        { key: "deploy", title: "Mise en ligne", line: "Je le mets en ligne.", proof: "domaine · serveur" },
      ],
      terminalLabel: "Journal de déploiement",
    },
    education: {
      title: "Formation",
      items: [
        {
          period: "2024 – 2027 (prévu)",
          when: "2024–27",
          line: "3e année (2026-27). Cours en anglais, dont DevOps & Kubernetes.",
          title: "Bachelor of Technology (BTech) en Ingénierie Informatique",
          place: "Institut Universitaire de la Côte (IUC), Douala",
          body: "Actuellement en 3e année (2026-27). Les cours sont donnés en anglais, notamment DevOps & Kubernetes et Administration & supervision réseau.",
        },
        {
          period: "2021 – 2023",
          when: "2021–23",
          line: "GCE Advanced Level 2023. GCE Ordinary Level 2021.",
          title: "GCE Advanced Level (2023) et GCE Ordinary Level (2021)",
          place: "GBHS Bobongo Petit Paris",
          body: "GCE Ordinary Level en 2021 et GCE Advanced Level en 2023.",
        },
      ],
    },
    experience: {
      title: "Expérience",
      items: [
        {
          period: "24 août 2026 – 10 oct. 2026",
          when: "2026",
          line: "J'ai mené la conception et le développement de Stocky : architecture, modèle de données, authentification, déploiement sur un VPS.",
          cvPoints: [
            "J'ai dirigé une équipe de 3 sur Stocky, une plateforme de stock et de ventes pour boutiques d'électronique.",
            "J'ai conçu l'architecture et le modèle de données, avec des données séparées par boutique.",
            "J'ai développé l'authentification, le journal d'audit et les abonnements.",
            "J'ai configuré le serveur (VPS) et le domaine, stocky.host.",
          ],
          title: "Stagiaire en ingénierie logicielle",
          place: "Fast and Sure Travel SARL, Douala",
          body: "Stage dans l'équipe IT de l'agence de Douala. J'ai mené la conception et le développement de Stocky, un SaaS multi-tenant, avec une petite équipe : architecture, modèle de données, authentification et déploiement sur un VPS avec son propre domaine.",
        },
        {
          // TODO: exact start and end dates of Easy Klin.
          period: "2026 (en cours)",
          when: "2026",
          line: "Tickets sur l'API NestJS avec tests, sur GitLab avec CI et SonarQube.",
          cvPoints: [
            "Je développe des fonctionnalités sur l'API NestJS d'une plateforme de pressing à plusieurs agences.",
            "Livré : profils clients avec adresses, combinaisons de services et comptage des ventes, avec tests.",
            "Travail en sprints sur GitLab : merge requests, revue de code, CI et contrôles SonarQube.",
          ],
          title: "Développeur backend (projet d'équipe)",
          place: "Easy Klin",
          body: "Développeur backend sur l'API NestJS d'une plateforme de pressing multi-agences. GitLab auto-hébergé, sprints par tickets, rebase avant merge request, pipelines CI, quality gate SonarQube et développement guidé par les tests. Plusieurs tickets réalisés (profil client avec adresses, logique de combinaison de services du catalogue, comptage des ventes) avec leurs tests.",
        },
        {
          // TODO: add the start year of freelance work.
          period: "En cours",
          when: "En cours",
          line: "Applications et sites web pour des entreprises et institutions locales.",
          cvPoints: [
            "Je crée des sites et des applications web directement pour des clients, en français et en anglais.",
            "J'ai développé seul une plateforme de commande de documents, du modèle de données à la mise en ligne.",
            "J'ai créé les sites d'une clinique, et d'un garage automobile à Douala.",
          ],
          title: "Développeur full-stack freelance",
          place: "Indépendant",
          body: "Applications et sites web pour des entreprises et institutions locales : outils de back-office, services en ligne, plateformes éducatives et sites vitrines.",
        },
      ],
    },
    services: {
      title: "Ce que je construis",
      whatYouGet: "Ce que vous obtenez",
      items: [
        {
          icon: "lucide:layers",
          title: "SaaS & applications web",
          pitch: "Des plateformes web et des outils de back-office qui gèrent de vraies données métier.",
          bullets: [
            "Plateformes web avec rôles, données et comptes clients",
            "Tableaux de bord et outils d'administration",
            "APIs REST bien documentées",
            "Rôles et permissions",
          ],
        },
        {
          icon: "lucide:globe",
          title: "Sites web d'entreprise",
          pitch: "Des sites rapides et bilingues pour entreprises, organisations et professionnels.",
          bullets: [
            "Versions française et anglaise",
            "Pages rapides et adaptées au mobile",
            "Prêt pour le référencement (SEO)",
            "Formulaire de contact et lien WhatsApp",
          ],
        },
        {
          icon: "lucide:server",
          title: "DevOps & déploiement",
          pitch: "Je mets votre application en ligne, avec des mises à jour simples.",
          bullets: [
            "Conteneurs Docker",
            "Pipelines CI/CD",
            "Mise en place et sécurisation de VPS",
            "Domaines, DNS et SSL",
          ],
        },
      ],
      cta: {
        title: "Un projet ? Parlons-en",
        body: "Dites-moi votre besoin, je vous réponds avec la suite.",
      },
    },
    contactPage: {
      title: "Contact",
      headBefore: "",
      headItalic: "Construisons",
      headAfter: " quelque chose.",
      reply: "Je réponds en général sous 24 h",
      email: { label: "Email", copy: "Copier", mail: "Ouvrir l'app mail", copied: "Copié ✓", failed: "Copie impossible. Utilisez l'app mail." },
      whatsapp: { label: "WhatsApp", open: "Ouvrir" },
      form: {
        label: "Formulaire",
        open: "Écrire un message",
        close: "Fermer",
        name: "Nom",
        email: "Votre email",
        subject: "Sujet",
        message: "Message",
        submit: "Envoyer le message",
        sending: "Envoi...",
        invalidName: "Entrez votre nom.",
        invalidEmail: "Entrez un email valide.",
        invalidSubject: "Ajoutez un sujet.",
        invalidMessage: "Écrivez un message.",
        sent: "message envoyé · je réponds en général sous 24 h",
        error: "Le message n'a pas pu être envoyé. Essayez l'email ou WhatsApp.",
      },
    },
    palette: {
      open: "Ouvrir la palette de commandes",
      placeholder: "Tapez une commande ou cherchez...",
      empty: "Aucun résultat",
      results: "résultats",
      close: "Fermer",
      hint: "↵ pour lancer · échap pour fermer",
      groups: { navigate: "Aller à", projects: "Projets", actions: "Actions" },
      actions: {
        copyEmail: "Copier l'email",
        whatsapp: "Ouvrir WhatsApp",
        cvEn: "Télécharger le CV (anglais)",
        cvFr: "Télécharger le CV (français)",
        theme: "Changer de thème",
        lang: "Passer en anglais",
      },
      egg: {
        label: "sudo hire forlan",
        cmd: "$ sudo hire forlan",
        password: "[sudo] mot de passe pour recruteur : ********",
        granted: "accès autorisé ✓",
        opening: "ouverture de WhatsApp…",
        link: "touchez ici si rien ne s'ouvre",
      },
    },
    footer: { build: "déployé depuis Douala", cv: "CV" },
  },
} as const;

export { projects, liveProjects, buildingProjects, type Project, type Localized } from "./projects";
export { skillGroups, type Skill, type SkillGroup, type SkillLevel } from "./skills";

// Logos for the second marquee row under the hero.
export const marqueeTech = [
  { name: "React", icon: "simple-icons:react" },
  { name: "Next.js", icon: "simple-icons:nextdotjs" },
  { name: "NestJS", icon: "simple-icons:nestjs" },
  { name: "PostgreSQL", icon: "simple-icons:postgresql" },
  { name: "Docker", icon: "simple-icons:docker" },
  { name: "GitLab CI", icon: "simple-icons:gitlab" },
  { name: "Cloudflare", icon: "simple-icons:cloudflare" },
  { name: "Flutter", icon: "simple-icons:flutter" },
] as const;

/** The hero cut-out as one object (srcset, sizes, biggest file). Null when there is no cutout.png. */
export function cutoutImage() {
  const cutout = profile.photos.cutout;
  if (!cutout || cutout.variants.length === 0) return null;
  const sorted = [...cutout.variants].sort((a, b) => a.width - b.width);
  const biggest = sorted[sorted.length - 1];
  return {
    src: biggest.src,
    width: biggest.width,
    height: biggest.height,
    srcset: sorted.map((variant) => `${variant.src} ${variant.width}w`).join(", "),
    sizes: "(min-width: 768px) 40vw, 72vw",
  };
}

/** Lines of the deploy terminal under "From idea to launch". No numbers, nothing invented. */
export const deployLog = {
  title: "forlan@prod: ~/portfolio",
  illustrative: false,
  lines: [
    { kind: "cmd", text: "git push origin main" },
    { kind: "ok", label: "build passed", value: "" },
    { kind: "ok", label: "tests passed", value: "" },
    { kind: "ok", label: "deployed", value: "· nkforlan.tech" },
    { kind: "live", text: "live" },
  ],
} as const;

export const notFound = {
  en: { line: "404 · route not deployed", suggest: "suggest", back: "Return to main", fr: "Route non déployée." },
  fr: { line: "404 · route non déployée", suggest: "suggestions", back: "Retour à l'accueil", fr: "" },
} as const;
