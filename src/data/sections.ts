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
    title: "It started with\na meetup.",
  } satisfies SectionHeaderCopy,
  body:
    "On my second day at Politecnico di Milano, I asked if I could organise a meetup for first-year students. Around 150 to 200 people showed up. Today I lead events and partnerships at PoliNetwork, an independent student network. I also work on the tools our volunteers use to manage memberships, track dues and keep hundreds of group chats organised.",
  curiosity: {
    label: "Current curiosity",
    text: "How much context does a coding agent need? I keep my project notes in Git and use an index to point each agent to the files it needs for a task.",
  },
  stats: [
    { value: "500+", label: "Telegram and WhatsApp groups at PoliNetwork" },
    { value: "80+", label: "AI-assisted pull requests merged at PoliNetwork" },
    { value: "1,800+", label: "sign-ups for our 2026 welcome event" },
    { value: "Education", label: "Computer Engineering at Politecnico di Milano", link: "https://www.polimi.it/en" },
  ] as Array<{ value: string; label: string; link?: string }>,
  principles: [
    "Keep the scope fixed until launch.",
    "AI reads, code counts, humans decide.",
    "Verifying the output is the job.",
  ],
};

export const expertiseSection = {
  index: "02 / CAPABILITIES",
  title: "What I'm responsible for.",
  subtitle: "How I work across product, design and operations.",
} satisfies SectionHeaderCopy;

export const projectsSection = {
  index: "03 / SELECTED WORK",
  title: "Projects I've worked on.",
} satisfies SectionHeaderCopy;

export const techStackSection = {
  index: "04 / TOOLKIT",
  title: "Tools and skills.",
  subtitle: "What I use and where I learned it.",
} satisfies SectionHeaderCopy;

export const journeySection = {
  index: "05 / SYSTEM TRACE",
  title: "How I got here.",
  subtitle: "From tutoring in Modena to leading teams in Milan.",
} satisfies SectionHeaderCopy;

export const notesSection = {
  index: "06 / FIELD NOTES",
  title: "Notes from the build.",
  subtitle: "Four decisions and what I learned from them.",
} satisfies SectionHeaderCopy;

export const certificationsSection = {
  index: "07 / Recognition",
  title: "Certifications.",
  subtitle: "Two courses on leading teams and speaking in public.",
};

export const heroCopy = {
  summary: "I decide what's worth building at PoliNetwork, then work with developers and AI agents to ship it.",
  portraitLabel: { idle: "PORTRAIT · ENTER SYS", active: "SYS PORTRAIT · TAP TO EXIT" },
};

export const cvPageCopy = {
  eyebrow: "Document / CV",
  title: "Curriculum\nVitae.",
  summary: "A one-page overview of my education and experience. For more on my projects, see Selected Work on the homepage.",
};

export const footerCopy = {
  eyebrow: "End of transmission / start a conversation",
  heading: "Write to me. I'll write back.",
};
