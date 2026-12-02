// Automated verifier: internal href/src existence, JSON-LD parsing, old-origin check,
// and /ai-seo + /seo-aeo-blog-writer structural quality gates across all blog articles.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
let filesChecked = 0;
let linksChecked = 0;
let jsonLdChecked = 0;
let articlesAudited = 0;

function stripTags(s) {
  return String(s).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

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
  const parsedSchemas = [];
  let m;
  while ((m = ldRe.exec(html))) {
    jsonLdChecked++;
    try {
      parsedSchemas.push(JSON.parse(m[1]));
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
    const exists = fs.existsSync(target) || fs.existsSync(path.join(target, "index.html"));
    if (!exists) {
      errors.push(`[broken-ref] ${rel} -> ${val}`);
    }
  }

  // SEO + AEO + Sidebar TOC audit for every blog article page (excluding blog/index.html & mindmaps)
  if (/^blog\/[^/]+\.html$/.test(rel) && rel !== "blog/index.html") {
    articlesAudited++;
    const h1Count = (html.match(/<h1\b/gi) || []).length;
    if (h1Count !== 1) errors.push(`[seo] ${rel}: expected 1 <h1>, found ${h1Count}`);

    if (!html.includes("blog-article.css")) {
      errors.push(`[ui] ${rel}: missing assets/css/blog-article.css`);
    }
    if (!html.includes("geo-tldr")) {
      errors.push(`[aeo] ${rel}: missing .geo-tldr direct-answer block`);
    }
    if (!/<table\b/i.test(html)) {
      errors.push(`[aeo] ${rel}: missing structured <table>`);
    }

    // Check TOC anchor targets exist and no duplicate H2 titles
    const tocHrefs = [...html.matchAll(/class="toc-link[^"]*"\s+href="#([^"]+)"/gi)].map((x) => x[1]);
    if (tocHrefs.length < 3) {
      errors.push(`[toc] ${rel}: expected >= 3 TOC items, found ${tocHrefs.length}`);
    }
    for (const id of tocHrefs) {
      if (!new RegExp(`id=["']${id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["']`).test(html)) {
        errors.push(`[toc] ${rel}: missing heading target id="${id}"`);
      }
    }

    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((x) => stripTags(x[1]).toLowerCase());
    if (new Set(h2Texts).size !== h2Texts.length) {
      errors.push(`[seo] ${rel}: duplicate <h2> heading detected`);
    }

    // Check FAQ count === 5 and answer word count <= 55 words
    const faqMatches = [...html.matchAll(/<details class="geo-faq-item">[\s\S]*?<p>([\s\S]*?)<\/p>[\s\S]*?<\/details>/gi)];
    if (faqMatches.length !== 5) {
      errors.push(`[aeo-faq] ${rel}: expected 5 FAQ items, found ${faqMatches.length}`);
    }
    faqMatches.forEach((fm, idx) => {
      const wc = stripTags(fm[1]).split(/\s+/).filter(Boolean).length;
      if (wc > 55) {
        errors.push(`[aeo-faq] ${rel}: FAQ #${idx + 1} answer is ${wc} words (target <= 50)`);
      }
    });

    // Verify required JSON-LD types
    const types = new Set();
    for (const s of parsedSchemas) {
      const nodes = Array.isArray(s["@graph"]) ? s["@graph"] : [s];
      for (const n of nodes) if (n["@type"]) types.add(n["@type"]);
    }
    for (const req of ["BlogPosting", "BreadcrumbList", "FAQPage"]) {
      if (!types.has(req)) errors.push(`[schema] ${rel}: missing JSON-LD @type=${req}`);
    }
  }
}

walk(root);
console.log(
  `Checked ${filesChecked} HTML files, ${linksChecked} internal refs, ${jsonLdChecked} JSON-LD blocks, ${articlesAudited} blog articles (SEO/AEO/TOC audited).`
);
if (errors.length) {
  console.error("FAILURES:\n" + errors.join("\n"));
  process.exit(1);
}
console.log("ALL CHECKS PASSED");
