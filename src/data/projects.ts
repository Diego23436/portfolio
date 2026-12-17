export type Localized<T = string> = { en: T; fr: T };

export type Category = "saas" | "client" | "team" | "devops" | "app";

export type ArchNode = {
  id: string;
  label: Localized;
  /** "simple-icons:..." for brands, "lucide:..." for general icons. */
  icon: string;
  /** Position on a 0-100 grid (x to the right, y down). */
  x: number;
  y: number;
};

export type Architecture = {
  nodes: readonly ArchNode[];
  /** [from id, to id] */
  edges: readonly (readonly [string, string])[];
};

export type Project = {
  slug: string;
  /** "main" projects get a full case study. "more" projects get a short card and page. */
  tier: "main" | "more";
  title: string;
  /** One line, 14 words max. */
  hook: Localized;
  /** Kind of project, shown above the title. */
  kind: Localized;
  /** Small mono tag, for example "SaaS · 2026". */
  tag: Localized;
  /** null = unknown (TODO), hidden in the UI. */
  year: string | null;
  categories: readonly Category[];
  role: Localized;
  /** Short real role, one format everywhere: "Solo · full-stack", "Lead · team of 4", "Backend · team project". */
  roleShort: Localized;
  /** null = unknown, the team line is hidden. */
  team: Localized | null;
  /** true = client project: hide the repository button and show a "code private" label. */
  confidential: boolean;
  /** Own label next to a hidden repo. null = the default "Client project, code private" from content.ts. */
  privateLabel?: Localized | null;
  /** "live": finished and online, shown first with real screenshots. "building": still in progress. */
  status: "live" | "building";
  problem: Localized | null;
  solution: Localized | null;
  /** Only true facts. null = hidden. */
  result: Localized | null;
  /** 4 items max, 12 words each. */
  highlights: Localized<readonly string[]>;
  learning: Localized | null;
  /** Only true numbers. Max 3. Empty = the strip is hidden. */
  metrics: readonly { value: string; label: Localized }[];
  /** null = no diagram. */
  architecture: Architecture | null;
  /** Empty = unknown (TODO), the stack chips are hidden. */
  stack: readonly string[];
  /** Three icons for the hover strip on the tile. */
  stackIcons: readonly string[];
  /** Address shown in the browser frame. null = nkforlan.tech/projects/<slug>. */
  frameUrl: string | null;
  /** Swap the .svg for a .webp screenshot later. */
  image: string;
  imageAlt: Localized;
  repoUrl: string | null;
  demoUrl: string | null;
  /** Label of the main button when it is not "Go live" (for example an app on GitHub). */
  cta?: Localized | null;
  /** Status word when it is not "Live" (for example a release candidate). */
  statusLabel?: Localized | null;
};

const same = (value: string): Localized => ({ en: value, fr: value });

const allProjects: readonly Project[] = [
  // ---------------------------------------------------------------- MAIN
  {
    slug: "stocky",
    tier: "main",
    title: "Stocky",
    hook: {
      en: "Stock, sales and repairs for electronics shops. One platform, separate data per shop.",
      fr: "Stock, ventes et réparations pour boutiques d'électronique. Une plateforme, des données séparées par boutique.",
    },
    kind: { en: "SaaS for electronics shops", fr: "SaaS pour boutiques d'électronique" },
    tag: same("SaaS · 2026"),
    year: "2026",
    categories: ["saas", "team", "devops"],
    roleShort: { en: "Lead · team of 3", fr: "Lead · équipe de 3" },
    role: {
      en: "Team lead during my internship at Fast and Sure Travel. I worked on the design, database, login, subscriptions and server.",
      fr: "Chef d'équipe pendant mon stage chez Fast and Sure Travel. J'ai travaillé sur la conception, la base de données, la connexion, les abonnements et le serveur.",
    },
    team: { en: "Team of 3", fr: "Équipe de 3" },
    confidential: true,
    privateLabel: { en: "Internship & personal project · code private", fr: "Projet de stage et personnel · code privé" },
    // TODO: ask Forlan for the status (In production / Beta / In development).
    status: "live",
    problem: {
      en: "Many phone and computer shops track stock and sales on paper or in Excel.",
      fr: "Beaucoup de boutiques de téléphones et d'ordinateurs suivent stock et ventes sur papier ou Excel.",
    },
    solution: {
      en: "One platform where each shop manages its stock, sales and repairs.",
      fr: "Une plateforme où chaque boutique gère son stock, ses ventes et ses réparations.",
    },
    result: {
      en: "Online at stocky.host.",
      fr: "En ligne sur stocky.host.",
    },
    highlights: {
      en: [
        "Each shop keeps its own data",
        "Sales, trade-ins, returns and repairs",
        "Shop subscriptions",
        "Built by a team of 3",
      ],
      fr: [
        "Chaque boutique garde ses données",
        "Ventes, reprises, retours et réparations",
        "Abonnements des boutiques",
        "Construit à trois",
      ],
    },
    learning: null,
    metrics: [{ value: "3", label: { en: "developers", fr: "développeurs" } }],
    architecture: {
      nodes: [
        { id: "browser", label: { en: "Browser", fr: "Navigateur" }, icon: "lucide:monitor", x: 0, y: 28 },
        { id: "web", label: same("Next.js"), icon: "simple-icons:nextdotjs", x: 33, y: 28 },
        { id: "api", label: same("NestJS API"), icon: "simple-icons:nestjs", x: 66, y: 28 },
        { id: "db", label: same("PostgreSQL · Prisma"), icon: "simple-icons:postgresql", x: 100, y: 28 },
        { id: "domain", label: same("stocky.host"), icon: "lucide:globe", x: 33, y: 74 },
        { id: "vps", label: same("Hostinger VPS"), icon: "lucide:server", x: 66, y: 74 },
      ],
      edges: [
        ["browser", "web"],
        ["web", "api"],
        ["api", "db"],
        ["domain", "vps"],
        ["vps", "api"],
      ],
    },
    stack: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "TypeScript", "Hostinger VPS"],
    stackIcons: ["simple-icons:nestjs", "simple-icons:nextdotjs", "simple-icons:postgresql"],
    frameUrl: "stocky.host",
    image: "/images/projects/stocky.svg",
    imageAlt: {
      en: "Stocky cover: a stock dashboard with a sidebar, sales figures and a bar chart",
      fr: "Couverture de Stocky : un tableau de bord de stock avec menu, chiffres de ventes et histogramme",
    },
    // TODO: add the repository link (or mark the project private).
    // Repository is private on purpose (internship project, no button).
    repoUrl: null,
    // stocky.host answered 200 on 2026-11-22.
    demoUrl: "https://stocky.host",
  },
  {
    slug: "bix",
    tier: "main",
    title: "Bix",
    hook: { en: "A screen recorder for Windows, with a built-in video editor.", fr: "Un enregistreur d'écran pour Windows, avec un éditeur vidéo intégré." },
    kind: { en: "Windows desktop app", fr: "Application de bureau Windows" },
    tag: { en: "Desktop app · 2026", fr: "Application · 2026" },
    year: "2026",
    categories: ["app"],
    roleShort: { en: "Personal project", fr: "Projet personnel" },
    role: { en: "I designed and built Bix on my own.", fr: "J'ai conçu et construit Bix seul." },
    team: null,
    confidential: false,
    status: "live",
    problem: null,
    solution: { en: "Record a screen, a window or a region, with system sound, microphone and camera bubble. Then edit in Bix Studio and export MP4, MP3 or GIF.", fr: "Enregistrez un écran, une fenêtre ou une zone, avec le son du système, le micro et une bulle caméra. Puis montez dans Bix Studio et exportez en MP4, MP3 ou GIF." },
    result: { en: "Version 1.0.0-rc.1 is ready, with a Windows installer.", fr: "La version 1.0.0-rc.1 est prête, avec un installateur Windows." },
    highlights: {
      en: [
        "Records a screen, a window or a region you draw",
        "Bix Studio: cut, re-record a voice, add music, text and blur",
        "Brings back a recording after a crash or power cut",
        "Includes a 30-minute recording test",
      ],
      fr: [
        "Enregistre un écran, une fenêtre ou une zone dessinée",
        "Bix Studio : couper, refaire une voix, ajouter musique, texte et flou",
        "Récupère un enregistrement après un plantage ou une coupure",
        "Inclut un test d'enregistrement de 30 minutes",
      ],
    },
    learning: null,
    metrics: [
      { value: "3", label: { en: "ways to record", fr: "façons d'enregistrer" } },
      { value: "3", label: { en: "export formats", fr: "formats d'export" } },
    ],
    architecture: null,
    stack: ["Electron", "React", "TypeScript", "Tailwind CSS", "FFmpeg"],
    stackIcons: ["simple-icons:electron", "simple-icons:react", "simple-icons:typescript"],
    frameUrl: null,
    image: "/images/projects/bix.webp",
    imageAlt: { en: "Bix Studio, the video editor: a timeline with video, voice and system sound tracks, and a title being edited", fr: "Bix Studio, l'éditeur vidéo : une timeline avec les pistes vidéo, voix et son système, et un titre en cours de modification" },
    repoUrl: "https://github.com/Diego23436/bix",
    demoUrl: "https://github.com/Diego23436/bix",
    cta: { en: "View on GitHub", fr: "Voir sur GitHub" },
    statusLabel: { en: "Release candidate", fr: "Version candidate" },
  },
  {
    slug: "oasis-doc",
    tier: "main",
    title: "Oasis-Doc",
    hook: {
      en: "Official documents, ordered online. Diploma equivalence is the flagship service.",
      fr: "Des documents officiels commandés en ligne. L'équivalence de diplôme en est le service phare.",
    },
    kind: { en: "Document services marketplace", fr: "Marketplace de services de documents" },
    tag: {
      en: "Client · Freelance",
      fr: "Client · Freelance",
    },
    year: "2026",
    categories: ["client", "saas"],
    roleShort: {
      en: "Freelance · full-stack",
      fr: "Freelance · full-stack",
    },
    role: {
      en: "Freelance developer, for a client.",
      fr: "Développeur freelance, pour un client.",
    },
    team: null,
    confidential: false,
    status: "live",
    problem: {
      en: "Getting official documents means going from office to office.",
      fr: "Obtenir des documents officiels oblige à courir d'un bureau à l'autre.",
    },
    solution: {
      en: "Customers order online in French or English, then pay through WhatsApp.",
      fr: "Les clients commandent en ligne en français ou en anglais, puis paient via WhatsApp.",
    },
    result: {
      en: "Online at oasisdocu.com.",
      fr: "En ligne sur oasisdocu.com.",
    },
    highlights: {
      en: [
        "Order online in French or English",
        "Each order has its own reference",
        "Payment arranged on WhatsApp",
        "A short promo video",
      ],
      fr: [
        "Commande en ligne en français ou anglais",
        "Chaque commande a sa référence",
        "Paiement organisé sur WhatsApp",
        "Une courte vidéo promo",
      ],
    },
    learning: null,
    metrics: [{ value: "2", label: { en: "languages, FR and EN", fr: "langues, FR et EN" } }],
    architecture: {
      nodes: [
        { id: "browser", label: { en: "Browser", fr: "Navigateur" }, icon: "lucide:monitor", x: 0, y: 30 },
        { id: "web", label: { en: "React + Vite · Cloudflare Pages", fr: "React + Vite · Cloudflare Pages" }, icon: "simple-icons:react", x: 50, y: 30 },
        { id: "supabase", label: { en: "Supabase · Auth, Postgres, RLS", fr: "Supabase · Auth, Postgres, RLS" }, icon: "simple-icons:supabase", x: 100, y: 30 },
        { id: "whatsapp", label: { en: "WhatsApp handoff", fr: "Transfert WhatsApp" }, icon: "simple-icons:whatsapp", x: 50, y: 78 },
      ],
      edges: [
        ["browser", "web"],
        ["web", "supabase"],
        ["web", "whatsapp"],
      ],
    },
    stack: ["React", "Vite", "Tailwind CSS", "Supabase", "Cloudflare Pages"],
    stackIcons: ["simple-icons:react", "simple-icons:supabase", "simple-icons:cloudflarepages"],
    frameUrl: "oasisdocu.com",
    image: "/images/projects/oasis-doc.svg",
    imageAlt: {
      en: "Oasis-Doc cover: order cards, a cart and a certified document",
      fr: "Couverture d'Oasis-Doc : cartes de commande, panier et document certifié",
    },
    repoUrl: "https://github.com/Dk202020-web/Oasis-Doc",
    demoUrl: "https://oasisdocu.com",
  },
  {
    slug: "easy-klin",
    tier: "main",
    title: "Easy Klin",
    hook: {
      en: "Laundry platform for multi-branch businesses. I built parts of the NestJS API.",
      fr: "Plateforme de pressing multi-agences. J'ai construit une partie de l'API NestJS.",
    },
    kind: { en: "Multi-agency laundry platform", fr: "Plateforme de pressing multi-agences" },
    tag: { en: "Team · Backend", fr: "Équipe · Backend" },
    // TODO: exact start and end dates.
    year: "2026",
    categories: ["team", "saas"],
    // TODO: team size, to write "Backend · team of N".
    roleShort: { en: "Backend · team project", fr: "Backend · projet d'équipe" },
    role: {
      en: "Backend developer in a team. I worked on the API, not the whole platform.",
      fr: "Développeur backend dans une équipe. J'ai travaillé sur l'API, pas sur toute la plateforme.",
    },
    team: { en: "Team project", fr: "Projet d'équipe" },
    confidential: true,
    privateLabel: { en: "Team project · code private", fr: "Projet d'équipe · code privé" },
    status: "building",
    problem: {
      en: "Laundries with several branches find it hard to follow orders, staff and prices.",
      fr: "Les pressings à plusieurs agences ont du mal à suivre commandes, personnel et prix.",
    },
    solution: {
      en: "A mobile app and a web dashboard for customers, staff and managers.",
      fr: "Une application mobile et un tableau de bord web pour clients, personnel et responsables.",
    },
    result: {
      en: "I built customer profiles and addresses, service options and sales counts.",
      fr: "J'ai développé les profils clients et adresses, les options de service et le comptage des ventes.",
    },
    highlights: {
      en: [
        "Customer profiles and addresses",
        "Laundry service options",
        "Sales counting",
        "Tests for my features",
      ],
      fr: [
        "Profils clients et adresses",
        "Options de service du pressing",
        "Comptage des ventes",
        "Des tests pour mes fonctionnalités",
      ],
    },
    learning: null,
    metrics: [
      { value: "4", label: { en: "user roles", fr: "rôles utilisateur" } },
      { value: "3", label: { en: "apps: mobile, web, API", fr: "applis : mobile, web, API" } },
    ],
    architecture: {
      nodes: [
        { id: "mobile", label: { en: "Flutter app", fr: "App Flutter" }, icon: "simple-icons:flutter", x: 0, y: 15 },
        { id: "admin", label: { en: "Next.js admin", fr: "Admin Next.js" }, icon: "simple-icons:nextdotjs", x: 0, y: 55 },
        { id: "api", label: same("NestJS API"), icon: "simple-icons:nestjs", x: 50, y: 35 },
        // TODO: ask Forlan which database Easy Klin uses. Generic until then.
        { id: "db", label: { en: "Database", fr: "Base de données" }, icon: "lucide:database", x: 100, y: 35 },
        { id: "ci", label: same("GitLab CI"), icon: "simple-icons:gitlab", x: 50, y: 85 },
        { id: "sonar", label: same("SonarQube"), icon: "simple-icons:sonarqubeserver", x: 100, y: 85 },
      ],
      edges: [
        ["mobile", "api"],
        ["admin", "api"],
        ["api", "db"],
        ["api", "ci"],
        ["ci", "sonar"],
      ],
    },
    stack: ["NestJS", "Next.js", "Flutter", "GitLab (self-hosted)", "CI/CD", "SonarQube"],
    stackIcons: ["simple-icons:nestjs", "simple-icons:flutter", "simple-icons:gitlab"],
    frameUrl: "private",
    image: "/images/projects/easy-klin.svg",
    imageAlt: {
      en: "Easy Klin cover: a mobile app next to an admin table of laundry orders",
      fr: "Couverture d'Easy Klin : une application mobile à côté d'un tableau d'administration des commandes",
    },
    repoUrl: null,
    demoUrl: null,
  },
  {
    slug: "smartqueue",
    tier: "main",
    title: "SmartQueue",
    hook: {
      en: "A smart queue system. I led a team of 4.",
      fr: "Un système de file d'attente. J'ai dirigé une équipe de 4.",
    },
    kind: {
      en: "Smart queue system",
      fr: "Système de file d'attente",
    },
    tag: { en: "DevOps · Team of 4", fr: "DevOps · Équipe de 4" },
    year: "2026",
    categories: ["devops", "team"],
    roleShort: { en: "Lead · team of 4", fr: "Lead · équipe de 4" },
    role: {
      en: "Team lead. I planned the project, shared out the tasks and reviewed the code.",
      fr: "Chef d'équipe. J'ai préparé le projet, réparti les tâches et relu le code.",
    },
    team: { en: "Team of 4", fr: "Équipe de 4" },
    confidential: false,
    status: "building",
    problem: {
      en: "Queues in clinics and banks are often long.",
      fr: "Les files d'attente dans les cliniques et les banques sont souvent longues.",
    },
    solution: {
      en: "A ticket system that manages who is next.",
      fr: "Un système de tickets qui gère l'ordre de passage.",
    },
    result: null,
    highlights: {
      en: [
        "Team of 4",
        "Ticket-based queue",
        "Built as small separate services",
      ],
      fr: [
        "Équipe de 4",
        "File d'attente à tickets",
        "De petits services séparés",
      ],
    },
    learning: null,
    metrics: [{ value: "4", label: { en: "team members", fr: "membres d'équipe" } }],
    // TODO: ask Forlan for the real stack. Labels are generic until then.
    architecture: {
      nodes: [
        { id: "client", label: { en: "Client", fr: "Client" }, icon: "lucide:users", x: 0, y: 50 },
        { id: "gateway", label: { en: "API gateway", fr: "Passerelle API" }, icon: "lucide:network", x: 30, y: 50 },
        { id: "queue", label: { en: "Queue service", fr: "File d'attente" }, icon: "lucide:list-ordered", x: 65, y: 20 },
        { id: "ticket", label: { en: "Ticket service", fr: "Tickets" }, icon: "lucide:ticket", x: 65, y: 50 },
        { id: "notify", label: { en: "Notifications", fr: "Notifications" }, icon: "lucide:bell", x: 65, y: 80 },
        { id: "db", label: { en: "Database", fr: "Base de données" }, icon: "lucide:database", x: 100, y: 50 },
      ],
      edges: [
        ["client", "gateway"],
        ["gateway", "queue"],
        ["gateway", "ticket"],
        ["gateway", "notify"],
        ["ticket", "db"],
      ],
    },
    // TODO: ask Forlan for the stack.
    stack: [],
    stackIcons: ["simple-icons:docker", "lucide:workflow", "lucide:rocket"],
    frameUrl: null,
    image: "/images/projects/smartqueue.svg",
    imageAlt: {
      en: "SmartQueue cover: a queue of tickets moving through three services",
      fr: "Couverture de SmartQueue : une file de tickets qui traverse trois services",
    },
    // TODO: ask Forlan for the repository link.
    // Repository is private on purpose.
    repoUrl: null,
    demoUrl: null,
  },
  // ---------------------------------------------------------------- MORE
  {
    slug: "oasis-management",
    tier: "more",
    title: "Oasis-management",
    hook: {
      en: "Back office for an immigration agency, with its own visual identity.",
      fr: "Back-office d'une agence d'immigration, avec sa propre identité visuelle.",
    },
    kind: { en: "Immigration agency back office", fr: "Back-office d'agence d'immigration" },
    tag: { en: "Client · Back office", fr: "Client · Back-office" },
    year: null,
    categories: ["client"],
    // TODO: team size (solo or team of N) to complete the role.
    roleShort: {
      en: "Freelance · full-stack",
      fr: "Freelance · full-stack",
    },
    role: {
      en: "Freelance developer, for a client.",
      fr: "Développeur freelance, pour un client.",
    },
    // TODO: confirm the team size.
    team: null,
    confidential: true,
    status: "building",
    problem: null,
    solution: null,
    result: null,
    highlights: {
      en: ["Internal tool for the agency's staff", "Its own visual identity"],
      fr: ["Outil interne pour le personnel de l'agence", "Sa propre identité visuelle"],
    },
    learning: null,
    metrics: [],
    architecture: null,
    // TODO: ask Forlan for the stack.
    stack: [],
    stackIcons: [],
    frameUrl: "private",
    image: "/images/projects/oasis-management.svg",
    imageAlt: {
      en: "Oasis-management cover: a back-office table of cases with filters",
      fr: "Couverture d'Oasis-management : un tableau de dossiers de back-office avec filtres",
    },
    repoUrl: null,
    demoUrl: null,
  },
  {
    slug: "pdv-leadex-quiz",
    tier: "more",
    title: "PDV Leadex National Quiz",
    hook: {
      en: "Practice and timed GCE exams for students and teachers.",
      fr: "Entraînement et examens GCE chronométrés pour élèves et enseignants.",
    },
    kind: { en: "GCE exam-practice quiz platform", fr: "Plateforme de quiz d'entraînement au GCE" },
    tag: { en: "Education", fr: "Éducation" },
    year: null,
    categories: ["client"],
    // TODO: team size (solo or team of N) to complete the role.
    roleShort: { en: "Full-stack", fr: "Full-stack" },
    role: {
      en: "Full-stack developer.",
      fr: "Développeur full-stack.",
    },
    // TODO: confirm the team size.
    team: null,
    confidential: false,
    status: "live",
    problem: {
      en: "GCE students lack a simple place to practise under real exam timing.",
      fr: "Les élèves du GCE manquent d'un endroit simple pour s'entraîner dans les conditions réelles de temps d'examen.",
    },
    solution: {
      en: "A quiz platform with a practice mode, timed exams and 3 roles: Student, Teacher and Administrator.",
      fr: "Une plateforme de quiz avec un mode entraînement, des examens chronométrés et 3 rôles : élève, enseignant et administrateur.",
    },
    result: null,
    highlights: {
      en: [
        "Practice mode and timed exams",
        "Accounts for students, teachers and admins",
      ],
      fr: [
        "Mode entraînement et examens chronométrés",
        "Comptes élèves, enseignants et admins",
      ],
    },
    learning: null,
    metrics: [{ value: "3", label: { en: "user roles", fr: "rôles utilisateur" } }],
    architecture: null,
    // TODO: ask Forlan for the stack.
    stack: [],
    stackIcons: [],
    frameUrl: "leadexquizapp.online",
    image: "/images/projects/pdv-leadex-quiz.svg",
    imageAlt: {
      en: "PDV Leadex National Quiz cover: a quiz question with four answer options",
      fr: "Couverture de PDV Leadex National Quiz : une question de quiz avec quatre réponses",
    },
    // Stack, team size and year are unknown: hidden on purpose (TODO in data).
    repoUrl: null,
    demoUrl: "https://leadexquizapp.online",
  },
  {
    slug: "clinique-la-bienveillance",
    tier: "more",
    title: "Clinique La Bienveillance",
    hook: {
      en: "A website for a clinic, in French and English.",
      fr: "Le site d'une clinique, en français et en anglais.",
    },
    kind: { en: "Clinic showcase website", fr: "Site vitrine de clinique" },
    tag: { en: "Website", fr: "Site web" },
    year: null,
    categories: ["client"],
    roleShort: {
      en: "Freelance · full-stack",
      fr: "Freelance · full-stack",
    },
    role: {
      en: "Freelance developer. I built the whole website on my own.",
      fr: "Développeur freelance. J'ai construit tout le site seul.",
    },
    team: null,
    confidential: false,
    status: "live",
    problem: null,
    solution: null,
    result: null,
    highlights: {
      en: [
        "French and English versions",
        "Built on my own",
      ],
      fr: [
        "Versions française et anglaise",
        "Construit seul",
      ],
    },
    learning: null,
    metrics: [{ value: "2", label: { en: "languages, FR and EN", fr: "langues, FR et EN" } }],
    architecture: null,
    stack: ["React", "Vite", "CSS"],
    stackIcons: ["simple-icons:react", "simple-icons:vite", "simple-icons:css"],
    frameUrl: null,
    image: "/images/projects/clinique-la-bienveillance.svg",
    imageAlt: {
      en: "Clinique La Bienveillance cover: a clinic website home page with a medical cross",
      fr: "Couverture de Clinique La Bienveillance : page d'accueil d'un site de clinique avec une croix médicale",
    },
    repoUrl: null,
    demoUrl: "https://cliniquelabienveillance.com",
  },
  {
    slug: "auto-engineering-services",
    tier: "more",
    title: "Auto Engineering Services",
    hook: {
      en: "A website for a car garage in Douala.",
      fr: "Le site d'un garage automobile à Douala.",
    },
    kind: { en: "Car garage website", fr: "Site de garage automobile" },
    tag: { en: "Website", fr: "Site web" },
    year: "2026",
    categories: ["client"],
    roleShort: {
      en: "Freelance · full-stack",
      fr: "Freelance · full-stack",
    },
    role: {
      en: "Freelance developer, for a client.",
      fr: "Développeur freelance, pour un client.",
    },
    team: null,
    confidential: false,
    status: "live",
    problem: null,
    solution: null,
    // TODO: a real result (visits, requests, savings) if the client shares one.
    result: null,
    highlights: {
      en: [
        "Website for a garage in Douala",
        "Hosted on Cloudflare Pages",
      ],
      fr: [
        "Site d'un garage à Douala",
        "Hébergé sur Cloudflare Pages",
      ],
    },
    learning: null,
    metrics: [],
    architecture: null,
    // TODO: the tools used for the static version (plain HTML/CSS, a framework...).
    stack: ["Cloudflare Pages"],
    stackIcons: ["simple-icons:cloudflarepages"],
    frameUrl: "autoengineeringservices.com",
    image: "/images/projects/auto-engineering-services.webp",
    imageAlt: {
      en: "Auto Engineering Services home page: a mechanic working on a car",
      fr: "Page d'accueil d'Auto Engineering Services : un mécanicien travaille sur une voiture",
    },
    repoUrl: null,
    demoUrl: "https://autoengineeringservices.com",
  },
];

/** Display order: finished (live) projects first, then the ones still being built. */
const order = [
  "stocky",
  "bix",
  "oasis-doc",
  "pdv-leadex-quiz",
  "clinique-la-bienveillance",
  "auto-engineering-services",
  "easy-klin",
  "smartqueue",
  "oasis-management",
];
export const projects: readonly Project[] = order.map((slug) => {
  const project = allProjects.find((item) => item.slug === slug);
  if (!project) throw new Error(`Unknown project in order: ${slug}`);
  return project;
});
export const liveProjects = projects.filter((project) => project.status === "live");
export const buildingProjects = projects.filter((project) => project.status === "building");
