/**
 * Single source of truth for mock dashboard data.
 *
 * This is temporary placeholder data for building the dashboard UI before the
 * database is wired up. It intentionally mirrors the rough Prisma schema in
 * context/project-overview.md. Replace with real Prisma queries later.
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type ItemTypeName =
  | "Snippet"
  | "Prompt"
  | "Note"
  | "Command"
  | "File"
  | "Image"
  | "URL";

export interface MockUser {
  id: string;
  name: string;
  email: string;
  initials: string;
  isPro: boolean;
}

export interface MockItemType {
  id: string;
  name: ItemTypeName;
  icon: string; // lucide-react icon name
  color: string; // hex/oklch accent for the type badge
  isSystem: boolean;
}

export interface MockCollection {
  id: string;
  name: string;
  description: string;
  color: string; // accent used for the collection card border/dot
  itemCount: number;
  isFavorite: boolean;
}

export interface MockItem {
  id: string;
  title: string;
  description: string;
  content: string | null;
  typeId: string;
  collectionId: string | null;
  tags: string[];
  language: string | null;
  url: string | null;
  isFavorite: boolean;
  isPinned: boolean;
  updatedAt: string; // ISO timestamp
}

// ---------------------------------------------------------------------------
// Current user
// ---------------------------------------------------------------------------

export const currentUser: MockUser = {
  id: "user_1",
  name: "Alex Morgan",
  email: "alex@devstash.dev",
  initials: "AM",
  isPro: false,
};

// ---------------------------------------------------------------------------
// System item types
// ---------------------------------------------------------------------------

export const itemTypes: MockItemType[] = [
  { id: "type_snippet", name: "Snippet", icon: "Code2", color: "#22d3ee", isSystem: true },
  { id: "type_prompt", name: "Prompt", icon: "Sparkles", color: "#a855f7", isSystem: true },
  { id: "type_note", name: "Note", icon: "FileText", color: "#f59e0b", isSystem: true },
  { id: "type_command", name: "Command", icon: "Terminal", color: "#22c55e", isSystem: true },
  { id: "type_file", name: "File", icon: "File", color: "#60a5fa", isSystem: true },
  { id: "type_image", name: "Image", icon: "Image", color: "#f472b6", isSystem: true },
  { id: "type_url", name: "URL", icon: "Link", color: "#38bdf8", isSystem: true },
];

// ---------------------------------------------------------------------------
// Collections
// ---------------------------------------------------------------------------

export const collections: MockCollection[] = [
  {
    id: "col_react",
    name: "React Patterns",
    description: "Reusable component and hook patterns.",
    color: "#22d3ee",
    itemCount: 24,
    isFavorite: true,
  },
  {
    id: "col_ai",
    name: "AI Workflows",
    description: "Prompts and workflows for AI-assisted dev.",
    color: "#a855f7",
    itemCount: 18,
    isFavorite: false,
  },
  {
    id: "col_context",
    name: "Project Context",
    description: "Context files and specs for projects.",
    color: "#f59e0b",
    itemCount: 12,
    isFavorite: false,
  },
  {
    id: "col_cli",
    name: "CLI & Git",
    description: "Terminal commands and git recipes.",
    color: "#22c55e",
    itemCount: 9,
    isFavorite: false,
  },
  {
    id: "col_design",
    name: "Design Systems",
    description: "UI primitives and design references.",
    color: "#60a5fa",
    itemCount: 7,
    isFavorite: false,
  },
];

// ---------------------------------------------------------------------------
// Items
// ---------------------------------------------------------------------------

export const items: MockItem[] = [
  {
    id: "item_accordion",
    title: "Animated accordion with Framer Motion",
    description: "A clean accordion pattern with spring animations and keyboard support.",
    content:
      "export function Accordion() {\n  // spring-animated accordion with keyboard support\n  return null;\n}",
    typeId: "type_snippet",
    collectionId: "col_react",
    tags: ["react", "motion"],
    language: "tsx",
    url: null,
    isFavorite: true,
    isPinned: true,
    updatedAt: "2026-12-11T09:58:00.000Z",
  },
  {
    id: "item_review_prompt",
    title: "Senior engineer code review prompt",
    description: "Use this prompt to get thoughtful, actionable feedback on a pull request.",
    content:
      "You are a senior engineer reviewing a pull request. Give thoughtful, actionable feedback focused on correctness, readability, and edge cases.",
    typeId: "type_prompt",
    collectionId: "col_ai",
    tags: ["ai", "review"],
    language: null,
    url: null,
    isFavorite: true,
    isPinned: false,
    updatedAt: "2026-12-11T08:00:00.000Z",
  },
  {
    id: "item_product_context",
    title: "DevStash product context",
    description: "Centralized knowledge hub for code snippets, AI prompts, docs, and commands.",
    content:
      "DevStash is a centralized developer knowledge hub for snippets, prompts, notes, commands, files, and links.",
    typeId: "type_note",
    collectionId: "col_context",
    tags: ["context", "product"],
    language: "markdown",
    url: null,
    isFavorite: false,
    isPinned: true,
    updatedAt: "2026-12-10T16:30:00.000Z",
  },
  {
    id: "item_git_cleanup",
    title: "Clean git branches after merge",
    description: "Remove local branches that have already been merged into main.",
    content: "git branch --merged main | grep -v '\\*\\|main' | xargs -r git branch -d",
    typeId: "type_command",
    collectionId: "col_cli",
    tags: ["git", "terminal"],
    language: "bash",
    url: null,
    isFavorite: false,
    isPinned: false,
    updatedAt: "2026-12-11T07:00:00.000Z",
  },
  {
    id: "item_button_api",
    title: "Button primitive API reference",
    description: "The source of truth for composing accessible button variants.",
    content: "export default function KnowledgeItem() {\n  return <Content />;\n}",
    typeId: "type_url",
    collectionId: "col_design",
    tags: ["shadcn", "ui"],
    language: null,
    url: "https://ui.shadcn.com/docs/components/button",
    isFavorite: false,
    isPinned: false,
    updatedAt: "2026-12-10T10:00:00.000Z",
  },
  {
    id: "item_use_debounce",
    title: "useDebounce hook",
    description: "Debounce any fast-changing value with a configurable delay.",
    content:
      "export function useDebounce<T>(value: T, delay = 300) {\n  const [debounced, setDebounced] = useState(value);\n  // ...\n  return debounced;\n}",
    typeId: "type_snippet",
    collectionId: "col_react",
    tags: ["react", "hooks"],
    language: "tsx",
    url: null,
    isFavorite: true,
    isPinned: false,
    updatedAt: "2026-12-09T14:20:00.000Z",
  },
  {
    id: "item_docker_prune",
    title: "Reclaim Docker disk space",
    description: "Remove unused containers, images, networks, and build cache.",
    content: "docker system prune -af --volumes",
    typeId: "type_command",
    collectionId: "col_cli",
    tags: ["docker", "cleanup"],
    language: "bash",
    url: null,
    isFavorite: false,
    isPinned: false,
    updatedAt: "2026-12-08T11:45:00.000Z",
  },
  {
    id: "item_commit_prompt",
    title: "Conventional commit message generator",
    description: "Turn a diff summary into a clean conventional commit message.",
    content:
      "Given the following staged changes, write a single conventional commit message (feat/fix/chore/...) with a concise subject line.",
    typeId: "type_prompt",
    collectionId: "col_ai",
    tags: ["ai", "git"],
    language: null,
    url: null,
    isFavorite: false,
    isPinned: false,
    updatedAt: "2026-12-07T19:10:00.000Z",
  },
];
