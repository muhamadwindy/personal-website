import { notFound } from "next/navigation";
import PortfolioDetailContent from "@/components/pages/PortfolioDetailContent";

const projects = [
  {
    slug: "company-profile",
    title: "Sulistiyo IT Company",
    subtitle: "Company Profile Website",
    description:
      "In developing this company profile website, I used basic HTML, CSS, and JavaScript. I created this website to sharpen my skills in implementing attractive and semantic application interfaces, responsive layouts, and JavaScript DOM manipulation.",
    longDescription:
      "This project was a great opportunity to practice web fundamentals without relying on any framework. It features a clean, professional design for a fintech company, with smooth scroll animations, a responsive navigation bar, service sections, and a contact form. The layout was designed from scratch using pure CSS Grid and Flexbox.",
    image: "/img-company-profile.png",
    stack: ["HTML", "CSS", "JavaScript"],
    features: [
      "Responsive layout across all devices",
      "Smooth scroll animations",
      "Semantic HTML structure",
      "CSS Grid & Flexbox layout",
      "Contact form with validation",
    ],
    urlApp: "https://muhamadwindy.github.io/company-profile/",
    urlGithub: "https://github.com/muhamadwindy/company-profile",
  },
  {
    slug: "LOS",
    title: "Loan Origination System",
    subtitle: "Financial Web Application",
    description:
      "This web application is used to assist financial and banking companies in their operational activities. It handles the complete loan origination workflow from application intake to approval and disbursement.",
    longDescription:
      "A comprehensive loan origination system built for an internal enterprise environment. The system streamlines the entire loan lifecycle from initial application through underwriting, approval, and disbursement. Features role-based access control for different departments and a complete audit trail for regulatory compliance.",
    image: "/img-los.png",
    stack: ["React.js", "Node.js", "SQL Server", "REST API"],
    features: [
      "Loan application management",
      "Multi-stage approval workflow",
      "Role-based access control",
      "Audit trail & compliance reporting",
      "Dashboard with analytics",
    ],
    urlApp: "",
    urlGithub: "",
  },
  {
    slug: "news-portal",
    title: "Sulistiyo News",
    subtitle: "News Portal Website",
    description:
      "This website is a news portal that I created using vanilla JavaScript. I implemented several things in its development including API integration, dynamic content rendering, and responsive design.",
    longDescription:
      "A fully functional news portal built entirely with vanilla JavaScript, no frameworks. It consumes a public news REST API to fetch and display articles in real time. Features include dynamic category filtering, article search, a hero slider, and lazy-loading images for optimal performance.",
    image: "/img-sulistiyo-news.png",
    stack: ["HTML", "CSS", "JavaScript", "REST API"],
    features: [
      "Real-time news from REST API",
      "Category & keyword filtering",
      "Article search functionality",
      "Lazy loading images",
      "Mobile-first responsive design",
    ],
    urlApp: "https://muhamadwindy.github.io/sulistiyo-news/",
    urlGithub: "https://github.com/muhamadwindy/sulistiyo-news",
  },
  {
    slug: "admin-app",
    title: "CoreAccess",
    subtitle: "Banking Identity & Access Management",
    description:
      "A full-stack employee identity & access management console built as a banking case study. Every account change (create, edit, suspend, or off-board) requires maker–checker approval, protected by NIP + password login with OTP step-up and a compliance-grade audit trail.",
    longDescription:
      "Built end-to-end with Next.js 14 and Prisma over SQLite, CoreAccess models how a real bank back-office governs employee access. Four distinct roles (Super Admin, Admin as Maker, Approver as Checker, and Auditor) enforce separation of duties structurally: no single role can both submit and approve a change. Authentication uses NIP + password with a step-up OTP (hashed, expiring, rate-limited) and database-backed, individually revocable sessions instead of a bare JWT, plus account lockout after repeated failed logins. Every employee create, edit, suspension, or permanent off-boarding is submitted as a change request with a field-level before/after diff, sits in an approval queue, and only takes effect once a different user approves it, with a self-approval guard even for edge cases. Every auth event and governance decision writes to an append-only audit log with filtering and CSV export. The UI is a hand-built design system (IBM Plex type, a navy/gold enterprise palette, dense sortable data tables), deliberately built to avoid the generic AI-dashboard look.",
    image: "/img-admin-app.png",
    stack: ["Next.js 14", "TypeScript", "Prisma", "SQLite", "Tailwind CSS", "Radix UI", "Zod"],
    features: [
      "Maker–checker approval workflow with field-level before/after diff review",
      "NIP + password login with hashed, expiring, rate-limited OTP step-up",
      "Database-backed sessions with per-device revoke, not a bare JWT",
      "Account lockout after repeated failed logins & forced reset for new accounts",
      "Append-only audit trail covering every auth & governance event, with CSV export",
      "4-role access model enforcing structural separation of duties",
    ],
    urlApp: "https://muhamadwindy.github.io/admin-app/",
    urlGithub: "https://github.com/muhamadwindy/admin-app",
  },
  {
    slug: "restologi",
    title: "Restaurant Catalog",
    subtitle: "Restaurant Discovery App",
    description:
      "A restaurant catalog exploring the finest dining establishments in various cities and countries. From traditional flavors to creative innovations, curated places worth experiencing.",
    longDescription:
      "Restologi is a Progressive Web App (PWA) that helps users discover restaurants across different cities. It features offline support through Service Workers, allowing users to save favorite restaurants for offline viewing. The app uses the Dicoding restaurant API and follows web accessibility best practices.",
    image: "/img-restologi.png",
    stack: ["HTML", "CSS", "JavaScript", "PWA", "Service Worker"],
    features: [
      "Progressive Web App with offline support",
      "Restaurant search & filtering",
      "Add to home screen capability",
      "Lazy loading & image optimization",
      "WCAG accessibility compliant",
    ],
    urlApp: "https://muhamadwindy.github.io/restologi",
    urlGithub: "https://github.com/muhamadwindy/restologi",
  },
  {
    slug: "saham-screener",
    title: "IDX Stock Screener",
    subtitle: "Fintech · Stock Analysis Dashboard",
    description:
      "A full-stack stock screening application for the Indonesian Stock Exchange (IDX), targeting syariah-compliant non-bank equities. The system scores each stock across three dimensions (fundamental health, technical momentum, and broker flow for institutional accumulation detection), then ranks them by composite score on a live dashboard.",
    longDescription:
      "Built end-to-end in under two weeks, this project brings together a Python ETL pipeline (GitHub Actions, daily cron), a Neon PostgreSQL database managed by Drizzle ORM, and a Next.js 14 App Router dashboard. Fundamental data is fetched quarterly from Yahoo Finance (yfinance) and scored by revenue/EPS YoY growth, gross margin trend, DER, and interest coverage. Technical indicators (RSI, SMA, volume z-score, price action) are computed in pure pandas. Broker flow uses publicly available IDX broker summary data to detect patterns consistent with institutional accumulation. The dashboard features a real-time IHSG chart via TradingView widget, a score-distribution sidebar, and one-click links to Stockbit or TradingView for each stock, all with full light/dark mode support.",
    image: "/img-saham-screener.png",
    stack: [
      "Next.js 14", "TypeScript", "Drizzle ORM", "Neon PostgreSQL",
      "Python 3.14", "pandas", "yfinance", "GitHub Actions",
      "Tailwind CSS", "TradingView Widget", "Vercel",
    ],
    features: [
      "Triple-factor scoring: Fundamental (F), Technical (T), Broker Flow (FB) → Composite score",
      "Automated daily ETL via GitHub Actions: fetch OHLCV → compute indicators → update scores",
      "Quarterly fundamental data from Yahoo Finance: revenue/EPS YoY, DER, ICR, gross margin",
      "Broker accumulation detection (Bandar flow) from IDX public broker summary data",
      "Full-screen 2-column dashboard: ranked stock table + score distribution sidebar",
      "IHSG real-time chart via TradingView with light/dark theme sync",
      "One-click Stockbit & TradingView links per stock row",
      "Light/dark mode toggle with localStorage persistence and no flash on reload",
    ],
    urlApp: "https://saham-screener-xi.vercel.app/",
    urlGithub: "https://github.com/muhamadwindy/saham-screener",
  },
  {
    slug: "kpi-plus",
    title: "KPI Plus",
    subtitle: "Employee KPI Management · Balanced Scorecard",
    description:
      "An employee KPI management app based on the Balanced Scorecard, built for the fictional bank \"Bank Sulistiyo Kusumo\". It handles one full appraisal cycle: admins prepare master data and KPI sheets, employees enter results and evidence, managers 1 and 2 approve or return the sheet, and HR follows progress on a dashboard and exports to Excel.",
    longDescription:
      "I designed and built KPI Plus on my own, full-stack. Scores are calculated automatically: achievement is capped at 120%, each indicator carries a weight of 5 to 40, and the total weight must be exactly 100 before a sheet can be submitted. Approval goes to manager 1 and then manager 2, with notes per indicator, a full history, delegation while a manager is on leave, and notifications. Admins get a dashboard with progress per status, score per unit, grade distribution, an appreciation board and an Excel export of the recap. Master data supports CSV import and export, every change lands in an audit log, and the company profile (name, logo, brand color) can be configured. The live demo lets you pick a role to fill in the login email, and a reset button restores the demo data. All names, units and numbers in the app are fictional.",
    image: "/img-kpi-plus-hero.png",
    stack: [
      "Next.js 16", "TypeScript", "PostgreSQL (Neon)", "Prisma 7", "Better Auth",
      "Tailwind CSS 4", "Recharts", "ExcelJS", "Vitest", "PGlite", "Playwright", "Vercel",
    ],
    features: [
      "KPI sheet with automatic scoring: achievement capped at 120%, weight 5 to 40 per indicator, total exactly 100 before submit",
      "Two-level approval (manager 1, then manager 2) with notes per indicator, history, delegation during leave, and notifications",
      "Admin dashboard: progress per status, score per unit, grade distribution, appreciation board, recap export to Excel",
      "Master data with CSV import and export, audit log, and a configurable company profile (name, logo, brand color)",
      "Demo access by picking a role, plus a button that resets the demo data",
      "Next.js 16 App Router with Server Actions and Cache Components; PostgreSQL on Neon with Prisma 7 SQL migrations",
      "Better Auth for login, password reset and rate limiting; light and dark theme with Tailwind CSS 4",
      "120 unit tests with Vitest and PGlite, plus Playwright end-to-end tests per role",
    ],
    urlApp: "https://kpi-plus.vercel.app/",
    urlGithub: "https://github.com/muhamadwindy/kpi-plus",
    locales: {
      id: {
        subtitle: "Manajemen KPI Pegawai · Balanced Scorecard",
        description:
          "Aplikasi manajemen KPI pegawai berbasis Balanced Scorecard untuk bank fiktif \"Bank Sulistiyo Kusumo\". Satu siklus penilaian ditangani dari awal sampai akhir: admin menyiapkan data master dan lembar, pegawai mengisi realisasi dan bukti, atasan 1 dan 2 menyetujui atau mengembalikan, dan HR melihat dashboard serta export Excel.",
        longDescription:
          "Saya merancang dan membangun KPI Plus sendiri, full-stack. Skor dihitung otomatis: capaian dibatasi 120%, bobot tiap indikator 5 sampai 40, dan total bobot harus tepat 100 sebelum lembar bisa di-submit. Persetujuan berjalan ke atasan 1 lalu atasan 2, dengan catatan per indikator, riwayat, delegasi saat atasan cuti, dan notifikasi. Admin punya dashboard berisi progres per status, skor per unit, distribusi predikat, papan apresiasi, dan export rekap ke Excel. Data master bisa di-import dan di-export lewat CSV, setiap perubahan tercatat di audit log, dan profil perusahaan (nama, logo, warna brand) bisa diatur. Di demo live, klik salah satu peran untuk mengisi email login, dan tombol reset mengembalikan data demo ke kondisi awal. Semua nama, unit, dan angka di aplikasi ini fiktif.",
        features: [
          "Lembar KPI dengan skor otomatis: capaian dibatasi 120%, bobot 5 sampai 40 per indikator, total bobot tepat 100 sebelum submit",
          "Persetujuan berjenjang (atasan 1, lalu atasan 2) dengan catatan per indikator, riwayat, delegasi saat atasan cuti, dan notifikasi",
          "Dashboard admin: progres per status, skor per unit, distribusi predikat, papan apresiasi, export rekap ke Excel",
          "Data master dengan import/export CSV, audit log, dan profil perusahaan yang bisa diatur (nama, logo, warna brand)",
          "Akses demo dengan memilih peran, plus tombol untuk mereset data demo",
          "Next.js 16 App Router dengan Server Actions dan Cache Components; PostgreSQL di Neon dengan migrasi SQL Prisma 7",
          "Better Auth untuk login, reset password, dan rate limit; tema terang dan gelap dengan Tailwind CSS 4",
          "120 test unit dengan Vitest dan PGlite, plus test E2E Playwright per peran",
        ],
      },
    },
  },
  {
    slug: "musholla-baitul-muttaqin",
    title: "Musholla Baitul Muttaqin",
    subtitle: "Mosque Profile Website",
    description:
      "A profile website for Musholla Baitul Muttaqin, providing information about prayer schedules, mosque activities, and facilities for the surrounding community.",
    longDescription:
      "This project is a community mosque profile website built with Next.js and Tailwind CSS. It presents the mosque's identity, daily prayer schedules, upcoming programs, and facility information in a clean, accessible layout. The site is deployed on Vercel for fast and reliable performance.",
    image: "/img-musholla-baitul-muttaqin.png",
    stack: ["Next.js", "Tailwind CSS"],
    features: [
      "Mosque profile and identity information",
      "Daily prayer schedule display",
      "Community programs & activities",
      "Responsive layout for all devices",
      "Fast performance with Next.js & Vercel",
    ],
    urlApp: "https://musholla-baitul-muttaqin.vercel.app/",
    urlGithub: "",
  },
  {
    slug: "grc-plus",
    title: "GRC plus",
    subtitle: "Integrated Risk Review Workflow",
    description:
      "A full-stack governance, risk & compliance platform that takes a business activity from 1st Line risk self-assessment, through 2nd Line validation, to signed official memos and follow-up monitoring, all on an audited, role-based approval chain.",
    longDescription:
      "GRC plus digitizes the risk review process of a regulated institution end to end. A unit's staff picks an activity template, assesses each risk's inherent level and control effectiveness (KPMR), and the system computes net risk, a composite score, and a recommendation with integer-exact arithmetic. The submission then climbs the 1st Line approval chain; activities above the director-group limit continue to the 2nd Line, where it is dispositioned to a reviewer who validates every risk against a side-by-side 1st vs 2nd Line comparison grid. Official memos (Nota Dinas) are written in a page-accurate TipTap editor on an A4 canvas, receive temporary then final numbers, are signed automatically when the director approves, and render to PDF with a QR code that resolves to a public verification page. Reports (Executive Summary) are generated as PDFs from the same data the screens use. Every change is protected by row locks and optimistic versioning, recorded in workflow history and an audit log, and pushed to users as in-app notifications and a unified task inbox. Built with Next.js 16 App Router, Prisma 7 on Neon PostgreSQL, Argon2id authentication with idle/absolute session limits, and a light/dark design system.",
    image: "/img-grc-plus.png",
    stack: [
      "Next.js 16", "React 19", "TypeScript", "Prisma 7", "Neon PostgreSQL",
      "NextAuth", "Argon2id", "TipTap", "React PDF", "Zod", "Tailwind CSS 4", "Vitest", "Playwright",
    ],
    features: [
      "Risk self-assessment with automatic inherent, KPMR, net risk & composite scoring",
      "Multi-level approval chains for 1st Line, disposition and 2nd Line validation, with revise & reassign",
      "Side-by-side 1st vs 2nd Line comparison grid that highlights every changed value",
      "Nota Dinas editor on an A4 canvas with auto-numbering, automatic signing & QR verification",
      "PDF reports (Executive Summary) and memos generated server-side from live data",
      "Unified task inbox, in-app notifications, working-day SLA tracking and full workflow history",
      "Row locking + optimistic versioning so concurrent reviewers never overwrite each other",
    ],
    urlApp: "https://grc-plus.vercel.app/",
    urlGithub: "",
    repoOnRequest: true,
  },
];

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return { title: "Not Found" };
  return { title: `${project.title} | Portfolio` };
}

export default function PortfolioDetailPage({ params }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();
  return <PortfolioDetailContent project={project} />;
}
