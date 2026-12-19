import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "../src/generated/prisma/client";

// Standalone client for the seed script (runs outside Next.js via `tsx`).
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    "DATABASE_URL is not set. Add your Neon connection string to .env (see .env.example)."
  );
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

// ---------------------------------------------------------------------------
// System item types (isSystem: true, no owner). Keyed by stable ids.
// ---------------------------------------------------------------------------

const TYPE = {
  snippet: "type_snippet",
  prompt: "type_prompt",
  command: "type_command",
  note: "type_note",
  file: "type_file",
  image: "type_image",
  link: "type_link",
} as const;

const systemItemTypes = [
  { id: TYPE.snippet, name: "snippet", icon: "Code", color: "#3b82f6" },
  { id: TYPE.prompt, name: "prompt", icon: "Sparkles", color: "#8b5cf6" },
  { id: TYPE.command, name: "command", icon: "Terminal", color: "#f97316" },
  { id: TYPE.note, name: "note", icon: "StickyNote", color: "#fde047" },
  { id: TYPE.file, name: "file", icon: "File", color: "#6b7280" },
  { id: TYPE.image, name: "image", icon: "Image", color: "#ec4899" },
  { id: TYPE.link, name: "link", icon: "Link", color: "#10b981" },
];

// ---------------------------------------------------------------------------
// Collections and their items (all owned by the demo user).
// ---------------------------------------------------------------------------

interface SeedItem {
  typeId: string;
  title: string;
  description: string;
  content?: string;
  language?: string;
  url?: string;
  tags?: string[];
  isFavorite?: boolean;
  isPinned?: boolean;
}

interface SeedCollection {
  name: string;
  description: string;
  isFavorite?: boolean;
  items: SeedItem[];
}

const collections: SeedCollection[] = [
  {
    name: "React Patterns",
    description: "Reusable React patterns and hooks",
    isFavorite: true,
    items: [
      {
        typeId: TYPE.snippet,
        title: "useDebounce hook",
        description: "Debounce any fast-changing value with a configurable delay.",
        language: "typescript",
        tags: ["react", "hooks"],
        isFavorite: true,
        isPinned: true,
        content: `import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}`,
      },
      {
        typeId: TYPE.snippet,
        title: "Theme context provider",
        description: "A typed React context provider with a matching consumer hook.",
        language: "typescript",
        tags: ["react", "context"],
        content: `import { createContext, useContext, useState, type ReactNode } from "react";

type Theme = "light" | "dark";
const ThemeContext = createContext<{ theme: Theme; toggle: () => void } | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const toggle = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}`,
      },
      {
        typeId: TYPE.snippet,
        title: "cn class name utility",
        description: "Merge Tailwind class names with clsx + tailwind-merge.",
        language: "typescript",
        tags: ["utility", "tailwind"],
        content: `import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}`,
      },
    ],
  },
  {
    name: "AI Workflows",
    description: "AI prompts and workflow automations",
    items: [
      {
        typeId: TYPE.prompt,
        title: "Senior engineer code review",
        description: "Get thoughtful, actionable feedback on a pull request.",
        tags: ["review", "ai"],
        isFavorite: true,
        content:
          "You are a senior software engineer reviewing a pull request. Focus on correctness, readability, edge cases, and security. For each issue give the file, a short explanation, and a concrete suggestion. Be direct and skip praise.",
      },
      {
        typeId: TYPE.prompt,
        title: "Generate documentation",
        description: "Turn a module into clear reference documentation.",
        tags: ["docs", "ai"],
        content:
          "Given the following source file, write concise reference documentation: a one-line summary, a usage example, and a parameter/return table for each exported symbol. Use Markdown.",
      },
      {
        typeId: TYPE.prompt,
        title: "Refactoring assistant",
        description: "Suggest safe, incremental refactors for a snippet.",
        tags: ["refactor", "ai"],
        content:
          "Analyze the following code and propose refactors that improve readability and reduce duplication without changing behavior. Present each as a small, reviewable step with before/after snippets.",
      },
    ],
  },
  {
    name: "DevOps",
    description: "Infrastructure and deployment resources",
    items: [
      {
        typeId: TYPE.snippet,
        title: "Multi-stage Node Dockerfile",
        description: "A small production image using a multi-stage build.",
        language: "dockerfile",
        tags: ["docker", "node"],
        content: `FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:22-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
COPY --from=build /app/node_modules ./node_modules
COPY package.json ./
EXPOSE 3000
CMD ["npm", "start"]`,
      },
      {
        typeId: TYPE.command,
        title: "Build and push a Docker image",
        description: "Tag and push an image to a registry.",
        language: "bash",
        tags: ["docker", "ci"],
        content: "docker build -t registry.example.com/devstash:$(git rev-parse --short HEAD) . && docker push registry.example.com/devstash:$(git rev-parse --short HEAD)",
      },
      {
        typeId: TYPE.link,
        title: "GitHub Actions documentation",
        description: "Official reference for workflows and CI/CD on GitHub.",
        url: "https://docs.github.com/actions",
        tags: ["ci", "github"],
      },
      {
        typeId: TYPE.link,
        title: "Docker documentation",
        description: "Official Docker docs for building and running containers.",
        url: "https://docs.docker.com/",
        tags: ["docker"],
      },
    ],
  },
  {
    name: "Terminal Commands",
    description: "Useful shell commands for everyday development",
    items: [
      {
        typeId: TYPE.command,
        title: "Undo last commit, keep changes",
        description: "Soft-reset to the previous commit, leaving work staged.",
        language: "bash",
        tags: ["git"],
        isPinned: true,
        content: "git reset --soft HEAD~1",
      },
      {
        typeId: TYPE.command,
        title: "Remove all stopped containers",
        description: "Prune stopped Docker containers to reclaim space.",
        language: "bash",
        tags: ["docker"],
        content: "docker container prune -f",
      },
      {
        typeId: TYPE.command,
        title: "Find the process on a port",
        description: "Show what is listening on a given TCP port.",
        language: "bash",
        tags: ["process"],
        content: "lsof -i :3000",
      },
      {
        typeId: TYPE.command,
        title: "Clean the npm cache",
        description: "Force-clear the npm cache when installs misbehave.",
        language: "bash",
        tags: ["npm"],
        content: "npm cache clean --force",
      },
    ],
  },
  {
    name: "Design Resources",
    description: "UI/UX resources and references",
    items: [
      {
        typeId: TYPE.link,
        title: "Tailwind CSS documentation",
        description: "Utility-first CSS framework reference.",
        url: "https://tailwindcss.com/docs",
        tags: ["css", "tailwind"],
        isFavorite: true,
      },
      {
        typeId: TYPE.link,
        title: "shadcn/ui",
        description: "Accessible, composable React component library.",
        url: "https://ui.shadcn.com/",
        tags: ["components", "react"],
      },
      {
        typeId: TYPE.link,
        title: "Material Design 3",
        description: "Google's design system guidelines.",
        url: "https://m3.material.io/",
        tags: ["design-system"],
      },
      {
        typeId: TYPE.link,
        title: "Lucide icons",
        description: "Open-source icon set used across the app.",
        url: "https://lucide.dev/icons/",
        tags: ["icons"],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Seed
// ---------------------------------------------------------------------------

async function main() {
  // Clean slate — this seed is authoritative for dev/demo data.
  await prisma.itemTag.deleteMany();
  await prisma.item.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.collection.deleteMany();
  await prisma.itemType.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();

  // Demo user.
  const passwordHash = await bcrypt.hash("12345678", 12);
  const user = await prisma.user.create({
    data: {
      email: "demo@devstash.io",
      name: "Demo User",
      password: passwordHash,
      isPro: false,
      emailVerified: new Date(),
    },
  });

  // System item types.
  await prisma.itemType.createMany({
    data: systemItemTypes.map((t) => ({ ...t, isSystem: true })),
  });

  // Reuse tag rows per (userId, name).
  const tagCache = new Map<string, string>();
  async function tagId(name: string): Promise<string> {
    const cached = tagCache.get(name);
    if (cached) return cached;
    const tag = await prisma.tag.upsert({
      where: { userId_name: { userId: user.id, name } },
      update: {},
      create: { name, userId: user.id },
    });
    tagCache.set(name, tag.id);
    return tag.id;
  }

  let itemCount = 0;
  for (const col of collections) {
    const collection = await prisma.collection.create({
      data: {
        name: col.name,
        description: col.description,
        isFavorite: col.isFavorite ?? false,
        userId: user.id,
      },
    });

    for (const item of col.items) {
      const created = await prisma.item.create({
        data: {
          title: item.title,
          description: item.description,
          content: item.content ?? null,
          url: item.url ?? null,
          language: item.language ?? null,
          contentType: "text",
          isFavorite: item.isFavorite ?? false,
          isPinned: item.isPinned ?? false,
          userId: user.id,
          typeId: item.typeId,
          collectionId: collection.id,
        },
      });

      for (const name of item.tags ?? []) {
        await prisma.itemTag.create({
          data: { itemId: created.id, tagId: await tagId(name) },
        });
      }
      itemCount += 1;
    }
  }

  console.log(
    `Seeded: 1 user, ${systemItemTypes.length} item types, ${collections.length} collections, ${itemCount} items, ${tagCache.size} tags.`
  );
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
