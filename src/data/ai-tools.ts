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
   * spiral, cube, dots, tower, gift, pin, arches, gingerbread, bell, bird, moon,
   * drop, bauble, acorn, snowflake, mistletoe, pear, star.
   */
  ornament: OrnamentName;
  /** One factual line: what the tool is. */
  what: string;
  /** Your take, in your own words: how you use it, or why it is worth a look. */
  note: string;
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
    what: "A private memory app for macOS and Windows that remembers your work and writes replies in your tone, anywhere you type.",
    note: "One of my best finds of 2026. It adapts to how I write, so I can get messages out faster and give my agents clearer, more precise instructions.",
  },
  {
    id: "plink",
    name: "Plink",
    url: "https://plink.ihorkatkov.com/",
    ornament: "orb",
    what: "An ambient AI assistant for Mac, currently in invite-only beta.",
    note: "My friend is building this. It listens in the background and lets you hand off a task to your personal agent in one click.",
  },
  {
    id: "lm-studio",
    name: "LM Studio",
    url: "https://lmstudio.ai/",
    ornament: "bars",
    what: "A desktop app for downloading and running AI models on your own computer.",
    note: "I think local models are going to matter a lot more as token costs add up. LM Studio is worth checking out if you want to start running models on your own machine.",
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
    note: "Worth a look if you’re building agents and want to see what happened during a run and use evals to check whether a change actually made things better.",
  },
  {
    id: "boxd",
    name: "boxd",
    url: "https://boxd.sh/",
    ornament: "gift",
    what: "Isolated Linux machines in the cloud for developers and their coding agents.",
    note: "It’s really easy to spin up a bunch of agents in parallel, each in its own cloud VM. They all get their own space to work, and my laptop doesn’t slow down.",
  },
  {
    id: "agentation",
    name: "Agentation",
    url: "https://www.agentation.com/",
    ornament: "pin",
    what: "Turns notes on your app’s interface into context for a coding agent.",
    note: "Worth checking out if you build interfaces with agents. Click any element, leave a note, and paste it into your agent. No more explaining which button you mean.",
  },
  {
    id: "notebooklm",
    name: "NotebookLM",
    url: "https://notebook.google.com/",
    ornament: "arches",
    what: "Google’s research assistant for your own files, now called Gemini Notebook.",
    note: "Worth checking out when you have a pile of documents to get through. Add your files, ask questions about them, or turn them into slides, mind maps, and audio overviews.",
  },
  {
    id: "your-own-harness",
    name: "Build your own harness",
    ornament: "gingerbread",
    what: "An idea rather than a product: workflows, skills, and agents tailored to how you work.",
    note: "There are plenty of great tools out there, but no single setup works for every use case. Start with something you do repeatedly and build a workflow around it.",
  },
];
