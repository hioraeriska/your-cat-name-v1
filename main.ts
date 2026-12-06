import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The cat's name and the real reason behind it — one line, plain text.
const SETUP = "Gary is named after Gary from accounts, because he stares at you over the laptop for exactly nine minutes ";
const PUNCH = "before knocking your coffee off.";

const LINE = SETUP + PUNCH;

const OUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

function main(): void {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, "entry.txt"), LINE, "utf8");
}

main();
