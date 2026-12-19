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

async function main() {
  console.log("Connecting to the database...");

  // Simple round-trip to confirm the connection works.
  await prisma.$queryRaw`SELECT 1`;
  console.log("Connection OK.\n");

  // Row counts per table.
  const [users, itemTypes, collections, items, tags] = await Promise.all([
    prisma.user.count(),
    prisma.itemType.count(),
    prisma.collection.count(),
    prisma.item.count(),
    prisma.tag.count(),
  ]);
  console.log("Row counts:");
  console.table({ users, itemTypes, collections, items, tags });

  // List the seeded system item types.
  const systemTypes = await prisma.itemType.findMany({
    where: { isSystem: true },
    orderBy: { name: "asc" },
    select: { name: true, icon: true, color: true },
  });
  console.log(`System item types (${systemTypes.length}):`);
  for (const type of systemTypes) {
    console.log(`  - ${type.name} (${type.icon}, ${type.color})`);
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
