/**
 * Runs once when the server starts: applies database migrations and creates
 * the first admin account from ADMIN_EMAIL / ADMIN_PASSWORD.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  if (!process.env.DATABASE_URL) {
    console.warn("[startup] DATABASE_URL is not set: the tender portal will not work.");
    return;
  }
  const { startup } = await import("./lib/server/startup");
  await startup();
}
