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
    role: "PoliNetwork's website, dashboard and student tools",
    description:
      "Most of my ideas come from running PoliNetwork's processes myself and noticing what slows us down. I design the solution and write the requirements, then guide the developers or build it with AI coding agents. Before it ships, I test it the way a user would.",
    tags: ["PRDs", "Scoping", "Information architecture", "QA"],
    icon: ClipboardCheck,
    artifact: "quality",
  },
  {
    index: "02",
    title: "Shipping with AI Agents",
    role: "100+ pull requests merged at PoliNetwork",
    description:
      "I give Claude Code and Codex small tasks with clear requirements. They open pull requests. I test the changes as a user and ask for fixes, then developers review the code. I run both agents on a remote server so I can check in from my phone.",
    tags: ["Claude Code", "Codex", "MCP", "Verification"],
    icon: Bot,
    artifact: "agent-grid",
  },
  {
    index: "03",
    title: "Design Direction & UX",
    role: "UI/UX lead of the new polinetwork.org",
    description:
      "I took my first paid graphic design jobs at 14. For polinetwork.org, I set the visual direction, assigned the work to the designers and corrected the layouts in Figma. I also designed this site, from the visual identity to the motion.",
    tags: ["Figma", "UX", "Design review", "Motion design"],
    icon: PenTool,
    artifact: "interface",
  },
  {
    index: "04",
    title: "Teams, Events & Partnerships",
    role: "Events & Partnerships Lead, since November 2024",
    description:
      "I rebuilt PoliNetwork's departments into four active teams, three of them almost from scratch, and chose and coached their leads. Many people joined through my LinkedIn outreach and interviews. Our 2026 welcome event passed 1,800 sign-ups.",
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
