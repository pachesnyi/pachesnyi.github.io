/**
 * Content for the /ai-tools/ page.
 *
 * The tree adapts to however many tools are listed here: ornaments are placed
 * and sized automatically, so add, remove, or reorder entries freely. The order
 * here is the order on the tree (top to bottom) and in the cards.
 *
 * Entries with `draft: true` are shown in `npm run dev` (marked "draft") and
 * left out of production builds, the same way blog drafts work.
 */
import type { OrnamentName } from "../components/tool-tree/ornaments";

export interface AiTool {
  /** URL-safe id, used for share links like /ai-tools/#orca. Must be unique. */
  id: string;
  name: string;
  /** Leave out for ideas that aren’t a product: the card then has no link. */
  url?: string;
  /**
   * What hangs on the tree for this tool. One of: orca, goldfish, orb, bars,
   * spiral, cube, dots, tower, gift, pin, arches, letter, bell, bird, moon,
   * drop, bauble, acorn, snowflake, mistletoe, pear, star.
   */
  ornament: OrnamentName;
  /** One factual line: what the tool is. */
  what: string;
  /** Your take, in your own words: how you use it, or why it is worth a look. */
  note: string;
  /** Adds an “Ask me for a referral” email link next to the visit button. */
  referral?: boolean;
  /** An extra invitation under the note, with buttons to email or message you. */
  offer?: { title: string; text: string; cta: string; subject: string };
  draft?: boolean;
}

export const toolsPage = {
  // \u00a0 is a non-breaking space: it keeps "that changed" on one line in the headline.
  title: "AI tools that\u00a0changed how I\u00a0work",
  description:
    "Less obvious AI tools that developers might find useful, hung on a Christmas tree. Some changed how I work, and others are worth checking out.",
};

export const tools: AiTool[] = [
  {
    id: "orca",
    name: "Orca",
    url: "https://orca.dev/",
    ornament: "orca",
    what: "An app for running coding agents like Claude Code and Codex in parallel, each in its own git worktree.",
    note: "This changed how I run agents. It’s easy to spin them up across multiple projects, connect bots, and keep working from either my phone or desktop.",
  },
  {
    id: "goldfish",
    name: "Goldfish",
    url: "https://goldfish.sh/",
    ornament: "goldfish",
    what: "A private memory app for macOS and Windows.",
    note: "It’s like a second brain stored locally on your laptop. It keeps track of your work, sends reminders, and helps you write replies in your own tone. One of my favorite features is being able to dictate a prompt and tweak it on the fly.",
    referral: true,
  },
  {
    id: "plink",
    name: "Plink",
    url: "https://plink.ihorkatkov.com/",
    ornament: "orb",
    what: "An ambient voice assistant for Mac that also works with smart glasses.",
    note: "It listens in the background and lets you hand a task off to your personal agent in one click. I think that could change how you handle follow-ups from meetings and things that come up in daily life.",
    referral: true,
  },
  {
    id: "lm-studio",
    name: "LM Studio",
    url: "https://lmstudio.ai/",
    ornament: "bars",
    what: "A desktop app for downloading and running AI models on your own computer.",
    note: "I think local models will matter more as token costs add up. I tried running Qwen locally with LM Studio and was surprised by how many everyday tasks it could already handle.",
  },
  {
    id: "granola",
    name: "Granola",
    url: "https://www.granola.ai/",
    ornament: "spiral",
    what: "An AI notepad that turns rough meeting notes into clear summaries.",
    note: "I’ve used it for meeting notes for the past two years. The UI is simple, the summaries make it easy to catch up, and it works on my watch. I reach for Plink more often now since it also handles transcription.",
  },
  {
    id: "notion",
    name: "Notion",
    url: "https://www.notion.com/",
    ornament: "cube",
    what: "A workspace for notes, docs and projects, with connectors for AI agents.",
    note: "It’s my second brain. I keep notes on pretty much every part of my life there, and the AI connectors let me give agents the relevant context without having to explain it all again.",
  },
  {
    id: "dots",
    name: "Dots",
    url: "https://openai.com/index/introducing-dots/",
    ornament: "dots",
    what: "Always-on assistants from OpenAI that keep working in the background, inside ChatGPT.",
    note: "I started with self-hosted OpenClaw, then moved to Hermes. What interests me about Dots is that ChatGPT already has a lot of context about me, so it makes sense to use it to coordinate tasks that can run in parallel in the background.",
  },
  {
    id: "langwatch",
    name: "LangWatch",
    url: "https://langwatch.ai/",
    ornament: "tower",
    what: "Tracing, testing and evals for AI agents and LLM apps.",
    note: "I’ve used LangWatch to see what happened during agent runs and run evals to check whether a change actually made things better.",
  },
  {
    id: "boxd",
    name: "boxd",
    url: "https://boxd.sh/",
    ornament: "gift",
    what: "Isolated Linux machines in the cloud for developers and their coding agents.",
    note: "I use boxd to run agents in isolated cloud environments. I can spin up a bunch in parallel without bogging down my laptop.",
  },
  {
    id: "agentation",
    name: "Agentation",
    url: "https://www.agentation.com/",
    ornament: "pin",
    what: "Turns notes on your app’s interface into context for a coding agent.",
    note: "I’ve used it to make quick changes to specific parts of a page. I can point to the exact element and give the agent context instead of trying to describe where it is.",
  },
  {
    id: "notebooklm",
    name: "NotebookLM",
    url: "https://notebook.google.com/",
    ornament: "arches",
    what: "Google’s research assistant for your own files, now called Gemini Notebook.",
    note: "I use it for learning. When I’m trying to understand a topic, it helps to turn the material into a mind map, a podcast-style overview, or a diagram.",
  },
  {
    id: "resend",
    name: "Resend",
    url: "https://resend.com/",
    ornament: "letter",
    what: "An email platform for developers.",
    note: "I use it for email. It’s easy to set up for an MVP, so you can capture leads, validate your idea, and find your first customers.",
  },
];

/** The gift box beside the tree: an idea, not a tool, so it isn’t counted in the progress. */
export const gift: AiTool = {
  id: "your-own-harness",
  name: "Build your own harness",
  ornament: "present",
  what: "An idea rather than a product: workflows, skills, and agents tailored to how you work.",
  note: "There are plenty of great tools out there, but no single setup works for every use case. Start with something you do repeatedly and build a workflow around it.",
  offer: {
    title: "Want to try Goldfish or Plink?",
    text: "Reach out and I’ll send you a referral.",
    cta: "Ask me for a referral",
    subject: "Referral for Goldfish or Plink",
  },
};
