import "server-only"; // build error if this file is ever imported in the browser
import { neon } from "@neondatabase/serverless";

// Neon's HTTP driver: each query is one HTTPS request, which suits serverless
// functions (no connection pool to keep open). Returns null when the
// database is not configured, so the form can show a clean error.
export function getDb() {
  const url = process.env.DATABASE_URL;
  return url ? neon(url) : null;
}
