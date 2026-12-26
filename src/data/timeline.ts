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
    description: "I run storage and home services for my family on separate machines. A cloud server handles remote development.",
    icon: Server,
    current: true,
  },
  {
    year: "11/2024 – PRESENT",
    title: "PoliNetwork",
    subtitle: "Events & Partnerships Lead · Product & Operations",
    description: "I started by organising student events. I later took on the website rebuild, the admin dashboard and other internal tools.",
    icon: Network,
    current: true,
  },
  {
    year: "11/2024 – 11/2026",
    title: "PoliNetwork, board of directors",
    subtitle: "Elected board member & treasurer",
    description: "Members elected me two months into my first year. Over the next two years, I prepared the budget, managed membership dues and chaired the members' assembly.",
    icon: Landmark,
  },
  {
    year: "09/2024 – PRESENT",
    title: "Politecnico di Milano",
    subtitle: "BSc in Computer Engineering",
    description: "I study C and computer systems. Running my own servers gives me a place to put that coursework into practice.",
    icon: Code2,
    current: true,
  },
  {
    year: "07/2022 – 09/2024",
    title: "Private tutoring, Modena",
    subtitle: "C & computer fundamentals",
    description: "While still in secondary school, I tutored three students in C and computer fundamentals. All three passed.",
    icon: GraduationCap,
  },
];
