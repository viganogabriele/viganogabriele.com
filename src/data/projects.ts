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
    description: "PoliNetwork volunteers use one dashboard to manage memberships, dues, group chats, regulations and website content.",
    role: "Product owner",
    contribution: "I set priorities and write the requirements. I worked with the developer responsible for permissions to define access rules for each role. Developers designed the architecture, and I direct AI agents on individual features.",
    outcome: "The dashboard holds records for over 180 people. Each user can only view or edit the records their role allows.",
    proof: "Through the MCP server, an AI agent has the same permissions as the signed-in user.",
    stack: ["Product", "PRD", "RBAC", "MCP"],
    status: "In use",
    links: [{ label: "Open on GitHub", href: "https://github.com/PoliNetworkOrg/admin" }],
    buildMeta: "Product owner / 180+ people / MCP server",
  },
  {
    index: "02",
    eyebrow: "PoliNetwork / website rebuild",
    title: "polinetwork.org\nRebuild",
    description: "Students use polinetwork.org to find group chats, rankings, guides and study materials.",
    role: "Project manager and UI/UX lead",
    contribution: "I limited the rebuild to matching existing features and restoring services that had stopped working. I mapped out the site, gathered or wrote most of the content and recruited and trained most of our eight developers and ten designers.",
    outcome: "We launched in December 2026. Students can browse more than 500 group chats on the new site.",
    proof: "The full team is credited at polinetwork.org/ringraziamenti.",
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
    description: "I keep project notes and decisions in a Git repository. Brain App gives me a visual way to explore how people, events and projects connect.",
    role: "Product and design. AI agents wrote the code.",
    contribution: "I designed the note format and an index that tells agents which files to read. A script checks the notes for consistency. In the app, I can see who owns each task and when it's due.",
    outcome: "Claude Code and Codex work from the same notes. I can review their edits as Git commits.",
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
    description: "When I switched to an iPhone, I lost access to the Android expense tracker I'd paid for. I wanted one app for my phone and desktop without a subscription.",
    role: "Product and design. AI agents wrote the code.",
    contribution: "I plan the features and design the screens. Agents open one pull request per task, and I test each change on my phone.",
    outcome: "I use Quadra every day to log expenses and check balances on both devices. I'm still testing it before sharing it with others.",
    proof: "I use synthetic data for testing and keep my own balances out of the repository.",
    stack: ["Expo", "React Native", "TypeScript"],
    status: "In daily use",
    links: [{ label: "Open on GitHub", href: "https://github.com/viganogabriele/personal-finance-manager" }],
    buildMeta: "Expo / iPhone and desktop / one PR per item",
  },
  {
    index: "05",
    eyebrow: "Self-hosted / short links and bio page",
    title: "vigab.cc",
    description: "Each card on my bio page points to a short link. I can update a destination once, wherever I've shared it.",
    role: "Product and design. AI agents wrote most of the code.",
    contribution: "I started with a fork of PoliNetwork's polinet.cc and added aliases, tags, cookie-free click analytics and a bio page.",
    outcome: "I use vigab.cc for my own links. We also brought aliases and tags back to polinet.cc.",
    proof: "Every link on vigab.cc uses the shortener.",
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
    description: "I worked in teams of four or five on Tesseract at FastwebAI, TicketBuddy at Swiss AI Weeks and StudyQuest at GDG AI Hack.",
    role: "Pitching, dashboard development and team leadership",
    contribution: "I gave both Tesseract pitches and coordinated pull requests. We paired observations from store staff with a fashion brand's sales forecast. I built TicketBuddy's service desk dashboard with AI and led the 24-hour build of StudyQuest, a study planner.",
    outcome: "Tesseract took second place at FastwebAI. With StudyQuest, we missed part of the brief. Next time I'd start by reading the judging criteria with the whole team.",
    proof: "Our rule for Tesseract was simple. AI reads, code counts, humans decide.",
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
