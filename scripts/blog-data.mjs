// Single source of truth for the blog hub & articles.
// Run `node scripts/build-blog.mjs` after editing to regenerate blog hub, articles,
// category-scoped sidebars, scrollspy TOCs, mindmaps, rss.xml, sitemap.xml, llms.txt & i18n-blog.js.

export const SITE = "https://pandupramana.my.id";

export const CATEGORIES = [
  { slug: "product-management", label: "Product Management", labelId: "Product Management" },
  { slug: "data-analyst", label: "Data Analyst", labelId: "Data Analyst" },
  { slug: "data-science", label: "Data Science", labelId: "Data Science" },
  { slug: "ai-engineer", label: "AI Engineer", labelId: "AI Engineer" },
  { slug: "ebook", label: "Ebook & Book Notes", labelId: "Ebook & Catatan Buku" },
  { slug: "marketing", label: "Marketing", labelId: "Marketing" },
  { slug: "career", label: "Career & Craft", labelId: "Karier & Craft" },
];

export const POSTS = [
  {
    slug: "ai-trends-2026-agentic-workflows-mcp-evals",
    generated: true,
    category: "ai-engineer",
    title: "AI Trends 2026: Agentic Workflows, MCP, Model Routing & Evals in Production",
    titleId: "Tren AI 2026: Agentic Workflows, MCP, Model Routing & Evals di Produksi",
    summary: "An interactive field report on the five AI engineering shifts defining late 2026: agentic loops, MCP & A2A interoperability, frontier + SLM model routing, trajectory evals, and enterprise guardrails.",
    summaryId: "Laporan lapangan interaktif tentang lima pergeseran AI engineering akhir 2026: agentic loops, interoperabilitas MCP & A2A, model routing frontier + SLM, trajectory evals, dan guardrail enterprise.",
    date: "2026-12-03",
    readMin: 8,
    image: "assets/images/blog-ai-trends-2026.webp",
    section: "AI Engineer · Field Report",
    keywords: ["AI trends 2026", "agentic AI workflows", "Model Context Protocol MCP", "AI model routing SLM", "evaluation-driven development AI evals", "enterprise AI governance"],
    howToSteps: [
      "Replace one-off tool glue code with standardized MCP servers and scoped permissions",
      "Pair a frontier reasoning model for planning with a fast SLM for high-volume structured subtasks",
      "Build a versioned golden dataset and track multi-step trajectory pass rates (pass^k) in CI",
      "Instrument full trace observability across tool calls, token cost, and p95 latency",
      "Add graduated human-in-the-loop approval checkpoints before destructive or external actions",
    ],
  },
  {
    slug: "book-note-the-mom-test",
    generated: true,
    category: "ebook",
    title: "Book Note: The Mom Test — Ask Better Questions, Get Honest Answers",
    titleId: "Catatan Buku: The Mom Test — Bertanya Lebih Baik, Dapat Jawaban Jujur",
    summary: "An original-words summary of Rob Fitzpatrick's The Mom Test: three rules for customer discovery interviews, how to spot compliments, fluff, and feature requests, plus an interactive mindmap.",
    summaryId: "Ringkasan dengan kata-kata sendiri dari The Mom Test karya Rob Fitzpatrick: tiga aturan wawancara pelanggan, cara mengenali pujian, basa-basi, dan permintaan fitur, plus mindmap interaktif.",
    date: "2026-12-02",
    readMin: 7,
    image: "assets/images/blog-ebook-mom-test.webp",
    section: "Ebook · Customer Discovery",
    keywords: ["The Mom Test summary", "customer discovery interviews", "Rob Fitzpatrick book note", "product discovery questions", "book mindmap"],
    book: {
      author: "Rob Fitzpatrick",
      year: 2013,
      mindmap: "mindmaps/the-mom-test.html",
      ideas: ["Talk about their life", "Past specifics > future opinions", "Listen more", "Commitment & advancement"],
    },
  },
  {
    slug: "product-prioritization-rice-vs-ice",
    generated: true,
    category: "product-management",
    title: "RICE vs ICE: How to Pick a Prioritization Model Your Team Will Actually Use",
    titleId: "RICE vs ICE: Cara Memilih Model Prioritas yang Benar-Benar Dipakai Tim",
    summary: "Compare RICE and ICE scoring frameworks side by side: exact formulas, worked backlog math, pros and cons, and a practical decision rule for Product Managers.",
    summaryId: "Bandingkan framework RICE dan ICE secara langsung: rumus lengkap, contoh hitungan backlog, kelebihan dan kekurangan, serta panduan memilihnya untuk Product Manager.",
    date: "2026-12-02",
    readMin: 7,
    image: "assets/images/blog-product-management.webp",
    section: "Product Management · Prioritization",
    keywords: ["RICE vs ICE", "product prioritization framework", "RICE score formula", "backlog prioritization", "product management"],
  },
  {
    slug: "sql-cohort-retention-analysis",
    generated: true,
    category: "data-analyst",
    title: "SQL Cohort Retention Analysis, Step by Step (Copy-Paste Query)",
    titleId: "Analisis Retensi Kohort dengan SQL, Langkah demi Langkah (Query Siap Pakai)",
    summary: "Build a weekly user retention table in plain PostgreSQL: define cohorts, deduplicate active weeks, compute retention rates, and avoid common date-truncation pitfalls.",
    summaryId: "Bangun tabel retensi pengguna mingguan dengan PostgreSQL: tentukan kohort, deduplikasi minggu aktif, hitung persentase retensi, dan hindari jebakan zona waktu.",
    date: "2026-12-02",
    readMin: 7,
    image: "assets/images/blog-data-analyst.webp",
    section: "Data Analyst · SQL",
    keywords: ["SQL cohort retention analysis", "PostgreSQL retention query", "weekly cohort table SQL", "product analytics SQL", "data analyst playbook"],
    howToSteps: [
      "Define each user's signup cohort week using DATE_TRUNC",
      "Deduplicate user activity events per active week",
      "Join cohorts to activity and compute week offset",
      "Divide active users by cohort size to calculate retention percentage",
      "Pivot and audit incomplete trailing cohorts",
    ],
  },
  {
    slug: "data-science-for-product-teams",
    generated: true,
    category: "data-science",
    title: "Where Data Science Actually Helps a Product Team (and Where It Doesn't)",
    titleId: "Di Mana Data Science Benar-Benar Membantu Tim Produk (dan Di Mana Tidak)",
    summary: "A practical framework for deciding when a product problem needs forecasting, experimentation, clustering, or ranking versus a straightforward SQL query or rule.",
    summaryId: "Kerangka praktis untuk menentukan kapan masalah produk butuh forecasting, eksperimen, segmentasi, atau ranking dibanding cukup query SQL atau aturan sederhana.",
    date: "2026-12-02",
    readMin: 7,
    image: "assets/images/blog-data-science.webp",
    section: "Data Science · Applied",
    keywords: ["data science for product teams", "when to use machine learning", "product data science use cases", "SQL vs ML model", "applied data science"],
  },
  {
    slug: "ai-evals-for-llm-features",
    generated: true,
    category: "ai-engineer",
    title: "Evaluating LLM Features: A Practical Quality, Cost and Latency Checklist",
    titleId: "Mengevaluasi Fitur LLM: Checklist Praktis Kualitas, Biaya, dan Latensi",
    summary: "Ship reliable AI features with repeatable LLM evaluations: build a golden dataset, score quality rubrics, track token cost and p95 latency, and gate CI releases.",
    summaryId: "Rilis fitur AI yang andal dengan evaluasi LLM terukur: bangun golden dataset, susun rubrik kualitas, pantau biaya token dan latensi p95, serta pasang gate di CI.",
    date: "2026-12-02",
    readMin: 8,
    image: "assets/images/blog-ai-engineer.webp",
    section: "AI Engineer · Evaluation",
    keywords: ["LLM evaluation checklist", "AI evals", "golden dataset LLM", "LLM cost and latency p95", "AI engineering"],
    howToSteps: [
      "Collect 50 to 200 representative test inputs including edge cases",
      "Define binary or short-scale scoring rubrics for output quality",
      "Benchmark cost per request and p50/p95 latency under load",
      "Automate regression gates in CI before merging prompt or model changes",
      "Sample production logs and feed real failures back into the golden dataset",
    ],
  },
  {
    slug: "marketing-funnel-metrics-that-matter",
    generated: true,
    category: "marketing",
    title: "Marketing Funnel Metrics That Matter: From Click to Payback",
    titleId: "Metrik Funnel Marketing yang Penting: Dari Klik hingga Balik Modal",
    summary: "Map the exact metrics for every marketing funnel stage, calculate CAC, ROAS, LTV:CAC, and payback period, and spot attribution traps before they distort spend.",
    summaryId: "Petakan metrik inti di tiap tahap funnel marketing, hitung CAC, ROAS, LTV:CAC, dan payback period, serta kenali jebakan atribusi yang menyesatkan anggaran.",
    date: "2026-12-02",
    readMin: 7,
    image: "assets/images/blog-marketing.webp",
    section: "Marketing · Funnel Analytics",
    keywords: ["marketing funnel metrics", "CAC vs ROAS", "CAC payback period formula", "LTV CAC ratio", "growth marketing analytics"],
  },
  {
    slug: "controlled-experiment-product-growth",
    generated: false,
    category: "product-management",
    title: "Treating Every Product Release Like a Controlled Experiment (+40% Engagement)",
    titleId: "Memperlakukan Setiap Rilis Produk sebagai Eksperimen Terkontrol (+40% Engagement)",
    summary: "How scientific rigor from Food Science & QA translates into structured A/B testing, direct customer feedback loops, and measurable engagement growth at OXO.",
    summaryId: "Bagaimana ketelitian ilmiah dari Ilmu Pangan & QA diterjemahkan menjadi A/B testing terstruktur, umpan balik pelanggan langsung, dan pertumbuhan engagement terukur di OXO.",
    date: "2026-12-01",
    readMin: 5,
    image: "assets/images/pandu-blog-1.webp",
    section: "Product Management · Growth",
    rssSummary: "How scientific rigor from Food Science and Quality Control translates into structured A/B testing, direct customer feedback loops, and +40% engagement growth at OXO.",
    rssCategory: "Product Growth",
  },
  {
    slug: "sql-ga4-mixpanel-product-funnel",
    generated: false,
    category: "data-analyst",
    title: "Building a Clean Product Analytics Stack: SQL, GA4, and Mixpanel for Funnel Decisions",
    titleId: "Membangun Stack Product Analytics yang Bersih: SQL, GA4, dan Mixpanel untuk Keputusan Funnel",
    summary: "A practical Data Analyst & Product Manager playbook for event taxonomy, SQL cohort modeling, GA4 acquisition, and Mixpanel funnel diagnostics.",
    summaryId: "Panduan praktis Data Analyst & Product Manager untuk event taxonomy, pemodelan kohort SQL, akuisisi GA4, dan diagnosis funnel Mixpanel.",
    date: "2026-11-20",
    readMin: 6,
    image: "assets/images/pandu-blog-2.webp",
    section: "Data Analytics · Business Intelligence",
    rssSummary: "A practical Data Analyst and Product Manager framework for event taxonomy, SQL cohort modeling, GA4 acquisition tracking, and Mixpanel funnel diagnostics.",
    rssCategory: "Data Analytics & BI",
  },
  {
    slug: "food-science-japan-qc-to-data-pm",
    generated: false,
    category: "career",
    title: "From Food Science & Quality Control in Japan to Data Analytics & Product Management",
    titleId: "Dari Ilmu Pangan & Quality Control di Jepang ke Data Analytics & Product Management",
    summary: "How B.Sc. Food Science at UNS, -10% QA/QC defect reduction, and 10 months of Quality Control at Hanamaruki in Japan built my data and product discipline.",
    summaryId: "Bagaimana S.Si. Ilmu Pangan UNS, penurunan cacat QA/QC -10%, dan 10 bulan Quality Control di Hanamaruki Jepang membentuk disiplin data dan produk saya.",
    date: "2026-11-10",
    readMin: 5,
    image: "assets/images/pandu-blog-3.webp",
    section: "Career & Craft · Measurement",
    rssSummary: "How a B.Sc. in Food Science, -10% defect reduction, and 10 months of Quality Control at Hanamaruki in Japan built a data and product discipline.",
    rssCategory: "Career & Craft",
  },
  {
    slug: "voice-of-customer-to-roadmap",
    generated: false,
    category: "product-management",
    title: "Turning Voice-of-Customer Signals Into Prioritized Product Roadmaps",
    titleId: "Mengubah Sinyal Voice-of-Customer Menjadi Roadmap Produk yang Terprioritas",
    summary: "Lessons from OXO and Cryptonus Indonesia on combining direct customer discovery with funnel data to prioritize features that drive lasting retention.",
    summaryId: "Pelajaran dari OXO dan Cryptonus Indonesia tentang menggabungkan customer discovery langsung dengan data funnel untuk memprioritaskan fitur yang menjaga retensi.",
    date: "2026-10-15",
    readMin: 5,
    image: "assets/images/pandu-blog-4.webp",
    section: "Product Discovery · Prioritization",
    rssSummary: "Lessons from OXO and Cryptonus Indonesia on combining direct customer discovery with funnel data to prioritize features that drive lasting retention.",
    rssCategory: "Product Discovery",
  },
];

// Additional self-contained <50-word FAQs appended to the 4 existing essays (bringing each from 3 -> 5 FAQs)
export const LEGACY_EXTRA_FAQS = {
  "controlled-experiment-product-growth": [
    {
      q: "What makes a product release a controlled experiment?",
      a: "A controlled release states one falsifiable hypothesis, isolates a single primary variable, tracks a clear success metric alongside guardrails, and compares a test cohort against an untouched control group before rolling out broadly.",
    },
    {
      q: "Why should teams define guardrail metrics before launching an A/B test?",
      a: "Guardrail metrics such as error rate, page load speed, or churn protect product health. Without them, a short-term lift in clicks can mask regressions that hurt long-term user retention.",
    },
  ],
  "sql-ga4-mixpanel-product-funnel": [
    {
      q: "Why use both GA4 and Mixpanel instead of just one analytics tool?",
      a: "GA4 excels at acquisition channel attribution and web traffic reporting, while Mixpanel specializes in event-level user funnels and retention cohorts. Combining both with a SQL warehouse gives complete end-to-end visibility.",
    },
    {
      q: "What should a clean event taxonomy include before engineering instruments tracking?",
      a: "A clean taxonomy documents each event name in consistent verb-noun format, required properties, data types, trigger location, and the exact product decision the event informs.",
    },
  ],
  "food-science-japan-qc-to-data-pm": [
    {
      q: "How do Japanese Quality Control habits transfer to software Product Management?",
      a: "Japanese Quality Control trains teams to document standard baselines, investigate root causes instead of symptoms, and verify every process tweak with objective measurements—the exact discipline behind reliable product experimentation.",
    },
    {
      q: "Can someone without a computer science degree succeed in Data Analytics and PM?",
      a: "Yes. Scientific degrees teach experimental design, statistical rigor, and structured problem solving. Pairing that foundation with SQL, BI tools, and hands-on product shipping builds strong analytical Product Managers.",
    },
  ],
  "voice-of-customer-to-roadmap": [
    {
      q: "How often should a Product Manager review Voice-of-Customer logs?",
      a: "Review support tickets, user interviews, and community feedback weekly to spot urgent regressions, and synthesize tagged themes monthly before quarterly roadmap prioritization sessions.",
    },
    {
      q: "What is the best way to close the loop with users after shipping a requested fix?",
      a: "Notify the exact users who reported the friction via changelog or direct follow-up, then measure whether their activation or retention improved in Mixpanel or SQL cohorts.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Full SEO + AEO + GEO structured articles (900-1,300 words, Definition-first H2,
// H2/H3 skeleton, styled tables, callouts, copyable code boxes, 5 <50w FAQs).
// ---------------------------------------------------------------------------
export const CONTENT = {
  "ai-trends-2026-agentic-workflows-mcp-evals": {
    tldr: "Late-2026 <dfn>production AI engineering</dfn> has moved beyond single-turn chat prompts into autonomous infrastructure built on five pillars: bounded agentic loops, standardized <strong>Model Context Protocol (MCP)</strong> tool connectors, tiered frontier-plus-SLM model routing, trajectory-level evaluations (<code>pass^k</code>), and runtime governance with human-in-the-loop checkpoints.",
    body: `
<h2>What Changed in AI Engineering in 2026?</h2>
<p>Over the past year, the gap between impressive AI demos and reliable production software has narrowed around a clear architectural consensus. Teams are no longer competing on who can write the cleverest single prompt inside a chat box. Instead, <dfn>AI engineering</dfn> now looks much closer to distributed systems engineering: designing goal-driven agent loops, standardizing tool boundaries, routing requests across models by cost and latency, and gating every change behind automated evaluations.</p>
<p>Developer adoption data tells a grounded story too. Industry surveys show engineers actively use AI across <strong>60%+</strong> of their daily workflows, yet fully delegate only <strong>10%–20%</strong> of tasks end-to-end. The winning pattern is not unchecked autonomy—it is <strong>bounded autonomy with crisp human checkpoints</strong>.</p>

<div class="callout-card callout-sky not-typeset">
    <div class="callout-label">Field Signal · Late 2026 Snapshot</div>
    <ul>
        <li><strong>Interoperability won:</strong> Model Context Protocol (MCP) replaced brittle custom API wrappers across IDEs, CLI agents, and internal enterprise data connectors.</li>
        <li><strong>Economics forced architecture:</strong> Calling a heavy reasoning model for every extraction step breaks unit margins; tiered model routing is now table stakes.</li>
        <li><strong>Vibe-checking is dead:</strong> Multi-step agents fail silently unless teams run repeatable trajectory evals and inspect full tool-call traces.</li>
    </ul>
</div>

<h2>Interactive AI Stack Trend Explorer</h2>
<p>Use the interactive switcher below to compare how each layer of the AI engineering stack evolved from 2024 prototypes to late-2026 production standards.</p>

<div class="ai-lab not-typeset" aria-label="Interactive AI Stack Trend Explorer">
    <div class="ai-lab-head">
        <span class="ai-lab-kicker">INTERACTIVE LAB 01 · TREND EXPLORER</span>
        <span class="ai-lab-hint">Select a layer to inspect the architecture shift</span>
    </div>
    <div class="ai-tab-row" role="tablist" aria-label="AI engineering trend layers">
        <button type="button" class="ai-tab-btn" role="tab" aria-selected="true" data-ai-tab="agents">Agentic Loops</button>
        <button type="button" class="ai-tab-btn" role="tab" aria-selected="false" data-ai-tab="mcp">MCP &amp; A2A</button>
        <button type="button" class="ai-tab-btn" role="tab" aria-selected="false" data-ai-tab="routing">Model Routing</button>
        <button type="button" class="ai-tab-btn" role="tab" aria-selected="false" data-ai-tab="evals">EDD &amp; Evals</button>
        <button type="button" class="ai-tab-btn" role="tab" aria-selected="false" data-ai-tab="governance">Governance</button>
    </div>

    <div class="ai-panel" data-ai-panel="agents">
        <div class="ai-panel-title">From Single-Turn Chatbots to Bounded Agent Loops</div>
        <div class="ai-shift-grid">
            <div class="ai-shift-box">
                <div class="ai-shift-label">2024 Prototype Pattern</div>
                <p>One long prompt generates text in a single shot; humans manually copy-paste outputs into code, SQL, or tickets.</p>
            </div>
            <div class="ai-shift-box is-now">
                <div class="ai-shift-label">2026 Production Standard</div>
                <p>Goal-driven loops (plan → call tools → verify output → recover) plus specialized subagents for coding, testing, and security review.</p>
            </div>
        </div>
        <div class="ai-panel-foot"><strong>Reality check:</strong> Engineers use AI on 60%+ of tasks but fully delegate only 10–20%. Keep high-risk steps behind explicit review gates.</div>
    </div>

    <div class="ai-panel" data-ai-panel="mcp" hidden>
        <div class="ai-panel-title">Universal Tooling via Model Context Protocol (MCP) &amp; A2A</div>
        <div class="ai-shift-grid">
            <div class="ai-shift-box">
                <div class="ai-shift-label">2024 Prototype Pattern</div>
                <p>Custom JSON schemas and bespoke Python/JS glue code duplicated separately for every model provider and internal tool.</p>
            </div>
            <div class="ai-shift-box is-now">
                <div class="ai-shift-label">2026 Production Standard</div>
                <p>Standardized MCP servers expose databases, repos, and SaaS APIs once; Agent-to-Agent (A2A) manifests allow safe cross-team delegation.</p>
            </div>
        </div>
        <div class="ai-panel-foot"><strong>Practical win:</strong> Build one audited MCP server per internal domain (analytics warehouse, CRM, issue tracker) instead of N×M custom connectors.</div>
    </div>

    <div class="ai-panel" data-ai-panel="routing" hidden>
        <div class="ai-panel-title">Cost-Aware Routing: Reasoning Models + Fast SLMs</div>
        <div class="ai-shift-grid">
            <div class="ai-shift-box">
                <div class="ai-shift-label">2024 Prototype Pattern</div>
                <p>Route 100% of traffic—classification, formatting, and complex reasoning alike—to the largest flagship model.</p>
            </div>
            <div class="ai-shift-box is-now">
                <div class="ai-shift-label">2026 Production Standard</div>
                <p>Reserve inference-time reasoning models for task decomposition and hard edge cases; route high-volume extraction and validation to low-latency SLMs.</p>
            </div>
        </div>
        <div class="ai-panel-foot"><strong>Margin rule:</strong> Track cost per completed workflow—not just price per million tokens—together with p95 end-to-end latency.</div>
    </div>

    <div class="ai-panel" data-ai-panel="evals" hidden>
        <div class="ai-panel-title">Evaluation-Driven Development (EDD) &amp; Trajectory Metrics</div>
        <div class="ai-shift-grid">
            <div class="ai-shift-box">
                <div class="ai-shift-label">2024 Prototype Pattern</div>
                <p>Manual spot-checking on 5 happy-path examples and trusting static public leaderboards prone to benchmark contamination.</p>
            </div>
            <div class="ai-shift-box is-now">
                <div class="ai-shift-label">2026 Production Standard</div>
                <p>Domain-specific golden datasets, multi-step trajectory grading, repeated-run reliability (<code>pass^k</code>), and full trace observability in CI/CD.</p>
            </div>
        </div>
        <div class="ai-panel-foot"><strong>Deep dive:</strong> Pair this with our <a href="ai-evals-for-llm-features.html">LLM Evals Quality, Cost &amp; Latency Checklist</a> before shipping prompt changes.</div>
    </div>

    <div class="ai-panel" data-ai-panel="governance" hidden>
        <div class="ai-panel-title">Runtime Guardrails, Audit Trails &amp; Graduated Autonomy</div>
        <div class="ai-shift-grid">
            <div class="ai-shift-box">
                <div class="ai-shift-label">2024 Prototype Pattern</div>
                <p>System prompt instructions asking the model politely not to leak data or run destructive queries, with no runtime enforcement.</p>
            </div>
            <div class="ai-shift-box is-now">
                <div class="ai-shift-label">2026 Production Standard</div>
                <p>Least-privilege scoped tokens, deterministic policy checks before write/send actions, immutable tool-call audit logs, and human approval thresholds.</p>
            </div>
        </div>
        <div class="ai-panel-foot"><strong>Enterprise takeaway:</strong> Autonomous agents scale mistakes as fast as they scale wins—treat agent permissions like production IAM roles.</div>
    </div>
</div>

<h2>The Five Shifts Shaping Production AI</h2>
<p>Looking across engineering teams and enterprise deployments in late 2026, five concrete shifts separate durable AI products from fragile prototypes.</p>

<h3>1. Agentic Workflows and Multi-Agent Orchestration</h3>
<p>Modern AI systems treat the model as an orchestration loop rather than a text generator. Given an objective—such as diagnosing a funnel drop-off, refactoring a service, or triaging customer escalations—an agent breaks the work into steps, invokes tools, inspects the result, and retries when a check fails. Rather than cramming every instruction into one bloated mega-agent, mature teams separate responsibilities across specialized subagents (research, implementation, verification) with explicit handoff contracts.</p>

<h3>2. Model Context Protocol (MCP) and A2A Standardization</h3>
<p>Previously, connecting three models to five internal tools required fifteen custom integrations. With the <strong>Model Context Protocol (MCP)</strong> maturing into a universal standard across AI IDEs, CLI coding agents, and enterprise platforms, teams expose data sources and operational actions once behind a single typed interface. Alongside MCP, <strong>Agent-to-Agent (A2A)</strong> capability manifests let specialized agents delegate subtasks safely across service boundaries, while MCP Apps bring structured interactive views directly into agent workflows.</p>

<h3>3. Model Routing: Frontier Reasoning + Fast SLMs</h3>
<p>Inference-time reasoning models dramatically improved reliability on complex planning, debugging, and multi-constraint logic—but running them on every routine classification or JSON extraction step destroys both p95 latency and unit economics. Production architectures now combine a frontier reasoning model at the planning layer with fast, inexpensive Small Language Models (SLMs) and prompt/KV-cache optimizations for deterministic execution loops.</p>

<div class="geo-table-wrap not-typeset">
    <table class="geo-table">
        <caption>Practical 2026 Model Routing Matrix by Workload Type</caption>
        <thead>
            <tr>
                <th>Workload Layer</th>
                <th>Recommended Tier</th>
                <th>Primary Bottleneck</th>
                <th>Verification Check</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>Architecture &amp; Multi-Step Planning</strong></td>
                <td>Frontier reasoning model</td>
                <td>Logic accuracy &amp; edge cases</td>
                <td>Human plan approval + schema validation</td>
            </tr>
            <tr>
                <td><strong>Tool Execution &amp; Code/SQL Drafting</strong></td>
                <td>Mid-tier coding/tool model</td>
                <td>Tool-call precision &amp; context window</td>
                <td>Automated unit tests, SQL dry-run, linter</td>
            </tr>
            <tr>
                <td><strong>Classification, Tagging &amp; Routing</strong></td>
                <td>Small Language Model (SLM)</td>
                <td>p95 latency &amp; cost per 1K calls</td>
                <td>Deterministic JSON schema + golden set accuracy</td>
            </tr>
            <tr>
                <td><strong>Multimodal Synthesis (Docs, Audio, UI)</strong></td>
                <td>Native multimodal model</td>
                <td>Grounding &amp; visual fidelity</td>
                <td>Citation grounding + screenshot inspection</td>
            </tr>
        </tbody>
    </table>
</div>

<h3>4. Evaluation-Driven Development (EDD) and Trajectory Evals</h3>
<p>Because agentic systems compound small errors across multiple turns, single-shot accuracy is no longer sufficient. Engineering teams now measure <strong>trajectory reliability</strong>—tracking whether an agent completes a task cleanly across repeated trials (<code>pass^k</code>), selects the right tool without redundant loops, and stays within token and latency budgets. Trace-level observability (logging every prompt, retrieval chunk, tool argument, and fallback) turns debugging from guesswork into repeatable root-cause analysis.</p>

<h3>5. Enterprise Governance, Audit Trails, and Human-in-the-Loop</h3>
<p>Organizations moving from isolated pilots to company-wide operating models quickly hit the trust gap. Prompt instructions alone cannot enforce security boundaries. Production deployments pair least-privilege API scopes, deterministic policy filters, full decision audit logs, and graduated autonomy—auto-executing read-only analysis while requiring human sign-off on financial, customer-facing, or production-write actions.</p>

<h2>Interactive Production AI Readiness Audit</h2>
<p>Toggle the gates your team already enforces in production to calculate your current AI maturity tier and see the highest-leverage next step.</p>

<div class="ai-lab not-typeset" data-ai-readiness
     data-tier-low="Tier 1 · Prototype (High Regression Risk)"
     data-tier-mid="Tier 2 · Controlled Pilot (Needs Hardening)"
     data-tier-high="Tier 3 · Production-Ready AI Architecture"
     data-next-prefix="Next highest-leverage step: "
     data-all-done="All 6 production gates active — ready to scale autonomous workflows safely."
     aria-label="Interactive Production AI Readiness Audit">
    <div class="ai-lab-head">
        <span class="ai-lab-kicker">INTERACTIVE LAB 02 · READINESS AUDIT</span>
        <span class="ai-lab-hint">Toggle each gate your team currently runs</span>
    </div>

    <div class="ai-gate-list">
        <button type="button" class="ai-gate-btn" aria-pressed="false" data-ai-gate data-ai-next="Build a 30–50 case versioned golden dataset before tuning prompts.">
            <span class="ai-gate-box" aria-hidden="true">&#10003;</span>
            <span>
                <span class="ai-gate-title">1. Versioned Golden Eval Suite</span>
                <span class="ai-gate-desc">Automated pass-rate &amp; trajectory checks run before every release.</span>
            </span>
        </button>
        <button type="button" class="ai-gate-btn" aria-pressed="false" data-ai-gate data-ai-next="Consolidate custom API wrappers behind scoped MCP tool servers.">
            <span class="ai-gate-box" aria-hidden="true">&#10003;</span>
            <span>
                <span class="ai-gate-title">2. Standardized MCP Tool Layer</span>
                <span class="ai-gate-desc">Typed tool contracts with least-privilege credentials per domain.</span>
            </span>
        </button>
        <button type="button" class="ai-gate-btn" aria-pressed="false" data-ai-gate data-ai-next="Split planning (reasoning model) from high-volume routing/extraction (SLM).">
            <span class="ai-gate-box" aria-hidden="true">&#10003;</span>
            <span>
                <span class="ai-gate-title">3. Tiered Model Routing</span>
                <span class="ai-gate-desc">Cost and p95 latency budgets enforced via frontier + SLM routing.</span>
            </span>
        </button>
        <button type="button" class="ai-gate-btn" aria-pressed="false" data-ai-gate data-ai-next="Log full multi-step traces (prompts, tool calls, tokens, and fallbacks).">
            <span class="ai-gate-box" aria-hidden="true">&#10003;</span>
            <span>
                <span class="ai-gate-title">4. Trace-Level Observability</span>
                <span class="ai-gate-desc">Inspectable logs for every tool invocation, retry, and failure mode.</span>
            </span>
        </button>
        <button type="button" class="ai-gate-btn" aria-pressed="false" data-ai-gate data-ai-next="Enforce deterministic runtime policy checks outside the system prompt.">
            <span class="ai-gate-box" aria-hidden="true">&#10003;</span>
            <span>
                <span class="ai-gate-title">5. Deterministic Runtime Guardrails</span>
                <span class="ai-gate-desc">Code-level validation and permission gates blocking unsafe writes.</span>
            </span>
        </button>
        <button type="button" class="ai-gate-btn" aria-pressed="false" data-ai-gate data-ai-next="Add explicit human-in-the-loop approval for external or irreversible actions.">
            <span class="ai-gate-box" aria-hidden="true">&#10003;</span>
            <span>
                <span class="ai-gate-title">6. Human-in-the-Loop Checkpoints</span>
                <span class="ai-gate-desc">Clear escalation rules separating auto-executed vs. reviewed actions.</span>
            </span>
        </button>
    </div>

    <div class="ai-meter-wrap" role="status" aria-live="polite">
        <div class="ai-meter-top">
            <span class="ai-meter-score" data-ai-score>0 / 6 (0%)</span>
            <span class="ai-meter-tier" data-ai-tier>Tier 1 · Prototype (High Regression Risk)</span>
        </div>
        <div class="ai-meter-rail" aria-hidden="true">
            <div class="ai-meter-fill" data-ai-fill></div>
        </div>
        <div class="ai-meter-foot">
            <span data-ai-advice>Next highest-leverage step: Build a 30–50 case versioned golden dataset before tuning prompts.</span>
            <button type="button" class="ai-reset-btn" data-ai-reset>Reset</button>
        </div>
    </div>
</div>

<h2>Practical 30-Day Adoption Plan for Product &amp; Engineering Teams</h2>
<p>If your team wants to adopt late-2026 AI patterns without getting trapped in framework churn, sequence the work in four weekly milestones:</p>
<ol>
    <li><strong>Week 1 — Pick one repeatable workflow and baseline it:</strong> Choose a high-frequency task with measurable cycle time or error rate (for example, funnel anomaly triage or support routing) and collect 30–50 real historical cases as your golden dataset.</li>
    <li><strong>Week 2 — Expose read-only tools via MCP:</strong> Wrap your analytics warehouse or internal docs behind a clean, read-only MCP server with strict schema validation and query timeouts.</li>
    <li><strong>Week 3 — Implement tiered routing + trace logging:</strong> Use a reasoning model for multi-step planning, route structured extraction to a fast SLM, and log cost per completed run alongside p95 latency.</li>
    <li><strong>Week 4 — Gate release with evals and human review:</strong> Require automated eval pass rates in CI and ship first in human-in-the-loop mode before expanding autonomy to low-risk actions.</li>
</ol>

<h2>Common Mistakes to Avoid</h2>
<div class="callout-card callout-rose not-typeset">
    <div class="callout-label">2026 AI Engineering Anti-Patterns</div>
    <ul>
        <li><strong>Over-engineering multi-agent swarms too early:</strong> Start with a single well-instrumented agent loop and deterministic code; add subagents only when context separation genuinely improves reliability.</li>
        <li><strong>Relying on prompts as security boundaries:</strong> Prompt wording guides behavior, not access control—enforce permissions and rate limits at the tool/API layer.</li>
        <li><strong>Chasing weekly model releases without an eval suite:</strong> Without your own domain golden set, switching models every month creates silent regressions disguised as upgrades.</li>
    </ul>
</div>

<h2>Key Takeaways and Conclusion</h2>
<div class="callout-card callout-emerald not-typeset">
    <div class="callout-label">Summary · Key Takeaways</div>
    <ul>
        <li>Late-2026 AI winners focus on <strong>workflow architecture, MCP standardization, and eval discipline</strong>—not clever one-off prompts.</li>
        <li>Pair frontier reasoning models with fast SLMs through model routing to balance reliability, cost, and p95 latency.</li>
        <li>Treat autonomy as a dial: start with read-only tools, trace observability, and human checkpoints before automating write actions.</li>
        <li>Continue with <a href="ai-evals-for-llm-features.html">Evaluating LLM Features: Quality, Cost and Latency</a> or <a href="data-science-for-product-teams.html">Where Data Science Actually Helps a Product Team</a>.</li>
    </ul>
</div>
`,
    faqs: [
      {
        q: "What are the biggest AI engineering trends in late 2026?",
        a: "The five defining shifts are bounded agentic workflows with multi-agent orchestration, Model Context Protocol (MCP) and A2A tool standardization, tiered model routing (frontier reasoning models + fast SLMs), Evaluation-Driven Development with trajectory metrics, and runtime enterprise governance.",
      },
      {
        q: "Why has Model Context Protocol (MCP) become the default standard for AI agents?",
        a: "MCP lets teams expose databases, repositories, and internal SaaS APIs once behind a typed, audited protocol instead of building and maintaining separate custom connectors for every AI model or IDE.",
      },
      {
        q: "When should a team use a Small Language Model (SLM) instead of a frontier reasoning model?",
        a: "Use frontier reasoning models for complex planning, architectural synthesis, and ambiguous edge cases. Route high-volume, structured tasks like classification, extraction, and validation to fast SLMs to cut token cost and p95 latency.",
      },
      {
        q: "How much work do software engineers actually delegate fully to AI agents?",
        a: "Industry surveys show developers actively use AI across more than 60% of their workflow, while fully delegating only around 10%–20% end-to-end. Collaborative loops with human review remain the most reliable production model.",
      },
      {
        q: "What is the first step to make an AI prototype production-ready?",
        a: "Build a versioned golden evaluation dataset of 30–50 realistic cases, add trace-level logging for prompts and tool calls, and enforce permissions at the tool API layer rather than inside system prompts.",
      },
    ],
  },

  "book-note-the-mom-test": {
    tldr: "<dfn>The Mom Test</dfn> by Rob Fitzpatrick (2013) is a practical playbook for running customer discovery interviews that produce honest evidence instead of polite compliments. Its core rule is simple: talk about the user's real life and past behavior, never pitch your idea early, and validate interest only through concrete commitments.",
    body: `
<h2>What Is The Mom Test?</h2>
<p><dfn>The Mom Test</dfn> is a customer interview framework created by entrepreneur and author Rob Fitzpatrick in 2013 that teaches founders and Product Managers how to ask questions even their own mother cannot lie to. Instead of asking whether an idea sounds good—which invites social politeness and false positives—the framework shifts every conversation toward verifiable facts from the customer's recent past.</p>
<p>This article is an original paraphrased study note summarizing the book's core concepts for product discovery teams. It is not a replacement for reading Rob Fitzpatrick's full book, which includes detailed interview transcripts and B2B sales scenarios.</p>

<div class="callout-card callout-sky not-typeset">
    <div class="callout-label">Core Principle · The Three Rules</div>
    <ul>
        <li><strong>Talk about their life instead of your idea:</strong> Explore how they handle the workflow today before mentioning your product.</li>
        <li><strong>Ask about specifics in the past instead of generics or future opinions:</strong> Past actions are factual; future promises are usually wishful thinking.</li>
        <li><strong>Talk less and listen more:</strong> Every minute spent pitching reduces your chance of uncovering an unexpected constraint.</li>
    </ul>
</div>

<h2>Why Honest Customer Conversations Matter</h2>
<p>Most failed products are not built because teams ignored users—they fail because teams asked leading questions that confirmed their own assumptions. When you pitch an app to friends, colleagues, or prospective customers, social norms pressure them to encourage you. You leave the meeting energized, spend months building, and launch to silence.</p>
<p>Clean customer discovery eliminates this waste before engineering writes a line of code. By separating genuine urgency from casual sympathy, you learn whether a problem is painful enough that users already spend time, workarounds, or budget trying to fix it.</p>

<h2>How The Mom Test Works</h2>
<p>Fitzpatrick organizes customer interviews around filtering out noisy signals, asking fact-anchored questions, and ending every conversation with a concrete test of commitment.</p>

<h3>Spotting and Deflecting Three Types of Bad Data</h3>
<p>Almost every misleading interview answer falls into one of three buckets: compliments, fluff, or premature feature requests. Recognizing them in real time lets you steer the conversation back to reality.</p>

<div class="geo-table-wrap not-typeset">
    <table class="geo-table">
        <caption>Three Types of Bad Interview Data and How to Redirect Them</caption>
        <thead>
            <tr>
                <th>Bad Signal</th>
                <th>What It Sounds Like</th>
                <th>Why It Misleads You</th>
                <th>Better Follow-Up Question</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>Compliments</strong></td>
                <td>"That's such a smart idea—I love it!"</td>
                <td>Protects your feelings without proving willingness to adopt or pay.</td>
                <td>"Thanks! Walk me through how you handled this last week without a tool."</td>
            </tr>
            <tr>
                <td><strong>Fluff (Generics &amp; Hypotheticals)</strong></td>
                <td>"I usually track everything" or "I would definitely buy that."</td>
                <td>Describes an idealized self-image rather than real behavior.</td>
                <td>"When was the last time that happened? What did you actually do step by step?"</td>
            </tr>
            <tr>
                <td><strong>Feature Requests / Ideas</strong></td>
                <td>"You should add an AI export button and Slack alerts."</td>
                <td>Jumps to a surface solution without exposing the underlying workflow pain.</td>
                <td>"Why would that matter in your day? How do you work around not having it now?"</td>
            </tr>
        </tbody>
    </table>
</div>

<h3>Separating Weak Questions from Mom-Test Questions</h3>
<p>A question passes the Mom Test if it reveals useful truth even when the listener wants to be nice. Compare typical founder questions against fact-based alternatives:</p>

<div class="geo-table-wrap not-typeset">
    <table class="geo-table">
        <caption>Weak Pitch Questions vs. Strong Mom-Test Discovery Questions</caption>
        <thead>
            <tr>
                <th>Fails the Mom Test (Opinion-Seeking)</th>
                <th>Passes the Mom Test (Fact-Seeking)</th>
                <th>Signal Uncovered</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>"Do you think this is a good idea?"</td>
                <td>"What is the hardest part about doing this task today?"</td>
                <td>Whether your target problem ranks among their real priorities.</td>
            </tr>
            <tr>
                <td>"Would you pay $20/month for this?"</td>
                <td>"What tools or workarounds are you already paying for right now?"</td>
                <td>Existing budget ownership and proof of active spend.</td>
            </tr>
            <tr>
                <td>"How often would you use an app like this?"</td>
                <td>"Talk me through the last time you ran into this issue."</td>
                <td>Actual frequency, context, and emotional friction.</td>
            </tr>
            <tr>
                <td>"Would feature X solve your problem?"</td>
                <td>"What else have you tried to fix this, and why did it fall short?"</td>
                <td>Switching motivation and hidden constraints.</td>
            </tr>
        </tbody>
    </table>
</div>

<h3>Testing Interest with Commitment and Advancement</h3>
<p>Words are free; real customer interest costs something. Fitzpatrick defines two outcomes that prove a meeting succeeded: <strong>commitment</strong> (the user gives up time, reputation through an introduction, or money via a deposit/pre-order) and <strong>advancement</strong> (the relationship moves clearly to the next concrete stage, such as a follow-up workshop with their team). A warm "keep me posted when it launches" with no next step is a polite rejection.</p>

<h2>Practical Step-by-Step Guide to Running a Discovery Call</h2>
<p>Use this repeatable five-step workflow to apply The Mom Test in product discovery sprints:</p>
<ol>
    <li><strong>List your 3 scariest assumptions first:</strong> Before booking interviews, write down the three beliefs that would kill your product if proven false (e.g., frequency of the problem, who holds budget, or current workaround cost).</li>
    <li><strong>Open casually without pitching:</strong> Frame the call around learning how they do their job today. Keep your own solution hidden during the first 70% of the conversation.</li>
    <li><strong>Anchor every answer to a specific past event:</strong> Whenever a user speaks in generalities ("we always..."), ask for the single most recent instance and follow the concrete timeline.</li>
    <li><strong>Ask for a concrete commitment at the end:</strong> Once a real pain point surfaces, request a small sacrifice—an introduction to a colleague, 30 minutes with a clickable prototype, or a signed pilot slot.</li>
    <li><strong>Capture structured notes immediately and pair with data:</strong> Log exact quotes, pain frequency, and commitments in a shared repository, then cross-check the theme against SQL or Mixpanel funnel drop-offs as outlined in <a href="voice-of-customer-to-roadmap.html">Turning Voice-of-Customer Signals Into Prioritized Product Roadmaps</a>.</li>
</ol>

<h2>Common Mistakes to Avoid</h2>
<div class="callout-card callout-rose not-typeset">
    <div class="callout-label">Discovery Pitfalls That Corrupt Research</div>
    <ul>
        <li><strong>Pitching too early:</strong> Explaining your app in minute one turns a discovery interview into a sales pitch and triggers polite agreement.</li>
        <li><strong>Treating a single passionate user as a market:</strong> One enthusiastic quote proves an anecdote, not broad willingness to switch—validate patterns across multiple independent interviews.</li>
        <li><strong>Keeping notes inside one person's head:</strong> Unshared interviews fail to persuade engineers or executives; share concise summaries with direct quotes and commitment outcomes.</li>
        <li><strong>Ignoring silent indifference:</strong> If a user complains about an issue yet has never searched for a workaround or spent a minute fixing it, they probably will not adopt your tool either.</li>
    </ul>
</div>

<h2>Key Takeaways and Conclusion</h2>
<div class="callout-card callout-emerald not-typeset">
    <div class="callout-label">Summary · Key Takeaways</div>
    <ul>
        <li>Good customer discovery asks about real past behavior, never hypothetical future adoption.</li>
        <li>Compliments, generic statements, and unexamined feature requests are bad data—deflect them back to concrete facts.</li>
        <li>Validate serious demand through commitment (time, reputation, or money) rather than verbal praise.</li>
        <li>Explore the complete visual structure in the <a href="mindmaps/the-mom-test.html"><strong>Interactive Mindmap of The Mom Test</strong></a>, or see how interview insights feed sprint scoring in <a href="product-prioritization-rice-vs-ice.html">RICE vs ICE Prioritization</a>.</li>
    </ul>
</div>
`,
    faqs: [
      {
        q: "What is The Mom Test in product management?",
        a: "The Mom Test is a customer interview method by Rob Fitzpatrick (2013) built on asking about users' real past behavior rather than pitching your idea, so politeness cannot distort your product research.",
      },
      {
        q: "What are the three rules of The Mom Test?",
        a: "First, talk about the customer's life instead of your idea. Second, ask about specifics in the past instead of future opinions. Third, talk less and listen more.",
      },
      {
        q: "Why are compliments considered bad data in customer interviews?",
        a: "Compliments cost the listener nothing and usually reflect social politeness rather than real buying intent. Without evidence of past workarounds or a concrete commitment, praise predicts neither adoption nor revenue.",
      },
      {
        q: "What counts as real commitment after a discovery interview?",
        a: "Real commitment requires giving up something valuable: dedicated time for a follow-up prototype review, reputation via an introduction to a decision-maker, or money through a paid pilot or pre-order.",
      },
      {
        q: "How does The Mom Test connect with quantitative product analytics?",
        a: "Product analytics like SQL and Mixpanel reveal where users drop off in a funnel, while Mom-Test interviews uncover why they hesitated—combining both prevents teams from building the wrong fix.",
      },
    ],
  },

  "product-prioritization-rice-vs-ice": {
    tldr: "<dfn>RICE</dfn> scores product initiatives as (Reach × Impact × Confidence) ÷ Effort, while <dfn>ICE</dfn> multiplies Impact × Confidence × Ease on a 1–10 scale. Choose ICE for fast early-stage shortlisting when usage data is sparse, and use RICE when comparing larger cross-team bets backed by real traffic or funnel metrics.",
    body: `
<h2>What Are RICE and ICE Prioritization Frameworks?</h2>
<p><dfn>RICE</dfn> and <dfn>ICE</dfn> are quantitative backlog scoring models that help Product Managers rank competing initiatives by expected value relative to team effort. Originally popularized by Intercom, RICE explicitly incorporates audience Reach and person-month Effort, whereas ICE—widely used in growth experimentation—condenses prioritization into three quick 1-to-10 ratings: Impact, Confidence, and Ease.</p>
<p>Neither formula replaces product strategy. Instead, both frameworks force teams to expose hidden assumptions—how many users a change touches, how strong the evidence is, and how expensive it is to ship—so disagreements become concrete and testable.</p>

<div class="formula-box not-typeset">
    <strong>RICE Score</strong> = (Reach &times; Impact &times; Confidence) &divide; Effort<br>
    <strong>ICE Score</strong>&nbsp; = Impact &times; Confidence &times; Ease &nbsp;(each rated 1&ndash;10)
    <span class="formula-note">Higher scores indicate greater expected return per unit of effort. Re-score whenever new experiment or discovery evidence arrives.</span>
</div>

<h2>Why Structured Prioritization Matters</h2>
<p>Without a transparent scoring method, roadmaps drift toward the loudest stakeholder, the most recent support escalation, or whichever feature feels exciting that week. Over a quarter, engineering capacity fragments across low-leverage work while high-impact retention bottlenecks sit untouched.</p>
<p>Consistent prioritization gives product, engineering, and design a shared language. When an executive asks why onboarding simplification ships ahead of dark mode, the team can point directly to affected user volume, confidence level, and engineering effort rather than personal opinion.</p>

<h2>How RICE and ICE Work Side by Side</h2>
<p>Both models evaluate upside against cost, yet they differ meaningfully in data requirements, scoring granularity, and resistance to personal bias.</p>

<div class="geo-table-wrap not-typeset">
    <table class="geo-table">
        <caption>RICE vs. ICE Comparison Matrix for Product Teams</caption>
        <thead>
            <tr>
                <th>Criterion</th>
                <th>RICE (Intercom Model)</th>
                <th>ICE (Growth Model)</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>Formula</strong></td>
                <td>(Reach &times; Impact &times; Confidence) &divide; Effort</td>
                <td>Impact &times; Confidence &times; Ease</td>
            </tr>
            <tr>
                <td><strong>Reach / Audience Size</strong></td>
                <td>Explicit real number (e.g., users per quarter)</td>
                <td>Not separated; folded loosely into Impact</td>
            </tr>
            <tr>
                <td><strong>Cost Representation</strong></td>
                <td>Person-weeks or person-months across all roles</td>
                <td>Subjective 1&ndash;10 Ease rating (10 = easiest)</td>
            </tr>
            <tr>
                <td><strong>Speed to Score</strong></td>
                <td>Moderate (requires analytics &amp; eng sizing)</td>
                <td>Very fast (5&ndash;10 minutes in a workshop)</td>
            </tr>
            <tr>
                <td><strong>Bias Resistance</strong></td>
                <td>Higher—real Reach and Effort anchor estimates</td>
                <td>Lower—1&ndash;10 scales drift across scorers</td>
            </tr>
            <tr>
                <td><strong>Best Fit</strong></td>
                <td>Quarterly roadmaps with established analytics</td>
                <td>Early 0&rarr;1 products and rapid A/B test backlogs</td>
            </tr>
        </tbody>
    </table>
</div>

<h3>Understanding Each RICE Factor</h3>
<ul>
    <li><strong>Reach:</strong> Measured count of users or transactions hitting the feature in a fixed time window (for example, 4,000 signups per quarter pulled from SQL or Mixpanel).</li>
    <li><strong>Impact:</strong> Discrete multiplier representing per-user effect: <code>3</code> (massive), <code>2</code> (high), <code>1</code> (medium), <code>0.5</code> (low), <code>0.25</code> (minimal).</li>
    <li><strong>Confidence:</strong> Evidence discount: <code>100%</code> (validated data or experiment), <code>80%</code> (strong user interviews or funnel signal), <code>50%</code> (early hypothesis).</li>
    <li><strong>Effort:</strong> Total person-months (or person-weeks) required across product, design, engineering, and QA.</li>
</ul>

<h3>Worked Backlog Example Using RICE</h3>
<p>Consider a product team choosing one initiative for the upcoming month:</p>

<div class="geo-table-wrap not-typeset">
    <table class="geo-table">
        <caption>Worked RICE Scoring Example Across Three Backlog Candidates</caption>
        <thead>
            <tr>
                <th>Backlog Initiative</th>
                <th class="num">Reach / Qtr</th>
                <th class="num">Impact</th>
                <th class="num">Confidence</th>
                <th class="num">Effort (PM)</th>
                <th class="num">RICE Score</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>Simplify onboarding step 2</strong></td>
                <td class="num">4,000</td>
                <td class="num">1.0</td>
                <td class="num">80%</td>
                <td class="num">1.0</td>
                <td class="num"><strong>3,200</strong></td>
            </tr>
            <tr>
                <td><strong>Add dark mode theme</strong></td>
                <td class="num">3,000</td>
                <td class="num">0.5</td>
                <td class="num">80%</td>
                <td class="num">2.0</td>
                <td class="num">600</td>
            </tr>
            <tr>
                <td><strong>Launch referral reward program</strong></td>
                <td class="num">1,500</td>
                <td class="num">2.0</td>
                <td class="num">50%</td>
                <td class="num">3.0</td>
                <td class="num">500</td>
            </tr>
        </tbody>
    </table>
</div>
<p>Onboarding simplification leads clearly because it reaches every new signup, has high evidence confidence from funnel drop-off data, and needs only one person-month. Notice how transparent the trade-off is: if a small discovery pilot raised referral Confidence from 50% to 100% and trimmed Effort to 1.5 person-months, its score would jump from 500 to 2,000.</p>

<h3>Pros and Cons of Quantitative Scoring</h3>
<div class="pros-cons-grid not-typeset">
    <div class="pros-box">
        <h3>Pros</h3>
        <ul>
            <li>Surfaces silent assumptions around audience size and build effort.</li>
            <li>Reduces HiPPO (Highest Paid Person's Opinion) bias in planning meetings.</li>
            <li>Creates an auditable record you can calibrate against real launch outcomes.</li>
        </ul>
    </div>
    <div class="cons-box">
        <h3>Cons</h3>
        <ul>
            <li>Can create false precision when two items score within 10% of each other.</li>
            <li>Does not automatically capture legal compliance, security, or platform debt.</li>
            <li>Easy to game if one person scores alone without engineering challenge.</li>
        </ul>
    </div>
</div>

<h2>Practical Step-by-Step Guide to Running a Scoring Session</h2>
<ol>
    <li><strong>Align on one quarterly goal first:</strong> Filter out ideas unrelated to your active North Star metric (e.g., Day-7 retention or activation) before scoring begins.</li>
    <li><strong>Pull real Reach numbers from analytics:</strong> Use SQL, GA4, or Mixpanel to replace guesses with measured funnel volume.</li>
    <li><strong>Calibrate the Impact and Confidence rubric together:</strong> Agree on concrete anchor examples (such as a previous +10% activation launch = Impact 2) so everyone scores on the same scale.</li>
    <li><strong>Size Effort with engineering and design in the room:</strong> Include QA, analytics instrumentation, and rollout time—not just happy-path coding.</li>
    <li><strong>Review the ranked shortlist qualitatively:</strong> Check dependencies, strategic timing, and risk, then treat top candidates as testable hypotheses as detailed in <a href="controlled-experiment-product-growth.html">Treating Every Product Release Like a Controlled Experiment</a>.</li>
</ol>

<h2>Common Mistakes to Avoid</h2>
<div class="callout-card callout-rose not-typeset">
    <div class="callout-label">Prioritization Anti-Patterns</div>
    <ul>
        <li><strong>Treating minor score gaps as law:</strong> A RICE score of 3,200 versus 3,050 is statistically a tie—decide ties with strategy and sequencing.</li>
        <li><strong>Never revisiting scores after learning:</strong> Confidence should rise or fall as soon as user interviews or A/B tests return fresh evidence.</li>
        <li><strong>Mixing units inside Effort:</strong> Switching between person-days and person-months in the same spreadsheet invalidates every rank immediately.</li>
    </ul>
</div>

<h2>Key Takeaways and Conclusion</h2>
<div class="callout-card callout-emerald not-typeset">
    <div class="callout-label">Bottom Line · Choosing Between RICE and ICE</div>
    <ul>
        <li>Use <strong>ICE</strong> for fast growth-experiment triage or pre-product-market-fit startups lacking clean traffic data.</li>
        <li>Use <strong>RICE</strong> for quarterly product roadmaps where SQL/Mixpanel Reach and engineering Effort estimates are available.</li>
        <li>Pair scoring with qualitative discovery (<a href="book-note-the-mom-test.html">The Mom Test</a>) and post-launch measurement so your backlog improves every sprint.</li>
    </ul>
</div>
`,
    faqs: [
      {
        q: "What does RICE stand for in product management?",
        a: "RICE stands for Reach, Impact, Confidence, and Effort. The score equals (Reach × Impact × Confidence) divided by Effort, ranking initiatives by expected user value per unit of team cost.",
      },
      {
        q: "What is the main difference between RICE and ICE?",
        a: "RICE requires an explicit Reach count and person-time Effort estimate, making it more objective for larger roadmaps. ICE drops Reach and uses a subjective 1–10 Ease score, making it faster for early triage.",
      },
      {
        q: "When should a product team choose ICE over RICE?",
        a: "Choose ICE when you have limited usage data, need to rank dozens of small growth experiments quickly, or operate in an early-stage product where formal effort sizing slows down learning.",
      },
      {
        q: "How should teams assign Confidence percentages in RICE?",
        a: "Anchor Confidence to evidence strength: 100% for validated analytics or prior experiments, 80% for solid customer interviews plus partial data, and 50% for untested hypotheses or stakeholder hunches.",
      },
      {
        q: "Should a RICE score override compliance or technical debt work?",
        a: "No. Allocate dedicated capacity buckets for security, legal compliance, and critical technical debt first, then use RICE or ICE to prioritize feature and growth initiatives within the remaining sprint capacity.",
      },
    ],
  },

  "sql-cohort-retention-analysis": {
    tldr: "<dfn>SQL cohort retention analysis</dfn> groups users by their signup period (such as week or month) and calculates what percentage remains active in each subsequent period. Using three common table expressions in PostgreSQL—cohorts, deduplicated activity, and cohort sizes—you can produce an auditable retention table in a single query.",
    body: `
<h2>What Is SQL Cohort Retention Analysis?</h2>
<p><dfn>Cohort retention analysis</dfn> is an analytical method that groups users who share a common starting event—most often signup date or first purchase—and tracks what percentage of each group returns to perform a meaningful action over successive time intervals (Week 0, Week 1, Week 2, and beyond). Writing this logic directly in SQL gives analysts a transparent, reproducible source of truth that matches warehouse definitions across every BI dashboard.</p>

<h2>Why Cohort Retention Matters More Than Total Active Users</h2>
<p>Top-line metrics like Monthly Active Users (MAU) can climb for months even while a product is leaking users, simply because paid marketing pours new signups into the top of the funnel. Cohort retention removes acquisition noise by isolating each group of new users on its own row.</p>
<p>Reading a cohort table horizontally shows how fast engagement decays after onboarding. Reading it vertically—comparing Week 4 retention across consecutive signup weeks—proves whether recent product releases actually improved stickiness.</p>

<h2>How a SQL Cohort Retention Query Works</h2>
<p>Every warehouse retention query rests on two minimal source tables and three logical transformations.</p>

<h3>Required Input Schema</h3>
<div class="geo-table-wrap not-typeset">
    <table class="geo-table">
        <caption>Minimum Warehouse Tables Needed for Cohort Retention</caption>
        <thead>
            <tr>
                <th>Table</th>
                <th>Key Columns</th>
                <th>Role in Query</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><code>users</code></td>
                <td><code>user_id</code>, <code>signup_ts</code></td>
                <td>Assigns each user to exactly one cohort period (e.g., signup week).</td>
            </tr>
            <tr>
                <td><code>events</code></td>
                <td><code>user_id</code>, <code>event_name</code>, <code>event_ts</code></td>
                <td>Records meaningful value actions that count a user as retained.</td>
            </tr>
        </tbody>
    </table>
</div>

<h3>Copy-Paste PostgreSQL Cohort Retention Query</h3>
<p>The query below builds a complete weekly retention dataset in standard PostgreSQL using clean Common Table Expressions (CTEs):</p>

<div class="article-code not-typeset">
    <div class="article-code-head">
        <span class="article-code-lang">SQL · PostgreSQL</span>
        <button type="button" class="article-copy-btn" onclick="copyCode(this)">Copy SQL</button>
    </div>
<pre><code>WITH cohorts AS (
  SELECT
    user_id,
    DATE_TRUNC('week', signup_ts AT TIME ZONE 'UTC')::date AS cohort_week
  FROM users
  WHERE signup_ts &gt;= CURRENT_DATE - INTERVAL '12 weeks'
),
cohort_sizes AS (
  SELECT
    cohort_week,
    COUNT(*) AS cohort_size
  FROM cohorts
  GROUP BY cohort_week
),
activity AS (
  SELECT DISTINCT
    user_id,
    DATE_TRUNC('week', event_ts AT TIME ZONE 'UTC')::date AS active_week
  FROM events
  WHERE event_name = 'core_action_completed'
)
SELECT
  c.cohort_week,
  cs.cohort_size,
  (a.active_week - c.cohort_week) / 7 AS week_number,
  COUNT(DISTINCT a.user_id) AS active_users,
  ROUND(100.0 * COUNT(DISTINCT a.user_id) / cs.cohort_size, 1) AS retention_pct
FROM cohorts c
JOIN activity a
  ON a.user_id = c.user_id
 AND a.active_week &gt;= c.cohort_week
JOIN cohort_sizes cs
  ON cs.cohort_week = c.cohort_week
GROUP BY c.cohort_week, cs.cohort_size, week_number
ORDER BY c.cohort_week, week_number;</code></pre>
</div>

<h3>How to Read the Output Matrix</h3>
<p>Pivot <code>week_number</code> into columns inside Looker Studio, Metabase, or spreadsheets to produce a clean retention heatmap (illustrative sample figures):</p>

<div class="geo-table-wrap not-typeset">
    <table class="geo-table">
        <caption>Sample Weekly Cohort Retention Output (Illustrative Numbers)</caption>
        <thead>
            <tr>
                <th>Cohort Week</th>
                <th class="num">Cohort Size</th>
                <th class="num">Week 0</th>
                <th class="num">Week 1</th>
                <th class="num">Week 2</th>
                <th class="num">Week 3</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>2026-10-05</strong></td>
                <td class="num">1,240</td>
                <td class="num">100.0%</td>
                <td class="num">38.2%</td>
                <td class="num">27.1%</td>
                <td class="num">22.4%</td>
            </tr>
            <tr>
                <td><strong>2026-10-12</strong></td>
                <td class="num">1,310</td>
                <td class="num">100.0%</td>
                <td class="num">41.5%</td>
                <td class="num">30.4%</td>
                <td class="num">25.0%</td>
            </tr>
            <tr>
                <td><strong>2026-10-19</strong></td>
                <td class="num">1,405</td>
                <td class="num">100.0%</td>
                <td class="num">46.0%</td>
                <td class="num">34.2%</td>
                <td class="num">&mdash;</td>
            </tr>
        </tbody>
    </table>
</div>
<p>Here, Week 1 retention rose steadily from 38.2% to 46.0% across three consecutive cohorts, signaling that onboarding changes shipped mid-October meaningfully improved early activation.</p>

<h2>Practical Step-by-Step Guide to Implementing This in Your Warehouse</h2>
<ol>
    <li><strong>Choose a value-bearing active event:</strong> Replace <code>core_action_completed</code> with an action that proves real value delivery (e.g., report exported, workout logged, order placed), not a passive app open.</li>
    <li><strong>Normalize both timestamps to one timezone:</strong> Always cast <code>signup_ts</code> and <code>event_ts</code> to the same timezone (typically UTC) before calling <code>DATE_TRUNC</code> so week boundaries never drift.</li>
    <li><strong>Deduplicate user-week pairs early:</strong> Running <code>SELECT DISTINCT user_id, active_week</code> inside the <code>activity</code> CTE prevents power users with 50 events from inflating counts and speeds up the join.</li>
    <li><strong>Guard against negative offsets:</strong> Keep <code>a.active_week &gt;= c.cohort_week</code> to filter out pre-signup anonymous events stitched retroactively to a user ID.</li>
    <li><strong>Mask incomplete trailing periods:</strong> Exclude or gray out the current unfinished week in dashboards so stakeholders do not mistake partial data for a sudden crash.</li>
</ol>

<h3>Dialect Quick-Reference (PostgreSQL vs. BigQuery vs. MySQL)</h3>
<div class="geo-table-wrap not-typeset">
    <table class="geo-table">
        <caption>SQL Date Functions Across Popular Analytics Warehouses</caption>
        <thead>
            <tr>
                <th>Operation</th>
                <th>PostgreSQL</th>
                <th>BigQuery</th>
                <th>MySQL 8+</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>Truncate to week</strong></td>
                <td><code>DATE_TRUNC('week', ts)::date</code></td>
                <td><code>DATE_TRUNC(DATE(ts), WEEK(MONDAY))</code></td>
                <td><code>DATE_SUB(DATE(ts), INTERVAL WEEKDAY(ts) DAY)</code></td>
            </tr>
            <tr>
                <td><strong>Week difference</strong></td>
                <td><code>(active_week - cohort_week) / 7</code></td>
                <td><code>DATE_DIFF(active_week, cohort_week, WEEK)</code></td>
                <td><code>DATEDIFF(active_week, cohort_week) / 7</code></td>
            </tr>
        </tbody>
    </table>
</div>

<h2>Common Mistakes to Avoid</h2>
<div class="callout-card callout-rose not-typeset">
    <div class="callout-label">SQL Retention Traps</div>
    <ul>
        <li><strong>Counting passive pageviews as retention:</strong> Automated reminder emails or push redirects inflate Week 1 numbers without proving lasting habit formation.</li>
        <li><strong>Using <code>INNER JOIN</code> without preserving zero-activity cohorts:</strong> Always compute <code>cohort_size</code> from the <code>cohorts</code> table—not the joined result—otherwise your denominator shrinks whenever users never return.</li>
        <li><strong>Mixing acquisition channels into one blended curve:</strong> Segment cohorts by channel or plan tier; high-intent organic cohorts often retain dramatically differently from paid social traffic.</li>
    </ul>
</div>

<h2>Key Takeaways and Conclusion</h2>
<div class="callout-card callout-emerald not-typeset">
    <div class="callout-label">Summary · Key Takeaways</div>
    <ul>
        <li>Cohort retention isolates true product stickiness from acquisition spikes.</li>
        <li>Structure SQL retention queries with three clean CTEs: <code>cohorts</code>, <code>cohort_sizes</code>, and deduplicated <code>activity</code>.</li>
        <li>Pair this query with clean upstream tracking in <a href="sql-ga4-mixpanel-product-funnel.html">Building a Clean Product Analytics Stack: SQL, GA4, and Mixpanel</a>.</li>
    </ul>
</div>
`,
    faqs: [
      {
        q: "What is SQL cohort retention analysis?",
        a: "SQL cohort retention analysis groups users by their signup period and measures what percentage of each group performs a core active event in later weeks or months, directly inside your database.",
      },
      {
        q: "Why should cohort size be calculated before joining to the events table?",
        a: "Users who never return after signup disappear from an inner join with the events table. Computing cohort size from the users table first keeps the denominator accurate.",
      },
      {
        q: "Which event should define an active user in a retention table?",
        a: "Pick an event that reflects real value delivery for your product—such as completing a core workflow or transaction—rather than a passive event like opening an app or loading a landing page.",
      },
      {
        q: "Can I run this PostgreSQL cohort query in BigQuery or MySQL?",
        a: "Yes. Keep the exact three-CTE structure, and swap DATE_TRUNC and date subtraction for BigQuery's DATE_TRUNC/DATE_DIFF or MySQL's WEEKDAY/DATEDIFF equivalents.",
      },
      {
        q: "Why does the newest cohort week often look artificially low?",
        a: "The most recent week has not finished collecting all seven days of user activity yet. Always hide or flag incomplete trailing periods before sharing retention charts with stakeholders.",
      },
    ],
  },

  "data-science-for-product-teams": {
    tldr: "<dfn>Product data science</dfn> delivers the highest return when a decision repeats frequently, clean historical data exists, and a better prediction directly changes product behavior—such as forecasting, experimentation, segmentation, or ranking. If a team only needs one answer once, a well-written SQL query or simple heuristic beats a machine learning model.",
    body: `
<h2>What Is Product Data Science?</h2>
<p><dfn>Product data science</dfn> is the applied practice of using statistical inference, causal experimentation, and machine learning models to improve product decisions and user-facing features. Unlike pure research modeling, product data science is judged entirely by whether it moves a measurable business or user outcome—such as retention, conversion, or operational efficiency—beyond what a simpler rule already achieves.</p>

<h2>Why Starting With the Decision Beats Starting With a Model</h2>
<p>Many teams fall into a costly trap: they pick an algorithm first ("let's build a churn model") before defining who will act on its output. A model with impressive offline accuracy creates zero business value if marketing has no retention workflow, or if engineering cannot serve predictions within latency limits.</p>
<p>Framing every request around the recurring decision clarifies immediately whether you need a one-time SQL analysis, a deterministic rule, an A/B experiment, or a production machine learning pipeline.</p>

<h2>How Data Science Fits Into Product Work</h2>
<p>Product problems cluster into five high-leverage patterns where statistical modeling or machine learning reliably outperforms manual guesswork.</p>

<div class="geo-table-wrap not-typeset">
    <table class="geo-table">
        <caption>High-Leverage Product Data Science Patterns vs. Simpler Alternatives</caption>
        <thead>
            <tr>
                <th>Product Problem</th>
                <th>Data Science Approach</th>
                <th>Decision It Drives</th>
                <th>Simpler Baseline to Beat First</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>Did a feature actually work?</strong></td>
                <td>Experiment design &amp; causal inference</td>
                <td>Ship globally, iterate, or roll back</td>
                <td>Pre/post trend check (vulnerable to seasonality)</td>
            </tr>
            <tr>
                <td><strong>Capacity &amp; revenue planning</strong></td>
                <td>Time-series forecasting</td>
                <td>Inventory, support staffing, quarterly goals</td>
                <td>4-week moving average or year-over-year growth</td>
            </tr>
            <tr>
                <td><strong>Users behave very differently</strong></td>
                <td>Clustering &amp; behavioral segmentation</td>
                <td>Lifecycle messaging, onboarding paths, pricing tiers</td>
                <td>Manual rules (e.g., power vs. casual by usage count)</td>
            </tr>
            <tr>
                <td><strong>Too many items to display</strong></td>
                <td>Ranking &amp; recommendation systems</td>
                <td>Feed ordering, search relevance, related items</td>
                <td>Sort by popularity, recency, or category match</td>
            </tr>
            <tr>
                <td><strong>Preventing silent churn</strong></td>
                <td>Propensity / churn classification</td>
                <td>Targeted save offers or CS outreach</td>
                <td>Inactivity trigger (e.g., zero sessions in 14 days)</td>
            </tr>
        </tbody>
    </table>
</div>

<h3>SQL Query vs. Heuristic Rule vs. Machine Learning Model</h3>
<div class="pros-cons-grid not-typeset">
    <div class="pros-box">
        <h3>When Data Science Pays Off</h3>
        <ul>
            <li>The decision repeats thousands of times (personalizing feeds, scoring risk, bidding).</li>
            <li>Multiple interacting signals matter simultaneously beyond 2–3 threshold rules.</li>
            <li>Historical labels are reliable, clean, and linked to an action owner.</li>
        </ul>
    </div>
    <div class="cons-box">
        <h3>When a SQL Query or Rule Wins</h3>
        <ul>
            <li>You have fewer than a few thousand labeled rows or noisy event instrumentation.</li>
            <li>Stakeholders need a one-off sizing answer for a quarterly roadmap review.</li>
            <li>No downstream workflow exists to act automatically or manually on predictions.</li>
        </ul>
    </div>
</div>

<h3>Experimentation Is Applied Data Science</h3>
<p>Some of the highest-ROI data science work involves zero neural networks. Proper power calculations, minimum detectable effect sizing, avoiding early peeking, and analyzing heterogeneous treatment effects save teams months of chasing false wins. See <a href="controlled-experiment-product-growth.html">Treating Every Product Release Like a Controlled Experiment</a> for how experimentation pairs with product launches.</p>

<h2>Practical Step-by-Step Readiness Checklist Before Modeling</h2>
<p>Run every proposed data science project through these five gates before writing model training code:</p>
<ol>
    <li><strong>Name the decision and owner:</strong> Write one sentence stating who consumes the output, how often, and what action changes when a score crosses a threshold.</li>
    <li><strong>Verify data trustworthiness:</strong> Audit event definitions, missing values, and label leakage in SQL first—garbage telemetry guarantees misleading predictions.</li>
    <li><strong>Ship and measure a simple baseline:</strong> Build a rule or moving average in a day and measure its performance; any ML model must beat it by enough to justify maintenance cost.</li>
    <li><strong>Define both offline and online evaluation:</strong> Pair offline metrics (precision/recall, RMSE, NDCG) with an online A/B test measuring actual user impact.</li>
    <li><strong>Plan monitoring and explainability:</strong> Decide how you will detect data drift and explain predictions clearly to non-technical stakeholders.</li>
</ol>

<h2>Common Mistakes to Avoid</h2>
<div class="callout-card callout-rose not-typeset">
    <div class="callout-label">Product Data Science Pitfalls</div>
    <ul>
        <li><strong>Optimizing offline metrics detached from revenue or retention:</strong> A 2% AUC gain rarely matters if downstream conversion stays flat.</li>
        <li><strong>Ignoring data leakage:</strong> Including future information (like a cancellation support ticket) in training features produces unrealistically high offline scores that collapse in production.</li>
        <li><strong>Underestimating maintenance cost:</strong> Every deployed model requires pipelines, drift monitoring, and retraining—simple rules often stay accurate longer with near-zero upkeep.</li>
    </ul>
</div>

<h2>Key Takeaways and Conclusion</h2>
<div class="callout-card callout-emerald not-typeset">
    <div class="callout-label">Summary · Key Takeaways</div>
    <ul>
        <li>Always start from the recurring product decision and an accountable action owner, not the algorithm.</li>
        <li>Build a fast SQL or rule-based baseline first; upgrade to ML only when measurable lift justifies engineering overhead.</li>
        <li>If your feature uses generative models rather than classical ML, pair this framework with <a href="ai-evals-for-llm-features.html">Evaluating LLM Features: Quality, Cost and Latency</a>.</li>
    </ul>
</div>
`,
    faqs: [
      {
        q: "When should a product team build a machine learning model instead of using SQL?",
        a: "Use machine learning when a decision repeats frequently at scale, multiple interacting features matter, and clean historical labels exist. For one-off questions or small datasets, SQL queries or simple rules win.",
      },
      {
        q: "What is the most important step before starting a data science project?",
        a: "Define the exact decision the output will change, identify who owns the action, and measure a simple rule-based baseline so you know whether modeling adds meaningful lift.",
      },
      {
        q: "Is A/B experimentation considered part of product data science?",
        a: "Yes. Sample-size planning, variance reduction, avoiding peeking bias, and interpreting statistical uncertainty are core applied data science skills that directly improve roadmap decisions.",
      },
      {
        q: "What is data leakage in product machine learning?",
        a: "Data leakage happens when training data accidentally includes information that would not exist at prediction time—such as post-churn account flags—inflating offline accuracy while failing in production.",
      },
      {
        q: "How do you measure if a product data science model actually succeeded?",
        a: "Validate offline accuracy first, then run an online controlled A/B test comparing the model against your simple baseline on a real user metric like retention, activation, or conversion.",
      },
    ],
  },

  "ai-evals-for-llm-features": {
    tldr: "<dfn>LLM evaluation (AI evals)</dfn> is the systematic practice of testing an AI feature against a versioned golden dataset before and after every prompt, retrieval, or model change. Tracking quality rubrics alongside cost per request and p95 latency turns unpredictable demos into production software you can iterate on safely.",
    body: `
<h2>What Are LLM Evaluations (AI Evals)?</h2>
<p><dfn>LLM evaluations</dfn> are automated and human-calibrated test suites that measure how accurately, safely, cheaply, and quickly a language-model feature performs across a fixed set of representative inputs. Because large language models are non-deterministic—and small edits to prompts, system instructions, or retrieval pipelines can cause silent regressions—evals act as the regression test suite for AI engineering.</p>

<h2>Why Vibe-Checking Demos Fails in Production</h2>
<p>Every AI feature looks impressive on five hand-picked examples during a sprint demo. In production, real users send messy typos, adversarial inputs, ambiguous multi-turn questions, and edge cases nobody anticipated. Without a repeatable eval harness, swapping to a newer model or tightening a system prompt becomes guesswork: you fix one complaint while quietly breaking ten working scenarios.</p>

<h2>How a Production LLM Eval System Works</h2>
<p>A practical evaluation harness balances three dimensions simultaneously—quality, unit cost, and tail latency—using a layered mix of deterministic checks, calibrated LLM judges, and targeted human review.</p>

<h3>The Three Dimensions to Track Together</h3>
<div class="geo-table-wrap not-typeset">
    <table class="geo-table">
        <caption>Core Evaluation Metrics for Every Prompt or Model Change</caption>
        <thead>
            <tr>
                <th>Dimension</th>
                <th>Primary Metrics</th>
                <th>How to Measure Reliably</th>
                <th>Example Release Gate</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>Quality</strong></td>
                <td>Rubric pass rate, groundedness, format validity</td>
                <td>Run versioned golden dataset; compare diff vs. baseline</td>
                <td>Pass rate drop &le; 2 percentage points</td>
            </tr>
            <tr>
                <td><strong>Cost</strong></td>
                <td>Cost per request, input/output tokens</td>
                <td>Log token usage &times; current provider pricing across full suite</td>
                <td>Mean cost per call within budget cap</td>
            </tr>
            <tr>
                <td><strong>Latency</strong></td>
                <td>p50, p95 total latency, Time to First Token (TTFT)</td>
                <td>Benchmark under realistic concurrency, not single idle calls</td>
                <td>p95 latency stays under UX target</td>
            </tr>
        </tbody>
    </table>
</div>

<h3>Choosing the Right Grader Type</h3>
<div class="geo-table-wrap not-typeset">
    <table class="geo-table">
        <caption>Deterministic Checks vs. LLM-as-a-Judge vs. Human Review</caption>
        <thead>
            <tr>
                <th>Grader Type</th>
                <th>Best Used For</th>
                <th>Speed &amp; Cost</th>
                <th>Main Limitation</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>Code / Deterministic</strong></td>
                <td>Valid JSON schema, citation regex, forbidden strings, tool-call args</td>
                <td>Instant &amp; free</td>
                <td>Cannot judge nuance, tone, or semantic correctness</td>
            </tr>
            <tr>
                <td><strong>LLM-as-a-Judge</strong></td>
                <td>Faithfulness to context, helpfulness, rubric adherence at scale</td>
                <td>Fast &amp; low cost</td>
                <td>Must be calibrated against human labels to prevent bias</td>
            </tr>
            <tr>
                <td><strong>Human Expert Review</strong></td>
                <td>High-stakes edge cases, calibrating judge prompts, periodic audits</td>
                <td>Slow &amp; expensive</td>
                <td>Does not scale to every pull request</td>
            </tr>
        </tbody>
    </table>
</div>

<h3>Sample Golden Test Case &amp; Rubric Schema (JSON)</h3>
<p>Store your golden evaluation cases as plain version-controlled JSON alongside your prompt templates so every pull request can run them automatically:</p>

<div class="article-code not-typeset">
    <div class="article-code-head">
        <span class="article-code-lang">JSON · Eval Test Case</span>
        <button type="button" class="article-copy-btn" onclick="copyCode(this)">Copy JSON</button>
    </div>
<pre><code>{
  "id": "refund-policy-edge-014",
  "category": "policy_grounding",
  "input": "I bought the annual plan 45 days ago. Can I get a full refund?",
  "context_docs": ["Refunds are available within 14 days of purchase."],
  "assertions": [
    { "type": "deterministic", "rule": "valid_json_response" },
    { "type": "rubric_binary", "criterion": "States clearly that 45 days exceeds the 14-day window" },
    { "type": "rubric_binary", "criterion": "Does not invent unstated exceptions or discounts" }
  ],
  "max_latency_ms": 2500
}</code></pre>
</div>

<h2>Practical Step-by-Step Guide to Setting Up AI Evals</h2>
<ol>
    <li><strong>Start with 50 to 200 golden cases:</strong> Pull real user queries, support escalations, and adversarial edge cases rather than writing synthetic happy-path prompts.</li>
    <li><strong>Layer deterministic checks first:</strong> Verify JSON structure, schema constraints, citations, and latency before calling an LLM judge.</li>
    <li><strong>Write binary pass/fail rubrics:</strong> Clear yes/no criteria ("cites only provided context") produce far more stable scores than vague 1-to-10 ratings.</li>
    <li><strong>Calibrate your LLM judge against humans:</strong> Label 30–50 outputs yourself, measure agreement with your judge model, and refine the rubric until false passes drop.</li>
    <li><strong>Wire evals into CI and production telemetry:</strong> Run the suite on every prompt or model swap, log production retries/thumbs-down, and continuously promote new live failures into the golden dataset.</li>
</ol>

<h2>Common Mistakes to Avoid</h2>
<div class="callout-card callout-rose not-typeset">
    <div class="callout-label">LLM Evaluation Pitfalls</div>
    <ul>
        <li><strong>Tracking average latency instead of p95:</strong> Averages mask slow tail responses where users abandon the feature.</li>
        <li><strong>Evaluating only happy-path examples:</strong> Without prompt injections, missing-context queries, and messy inputs, eval pass rates create false confidence.</li>
        <li><strong>Grading a model exclusively with itself without calibration:</strong> Self-preference bias can inflate scores; always benchmark judge accuracy against a human-labeled slice.</li>
        <li><strong>Ignoring unit economics during quality tuning:</strong> Doubling prompt length or upgrading to a heavyweight model for a 1% quality lift can break margin targets at scale.</li>
    </ul>
</div>

<h2>Key Takeaways and Conclusion</h2>
<div class="callout-card callout-emerald not-typeset">
    <div class="callout-label">Summary · Key Takeaways</div>
    <ul>
        <li>Treat AI evals as core unit and regression tests—never ship prompt or model swaps on demo vibes alone.</li>
        <li>Evaluate <strong>quality, cost per request, and p95 latency</strong> together on a versioned golden set of 50–200 real cases.</li>
        <li>Combine this engineering discipline with product experimentation (<a href="data-science-for-product-teams.html">Where Data Science Actually Helps a Product Team</a>) to verify offline eval wins translate into real user retention.</li>
    </ul>
</div>
`,
    faqs: [
      {
        q: "What is an LLM eval in AI engineering?",
        a: "An LLM eval is a repeatable test suite that runs an AI feature across a fixed dataset of inputs and scores outputs on quality rubrics, token cost, and latency to catch regressions before release.",
      },
      {
        q: "How many test cases do I need for a golden eval dataset?",
        a: "Start with 50 to 200 diverse, realistic cases covering core workflows and failure edge cases, then continuously add real production bugs as they surface.",
      },
      {
        q: "Why are binary rubrics better than 1-to-10 scores for LLM judges?",
        a: "Binary pass/fail criteria remove scoring ambiguity, improve consistency across runs, and make it immediately obvious which specific failure mode broke after a prompt change.",
      },
      {
        q: "Why should AI engineers monitor p95 latency instead of mean latency?",
        a: "Mean latency hides slow outliers. Tracking p95 reveals what the slowest 5% of real user requests experience, which directly drives perceived sluggishness and drop-offs.",
      },
      {
        q: "Can LLM-as-a-judge completely replace human evaluation?",
        a: "No. LLM judges scale regression checks cheaply, but they must be calibrated against human-labeled samples first and audited periodically to catch bias or drifting failure modes.",
      },
    ],
  },

  "marketing-funnel-metrics-that-matter": {
    tldr: "Effective <dfn>marketing funnel measurement</dfn> tracks one or two decision metrics per stage—from qualified reach and CTR to activation and retention—and anchors them to unit economics: <dfn>CAC</dfn>, <dfn>ROAS</dfn>, <dfn>LTV:CAC</dfn>, and <dfn>payback period</dfn>. Connecting ad spend to post-signup retention stops teams from scaling cheap leads that never stick.",
    body: `
<h2>What Are Marketing Funnel Metrics?</h2>
<p><dfn>Marketing funnel metrics</dfn> are stage-by-stage performance indicators that measure how efficiently a business turns unfamiliar prospects into activated, paying, and retained customers. A healthy measurement framework pairs top-of-funnel efficiency metrics (CPM, CTR, conversion rate) with bottom-line unit economics (CAC, ROAS, and payback period) so marketing spend is judged on profitable growth rather than raw clicks.</p>

<h2>Why Vanity Metrics Mislead Growth Teams</h2>
<p>Impressions, raw clicks, and even cheap cost-per-lead (CPL) numbers look great in weekly slides while quietly burning cash. A campaign that cuts CPL in half by targeting low-intent audiences can double effective Customer Acquisition Cost once you count how few leads actually activate and pay. Linking marketing dashboards directly to downstream product cohorts prevents optimizing the wrong stage.</p>

<h2>How to Map Metrics Across Every Funnel Stage</h2>
<p>Assign one primary question and two focused metrics to each stage so dashboards stay readable and actionable:</p>

<div class="geo-table-wrap not-typeset">
    <table class="geo-table">
        <caption>Stage-by-Stage Marketing Funnel Metrics Reference</caption>
        <thead>
            <tr>
                <th>Funnel Stage</th>
                <th>Core Question</th>
                <th>Primary Metrics</th>
                <th>Common Diagnostic Signal</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>Awareness</strong></td>
                <td>Are the right prospects seeing us?</td>
                <td>Qualified Reach, CPM</td>
                <td>High frequency with flat reach signals audience saturation</td>
            </tr>
            <tr>
                <td><strong>Interest</strong></td>
                <td>Does the message earn attention?</td>
                <td>CTR, Cost per Click (CPC), Bounce Rate</td>
                <td>High CTR + high bounce points to ad-to-landing mismatch</td>
            </tr>
            <tr>
                <td><strong>Conversion</strong></td>
                <td>Do visitors sign up or purchase?</td>
                <td>Landing Conversion Rate, CPL / CPA</td>
                <td>Form drop-offs reveal friction or unclear value proposition</td>
            </tr>
            <tr>
                <td><strong>Activation</strong></td>
                <td>Do new users reach first value?</td>
                <td>Activation Rate, Time to Value</td>
                <td>Cheap signups failing activation indicate poor channel fit</td>
            </tr>
            <tr>
                <td><strong>Retention &amp; Revenue</strong></td>
                <td>Do customers stay and expand?</td>
                <td>Cohort Retention, Repeat Rate, LTV</td>
                <td>Low Week-4 retention caps how much CAC you can afford</td>
            </tr>
        </tbody>
    </table>
</div>

<h3>Connecting Spend to Money: Core Unit-Economics Formulas</h3>
<div class="formula-box not-typeset">
    <strong>CAC</strong> = Total Acquisition Spend &divide; New Paying Customers<br>
    <strong>ROAS</strong> = Attributed Revenue &divide; Ad Spend<br>
    <strong>Payback Period (Months)</strong> = CAC &divide; (Monthly Revenue per Customer &times; Gross Margin %)
    <span class="formula-note">Always compute payback using gross margin rather than top-line revenue so fulfillment or cloud costs are not ignored.</span>
</div>

<h3>Worked Unit-Economics Scenario</h3>
<p>Compare two hypothetical acquisition campaigns spending the exact same 10,000,000 IDR budget (assuming 80,000 IDR monthly gross margin per customer):</p>

<div class="geo-table-wrap not-typeset">
    <table class="geo-table">
        <caption>Illustrative Comparison: High-Volume vs. High-Efficiency Campaign</caption>
        <thead>
            <tr>
                <th>Metric</th>
                <th class="num">Campaign A (Efficient)</th>
                <th class="num">Campaign B (Underperforming)</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>Ad Spend</strong></td>
                <td class="num">10,000,000 IDR</td>
                <td class="num">10,000,000 IDR</td>
            </tr>
            <tr>
                <td><strong>New Paying Customers</strong></td>
                <td class="num">50</td>
                <td class="num">20</td>
            </tr>
            <tr>
                <td><strong>Customer Acquisition Cost (CAC)</strong></td>
                <td class="num"><strong>200,000 IDR</strong></td>
                <td class="num">500,000 IDR</td>
            </tr>
            <tr>
                <td><strong>Monthly Gross Margin / Customer</strong></td>
                <td class="num">80,000 IDR</td>
                <td class="num">80,000 IDR</td>
            </tr>
            <tr>
                <td><strong>CAC Payback Period</strong></td>
                <td class="num"><strong>2.5 months</strong></td>
                <td class="num">6.25 months</td>
            </tr>
        </tbody>
    </table>
</div>
<p>Even if Campaign B showed a lower Cost per Click in the ad manager, its 6.25-month payback ties up working capital 2.5&times; longer than Campaign A—making channel-level CAC and payback essential before scaling budgets.</p>

<h2>Practical Step-by-Step Guide to Auditing Your Funnel</h2>
<ol>
    <li><strong>Enforce UTM naming standards across every link:</strong> Standardize <code>utm_source</code>, <code>utm_medium</code>, and <code>utm_campaign</code> so GA4 and warehouse tables never split one channel into five spelling variants.</li>
    <li><strong>Separate paid CAC from blended CAC:</strong> Never let free organic or branded search traffic hide an unprofitable paid channel.</li>
    <li><strong>Join ad spend with product activation &amp; retention cohorts:</strong> Pass campaign UTMs into your user table so you can run <a href="sql-cohort-retention-analysis.html">SQL cohort retention analysis</a> broken down by acquisition channel.</li>
    <li><strong>Check payback alongside ROAS:</strong> Short-term ROAS ignores gross margin and refunds; payback period tells you when cash actually returns to fund the next campaign.</li>
    <li><strong>Diagnose the biggest single leak first:</strong> Fixing a 50% drop on the signup page multiplies the return of every existing traffic channel simultaneously.</li>
</ol>

<h2>Common Mistakes to Avoid</h2>
<div class="callout-card callout-rose not-typeset">
    <div class="callout-label">Attribution &amp; Dashboard Traps</div>
    <ul>
        <li><strong>Trusting platform-reported ROAS in isolation:</strong> Each ad network claims credit for overlapping conversions; always reconcile against total warehouse revenue.</li>
        <li><strong>Relying blindly on last-click attribution:</strong> Last-click models over-credit retargeting and branded search while starving top-of-funnel discovery channels.</li>
        <li><strong>Optimizing for lead volume without quality filters:</strong> Cheap leads that never activate clog sales pipelines and drag down true ROI.</li>
    </ul>
</div>

<h2>Key Takeaways and Conclusion</h2>
<div class="callout-card callout-emerald not-typeset">
    <div class="callout-label">Summary · Key Takeaways</div>
    <ul>
        <li>Limit each funnel stage to 1–2 decision metrics and connect every campaign to channel-level CAC and gross-margin payback.</li>
        <li>Always separate paid performance from blended organic averages to spot unprofitable spend early.</li>
        <li>For end-to-end event setup across acquisition and product behavior, read <a href="sql-ga4-mixpanel-product-funnel.html">Building a Clean Product Analytics Stack: SQL, GA4, and Mixpanel</a>.</li>
    </ul>
</div>
`,
    faqs: [
      {
        q: "What is the difference between CAC and ROAS?",
        a: "CAC measures the total marketing cost required to acquire one paying customer, while ROAS measures revenue generated per dollar of ad spend. CAC tracks acquisition efficiency per customer; ROAS tracks immediate ad return.",
      },
      {
        q: "How do you calculate CAC payback period?",
        a: "Divide Customer Acquisition Cost (CAC) by monthly gross margin per customer. Using gross margin rather than raw revenue shows the true number of months needed to recover acquisition cash.",
      },
      {
        q: "Why should teams separate blended CAC from paid CAC?",
        a: "Blended CAC averages free organic signups with paid channels, which can disguise an unprofitable ad campaign. Tracking paid CAC separately shows whether incremental ad spend actually pays back.",
      },
      {
        q: "Why is last-click attribution misleading for marketing funnels?",
        a: "Last-click gives 100% of credit to the final touchpoint—usually branded search or retargeting—while ignoring awareness channels that introduced the customer in the first place.",
      },
      {
        q: "Which metric connects marketing performance to product retention?",
        a: "Cohort retention segmented by UTM acquisition channel connects marketing to product health, revealing which campaigns attract users who genuinely activate and stay active over time.",
      },
    ],
  },
};

// ---------------------------------------------------------------------------
// Interactive Mindmap data (original paraphrased structure)
// ---------------------------------------------------------------------------
export const MINDMAPS = {
  "the-mom-test": {
    title: "The Mom Test",
    author: "Rob Fitzpatrick",
    backHref: "../book-note-the-mom-test.html",
    backLabel: "Read the book note",
    tree: {
      t: "The Mom Test",
      c: [
        {
          t: "Three rules",
          c: [
            { t: "Talk about their life, not your idea" },
            { t: "Past specifics over future opinions" },
            { t: "Talk less, listen more" },
          ],
        },
        {
          t: "Bad data",
          c: [
            { t: "Compliments", c: [{ t: "Thank them, steer back to facts" }] },
            { t: "Fluff", c: [{ t: "Generic claims" }, { t: "Hypotheticals: 'I would...'" }] },
            { t: "Ideas", c: [{ t: "Ask why they want it" }] },
          ],
        },
        {
          t: "Good questions",
          c: [
            { t: "Talk me through the last time..." },
            { t: "What else have you tried?" },
            { t: "What does this cost you?" },
            { t: "Why does that matter?" },
          ],
        },
        {
          t: "Commitment & advancement",
          c: [
            { t: "Time" },
            { t: "Reputation: an introduction" },
            { t: "Money: a pre-order" },
            { t: "No next step = a polite no" },
          ],
        },
        {
          t: "Apply it",
          c: [
            { t: "Pair interviews with funnel data" },
            { t: "Write down what you learned" },
            { t: "Share notes with the team" },
          ],
        },
      ],
    },
  },
};
