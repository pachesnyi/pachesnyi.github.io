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
  url: string;
  /**
   * What hangs on the tree for this tool. One of: orca, goldfish, droplet,
   * house, acorn, book, dots, watch, bell, bird, moon, drop, bauble, snowflake,
   * mistletoe, pear, star.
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

const placeholder = (n: number, ornament: OrnamentName): AiTool => ({
  id: `tool-${n}`,
  name: `Tool ${n}`,
  url: "https://example.com",
  ornament,
  what: "TODO: one line on what this tool is.",
  note: "TODO: how you use it, or why it is worth a look.",
  draft: true,
});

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
    ornament: "droplet",
    what: "An ambient AI assistant for Mac, currently in invite-only beta.",
    note: "My friend is building this. It listens in the background and lets you hand off a task to your personal agent in one click.",
  },
  {
    id: "lm-studio",
    name: "LM Studio",
    url: "https://lmstudio.ai/",
    ornament: "house",
    what: "A desktop app for downloading and running AI models on your own computer.",
    note: "I think local models are going to matter a lot more as token costs add up. LM Studio is worth checking out if you want to start running models on your own machine.",
  },
  {
    id: "granola",
    name: "Granola",
    url: "https://www.granola.ai/",
    ornament: "acorn",
    what: "An AI notepad that turns rough meeting notes into clear summaries.",
    note: "I’ve used it for meeting notes for the past two years. The UI is simple, the summaries make it easy to catch up, and it works on my watch. I reach for Plink more often now since it also handles transcription.",
  },
  {
    id: "notion",
    name: "Notion",
    url: "https://www.notion.com/",
    ornament: "book",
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
    ornament: "watch",
    what: "Tracing, testing and evals for AI agents and LLM apps.",
    note: "Worth a look if you’re building agents and want to see what happened during a run and use evals to check whether a change actually made things better.",
  },
  {
    id: "kling",
    name: "Kling on ElevenLabs",
    url: "https://join.elevenlabs.io/video/kling",
    ornament: "bell",
    what: "Kling’s AI video generation inside ElevenLabs, next to its voice and audio tools.",
    note: "This came recommended for video generation. What caught my eye is that you can generate clips from prompts or references, then add voiceover, music, and sound effects in the same workspace.",
  },
  placeholder(10, "snowflake"),
  placeholder(11, "bird"),
  placeholder(12, "star"),
];
