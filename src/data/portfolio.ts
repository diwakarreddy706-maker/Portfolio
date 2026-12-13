/**
 * Portfolio Data Store - Centralized content for Diwakar Reddy's portfolio
 * Sourced strictly from Diwakar Reddy's official Resume (diwakarreddy706@gmail.com)
 */

export const personalInfo = {
  name: "DIWAKAR",
  fullName: "Diwakar Reddy",
  role: "COMPUTER SCIENCE & DESIGN",
  roleSub: "+ Software & Web Developer",
  location: "BENGALURU, KARNATAKA",
  availability: "AVAILABLE",
  timezone: "Asia/Kolkata",
  email: "diwakarreddy706@gmail.com",
  sinceYear: "2023",
  degree: "Bachelor of Engineering (B.E)",
  degreeFull: "Bachelor of Engineering (B.E) in Computer Science and Design",
  institution: "Rajarajeswari College of Engineering (RRCE), Bengaluru",
  cgpa: "7.00",
  academicPeriod: "Sept 2023 - 2027 (expected)",
  bioHeadline: "COMPUTER SCIENCE & DESIGN STUDENT SEEKING A SOFTWARE DEVELOPER ROLE.",
  bioBody:
    "Computer Science and Design student with skills in HTML, CSS and JavaScript and basic knowledge of Java, Python and Django. Has worked on academic and personal projects with a focus on responsive interfaces and practical problem-solving. Seeking a software developer role to apply these skills and keep learning.",
  voiceStatement:
    "Computer Science and Design student with skills in HTML, CSS and JavaScript and basic knowledge of Java, Python and Django. Seeking a software developer role to apply these skills and keep learning.",
  linkedin: "https://www.linkedin.com/in/diwakar-reddy-10141b448",
  github: "https://github.com/diwakarreddy706-maker",
  instagram: "https://www.instagram.com/_diwakar__12?mdxt=b2gyeGdpcWcyN3Bx&utm_source=qr",
};

export const metadataStrip = [
  {
    iconType: "pin",
    tag: "BASED IN",
    value: "BENGALURU, KARNATAKA",
  },
  {
    iconType: "globe",
    tag: "EDUCATION & DEGREE",
    value: "B.E. CS & DESIGN · RRCE",
  },
  {
    iconType: "badge",
    tag: "PRIMARY SKILLS",
    value: "HTML, CSS, JS, REACT & SQL",
  },
];

export const approachPhases = [
  {
    num: "01",
    step: "01 DISCOVER AND ANALYSIS",
    title: "Discover & Analyze",
    description:
      "Understand practical problem constraints, map user workflows, and design structured SQL schemas across MySQL and PostgreSQL.",
  },
  {
    num: "02",
    step: "02 DESIGN AND IMPLEMENT",
    title: "Design & Implement",
    description:
      "Build responsive web interfaces with HTML, CSS, JavaScript, and React.js, backed by Python, Django, Django REST Framework, and React Native.",
  },
  {
    num: "03",
    step: "03 DELIVER AND TEST",
    title: "Deliver & Test",
    description:
      "Validate backend reliability with automated test suites, test mobile apps directly on a physical phone, and deploy working applications online.",
  },
];

export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle?: string;
  statusBadge?: string;
  processNote?: string;
  linkNote?: string;
  description: string;
  technologies: string[];
  featured?: boolean;
  highlights?: string[];
  repoUrl?: string;
  demoUrl?: string;
  videoUrl?: string;
  posterUrl?: string;
}

export const portfolioProjects: Project[] = [
  {
    id: "my-finance",
    title: "MyFinance — Secure Personal Finance App (INR)",
    category: "FULL-STACK & MOBILE PERSONAL FINANCE",
    statusBadge: "In active development (not published)",
    processNote:
      "Built in 12 phases across 4 releases with a written spec and review for every step.",
    linkNote: "Case study on request (private repository)",
    description:
      "A secure cross-platform personal finance app with a double-entry ledger, built phase by phase with automated integrity checks.",
    technologies: [
      "Django 5.2 LTS",
      "Django REST Framework",
      "PostgreSQL 18",
      "JWT Auth",
      "Python 3.13",
      "pytest",
      "React Native",
      "Expo (SDK 58)",
      "TypeScript (strict)",
      "expo-router",
      "TanStack Query",
      "expo-sqlite",
      "NativeWind",
    ],
    featured: true,
    highlights: [
      "Double-entry, append-only ledger: money is stored as exact decimals (never floating point); posted records are never edited or deleted, only reversed or corrected; database triggers enforce the rules.",
      "Automated integrity checks: a read-only command verifies 18 ledger invariants (balanced debits/credits, account balances, loans, refunds, budgets, goals, receivables, imports).",
      "Features: accounts, transactions, categories, budgets, savings goals, loans, receivables, reports.",
      "Offline-first mobile app: works without internet and syncs safely with idempotent requests and conflict handling.",
      "Bank statement import (in progress): upload a statement, review rows in a queue, nothing posts without approval, duplicate detection, reconciliation against the statement balance.",
      "Quality: about 1,000 automated backend tests and about 270 mobile tests; strict security rules (no secrets in code, tokens stored only in secure storage).",
      "Planned next: AI assistant (Gemini) and production deployment.",
    ],
  },
  {
    id: "ets-expense",
    title: "Sri Basaveshwara Harvesting & Co.",
    category: "INDEPENDENT BUSINESS SOFTWARE",
    subtitle: "ETS – Expense Tracking System",
    repoUrl: "https://github.com/diwakarreddy706-maker/expense-tracking-system",
    demoUrl: "https://expense-tracking-system-3776.onrender.com",
    description:
      "Built a web application for my own business to track income, expenses and financial transactions. Implemented backend logic and database management for structured financial data. Deployed it online on Render; it has been tested and is not yet in day-to-day use.",
    technologies: ["Python", "Django", "MySQL", "HTML", "CSS", "JavaScript"],
    featured: true,
    highlights: [
      "Built a web application for my own business to track income, expenses and financial transactions.",
      "Implemented backend logic and database management for structured financial data.",
      "Deployed it online on Render; it has been tested and is not yet in day-to-day use.",
    ],
  },
  {
    id: "icu-monitoring",
    title: "AI-Driven Smart ICU Monitoring with Early Sepsis Risk Analysis",
    category: "FINAL-YEAR TEAM PROJECT · HEALTHCARE IOT",
    subtitle: "Final-year team project | Role: resource person and technical support",
    repoUrl: "https://github.com/diwakarreddy706-maker/Smart-ICU-Monitoring",
    videoUrl: "/videos/icu-demo.mp4",
    posterUrl: "/videos/icu-demo-poster.jpg",
    statusBadge: "Prototype, not clinically validated",
    description:
      "Final-year team project on real-time patient health monitoring and early sepsis risk analysis. Role: resource person and technical support — collected the resources needed for the project and carried out some of its testing. Co-authored paper published in IJIRCCE.",
    technologies: [
      "IoT Sensors",
      "Python",
      "Real-Time Monitoring",
      "Sepsis Risk Analysis",
      "Testing & Support",
    ],
    featured: true,
    highlights: [
      "Final-year team project | Role: resource person and technical support.",
      "Team project on real-time patient health monitoring and early sepsis risk analysis.",
      "Collected the resources needed for the project and carried out some of its testing.",
      "Co-authored paper published in the International Journal of Innovative Research in Computer and Communication Engineering (IJIRCCE).",
    ],
  },
];

export const stats = [
  {
    number: "3",
    label: "PROJECTS",
  },
  {
    number: "1",
    label: "PUBLICATION",
  },
  {
    number: "1",
    label: "PRIZE",
  },
  {
    number: "2",
    label: "CERTIFICATIONS",
  },
];

export const experiences = [
  {
    company: "MyFinance — Secure Personal Finance App (INR)",
    role: "In Active Development · 12 Phases Across 4 Releases",
    date: "In Development",
    summary:
      "A secure cross-platform personal finance app with a double-entry ledger, built phase by phase with automated integrity checks (18 ledger invariants, ~1,000 backend pytest tests, ~270 mobile tests). Backend: Django 5.2 LTS, DRF, PostgreSQL 18, JWT auth. Mobile: React Native, Expo SDK 58, TypeScript (strict), expo-sqlite, TanStack Query.",
  },
  {
    company: "Sri Basaveshwara Harvesting & Co.",
    role: "ETS – Expense Tracking System · Web Application",
    date: "2024",
    summary:
      "Built a web application for my own business to track income, expenses and financial transactions. Implemented backend logic and database management for structured financial data. Deployed it online on Render; it has been tested and is not yet in day-to-day use.",
  },
  {
    company: "AI-Driven Smart ICU Monitoring",
    role: "Resource Person & Technical Support · Final-Year Team Project",
    date: "2024 - 2026",
    summary:
      "Team project on real-time patient health monitoring and early sepsis risk analysis. Collected the resources needed for the project and carried out some of its testing. Co-authored paper published in IJIRCCE.",
  },
];

export interface EducationItem {
  level: string;
  qualification: string;
  institution: string;
  board?: string;
  location: string;
  years: string;
  result: string;
  subjects?: string[];
  status?: string;
}

export const education: EducationItem[] = [
  {
    level: "B.E.",
    qualification: "B.E. in Computer Science and Design",
    institution: "Rajarajeswari College of Engineering (RRCE)",
    location: "Bengaluru",
    years: "Sept 2023 - 2027 (expected)",
    status: "Pursuing",
    result: "CGPA: 7.00",
  },
  {
    level: "PU",
    qualification: "Pre-University (PU, 2nd year PUC), Science (PCMB)",
    institution: "Daffodils PU College",
    board: "Karnataka School Examination and Assessment Board (KSEAB)",
    location: "Amarapur, Sindhanur, Raichur",
    years: "March 2023",
    result: "409 / 600 (68.17%), First Class",
    subjects: ["Physics", "Chemistry", "Mathematics", "Biology", "English", "Sanskrit"],
  },
  {
    level: "10TH",
    qualification: "Secondary (SSLC, 10th)",
    institution: "Anand High School",
    board: "Karnataka Secondary Education Examination Board (KSEEB)",
    location: "Sindhanur, Raichur",
    years: "July 2021",
    status: "Medium: English",
    result: "409 / 625 (65.44%)",
  },
];

export interface Award {
  name: string;
  badge: string;
  year: string;
  description: string;
  certificateUrl?: string;
  linkUrl?: string;
  linkText?: string;
}

export const awards: Award[] = [
  {
    name: "Research Publication, IJIRCCE",
    badge: "OCTOBER 2026 // PEER-REVIEWED",
    year: "OCT 2026",
    description:
      '"AI-Driven Design of Advanced Smart ICU Monitoring with Early Sepsis Risk Analysis" — Diwakar Reddy, Divyam Singh, Haripriya MP, Shivani RK, Dr. M Selvi. International Journal of Innovative Research in Computer and Communication Engineering (IJIRCCE), Volume 14, Issue 10, October 2026, pp. 6876-6882. DOI: 10.15680/IJIRCCE.2026.1410044.',
    linkUrl: "/certificates/44_ai-driven-publication-paper.pdf",
    linkText: "VIEW PAPER",
    certificateUrl: "/certificates/ijircce-publication.pdf",
  },
  {
    name: "ICAAN 2026 Conference Presentation",
    badge: "INTERNATIONAL CONFERENCE",
    year: "2026",
    description:
      "Presented research paper on 'AI-Driven Design of Advanced Smart ICU Monitoring with Early Sepsis Risk Analysis' at the International Conference on Advances in Applied Network (ICAAN 2026).",
    certificateUrl: "/certificates/icaan-2026-presentation.pdf",
    linkText: "VIEW CERTIFICATE",
  },
  {
    name: "Won 3rd Prize at CMR University",
    badge: "TECHNICAL SYMPOSIUM",
    year: "2024",
    description:
      "Won 3rd Prize at the CMR University National Technical Symposium in the 'Prompt & Roast' technical competition.",
  },
  {
    name: "NPTEL Online Certification · IIT Kharagpur",
    badge: "IIT KHARAGPUR // NPTEL",
    year: "2024",
    description:
      "Successfully certified in 'Introduction to Internet of Things' (NPTEL online certification, 12-week course, IIT Kharagpur).",
    certificateUrl: "/certificates/NPTEL_IoT_Certificate.pdf",
  },
  {
    name: "Artificial Intelligence (AI) Course Certification",
    badge: "AI CERTIFICATION",
    year: "2024",
    description:
      "Certified in foundational and applied Artificial Intelligence concepts and intelligent system workflows.",
  },
];

export interface SkillItem {
  name: string;
  category: string;
  tier: "Frontend" | "Basics" | "Database" | "Learning";
  usedIn: string;
  description: string;
}

export const skills: SkillItem[] = [
  {
    name: "HTML, CSS, JAVASCRIPT & REACT.JS",
    category: "FRONTEND",
    tier: "Frontend",
    usedIn: "ETS Web UI, Portfolio",
    description:
      "Responsive user interfaces and modern frontend web development with HTML, CSS, JavaScript, and React.js.",
  },
  {
    name: "JAVA, PYTHON & DJANGO",
    category: "BASICS",
    tier: "Basics",
    usedIn: "My Finance, ETS, Coursework",
    description:
      "Basic knowledge of Java, Python, and Django, applied to backend logic, Django REST Framework APIs, and project workflows.",
  },
  {
    name: "SQL (POSTGRESQL & MYSQL)",
    category: "DATABASE",
    tier: "Database",
    usedIn: "My Finance (PostgreSQL), ETS (MySQL)",
    description:
      "Structured financial data modeling, relational schema design, and SQL database management.",
  },
  {
    name: "REACT NATIVE, EXPO & TYPESCRIPT",
    category: "MOBILE DEVELOPMENT",
    tier: "Learning",
    usedIn: "My Finance Mobile App",
    description:
      "Currently developing the My Finance mobile application with React Native, Expo, and TypeScript, tested directly on a phone.",
  },
];

export const softSkills = [
  "Client communication",
  "Presentation",
  "Active listening",
  "Practical problem-solving",
];

export const socialLinks = [
  { name: "INSTAGRAM", url: "https://www.instagram.com/_diwakar__12?mdxt=b2gyeGdpcWcyN3Bx&utm_source=qr" },
  { name: "LINKEDIN", url: "https://www.linkedin.com/in/diwakar-reddy-10141b448" },
  { name: "GITHUB", url: "https://github.com/diwakarreddy706-maker" },
  { name: "EMAIL", url: "mailto:diwakarreddy706@gmail.com" },
];
