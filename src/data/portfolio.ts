// src/data/portfolio.ts
import type {
  Project, Experience, SkillCategory,
  Certification, Testimonial, NavLink,
} from "@/types";

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const techStack: string[] = [
  "Python", "SQL", "React", "Next.js", "TypeScript",
  "Power BI", "Tableau", "BigQuery", "dbt", "Airflow",
  "Snowflake", "Docker", "AWS", "Scikit-learn", "Pandas",
  "NumPy", "Node.js", "PostgreSQL", "Kafka", "Spark",
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Analytics & Data Science",
    icon: "📊",
    accent: "violet",
    skills: [
      { name: "Python (Pandas, NumPy, Scikit-learn)", level: 95 },
      { name: "SQL & Advanced Database Design", level: 98 },
      { name: "Statistical Analysis & A/B Testing", level: 90 },
      { name: "Machine Learning & Forecasting", level: 82 },
      { name: "Power BI / Tableau / Looker", level: 92 },
      { name: "R & Statistical Programming", level: 78 },
    ],
    extras: ["Excel", "SPSS", "SAS", "Jupyter", "Plotly", "Seaborn"],
  },
  {
    category: "Data Engineering",
    icon: "⚙️",
    accent: "teal",
    skills: [
      { name: "BigQuery · Snowflake · Redshift", level: 88 },
      { name: "Apache Airflow (ETL/ELT Pipelines)", level: 85 },
      { name: "dbt (Data Build Tool)", level: 87 },
      { name: "Apache Spark & Kafka", level: 76 },
      { name: "AWS · GCP Data Services", level: 82 },
      { name: "Docker & Container Orchestration", level: 78 },
    ],
    extras: ["Terraform", "Databricks", "dlt", "Fivetran", "Airbyte", "Prefect"],
  },
  {
    category: "Fullstack Development",
    icon: "💻",
    accent: "rose",
    skills: [
      { name: "React / Next.js / TypeScript", level: 90 },
      { name: "Node.js · REST APIs · GraphQL", level: 85 },
      { name: "PostgreSQL · MongoDB", level: 88 },
      { name: "Tailwind CSS · UI/UX Design", level: 82 },
      { name: "CI/CD · GitHub Actions", level: 80 },
      { name: "Testing (Jest, Playwright)", level: 74 },
    ],
    extras: ["Vue.js", "Prisma", "tRPC", "Redis", "Kubernetes", "Vercel"],
  },
];

export const projects: Project[] = [
  {
    id: "sales-intelligence",
    title: "Real-Time Sales Intelligence Platform",
    description:
      "End-to-end analytics platform ingesting 2M+ daily events from 5 disparate data sources. Surfaced via an interactive React dashboard with drill-through capability and real-time alerting.",
    impact:
      "Reduced reporting lag from 24hrs to under 5 minutes. Identified ₱4.2M in revenue leakage across 3 underperforming SKUs.",
    tags: ["Python", "React", "BigQuery", "Airflow", "PostgreSQL"],
    tools: ["Python", "dbt", "BigQuery", "Airflow", "React", "TypeScript"],
    category: "data",
    featured: true,
    liveUrl: "#",
    githubUrl: "#",
    caseStudyUrl: "#",
  },
  {
    id: "churn-prediction",
    title: "Customer Churn Prediction Model",
    description:
      "ML pipeline using XGBoost and SHAP explanations to predict customer churn 30 days ahead. Integrated directly into the CRM for proactive outreach scoring.",
    impact:
      "Achieved 91% AUC-ROC. Reduced monthly churn rate by 18% within Q1 of deployment through targeted retention campaigns.",
    tags: ["Python", "Scikit-learn", "XGBoost", "SHAP", "FastAPI"],
    tools: ["Python", "XGBoost", "SHAP", "Pandas", "FastAPI", "Docker"],
    category: "ml",
    featured: true,
    githubUrl: "#",
    caseStudyUrl: "#",
  },
  {
    id: "etl-pipeline",
    title: "E-Commerce Data Warehouse & ETL",
    description:
      "Designed a fully automated data warehouse consolidating Shopify, Google Ads, Meta Ads, and 3PL fulfillment data. Modeled with dbt and orchestrated by Airflow.",
    impact:
      "Cut analyst query time by 70%. Enabled self-serve analytics for 12 non-technical stakeholders via a Looker dashboard.",
    tags: ["SQL", "dbt", "Airflow", "Snowflake", "Looker"],
    tools: ["SQL", "dbt", "Airflow", "Snowflake", "Python", "Looker"],
    category: "data",
    githubUrl: "#",
    caseStudyUrl: "#",
  },
  {
    id: "financial-forecast",
    title: "Financial Forecasting Model",
    description:
      "Time-series revenue forecasting using Facebook Prophet and ARIMA ensemble, with automated monthly retraining. Published to Power BI for executive reporting.",
    impact:
      "Forecast accuracy of ±4.3% vs previous manual estimate of ±18%. Directly informed $2M budget allocation decision.",
    tags: ["Python", "Prophet", "ARIMA", "Power BI", "Azure"],
    tools: ["Python", "Prophet", "ARIMA", "Power BI", "Azure ML"],
    category: "ml",
    caseStudyUrl: "#",
  },
  {
    id: "patient-portal",
    title: "Healthcare Analytics Patient Portal",
    description:
      "HIPAA-compliant fullstack patient portal with embedded analytics: appointment trends, lab result visualizations, and personalized health score dashboards.",
    impact:
      "Served 10,000+ active patients. Reduced call-center load by 34% through self-serve lab result access and appointment scheduling.",
    tags: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
    tools: ["Next.js", "TypeScript", "Tailwind", "Prisma", "PostgreSQL", "AWS"],
    category: "web",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "marketing-attribution",
    title: "Multi-Touch Marketing Attribution",
    description:
      "Built a Shapley value-based attribution model connecting ad spend (Google, Meta, TikTok), CRM conversions, and web session data. Delivered via Tableau dashboard.",
    impact:
      "Helped reallocate ₱18M in ad budget. Increased ROAS by 2.4× in 60 days by shifting spend from last-touch to top-of-funnel channels.",
    tags: ["Python", "SQL", "Tableau", "Shapley", "BigQuery"],
    tools: ["Python", "SQL", "BigQuery", "Tableau", "Shapley Values"],
    category: "data",
    caseStudyUrl: "#",
  },
];

export const experiences: Experience[] = [
  {
    id: "techcorp",
    role: "Senior Data Analyst",
    company: "TechCorp Philippines",
    period: "2021 — Present",
    current: true,
    description:
      "Lead analytics strategy for a cross-functional team serving product, finance, and operations. Own the company's entire data platform.",
    achievements: [
      "Built the company's first centralised data platform on BigQuery + dbt, reducing ad-hoc query costs by 60%",
      "Designed and shipped a real-time executive dashboard that replaced 3 separate weekly reports",
      "Mentored 2 junior analysts; established coding standards and a peer-review process for all SQL",
    ],
    stack: ["BigQuery", "dbt", "Looker", "Python", "Airflow", "React"],
  },
  {
    id: "databridge",
    role: "Data Engineer & Fullstack Developer",
    company: "DataBridge Inc.",
    period: "2017 — 2021",
    description:
      "Designed and delivered analytics-driven web applications for enterprise clients across retail, banking, and logistics.",
    achievements: [
      "Architected a microservices data ingestion layer handling 50K daily active users across 6 client platforms",
      "Led migration from a monolithic Oracle warehouse to Snowflake — reduced compute costs by 45%",
      "Delivered 14 client projects on time and under budget over 4 years",
    ],
    stack: ["React", "Node.js", "PostgreSQL", "Snowflake", "AWS", "Docker"],
  },
  {
    id: "globalmart",
    role: "Business Intelligence Developer",
    company: "GlobalMart Group",
    period: "2013 — 2017",
    description:
      "Owned the BI stack for Southeast Asia retail operations — from ETL pipelines to C-suite dashboards.",
    achievements: [
      "Automated weekly KPI reporting across 60+ stores, saving 12 analyst-hours per week",
      "Built a sell-through prediction model in Excel VBA that improved inventory accuracy by 23%",
      "First data hire at the company; built the analytics function from scratch",
    ],
    stack: ["SQL Server", "SSRS", "Power BI", "Excel VBA", "SSIS"],
  },
  {
    id: "pixelhouse",
    role: "Junior Web Developer",
    company: "PixelHouse Studio",
    period: "2009 — 2013",
    description:
      "Built marketing sites, e-commerce integrations, and CMS solutions for SME clients across Metro Manila.",
    achievements: [
      "Delivered 30+ client websites using PHP, MySQL, and WordPress",
      "Built first analytics dashboard — a custom PHP/MySQL sales report for a retail client",
      "Promoted to team lead in year 2, managing 2 junior developers",
    ],
    stack: ["PHP", "MySQL", "jQuery", "WordPress", "HTML/CSS"],
  },
];

export const certifications: Certification[] = [
  { title: "AWS Certified Solutions Architect", issuer: "Amazon Web Services", year: "2023", icon: "☁️" },
  { title: "Google Professional Data Engineer", issuer: "Google Cloud", year: "2022", icon: "📊" },
  { title: "Microsoft Power BI Data Analyst (PL-300)", issuer: "Microsoft", year: "2022", icon: "📈" },
  { title: "Meta Frontend Developer Professional", issuer: "Meta / Coursera", year: "2021", icon: "🧠" },
  { title: "dbt Analytics Engineering", issuer: "dbt Labs", year: "2021", icon: "⚙️" },
  { title: "Google Data Analytics Certificate", issuer: "Google / Coursera", year: "2020", icon: "🎓" },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Alex didn't just rebuild our pipeline — he changed how we think about data. Analysts are finally spending time on insight, not wrangling. The impact was immediate and measurable.",
    name: "Maria Jose Santos",
    role: "Head of Product",
    company: "RetailCo PH",
    initials: "MJ",
  },
  {
    quote:
      "Not just a developer — a genuine thought partner. Alex helped us define the metrics that actually mattered for our growth stage, then built the tools to track them. Invaluable.",
    name: "Ryan Lim",
    role: "Co-Founder & CEO",
    company: "Fintech Startup",
    initials: "RL",
  },
  {
    quote:
      "The attribution dashboard Alex delivered changed how we spend our media budget. Within 60 days, our ROAS doubled. That's the clearest ROI I've ever seen from a data project.",
    name: "Christine Go",
    role: "VP of Marketing",
    company: "HealthCare Corp",
    initials: "CG",
  },
];

export const blogPosts = [
  {
    id: "shapley-attribution",
    title: "Why Last-Touch Attribution is Lying to Your CFO",
    summary:
      "Most companies still measure marketing ROI with last-touch models. Here's why Shapley values give a fairer picture — and how to implement them in Python in under 50 lines.",
    date: "March 2024",
    readTime: "8 min read",
    tag: "Analytics",
    tagColor: "violet" as const,
  },
  {
    id: "dbt-patterns",
    title: "5 dbt Patterns I Wish I Knew Earlier",
    summary:
      "After 3 years of building production dbt projects, these are the patterns that saved my team from data model hell: incremental models, custom generic tests, and more.",
    date: "January 2024",
    readTime: "6 min read",
    tag: "Engineering",
    tagColor: "teal" as const,
  },
  {
    id: "stakeholder-comms",
    title: "The One Skill That Separates Good Analysts from Great Ones",
    summary:
      "It's not SQL. It's not Python. It's knowing how to tell a story with numbers that makes a decision-maker act. Here's the framework I use for every presentation.",
    date: "November 2023",
    readTime: "5 min read",
    tag: "Career",
    tagColor: "rose" as const,
  },
];
