import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";
const OUTPUT_PATH = join(OUTPUT_DIR, OUTPUT_FILE);

const EXCUSE_OPEN = "Sorry, my internet's been at 2Mbps since 6am, ";
const EXCUSE_MIDDLE = "I can't even load the dashboard, ";
const EXCUSE_CLOSE = "let alone join the call.";

const entry = [EXCUSE_OPEN, EXCUSE_MIDDLE, EXCUSE_CLOSE].join("");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, entry, "utf8");
