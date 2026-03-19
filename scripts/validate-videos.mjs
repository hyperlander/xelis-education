#!/usr/bin/env node
/**
 * Validates videos/metadata/catalog.json structure.
 * Run from repo root: node scripts/validate-videos.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const catalogPath = path.join(root, "videos", "metadata", "catalog.json");

const LEVELS = new Set(["beginner", "intermediate", "advanced", "developer"]);
const STATUS = new Set(["planned", "recorded", "published"]);

function fail(msg) {
  console.error(`validate-videos: ${msg}`);
  process.exit(1);
}

const raw = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
if (!raw.tracks || !Array.isArray(raw.tracks)) {
  fail("catalog must contain a tracks array");
}

for (const t of raw.tracks) {
  if (!t.id || !t.title || !t.description || !t.level || !t.status) {
    fail(`track missing required field: ${JSON.stringify(t)}`);
  }
  if (!LEVELS.has(t.level)) fail(`invalid level on ${t.id}`);
  if (!STATUS.has(t.status)) fail(`invalid status on ${t.id}`);
}

console.log(`OK — ${raw.tracks.length} video track(s) validated.`);
