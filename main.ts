import { mkdirSync, writeFileSync } from "node:fs";

// Final (Tara review): prod-first framing, mentally-muted alert confession.
const text =
  "— except prod reads REDIS_URI where my box reads REDIS_URL, and the orders-5xx page at 03:04 was the alert I'd mentally muted since the migration.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
