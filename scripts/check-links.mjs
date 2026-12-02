// Automated verifier: internal href/src existence, JSON-LD parsing, and residual old-origin check.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
let filesChecked = 0;
let linksChecked = 0;
let jsonLdChecked = 0;

function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "node_modules", "_templates", "scripts"].includes(ent.name)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full);
    else if (ent.name.endsWith(".html")) checkHtml(full);
  }
}

function checkHtml(file) {
  filesChecked++;
  const rel = path.relative(root, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");

  if (html.includes("pandooat.github.io/profile-2026")) {
    errors.push(`[old-origin] ${rel} still references pandooat.github.io/profile-2026`);
  }

  // Validate JSON-LD scripts
  const ldRe = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = ldRe.exec(html))) {
    jsonLdChecked++;
    try {
      JSON.parse(m[1]);
    } catch (e) {
      errors.push(`[json-ld] ${rel}: ${e.message}`);
    }
  }

  // Validate internal href and src attributes
  const attrRe = /\b(?:href|src)=["']([^"']+)["']/gi;
  while ((m = attrRe.exec(html))) {
    const val = m[1].trim();
    if (!val || /^(https?:|mailto:|tel:|#|javascript:|data:)/i.test(val)) continue;
    linksChecked++;
    const clean = val.split("#")[0].split("?")[0];
    if (!clean) continue;
    const target = clean.startsWith("/")
      ? path.join(root, clean.slice(1))
      : path.resolve(path.dirname(file), clean);
    const exists =
      fs.existsSync(target) ||
      (fs.existsSync(path.join(target, "index.html")));
    if (!exists) {
      errors.push(`[broken-ref] ${rel} -> ${val}`);
    }
  }
}

walk(root);
console.log(`Checked ${filesChecked} HTML files, ${linksChecked} internal refs, ${jsonLdChecked} JSON-LD blocks.`);
if (errors.length) {
  console.error("FAILURES:\n" + errors.join("\n"));
  process.exit(1);
}
console.log("ALL CHECKS PASSED");
