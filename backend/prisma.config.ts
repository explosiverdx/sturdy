import "dotenv/config";
import { defineConfig } from "prisma/config";

// Use process.env (not env()) so `prisma generate` / postinstall works without
// DATABASE_URL. migrate/deploy/seed still need a real URL in backend/.env.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env.DATABASE_URL ?? "",
  },
});
