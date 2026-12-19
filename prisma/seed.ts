import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "../src/generated/prisma/client";
import { itemTypes } from "../src/lib/mock-data";

// Standalone client for the seed script (runs outside Next.js via `tsx`).
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    "DATABASE_URL is not set. Add your Neon connection string to .env (see .env.example)."
  );
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

/**
 * Seeds master / reference data only — data that is shared across all users and
 * not owned by anyone. User content (collections, items, tags) is not seeded.
 */
async function main() {
  // System item types (isSystem: true, no owner). Upserted by their stable id
  // so re-running the seed is safe and ids stay consistent with the app.
  for (const type of itemTypes) {
    await prisma.itemType.upsert({
      where: { id: type.id },
      update: {
        name: type.name,
        icon: type.icon,
        color: type.color,
        isSystem: true,
      },
      create: {
        id: type.id,
        name: type.name,
        icon: type.icon,
        color: type.color,
        isSystem: true,
        userId: null,
      },
    });
  }
  console.log(`Seeded ${itemTypes.length} system item types.`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
