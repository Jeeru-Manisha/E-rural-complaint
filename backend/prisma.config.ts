import { defineConfig } from "prisma/config";
import dotenv from "dotenv";
import path from "path";

// Load environment variables from backend or root folder
dotenv.config({ path: path.resolve(__dirname, ".env") });
dotenv.config({ path: path.resolve(__dirname, "../.env") });

export default defineConfig({
  schema: "../prisma/schema.prisma",
  datasource: {
    url: process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/gramaconnect?schema=public",
  },
  migrations: {
    seed: "npx ts-node ../prisma/seed.ts",
  },
});
