export interface ToolGroup {
  label: string;
  description: string;
  tools: readonly string[];
}

export const toolGroups: ToolGroup[] = [
  {
    label: "Product & design",
    description: "I write product requirements, direct the design in Figma and test each feature against the original brief.",
    tools: ["PRDs & roadmaps", "UX & information architecture", "Figma", "QA"],
  },
  {
    label: "AI agents",
    description: "I give each agent a small task, the relevant project notes and a way to check its work.",
    tools: ["Claude Code", "Codex", "Antigravity", "MCP & agent skills"],
  },
  {
    label: "Code & infrastructure",
    description: "I learned C at university, HTML and CSS through web projects, and Linux by running my own servers.",
    tools: ["C, HTML, CSS", "Git & GitHub", "Linux, Proxmox", "TrueNAS, WireGuard"],
  },
  {
    label: "People",
    description: "I interview candidates in Italian and English, coach team leads and have chaired several assemblies of around 50 people.",
    tools: ["Recruiting & interviews", "Coaching team leads", "Chairing assemblies", "Public speaking"],
  },
];
