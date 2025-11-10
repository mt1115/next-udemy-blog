import { defineConfig, env } from "prisma/config";
import * as dotenv from "dotenv"; //追加

dotenv.config(); //追加

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  engine: "classic",
  datasource: {
    url: env("DATABASE_URL"),
  },
});
