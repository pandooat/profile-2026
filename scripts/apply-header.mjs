// One-off / idempotent: swap the top header on sub-pages for the shared, tidy header.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pages = ["about/index.html", "blog/index.html", "credentials/index.html", "projects/index.html"];

const icons = {
  back: '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13L5 8L10 3"/></svg>',
  cv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
  rss: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1.2" fill="currentColor"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>',
  li: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>',
};

function header(page) {
  const backAttrs = page.startsWith("about/")
    ? ` onclick="if(document.referrer &amp;&amp; document.referrer.includes(window.location.host)){history.back();return false;}"`
    : "";
  return `<header class="site-header">
        <a href="../index.html" class="hdr-back"${backAttrs} aria-label="Back to Home">
            ${icons.back}
            <span>Back</span>
        </a>
        <div class="header-actions">
            <div class="header-group">
                <a href="../resume/index.html" class="hdr-btn" data-track="nav_resume" title="ATS Resume &amp; PDF CV" aria-label="Resume and CV">${icons.cv}<span class="hdr-label">CV</span></a>
                <a href="../rss.xml" class="hdr-btn" title="Subscribe via RSS" aria-label="RSS feed">${icons.rss}<span class="hdr-label">RSS</span></a>
            </div>
            <span class="header-sep" aria-hidden="true"></span>
            <div class="header-group">
                <a href="mailto:apandoop@gmail.com" class="hdr-btn hdr-icon" aria-label="Email Pandu Pramana" title="Email" data-track="header_email">${icons.mail}</a>
                <a href="https://www.linkedin.com/in/pandupramana/" target="_blank" rel="noopener noreferrer" class="hdr-btn hdr-icon" aria-label="LinkedIn Profile" title="LinkedIn" data-track="header_linkedin">${icons.li}</a>
            </div>
            <span class="header-sep" aria-hidden="true"></span>
            <div class="lang-switch" role="group" aria-label="Language / Bahasa">
                <button type="button" data-lang-set="en" aria-pressed="true" title="English">EN</button>
                <button type="button" data-lang-set="id" aria-pressed="false" title="Bahasa Indonesia">ID</button>
            </div>
        </div>
    </header>`;
}

for (const page of pages) {
  const file = path.join(root, page);
  let html = fs.readFileSync(file, "utf8");
  const nl = html.includes("\r\n") ? "\r\n" : "\n";
  const re = /<header\b[\s\S]*?<\/header>/;
  if (!re.test(html)) { console.log("SKIP (no header):", page); continue; }
  html = html.replace(re, () => header(page).replace(/\n/g, nl));
  if (!html.includes("site-shell.css")) {
    const link = `<link rel="stylesheet" href="../assets/css/site-shell.css">`;
    html = html.includes('</head>') ? html.replace("</head>", `    ${link}${nl}</head>`) : html;
  }
  fs.writeFileSync(file, html, "utf8");
  console.log("updated:", page);
}
