import { defineConfig } from "@prisma/config";

export default defineConfig({
  datasource: {
    db: {
      provider: "sqlite",
      url: "file:./prisma/dev.db",   // путь к базе
    },
  },
});
