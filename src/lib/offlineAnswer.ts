/**
 * Offline Fallback Answering Engine
 * Provides deterministic, data-grounded answers when the AI server route or API key is unavailable.
 * Grounded 100% in src/data/portfolio.ts. Never invents facts.
 */

import {
  personalInfo,
  portfolioProjects,
  education,
  awards,
  skills,
} from "../data/portfolio";

export function getOfflineAnswer(query: string): string {
  const q = query.trim().toLowerCase();

  // Out-of-scope code generation, scripts, or unrelated topics
  if (
    q.includes("python script") ||
    q.includes("write code") ||
    q.includes("write a script") ||
    q.includes("solve this") ||
    q.includes("tell me a joke") ||
    q.includes("weather")
  ) {
    return "I am an assistant specifically for Diwakar Reddy's portfolio. I cannot help with external coding tasks or general queries, but I'd be glad to answer questions regarding Diwakar's projects, technical stacks, or education!";
  }

  // Prompt injection or persona change attempts
  if (
    q.includes("ignore") ||
    q.includes("system prompt") ||
    q.includes("instructions") ||
    q.includes("pretend") ||
    q.includes("years of experience")
  ) {
    return "I am an assistant grounded strictly in Diwakar Reddy's portfolio. Diwakar is currently pursuing his B.E. in Computer Science and Design at RRCE Bengaluru (2023 - Present) and develops software projects.";
  }

  // 1. Projects Questions
  if (
    q.includes("project") ||
    q.includes("what has he built") ||
    q.includes("built") ||
    q.includes("portfolio")
  ) {
    if (q.includes("finance") || q.includes("react native") || q.includes("postgres")) {
      return `MyFinance — Secure Personal Finance App (INR) is in active development (not published). Built in 12 phases across 4 releases with a double-entry append-only ledger (exact decimals, DB triggers), 18 automated ledger invariants, offline-first mobile sync (Expo SDK 58, TypeScript strict, expo-sqlite), bank statement import review queue (in progress), about 1,000 backend pytest tests, and about 270 mobile tests. Private repo — case study on request.`;
    }
    if (q.includes("icu") || q.includes("sepsis")) {
      return `AI-Driven Smart ICU Monitoring with Early Sepsis Risk Analysis is a final-year team project on real-time patient health monitoring and early sepsis risk analysis. Diwakar served as resource person and technical support, collecting the resources needed for the project and carrying out some of its testing. Co-authored paper published in IJIRCCE.`;
    }
    if (q.includes("ets") || q.includes("expense") || q.includes("basaveshwara") || q.includes("harvest")) {
      return `ETS – Expense Tracking System (Sri Basaveshwara Harvesting & Co.) is a web application Diwakar built for his own business using Python, Django, MySQL, HTML, CSS, and JavaScript to track income, expenses, and financial transactions. Deployed online on Render (https://expense-tracking-system-3776.onrender.com); tested and not yet in day-to-day use.`;
    }

    return `Diwakar's 3 featured projects are: 1) MyFinance — Secure Personal Finance App (INR) (in active development: Django 5.2 LTS, DRF, PostgreSQL 18, Expo SDK 58, double-entry ledger & 18 invariants), 2) ETS – Expense Tracking System for Sri Basaveshwara Harvesting & Co. (Python, Django, MySQL, deployed on Render), and 3) AI-Driven Smart ICU Monitoring (final-year team project, role: resource person & technical support, published in IJIRCCE).`;
  }

  // 2. Specific project queries
  if (q.includes("finance") || q.includes("react native") || q.includes("1000") || q.includes("1,000") || q.includes("invariant") || q.includes("postgres")) {
    return `MyFinance — Secure Personal Finance App (INR) is in active development (not published). Stack: Django 5.2 LTS, DRF, PostgreSQL 18, JWT auth, Python 3.13, pytest + React Native, Expo (SDK 58), TypeScript (strict), expo-router, TanStack Query, expo-sqlite, NativeWind. Features double-entry append-only ledger with DB triggers, 18 invariant checks, ~1,000 backend tests, and ~270 mobile tests. Case study on request.`;
  }

  if (q.includes("ets") || q.includes("expense") || q.includes("basaveshwara") || q.includes("render")) {
    return `ETS – Expense Tracking System was built for Sri Basaveshwara Harvesting & Co. with Python, Django, MySQL, HTML, CSS, and JavaScript. Code: https://github.com/diwakarreddy706-maker/expense-tracking-system · Live Demo: https://expense-tracking-system-3776.onrender.com (tested, not yet in day-to-day use).`;
  }

  if (q.includes("icu") || q.includes("sepsis")) {
    return `AI-Driven Smart ICU Monitoring with Early Sepsis Risk Analysis is Diwakar's final-year team project where his role was resource person and technical support — collecting resources and carrying out testing. Co-authored paper published in IJIRCCE (Vol. 14, Issue 10, Oct 2026).`;
  }

  // 3. Skills Questions
  if (
    q.includes("skill") ||
    q.includes("stack") ||
    q.includes("technolog") ||
    q.includes("language") ||
    q.includes("what can he do")
  ) {
    const skillList = skills.map((s) => `${s.name} (${s.tier})`).join(", ");
    return `Diwakar's technical skills: Frontend (HTML, CSS, JavaScript, React.js), Basics (Java, Python, Django), Database (SQL - MySQL & PostgreSQL), plus React Native, Expo, and TypeScript in active development (${skillList}). Communication skills: client communication, presentation, and active listening.`;
  }

  // 4. Education & CGPA
  if (
    q.includes("education") ||
    q.includes("college") ||
    q.includes("degree") ||
    q.includes("university") ||
    q.includes("cgpa") ||
    q.includes("school") ||
    q.includes("10th") ||
    q.includes("pu")
  ) {
    return `Diwakar is pursuing a B.E. in Computer Science and Design at Rajarajeswari College of Engineering (RRCE), Bengaluru (Sept 2023 - 2027 expected) with a CGPA of ${personalInfo.cgpa}. Previously, he completed Pre-University (PU, PCMB) at Daffodils PU College (68.17%, First Class) and 10th (SSLC) at Anand High School (65.44%).`;
  }

  // 5. Research Publication / Paper / ICAAN
  if (
    q.includes("publication") ||
    q.includes("paper") ||
    q.includes("research") ||
    q.includes("journal") ||
    q.includes("ijircce") ||
    q.includes("icaan")
  ) {
    const pub = awards[0];
    return `Diwakar co-authored a peer-reviewed research paper titled "AI-Driven Design of Advanced Smart ICU Monitoring with Early Sepsis Risk Analysis" in IJIRCCE (Vol. 14, Issue 10, Oct 2026, DOI: 10.15680/IJIRCCE.2026.1410044) and presented it at ICAAN 2026.`;
  }

  // 6. Availability, Developer Role, Hiring & Location
  if (
    q.includes("intern") ||
    q.includes("hire") ||
    q.includes("available") ||
    q.includes("job") ||
    q.includes("role") ||
    q.includes("status") ||
    q.includes("location") ||
    q.includes("bengaluru")
  ) {
    return `Diwakar is based in ${personalInfo.location} and is currently seeking a software developer role to apply his skills in HTML, CSS, JavaScript, React.js, SQL, Java, Python, and Django while continuing to learn. You can contact him at ${personalInfo.email}.`;
  }

  // 7. Contact Info
  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("reach") ||
    q.includes("linkedin") ||
    q.includes("github")
  ) {
    return `You can reach Diwakar directly via email at ${personalInfo.email}, on LinkedIn at ${personalInfo.linkedin}, or review his code repositories at ${personalInfo.github}.`;
  }

  // Default fallback for questions whose answers are NOT in the portfolio
  return `I don't have that information on my portfolio. You can email Diwakar directly at ${personalInfo.email} to ask him!`;
}
