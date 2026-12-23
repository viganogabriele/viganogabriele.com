export interface Project {
  title: string;
  index: string;
  eyebrow: string;
  description: string;
  role: string;
  contribution: string;
  outcome: string;
  proof: string;
  stack: string[];
  status: string;
  links: Array<{ label: string; href: string }>;
  buildMeta: string;
}

export const projects: Project[] = [
  {
    index: "01",
    eyebrow: "PoliNetwork / internal tools",
    title: "Admin\nDashboard",
    description: "Where PoliNetwork's operations come together: people, members and dues, group chats, regulations, the content of the website.",
    role: "Product owner",
    contribution: "I decide what goes in and how it should work, then write the PRD. The architecture is the developers' work, and a growing share of the features are pull requests from agents I direct. The role-based permissions I worked through with the developer who led them.",
    outcome: "A census of 180+ people where there used to be spreadsheets. Each person sees and changes only what their role allows.",
    proof: "It has an MCP server, so an agent can work in the dashboard with the signed-in person's own permissions.",
    stack: ["Product", "PRD", "RBAC", "MCP"],
    status: "In use",
    links: [{ label: "Open on GitHub", href: "https://github.com/PoliNetworkOrg/admin" }],
    buildMeta: "Product owner / 180+ people / MCP server",
  },
  {
    index: "02",
    eyebrow: "PoliNetwork / website rebuild",
    title: "polinetwork.org\nRebuild",
    description: "The public website of an independent student network with 500+ group chats, rebuilt from scratch: groups, rankings, guides, study materials.",
    role: "Project manager and UI/UX lead",
    contribution: "I scoped it to feature parity plus the services that had gone dead, and deferred every new idea. I set the information architecture, gathered or wrote most of the content, and recruited and trained most of a team of 8 developers and 10 designers.",
    outcome: "Live since December 2026. The site it replaced took 50K+ clicks a year from Google, and the rebuild still has to earn its own number.",
    proof: "Everyone who built it is credited by name on polinetwork.org/ringraziamenti.",
    stack: ["Product", "UX", "Figma", "QA"],
    status: "Live since 12/2026",
    links: [
      { label: "Visit the site", href: "https://polinetwork.org" },
      { label: "Open on GitHub", href: "https://github.com/PoliNetworkOrg/web" },
    ],
    buildMeta: "8 developers / 10 designers / live 12/2026",
  },
  {
    index: "03",
    eyebrow: "Personal tool / context for AI agents",
    title: "Brain App &\nSecond Brain",
    description: "My second brain is a git repository of notes on projects, people, events and decisions. Brain App is the dashboard I put on top of it.",
    role: "Product: structure, spec, design. Code by AI agents",
    contribution: "An index tells any agent which files to open for the task at hand. A schema and a check script keep the notes consistent. In the app, a graph links people to events and projects, and every team assignment has an owner and a deadline.",
    outcome: "Claude Code and Codex start from the same up-to-date context, and whatever they change comes back as a git commit I can check.",
    proof: "The app's source is public. The notes stay private.",
    stack: ["Markdown", "Git", "TypeScript", "SQLite"],
    status: "In development",
    links: [{ label: "Open on GitHub", href: "https://github.com/viganogabriele/brain-app" }],
    buildMeta: "Markdown vault / Git / agent routing",
  },
  {
    index: "04",
    eyebrow: "Personal finance / iPhone and desktop",
    title: "Quadra",
    description: "The app I use every day to record expenses and read balances. I lost the one I'd paid for when I moved from Android to iPhone, so I made my own, with no subscription.",
    role: "Product: spec, design, plan. Code by AI agents",
    contribution: "The plan is a queue: agents take one item at a time and open one pull request for each. I decide what the app does and how it looks, then try the result on my phone.",
    outcome: "In daily use on iPhone and desktop, from one codebase. More testing to do before I'd hand it to anyone else.",
    proof: "My real balances never touch the repo: code, tests and pull requests run on synthetic data.",
    stack: ["Expo", "React Native", "TypeScript"],
    status: "In daily use",
    links: [{ label: "Open on GitHub", href: "https://github.com/viganogabriele/personal-finance-manager" }],
    buildMeta: "Expo / iPhone and desktop / one PR per item",
  },
  {
    index: "05",
    eyebrow: "Self-hosted / short links and bio page",
    title: "vigab.cc",
    description: "My URL shortener and my link page in one. Every card on the page is a short link I control, so I change an address once and it changes everywhere.",
    role: "Product and design. Code largely by AI agents",
    contribution: "It started as a fork of polinet.cc, PoliNetwork's shortener, on the structure its developers had built. I took it from there: aliases, tags, click analytics without cookies, then the bio page.",
    outcome: "It runs my own links, and aliases and tags went back into polinet.cc.",
    proof: "The bio page at vigab.cc is the product, live.",
    stack: ["Next.js", "PostgreSQL", "REST API", "MCP"],
    status: "Live",
    links: [
      { label: "Visit vigab.cc", href: "https://vigab.cc" },
      { label: "Open on GitHub", href: "https://github.com/viganogabriele/vigab.cc" },
    ],
    buildMeta: "Next.js / PostgreSQL / self-hosted",
  },
  {
    index: "06",
    eyebrow: "Milan and Zurich / May to October 2026",
    title: "Three\nHackathons",
    description: "Tesseract at the FastwebAI Hackathon, TicketBuddy at Swiss AI Weeks, StudyQuest at Google's GDG AI Hack. Teams of 4 or 5.",
    role: "Pitch, dashboard, team lead",
    contribution: "Tesseract sets what store staff notice next to the sales forecast of a luxury fashion brand: I gave both pitches and ran the pull requests. For TicketBuddy, AI triage for a service desk, I did the whole dashboard, with AI. I led the StudyQuest team through a 24-hour build.",
    outcome: "Tesseract came 2nd. The other two didn't place, and with StudyQuest it was because we misread the brief.",
    proof: "The rule we kept in Tesseract's repo: AI reads, code counts, humans decide.",
    stack: ["Pitching", "AI agents", "React", "React Native"],
    status: "2nd place · FastwebAI",
    links: [
      { label: "Tesseract", href: "https://github.com/viganogabriele/fastweb-ai-hack" },
      { label: "TicketBuddy", href: "https://github.com/viganogabriele/ai-service-desk-agent" },
      { label: "StudyQuest", href: "https://github.com/viganogabriele/gdg2026" },
    ],
    buildMeta: "3 hackathons / teams of 4 to 5 / 2nd place",
  },
  {
    index: "07",
    eyebrow: "Self-hosting / sysadmin",
    title: "Homelab &\nRemote Dev",
    description: "Two machines at home and a cloud VPS, running since December 2025. Storage for 6 people, and an environment where coding agents keep working when my laptop is shut.",
    role: "Solo: build it, break it, fix it",
    contribution: "TrueNAS with 4x4TB in RAIDZ1, scheduled scrubs, encrypted off-site backup. Proxmox runs WireGuard, CUPS and Home Assistant in LXC. Claude Code and Codex sit on the VPS, reachable over Tailscale from a browser or my phone.",
    outcome: "The VPN container is stopped by default and a Telegram bot locked to my account starts it. A forwarded port into an always-on tunnel is a door left open.",
    proof: "The design is mine, the bot's code is AI-written. Its source is public.",
    stack: ["Proxmox", "TrueNAS / ZFS", "WireGuard", "Tailscale"],
    status: "Running since 12/2025",
    links: [
      { label: "See the map", href: "https://homelab.vigab.cc" },
      { label: "Bot source", href: "https://github.com/viganogabriele/telegram-proxmox-vpn" },
    ],
    buildMeta: "Proxmox / TrueNAS / VPN off by default",
  },
];
