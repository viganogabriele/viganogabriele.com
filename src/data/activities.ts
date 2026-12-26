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
      "I often use the tools I help design. For the admin dashboard, that means working out who can view or edit a member's record, writing the requirements and testing each role. I save new requests for the next release.",
    tags: ["PRDs", "Scoping", "Information architecture", "QA"],
    icon: ClipboardCheck,
    artifact: "quality",
  },
  {
    index: "02",
    title: "Shipping with AI Agents",
    role: "80+ pull requests merged at PoliNetwork",
    description:
      "I give Claude Code and Codex small tasks with clear requirements. They open pull requests, I test the changes as a user and ask for fixes, and developers review the code. I run both agents on a remote server so I can check in from my phone.",
    tags: ["Claude Code", "Codex", "MCP", "Verification"],
    icon: Bot,
    artifact: "agent-grid",
  },
  {
    index: "03",
    title: "Design Direction & UX",
    role: "10 designers on the polinetwork.org rebuild",
    description:
      "I took my first paid graphic design jobs at 14. For polinetwork.org, I organised design work across a team of ten and reviewed layouts in Figma. On this site, I designed the layout and motion and checked each screen against the design.",
    tags: ["Figma", "UX", "Design review", "Motion design"],
    icon: PenTool,
    artifact: "interface",
  },
  {
    index: "04",
    title: "Teams, Events & Partnerships",
    role: "Events & Partnerships Lead, since November 2024",
    description:
      "I reorganised PoliNetwork's departments into four teams and coordinated more than 40 volunteers. I recruited many of them through LinkedIn. Today I manage partnerships with companies and student associations. Our 2026 welcome event drew over 1,800 sign-ups.",
    tags: ["Recruitment", "Coaching", "Event ops", "Partnerships"],
    icon: Users,
    artifact: "community",
  },
  {
    index: "05",
    title: "Self-Hosting & Infrastructure",
    role: "My homelab, since December 2025",
    description:
      "Six people rely on my home server for storage. I use disk redundancy to keep it running if a drive fails, scheduled checks to catch data corruption and encrypted off-site backups. Next, I plan to replicate the data to a second machine at home.",
    tags: ["Proxmox", "ZFS", "WireGuard", "Linux"],
    icon: Server,
    artifact: "topology",
  },
];
