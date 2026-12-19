import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "../src/generated/prisma/client";

// Standalone connectivity/sanity check for the database. Run with:
//   npm run test:db
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    "DATABASE_URL is not set. Add your Neon connection string to .env (see .env.example)."
  );
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const DEMO_EMAIL = "demo@devstash.io";

async function main() {
  console.log("Connecting to the database...");
  await prisma.$queryRaw`SELECT 1`;
  console.log("Connection OK.\n");

  // Row counts.
  const [users, itemTypes, collections, items, tags] = await Promise.all([
    prisma.user.count(),
    prisma.itemType.count(),
    prisma.collection.count(),
    prisma.item.count(),
    prisma.tag.count(),
  ]);
  console.log("Row counts:");
  console.table({ users, itemTypes, collections, items, tags });

  // System item types.
  const systemTypes = await prisma.itemType.findMany({
    where: { isSystem: true },
    orderBy: { name: "asc" },
    select: { name: true, icon: true, color: true },
  });
  console.log(`System item types (${systemTypes.length}):`);
  for (const type of systemTypes) {
    console.log(`  - ${type.name} (${type.icon}, ${type.color})`);
  }
  console.log();

  // Demo user.
  const user = await prisma.user.findUnique({ where: { email: DEMO_EMAIL } });
  if (!user) {
    console.error(`Demo user ${DEMO_EMAIL} not found. Run \`npm run db:seed\` first.`);
    process.exitCode = 1;
    return;
  }
  console.log("Demo user:");
  console.log(`  name:          ${user.name}`);
  console.log(`  email:         ${user.email}`);
  console.log(`  isPro:         ${user.isPro}`);
  console.log(`  emailVerified: ${user.emailVerified?.toISOString() ?? "null"}`);
  console.log(`  password:      ${user.password ? "set (hashed)" : "null"}`);
  console.log();

  // Collections with their items (type + tags).
  const userCollections = await prisma.collection.findMany({
    where: { userId: user.id },
    orderBy: { name: "asc" },
    include: {
      items: {
        orderBy: { title: "asc" },
        include: {
          type: { select: { name: true } },
          tags: { include: { tag: { select: { name: true } } } },
        },
      },
    },
  });

  console.log(`Collections (${userCollections.length}):`);
  for (const collection of userCollections) {
    const fav = collection.isFavorite ? " ★" : "";
    console.log(`\n  ▸ ${collection.name}${fav} — ${collection.description}`);
    console.log(`    (${collection.items.length} items)`);
    for (const item of collection.items) {
      const flags = [item.isPinned ? "pinned" : null, item.isFavorite ? "favorite" : null]
        .filter(Boolean)
        .join(", ");
      const tagList = item.tags.map((t) => `#${t.tag.name}`).join(" ");
      const target = item.url ? ` -> ${item.url}` : "";
      console.log(
        `      • [${item.type.name}] ${item.title}${target}` +
          (tagList ? `  ${tagList}` : "") +
          (flags ? `  (${flags})` : "")
      );
    }
  }

  console.log("\nDatabase test passed.");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error("\nDatabase test failed:");
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
