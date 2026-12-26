import { noteIndex } from "./noteIndex.ts";

const bodies = {
  "noticing-what-the-association-wasnt-using": [
    "On my second day at Politecnico, I asked the older members of PoliNetwork if I could organise a meetup for first-year Computer Engineering students. I sent out a Google Calendar invitation. Somewhere between 150 and 200 people showed up. It made me wonder what else we could do beyond the group chats.",
    "The next year I opened the event to all first-year students and partnered with a pizzeria near Piazza Leonardo. Roughly a thousand people came. The queue stretched down the street. I was still organising almost everything alone, and I knew I couldn't keep doing it that way.",
    "I put together a team. We ran two smaller events that year, with 418 and 685 sign-ups. We found a second venue partner and started asking people for feedback after each event. I also arranged a stand at University Network's student festival and invited four other associations to join us. I still worried that nobody would show up, but at least I had a team to plan the next one with.",
  ],
  "the-prompt-was-never-the-hard-part": [
    "When I rebuilt this site, I started with screenshots. I picked out details I liked about the typography, layout and motion. I asked a model to describe the details I wanted to keep, then used a separate session to turn those descriptions into instructions for a prototype.",
    "Going back to the prototype, I used the same process, but I spent more time comparing the result with what I had in mind. A screenshot could tell me whether the spacing looked right. To judge the motion, I had to use the page.",
    "That last step took the most work. I clicked through each screen, described what felt wrong and tested the next version. The site runs on React, TypeScript, Vite and Framer Motion. The lesson I'd take to another project is simpler. Leave enough time to check what the model actually built.",
  ],
  "vpn-off-by-default": [
    "I only need remote access to my home network for a few minutes at a time, so I leave the WireGuard container stopped by default. When I need it, I start it from a Telegram bot that only accepts commands from my account. I designed the workflow and used AI to write the Python code.",
    "My TrueNAS server has four 4 TB drives with one disk of parity. A separate mini PC runs the print service, Home Assistant and the bot. That way I can take the storage server offline without losing control of the VPN. I keep an encrypted cloud backup and am working on a second TrueNAS machine for local replication.",
  ],
  "the-part-of-the-hackathon-we-got-wrong": [
    "Four of us had 24 hours to build StudyQuest, an AI study planner with spaced repetition. Only one of us had done a hackathon before. We knew React on the web and decided to try React Native with Expo. Learning it on the clock cost us time, but I'd make that choice again.",
    "I'd change how we read the brief. We got absorbed in the study planner and missed part of what the judges had asked for. We didn't place. Teams that followed the brief more closely scored better.",
    "As team lead, I set priorities, kept track of time and spoke with the judges and other teams. Next time I'd spend the first hour reading the brief aloud together. Before we start building, everyone should be able to explain how the demo will meet each judging criterion.",
  ],
} satisfies Record<(typeof noteIndex)[number]["slug"], string[]>;

export const notes = noteIndex.map((note) => ({ ...note, body: bodies[note.slug] }));
export type NoteItem = (typeof notes)[number];

export const noteBySlug = new Map<string, NoteItem>(notes.map((note) => [note.slug, note]));

// Mirrored in vercel.json's `redirects` so crawlers and no-JS requests get a
// real 301 instead of the client-side navigate() below serving a 404 shell.
export const legacySlugRedirects: Record<string, string> = {
  "homelab-security-first": "vpn-off-by-default",
  "portfolio-vibe-coding-to-production": "the-prompt-was-never-the-hard-part",
  "event-operations-from-zero": "noticing-what-the-association-wasnt-using",
};
