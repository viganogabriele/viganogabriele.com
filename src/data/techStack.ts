export interface ToolGroup {
  label: string;
  description: string;
  tools: readonly string[];
}

export const toolGroups: ToolGroup[] = [
  {
    label: "Product & design",
    description: "From what's worth building to the last round of testing. Design outputs get reviewed and corrected directly in Figma.",
    tools: ["PRDs & roadmaps", "UX & information architecture", "Figma", "QA"],
  },
  {
    label: "AI agents",
    description: "They write the code, I direct them: a clear spec, one small task at a time, and context they can find on their own.",
    tools: ["Claude Code", "Codex", "Antigravity", "MCP & agent skills"],
  },
  {
    label: "Code & infrastructure",
    description: "C from the coursework, HTML and CSS from building things with them, Linux from running it every day at home and on a VPS.",
    tools: ["C, HTML, CSS", "Git & GitHub", "Linux, Proxmox", "TrueNAS, WireGuard"],
  },
  {
    label: "People",
    description: "40+ volunteers so far, interviewed in Italian and English. Plus a members' assembly of about 50 people to keep on schedule.",
    tools: ["Recruiting & interviews", "Coaching team leads", "Chairing assemblies", "Public speaking"],
  },
];
