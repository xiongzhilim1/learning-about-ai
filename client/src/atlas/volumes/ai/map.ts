import type { Part, PartLink, Zone } from "../../types";

// The AI map has no history yet, so everything belongs to one undated snapshot.
// When real dates arrive, replace it with dated ones and set each `since`.
export const snapshots = [{ id: "current" }] as const;
export type AiSnapshotId = (typeof snapshots)[number]["id"];

export const zones: readonly Zone[] = [
  { id: "build", name: "Build time", note: "how a model is made" },
  { id: "run", name: "Run time", note: "how a model is used" },
  { id: "evals", name: "Evals", note: "how you know it works" },
];

// `parent` and `order` say what belongs where. Nothing here is a position.
const records = [
  {
    id: "data",
    name: "Data",
    what: "The text, code and images a model learns from. Its quality sets the ceiling for everything after.",
    considerations: [
      "Coverage and quality beat raw volume",
      "Licensing, consent and privacy",
      "Contamination of test sets",
    ],
    zone: "build",
    order: 1,
    since: "current",
  },
  {
    id: "pre-training",
    name: "Pre-training",
    what: "The model reads a huge corpus and learns to predict the next token. This is where general knowledge and language come from.",
    considerations: [
      "Enormous compute cost, done rarely",
      "Knowledge has a cutoff date",
      "Learns patterns, not truth",
    ],
    zone: "build",
    order: 2,
    since: "current",
  },
  {
    id: "post-training",
    name: "Post-training",
    what: "Turns a raw predictor into a useful assistant: supervised fine-tuning, reinforcement learning from human or AI feedback, and reasoning training.",
    considerations: [
      "Shapes helpfulness, tone and refusals",
      "Where safety behaviour is trained in",
      "Reasoning models get extra RL here",
    ],
    zone: "build",
    order: 3,
    since: "current",
  },
  {
    id: "model",
    name: "The model",
    what: "The trained weights. Fixed once shipped: it does not learn from your conversations unless retrained.",
    considerations: [
      "Choosing size against cost and speed",
      "Versions change behaviour",
      "Fine-tune only when prompting is not enough",
    ],
    zone: "build",
    order: 4,
    since: "current",
  },
  {
    id: "inference",
    name: "Inference",
    note: "one token at a time",
    what: "Running the model: given everything in the context window, it generates the next token, then the next.",
    considerations: [
      "Latency and cost per token",
      "Sampling settings change output",
      "Longer context costs more",
    ],
    zone: "run",
    order: 1,
    since: "current",
  },
  {
    id: "harness",
    name: "The harness",
    what: "Everything wrapped around the model that turns it into an agent: the loop, the tools it can call, and the rules about what it may do.",
    considerations: [
      "The same model behaves very differently in different harnesses",
      "Most product value is built here",
    ],
    zone: "run",
    order: 2,
    since: "current",
  },
  {
    id: "loop",
    name: "The loop",
    note: "think, act, observe, repeat",
    what: "Think, act with a tool, observe the result, decide again. Part of the harness, not a separate layer.",
    considerations: [
      "When to stop",
      "Errors compound over long runs",
      "Handoffs between agents lose context",
    ],
    zone: "run",
    parent: "harness",
    order: 1,
    since: "current",
  },
  {
    id: "tools",
    name: "Tools",
    what: "Functions the model can call: search, code execution, file edits, APIs, other systems.",
    considerations: [
      "Clear tool descriptions matter as much as prompts",
      "Each tool is a new failure mode",
    ],
    zone: "run",
    parent: "harness",
    order: 2,
    since: "current",
  },
  {
    id: "permissions",
    name: "Permissions",
    what: "What the agent may do without asking, what needs approval, and what is never allowed.",
    considerations: [
      "Too strict and it is useless, too loose and it is risky",
      "Different rules per environment and region",
    ],
    zone: "run",
    parent: "harness",
    order: 3,
    since: "current",
  },
  {
    id: "context-window",
    name: "Context window",
    note: "what the model sees this turn",
    what: "Everything the model can see on this turn. Prompts, memory, retrieved documents and tool results all compete for the same space.",
    considerations: [
      "Fixed size, so curation beats volume",
      "Old turns crowd out new ones",
      "Order and structure affect attention",
    ],
    zone: "run",
    parent: "harness",
    order: 4,
    since: "current",
  },
  {
    id: "prompts",
    name: "Prompts",
    what: "The instructions: the system prompt set by the builder and the request from the user. One slice of the context, not all of it.",
    considerations: [
      "Specific beats clever",
      "Examples steer more than adjectives",
    ],
    zone: "run",
    parent: "context-window",
    order: 1,
    since: "current",
  },
  {
    id: "memory",
    name: "Memory",
    what: "What persists between sessions: notes, files and indexes the harness loads back into context.",
    considerations: [
      "Keep the always-loaded part small",
      "Stale memory misleads",
      "Who can read whose memory",
    ],
    zone: "run",
    parent: "context-window",
    order: 2,
    since: "current",
  },
  {
    id: "retrieval",
    name: "Retrieval",
    note: "chunking and indexing",
    what: "Fetching relevant documents at the moment they are needed and placing them in context. Chunking splits documents into pieces; indexing makes those pieces findable.",
    considerations: [
      "Chunk size trades precision against context",
      "Indexing choice: keywords, embeddings, or both",
      "Citations build trust",
    ],
    zone: "run",
    parent: "context-window",
    order: 3,
    since: "current",
  },
  {
    id: "tool-results",
    name: "Tool results",
    what: "What comes back from each tool call, fed into context for the next step of the loop.",
    considerations: [
      "Large outputs flood the window",
      "Untrusted content can carry instructions",
    ],
    zone: "run",
    parent: "context-window",
    order: 4,
    since: "current",
  },
  {
    id: "model-benchmarks",
    name: "Model benchmarks",
    note: "near the model",
    what: "Standard tests that compare models on general ability: reasoning, coding, knowledge. They tell you which model to start from.",
    considerations: [
      "Scores can be inflated by training on the test",
      "A high benchmark does not mean it fits your task",
    ],
    zone: "evals",
    order: 1,
    since: "current",
  },
  {
    id: "evals",
    name: "Evals",
    note: "across every part",
    what: "How you know any part works: benchmarks for the model, task tests for the agent, checks for each change.",
    considerations: [
      "Measure the task you care about, not a proxy",
      "Run them on every change",
    ],
    zone: "evals",
    order: 2,
    since: "current",
  },
  {
    id: "task-evals",
    name: "Task-specific evals",
    note: "near the product",
    what: "Tests built from your own task and data: does this agent, with this prompt and these tools, do the job you need?",
    considerations: [
      "Start with 20 real examples, not 2,000 synthetic ones",
      "Rerun on every prompt or tool change",
    ],
    zone: "evals",
    order: 3,
    since: "current",
  },
] as const satisfies readonly Part<string, AiSnapshotId>[];

// Derived, so a parent, link or plate that names a missing part fails the build.
export type AiPartId = (typeof records)[number]["id"];
export const parts: readonly Part<AiPartId, AiSnapshotId>[] = records;

export const links: readonly PartLink<AiPartId, AiSnapshotId>[] = [
  { from: "data", to: "pre-training", kind: "feeds", since: "current" },
  { from: "pre-training", to: "post-training", kind: "feeds", since: "current" },
  { from: "post-training", to: "model", kind: "feeds", since: "current" },
  { from: "model", to: "inference", kind: "feeds", since: "current" },
  { from: "inference", to: "harness", kind: "exchanges", since: "current" },
  { from: "tools", to: "tool-results", kind: "feeds", since: "current" },
  { from: "model-benchmarks", to: "model", kind: "spans", since: "current" },
  { from: "task-evals", to: "harness", kind: "spans", since: "current" },
];
