import { Code2, GraduationCap, Landmark, Network, Server } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface TimelineItem {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  current?: boolean;
}

export const timelineItems: TimelineItem[] = [
  {
    year: "12/2025 – PRESENT",
    title: "Homelab Infrastructure",
    subtitle: "Two machines and a VPS",
    description: "Built for my family, which is what makes the redundancy boring and the attack surface small on purpose.",
    icon: Server,
    current: true,
  },
  {
    year: "11/2024 – PRESENT",
    title: "PoliNetwork",
    subtitle: "Events & Partnerships Lead · Product & Operations",
    description: "Volunteer work. Events were the way in, with a freshman meetup I organised alone in my first week. Product came after: the website first, then the dashboard and the tools around it.",
    icon: Network,
    current: true,
  },
  {
    year: "11/2024 – 11/2026",
    title: "PoliNetwork, board of directors",
    subtitle: "Elected board member & treasurer",
    description: "The members' assembly elected me two months into my first year, when most of the board were master's students with years in the network behind them. I prepared the budget, handled the dues and chaired the assembly until my term ended.",
    icon: Landmark,
  },
  {
    year: "09/2024 – PRESENT",
    title: "Politecnico di Milano",
    subtitle: "B.Sc. Computer engineering",
    description: "The coursework is C and systems. Everything past that I've picked up because something already running needed it.",
    icon: Code2,
    current: true,
  },
  {
    year: "07/2022 – 09/2024",
    title: "Private tutoring, Modena",
    subtitle: "C & computer fundamentals",
    description: "Three students, while I was in secondary school myself. All three passed. Explaining how a computer goes together was the easy part, because I'd been building them for years.",
    icon: GraduationCap,
  },
];
