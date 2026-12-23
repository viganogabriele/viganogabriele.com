import { Bot, ClipboardCheck, PenTool, Server, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type ExpertiseArtifact = "topology" | "agent-grid" | "interface" | "quality" | "community";

export interface Activity {
  index: string;
  title: string;
  role: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
  artifact: ExpertiseArtifact;
}

export const activities: Activity[] = [
  {
    index: "01",
    title: "Product & Operations",
    role: "PoliNetwork's dashboard, website and tools",
    description:
      "I work out what's worth building and how it should work, write the PRD, then test it until it's right. For the internal tools I'm often my own first user, because I run the processes they replace. New ideas that show up halfway get written down and deferred, so the thing in front of us gets out.",
    tags: ["PRDs", "Scoping", "Information architecture", "QA"],
    icon: ClipboardCheck,
    artifact: "quality",
  },
  {
    index: "02",
    title: "Shipping with AI Agents",
    role: "80+ pull requests merged at PoliNetwork",
    description:
      "I split the work between developers and agents. Claude Code and Codex run on a cloud VPS, I reach them from my desktop or my phone, and they open the pull requests. I try the result and send it back until it holds. Then the developers review the code and catch the gaps. I don't write the code myself, so a clear spec and a lot of clicking through the output are my part of the job.",
    tags: ["Claude Code", "Codex", "MCP", "Verification"],
    icon: Bot,
    artifact: "agent-grid",
  },
  {
    index: "03",
    title: "Design Direction & UX",
    role: "10 designers on the polinetwork.org rebuild",
    description:
      "I was making graphics on commission at 14. Today I assign and review the work of design students, some of them on their master's, and tell them what to change and why. This site is mine too: I designed the layout and the motion, and went through it screen by screen until it matched.",
    tags: ["Figma", "UX", "Design review", "Motion design"],
    icon: PenTool,
    artifact: "interface",
  },
  {
    index: "04",
    title: "Teams, Events & Partnerships",
    role: "Events & Partnerships Lead, since November 2024",
    description:
      "On my second day at university I asked to run a meetup for Computer Engineering freshmen, and 150 to 200 came. The 2026 welcome had 1,800+ sign-ups and a team behind it. In between I reformed the old departments into 4 teams and coordinated 40+ volunteers, many of them found by writing to people on LinkedIn. I also run the partnerships with companies and student associations.",
    tags: ["Recruitment", "Coaching", "Event ops", "Partnerships"],
    icon: Users,
    artifact: "community",
  },
  {
    index: "05",
    title: "Self-Hosting & Infrastructure",
    role: "My homelab, since December 2025",
    description:
      "Six people keep their data on a box I administer, and that changes which decisions are worth making. Parity for the disk that dies, scheduled scrubs for the corruption you can't see yet, an encrypted off-site copy for the house itself. The next layer is a second node for local replication.",
    tags: ["Proxmox", "ZFS", "WireGuard", "Linux"],
    icon: Server,
    artifact: "topology",
  },
];
