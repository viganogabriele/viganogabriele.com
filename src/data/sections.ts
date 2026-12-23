// Header copy and body prose for the home page sections. Everything a copy edit
// touches lives here with the rest of the content, so changing wording never
// means opening a component.

export interface SectionHeaderCopy {
  index: string;
  title: string;
  subtitle?: string;
}

export const aboutSection = {
  header: {
    index: "01 / ABOUT",
    title: "If it can be better,\nI fix it.",
  } satisfies SectionHeaderCopy,
  body:
    "I run product and operations at PoliNetwork, the independent student network behind 500+ Telegram and WhatsApp groups that tens of thousands of Politecnico di Milano students use every year. I decide what to build and how it should work. Developers and AI agents write the code, and I test it until it's right. When there's nobody to do the job, I build the team that does.",
  curiosity: {
    label: "Current curiosity",
    text: "Giving AI agents the right context. My second brain is a git repository of notes with an index that tells any agent which files to open for the task at hand, and which ones to leave closed.",
  },
  stats: [
    { value: "500+", label: "group chats in the network I run product for" },
    { value: "80+", label: "merged PRs there, built with AI agents" },
    { value: "1,800+", label: "sign-ups for the 2026 freshman welcome" },
    { value: "Education", label: "Computer Engineering at Politecnico di Milano", link: "https://www.polimi.it/en" },
  ] as Array<{ value: string; label: string; link?: string }>,
  principles: [
    "A rebuild that grows while it rebuilds never ships.",
    "AI reads, code counts, humans decide.",
    "Verifying the output is the job.",
  ],
};

export const expertiseSection = {
  index: "02 / CAPABILITIES",
  title: "What I'm responsible for.",
  subtitle: "Five things I own, and the decisions that came with them.",
} satisfies SectionHeaderCopy;

export const projectsSection = {
  index: "03 / SELECTED WORK",
  title: "What I've built so far.",
} satisfies SectionHeaderCopy;

export const techStackSection = {
  index: "04 / TOOLKIT",
  title: "The workshop bench.",
  subtitle: "If it's on this list, I can defend it in an interview.",
} satisfies SectionHeaderCopy;

export const journeySection = {
  index: "05 / SYSTEM TRACE",
  title: "The trace, in order.",
  subtitle: "Five threads, three of them still open.",
} satisfies SectionHeaderCopy;

export const notesSection = {
  index: "06 / FIELD NOTES",
  title: "Notes from the build.",
  subtitle: "Four decisions I made and why, written short.",
} satisfies SectionHeaderCopy;

export const certificationsSection = {
  index: "07 / Recognition",
  title: "Credentials, lightly held.",
  subtitle: "Worth listing, not worth leading with. The work above is the evidence.",
};

export const heroCopy = {
  summary: "I decide what's worth building for 500+ student group chats, and ship it with developers and AI agents.",
  portraitLabel: { idle: "PORTRAIT · ENTER SYS", active: "SYS PORTRAIT · TAP TO EXIT" },
};

export const cvPageCopy = {
  eyebrow: "Document / CV",
  title: "Curriculum\nVitae.",
  summary: "One page, because a CV has to be one page. The detail it had to cut is on the rest of this site.",
};

export const footerCopy = {
  eyebrow: "End of transmission / start a conversation",
  heading: "Write to me. I'll write back.",
};
