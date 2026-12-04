// Regenerates the blog hub, starter posts, interactive mindmaps, reusable templates,
// category-scoped sidebars, scrollspy Table of Contents (Daftar Isi),
// i18n-blog.js, rss.xml, sitemap.xml, llms.txt, llms-full.txt, robots.txt, and canonical URLs.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, CATEGORIES, POSTS, CONTENT, LEGACY_EXTRA_FAQS, MINDMAPS } from "./blog-data.mjs";
import { ARTICLES_ID } from "./blog-data-id.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OLD_ORIGIN = "https://pandooat.github.io/profile-2026";
const TODAY = "2026-12-04";

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const stripTags = (s) =>
  String(s)
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&middot;/g, "·")
    .replace(/&times;/g, "×")
    .replace(/&divide;/g, "÷")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const slugify = (s) =>
  stripTags(s)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-") || "section";

const countWords = (html) => {
  const txt = stripTags(html);
  return txt ? txt.split(/\s+/).length : 0;
};

const fmtDate = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[m - 1]} ${d}, ${y}`;
};

const fmtRssDate = (iso) => {
  const dt = new Date(`${iso}T08:00:00+07:00`);
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const pad = (n) => String(n).padStart(2, "0");
  const local = new Date(dt.getTime() + 7 * 3600 * 1000);
  return `${days[local.getUTCDay()]}, ${pad(local.getUTCDate())} ${months[local.getUTCMonth()]} ${local.getUTCFullYear()} 08:00:00 +0700`;
};

const catMap = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c]));

const shortTitles = {
  "defi-2026-rwa-modular-stack-indonesia-regulation": "DeFi 2026, RWA & OJK Rules",
  "defi-security-dino-mev-logic-bugs": "DeFi Security, MEV & DINO",
  "how-dex-amm-and-lvr-work": "DEX, AMM & LVR Explained",
  "what-is-defi-5-layer-stack-tradfi-cefi": "What Is DeFi & 5-Layer Stack",
  "defi-learning-roadmap-real-portfolio-projects": "DeFi Roadmap & Real Projects",
  "book-note-the-mom-test": "Book Note: The Mom Test",
  "product-prioritization-rice-vs-ice": "RICE vs ICE Prioritization",
  "sql-cohort-retention-analysis": "SQL Cohort Retention",
  "data-science-for-product-teams": "Data Science for Product Teams",
  "ai-evals-for-llm-features": "Evaluating LLM Features",
  "marketing-funnel-metrics-that-matter": "Marketing Funnel Metrics",
  "controlled-experiment-product-growth": "Every Release as an Experiment",
  "sql-ga4-mixpanel-product-funnel": "Clean Analytics: SQL, GA4 & Mixpanel",
  "food-science-japan-qc-to-data-pm": "From Japan QC to Data & Product",
  "voice-of-customer-to-roadmap": "Voice of Customer to Roadmap",
};

const icons = {
  back: '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13L5 8L10 3"/></svg>',
  cv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
  rss: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1.2" fill="currentColor"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>',
  li: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>',
};

function sharedHeader(prefix = "../", backHref = "../index.html", backLabel = "Back") {
  return `<header class="site-header">
        <a href="${backHref}" class="hdr-back" aria-label="${esc(backLabel)}">
            ${icons.back}
            <span>${esc(backLabel)}</span>
        </a>
        <div class="header-actions">
            <div class="header-group">
                <a href="${prefix}resume/index.html" class="hdr-btn" data-track="nav_resume" title="ATS Resume &amp; PDF CV" aria-label="Resume and CV">${icons.cv}<span class="hdr-label">CV</span></a>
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

function articleTopHeader() {
  return `<header class="docs-header" id="docs-header">
        <div class="docs-header-inner">
            <div class="header-left">
                <button type="button" class="mobile-menu-btn" id="mobile-sidebar-toggle" aria-label="Toggle articles and table of contents" aria-expanded="false">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="17" x2="20" y2="17"></line></svg>
                </button>
                <a href="index.html" class="btn-back" aria-label="Back to Blog">
                    <svg class="btn-back-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13L5 8L10 3"/></svg>
                    <span data-i18n="article.back">Back to Blog</span>
                </a>
            </div>
            <div class="header-right">
                <div class="hdr-group">
                    <a href="mailto:apandoop@gmail.com" class="hdr-pill hdr-pill--icon" aria-label="Email Pandu Pramana" title="Email" data-track="header_email">${icons.mail}</a>
                    <a href="https://www.linkedin.com/in/pandupramana/" class="hdr-pill hdr-pill--icon" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" title="LinkedIn" data-track="header_linkedin">${icons.li}</a>
                </div>
                <span class="hdr-sep" aria-hidden="true"></span>
                <div class="lang-switch" role="group" aria-label="Language / Bahasa">
                    <button type="button" data-lang-set="en" aria-pressed="true" title="English">EN</button>
                    <button type="button" data-lang-set="id" aria-pressed="false" title="Bahasa Indonesia">ID</button>
                </div>
            </div>
        </div>
    </header>`;
}

// ---------------------------------------------------------------------------
// Heading ID injection + Table of Contents (Daftar Isi) extraction
// ---------------------------------------------------------------------------
function injectHeadingIdsAndExtractToc(articleHtml) {
  const used = new Set();
  const toc = [];
  // Track if we are inside .pros-cons-grid so Pros/Cons mini headings don't clutter TOC
  const out = articleHtml.replace(/<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi, (match, tag, attrs, inner, offset) => {
    const text = stripTags(inner);
    if (!text) return match;
    const before = articleHtml.slice(Math.max(0, offset - 260), offset);
    const inMiniBox = /class="[^"]*(?:pros-box|cons-box|pow-head)[^"]*"[^>]*>\s*$/i.test(before);
    const existingId = attrs.match(/\bid=["']([^"']+)["']/i);
    let id = existingId ? existingId[1] : slugify(text);
    let unique = id;
    let n = 2;
    while (used.has(unique)) {
      unique = `${id}-${n++}`;
    }
    used.add(unique);

    if (!inMiniBox) {
      toc.push({ id: unique, text, level: tag.toLowerCase() === "h3" ? 3 : 2 });
    }
    const newAttrs = existingId
      ? attrs.replace(/\bid=["'][^"']+["']/i, `id="${unique}"`)
      : `${attrs} id="${unique}"`;
    return `<${tag}${newAttrs}>${inner}</${tag}>`;
  });
  return { html: out, toc };
}

// ---------------------------------------------------------------------------
// 1. Generate assets/js/i18n-blog.js
// ---------------------------------------------------------------------------
function writeI18nBlog() {
  const map = {};
  for (const c of CATEGORIES) {
    map[`blog.topic.${c.slug}`] = c.labelId;
  }
  for (const p of POSTS) {
    if (p.titleId) map[`blog.post.${p.slug}.t`] = p.titleId;
    if (p.summaryId) map[`blog.post.${p.slug}.d`] = p.summaryId;
  }
  const out = `/* Auto-generated by scripts/build-blog.mjs — Indonesian labels for blog hub */\nwindow.PANDU_I18N_EXTRA = ${JSON.stringify(map, null, 2)};\n`;
  fs.writeFileSync(path.join(root, "assets/js/i18n-blog.js"), out, "utf8");
  console.log("wrote assets/js/i18n-blog.js");
}

// ---------------------------------------------------------------------------
// 2. Category-scoped sidebar + Daftar Isi (Table of Contents)
// ---------------------------------------------------------------------------
function renderSidebar(post, tocItems) {
  const cat = catMap[post.category];
  const sameCategory = POSTS.filter((p) => p.category === post.category);

  const relatedLinks = sameCategory
    .map((p) => {
      const cls = p.slug === post.slug ? "sidebar-link is-active" : "sidebar-link";
      const aria = p.slug === post.slug ? ' aria-current="page"' : "";
      return `                <a class="${cls}" href="${p.slug}.html"${aria}>${esc(shortTitles[p.slug] || p.title)}</a>`;
    })
    .join("\n");

  const mindmapBlock =
    post.category === "ebook"
      ? "\n" +
        Object.entries(MINDMAPS)
          .map(([slug, m]) => `                <a class="sidebar-link" href="mindmaps/${slug}.html">${esc(m.title)} Mindmap &rarr;</a>`)
          .join("\n")
      : "";

  const tocHtml = tocItems.length
    ? `            <div class="sidebar-divider" aria-hidden="true"></div>
            <nav class="sidebar-group toc-group" aria-label="On this page">
                <span class="sidebar-group-label" data-i18n="article.toc">On This Page &middot; Daftar Isi</span>
                <ul class="toc-list">
${tocItems
  .map((item) => {
    const cls = item.level === 3 ? "toc-link toc-link--sub" : "toc-link";
    return `                    <li><a class="${cls}" href="#${esc(item.id)}">${esc(item.text)}</a></li>`;
  })
  .join("\n")}
                </ul>
            </nav>`
    : "";

  return `<aside class="docs-sidebar" id="docs-sidebar" aria-label="Related articles and table of contents">
            <div class="sidebar-group">
                <span class="sidebar-group-label">In ${esc(cat.label)}</span>
${relatedLinks}${mindmapBlock}
                <a class="sidebar-more-link" href="index.html?topic=${post.category}">All ${esc(cat.label)} &rarr;</a>
            </div>
${tocHtml}
        </aside>`;
}

function renderPagination(idx) {
  const prev = POSTS[idx - 1];
  const next = POSTS[idx + 1];
  const prevHtml = prev
    ? `<a href="${prev.slug}.html" class="bottom-nav-link"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg><span>${esc(shortTitles[prev.slug] || prev.title)}</span></a>`
    : `<span></span>`;
  const nextHtml = next
    ? `<a href="${next.slug}.html" class="bottom-nav-link bottom-nav-link--next"><span>${esc(shortTitles[next.slug] || next.title)}</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></a>`
    : `<span></span>`;
  return `<nav class="doc-bottom-nav" aria-label="Pagination">
                ${prevHtml}
                ${nextHtml}
            </nav>`;
}

// ---------------------------------------------------------------------------
// 3. Render generated posts & sync existing legacy essays
// ---------------------------------------------------------------------------
function renderGeneratedPost(p, idx) {
  const c = CONTENT[p.slug];
  const url = `${SITE}/blog/${p.slug}.html`;
  const imgUrl = `${SITE}/${p.image}`;
  const cat = catMap[p.category];

  const faqHtml = c.faqs
    .map(
      (f) => `                    <details class="geo-faq-item">
                        <summary>${esc(f.q)}</summary>
                        <p>${esc(f.a)}</p>
                    </details>`
    )
    .join("\n");

  const bookBanner = p.book
    ? `                <div class="callout-card callout-amber not-typeset">
                    <div class="callout-label">Book Reference &amp; Interactive Mindmap</div>
                    <p><strong>${esc(p.book.author)}</strong> (${p.book.year}) &bull; Original paraphrased notes. <a href="${p.book.mindmap}"><strong>Open Interactive Mindmap &rarr;</strong></a></p>
                </div>\n`
    : "";

  // Insert FAQ section right before Key Takeaways & Conclusion (matches /seo-aeo-blog-writer order)
  const faqBlock = `
                <section class="geo-faq-section not-typeset" aria-label="Frequently Asked Questions">
                    <h2>Frequently Asked Questions</h2>
                    <div class="geo-faq-list">
${faqHtml}
                    </div>
                </section>
`;

  let combinedBody = c.body.trim();
  const conclusionIdx = combinedBody.indexOf("<h2>Key Takeaways");
  if (conclusionIdx !== -1) {
    combinedBody = combinedBody.slice(0, conclusionIdx).trimEnd() + "\n" + faqBlock + "\n" + combinedBody.slice(conclusionIdx);
  } else {
    combinedBody = combinedBody + "\n" + faqBlock;
  }

  const { html: flowWithIds, toc } = injectHeadingIdsAndExtractToc(combinedBody);
  const rawArticleInner = `                <blockquote class="geo-tldr not-typeset">
                    <div class="geo-tldr-label">TL;DR &middot; Direct Answer</div>
                    <p class="geo-tldr-body">${c.tldr}</p>
                </blockquote>
${bookBanner}
                <div class="evidence-block not-typeset">
                    <div class="evidence-frame">
                        <img src="../${p.image}" alt="${esc(p.title)}">
                    </div>
                </div>
                <div id="article-content-flow" class="typeset typeset-docs article-measure">
${flowWithIds}
                </div>`;

  const articleWithIds = rawArticleInner;
  const words = countWords(articleWithIds);

  const graph = [
    {
      "@type": "BlogPosting",
      headline: p.title,
      description: p.summary,
      image: imgUrl,
      url,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      datePublished: p.date,
      dateModified: TODAY,
      articleSection: cat.label,
      inLanguage: "en",
      wordCount: words,
      ...(p.keywords ? { keywords: p.keywords.join(", ") } : {}),
      author: {
        "@type": "Person",
        name: "Pandu Pramana Atmaja",
        url: `${SITE}/about/`,
        jobTitle: "Data Analyst & Product Manager",
        sameAs: ["https://www.linkedin.com/in/pandupramana/", "https://github.com/pandooat"],
      },
      publisher: { "@type": "Person", name: "Pandu Pramana Atmaja", url: `${SITE}/` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog/` },
        { "@type": "ListItem", position: 3, name: cat.label, item: `${SITE}/blog/?topic=${p.category}` },
        { "@type": "ListItem", position: 4, name: p.title, item: url },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: c.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  if (p.howToSteps && p.howToSteps.length) {
    graph.push({
      "@type": "HowTo",
      name: p.title,
      description: p.summary,
      step: p.howToSteps.map((text, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: text,
        text,
      })),
    });
  }

  const jsonLd = { "@context": "https://schema.org", "@graph": graph };

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(p.title)} | Pandu Pramana</title>
    <meta name="description" content="${esc(p.summary)}">
    <meta name="author" content="Pandu Pramana Atmaja">
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
    <link rel="canonical" href="${url}">
    <link rel="alternate" type="application/rss+xml" title="Pandu Pramana — Blog RSS" href="../rss.xml">
    <meta property="og:type" content="article">
    <meta property="og:title" content="${esc(p.title)}">
    <meta property="og:description" content="${esc(p.summary)}">
    <meta property="og:url" content="${url}">
    <meta property="og:site_name" content="Pandu Pramana Atmaja">
    <meta property="og:image" content="${imgUrl}">
    <meta property="article:published_time" content="${p.date}">
    <meta property="article:modified_time" content="${TODAY}">
    <meta property="article:section" content="${esc(cat.label)}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(p.title)}">
    <meta name="twitter:description" content="${esc(p.summary)}">
    <meta name="twitter:image" content="${imgUrl}">
    <link rel="icon" href="../favicon.ico" sizes="any">
    <link rel="icon" type="image/png" sizes="48x48" href="../assets/images/favicon-48x48.png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Sora:wght@600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../assets/css/typeset.css">
    <link rel="stylesheet" href="../assets/css/docs-project.css">
    <link rel="stylesheet" href="../assets/css/blog-article.css">
    <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
    </script>
</head>
<body>
    ${articleTopHeader()}

    <div class="docs-layout">
        ${renderSidebar(p, toc)}

        <main class="docs-main">
            <div class="doc-header">
                <a href="index.html?topic=${p.category}" class="doc-cat-pill t-${p.category}">${esc(cat.label)}</a>
                <h1 class="doc-title">${esc(p.title)}</h1>
                <p class="doc-subtitle">${esc(p.summary)}</p>
                <div class="doc-meta">
                    <a href="../about/index.html" rel="author" class="doc-meta-strong" style="text-decoration:none;">Pandu Pramana Atmaja</a>
                    <span>&bull;</span>
                    <span>${esc(p.section)}</span>
                    <span>&bull;</span>
                    <time datetime="${p.date}">Published ${fmtDate(p.date)}</time>
                    <span>&bull;</span>
                    <time datetime="${TODAY}">Updated ${fmtDate(TODAY)}</time>
                    <span>&bull;</span>
                    <span>${p.readMin} min read</span>
                </div>
            </div>

            <article class="typeset typeset-docs article-measure">
${articleWithIds}

                <div class="geo-author-card not-typeset">
                    <div><span data-i18n="article.writtenby">Written by</span> <a href="../about/index.html" rel="author"><strong>Pandu Pramana Atmaja</strong></a></div>
                    <div>Published <time datetime="${p.date}">${fmtDate(p.date)}</time> &bull; Updated <time datetime="${TODAY}">${fmtDate(TODAY)}</time></div>
                </div>
            </article>

            ${renderPagination(idx)}
        </main>
    </div>

    <script src="../assets/js/docs-shell.js"></script>
    <script src="../assets/js/articles-id/${p.slug}.js" defer></script>
    <script src="../assets/js/i18n-toggle.js" defer></script>
    <script src="../assets/js/analytics.js" defer></script>
</body>
</html>
`;
}

function updateLegacyPost(p, idx) {
  const file = path.join(root, "blog", `${p.slug}.html`);
  let html = fs.readFileSync(file, "utf8");

  // 1. Ensure shared blog-article.css is linked right after docs-project.css
  if (!html.includes("blog-article.css")) {
    html = html.replace(
      /<link rel="stylesheet" href="\.\.\/assets\/css\/docs-project\.css">/,
      `<link rel="stylesheet" href="../assets/css/docs-project.css">\n    <link rel="stylesheet" href="../assets/css/blog-article.css">`
    );
  }

  // 2. Upgrade top header to unified pill top bar
  html = html.replace(/<header class="docs-header"[\s\S]*?<\/header>/, articleTopHeader());

  // 3. Top up FAQs from 3 -> 5 (idempotent) in both HTML and JSON-LD
  const extras = LEGACY_EXTRA_FAQS[p.slug] || [];
  if (extras.length) {
    const toAdd = extras.filter((f) => !html.includes(f.q));
    if (toAdd.length) {
      const addHtml = toAdd
        .map(
          (f) => `                <details class="geo-faq-item">
                    <summary>${esc(f.q)}</summary>
                    <p>${esc(f.a)}</p>
                </details>`
        )
        .join("\n");
      html = html.replace(
        /(<div class="geo-faq-list">[\s\S]*?)(<\/div>\s*<\/section>)/,
        (_, body, end) => `${body.trimEnd()}\n${addHtml}\n                ${end}`
      );
    }

    // Sync FAQPage JSON-LD
    html = html.replace(
      /(<script[^>]+type=["']application\/ld\+json["'][^>]*>)([\s\S]*?)(<\/script>)/i,
      (m, open, jsonStr, close) => {
        try {
          const data = JSON.parse(jsonStr);
          const graph = Array.isArray(data["@graph"]) ? data["@graph"] : [data];
          const faqNode = graph.find((n) => n["@type"] === "FAQPage");
          if (faqNode && Array.isArray(faqNode.mainEntity)) {
            for (const f of extras) {
              if (!faqNode.mainEntity.some((q) => q.name === f.q)) {
                faqNode.mainEntity.push({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                });
              }
            }
          }
          return `${open}\n${JSON.stringify(data, null, 2)}\n    ${close}`;
        } catch {
          return m;
        }
      }
    );
  }

  // 4. Wrap body+FAQ in #article-content-flow (idempotent), inject heading IDs, build Daftar Isi TOC
  let toc = [];
  html = html.replace(/(<article[^>]*>)([\s\S]*?)(<\/article>)/i, (_, open, inner, close) => {
    let wrapped = inner;
    if (!wrapped.includes('id="article-content-flow"')) {
      wrapped = wrapped.replace(
        /(<div class="evidence-block[\s\S]*?<\/div>\s*<\/div>)([\s\S]*?)(<div class="geo-author-card)/i,
        (_, ev, middle, author) => `${ev}\n                <div id="article-content-flow" class="typeset typeset-docs article-measure">\n${middle.trim()}\n                </div>\n\n                ${author}`
      );
    }
    const res = injectHeadingIdsAndExtractToc(wrapped);
    toc = res.toc;
    return `${open}${res.html}${close}`;
  });

  // 5. Replace sidebar (same-category + TOC), author bio text, scripts, and pagination
  html = html.replace(/<aside class="docs-sidebar"[\s\S]*?<\/aside>/, renderSidebar(p, toc));
  html = html.replace(
    /<div>(?:<span data-i18n="article\.writtenby">)?Written by(?:<\/span>)? <a href="\.\.\/about\/index\.html" rel="author"><strong>Pandu Pramana Atmaja<\/strong><\/a>[\s\S]*?<\/div>/,
    `<div><span data-i18n="article.writtenby">Written by</span> <a href="../about/index.html" rel="author"><strong>Pandu Pramana Atmaja</strong></a></div>`
  );
  html = html.replace(/<nav class="doc-bottom-nav"[\s\S]*?<\/nav>/, renderPagination(idx));
  if (!html.includes(`articles-id/${p.slug}.js`)) {
    html = html.replace(
      /<script src="\.\.\/assets\/js\/docs-shell\.js"><\/script>/,
      `<script src="../assets/js/docs-shell.js"></script>\n    <script src="../assets/js/articles-id/${p.slug}.js" defer></script>\n    <script src="../assets/js/i18n-toggle.js" defer></script>`
    );
  }

  fs.writeFileSync(file, html, "utf8");
  console.log(`updated legacy post blog/${p.slug}.html (same-category sidebar + ${toc.length} TOC items + 5 FAQs + EN/ID)`);
}

function writeArticleIdBundles() {
  const dir = path.join(root, "assets/js/articles-id");
  fs.mkdirSync(dir, { recursive: true });
  for (const p of POSTS) {
    const idData = ARTICLES_ID[p.slug];
    if (!idData) continue;

    const faqItemsHtml = (idData.faqs || [])
      .map(
        (f) => `                    <details class="geo-faq-item">
                        <summary>${esc(f.q)}</summary>
                        <p>${esc(f.a)}</p>
                    </details>`
      )
      .join("\n");

    const faqSectionHtml = `                <section class="geo-faq-section not-typeset" aria-label="Pertanyaan yang Sering Diajukan">
                    <h2 id="frequently-asked-questions">Pertanyaan yang Sering Diajukan</h2>
                    <div class="geo-faq-list">
${faqItemsHtml}
                    </div>
                </section>`;

    const flowHtml = [idData.body.trim(), faqSectionHtml, (idData.conclusion || "").trim()]
      .filter(Boolean)
      .join("\n\n");

    // Extract id -> Indonesian heading text map for the sidebar TOC
    const tocLabels = {};
    const hRe = /<h[23][^>]*\bid=["']([^"']+)["'][^>]*>([\s\S]*?)<\/h[23]>/gi;
    let m;
    while ((m = hRe.exec(flowHtml))) {
      tocLabels[m[1]] = stripTags(m[2]);
    }

    const payload = {
      title: p.titleId || p.title,
      subtitle: p.summaryId || p.summary,
      catLabel: idData.catLabel,
      tldrLabel: idData.tldrLabel,
      tldr: idData.tldr,
      ...(idData.bookBannerLabel ? { bookBannerLabel: idData.bookBannerLabel } : {}),
      ...(idData.bookBannerHtml ? { bookBannerHtml: idData.bookBannerHtml } : {}),
      flowHtml,
      tocLabels,
    };
    const out = `/* Auto-generated Bahasa Indonesia article bundle for ${p.slug} */\nwindow.PANDU_ARTICLE_ID = ${JSON.stringify(payload)};\n`;
    fs.writeFileSync(path.join(dir, `${p.slug}.js`), out, "utf8");
  }
  console.log(`wrote ${Object.keys(ARTICLES_ID).length} Indonesian article bundles in assets/js/articles-id/`);
}

function writePosts() {
  POSTS.forEach((p, idx) => {
    const file = path.join(root, "blog", `${p.slug}.html`);
    if (p.generated) {
      fs.writeFileSync(file, renderGeneratedPost(p, idx), "utf8");
      console.log(`wrote blog/${p.slug}.html`);
    } else {
      updateLegacyPost(p, idx);
    }
  });
}

// ---------------------------------------------------------------------------
// 4. Interactive Mindmap page(s)
// ---------------------------------------------------------------------------
function renderOutline(node) {
  if (!node.c || !node.c.length) return `<li>${esc(node.t)}</li>`;
  return `<li><strong>${esc(node.t)}</strong><ul>${node.c.map(renderOutline).join("")}</ul></li>`;
}

function writeMindmaps() {
  const dir = path.join(root, "blog/mindmaps");
  fs.mkdirSync(dir, { recursive: true });
  for (const [slug, m] of Object.entries(MINDMAPS)) {
    const url = `${SITE}/blog/mindmaps/${slug}.html`;
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(m.title)} — Interactive Book Mindmap | Pandu Pramana</title>
    <meta name="description" content="Interactive collapsible mindmap of ${esc(m.title)} by ${esc(m.author)} — key concepts summarized by Pandu Pramana Atmaja.">
    <meta name="author" content="Pandu Pramana Atmaja">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="${url}">
    <meta property="og:type" content="article">
    <meta property="og:title" content="${esc(m.title)} — Interactive Book Mindmap">
    <meta property="og:description" content="Explore key takeaways from ${esc(m.title)} (${esc(m.author)}) as an interactive mindmap.">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${SITE}/assets/images/blog-ebook-mom-test.webp">
    <link rel="icon" href="../../favicon.ico" sizes="any">
    <link rel="icon" type="image/png" sizes="48x48" href="../../assets/images/favicon-48x48.png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Sora:wght@600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../../assets/css/site-shell.css">
    <style>
        html, body { background: #010102; color: #fff; margin: 0; font-family: 'Inter', sans-serif; -webkit-font-smoothing: antialiased; }
        .mm-wrap { width: 100%; max-width: 1080px; margin: 0 auto; padding: 16px 24px 64px; box-sizing: border-box; }
        @media (min-width: 768px) { .mm-wrap { padding-left: 48px; padding-right: 48px; } }
        .mm-hero { margin: 8px 0 20px; display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px; }
        .mm-kicker { font: 600 11px/1 ui-monospace, Menlo, monospace; letter-spacing: .08em; text-transform: uppercase; color: #fbbf24; margin-bottom: 8px; }
        .mm-hero h1 { font-family: 'Helvetica Neue', 'Sora', sans-serif; font-size: clamp(1.75rem, 4vw, 2.5rem); font-weight: 800; margin: 0 0 6px; letter-spacing: -.02em; }
        .mm-sub { color: #a1a1aa; font-size: 14px; margin: 0; }
        .mm-toolbar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
        .mm-btn { height: 34px; padding: 0 12px; border-radius: 999px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.04); color: #e4e4e7; font: 500 12px/1 ui-monospace, Menlo, monospace; cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; gap: 6px; }
        .mm-btn:hover, .mm-btn:focus-visible { border-color: rgba(255,255,255,.35); background: rgba(255,255,255,.09); color: #fff; outline: none; }
        .mm-btn.is-primary { background: #fff; color: #050505; border-color: #fff; font-weight: 700; }
        .mm-canvas { position: relative; width: 100%; overflow: auto; border-radius: 18px; border: 1px solid rgba(255,255,255,.1); background: radial-gradient(circle at 18% 50%, rgba(251,191,36,.08), transparent 45%), #06080d; min-height: 460px; }
        #mm-svg { display: block; min-width: 100%; height: auto; }
        .mm-node { cursor: pointer; }
        .mm-node:focus-visible rect { stroke: #fff; stroke-width: 2.2; }
        .mm-hint { font: 11.5px/1.5 ui-monospace, Menlo, monospace; color: #71717a; margin-top: 10px; }
        .mm-outline { margin-top: 28px; padding: 18px 20px; border-radius: 14px; border: 1px solid rgba(255,255,255,.08); background: rgba(255,255,255,.025); }
        .mm-outline summary { cursor: pointer; font-weight: 600; font-size: 14px; color: #f4f4f5; }
        .mm-outline ul { margin: 10px 0 0; padding-left: 20px; color: #a1a1aa; font-size: 13.5px; line-height: 1.7; }
    </style>
</head>
<body>
    ${sharedHeader("../../", m.backHref, m.backLabel)}

    <main class="mm-wrap">
        <div class="mm-hero">
            <div>
                <div class="mm-kicker">Interactive Book Mindmap &middot; Ebook Notes</div>
                <h1>${esc(m.title)}</h1>
                <p class="mm-sub">By ${esc(m.author)} &bull; Original paraphrased structure by Pandu Pramana Atmaja</p>
            </div>
            <a href="../index.html?topic=ebook" class="mm-btn">All Ebook Notes &rarr;</a>
        </div>

        <div class="mm-toolbar" role="toolbar" aria-label="Mindmap controls">
            <button type="button" class="mm-btn" id="btn-expand">Expand All</button>
            <button type="button" class="mm-btn" id="btn-collapse">Collapse Branches</button>
            <button type="button" class="mm-btn" id="btn-zoom-in">Zoom +</button>
            <button type="button" class="mm-btn" id="btn-zoom-out">Zoom &minus;</button>
            <button type="button" class="mm-btn" id="btn-reset">Reset</button>
            <button type="button" class="mm-btn is-primary" id="btn-download">Download PNG</button>
        </div>

        <div class="mm-canvas" id="mm-canvas">
            <svg id="mm-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mindmap of ${esc(m.title)}"></svg>
        </div>
        <p class="mm-hint">Tip: Click any branch node (or Tab + Enter) to expand or collapse its children. Scroll horizontally on smaller screens.</p>

        <details class="mm-outline">
            <summary>Text Outline (Accessible &amp; Printable View)</summary>
            <ul>${renderOutline(m.tree)}</ul>
        </details>
    </main>

    <script>
    (function () {
        var TREE = ${JSON.stringify(m.tree)};
        var COLORS = ["#fbbf24", "#34d399", "#38bdf8", "#c084fc", "#fb7185", "#fb923c"];
        var collapsed = {};
        var scale = 1;
        var svg = document.getElementById("mm-svg");

        function assignIds(node, path, branchIdx) {
            node._id = path;
            node._branch = branchIdx;
            if (node.c) node.c.forEach(function (ch, i) {
                assignIds(ch, path + "." + i, branchIdx < 0 ? i : branchIdx);
            });
        }
        assignIds(TREE, "0", -1);

        function nodeWidth(text, depth) {
            var charW = depth === 0 ? 9.5 : 7.4;
            return Math.max(depth === 0 ? 170 : 140, Math.min(310, Math.ceil(text.length * charW + 34)));
        }

        function layout(node, depth, x) {
            var w = nodeWidth(node.t, depth);
            var h = depth === 0 ? 44 : 34;
            var kids = (node.c && !collapsed[node._id]) ? node.c : [];
            var gapX = depth === 0 ? 58 : 44;
            var gapY = 14;
            if (!kids.length) {
                return { node: node, depth: depth, x: x, y: 0, w: w, h: h, subtreeH: h, children: [] };
            }
            var laid = kids.map(function (k) { return layout(k, depth + 1, x + w + gapX); });
            var totalH = laid.reduce(function (acc, c) { return acc + c.subtreeH; }, 0) + gapY * (laid.length - 1);
            return { node: node, depth: depth, x: x, y: 0, w: w, h: h, subtreeH: Math.max(h, totalH), children: laid };
        }

        function placeY(item, topY) {
            if (!item.children.length) {
                item.y = topY + (item.subtreeH - item.h) / 2;
                return;
            }
            var cur = topY;
            item.children.forEach(function (ch) {
                placeY(ch, cur);
                cur += ch.subtreeH + 14;
            });
            var first = item.children[0];
            var last = item.children[item.children.length - 1];
            item.y = (first.y + last.y + last.h) / 2 - item.h / 2;
        }

        function maxRight(item) {
            var m = item.x + item.w;
            item.children.forEach(function (c) { m = Math.max(m, maxRight(c)); });
            return m;
        }

        function el(tag, attrs, text) {
            var n = document.createElementNS("http://www.w3.org/2000/svg", tag);
            Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
            if (text !== undefined) n.textContent = text;
            return n;
        }

        function render() {
            var pad = 32;
            var rootLayout = layout(TREE, 0, pad);
            placeY(rootLayout, pad);
            var W = maxRight(rootLayout) + pad;
            var H = rootLayout.subtreeH + pad * 2;
            svg.setAttribute("viewBox", "0 0 " + W + " " + H);
            svg.setAttribute("width", Math.round(W * scale));
            svg.setAttribute("height", Math.round(H * scale));
            svg.innerHTML = "";

            svg.appendChild(el("rect", { x: 0, y: 0, width: W, height: H, fill: "#06080d" }));
            var gLinks = el("g", { fill: "none", "stroke-width": 1.7 });
            var gNodes = el("g", {});
            svg.appendChild(gLinks);
            svg.appendChild(gNodes);

            function draw(item) {
                var color = item.depth === 0 ? "#fbbf24" : COLORS[item.node._branch % COLORS.length];
                item.children.forEach(function (ch) {
                    var x1 = item.x + item.w;
                    var y1 = item.y + item.h / 2;
                    var x2 = ch.x;
                    var y2 = ch.y + ch.h / 2;
                    var mx = (x1 + x2) / 2;
                    gLinks.appendChild(el("path", {
                        d: "M" + x1 + "," + y1 + " C" + mx + "," + y1 + " " + mx + "," + y2 + " " + x2 + "," + y2,
                        stroke: color,
                        "stroke-opacity": item.depth === 0 ? "0.65" : "0.42"
                    }));
                    draw(ch);
                });

                var hasKids = !!(item.node.c && item.node.c.length);
                var isCol = !!collapsed[item.node._id];
                var g = el("g", {
                    class: "mm-node",
                    tabindex: hasKids ? "0" : "-1",
                    role: hasKids ? "button" : "presentation",
                    "aria-expanded": hasKids ? String(!isCol) : undefined
                });
                if (!hasKids) g.removeAttribute("aria-expanded");

                g.appendChild(el("rect", {
                    x: item.x, y: item.y, width: item.w, height: item.h,
                    rx: item.depth === 0 ? 12 : 9,
                    fill: item.depth === 0 ? "#fbbf24" : (item.depth === 1 ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.035)"),
                    stroke: color,
                    "stroke-opacity": item.depth === 0 ? "1" : (item.depth === 1 ? "0.7" : "0.35"),
                    "stroke-width": item.depth === 0 ? 0 : 1.2
                }));

                var label = item.node.t + (hasKids && isCol ? " (+" + item.node.c.length + ")" : "");
                g.appendChild(el("text", {
                    x: item.x + 14,
                    y: item.y + item.h / 2 + 4.5,
                    fill: item.depth === 0 ? "#050505" : "#f4f4f5",
                    "font-family": item.depth === 0 ? "Sora, Inter, sans-serif" : "Inter, sans-serif",
                    "font-size": item.depth === 0 ? "15" : "12.5",
                    "font-weight": item.depth <= 1 ? "700" : "500"
                }, label));

                if (hasKids && item.depth > 0) {
                    var toggle = function () {
                        collapsed[item.node._id] = !collapsed[item.node._id];
                        render();
                    };
                    g.addEventListener("click", toggle);
                    g.addEventListener("keydown", function (e) {
                        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
                    });
                }
                gNodes.appendChild(g);
            }
            draw(rootLayout);
        }

        document.getElementById("btn-expand").onclick = function () { collapsed = {}; render(); };
        document.getElementById("btn-collapse").onclick = function () {
            collapsed = {};
            if (TREE.c) TREE.c.forEach(function (b) { collapsed[b._id] = true; });
            render();
        };
        document.getElementById("btn-zoom-in").onclick = function () { scale = Math.min(1.8, +(scale + 0.15).toFixed(2)); render(); };
        document.getElementById("btn-zoom-out").onclick = function () { scale = Math.max(0.6, +(scale - 0.15).toFixed(2)); render(); };
        document.getElementById("btn-reset").onclick = function () { collapsed = {}; scale = 1; render(); };
        document.getElementById("btn-download").onclick = function () {
            var clone = svg.cloneNode(true);
            var vb = svg.getAttribute("viewBox").split(" ").map(Number);
            clone.setAttribute("width", vb[2] * 2);
            clone.setAttribute("height", vb[3] * 2);
            var xml = new XMLSerializer().serializeToString(clone);
            var url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml;charset=utf-8" }));
            var img = new Image();
            img.onload = function () {
                var c = document.createElement("canvas");
                c.width = vb[2] * 2; c.height = vb[3] * 2;
                var ctx = c.getContext("2d");
                ctx.fillStyle = "#06080d";
                ctx.fillRect(0, 0, c.width, c.height);
                ctx.drawImage(img, 0, 0);
                URL.revokeObjectURL(url);
                var a = document.createElement("a");
                a.download = "${slug}-mindmap.png";
                a.href = c.toDataURL("image/png");
                a.click();
            };
            img.src = url;
        };

        render();
    })();
    </script>
    <script src="../../assets/js/analytics.js" defer></script>
    <script src="../../assets/js/i18n-toggle.js" defer></script>
</body>
</html>
`;
    fs.writeFileSync(path.join(dir, `${slug}.html`), html, "utf8");
    console.log(`wrote blog/mindmaps/${slug}.html`);
  }
}

// ---------------------------------------------------------------------------
// 5. Reusable templates under blog/_templates/
// ---------------------------------------------------------------------------
function writeTemplates() {
  const dir = path.join(root, "blog/_templates");
  fs.mkdirSync(dir, { recursive: true });
  const samplePost = renderGeneratedPost(POSTS[1], 1)
    .replaceAll(POSTS[1].title, "ARTICLE_TITLE")
    .replaceAll(POSTS[1].summary, "ARTICLE_SUMMARY");
  fs.writeFileSync(path.join(dir, "post.html"), samplePost, "utf8");

  const sampleBook = renderGeneratedPost(POSTS[0], 0)
    .replaceAll(POSTS[0].title, "BOOK_NOTE_TITLE")
    .replaceAll(POSTS[0].summary, "BOOK_NOTE_SUMMARY");
  fs.writeFileSync(path.join(dir, "book-note.html"), sampleBook, "utf8");
  console.log("wrote blog/_templates/post.html & book-note.html");
}

// ---------------------------------------------------------------------------
// 6. Rebuild blog/index.html
// ---------------------------------------------------------------------------
function writeBlogIndex() {
  const counts = {};
  for (const p of POSTS) counts[p.category] = (counts[p.category] || 0) + 1;

  const tabsHtml = [
    `            <button type="button" class="topic-tab" role="tab" aria-selected="true" data-topic-tab="all"><span data-i18n="blog.topic.all">All</span><span class="topic-count">${POSTS.length}</span></button>`,
    ...CATEGORIES.map(
      (c) =>
        `            <button type="button" class="topic-tab" role="tab" aria-selected="false" data-topic-tab="${c.slug}"><span data-i18n="blog.topic.${c.slug}">${esc(c.label)}</span><span class="topic-count">${counts[c.slug] || 0}</span></button>`
    ),
  ].join("\n");

  const cardsHtml = POSTS.map((p) => {
    const cat = catMap[p.category];
    const featCls = p.featured ? " is-featured" : "";
    return `            <a href="${p.slug}.html" class="glass-card post-card${featCls}" data-topic="${p.category}">
                <div class="post-thumb">
                    <img src="../${p.image}" alt="${esc(p.title)}" loading="${p.featured ? "eager" : "lazy"}">
                    <span class="topic-badge t-${p.category}" data-i18n="blog.topic.${p.category}">${esc(cat.label)}</span>
                </div>
                <div class="post-body">
                    <div class="post-meta"><time datetime="${p.date}">${fmtDate(p.date)}</time> &bull; ${p.readMin} min read</div>
                    <h2 class="post-title" data-i18n="blog.post.${p.slug}.t">${esc(p.title)}</h2>
                    <p class="post-desc" data-i18n="blog.post.${p.slug}.d">${esc(p.summary)}</p>
                    <span class="post-cta" data-i18n="blog.read">Read full breakdown &rarr;</span>
                </div>
            </a>`;
  }).join("\n");

  const books = POSTS.filter((p) => p.book);
  const shelfCardsHtml = books
    .map(
      (p) => `            <div class="glass-card book-card">
                <div class="book-cover" aria-hidden="true">
                    <span>BOOK NOTE</span>
                    <b>${esc(p.book.author === "Rob Fitzpatrick" ? "The Mom Test" : p.title)}</b>
                    <span>${p.book.year}</span>
                </div>
                <div class="book-info">
                    <h3 data-i18n="blog.post.${p.slug}.t">${esc(p.title)}</h3>
                    <div class="book-by">${esc(p.book.author)} &bull; ${p.book.year} &bull; Paraphrased notes + interactive mindmap</div>
                    <div class="book-chips">${p.book.ideas.map((i) => `<span>${esc(i)}</span>`).join("")}</div>
                    <div class="book-actions">
                        <a href="${p.slug}.html" class="btn-primary" data-i18n="blog.book.summary">Read Summary</a>
                        <a href="${p.book.mindmap}" class="btn-ghost" data-i18n="blog.book.mindmap">Open Mindmap</a>
                    </div>
                </div>
            </div>`
    )
    .join("\n");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        url: `${SITE}/blog/`,
        name: "Product, Data, AI, Marketing & Book Notes Blog | Pandu Pramana",
        description:
          "Practical notes on Product Management, Data Analyst (SQL/GA4/Mixpanel), Data Science, AI Engineering, Marketing funnels, and Ebook mindmap summaries by Pandu Pramana Atmaja.",
        author: { "@type": "Person", name: "Pandu Pramana Atmaja", url: `${SITE}/about/` },
        blogPost: POSTS.map((p) => ({
          "@type": "BlogPosting",
          headline: p.title,
          url: `${SITE}/blog/${p.slug}.html`,
          datePublished: p.date,
          dateModified: TODAY,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog/` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What topics does Pandu Pramana write about on this blog?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "He publishes practical playbooks across Product Management, Data Analysis (SQL, GA4, Mixpanel, Google BI), Data Science, AI Engineering (LLM evals), Marketing funnel metrics, and original book notes with interactive mindmaps.",
            },
          },
          {
            "@type": "Question",
            name: "Can readers or RSS aggregators subscribe to new articles?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes—this blog publishes a standard RSS 2.0 feed at /rss.xml and structured AI discovery files at /llms.txt and /llms-full.txt.",
            },
          },
        ],
      },
    ],
  };

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Product, Data, AI, Marketing &amp; Book Notes Blog | Pandu Pramana</title>
    <meta name="description" content="Practical playbooks on Product Management, Data Analyst (SQL, GA4, Mixpanel), Data Science, AI Engineering, Marketing funnels, and Ebook mindmap notes by Pandu Pramana.">
    <meta name="author" content="Pandu Pramana Atmaja">
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
    <link rel="canonical" href="${SITE}/blog/">
    <link rel="alternate" type="application/rss+xml" title="Pandu Pramana — Blog RSS" href="../rss.xml">
    <meta property="og:type" content="website">
    <meta property="og:title" content="Writing on Product Management, Data, AI, Marketing &amp; Books — Pandu Pramana">
    <meta property="og:description" content="Actionable notes on Product Management, Data Analyst, Data Science, AI Engineering, Marketing, and Ebook mindmaps.">
    <meta property="og:url" content="${SITE}/blog/">
    <meta property="og:site_name" content="Pandu Pramana Atmaja">
    <meta property="og:image" content="${SITE}/assets/images/blog-ebook-mom-test.webp">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="Product, Data, AI, Marketing &amp; Book Notes | Pandu Pramana">
    <meta name="twitter:description" content="Practical essays, SQL queries, AI eval checklists, funnel playbooks, and interactive book mindmaps.">
    <meta name="twitter:image" content="${SITE}/assets/images/blog-ebook-mom-test.webp">
    <link rel="icon" href="../favicon.ico" sizes="any">
    <link rel="icon" type="image/png" sizes="48x48" href="../assets/images/favicon-48x48.png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Sora:wght@600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../assets/css/tailwind.css">
    <link rel="stylesheet" href="../assets/css/site-shell.css">
    <link rel="stylesheet" href="../assets/css/blog-hub.css">
    <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
    </script>
    <style>
        html { background-color: #010102; }
        body {
            background-color: #010102;
            background-image:
                radial-gradient(ellipse 80% 28% at 50% 0%, rgba(190,206,224,0.06), transparent 62%),
                linear-gradient(125deg, transparent 10%, rgba(255,255,255,0.018) 27%, rgba(220,232,246,0.036) 32%, rgba(255,255,255,0.008) 40%, transparent 56%, rgba(200,216,234,0.024) 74%, transparent 88%),
                linear-gradient(180deg, #010203 0%, #06080c 34%, #010102 66%, #07090d 100%);
            background-repeat: no-repeat;
            color: #ffffff;
            font-family: 'Inter', sans-serif;
            margin: 0;
            overflow-x: hidden;
            -webkit-font-smoothing: antialiased;
        }
        .font-display { font-family: 'Helvetica Neue', 'Sora', Helvetica, Arial, sans-serif; font-weight: 700; }
        .shell-wrap { width: 100%; max-width: 1080px; margin: 0 auto; }
        .glass-card { background: linear-gradient(180deg, rgba(255,255,255,0.032), rgba(255,255,255,0.016)); border: 1px solid rgba(255,255,255,0.085); transition: border-color 0.28s cubic-bezier(0.16,1,0.3,1), background-color 0.28s ease, transform 0.28s cubic-bezier(0.16,1,0.3,1), box-shadow 0.28s ease; }
        .glass-card:hover { border-color: rgba(255,255,255,0.22); background: linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.025)); transform: translateY(-3px); box-shadow: 0 22px 50px rgba(0,0,0,0.55); }
        .btn-back { display: inline-flex; align-items: center; gap: 0.375rem; color: #9898a0; font-size: 13px; text-decoration: none; padding: 0.25rem 0; transition: color 0.15s ease; }
        .btn-back:hover { color: #ffffff; }
        .geo-faq-section { margin-top: 3rem; padding-top: 2rem; border-top: 1px solid rgba(255,255,255,0.08); }
        .geo-faq-section h2 { font-family: 'Helvetica Neue', 'Sora', sans-serif; font-size: 1.25rem; font-weight: 700; color: #ffffff; margin-bottom: 1rem; }
        .geo-faq-list { display: flex; flex-direction: column; gap: 0.7rem; }
        .geo-faq-item { background: rgba(255,255,255,0.025); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 0.95rem 1.15rem; }
        .geo-faq-item summary { font-size: 0.9rem; font-weight: 600; color: #f4f4f5; cursor: pointer; }
        .geo-faq-item p { font-size: 0.84rem; line-height: 1.65; color: #a1a1aa; margin-top: 0.65rem; }
    </style>
</head>
<body class="bg-[#010102] text-white min-h-screen">
    ${sharedHeader("../", "../index.html", "Back")}

    <main class="shell-wrap px-6 md:px-12 pt-8 pb-20">
        <div class="mb-8">
            <h1 class="font-display text-4xl md:text-6xl font-black tracking-tighter text-white mb-4">
                Writing<span class="text-gray-600">.</span>
            </h1>
            <p class="text-gray-400 text-sm md:text-base max-w-2xl leading-relaxed" data-i18n="blog.intro">Practical notes on Product Management, Data Analyst, Data Science, AI Engineering, Marketing, and Ebook mindmap summaries by Pandu Pramana Atmaja.</p>
            <div class="mt-3 text-xs font-mono text-gray-500"><span data-i18n="blog.byline">By</span> <a href="../about/index.html" rel="author" class="text-gray-300 hover:text-white underline">Pandu Pramana Atmaja</a> &bull; Updated <time datetime="${TODAY}">${fmtDate(TODAY)}</time></div>
        </div>

        <nav class="topic-bar" role="tablist" aria-label="Filter articles by topic">
${tabsHtml}
        </nav>

        <div class="post-grid" id="post-grid">
${cardsHtml}
        </div>
        <div class="topic-empty" id="topic-empty" data-i18n="blog.empty">No articles in this topic yet.</div>

        <section class="book-shelf" id="book-shelf" aria-label="Ebook and Mindmap Shelf">
            <h2 data-i18n="blog.shelf.title">Book &amp; Mindmap Shelf</h2>
            <p data-i18n="blog.shelf.desc">Original paraphrased notes from books I read, paired with interactive mindmaps.</p>
${shelfCardsHtml}
        </section>

        <section class="geo-faq-section not-typeset" aria-label="Blog &amp; Insights FAQ">
            <h2>Blog &amp; Insights FAQ</h2>
            <div class="geo-faq-list">
                <details class="geo-faq-item">
                    <summary>What topics does Pandu Pramana write about on this blog?</summary>
                    <p>He publishes practical playbooks across Product Management, Data Analysis (SQL, GA4, Mixpanel, Google BI), Data Science, AI Engineering (LLM evals), Marketing funnel metrics, and original book notes with interactive mindmaps.</p>
                </details>
                <details class="geo-faq-item">
                    <summary>Can readers or RSS aggregators subscribe to new articles?</summary>
                    <p>Yes—this blog publishes a standard RSS 2.0 feed at /rss.xml and structured AI discovery files at /llms.txt and /llms-full.txt.</p>
                </details>
            </div>
        </section>

    </main>

    <footer class="site-footer">
        <div class="site-footer-top">
            <a href="../index.html" class="site-footer-home" aria-label="Back to Home">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13L5 8L10 3"/></svg>
                <span>Back to Home</span>
            </a>
            <nav class="site-footer-nav" aria-label="Footer navigation">
                <a href="../about/index.html">About</a>
                <a href="../resume/index.html">Resume / CV</a>
                <a href="../projects/index.html">Projects</a>
                <a href="../credentials/index.html">Credentials</a>
                <a href="../blog/index.html" aria-current="page">Blog</a>
            </nav>
        </div>
        <div class="site-footer-bottom">
            <div class="site-footer-copy">&copy; 2026 Pandu Pramana Atmaja</div>
            <div class="site-footer-social">
                <a href="https://github.com/pandooat" target="_blank" rel="noopener noreferrer">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.15-.02-2.09-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.08 11.08 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>
                    <span>GitHub</span>
                </a>
                <a href="https://www.linkedin.com/in/pandupramana/" target="_blank" rel="noopener noreferrer">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                    <span>LinkedIn</span>
                </a>
            </div>
        </div>
    </footer>

    <script src="../assets/js/analytics.js" defer></script>
    <script src="../assets/js/i18n-blog.js" defer></script>
    <script src="../assets/js/i18n-toggle.js" defer></script>
    <script src="../assets/js/blog-hub.js" defer></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(root, "blog/index.html"), html, "utf8");
  console.log("wrote blog/index.html");
}

function updateHomeBlogSlider() {
  const file = path.join(root, "index.html");
  if (!fs.existsSync(file)) return;
  let html = fs.readFileSync(file, "utf8");
  const startMark = "<!-- HOME_BLOG_SLIDER:START -->";
  const endMark = "<!-- HOME_BLOG_SLIDER:END -->";
  if (!html.includes(startMark) || !html.includes(endMark)) return;

  const sorted = [...POSTS].sort((a, b) =>
    String(b.updated || b.date).localeCompare(String(a.updated || a.date))
  );

  const cardsHtml = sorted.map((p) => {
    const cat = catMap[p.category];
    const displayDate = p.updated || p.date;
    return `                    <a href="blog/${p.slug}.html" class="home-blog-card" data-cursor-hover>
                        <div class="home-blog-thumb">
                            <img src="${p.image}" alt="${esc(p.title)}" width="1280" height="720" loading="lazy" decoding="async">
                            <span class="home-blog-badge t-${p.category}" data-i18n="blog.topic.${p.category}">${esc(cat.label)}</span>
                        </div>
                        <div class="home-blog-body">
                            <div class="home-blog-meta"><time datetime="${displayDate}">${fmtDate(displayDate)}</time> &bull; ${p.readMin} min read</div>
                            <h3 class="home-blog-title" data-i18n="blog.post.${p.slug}.t">${esc(p.title)}</h3>
                            <p class="home-blog-desc" data-i18n="blog.post.${p.slug}.d">${esc(p.summary)}</p>
                            <span class="home-blog-cta" data-i18n="home.blog.read">Read article</span>
                        </div>
                    </a>`;
  }).join("\n");

  const sliderRe = /<!-- HOME_BLOG_SLIDER:START -->[\s\S]*?<!-- HOME_BLOG_SLIDER:END -->/;
  html = html.replace(sliderRe, `${startMark}\n${cardsHtml}\n                    ${endMark}`);

  const latestDate = sorted.length ? (sorted[0].updated || sorted[0].date) : TODAY;
  const metaRe = /<!-- HOME_BLOG_META:START -->[\s\S]*?<!-- HOME_BLOG_META:END -->/;
  html = html.replace(
    metaRe,
    `<!-- HOME_BLOG_META:START -->Updated ${fmtDate(latestDate)} &middot; ${sorted.length} articles<!-- HOME_BLOG_META:END -->`
  );

  fs.writeFileSync(file, html, "utf8");
  console.log("updated homepage blog slider in index.html");
}

// ---------------------------------------------------------------------------
// 7. Regenerate rss.xml, update sitemap.xml, llms.txt, llms-full.txt, robots.txt
// ---------------------------------------------------------------------------
function writeRss() {
  const items = POSTS.map((p) => {
    const link = `${SITE}/blog/${p.slug}.html`;
    const cat = p.rssCategory || catMap[p.category].label;
    const desc = p.rssSummary || p.summary;
    return `    <item>
      <title>${esc(p.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${fmtRssDate(p.date)}</pubDate>
      <category>${esc(cat)}</category>
      <description>${esc(desc)}</description>
    </item>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Pandu Pramana Atmaja — Product, Data, AI, Marketing &amp; Book Notes Blog</title>
    <link>${SITE}/blog/</link>
    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Practical breakdowns on Product Management, Data Analyst (SQL, GA4, Mixpanel), Data Science, AI Engineering, Marketing funnels, and Ebook mindmap notes by Pandu Pramana Atmaja.</description>
    <language>en</language>
    <lastBuildDate>${fmtRssDate(TODAY)}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  fs.writeFileSync(path.join(root, "rss.xml"), xml, "utf8");
  console.log("wrote rss.xml");
}

function updateSitemap() {
  const file = path.join(root, "sitemap.xml");
  let xml = fs.readFileSync(file, "utf8").replaceAll(OLD_ORIGIN, SITE);
  for (const p of POSTS) {
    const loc = `${SITE}/blog/${p.slug}.html`;
    if (!xml.includes(`<loc>${loc}</loc>`)) {
      const entry = `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${p.date}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
      xml = xml.replace("</urlset>", entry + "</urlset>");
    }
  }
  for (const slug of Object.keys(MINDMAPS)) {
    const loc = `${SITE}/blog/mindmaps/${slug}.html`;
    if (!xml.includes(`<loc>${loc}</loc>`)) {
      const entry = `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.75</priority>\n  </url>\n`;
      xml = xml.replace("</urlset>", entry + "</urlset>");
    }
  }
  fs.writeFileSync(file, xml, "utf8");
  console.log("updated sitemap.xml");
}

function updateLlmsAndRobots() {
  const llmsPath = path.join(root, "llms.txt");
  let llms = fs.readFileSync(llmsPath, "utf8").replaceAll(OLD_ORIGIN, SITE);
  const blogSection =
    "## Blog Essays & Book Mindmaps\n" +
    POSTS.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}.html)`).join("\n") +
    "\n" +
    Object.entries(MINDMAPS)
      .map(([slug, m]) => `- [${m.title} — Interactive Book Mindmap](${SITE}/blog/mindmaps/${slug}.html)`)
      .join("\n") +
    "\n";
  llms = llms.replace(/## Blog Essays[\s\S]*$/, blogSection);
  fs.writeFileSync(llmsPath, llms, "utf8");

  const llmsFullPath = path.join(root, "llms-full.txt");
  fs.writeFileSync(llmsFullPath, fs.readFileSync(llmsFullPath, "utf8").replaceAll(OLD_ORIGIN, SITE), "utf8");

  // robots.txt: explicitly welcome search discovery & user-retrieval AI crawlers + wildcard default
  const robotsTxt = `# robots.txt for Pandu Pramana Atmaja — Portfolio & Blog
# Welcomes traditional search engines (SEO) and AI search/retrieval crawlers (AEO & GEO).

User-agent: *
Allow: /
Disallow: /.antislop-pixel/

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: GPTBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${SITE}/sitemap.xml
# AI Agent & LLM Discovery Index: ${SITE}/llms.txt
`;
  fs.writeFileSync(path.join(root, "robots.txt"), robotsTxt, "utf8");
  console.log("updated llms.txt, llms-full.txt, robots.txt");
}

writeI18nBlog();
writeArticleIdBundles();
writePosts();
writeMindmaps();
writeTemplates();
writeBlogIndex();
updateHomeBlogSlider();
writeRss();
updateSitemap();
updateLlmsAndRobots();
console.log("Done!");
