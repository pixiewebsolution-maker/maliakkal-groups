// Runs a real PostgreSQL 17 on your computer for development (no Docker needed).
//
//   npm run db:local        (leave it running in its own terminal)
//
// Data lives in .local-db/ (git-ignored). Connection string:
//   postgres://maliakkal:maliakkal@localhost:55432/maliakkal
import EmbeddedPostgres from "embedded-postgres";
import { existsSync } from "node:fs";

const dir = ".local-db/data";
const pg = new EmbeddedPostgres({ databaseDir: dir, user: "maliakkal", password: "maliakkal", port: 55432, persistent: true, initdbFlags: ["--encoding=UTF8", "--locale=C"] });

if (!existsSync(dir)) await pg.initialise();
await pg.start();
try {
  await pg.createDatabase("maliakkal");
} catch {
  // already exists
}
console.log("PostgreSQL is running on port 55432. Press Ctrl+C to stop.");
const stop = async () => {
  await pg.stop();
  process.exit(0);
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
