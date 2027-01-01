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
    eyebrow: "PoliNetwork / internal platform",
    title: "Admin\nDashboard",
    description: "The platform PoliNetwork runs on. It replaced the board's spreadsheets with one place for members, dues, group chats, regulations and website content.",
    role: "Product owner",
    contribution: "Most of the ideas come from running these processes myself. I designed the census, people management and website content tools, then guided the developers or built features with AI coding agents. The architecture is our lead developer's work.",
    outcome: "One sign-in connects the Telegram bot, the website, member records and Microsoft 365. Each person sees and edits only what their role allows.",
    proof: "I added an MCP server, so an AI agent can work in the dashboard with the permissions of the person using it.",
    stack: ["Product", "PRD", "RBAC", "MCP"],
    status: "In use",
    links: [{ label: "Open on GitHub", href: "https://github.com/PoliNetworkOrg/admin" }],
    buildMeta: "Product owner / 180+ people / MCP server",
  },
  {
    index: "02",
    eyebrow: "PoliNetwork / website rebuild",
    title: "polinetwork.org\nRebuild",
    description: "Politecnico students use polinetwork.org to find group chats, rankings, guides and study materials. It gets 56K+ Google clicks a year.",
    role: "Project manager and UI/UX lead",
    contribution: "I recruited most of a team of nearly 20 developers and designers and coordinated their work from first designs to launch. I decided the content and structure, set the visual direction and corrected the designs.",
    outcome: "The new site went live in December 2026 and brought back services that had stopped working. We keep improving it with new features.",
    proof: "The full team is credited at polinetwork.org/ringraziamenti.",
    stack: ["Product", "UX", "Figma", "QA"],
    status: "Live since 12/2026",
    links: [
      { label: "Visit the site", href: "https://polinetwork.org" },
      { label: "Open on GitHub", href: "https://github.com/PoliNetworkOrg/web" },
    ],
    buildMeta: "Nearly 20 people / live 12/2026",
  },
  {
    index: "03",
    eyebrow: "PoliNetwork / student tool",
    title: "Classroom\nFinder",
    description: "Politecnico students pick a day and a time and see which classrooms are free. They can also search by room, building, course or professor.",
    role: "Product and design",
    contribution: "A student had already built a classroom finder alone. I brought them into the team and we rewrote it together in React in one evening with AI coding agents. Then I redesigned and tested it, and recruited a second developer to add their own feature.",
    outcome: "It's live, and it takes opening hours and holidays into account so a closed building never shows a free room.",
    proof: "It started as PoliAule, and its author is in the app's credits.",
    stack: ["Product", "UX", "React", "TypeScript"],
    status: "Live",
    links: [
      { label: "Find a classroom", href: "https://aule.polinetwork.org" },
      { label: "Open on GitHub", href: "https://github.com/PoliNetworkOrg/aule" },
    ],
    buildMeta: "React / rewritten in one evening",
  },
  {
    index: "04",
    eyebrow: "Self-hosted / short links and pages",
    title: "vigab.cc",
    description: "I turned PoliNetwork's URL shortener into a website builder with a live drag-and-drop editor, 30+ themes, 3D objects and interactive cards.",
    role: "Product and design. AI agents wrote most of the code.",
    contribution: "I started from a fork of polinet.cc and built the editor, the bio pages and the statistics around it. AI agents can build pages too, through its MCP server.",
    outcome: "Cookie-free statistics show which link, page or QR code brings each visit. Aliases and tags went back into polinet.cc.",
    proof: "Every link on my own page goes through the shortener.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "MCP"],
    status: "Live",
    links: [
      { label: "Visit vigab.cc", href: "https://vigab.cc" },
      { label: "Open on GitHub", href: "https://github.com/viganogabriele/vigab.cc" },
    ],
    buildMeta: "Next.js / PostgreSQL / self-hosted",
  },
  {
    index: "05",
    eyebrow: "Personal tool / context for AI agents",
    title: "Brain App &\nSecond Brain",
    description: "My second brain gives any AI agent my full context: how I write, past decisions, my story, people and projects, in 150+ linked notes.",
    role: "Product and design. AI agents wrote the code.",
    contribution: "I designed the note format, the rules and an index that tells agents which files to read. A script checks the notes for consistency. Brain App turns them into boards, calendars and a graph.",
    outcome: "Claude Code and Codex work from the same notes and can update the boards live. Every edit is a Git commit I can go back to.",
    proof: "The app's source is public. The notes stay private.",
    stack: ["TypeScript", "React", "SQLite", "MCP"],
    status: "In use",
    links: [{ label: "Open on GitHub", href: "https://github.com/viganogabriele/brain-app" }],
    buildMeta: "Markdown vault / Git / agent routing",
  },
  {
    index: "06",
    eyebrow: "Personal finance / iOS, Android and web",
    title: "Quadra",
    description: "When I switched to an iPhone, I couldn't find a replacement for the Android expense tracker I'd paid for. I wanted one app for every device without a subscription, so I built it.",
    role: "Product and design. AI agents wrote the code.",
    contribution: "I decide what it does, design the screens and write the plan. Agents take one item at a time and open a pull request for each.",
    outcome: "It shows where your money goes and forecasts your balance 30 days ahead, with upcoming bills already counted. It works offline with no account, and optional sync is end-to-end encrypted.",
    proof: "Development and tests run on synthetic data, so my own balances never enter the repository.",
    stack: ["React Native", "Expo", "TypeScript", "SQLite"],
    status: "Public code",
    links: [{ label: "Open on GitHub", href: "https://github.com/viganogabriele/personal-finance-manager" }],
    buildMeta: "Expo / iOS, Android and web",
  },
  {
    index: "07",
    eyebrow: "Milan and Zurich / May to October 2026",
    title: "Three\nHackathons",
    description: "I worked in teams of four or five on Tesseract at FastwebAI, TicketBuddy at Swiss AI Weeks and StudyQuest at GDG AI Hack.",
    role: "Pitching, dashboard development and team leadership",
    contribution: "I pitched Tesseract in front of 90 people. I built TicketBuddy's dashboard with AI coding agents, and I led the team of 4 that built StudyQuest, a gamified study planner for mobile, in 24 hours.",
    outcome: "Tesseract took 2nd place. It finds missed sales in the reports stores send to a luxury fashion brand. TicketBuddy sorts IT support tickets with AI and human approval.",
    proof: "Our rule for Tesseract was simple. AI reads, code counts, humans decide.",
    stack: ["Pitching", "AI agents", "React", "React Native"],
    status: "2nd place, FastwebAI",
    links: [
      { label: "Tesseract", href: "https://github.com/viganogabriele/fastweb-ai-hack" },
      { label: "TicketBuddy", href: "https://github.com/viganogabriele/ai-service-desk-agent" },
      { label: "StudyQuest", href: "https://github.com/viganogabriele/gdg2026" },
    ],
    buildMeta: "3 hackathons / teams of 4 to 5 / 2nd place",
  },
  {
    index: "08",
    eyebrow: "Self-hosting / sysadmin",
    title: "Homelab &\nRemote Dev",
    description: "Two machines at home provide storage for six people and run household services. A cloud server keeps my coding agents running even when I close my laptop.",
    role: "System design and administration",
    contribution: "I set up TrueNAS with four 4 TB drives in RAIDZ1, scheduled scrubs and encrypted off-site backups. Proxmox runs WireGuard, CUPS and Home Assistant. I use Tailscale to reach Claude Code and Codex on the cloud server.",
    outcome: "I can start the VPN from my phone when I need it. The container stays off by default, and the Telegram bot only accepts commands from my account.",
    proof: "I designed the bot and used AI to write the Python code.",
    stack: ["Proxmox", "TrueNAS / ZFS", "WireGuard", "Tailscale"],
    status: "Running since 12/2025",
    links: [
      { label: "See the map", href: "https://homelab.vigab.cc" },
      { label: "Bot source", href: "https://github.com/viganogabriele/telegram-proxmox-vpn" },
    ],
    buildMeta: "Proxmox / TrueNAS / VPN off by default",
  },
];
