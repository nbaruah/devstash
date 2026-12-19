import "dotenv/config";
import { defineConfig, env } from "prisma/config";

// Prisma 7 no longer loads `.env` automatically and reads the datasource URL
// from here instead of the schema's `datasource` block.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
