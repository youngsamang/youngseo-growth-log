import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const publicFields = [
  "id",
  "date",
  "title",
  "mood",
  "summary",
  "built",
  "learned",
  "tools",
  "tags",
  "artifacts"
];

const requiredArrayFields = ["built", "learned", "tools", "tags", "artifacts"];

function usage() {
  console.error("Usage: node scripts/publish-growth-log.mjs logs/drafts/entry.json");
  process.exit(1);
}

function assertString(entry, field) {
  if (typeof entry[field] !== "string" || entry[field].trim() === "") {
    throw new Error(`Draft field \"${field}\" must be a non-empty string.`);
  }
}

function assertArray(entry, field) {
  if (!Array.isArray(entry[field])) {
    throw new Error(`Draft field \"${field}\" must be an array.`);
  }
}

function toPublicEntry(draft) {
  if (draft.approved !== true) {
    throw new Error("Draft must include \"approved\": true before publishing.");
  }

  ["id", "date", "title", "mood", "summary"].forEach((field) => assertString(draft, field));
  requiredArrayFields.forEach((field) => assertArray(draft, field));

  return Object.fromEntries(publicFields.map((field) => [field, draft[field]]));
}

const draftPath = process.argv[2];
if (!draftPath) {
  usage();
}

const draft = JSON.parse(await readFile(resolve(draftPath), "utf8"));
const publicEntry = toPublicEntry(draft);
const logPath = resolve("data/growth-log.json");
const currentLog = JSON.parse(await readFile(logPath, "utf8"));
const existingIndex = currentLog.findIndex((entry) => entry.id === publicEntry.id);

if (existingIndex >= 0) {
  currentLog[existingIndex] = publicEntry;
} else {
  currentLog.unshift(publicEntry);
}

currentLog.sort((a, b) => b.date.localeCompare(a.date));
await writeFile(logPath, `${JSON.stringify(currentLog, null, 2)}\n`);

console.log(`Published ${publicEntry.id} to data/growth-log.json`);
