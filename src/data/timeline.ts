import { CalendarDays, Code2, GraduationCap, Landmark, Network, Server } from "lucide-react";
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
    year: "09/2025 – PRESENT",
    title: "PoliNetwork, product",
    subtitle: "Product & Operations",
    description: "I rebuilt the teams and coordinate the network's 180+ people. I also work on the website, the admin dashboard and the classroom finder, from the first idea to release.",
    icon: Network,
    current: true,
  },
  {
    year: "11/2024 – PRESENT",
    title: "PoliNetwork, events",
    subtitle: "Events & Partnerships Lead",
    description: "The first meetup grew to about 1,000 first-years in 2025 and 1,800+ sign-ups in 2026. I also set up a partnership with University Network, with stands at two festivals.",
    icon: CalendarDays,
    current: true,
  },
  {
    year: "11/2024 – 11/2026",
    title: "PoliNetwork, board",
    subtitle: "Board Member & Treasurer",
    description: "Members elected me to the 7-person board two months after I started university. I prepared the annual budget, managed dues and compliance, helped write internal regulations and chaired several 50-person assemblies.",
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
    year: "07/2022 – 07/2024",
    title: "Private tutoring, Modena",
    subtitle: "C & computer fundamentals",
    description: "While still in secondary school, I tutored three students in C and computer fundamentals. All three passed.",
    icon: GraduationCap,
  },
];
