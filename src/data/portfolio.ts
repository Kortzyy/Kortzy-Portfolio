// src/data/portfolio.ts
// All portfolio content lives here. Every entry is taken from Kurt's CV (Dec 2026),
// his project files and READMEs, his public GitHub repositories, or his certificate files.
// Do not add anything that cannot be backed by one of those sources.

import type {
  Certificate,
  CareerInterest,
  Education,
  ExperienceItem,
  Honor,
  NavLink,
  Profile,
  Project,
  SkillGroup,
} from "@/types";

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export const profile: Profile = {
  fullName: "Kurt Russel B. Zarate",
  preferredName: "Kurt",
  initials: "KZ",
  headline: "I find what breaks, measure what matters, and build what’s needed.",
  summary:
    "4th-year BSIT student at The National Teachers College, building practical skills through a capstone project, freelance client work, and independent projects in data analysis, quality assurance, and software development.",
  focusRoles: ["Data Analyst", "Quality Assurance", "Junior Developer"],
  openTo: "OJT and internship",
  location: "Manila, Philippines",
  email: "krzarate.mstz@gmail.com",
  github: "https://github.com/Kortzyy",
  // linkedin: "https://www.linkedin.com/in/…", // Add when you are ready to share it.
  cvPath: "/Kurt-Russel-Zarate-CV.pdf",
  cvFileName: "Kurt-Russel-Zarate-CV.pdf",
  photo: {
    src: "/images/kurt-zarate.webp",
    alt: "Portrait of Kurt Russel Zarate in a black suit and glasses",
    width: 900,
    height: 1350,
  },
};

export const aboutParagraphs: string[] = [
  "I’m Kurt, a 4th-year Bachelor of Science in Information Technology student at The National Teachers College in Manila. Before college, I finished the STEM strand at the same school With Highest Honors.",
  "My work sits where data, testing, and development meet. On our capstone, RepLiT, I handled data analysis and quality assurance: cleaning and visualizing data, documenting the system, and evaluating it against ISO/IEC 25010:2023 with performance and automated tests.",
  "In August 2026 I designed and built a point-of-sale and business management system for a water refilling station as a freelance developer, from database security to production deployment. I keep learning through short courses on APIs, system administration, and the ethics of technology.",
];

export const careerInterests: CareerInterest[] = [
  {
    role: "Data Analyst",
    evidence:
      "Data cleaning, exploratory and statistical analysis in Python, and KPI dashboards in Excel, Google Sheets, and Power BI.",
  },
  {
    role: "Quality Assurance",
    evidence:
      "Quality evaluation with ISO/IEC 25010:2023 and TAM; performance and automated testing with Grafana k6 and Firebase Test Lab.",
  },
  {
    role: "Junior Developer",
    evidence:
      "React, Electron, and Flutter apps on Supabase and PostgreSQL, with role-based access and Row-Level Security.",
  },
];

export const education: Education[] = [
  {
    period: "2023 – 2027",
    degree: "Bachelor of Science in Information Technology",
    school: "The National Teachers College",
    location: "Quiapo, Manila",
    note: "4th year",
  },
  {
    period: "2021 – 2023",
    degree: "Science, Technology, Engineering, and Mathematics (STEM)",
    school: "The National Teachers College",
    location: "Quiapo, Manila",
    note: "Graduated With Highest Honors",
  },
];

export const honors: Honor[] = [
  { title: "Graduated With Highest Honors (STEM)", issuer: "The National Teachers College", year: "2023" },
  { title: "CHEd Tertiary Education Subsidy (TES)", issuer: "The National Teachers College", year: "2023" },
];

export const experience: ExperienceItem[] = [
  {
    role: "IT System Developer",
    employmentType: "Freelance / Contractual",
    organization: "NJ Water Refilling Station",
    location: "Basista, Pangasinan",
    period: "August 2026",
    highlights: [
      "Designed and developed a cross-platform point-of-sale and business management system for Windows and Android to support daily operations and transaction management.",
      "Centralized sales, inventory, expenses, delivery schedules, and customer credit records in Supabase and PostgreSQL, synchronized across devices.",
      "Implemented frontend–backend integration, role-based access control, and PostgreSQL Row-Level Security; handled production deployment, CSV-based archiving, database backups, maintenance, and troubleshooting.",
    ],
    stack: ["React", "Vite", "Electron", "Flutter", "Dart", "Supabase", "PostgreSQL"],
    projectId: "nj-water",
  },
];

export const projects: Project[] = [
  {
    id: "replit",
    name: "RepLiT",
    subtitle: "Report Location and Incident In Time",
    context: "Capstone · Team M2STZ",
    period: "February 2026",
    status: "Academic project",
    role: "Data Analyst / Quality Assurance",
    summary:
      "An Area-Based GPS Clustering and Progressive User Verification System for Fire Volunteer Organizations in Pasay City.",
    problem:
      "Reports of the same fire arrive as separate incidents, responders cannot tell how credible a report is before sending units, and agencies coordinate by phone call and memory.",
    features: [
      "Area-Based GPS Clustering turns many reports of one fire into a single incident.",
      "Progressive User Verification gives every reporter a credibility score.",
      "Residents within 300 m of a new report are asked to confirm what they see.",
      "A live map, role-based access for each agency, and an append-only audit log.",
    ],
    contributions: [
      "Gathered, cleaned, and analyzed data in Google Sheets and Power BI for visualization and reporting.",
      "Wrote and organized technical documentation: use case diagrams, data flow diagrams, IPO models, and database schemas.",
      "Evaluated software quality and user acceptance using selected ISO/IEC 25010:2023 characteristics and the Technology Acceptance Model.",
      "Ran performance and automated tests with Grafana k6 and Firebase Test Lab (Robo Test).",
      "Presented the project at the Arduino Exhibit 2026.",
    ],
    stack: ["Google Sheets", "Power BI", "Grafana k6", "Firebase Test Lab", "ISO/IEC 25010:2023", "TAM"],
    links: [
      { label: "GitHub repository", href: "https://github.com/M2STZ-Crew/reportwhatslit", kind: "repo" },
    ],
    image: {
      src: "/images/projects/replit-live-map.webp",
      alt: "RepLiT admin console for BFP Pasay, showing the live map of Pasay City with an active incident, hydrants, evacuation sites, bodies of water, and high fire-risk zones in red",
      width: 1600,
      height: 1000,
    },
    icon: "map",
    featured: true,
  },
  {
    id: "nj-water",
    name: "NJ Water Refilling Station",
    subtitle: "Point-of-sale and business management system",
    context: "Client project · Solo · Freelance",
    period: "August 2026",
    status: "In use · Maintained",
    role: "IT System Developer (sole developer)",
    summary:
      "A cross-platform POS and management system for a water refilling station in Basista, Pangasinan, running on a Windows PC at the counter and on Android.",
    problem:
      "The station needed one system for sales, inventory, expenses, delivery schedules, and customer credit, shared between the counter PC and Android devices.",
    features: [
      "Point of sale for Windows (Electron) and Android (Flutter), backed by one Supabase database.",
      "Admin and Cashier roles, enforced in the database with PostgreSQL Row-Level Security.",
      "Customer credit (utang) ledger: every charge and payment is its own entry, so balances are calculated, never edited by hand.",
      "One-time and recurring delivery schedules.",
      "Inventory and expense tracking, CSV-based archiving, and database backups.",
    ],
    contributions: [
      "Designed the database schema and access policies, and built the desktop and mobile apps on my own.",
      "Handled production deployment, maintenance, and troubleshooting for the client.",
    ],
    stack: ["React", "Vite", "Electron", "Tailwind CSS", "Flutter", "Dart", "Supabase", "PostgreSQL"],
    links: [],
    linkNote: "Source code is private at the client’s request.",
    icon: "receipt",
    featured: true,
  },
  {
    id: "covid19-case-study",
    name: "COVID-19 Cases, Deaths & Vaccination Analysis",
    subtitle: "Global case study: 234 countries and territories, 2020–2023",
    context: "Learning project · Solo",
    period: "December 2026",
    role: "Data Analyst",
    summary:
      "A data analysis case study of COVID-19 in 234 countries and territories from January 2020 to December 2023, using the Our World in Data dataset cross-checked against Johns Hopkins CSSE. It answers six research questions in a Jupyter notebook, a written report, and a website with interactive charts.",
    problem:
      "Countries counted cases and deaths in different ways, vaccinated at different speeds, and imposed restrictions of different strictness, so comparing their raw numbers can point in the wrong direction.",
    features: [
      "Six research questions, set before any analysis: regional waves, vaccination, lockdown stringency, age and wealth, testing, and hospital burden.",
      "Validated data: the cleaned countries add up to Our World in Data’s world totals within 0.06%, and world deaths match Johns Hopkins within 0.3%.",
      "Key finding: median age alone explains 58% of the gap in reported deaths per million between countries.",
      "Forecasts of global weekly deaths from three methods, scored on 4,296 past forecasts and one out-of-sample test on early 2024.",
      "A website with an interactive deaths-per-million map, an animated vaccination map, and a country explorer.",
    ],
    contributions: [
      "Framed the six questions, then cleaned and checked four years of data, including spreading reporting backlogs back over the weeks they belonged to without changing any totals.",
      "Chose a statistical method for each question: rank-based tests, regression with age and income controls, and fixed-effects panel models, with 95% confidence intervals.",
      "Built the trend models and forecasts, and tested them with a rolling-origin backtest.",
      "Wrote the case study report and published the findings as a website on Vercel.",
    ],
    stack: ["Python", "pandas", "NumPy", "SciPy", "statsmodels", "Matplotlib", "seaborn", "Plotly", "Jupyter"],
    links: [
      { label: "Live site", href: "https://covid19-cases-deaths-vaccination-an.vercel.app", kind: "live" },
      {
        label: "Case study report",
        href: "https://covid19-cases-deaths-vaccination-an.vercel.app/report/covid19_case_study_report.html",
        kind: "site",
      },
      {
        label: "GitHub repository",
        href: "https://github.com/Kortzyy/covid19-cases-deaths-vaccination-analysis",
        kind: "repo",
      },
    ],
    image: {
      src: "/images/projects/covid19-case-study.webp",
      alt: "Home page of the COVID-19 case study website: the title “COVID-19 around the world: what shaped the toll?” over a dotted world map, above totals of 774 million cases and 7.0 million deaths",
      width: 1600,
      height: 1000,
    },
    icon: "chart",
  },
  {
    id: "nj-water-sales",
    name: "NJ Water Real-Time Sales Intelligence Platform",
    subtitle: "Sales dashboards and KPI reporting",
    context: "Data analytics project",
    period: "September 2026",
    role: "Data Analyst",
    summary:
      "Interactive sales dashboards with KPI tracking that consolidate business data to monitor sales performance, revenue, and profitability.",
    features: [
      "KPI dashboards for sales performance, revenue, and profit.",
      "Daily, weekly, and monthly reports with sales comparisons and automated functions.",
      "Data-driven recommendations based on sales trends and performance metrics.",
    ],
    contributions: [
      "Built the dashboards and reports in Microsoft Excel and Google Sheets.",
      "Analyzed sales trends, revenue, and profit, and turned the findings into business recommendations.",
    ],
    stack: ["Microsoft Excel", "Google Sheets"],
    links: [],
    icon: "chart",
  },
  {
    id: "calculator",
    name: "Calculator Web & Mobile",
    subtitle: "Eight calculators on the web, Android, and iOS",
    context: "Personal project · Solo",
    period: "2026 · rebuilt from my 2024 team project",
    status: "Completed",
    role: "Developer",
    summary:
      "A rebuild of the web-based scientific calculator I led as a team final project in 2024: a framework-free web app and a matching Flutter app with the same eight calculators and the same results.",
    problem:
      "Everyday calculations and unit conversions are usually spread across several apps; this puts eight of them in one app that also works offline, apart from live currency rates.",
    features: [
      "Standard, Scientific, Programmer, Currency, Temperature, BMI, Speed, and Time calculators.",
      "Live exchange rates from the Frankfurter API; offline, the mobile app shows the last saved rate with its date.",
      "History panel, full keyboard support, labelled controls, visible focus, and reduced-motion support.",
      "Mobile results are checked against the web app’s own output with automated parity tests.",
    ],
    contributions: [
      "Designed and built both apps, including the design system, keypad logic, and tests.",
    ],
    stack: ["HTML5", "CSS3", "JavaScript (ES6+)", "Flutter", "Dart", "Frankfurter API"],
    links: [
      { label: "Live demo", href: "https://calculatorweb-2024.vercel.app", kind: "live" },
      { label: "Web repository", href: "https://github.com/Kortzyy/CalculatorWeb-2024", kind: "repo" },
      { label: "Mobile repository", href: "https://github.com/Kortzyy/CalculatorMobile-2024", kind: "repo" },
    ],
    image: {
      src: "/images/projects/calculator-web.webp",
      alt: "Scientific mode of the Calculator web app, with the calculator list on the left and the History panel on the right",
      width: 1600,
      height: 1000,
    },
    icon: "calculator",
  },
  {
    id: "renebot",
    name: "RENEBOT",
    subtitle: "IoT-based remote control car",
    context: "Team project",
    period: "July 2026",
    role: "Hardware Engineer Assistant",
    summary:
      "A remote control robot car built on an Arduino Uno with DC motors, motor driver boards, and sensor modules for navigation.",
    features: [
      "Arduino Uno controller with DC motors and motor driver boards.",
      "Sensor modules aligned for robot navigation.",
      "Battery-powered, with switches and voltage regulators for power distribution.",
    ],
    contributions: [
      "Assembled the robotic chassis and integrated the DC motors, motor driver boards, sensor modules, and Arduino Uno.",
      "Configured power distribution: battery packs, switches, and voltage regulators.",
      "Tested and troubleshot circuit connections and sensor alignment.",
      "Presented the project at the Arduino Exhibit 2026.",
    ],
    stack: ["Arduino Uno", "DC motors", "Motor drivers", "Sensor modules"],
    links: [{ label: "Project site", href: "https://train-grit-65725408.figma.site/", kind: "site" }],
    image: {
      src: "/images/projects/renebot.webp",
      alt: "The RENEBOT robot car on a race track: a grey car body on four rubber wheels, with a blue panel on top",
      width: 589,
      height: 368,
    },
    icon: "chip",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Data analysis",
    description: "From raw records to findings someone can act on.",
    items: [
      { name: "Data organization" },
      { name: "Data cleaning", usedIn: "RepLiT, COVID-19 analysis" },
      { name: "Data visualization", usedIn: "RepLiT, COVID-19 analysis" },
      { name: "Data interpretation" },
      { name: "Exploratory data analysis (EDA)", usedIn: "COVID-19 analysis" },
      { name: "Statistical analysis", usedIn: "COVID-19 analysis" },
    ],
  },
  {
    title: "Analytical tools",
    description: "Where the analysis and dashboards are built.",
    items: [
      { name: "Microsoft Excel", usedIn: "NJ Water sales dashboards" },
      { name: "Google Sheets", usedIn: "RepLiT, NJ Water sales dashboards" },
      { name: "Power BI", usedIn: "RepLiT" },
      { name: "pandas, NumPy, SciPy, statsmodels", usedIn: "COVID-19 analysis" },
      { name: "Matplotlib, seaborn, Plotly", usedIn: "COVID-19 analysis" },
      { name: "Jupyter Notebook", usedIn: "COVID-19 analysis" },
    ],
  },
  {
    title: "Quality assurance & testing",
    description: "Checking that software works, performs, and is accepted by its users.",
    items: [
      { name: "ISO/IEC 25010:2023 quality evaluation", usedIn: "RepLiT" },
      { name: "Technology Acceptance Model (TAM)", usedIn: "RepLiT" },
      { name: "Grafana k6 (performance testing)", usedIn: "RepLiT" },
      { name: "Firebase Test Lab (Robo Test)", usedIn: "RepLiT" },
      { name: "Lighthouse" },
      { name: "System documentation: use case, DFD, IPO", usedIn: "RepLiT" },
    ],
  },
  {
    title: "Programming languages",
    description: "Languages from my CV, with the projects I used them in.",
    items: [
      { name: "JavaScript", usedIn: "NJ Water POS, Calculator" },
      { name: "Dart", usedIn: "NJ Water POS, Calculator" },
      { name: "Python", usedIn: "COVID-19 analysis" },
    ],
  },
  {
    title: "Frameworks & platforms",
    description: "For desktop, mobile, and web apps.",
    items: [
      { name: "React", usedIn: "NJ Water POS" },
      { name: "Electron", usedIn: "NJ Water POS" },
      { name: "Flutter", usedIn: "NJ Water POS, Calculator" },
      { name: "Vite", usedIn: "NJ Water POS" },
    ],
  },
  {
    title: "Databases & backend services",
    description: "Data storage, security, and synchronization.",
    items: [
      { name: "Supabase", usedIn: "NJ Water POS" },
      { name: "PostgreSQL (RBAC, Row-Level Security)", usedIn: "NJ Water POS" },
      { name: "MySQL" },
    ],
  },
  {
    title: "Development tools",
    description: "Everyday tools for building and testing.",
    items: [
      { name: "Visual Studio Code" },
      { name: "Android Studio" },
      { name: "Claude" },
      { name: "ChatGPT" },
    ],
  },
];

const coursera = "Coursera";

export const certificates: Certificate[] = [
  {
    id: "packt-microservices-spring-boot",
    title: "Foundations of Microservices and REST APIs with Spring Boot",
    issuer: "Packt",
    platform: coursera,
    date: "Dec 4, 2026",
    sortDate: "2026-12-04",
    category: "course",
    topics: ["Microservices", "REST APIs", "Spring Boot"],
    verifyUrl: "https://coursera.org/verify/AKFUW04IKJRQ",
    image: "packt-microservices-spring-boot",
    imageSize: { width: 1600, height: 1236 },
  },
  {
    id: "coursera-deib-fundamentals",
    title: "Fundamentals of Diversity, Equity, Inclusion, and Belonging",
    issuer: "Coursera",
    platform: coursera,
    date: "Nov 28, 2026",
    sortDate: "2026-11-28",
    category: "course",
    topics: ["DEIB fundamentals"],
    verifyUrl: "https://coursera.org/verify/CPRDID4T4LEY",
    image: "coursera-deib-fundamentals",
    imageSize: { width: 1600, height: 1236 },
  },
  {
    id: "board-infinity-restful-apis-node-express",
    title: "Building RESTful APIs with Node.js and Express",
    issuer: "Board Infinity",
    platform: coursera,
    date: "Nov 20, 2026",
    sortDate: "2026-11-20",
    category: "course",
    topics: ["REST APIs", "Node.js", "Express"],
    verifyUrl: "https://coursera.org/verify/AKXFXO0TK5WJ",
    image: "board-infinity-restful-apis-node-express",
    imageSize: { width: 1600, height: 1236 },
  },
  {
    id: "uva-darden-digital-transformation",
    title: "Introduction to Digital Transformation Part 1",
    issuer: "University of Virginia Darden School Foundation",
    platform: coursera,
    date: "Nov 20, 2026",
    sortDate: "2026-11-20",
    category: "course",
    topics: ["Digital transformation"],
    verifyUrl: "https://coursera.org/verify/KPFPVI5ZDJDY",
    image: "uva-darden-digital-transformation",
    imageSize: { width: 1600, height: 1236 },
  },
  {
    id: "jhu-decision-making-ethical-reasoning",
    title: "Decision Making and Ethical Reasoning",
    issuer: "Johns Hopkins University",
    platform: coursera,
    date: "Oct 30, 2026",
    sortDate: "2026-10-30",
    category: "course",
    topics: ["Decision making", "Ethical reasoning"],
    verifyUrl: "https://coursera.org/verify/VNB35RVNCUUV",
    image: "jhu-decision-making-ethical-reasoning",
    imageSize: { width: 1600, height: 1236 },
  },
  {
    id: "codio-api-development",
    title: "API Development",
    issuer: "Codio",
    platform: coursera,
    date: "Oct 21, 2026",
    sortDate: "2026-10-21",
    category: "course",
    topics: ["API development"],
    verifyUrl: "https://coursera.org/verify/IT29WYK5MWQA",
    image: "codio-api-development",
    imageSize: { width: 1600, height: 1236 },
  },
  {
    id: "edureka-getting-started-with-apis",
    title: "Getting Started with APIs",
    issuer: "Edureka",
    platform: coursera,
    date: "Sep 24, 2026",
    sortDate: "2026-09-24",
    category: "course",
    topics: ["APIs"],
    verifyUrl: "https://coursera.org/verify/74UJ0Y838CO9",
    image: "edureka-getting-started-with-apis",
    imageSize: { width: 1600, height: 1236 },
  },
  {
    id: "notre-dame-ethics-of-technology",
    title: "Ethics of Technology",
    issuer: "University of Notre Dame",
    platform: coursera,
    date: "Aug 30, 2026",
    sortDate: "2026-08-30",
    category: "course",
    topics: ["Technology ethics"],
    verifyUrl: "https://coursera.org/verify/XA0U0UWMF25J",
    image: "notre-dame-ethics-of-technology",
    imageSize: { width: 1600, height: 1236 },
  },
  {
    id: "ibm-operating-systems",
    title: "Operating Systems: Overview, Administration, and Security",
    issuer: "IBM",
    platform: coursera,
    date: "Apr 30, 2026",
    sortDate: "2026-04-30",
    category: "course",
    topics: ["Operating systems", "System administration", "OS security"],
    verifyUrl: "https://coursera.org/verify/K3V0UQDHFYMZ",
    image: "ibm-operating-systems",
    imageSize: { width: 1600, height: 1236 },
  },
  {
    id: "google-system-administration",
    title: "System Administration and IT Infrastructure Services",
    issuer: "Google",
    platform: coursera,
    date: "Mar 28, 2026",
    sortDate: "2026-03-28",
    category: "course",
    topics: ["System administration", "IT infrastructure services"],
    verifyUrl: "https://coursera.org/verify/E0RM8VTQ0SKJ",
    image: "google-system-administration",
    imageSize: { width: 1600, height: 1236 },
  },
  {
    id: "arduino-exhibit-2026",
    title: "Arduino Exhibit 2026 — Presenter (RepLiT and RENEBOT)",
    issuer: "NTC Library and Computer Society",
    date: "2026",
    sortDate: "2026-01-01",
    category: "training",
    topics: ["Project presentation", "RepLiT", "RENEBOT"],
  },
  {
    id: "m2stz-best-portfolio-award",
    title: "Best Portfolio — Code for Impact: The SDG Innovation Lab",
    issuer: "National Teachers College, School of Arts, Sciences, and Technology",
    date: "Mar 26, 2026",
    sortDate: "2026-03-26",
    category: "award",
    topics: ["Clean code", "Back-end logic"],
    image: "m2stz-best-portfolio-award",
    imageSize: { width: 1600, height: 1131 },
    note: "Team award, conferred on team M2STZ.",
  },
  {
    id: "m2stz-integrity-award",
    title: "Integrity Award — Code for Impact: The SDG Innovation Lab",
    issuer: "National Teachers College, School of Arts, Sciences, and Technology",
    date: "Mar 26, 2026",
    sortDate: "2026-03-26",
    category: "award",
    topics: ["Clean code", "Back-end logic"],
    image: "m2stz-integrity-award",
    imageSize: { width: 1600, height: 1131 },
    note: "Team award, conferred on team M2STZ.",
  },
  {
    id: "ntc-code-for-impact-csharp",
    title: "Code for Impact: The SDG Innovation Lab — Certificate of Participation",
    issuer: "National Teachers College, School of Arts, Sciences, and Technology",
    date: "Mar 26, 2026",
    sortDate: "2026-03-26",
    category: "training",
    topics: ["C#", "SDG-focused software"],
    image: "ntc-code-for-impact-csharp",
    imageSize: { width: 1600, height: 1131 },
  },
  {
    id: "eskwelabs-bpi-datawave-module-3",
    title: "BPI DATA Wave 2025 Learning Sprint Module 3: Performance Evaluation & Presentation Coaching",
    issuer: "Eskwelabs",
    date: "Aug 8, 2025",
    sortDate: "2025-08-08",
    category: "training",
    topics: ["Performance evaluation", "Presentation"],
    image: "eskwelabs-bpi-datawave-module-3",
    imageSize: { width: 1500, height: 844 },
  },
  {
    id: "eskwelabs-bpi-datawave-module-2",
    title: "BPI DATA Wave 2025 Learning Sprint Module 2: Solution Blueprint & AI Architecture",
    issuer: "Eskwelabs",
    date: "Jul 22, 2025",
    sortDate: "2025-07-22",
    category: "training",
    topics: ["Solution blueprint", "AI architecture"],
    image: "eskwelabs-bpi-datawave-module-2",
    imageSize: { width: 1500, height: 844 },
  },
  {
    id: "eskwelabs-bpi-datawave-module-1",
    title: "BPI DATA Wave 2025 Learning Sprint Module 1: Human-Centered Market Research & Ideation",
    issuer: "Eskwelabs",
    date: "Jul 11, 2025",
    sortDate: "2025-07-11",
    category: "training",
    topics: ["Market research", "Ideation"],
    image: "eskwelabs-bpi-datawave-module-1",
    imageSize: { width: 1500, height: 844 },
  },
  {
    id: "ntc-opencv-seminar-2025",
    title: "Fundamentals of OpenCV: Essential Concepts & Applications",
    issuer: "National Teachers College — Library and Computer Society",
    date: "May 21, 2025",
    sortDate: "2025-05-21",
    category: "training",
    topics: ["OpenCV", "Computer vision"],
    image: "ntc-opencv-seminar-2025",
    imageSize: { width: 1600, height: 1236 },
  },
  {
    id: "naipdc-bootcamp-2025",
    title: "National AI Prompt Design Challenge (NAIPDC) Bootcamp Philippines 2025",
    issuer: "Straits Interactive",
    date: "2025",
    sortDate: "2025-01-01",
    category: "training",
    topics: ["AI prompt design"],
    image: "naipdc-bootcamp-2025",
    imageSize: { width: 1600, height: 1131 },
  },
];

/** Technical courses shown as "Recent coursework" in the Skills section (ids from `certificates`). */
export const recentCourseworkIds: string[] = [
  "packt-microservices-spring-boot",
  "board-infinity-restful-apis-node-express",
  "codio-api-development",
  "edureka-getting-started-with-apis",
];

export const certificateCategories: { value: "all" | Certificate["category"]; label: string }[] = [
  { value: "all", label: "All" },
  { value: "course", label: "Online courses" },
  { value: "training", label: "Bootcamps & events" },
  { value: "award", label: "Awards" },
];
