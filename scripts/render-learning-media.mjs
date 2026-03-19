/**
 * Generates docs/learning-media.md from videos/metadata/catalog.json
 * Run from repo root: node scripts/render-learning-media.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const catalogPath = path.join(root, "videos", "metadata", "catalog.json");
const outPath = path.join(root, "docs", "learning-media.md");

const LEVEL_LABEL = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  developer: "Developer",
};

function main() {
  const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
  const lines = [
    "---",
    "title: Learning media",
    "description: Curated official links by skill level (generated from videos/metadata/catalog.json).",
    "---",
    "",
    "# Learning media",
    "",
    `_Generated from \`videos/metadata/catalog.json\`. Catalog updated: **${catalog.updated}**. ${catalog.license}_`,
    "",
    "Run `node scripts/render-learning-media.mjs` after editing the catalog.",
    "",
  ];

  for (const level of ["beginner", "intermediate", "advanced", "developer"]) {
    const items = catalog.tracks.filter((t) => t.level === level);
    if (items.length === 0) continue;
    lines.push(`## ${LEVEL_LABEL[level]}`, "");
    for (const t of items) {
      lines.push(`### ${t.title}`, "", t.description, "");
      const meta = [];
      if (t.duration_minutes != null) meta.push(`~${t.duration_minutes} min`);
      meta.push(`status: ${t.status}`);
      lines.push(`_**${meta.join(" · ")}**_`, "");
      if (t.links?.length) {
        lines.push("| Resource | Link |", "| --- | --- |");
        for (const l of t.links) {
          lines.push(`| ${l.label} | [${l.label}](${l.href}) |`);
        }
        lines.push("");
      }
    }
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, lines.join("\n"));
  console.log(`Wrote ${outPath}`);
}

main();
