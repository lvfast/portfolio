/* =====================================================================
   PORTFOLIO · app.js
   - Single source of truth: portfolioData (Cloud + DevOps + System + Skills unified)
   - Hash-based SPA router (#/home, #/skills, #/experience, #/projects, #/certs, #/contact)
   - Data-driven renderers per route
   ===================================================================== */

/* =====================================================================
   DATA LAYER — edit this object to update the entire site.
   ===================================================================== */
const portfolioData = {
  "meta": {
    "handle": "phat.sh",
    "tagline": "Building reliable, observable, automated cloud infrastructure."
  },
  "personalInfo": {
    "name": "Luu Vinh Phat",
    "title": "DevOps & Cloud Infrastructure Engineer (Intern)",
    "subtitle": "Third-year Computer Networks & Telecommunications Student @ HCMUS",
    "email": "vinhphatluu23@gmail.com",
    "phone": "093 1676 998",
    "linkedin": "[linkedin.com/in/phat-luu-a12a2134b](https://linkedin.com/in/phat-luu-a12a2134b)",
    "github": "[github.com/lvfast](https://github.com/lvfast)",
    "summary": "Aspiring DevOps & Cloud Infrastructure engineer focused on AWS, containerization, CI/CD pipelines, Infrastructure as Code, and site reliability. I turn manual operations into automated, observable, version-controlled systems — and I learn fast in production-like lab environments."
  },

  /* ---------- CLOUD (AWS-centric) ---------- */
  "cloud": {
    "provider": "Amazon Web Services (AWS)",
    "readiness": 72,
    "pillars": [
      { "name": "Compute",        "items": ["EC2", "ECS (Fargate)", "Lambda (foundations)", "Auto Scaling groups"], "icon": "compute" },
      { "name": "Containers",     "items": ["ECR", "ECS task definitions", "Docker on EC2", "Docker Compose orchestration"], "icon": "container" },
      { "name": "Networking",     "items": ["VPC (subnets, route tables, IGW)", "Security Groups / NACLs", "Route 53 basics", "ALB concepts"], "icon": "network" },
      { "name": "Storage & CDN",  "items": ["S3 (hosting, versioning, lifecycle)", "EBS", "CloudFront concepts"], "icon": "storage" },
      { "name": "IAM & Security", "items": ["IAM users/roles/policies", "Least-privilege mindset", "MFA, credential hygiene"], "icon": "shield" },
      { "name": "Observability",  "items": ["CloudWatch (logs/metrics/alarms)", "X-Ray concepts", "Tag-based cost awareness"], "icon": "pulse" }
    ],
    "wellArchitected": [
      { "pillar": "Operational Excellence", "note": "IaC + CI/CD + runbooks over click-ops" },
      { "pillar": "Security",               "note": "Least privilege, secrets in CI, encrypted at rest" },
      { "pillar": "Reliability",            "note": "Multi-AZ thinking, health checks, rollback" },
      { "pillar": "Cost Optimization",      "note": "Right-sizing, lifecycle rules, stop non-prod" }
    ]
  },

  /* ---------- DEVOPS (CI/CD, IaC, observability) ---------- */
  "devops": {
    "cicd": [
      { "stage": "Source",      "tools": ["Git / GitHub", "GitLab"], "note": "Trunk-based, protected branches" },
      { "stage": "Build",       "tools": ["GitHub Actions", "Jenkins", "GitLab CI"], "note": "Caching, matrix builds" },
      { "stage": "Test",        "tools": ["Unit tests", "Lint", "SAST scan"], "note": "Fail fast, gate merges" },
      { "stage": "Package",     "tools": ["Docker", "ECR"], "note": "Immutable, tagged images" },
      { "stage": "Deploy",      "tools": ["Docker Compose", "Nginx Reverse Proxy"], "note": "Blue/green concepts, rollback" },
      { "stage": "Observe",     "tools": ["CloudWatch", "Prometheus/Grafana concepts"], "note": "SLOs, alerting, on-call loop" }
    ],
    "iac": ["Terraform (learning)", "CloudFormation (concepts)", "AWS CLI", "GitOps (desired-state)"],
    "observability": ["Logging", "Metrics", "Tracing concepts", "Alerting (Discord/Telegram webhooks)"],
    "practices": ["GitOps", "Trunk-based development", "Immutable artifacts", "Shift-left security", "Automated rollback", "Infrastructure as Code"]
  },

  /* ---------- SYSTEM (systems engineering & administration) ---------- */
  "system": {
    "administration": ["systemd service/unit management", "User & group / permission management", "cron & systemd timers", "Package management (apt/dpkg)", "journalctl & logrotate", "SSH server hardening"],
    "performance": ["top/htop & process tuning", "iostat/vmstat", "cgroups concepts", "nice/renice priority tuning", "swap & memory awareness"],
    "security": ["UFW / IPtables firewalls", "fail2ban (intrusion prevention)", "SSH hardening (keys, no-root, ciphers)", "AppArmor / SELinux concepts", "Audit & log review"],
    "storage_filesystem": ["ext4 / btrfs", "LVM (concepts)", "RAID basics (0/1/5/10)", "NFS / Samba file sharing", "Mount points & fstab"],
    "automation_scripting": ["Bash scripting", "Python automation", "systemd timers", "awk / sed / grep text processing", "Shell pipelines"]
  },

  /* ---------- SKILLS (core matrix) ---------- */
  "skills": {
    "networking": ["TCP/IP", "Network Configuration", "VPN Setup", "Firewalls (UFW/IPtables)", "LAN/WAN", "Routing & Switching", "Socket Programming (I/O Multiplexing: select/poll/epoll)"],
    "virtualization_containerization": ["Docker", "Docker Compose", "VMWare", "VirtualBox"],
    "operating_systems": ["Linux (Ubuntu Server, Kali)", "Unix", "Windows Server"],
    "scripting_programming": ["Python", "Bash/Shell", "AWS CLI", "C/C++", "Java", "Powershell"],
    "devops_tools": ["Git / GitOps", "CI/CD Pipelines", "Jenkins", "GitHub Actions", "Nginx Reverse Proxy", "System Monitoring"]
  },

  /* ---------- EXPERIENCE ---------- */
  "experience": [
    {
      "role": "Freelance Automation & Web Infrastructure Developer",
      "company": "Cong Ty TNHH Ki Thuat Noi That VIAN",
      "period": "January 2026 - Present",
      "current": true,
      "bullets": [
        "High-Volume Ingestion Automation: Designed and deployed production-grade Python scripts (using Playwright/Selenium) to automate bulk product provisioning and data ingestion for thousands of inventory items, completely eliminating manual workflows.",
        "Automated Media Pipeline: Built an automated image processing pipeline using Python (Pillow) to dynamically resize, compress, watermark, and standardize visual assets to optimize website loading speeds and storage.",
        "AI-Driven SEO Workflows: Engineered an automated SEO optimization pipeline leveraging AI to dynamically generate metadata, descriptions, and sanitized URL slugs.",
        "Synthetic Monitoring & Health Checks: Implemented automated website health monitoring and uptime tracking to proactively detect storefront downtime and log anomalies."
      ],
      "tags": ["Python Automation", "Playwright / Selenium", "Pillow (Image Processing)", "AI-Driven SEO", "Synthetic Monitoring"]
    },
    {
      "role": "Self-Hosted Game Server & Infrastructure Operator",
      "company": "Side Project",
      "period": "March 2026 - Present",
      "current": false,
      "bullets": [
        "Multi-Instance Containerization: Managed and deployed high-performance, isolated game server instances (Palworld, Minecraft, ARK) using Docker and Docker Compose on a headless Linux server, ensuring environmental consistency and easy scaling.",
        "Resource Tuning & Mitigation: Optimally allocated hardware resources (CPU/RAM thresholds) to handle peak concurrent players; successfully engineered workarounds and scheduled automation to mitigate critical application issues (such as Palworld’s notorious memory leak bugs).",
        "Edge Networking & Security: Configured secure network paths, including Port Forwarding, Dynamic DNS (DDNS), and firewalls (UFW/iptables) to expose services safely to the public internet while protecting the host from external vulnerabilities.",
        "Data Reliability & Game Ops: Built automated Bash scripts triggered via Cron jobs to execute hot-backups of runtime game saves and world states, pushing data to remote storage to guarantee zero-data-loss for active renters."
      ],
      "tags": ["Docker / Docker Compose", "Linux Server Admin", "Networking (DDNS/Port Forward)", "UFW / iptables", "Bash + Cron Backups", "Game Server Ops"]
    }
  ],

  /* ---------- PROJECTS ---------- */
  "projects": [
    {
      "name": "HomeOps — Self-hosted SRE Monitoring Platform",
      "period": "March 2026 - May 2026",
      "github": "[https://github.com/lvfast/HomeOps](https://github.com/lvfast/HomeOps)",
      "category": "Observability / SRE",
      "techStack": ["Node.js/Express", "Next.js", "Redis", "BullMQ", "PostgreSQL", "Prisma", "Docker Compose", "GitHub Actions"],
      "description": "Built a self-hosted monitoring engine to track homelab/VPS service health with an integrated dashboard. Utilized Redis and BullMQ workers to run scheduled health checks asynchronously, eliminating API request blocking. Designed robust models for incidents and alerts with deduplication routed to Discord/Telegram."
    },
    {
      "name": "Self-Hosted Infrastructure & CI/CD Pipeline Lab",
      "period": "2025 - January 2026",
      "github": "",
      "category": "Infrastructure / DevOps",
      "techStack": ["Ubuntu Server", "GitLab Server", "Windows Server", "Docker", "Nginx", "Jenkins"],
      "description": "Architectured a local self-hosted infrastructure lab environment across multiple virtual machines. Successfully deployed Node.js, Java Spring Boot, and Flask microservices isolated inside Docker behind an Nginx Reverse Proxy. Built automated Jenkins and GitLab CI/CD pipelines executing linting, unit testing, automated build, container deployment, versioning, and automated rollback triggers."
    }
  ],

  /* ---------- CERTIFICATIONS ---------- */
  "certifications": [
    { "name": "AWS Certified Solutions Architect - Associate", "status": "Preparing / In Progress", "date": "Expected 2026", "institution": "Amazon Web Services" },
    { "name": "Linux Unhatched", "institution": "Cisco Networking Academy", "date": "2025" },
    { "name": "Cisco Networking Academy Fundamentals", "institution": "Cisco", "date": "2025" }
  ],

  /* ---------- CREDLY VERIFIED BADGES (embedded widgets) ----------
     Add one entry per Credly badge. `id` is the data-share-badge-id from
     the Credly embed snippet; `url` is the public badge page. */
  "credlyBadges": [
    {
      "id": "7e79f964-c35e-40ae-83da-999982fb9c34",
      "title": "AWS Academy Graduate - Cloud Security Builder - Training Badge",
      "url": "https://www.credly.com/badges/7e79f964-c35e-40ae-83da-999982fb9c34/public_url"
    }
  ]
};

/* =====================================================================
   HELPERS
   ===================================================================== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const escapeHtml = (s = '') => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

function parseMdLink(raw = '') {
  const m = String(raw).match(/^\s*\[(.+?)\]\((https?:\/\/[^)]+)\)\s*$/);
  return m ? { label: m[1].trim(), url: m[2].trim() } : null;
}

const HIGHLIGHT_PATTERNS = [
  /socket programming(?:[^.]*?i\/o multiplexing)?/i, /i\/o multiplexing/i, /gitops/i,
  /ci\/cd pipelines?/i, /docker compose/i, /nginx reverse proxy/i, /system monitoring/i,
  /firewalls/i, /routing & switching/i, /bullmq/i, /github actions/i, /terraform/i, /lambda/i, /fargate/i, /cloudwatch/i,
  /systemd/i, /fail2ban/i, /ssh hardening/i, /cgroups/i, /lvm/i, /raid/i, /apparmor|selinux/i, /awk \/ sed \/ grep/i
];
const isHighlight = (t = '') => HIGHLIGHT_PATTERNS.some(p => p.test(t));

/* ---------- SVG icon set ---------- */
const SVG = {
  github: '<svg viewBox="0 0 24 24" fill="currentColor" class="h-5 w-5"><path d="M12 .5A11.5 11.5 0 0 0 .5 12 11.5 11.5 0 0 0 8.36 22.94c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.09 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.4-1.27.73-1.56-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" class="h-5 w-5"><path d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0ZM0 8h5v16H0V8Zm7.5 0H12v2.2h.07c.63-1.2 2.18-2.46 4.48-2.46 4.79 0 5.68 3.15 5.68 7.24V24h-5v-7.1c0-1.7-.03-3.88-2.37-3.88-2.37 0-2.73 1.85-2.73 3.76V24h-5V8Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.1 4.18 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" class="h-4 w-4"><path d="m20 6-11 11-5-5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4"><path d="M5 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  server: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="h-5 w-5"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01" stroke-linecap="round"/></svg>',
  network: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="h-5 w-5"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4m0 0-5 5m5-5 5 5"/></svg>',
  cicd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="h-5 w-5"><path d="M4 14a8 8 0 1 1 12 6.9"/><path d="M16 16h4v4" stroke-linecap="round" stroke-linejoin="round"/><path d="m8 11 2.5 2.5L16 8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="h-5 w-5"><path d="M7 18a4 4 0 0 1-.5-7.97 5.5 5.5 0 0 1 10.6-1.3A4 4 0 0 1 17 18H7Z" stroke-linejoin="round"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="h-5 w-5"><path d="M12 3v12m0 0 4-4m-4 4-4-4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="currentColor" class="h-4 w-4"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z"/></svg>',
  compute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" class="h-5 w-5"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 8h8v8H8z" stroke-dasharray="2 2"/></svg>',
  container: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" class="h-5 w-5"><path d="M3 7l9-4 9 4v10l-9 4-9-4V7Z"/><path d="M3 7l9 4 9-4M12 11v10" /></svg>',
  storage: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" class="h-5 w-5"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" class="h-5 w-5"><path d="M12 3l8 3v6c0 4.5-3 7.5-8 9-5-1.5-8-4.5-8-9V6l8-3Z"/></svg>',
  pulse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" class="h-5 w-5"><path d="M3 12h4l2-6 4 12 2-6h6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5"><path d="M3 11l9-8 9 8" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 10v10h14V10" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5"><path d="m8 9-3 3 3 3M16 9l3 3-3 3M13 6l-2 12" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/></svg>',
  award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5"><circle cx="12" cy="9" r="5"/><path d="M9 13.5L7 22l5-3 5 3-2-8.5" stroke-linejoin="round"/></svg>',
  contact: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5"><path d="M4 5h16v14H4z"/><path d="m4 7 8 6 8-6"/></svg>',
  briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" stroke-linecap="round"/></svg>',
  terminal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5"><path d="M4 5h16v14H4z"/><path d="m7 9 3 3-3 3M13 15h4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="h-5 w-5"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" stroke-linecap="round"/></svg>',
};

function badge(text, { highlight = false, icon = '' } = {}) {
  const base = 'skill-badge inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium';
  return `<span class="${base}">${icon}${escapeHtml(text)}</span>`;
}

function sectionHeading(eyebrow, title, desc = '') {
  return `
    <div class="reveal mb-10 md:mb-14">
      <div class="flex items-center gap-3 text-accent-400">
        <span class="h-px w-8 bg-accent/60"></span>
        <span class="font-mono text-xs tracking-[0.25em] uppercase">${escapeHtml(eyebrow)}</span>
      </div>
      <h2 class="mt-3 text-3xl md:text-4xl font-extrabold text-white tracking-tight">${escapeHtml(title)}</h2>
      ${desc ? `<p class="mt-3 max-w-2xl text-slate-400">${escapeHtml(desc)}</p>` : ''}
    </div>`;
}

/* =====================================================================
   ROUTER (hash-based SPA)
   ===================================================================== */
const ROUTES = {
  '#/home': { label: 'Home',          icon: SVG.home,       render: renderHome },
  '#/skills': { label: 'Skills',      icon: SVG.code,       render: renderSkills },
  '#/experience': { label: 'Experience', icon: SVG.briefcase, render: renderExperience },
  '#/projects': { label: 'Projects',  icon: SVG.folder,     render: renderProjects },
  '#/certs': { label: 'Certs',        icon: SVG.award,      render: renderCerts },
  '#/contact': { label: 'Contact',    icon: SVG.contact,    render: renderContact },
};
const DEFAULT_ROUTE = '#/home';

function currentHash() {
  const h = location.hash.trim();
  return ROUTES[h] ? h : DEFAULT_ROUTE;
}

function navigate(hash) {
  if (!ROUTES[hash]) hash = DEFAULT_ROUTE;
  if (location.hash !== hash) {
    location.hash = hash;
  } else {
    renderRoute(hash);
  }
}

function renderRoute(hash) {
  const route = ROUTES[hash] || ROUTES[DEFAULT_ROUTE];
  const main = $('#app');
  const hint = hash === '#/home' ? '' : ''; // scroll hint removed; home uses the nav hub now
  const bottom = hash === '#/home' ? renderNavHub() : renderNextRoutePreview(hash);
  main.innerHTML = `<div class="page-enter">${route.render()}${hint}${bottom}</div>`;
  window.scrollTo({ top: 0, behavior: 'auto' });
  bindPageEvents(hash);
  updateActiveNav();
  requestAnimationFrame(() => initObservers());
}

function onHashChange() {
  renderRoute(currentHash());
  updateActiveNav();
}

/* =====================================================================
   LAYOUT: Navbar (rendered once)
   ===================================================================== */
function renderNavbar() {
  const gh = parseMdLink(portfolioData.personalInfo.github) || { url: '#', label: 'GitHub' };
  const li = parseMdLink(portfolioData.personalInfo.linkedin) || { url: '#', label: 'LinkedIn' };
  const links = Object.entries(ROUTES).map(([hash, r]) =>
    `<a href="${hash}" class="nav-link inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium text-slate-300 transition" data-route-link="${hash}">
        <span class="nav-link-icon">${r.icon}</span><span data-route="${hash}">${r.label}</span>
     </a>`).join('');

  const social = `
    <div class="hidden md:flex items-center gap-2">
      <a href="${gh.url}" target="_blank" rel="noopener" aria-label="GitHub"
         class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink-400/60 bg-ink-700/60 text-slate-300 transition hover:border-accent/50 hover:text-accent hover:shadow-glow-sm">${SVG.github}</a>
      <a href="${li.url}" target="_blank" rel="noopener" aria-label="LinkedIn"
         class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink-400/60 bg-ink-700/60 text-slate-300 transition hover:border-[#0a66c2]/60 hover:text-[#3ba3ff] hover:shadow-glow-sm">${SVG.linkedin}</a>
    </div>`;

  $('#navbar').innerHTML = `
    <nav id="navInner" class="border-b border-ink-500/60 bg-ink-800/95 backdrop-blur-xl transition-all">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex h-16 items-center justify-between gap-4">
          <a href="#/home" class="flex items-center gap-2.5 shrink-0">
            <span class="grid h-10 w-10 place-items-center rounded-lg bg-accent/15 border border-accent/40 font-mono text-lg font-bold text-accent shadow-glow-sm">_</span>
            <span class="font-mono text-base font-semibold text-white"><span class="text-accent">~/</span>${escapeHtml(portfolioData.meta.handle)}</span>
          </a>
          <div class="hidden lg:flex items-center gap-2.5">${links}</div>
          ${social}
          <button id="menuBtn" aria-label="Open menu" class="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ink-400/60 bg-ink-700/60 text-slate-200">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5"><path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round"/></svg>
          </button>
        </div>
      </div>
      <div id="mobileMenu" class="lg:hidden hidden border-t border-ink-500/60 bg-ink-800/95 backdrop-blur-xl">
        <div class="mx-auto max-w-7xl px-4 py-3 grid gap-1">
          ${Object.entries(ROUTES).map(([hash, r]) =>
            `<a href="${hash}" class="mobile-link rounded-lg px-3 py-2.5 text-base font-medium text-slate-200 hover:bg-ink-600/60 hover:text-accent-200 inline-flex items-center gap-2">${r.icon}${r.label}</a>`).join('')}
        </div>
        <div class="mx-auto max-w-7xl px-4 pb-3 flex items-center gap-2 border-t border-ink-500/60 pt-3">
          <a href="${gh.url}" target="_blank" rel="noopener" class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink-400/60 bg-ink-700/60 text-slate-300 hover:text-accent">${SVG.github}</a>
          <a href="${li.url}" target="_blank" rel="noopener" class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink-400/60 bg-ink-700/60 text-slate-300 hover:text-[#3ba3ff]">${SVG.linkedin}</a>
        </div>
      </div>
    </nav>`;

  const menuBtn = $('#menuBtn'), mobileMenu = $('#mobileMenu');
  menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  $$('.mobile-link').forEach(a => a.addEventListener('click', () => mobileMenu.classList.add('hidden')));

  const navInner = $('#navInner');
  const onScroll = () => {
    if (window.scrollY > 12) { navInner.classList.add('shadow-card', 'border-ink-400/70'); navInner.classList.remove('border-ink-400/50'); }
    else { navInner.classList.remove('shadow-card', 'border-ink-400/70'); navInner.classList.add('border-ink-400/50'); }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* =====================================================================
   ROUTE: HOME
   ===================================================================== */
function renderHome() {
  const p = portfolioData.personalInfo;
  const gh = parseMdLink(p.github) || { url: '#', label: 'github.com/lvfast' };
  const li = parseMdLink(p.linkedin) || { url: '#', label: 'LinkedIn' };
  const metrics = [
    { k: 'Focus', v: 'AWS · DevOps · System' },
    { k: 'Cloud', v: 'AWS' },
    { k: 'Status', v: 'Available' },
  ];

  const card = `
    <div class="reveal relative flex flex-col justify-between overflow-hidden rounded-2xl border border-ink-400/60 bg-ink-800/70 p-6 sm:p-8 shadow-card backdrop-blur">
      <div class="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl"></div>
      <div class="relative">
        <div class="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-mono text-accent-200">
          <span class="relative flex h-2 w-2"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60"></span><span class="relative inline-flex h-2 w-2 rounded-full bg-accent"></span></span>
          available_for_internship
        </div>
        <h1 class="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">${escapeHtml(p.name)}</h1>
        <p class="mt-2 text-base sm:text-lg font-semibold text-accent-300">${escapeHtml(p.title)}</p>
        <p class="mt-1 text-sm text-slate-400">${escapeHtml(p.subtitle)}</p>
        <p class="mt-5 max-w-xl text-sm leading-relaxed text-slate-300/90">${escapeHtml(p.summary)}</p>
        <div class="mt-6 grid grid-cols-3 gap-3">
          ${metrics.map(m => `<div class="rounded-xl border border-ink-400/50 bg-ink-700/50 p-3">
            <div class="font-mono text-[10px] uppercase tracking-widest text-slate-500">${escapeHtml(m.k)}</div>
            <div class="mt-1 text-sm font-bold text-white">${escapeHtml(m.v)}</div></div>`).join('')}
        </div>
        <div class="mt-6 flex flex-wrap gap-2">
          <a href="#/skills" class="inline-flex items-center gap-2 rounded-lg border border-accent/50 bg-accent/10 px-3.5 py-2 text-sm font-semibold text-accent-100 transition hover:bg-accent hover:text-ink-900">${SVG.code}<span>Explore Skills</span></a>
          <a href="#/experience" class="inline-flex items-center gap-2 rounded-lg border border-ink-400/60 bg-ink-700/60 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:border-accent/50 hover:text-accent">${SVG.briefcase}<span>Experience</span></a>
          <a href="${gh.url}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-lg border border-ink-400/60 bg-ink-700/60 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:border-accent/50 hover:text-accent">${SVG.github}<span>GitHub</span></a>
          <a href="${li.url}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-lg border border-ink-400/60 bg-ink-700/60 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:border-[#0a66c2]/50 hover:text-[#3ba3ff]">${SVG.linkedin}<span>LinkedIn</span></a>
        </div>
      </div>
    </div>`;

  const terminal = `
    <div class="reveal relative overflow-hidden rounded-2xl border border-ink-400/60 bg-[#06090d] shadow-card">
      <div class="flex items-center gap-2 border-b border-ink-500/60 bg-ink-800/80 px-4 py-2.5">
        <span class="h-3 w-3 rounded-full bg-[#ff5f56]"></span><span class="h-3 w-3 rounded-full bg-[#ffbd2e]"></span><span class="h-3 w-3 rounded-full bg-[#27c93f]"></span>
        <span class="ml-3 font-mono text-xs text-slate-400">devops@${escapeHtml(portfolioData.meta.handle)}: ~</span>
        <button id="termReplay" class="ml-auto inline-flex items-center gap-1.5 rounded-md border border-ink-400/50 bg-ink-700/60 px-2 py-1 font-mono text-[11px] text-slate-300 transition hover:border-accent/50 hover:text-accent">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><path d="M3 12a9 9 0 1 0 3-6.7" stroke-linecap="round"/><path d="M3 4v5h5" stroke-linecap="round" stroke-linejoin="round"/></svg>rerun</button>
      </div>
      <div id="terminal" class="term-body relative h-[380px] sm:h-[440px] overflow-y-auto p-4 sm:p-5 font-mono text-[13.5px] leading-relaxed text-slate-300">
        <div id="termOut" class="whitespace-pre-wrap break-words"></div><span class="term-caret animate-blink" id="termCaret"></span>
      </div>
    </div>`;

  return `
    <section class="pt-28 md:pt-32 pb-12">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">${card}${terminal}</div>
      </div>
    </section>`;
}

/* ---------- Terminal engine ---------- */
let termTimer = null;
function termPause(ms, cb) { termTimer = setTimeout(cb, ms); }
function termTypeInto(el, text, i, onDone) {
  if (i >= text.length) { onDone && onDone(); return; }
  el.textContent += text.charAt(i);
  i++;
  const ch = text.charAt(i - 1);
  const delay = ch === ' ' ? 14 : 10 + Math.random() * 22;
  termTimer = setTimeout(() => termTypeInto(el, text, i, onDone), delay);
}
function scrollTermToBottom() { const t = $('#terminal'); if (t) t.scrollTop = t.scrollHeight; }
const TERM_COLORS = { cmd: 'text-slate-100', dim: 'text-slate-500', accent: 'text-accent-300', ok: 'text-accent-400', prompt: 'text-accent-400', out: 'text-slate-300' };

function buildSystemReport() {
  const skillsCount = Object.values(portfolioData.skills).reduce((a, arr) => a + arr.length, 0)
    + Object.values(portfolioData.system).reduce((a, arr) => a + arr.length, 0);
  const uptime = '4 days, 6 hrs, 12 mins';
  const L = [];
  L.push({ t: '$ ssh devops@' + portfolioData.meta.handle, c: 'cmd' });
  L.push({ t: 'Welcome to Ubuntu 24.04 LTS (GNU/Linux 6.8.0-45-generic x86_64)', c: 'dim' });
  L.push({ t: ' * Documentation:  https://phat-luu.dev/docs', c: 'dim' });
  L.push({ t: ' * Management:     GitOps + CI/CD + System automation', c: 'dim' });
  L.push({ t: '', c: 'dim' });
  L.push({ t: 'Last login: ' + new Date().toString().split(' ').slice(0, 5).join(' ') + ' from 10.0.0.42', c: 'dim' });
  L.push({ t: '', c: 'dim' });
  L.push({ t: 'devops@homeops:~$ neofetch --role cloud-devops-intern', c: 'cmd' });
  L.push({ t: '', c: 'dim' });
  L.push({ t: '       _____', c: 'accent' });
  L.push({ t: '      /     \\     user:      Luu Vinh Phat', c: 'accent' });
  L.push({ t: '     | () () |    role:      Cloud, DevOps & Systems Engineer (Intern)', c: 'accent' });
  L.push({ t: '      \\  ^  /     stack:     AWS · Docker · CI/CD · IaC · Linux', c: 'accent' });
  L.push({ t: '       |||||      kernel:    Linux 6.8.0 (Ubuntu Server, Kali)', c: 'accent' });
  L.push({ t: '       |||||      uptime:    ' + uptime, c: 'accent' });
  L.push({ t: '', c: 'dim' });
  L.push({ t: 'devops@homeops:~$ systemctl status core-services --no-pager', c: 'cmd' });
  L.push({ t: '● aws-iam.service           loaded active running  IAM least-privilege · roles/policies', c: 'ok' });
  L.push({ t: '● ecs-fargate.service       loaded active running  Containers · ECR · task definitions', c: 'ok' });
  L.push({ t: '● vpc-network.service       loaded active running  VPC · subnets · SG/NACL · ALB', c: 'ok' });
  L.push({ t: '● cicd.service              loaded active running  GitOps · GitHub Actions · Jenkins', c: 'ok' });
  L.push({ t: '● observability.service     loaded active running  CloudWatch · alerts · SLO mindset', c: 'ok' });
  L.push({ t: '● system-hardening.service  loaded active running  systemd · UFW · fail2ban · SSH', c: 'ok' });
  L.push({ t: '', c: 'dim' });
  L.push({ t: 'devops@homeops:~$ ./summary.sh --skills=' + skillsCount, c: 'cmd' });
  L.push({ t: '> Profile ready. ' + skillsCount + ' capabilities online.', c: 'accent' });
  L.push({ t: '> Mission: ship reliable, observable, automated cloud & system infrastructure.', c: 'accent' });
  L.push({ t: '$_ ', c: 'prompt' });
  return L;
}

function bootTerminal() {
  if (termTimer) clearTimeout(termTimer);
  const out = $('#termOut');
  if (!out) return;
  out.innerHTML = '';
  const lines = buildSystemReport();
  let idx = 0;
  const next = () => {
    if (idx >= lines.length) return;
    const line = lines[idx++];
    const el = document.createElement('div');
    el.className = (TERM_COLORS[line.c] || 'text-slate-300') + ' min-h-[1.05rem]';
    out.appendChild(el);
    if (line.c === 'cmd') {
      termTypeInto(el, line.t, 0, () => { scrollTermToBottom(); termPause(240, next); });
    } else {
      el.textContent = line.t; scrollTermToBottom(); termPause(line.t ? 100 : 50, next);
    }
  };
  next();
}

/* =====================================================================
   ROUTE: SKILLS (unified · tabbed: Cloud · DevOps · System · Core)
   ===================================================================== */
let activeSkillsTab = 'cloud';

function renderCloudPane() {
  const c = portfolioData.cloud;
  const readiness = Math.max(0, Math.min(100, Number(c.readiness) || 0));
  const R = 52, C = 2 * Math.PI * R;
  const offset = C * (1 - readiness / 100);

  const pillars = c.pillars.map((p, i) => `
    <div class="reveal group relative overflow-hidden rounded-2xl border border-ink-400/60 bg-ink-800/60 p-5 shadow-card transition hover:border-accent/40 hover:shadow-glow-sm" style="transition-delay:${i * 70}ms">
      <div class="flex items-center gap-3">
        <span class="grid h-10 w-10 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent">${SVG[p.icon] || SVG.cloud}</span>
        <h3 class="text-sm font-bold text-white">${escapeHtml(p.name)}</h3>
      </div>
      <div class="mt-4 flex flex-wrap gap-1.5">
        ${p.items.map(x => badge(x, { highlight: isHighlight(x) })).join('')}
      </div>
    </div>`).join('');

  const wellArch = c.wellArchitected.map((w, i) => `
    <div class="reveal flex items-start gap-3 rounded-xl border border-ink-400/50 bg-ink-800/40 p-4" style="transition-delay:${i * 60}ms">
      <span class="mt-0.5 text-accent">${SVG.check}</span>
      <div>
        <div class="text-sm font-semibold text-white">${escapeHtml(w.pillar)}</div>
        <div class="text-xs text-slate-400">${escapeHtml(w.note)}</div>
      </div>
    </div>`).join('');

  return `
    <div class="tab-pane" data-pane="cloud">
      <div class="grid gap-6 lg:grid-cols-3">
        <div class="reveal lg:col-span-1 rounded-2xl border border-ink-400/60 bg-ink-800/60 p-6 shadow-card flex flex-col items-center justify-center text-center">
          <div class="relative h-36 w-36">
            <svg class="gauge-ring" viewBox="0 0 120 120" width="144" height="144">
              <circle cx="60" cy="60" r="${R}" fill="none" stroke="#1e2632" stroke-width="10"/>
              <circle cx="60" cy="60" r="${R}" fill="none" stroke="#10B981" stroke-width="10" stroke-linecap="round"
                stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"/>
            </svg>
            <div class="absolute inset-0 grid place-items-center">
              <div>
                <div class="text-3xl font-extrabold text-white">${readiness}%</div>
                <div class="font-mono text-[10px] text-slate-500">cloud_ready</div>
              </div>
            </div>
          </div>
          <div class="mt-4 text-sm font-semibold text-white">${escapeHtml(c.provider)}</div>
          <p class="mt-1 text-xs text-slate-400">Targeting <span class="text-accent-300">AWS SAA</span> certification (Expected 2026).</p>
        </div>
        <div class="lg:col-span-2 grid sm:grid-cols-2 gap-4">${pillars}</div>
      </div>
      <div class="mt-10">
        <h3 class="reveal text-lg font-bold text-white mb-4">Well-Architected mindset</h3>
        <div class="grid gap-3 md:grid-cols-2">${wellArch}</div>
      </div>
    </div>`;
}

function renderDevOpsPane() {
  const d = portfolioData.devops;
  const pipeline = d.cicd.map((s, i) => `
    <div class="reveal pipe-arrow flex-1 min-w-[140px] rounded-xl border border-ink-400/60 bg-ink-800/60 p-4 shadow-card" style="transition-delay:${i * 60}ms">
      <div class="font-mono text-[10px] text-accent-400">stage ${String(i + 1).padStart(2, '0')}</div>
      <div class="mt-1 text-sm font-bold text-white">${escapeHtml(s.stage)}</div>
      <div class="mt-2 flex flex-wrap gap-1.5">${s.tools.map(t => badge(t, { highlight: isHighlight(t) })).join('')}</div>
      <div class="mt-2 text-[11px] text-slate-400">${escapeHtml(s.note)}</div>
    </div>`).join('');
  const practices = d.practices.map(p => badge(p, { highlight: isHighlight(p) })).join('');

  return `
    <div class="tab-pane" data-pane="devops">
      <div class="reveal mb-4 flex items-center gap-2 font-mono text-xs text-slate-400">
        <span class="text-accent">commit</span><span>→</span><span>build</span><span>→</span><span>test</span><span>→</span><span>package</span><span>→</span><span>deploy</span><span>→</span><span class="text-accent">observe</span>
      </div>
      <div class="flex flex-col md:flex-row gap-4 md:gap-5">${pipeline}</div>
      <div class="grid mt-10 gap-6 md:grid-cols-2">
        <div class="reveal rounded-2xl border border-ink-400/60 bg-ink-800/60 p-6 shadow-card">
          <div class="flex items-center gap-2 text-accent-300">${SVG.server}<h3 class="text-sm font-bold">Infrastructure as Code</h3></div>
          <div class="mt-4 flex flex-wrap gap-2">${d.iac.map(x => badge(x, { highlight: isHighlight(x) })).join('')}</div>
        </div>
        <div class="reveal rounded-2xl border border-ink-400/60 bg-ink-800/60 p-6 shadow-card">
          <div class="flex items-center gap-2 text-accent-300">${SVG.pulse}<h3 class="text-sm font-bold">Observability</h3></div>
          <div class="mt-4 flex flex-wrap gap-2">${d.observability.map(x => badge(x)).join('')}</div>
        </div>
      </div>
      <div class="reveal mt-8 rounded-xl border border-dashed border-ink-400/50 bg-ink-800/40 p-5">
        <div class="font-mono text-[11px] text-accent-400 mb-3">// engineering_practices</div>
        <div class="flex flex-wrap gap-2">${practices}</div>
      </div>
    </div>`;
}

function renderSystemPane() {
  const sys = portfolioData.system;
  const groups = [
    { title: 'System Administration', sub: 'services · users · scheduling', icon: SVG.terminal, items: sys.administration },
    { title: 'Performance & Monitoring', sub: 'processes · resources · limits', icon: SVG.cpu, items: sys.performance },
    { title: 'Security & Hardening', sub: 'firewall · intrusion · policies', icon: SVG.shield, items: sys.security },
    { title: 'Storage & Filesystem', sub: 'disks · volumes · sharing', icon: SVG.storage, items: sys.storage_filesystem },
    { title: 'Automation Scripting', sub: 'bash · python · text processing', icon: SVG.cicd, items: sys.automation_scripting },
  ];

  const cards = groups.map((g, i) => `
    <div class="reveal group relative overflow-hidden rounded-2xl border border-ink-400/60 bg-ink-800/60 p-6 shadow-card transition hover:border-accent/40 hover:shadow-glow-sm" style="transition-delay:${i * 70}ms">
      <div class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition group-hover:opacity-100"></div>
      <div class="flex items-center gap-3">
        <span class="grid h-11 w-11 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent">${g.icon}</span>
        <div>
          <h3 class="text-base font-bold text-white">${escapeHtml(g.title)}</h3>
          <p class="font-mono text-[11px] text-slate-500"># ${escapeHtml(g.sub)}</p>
        </div>
      </div>
      <div class="mt-5 flex flex-wrap gap-2">${g.items.map(item => badge(item, { highlight: isHighlight(item) })).join('')}</div>
    </div>`).join('');

  return `
    <div class="tab-pane" data-pane="system">
      <div class="reveal mb-6 rounded-xl border border-dashed border-accent/40 bg-accent/[0.04] p-4 text-sm text-slate-300">
        <span class="font-mono text-accent-400">// system_engineering</span> — hands-on Linux administration, performance tuning, hardening, and automation that keep infrastructure reliable under the hood.
      </div>
      <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">${cards}</div>
    </div>`;
}

function renderCorePane() {
  const s = portfolioData.skills;
  const layers = [
    { title: 'Infrastructure / OS Layer', sub: 'runtime · kernel · containers', icon: SVG.server, items: [...s.operating_systems, ...s.virtualization_containerization] },
    { title: 'Network / Routing Layer', sub: 'transport · packets · sockets', icon: SVG.network, items: s.networking },
    { title: 'Automation / CI/CD Layer', sub: 'pipelines · gitops · monitoring', icon: SVG.cicd, items: [...s.scripting_programming, ...s.devops_tools] },
  ];

  const cards = layers.map((layer, i) => `
    <div class="reveal group relative overflow-hidden rounded-2xl border border-ink-400/60 bg-ink-800/60 p-6 shadow-card transition hover:border-accent/40 hover:shadow-glow-sm" style="transition-delay:${i * 80}ms">
      <div class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition group-hover:opacity-100"></div>
      <div class="flex items-center gap-3">
        <span class="grid h-11 w-11 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent">${layer.icon}</span>
        <div>
          <h3 class="text-base font-bold text-white">${escapeHtml(layer.title)}</h3>
          <p class="font-mono text-[11px] text-slate-500"># ${escapeHtml(layer.sub)}</p>
        </div>
        <span class="ml-auto font-mono text-xs text-slate-500">L${i + 1}</span>
      </div>
      <div class="mt-5 flex flex-wrap gap-2">${layer.items.map(item => badge(item, { highlight: isHighlight(item) })).join('')}</div>
    </div>`).join('');

  return `
    <div class="tab-pane" data-pane="core">
      <div class="grid gap-5 md:grid-cols-3">${cards}</div>
    </div>`;
}

function renderSkills() {
  const tabs = [
    { id: 'cloud',  label: 'Cloud (AWS)',  icon: SVG.cloud,  desc: 'AWS pillars · Well-Architected · Readiness gauge' },
    { id: 'devops', label: 'DevOps',       icon: SVG.cicd,   desc: 'CI/CD pipeline · IaC · Observability' },
    { id: 'system', label: 'System',       icon: SVG.cpu,    desc: 'Linux admin · Hardening · Performance' },
    { id: 'core',   label: 'Core Skills',  icon: SVG.code,   desc: 'Networking · OS · Scripting matrix' },
  ];

  const tabButtons = tabs.map(t => `
    <button class="skill-tab ${t.id === activeSkillsTab ? 'active' : ''}" data-tab="${t.id}">
      <span class="skill-tab-icon">${t.icon}</span>
      <span class="skill-tab-label">${escapeHtml(t.label)}</span>
      <span class="skill-tab-desc">${escapeHtml(t.desc)}</span>
    </button>`).join('');

  let paneHtml = '';
  if (activeSkillsTab === 'cloud') paneHtml = renderCloudPane();
  else if (activeSkillsTab === 'devops') paneHtml = renderDevOpsPane();
  else if (activeSkillsTab === 'system') paneHtml = renderSystemPane();
  else paneHtml = renderCorePane();

  return `
    <section class="pt-28 md:pt-32 pb-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        ${sectionHeading('// capabilities', 'Skills & Capabilities', 'All capability domains unified in one place — Cloud, DevOps, System engineering, and core skills. Pick a domain below.')}
        <div class="skill-tabs reveal mb-8">${tabButtons}</div>
        <div class="skill-pane-wrap">${paneHtml}</div>
      </div>
    </section>`;
}

/* =====================================================================
   ROUTE: EXPERIENCE
   ===================================================================== */
function renderExperience() {
  const items = portfolioData.experience;
  if (!items?.length) return `<section class="pt-32 pb-20"><div class="mx-auto max-w-7xl px-4">No experience entries yet.</div></section>`;

  const cards = items.map((e, idx) => `
    <article class="reveal group relative overflow-hidden rounded-2xl border border-ink-400/60 bg-ink-800/60 p-6 shadow-card transition hover:border-accent/40 hover:shadow-glow-sm" style="transition-delay:${idx * 80}ms">
      <div class="absolute -right-16 -top-20 h-44 w-44 rounded-full bg-accent/5 blur-3xl transition group-hover:bg-accent/10"></div>
      <div class="relative flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div class="inline-flex items-center gap-2 rounded-full border border-ink-400/60 bg-ink-700/60 px-2.5 py-1 font-mono text-[11px] text-slate-400">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-3.5 w-3.5 text-accent"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2" stroke-linecap="round"/></svg>
            ${escapeHtml(e.period)}
          </div>
          <h3 class="mt-3 text-lg font-bold text-white group-hover:text-accent-200 transition">${escapeHtml(e.role)}</h3>
          <div class="mt-1 inline-flex items-center gap-1.5 text-[11px] font-mono text-accent-300">${SVG.briefcase}${escapeHtml(e.company)}</div>
        </div>
        ${e.current ? `<span class="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[11px] text-accent-200 animate-pulseRing">
          <span class="relative flex h-2 w-2"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60"></span><span class="relative inline-flex h-2 w-2 rounded-full bg-accent"></span></span>CURRENT
        </span>` : `<span class="inline-flex items-center gap-1.5 rounded-full border border-ink-400/60 bg-ink-700/60 px-2.5 py-1 font-mono text-[11px] text-slate-400">${SVG.spark}SIDE PROJECT</span>`}
      </div>
      <ul class="relative mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
        ${e.bullets.map(b => `<li class="flex gap-2.5"><span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70"></span><span>${escapeHtml(b.trim())}</span></li>`).join('')}
      </ul>
      <div class="relative mt-5 flex flex-wrap gap-2 border-t border-ink-500/60 pt-4">
        ${(e.tags || []).map((t, i) => badge(t, { highlight: i === 0 })).join('')}
      </div>
    </article>`).join('');

  return `
    <section class="pt-28 md:pt-32 pb-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        ${sectionHeading('// experience', 'Work Experience', 'Hands-on roles building automation, tooling, and web systems — including freelance work for VIAN interior company.')}
        <div class="grid gap-6 lg:grid-cols-2">${cards}</div>
      </div>
    </section>`;
}

/* =====================================================================
   ROUTE: PROJECTS
   ===================================================================== */
function renderProjects() {
  const items = portfolioData.projects;
  if (!items?.length) return `<section class="pt-32 pb-20"><div class="mx-auto max-w-7xl px-4">No projects yet.</div></section>`;

  const cards = items.map((proj, idx) => {
    const gh = parseMdLink(proj.github);
    const ghLink = gh ? `<a href="${gh.url}" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 rounded-lg border border-ink-400/60 bg-ink-700/60 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-accent/50 hover:text-accent">${SVG.github}<span>repo</span></a>` : '';
    const descBullets = String(proj.description).match(/[^.!?]+[.!?]+|\S+$/g) || [proj.description];

    return `
      <article class="reveal group relative flex flex-col overflow-hidden rounded-2xl border border-ink-400/60 bg-ink-800/60 p-6 shadow-card transition hover:border-accent/40 hover:shadow-glow-sm" style="transition-delay:${idx * 80}ms">
        <div class="absolute -right-16 -top-20 h-44 w-44 rounded-full bg-accent/5 blur-3xl transition group-hover:bg-accent/10"></div>
        <div class="relative flex items-start justify-between gap-4">
          <div>
            <div class="inline-flex items-center gap-2 rounded-full border border-ink-400/60 bg-ink-700/60 px-2.5 py-1 font-mono text-[11px] text-slate-400">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-3.5 w-3.5 text-accent"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2" stroke-linecap="round"/></svg>
              ${escapeHtml(proj.period)}
            </div>
            <h3 class="mt-3 text-lg font-bold text-white group-hover:text-accent-200 transition">${escapeHtml(proj.name)}</h3>
            ${proj.category ? `<div class="mt-1 inline-flex items-center gap-1.5 text-[11px] font-mono text-accent-300">${SVG.spark}${escapeHtml(proj.category)}</div>` : ''}
          </div>
          ${ghLink}
        </div>
        <ul class="relative mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
          ${descBullets.map(b => `<li class="flex gap-2.5"><span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70"></span><span>${escapeHtml(b.trim())}</span></li>`).join('')}
        </ul>
        <div class="relative mt-5 flex flex-wrap gap-2 border-t border-ink-500/60 pt-4">
          ${proj.techStack.map(t => badge(t, { highlight: isHighlight(t) })).join('')}
        </div>
      </article>`;
  }).join('');

  return `
    <section class="pt-28 md:pt-32 pb-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        ${sectionHeading('// deployments', 'Featured Projects', 'Self-hosted infrastructure, observability, and delivery pipelines — engineered for reliability.')}
        <div class="grid gap-6 lg:grid-cols-2">${cards}</div>
      </div>
    </section>`;
}

/* =====================================================================
   ROUTE: CERTS
   ===================================================================== */
function renderCerts() {
  const items = portfolioData.certifications;
  if (!items?.length) return `<section class="pt-32 pb-20"><div class="mx-auto max-w-7xl px-4">No certifications yet.</div></section>`;

  const cards = items.map((c, idx) => {
    const inProgress = /preparing|in progress|expected/i.test(c.status || '') || /expected/i.test(c.date || '');
    if (inProgress) {
      return `
        <div class="reveal relative overflow-hidden rounded-2xl border-2 border-dashed border-accent/50 bg-accent/[0.04] p-6 shadow-glow-sm" style="transition-delay:${idx * 80}ms">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3">
              <span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="h-6 w-6"><path d="M3 7l9-4 9 4-9 4-9-4Z"/><path d="M3 7v10l9 4 9-4V7" stroke-linejoin="round"/></svg></span>
              <div>
                <h3 class="text-base font-bold text-white">${escapeHtml(c.name)}</h3>
                <p class="text-xs text-slate-400">${escapeHtml(c.institution || '')} · ${escapeHtml(c.status || 'Preparing')} · ${escapeHtml(c.date)}</p>
              </div>
            </div>
            <span class="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[11px] text-accent-200 animate-pulseRing">
              <span class="relative flex h-2 w-2"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60"></span><span class="relative inline-flex h-2 w-2 rounded-full bg-accent"></span></span>IN PROGRESS
            </span>
          </div>
          <div class="mt-5">
            <div class="flex items-center justify-between font-mono text-[11px] text-slate-400"><span>certification.track</span><span class="text-accent-300">~ 62%</span></div>
            <div class="mt-2 h-2.5 w-full overflow-hidden rounded-full border border-ink-400/50 bg-ink-900"><div class="stripes h-full animate-shimmer" style="width:62%;background-color:rgba(16,185,129,0.55)"></div></div>
          </div>
        </div>`;
    }
    return `
      <div class="reveal relative overflow-hidden rounded-2xl border border-ink-400/60 bg-ink-800/60 p-6 shadow-card transition hover:border-accent/40 hover:shadow-glow-sm" style="transition-delay:${idx * 80}ms">
        <span class="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[11px] text-accent-200">${SVG.check} COMPLETED</span>
        <div class="flex items-center gap-3">
          <span class="grid h-11 w-11 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="h-6 w-6"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1 2.7 3 6 3s6-2 6-3v-5" stroke-linejoin="round"/></svg></span>
          <div>
            <h3 class="text-base font-bold text-white">${escapeHtml(c.name)}</h3>
            <p class="text-xs text-slate-400">${escapeHtml(c.institution || '')} · ${escapeHtml(c.date)}</p>
          </div>
        </div>
      </div>`;
  }).join('');

  // Credly verified badge links (public URL only, no embedded widget).
  const badges = (portfolioData.credlyBadges || []).map(b => `
    <a class="credly-badge reveal" href="${escapeHtml(b.url)}" target="_blank" rel="noopener" data-credly-badge="${escapeHtml(b.id)}">
      <div class="credly-badge-embed" aria-hidden="true">
        <span class="credly-badge-icon">🏅</span>
      </div>
      <div class="credly-badge-caption">
        <span class="credly-badge-title">${escapeHtml(b.title || 'Verified Achievement')}</span>
        <span class="credly-badge-link">Open public badge ${SVG.arrow}</span>
      </div>
    </a>`).join('');

  const credlyShowcase = badges ? `
    <div class="credly-showcase reveal mt-12">
      <div class="flex items-center gap-3 mb-6">
        <span class="h-px w-8 bg-accent/60"></span>
        <span class="font-mono text-xs tracking-[0.25em] uppercase text-accent-400">// verified_badges</span>
      </div>
      <div class="credly-badge-grid">${badges}</div>
    </div>` : '';

  return `
    <section class="pt-28 md:pt-32 pb-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        ${sectionHeading('// certifications', 'Certifications Tracker', 'Active learning tracks and completed credentials.')}
        <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">${cards}</div>
        ${credlyShowcase}
      </div>
    </section>`;
}

/* ---------- Credly embed loader (SPA-safe) ----------
   Credly's embed.js scans the DOM once on first load. Because this is a
   hash-routed SPA that rebuilds innerHTML per route, the freshly inserted
   badge containers are unknown to the original script. We re-inject a fresh
   <script> tag each time the Certs route mounts so Credly re-scans and
   renders the badge iframes. */
function initCredlyEmbed() {
  const container = document.querySelector('[data-credly-badge]');
  if (!container) return;
  const existing = document.getElementById('credlyEmbedJS');
  if (existing) existing.remove();
  const s = document.createElement('script');
  s.id = 'credlyEmbedJS';
  s.type = 'text/javascript';
  s.async = true;
  s.src = 'https://cdn.credly.com/assets/utilities/embed.js';
  document.body.appendChild(s);
}

/* =====================================================================
   ROUTE: CONTACT
   ===================================================================== */
function renderContact() {
  const p = portfolioData.personalInfo;
  const gh = parseMdLink(p.github) || { url: '#', label: 'github.com/lvfast' };
  const li = parseMdLink(p.linkedin) || { url: '#', label: 'LinkedIn' };

  return `
    <section class="pt-28 md:pt-32 pb-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        ${sectionHeading('// contact', 'Get In Touch', 'Open to DevOps & Cloud Infrastructure intern opportunities.')}
        <div class="grid gap-6 lg:grid-cols-2">
          <div class="reveal rounded-2xl border border-ink-400/60 bg-ink-800/60 p-6 sm:p-8 shadow-card">
            <h3 class="text-xl font-bold text-white">Let's build reliable systems together.</h3>
            <p class="mt-3 text-sm text-slate-400">${escapeHtml(p.summary)}</p>
            <div class="mt-6 flex flex-wrap gap-3">
              <a href="mailto:${escapeHtml(p.email)}" class="inline-flex items-center gap-2 rounded-xl border border-accent/50 bg-accent/10 px-4 py-2.5 text-sm font-semibold text-accent-100 transition hover:bg-accent hover:text-ink-900">${SVG.mail}<span>${escapeHtml(p.email)}</span></a>
              <button id="downloadCv" class="inline-flex items-center gap-2 rounded-xl border border-ink-400/60 bg-ink-700/60 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-accent/50 hover:text-accent">${SVG.download}<span>Download CV</span></button>
            </div>
          </div>
          <div class="reveal grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div class="rounded-xl border border-ink-400/50 bg-ink-800/50 p-4">
              <div class="font-mono text-[10px] uppercase tracking-widest text-slate-500">phone</div>
              <a href="tel:${escapeHtml(p.phone.replace(/\s+/g, ''))}" class="mt-1 block text-sm font-semibold text-white hover:text-accent-300">${escapeHtml(p.phone)}</a>
            </div>
            <div class="rounded-xl border border-ink-400/50 bg-ink-800/50 p-4"><div class="font-mono text-[10px] uppercase tracking-widest text-slate-500">email</div><a href="mailto:${escapeHtml(p.email)}" class="mt-1 block text-xs font-semibold text-white hover:text-accent-300 break-all">${escapeHtml(p.email)}</a></div>
            <div class="rounded-xl border border-ink-400/50 bg-ink-800/50 p-4"><div class="font-mono text-[10px] uppercase tracking-widest text-slate-500">focus</div><div class="mt-1 text-sm font-semibold text-white">AWS · DevOps · System</div></div>
            <a href="${gh.url}" target="_blank" rel="noopener" class="col-span-2 sm:col-span-3 flex items-center gap-3 rounded-xl border border-ink-400/50 bg-ink-800/50 p-4 transition hover:border-accent/40 hover:text-accent">${SVG.github}<div><div class="font-mono text-[10px] uppercase tracking-widest text-slate-500">github</div><div class="text-sm font-semibold text-white">${escapeHtml(gh.label)}</div></div>${SVG.arrow}</a>
            <a href="${li.url}" target="_blank" rel="noopener" class="col-span-2 sm:col-span-3 flex items-center gap-3 rounded-xl border border-ink-400/50 bg-ink-800/50 p-4 transition hover:border-[#0a66c2]/40 hover:text-[#3ba3ff]">${SVG.linkedin}<div><div class="font-mono text-[10px] uppercase tracking-widest text-slate-500">linkedin</div><div class="text-sm font-semibold text-white">${escapeHtml(li.label)}</div></div>${SVG.arrow}</a>
          </div>
        </div>
        <div class="mt-10 flex flex-col items-center justify-between gap-3 border-t border-ink-500/60 pt-6 sm:flex-row">
          <p class="font-mono text-xs text-slate-500"><span class="text-accent">$</span> echo "© ${new Date().getFullYear()} ${escapeHtml(p.name)}. All rights reserved."</p>
          <p class="inline-flex items-center gap-2 rounded-full border border-ink-400/50 bg-ink-800/50 px-3 py-1.5 font-mono text-[11px] text-slate-400"><span class="relative flex h-2 w-2"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60"></span><span class="relative inline-flex h-2 w-2 rounded-full bg-accent"></span></span>This portfolio is managed via GitOps and automatically deployed using CI/CD pipelines.</p>
        </div>
      </div>
    </section>`;
}

/* =====================================================================
   PAGE-SPECIFIC EVENT BINDING
   ===================================================================== */
function bindPageEvents(hash) {
  if (hash === '#/home') {
    bootTerminal();
    $('#termReplay')?.addEventListener('click', bootTerminal);
  }
  if (hash === '#/skills') {
    $$('.skill-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeSkillsTab = btn.getAttribute('data-tab');
        renderRoute('#/skills');
      });
    });
  }
  if (hash === '#/certs') {
    initCredlyEmbed();
  }
  if (hash === '#/contact') {
    $('#downloadCv')?.addEventListener('click', downloadCvAsText);
  }
}

/* =====================================================================
   CV generator (text), always in sync with portfolioData
   ===================================================================== */
function downloadCvAsText() {
  const p = portfolioData.personalInfo;
  const gh = parseMdLink(p.github) || { label: p.github, url: '' };
  const li = parseMdLink(p.linkedin) || { label: p.linkedin, url: '' };
  const L = [];
  L.push('============================================================');
  L.push(`  ${p.name.toUpperCase()}`);
  L.push(`  ${p.title}`);
  L.push('============================================================');
  L.push('', p.subtitle, '', `Email:     ${p.email}`, `Phone:     ${p.phone}`, `GitHub:    ${gh.label}`, `LinkedIn:  ${li.label}`, '');
  L.push('--- PROFILE ------------------------------------------------', p.summary, '');

  const group = (title, arr) => { L.push(`--- ${title.toUpperCase().padEnd(58, '-')}`); arr.forEach(x => L.push(`  • ${x}`)); L.push(''); };
  group('Cloud (AWS)', portfolioData.cloud.pillars.flatMap(pl => pl.items));
  group('DevOps · CI/CD', portfolioData.devops.cicd.flatMap(s => s.tools));
  group('IaC', portfolioData.devops.iac);
  group('System Administration', portfolioData.system.administration);
  group('System Performance & Monitoring', portfolioData.system.performance);
  group('System Security & Hardening', portfolioData.system.security);
  group('System Storage & Filesystem', portfolioData.system.storage_filesystem);
  group('System Automation Scripting', portfolioData.system.automation_scripting);
  group('Networking', portfolioData.skills.networking);
  group('Containers', portfolioData.skills.virtualization_containerization);
  group('Operating Systems', portfolioData.skills.operating_systems);
  group('Scripting / Programming', portfolioData.skills.scripting_programming);
  group('DevOps Tools', portfolioData.skills.devops_tools);

  L.push('--- EXPERIENCE ---------------------------------------------');
  portfolioData.experience.forEach(e => { L.push(`${e.role}`, `${e.company} | ${e.period}`); e.bullets.forEach(b => L.push(`  • ${b}`)); L.push(''); });

  L.push('--- PROJECTS -----------------------------------------------');
  portfolioData.projects.forEach(pr => { L.push(`${pr.name} (${pr.period})`, `Tech: ${pr.techStack.join(', ')}`, `  ${pr.description}`); if (pr.github) L.push(`  Repo: ${parseMdLink(pr.github)?.url || pr.github}`); L.push(''); });

  L.push('--- CERTIFICATIONS -----------------------------------------');
  portfolioData.certifications.forEach(c => { const extra = c.institution ? ` | ${c.institution}` : ''; L.push(`  • ${c.name}${extra} | ${c.status || 'Completed'} | ${c.date}`); });
  L.push('', 'Generated from portfolioData — managed via GitOps, deployed via CI/CD.');

  const blob = new Blob([L.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'Luu_Vinh_Phat_CV.txt';
  document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
}

/* =====================================================================
   NAVIGATION HELPERS: route order, nav hub, next-route, dot nav, mobile tab
   ===================================================================== */
const ROUTE_ORDER = ['#/home', '#/skills', '#/experience', '#/projects', '#/certs', '#/contact'];
const ROUTE_DESC = {
  '#/home': 'Intro · Terminal · Overview',
  '#/skills': 'Cloud · DevOps · System · Core Skills (unified)',
  '#/experience': 'Freelance @ VIAN · Automation & Web Infrastructure',
  '#/projects': 'HomeOps · Infrastructure Lab',
  '#/certs': 'AWS SAA (in-progress) · Cisco',
  '#/contact': 'Email · GitHub · LinkedIn · Download CV',
};

function nextRouteOf(hash) {
  const i = ROUTE_ORDER.indexOf(hash);
  if (i === -1 || i >= ROUTE_ORDER.length - 1) return null;
  return ROUTE_ORDER[i + 1];
}

/* Home-only: full navigation hub (all sections) */
function renderNavHub() {
  const sections = ROUTE_ORDER.filter(h => h !== '#/home');
  const cards = sections.map((hash, i) => {
    const r = ROUTES[hash];
    const desc = ROUTE_DESC[hash] || '';
    return `
      <a href="${hash}" class="nav-hub-card reveal group block rounded-2xl border border-ink-400/60 bg-ink-800/60 p-6 shadow-card transition hover:border-accent/50 hover:shadow-glow-sm" style="transition-delay:${i * 60}ms">
        <div class="flex items-start justify-between gap-3">
          <span class="grid h-12 w-12 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent">${r.icon}</span>
          <span class="hidden sm:grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink-400/60 bg-ink-700/60 text-accent transition group-hover:bg-accent group-hover:text-ink-900">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="h-4 w-4"><path d="M5 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </div>
        <div class="mt-4">
          <div class="font-mono text-[10px] text-accent-400 uppercase tracking-widest">section ${String(i + 1).padStart(2, '0')}</div>
          <div class="mt-1 text-lg font-bold text-white group-hover:text-accent-200 transition">${escapeHtml(r.label)}</div>
          <div class="mt-1 text-xs text-slate-400">${escapeHtml(desc)}</div>
        </div>
      </a>`;
  }).join('');

  return `
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
      <div class="reveal mb-6 flex items-center gap-3">
        <span class="h-px flex-1 bg-gradient-to-r from-transparent via-ink-400/60 to-transparent"></span>
        <span class="font-mono text-xs tracking-[0.25em] uppercase text-slate-500">explore_all_sections</span>
        <span class="h-px flex-1 bg-gradient-to-r from-transparent via-ink-400/60 to-transparent"></span>
      </div>
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">${cards}</div>
    </div>`;
}

function renderNextRoutePreview(hash) {
  const nextHash = nextRouteOf(hash);
  if (!nextHash) return '';
  const r = ROUTES[nextHash];
  const desc = ROUTE_DESC[nextHash] || '';
  return `
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
      <a href="${nextHash}" class="next-route-card group block rounded-2xl border border-ink-400/60 bg-ink-800/60 p-6 shadow-card hover:border-accent/50 hover:shadow-glow-sm">
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-center gap-4">
            <span class="grid h-14 w-14 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent">${r.icon}</span>
            <div>
              <div class="font-mono text-[11px] text-accent-400 uppercase tracking-widest">Next →</div>
              <div class="mt-0.5 text-xl font-bold text-white group-hover:text-accent-200 transition">${escapeHtml(r.label)}</div>
              <div class="mt-0.5 text-sm text-slate-400">${escapeHtml(desc)}</div>
            </div>
          </div>
          <span class="hidden sm:grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink-400/60 bg-ink-700/60 text-accent transition group-hover:bg-accent group-hover:text-ink-900">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="h-5 w-5"><path d="M5 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </div>
      </a>
    </div>`;
}

function renderDotNav() {
  const el = $('#dotNav');
  if (!el) return;
  el.innerHTML = ROUTE_ORDER.map(hash => {
    const r = ROUTES[hash];
    return `<a href="${hash}" class="dot-nav-item" data-dot="${hash}"><span class="dot-nav-label">${escapeHtml(r.label)}</span></a>`;
  }).join('');
}

function renderMobileTabBar() {
  const el = $('#mobileTabBar');
  if (!el) return;
  const tabs = ['#/home', '#/skills', '#/experience', '#/projects', '#/contact'];
  el.innerHTML = `
    <div class="mx-auto flex max-w-md items-stretch justify-around px-2 py-1.5">
      ${tabs.map(hash => {
        const r = ROUTES[hash];
        return `<a href="${hash}" class="tab-item flex flex-1 flex-col items-center gap-1 rounded-lg py-1.5 text-[10px] font-medium text-slate-400 transition hover:text-accent-300" data-tab="${hash}">
          ${r.icon}<span>${escapeHtml(r.label.split(' ')[0])}</span>
        </a>`;
      }).join('')}
    </div>`;
}

function updateActiveNav() {
  const hash = currentHash();
  $$('.nav-link').forEach(a => {
    const active = a.getAttribute('data-route-link') === hash;
    a.classList.toggle('nav-active', active);
  });
  $$('.dot-nav-item').forEach(d => d.classList.toggle('active', d.getAttribute('data-dot') === hash));
  $$('.tab-item').forEach(t => {
    const active = t.getAttribute('data-tab') === hash;
    t.classList.toggle('text-accent-300', !!active);
    t.classList.toggle('text-slate-400', !active);
  });
}

function initScrollProgress() {
  const bar = $('#scrollProgress');
  if (!bar) return;
  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    bar.style.width = pct + '%';
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}

/* =====================================================================
   OBSERVERS (scroll reveal + back-to-top)
   ===================================================================== */
function initObservers() {
  const els = $$('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => io.observe(el));

  const toTop = $('#toTop');
  if (toTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 600) { toTop.classList.remove('hidden'); toTop.classList.add('flex'); }
      else { toTop.classList.add('hidden'); toTop.classList.remove('flex'); }
    }, { passive: true });
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
}

/* =====================================================================
   INIT
   ===================================================================== */
function init() {
  renderNavbar();
  renderDotNav();
  renderMobileTabBar();
  initScrollProgress();
  window.addEventListener('hashchange', onHashChange);
  if (!location.hash) location.hash = DEFAULT_ROUTE;
  onHashChange();
}

document.addEventListener('DOMContentLoaded', init);