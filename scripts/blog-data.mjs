// Single source of truth for the blog hub.
// Run `node scripts/build-blog.mjs` after editing; it regenerates blog cards, sidebars,
// new post pages, rss.xml, sitemap blog entries, llms.txt blog list and the ID translations.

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

// generated: false => page is hand-written and only referenced (cards, rss, sitemap, sidebar)
export const POSTS = [
  {
    slug: "book-note-the-mom-test",
    generated: true,
    featured: true,
    category: "ebook",
    title: "Book Note: The Mom Test — Ask Better Questions, Get Honest Answers",
    titleId: "Catatan Buku: The Mom Test — Bertanya Lebih Baik, Dapat Jawaban Jujur",
    summary: "An original-words summary of Rob Fitzpatrick's The Mom Test: three rules for customer conversations, how to spot compliments, fluff and feature requests, and a mindmap of the whole book.",
    summaryId: "Ringkasan dengan kata-kata sendiri dari The Mom Test karya Rob Fitzpatrick: tiga aturan wawancara pelanggan, cara mengenali pujian, basa-basi, dan permintaan fitur, plus mindmap seluruh buku.",
    date: "2026-12-02",
    readMin: 6,
    image: "assets/images/blog-ebook-mom-test.webp",
    section: "Ebook · Customer Discovery",
    book: { author: "Rob Fitzpatrick", year: 2013, mindmap: "mindmaps/the-mom-test.html",
            ideas: ["Talk about their life", "Past specifics > future opinions", "Listen more", "Commitment & advancement"] },
  },
  {
    slug: "product-prioritization-rice-vs-ice",
    generated: true,
    category: "product-management",
    title: "RICE vs ICE: How to Pick a Prioritization Model Your Team Will Actually Use",
    titleId: "RICE vs ICE: Cara Memilih Model Prioritas yang Benar-Benar Dipakai Tim",
    summary: "Both frameworks turn a messy backlog into a ranked list. Here is the formula behind each, a worked example, and a simple rule for choosing between them.",
    summaryId: "Kedua framework mengubah backlog berantakan menjadi daftar berperingkat. Berikut rumus, contoh hitungan, dan aturan sederhana untuk memilih salah satunya.",
    date: "2026-12-02",
    readMin: 5,
    image: "assets/images/blog-product-management.webp",
    section: "Product Management · Prioritization",
  },
  {
    slug: "sql-cohort-retention-analysis",
    generated: true,
    category: "data-analyst",
    title: "SQL Cohort Retention Analysis, Step by Step (Copy-Paste Query)",
    titleId: "Analisis Retensi Kohort dengan SQL, Langkah demi Langkah (Query Siap Pakai)",
    summary: "Build a weekly retention table in plain SQL: define cohorts, count activity per week, and read the result like an analyst. Includes a PostgreSQL query.",
    summaryId: "Bangun tabel retensi mingguan dengan SQL biasa: tentukan kohort, hitung aktivitas per minggu, dan baca hasilnya seperti analis. Termasuk query PostgreSQL.",
    date: "2026-12-02",
    readMin: 6,
    image: "assets/images/blog-data-analyst.webp",
    section: "Data Analyst · SQL",
  },
  {
    slug: "data-science-for-product-teams",
    generated: true,
    category: "data-science",
    title: "Where Data Science Actually Helps a Product Team (and Where It Doesn't)",
    titleId: "Di Mana Data Science Benar-Benar Membantu Tim Produk (dan Di Mana Tidak)",
    summary: "Forecasting, experimentation, segmentation and ranking are strong fits. Here is a checklist to decide if a problem needs a model or just a good query.",
    summaryId: "Forecasting, eksperimen, segmentasi, dan ranking adalah kasus yang cocok. Berikut checklist untuk menentukan apakah masalah butuh model atau cukup query yang baik.",
    date: "2026-12-02",
    readMin: 5,
    image: "assets/images/blog-data-science.webp",
    section: "Data Science · Applied",
  },
  {
    slug: "ai-evals-for-llm-features",
    generated: true,
    category: "ai-engineer",
    title: "Evaluating LLM Features: A Practical Quality, Cost and Latency Checklist",
    titleId: "Mengevaluasi Fitur LLM: Checklist Praktis Kualitas, Biaya, dan Latensi",
    summary: "Before shipping an AI feature, build a small golden dataset, define rubrics, track cost per request and p95 latency, and gate releases on regressions.",
    summaryId: "Sebelum merilis fitur AI, buat dataset acuan kecil, tentukan rubrik, pantau biaya per request dan latensi p95, serta tahan rilis jika terjadi regresi.",
    date: "2026-12-02",
    readMin: 6,
    image: "assets/images/blog-ai-engineer.webp",
    section: "AI Engineer · Evaluation",
  },
  {
    slug: "marketing-funnel-metrics-that-matter",
    generated: true,
    category: "marketing",
    title: "Marketing Funnel Metrics That Matter: From Click to Payback",
    titleId: "Metrik Funnel Marketing yang Penting: Dari Klik hingga Balik Modal",
    summary: "Which numbers to track at each stage of the funnel, how CAC, ROAS and payback period relate, and the common traps that make dashboards lie.",
    summaryId: "Angka apa yang perlu dipantau di tiap tahap funnel, hubungan CAC, ROAS, dan payback period, serta jebakan umum yang membuat dashboard menyesatkan.",
    date: "2026-12-02",
    readMin: 5,
    image: "assets/images/blog-marketing.webp",
    section: "Marketing · Funnel Analytics",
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

// ---------------------------------------------------------------------------
// Article content for generated posts. Written as original explanatory content.
// ---------------------------------------------------------------------------
export const CONTENT = {
  "book-note-the-mom-test": {
    tldr: "<dfn>The Mom Test</dfn> by Rob Fitzpatrick is a short guide to customer interviews. Its core idea: never ask people whether your idea is good; ask about their real life and past behavior, and treat compliments as noise.",
    body: `
<h2>What the book is about</h2>
<p>The Mom Test (Rob Fitzpatrick, 2013) argues that even your mom will lie to you about your business idea, not out of malice but out of kindness. The fix is not to find more honest people; it is to ask questions that are hard to lie about. This note is my own paraphrase of the key ideas, not a substitute for reading the book.</p>

<h2>The three rules</h2>
<ol>
<li><strong>Talk about their life instead of your idea.</strong> Learn how they currently handle the problem before you describe your solution.</li>
<li><strong>Ask about specifics in the past instead of generics or opinions about the future.</strong> "Tell me about the last time this happened" beats "Would you use this?"</li>
<li><strong>Talk less and listen more.</strong> Every minute you spend pitching is a minute you are not learning.</li>
</ol>

<h2>Three kinds of bad data</h2>
<div class="geo-table-wrap not-typeset">
<table class="geo-table">
<caption>Bad signals in a customer conversation and how to respond</caption>
<thead><tr><th>Bad signal</th><th>What it sounds like</th><th>Better move</th></tr></thead>
<tbody>
<tr><td>Compliments</td><td>"That's a great idea!"</td><td>Thank them, then steer back to facts about their situation.</td></tr>
<tr><td>Fluff</td><td>"I usually...", "I would definitely..." (generic or hypothetical)</td><td>Ask for a specific recent example.</td></tr>
<tr><td>Ideas</td><td>"You should add feature X."</td><td>Ask why they want it and what they do today.</td></tr>
</tbody>
</table>
</div>

<h2>Questions that tend to work</h2>
<ul>
<li>"Talk me through the last time you ran into this."</li>
<li>"What else have you tried to solve it?"</li>
<li>"How much does this problem cost you, in time or money?"</li>
<li>"Why is that important to you?"</li>
</ul>

<h2>Commitment and advancement</h2>
<p>A conversation should end with a real next step, not just friendly words. Commitment means the person gives up something of value: time, reputation (an introduction), or money (a pre-order). Advancement means the relationship moves forward, for example to a follow-up meeting or a trial. If none of that happens, treat the meeting as a polite "no".</p>

<h2>How I would apply it in product work</h2>
<p>Pair these interviews with funnel data: analytics shows where users drop off, and well-run interviews explain why. That is the same loop described in <a href="voice-of-customer-to-roadmap.html">Turning Voice-of-Customer Signals Into Prioritized Product Roadmaps</a>.</p>

<h2>Explore the mindmap</h2>
<p>I turned the book's structure into an interactive mindmap: <a href="mindmaps/the-mom-test.html"><strong>open The Mom Test mindmap</strong></a>. Click a node to expand or collapse it, and download it as an image.</p>
`,
    faqs: [
      { q: "Who wrote The Mom Test and what is it about?", a: "Rob Fitzpatrick wrote it in 2013. It teaches how to run customer conversations so you learn whether a business idea is worth pursuing, even when people are trying to be polite." },
      { q: "What is the main rule of the Mom Test?", a: "Do not ask people whether your idea is good. Ask about their life and what they have actually done in the past, and treat compliments, generic claims and feature requests with caution." },
      { q: "Is this a full summary of the book?", a: "No. It is a short summary in my own words to help you decide whether to read it. The book itself contains many more examples and detail." },
    ],
  },

  "product-prioritization-rice-vs-ice": {
    tldr: "<dfn>RICE</dfn> scores work as (Reach × Impact × Confidence) ÷ Effort. <dfn>ICE</dfn> averages or multiplies Impact, Confidence and Ease. Use ICE for fast, early decisions and RICE when you have usage data and need to compare bigger bets.",
    body: `
<h2>Why a scoring model at all</h2>
<p>Without a shared method, the backlog is ranked by whoever speaks loudest. A scoring model does not give you the "right" answer; it forces the team to state assumptions (how many users, how big an effect, how sure are we) so they can be challenged.</p>

<h2>RICE in one formula</h2>
<p><strong>RICE score = (Reach × Impact × Confidence) ÷ Effort</strong></p>
<ul>
<li><strong>Reach:</strong> users or events affected in a period, for example 2,000 users per quarter.</li>
<li><strong>Impact:</strong> a rough scale such as 3 (massive), 2 (high), 1 (medium), 0.5 (low), 0.25 (minimal).</li>
<li><strong>Confidence:</strong> 100%, 80% or 50% depending on how strong your evidence is.</li>
<li><strong>Effort:</strong> person-months (or person-weeks) for the whole team.</li>
</ul>

<h2>ICE in one formula</h2>
<p><strong>ICE score = Impact × Confidence × Ease</strong>, each rated 1 to 10. It is quicker because it skips Reach and uses a single Ease rating instead of an effort estimate.</p>

<h2>Worked example</h2>
<div class="geo-table-wrap not-typeset">
<table class="geo-table">
<caption>Three backlog items scored with RICE</caption>
<thead><tr><th>Idea</th><th>Reach</th><th>Impact</th><th>Confidence</th><th>Effort</th><th>RICE</th></tr></thead>
<tbody>
<tr><td>Simplify onboarding step 2</td><td>4,000</td><td>1</td><td>80%</td><td>1</td><td>3,200</td></tr>
<tr><td>Add referral program</td><td>1,500</td><td>2</td><td>50%</td><td>3</td><td>500</td></tr>
<tr><td>Dark mode</td><td>3,000</td><td>0.5</td><td>80%</td><td>2</td><td>600</td></tr>
</tbody>
</table>
</div>
<p>Onboarding wins here because many users hit it, the evidence is decent, and the effort is small. Notice that the ranking would change if Confidence on the referral program rose to 100% after a test.</p>

<h2>Which one should you use?</h2>
<ul>
<li><strong>ICE</strong> when you are early, data is thin, and you need a quick shortlist.</li>
<li><strong>RICE</strong> when you have usage numbers and need to compare projects of different sizes.</li>
<li>Either way, re-score after you learn something, and never let the score override strategy or risk.</li>
</ul>

<h2>Common mistakes</h2>
<ul>
<li>Scoring alone. Estimate together so engineering and design challenge the numbers.</li>
<li>False precision. A score of 3,200 versus 3,100 is a tie.</li>
<li>Ignoring dependencies, compliance, or strategic bets that a formula cannot capture.</li>
</ul>
`,
    faqs: [
      { q: "What does RICE stand for?", a: "Reach, Impact, Confidence and Effort. The score is Reach times Impact times Confidence, divided by Effort." },
      { q: "Is ICE or RICE better?", a: "Neither is universally better. ICE is faster and suits early stages; RICE adds Reach and an explicit effort estimate, which helps when comparing larger initiatives with real usage data." },
      { q: "How do I choose Confidence values?", a: "Tie them to evidence: 100% for solid data or a validated test, 80% for good signals, 50% for a hunch. Revisit them as you learn." },
    ],
  },

  "sql-cohort-retention-analysis": {
    tldr: "A <dfn>cohort retention</dfn> table groups users by signup week and shows what share is still active in each following week. You need two things: a cohort definition and an activity log. The PostgreSQL query below builds it in one statement.",
    body: `
<h2>What you are building</h2>
<p>Retention answers a simple question: of the people who joined in a given week, how many came back after 1, 2, 3 weeks? Reading each row left to right shows the decay curve; comparing rows shows whether newer cohorts retain better than older ones.</p>

<h2>Assumed tables</h2>
<ul>
<li><code>users(user_id, signup_ts)</code></li>
<li><code>events(user_id, event_name, event_ts)</code> where an event such as <code>session_start</code> counts as "active".</li>
</ul>

<h2>The query (PostgreSQL)</h2>
<pre><code>WITH cohorts AS (
  SELECT user_id,
         DATE_TRUNC('week', signup_ts)::date AS cohort_week
  FROM users
),
cohort_sizes AS (
  SELECT cohort_week, COUNT(*) AS cohort_size
  FROM cohorts
  GROUP BY cohort_week
),
activity AS (
  SELECT DISTINCT user_id,
         DATE_TRUNC('week', event_ts)::date AS active_week
  FROM events
  WHERE event_name = 'session_start'
)
SELECT c.cohort_week,
       (a.active_week - c.cohort_week) / 7        AS week_number,
       COUNT(DISTINCT a.user_id)                   AS active_users,
       ROUND(100.0 * COUNT(DISTINCT a.user_id)
             / cs.cohort_size, 1)                  AS retention_pct
FROM cohorts c
JOIN activity a
  ON a.user_id = c.user_id
 AND a.active_week &gt;= c.cohort_week
JOIN cohort_sizes cs
  ON cs.cohort_week = c.cohort_week
GROUP BY c.cohort_week, week_number, cs.cohort_size
ORDER BY c.cohort_week, week_number;</code></pre>

<h2>How it works</h2>
<ol>
<li><strong>cohorts</strong> assigns each user to the week they signed up.</li>
<li><strong>activity</strong> keeps one row per user per active week (<code>DISTINCT</code> avoids double counting).</li>
<li>Subtracting dates gives days; dividing by 7 gives the week offset (week 0 is the signup week).</li>
<li>Dividing active users by cohort size gives the retention percentage.</li>
</ol>

<h2>Reading the result</h2>
<div class="geo-table-wrap not-typeset">
<table class="geo-table">
<caption>Example output (illustrative numbers)</caption>
<thead><tr><th>Cohort week</th><th>Week 0</th><th>Week 1</th><th>Week 2</th><th>Week 3</th></tr></thead>
<tbody>
<tr><td>2026-10-05</td><td>100%</td><td>38%</td><td>27%</td><td>22%</td></tr>
<tr><td>2026-10-12</td><td>100%</td><td>41%</td><td>30%</td><td>25%</td></tr>
<tr><td>2026-10-19</td><td>100%</td><td>46%</td><td>34%</td><td>-</td></tr>
</tbody>
</table>
</div>
<p>If newer cohorts sit above older ones at the same week, something you changed is helping.</p>

<h2>Pitfalls</h2>
<ul>
<li>Pick an "active" event that reflects real value, not just opening the app.</li>
<li>Watch the newest cohort: incomplete weeks look like a drop but are just missing data.</li>
<li>Use the same timezone for signup and events, or week boundaries will drift.</li>
</ul>
<p>For how this fits with event tracking, see <a href="sql-ga4-mixpanel-product-funnel.html">Building a Clean Product Analytics Stack</a>.</p>
`,
    faqs: [
      { q: "What is cohort retention?", a: "It groups users by when they joined and measures what share of each group is still active in later periods, which shows whether your product keeps users over time." },
      { q: "Does this query work outside PostgreSQL?", a: "The logic is portable, but date functions differ. In BigQuery or MySQL, replace DATE_TRUNC and the date subtraction with the equivalent functions such as DATE_DIFF." },
      { q: "Which event should count as active?", a: "Choose an event that represents real value for your product, such as completing a core action, rather than a passive event like an app open." },
    ],
  },

  "data-science-for-product-teams": {
    tldr: "Data science helps most when a decision repeats, data is plentiful, and a better prediction changes what you do: forecasting, experimentation, segmentation, ranking. If the answer is one number once, a good SQL query is usually enough.",
    body: `
<h2>Start with the decision, not the model</h2>
<p>Teams often ask "can we use machine learning here?" A better question is "what decision will change if we know this?" If nothing changes, the model is decoration.</p>

<h2>Where it tends to pay off</h2>
<div class="geo-table-wrap not-typeset">
<table class="geo-table">
<caption>Product problems and the data science approach that fits</caption>
<thead><tr><th>Problem</th><th>Approach</th><th>Decision it supports</th></tr></thead>
<tbody>
<tr><td>Plan capacity or targets</td><td>Time-series forecasting</td><td>Staffing, inventory, goal setting</td></tr>
<tr><td>Did the change work?</td><td>Experiment design and analysis</td><td>Ship, iterate or roll back</td></tr>
<tr><td>Different users behave differently</td><td>Clustering and segmentation</td><td>Targeting, messaging, pricing tiers</td></tr>
<tr><td>Too many items to show</td><td>Ranking and recommendation</td><td>What appears first in feeds or search</td></tr>
<tr><td>Who is likely to churn?</td><td>Classification</td><td>Retention outreach</td></tr>
</tbody>
</table>
</div>

<h2>Where it usually does not</h2>
<ul>
<li>You have a few hundred rows and a simple question.</li>
<li>The metric is not trusted or events are tracked inconsistently.</li>
<li>There is no owner or process to act on the output.</li>
</ul>

<h2>A short checklist before building anything</h2>
<ol>
<li><strong>Decision:</strong> who acts on this, and how?</li>
<li><strong>Baseline:</strong> what does a simple rule or average achieve? A model must beat it.</li>
<li><strong>Data:</strong> is there enough history, and is it clean?</li>
<li><strong>Evaluation:</strong> how will you measure it offline, and then online with an experiment?</li>
<li><strong>Explainability:</strong> can you tell stakeholders why it predicts what it does?</li>
</ol>

<h2>Experiments are data science too</h2>
<p>Much of the value for product teams comes from well-run experiments: sample size planning, avoiding peeking, and reading uncertainty honestly. See <a href="controlled-experiment-product-growth.html">Treating Every Product Release Like a Controlled Experiment</a> for a product-side view.</p>
`,
    faqs: [
      { q: "When should a product team use machine learning?", a: "When a decision repeats often, there is enough clean data, and a better prediction would change an action. Otherwise a query, rule or dashboard is usually faster and easier to maintain." },
      { q: "What is the first thing to do before modeling?", a: "Define the decision and a simple baseline. If a basic rule gets most of the value, a complex model may not be worth the maintenance cost." },
      { q: "Is A/B testing a data science skill?", a: "Yes. Designing the sample size, choosing metrics and interpreting uncertainty correctly are core applied statistics skills that directly support product decisions." },
    ],
  },

  "ai-evals-for-llm-features": {
    tldr: "<dfn>LLM evaluation</dfn> means measuring an AI feature against a fixed test set before and after every change. Track three things together: quality (rubric-based), cost per request, and latency (p50 and p95). Block releases that regress.",
    body: `
<h2>Why "it looks good in the demo" is not enough</h2>
<p>LLM outputs vary, prompts get edited, and models are swapped. Without a repeatable test, you cannot tell whether a change made the feature better or just different. Evals are the unit tests of AI features.</p>

<h2>Step 1: Build a small golden dataset</h2>
<ul>
<li>Start with 50 to 200 real or realistic inputs, including hard and edge cases.</li>
<li>Write the expected behavior or a reference answer for each.</li>
<li>Version it like code and add new failures you find in production.</li>
</ul>

<h2>Step 2: Define quality with a rubric</h2>
<p>Break "good" into checkable criteria, for example: factually correct, follows the requested format, refuses unsafe requests, cites the provided context. Score each 0 or 1, or on a short scale. If you use an LLM as a judge, calibrate it against a sample of human-labeled cases first and re-check periodically.</p>

<h2>Step 3: Track cost and latency</h2>
<div class="geo-table-wrap not-typeset">
<table class="geo-table">
<caption>The three dimensions to compare for every change</caption>
<thead><tr><th>Dimension</th><th>Metric</th><th>How to measure</th></tr></thead>
<tbody>
<tr><td>Quality</td><td>Rubric pass rate</td><td>Run the golden set; compare to the last release</td></tr>
<tr><td>Cost</td><td>Cost per request</td><td>Input plus output tokens multiplied by your provider's current price</td></tr>
<tr><td>Latency</td><td>p50 and p95, time to first token</td><td>Measure under realistic load, not a single call</td></tr>
</tbody>
</table>
</div>

<h2>Step 4: Gate releases</h2>
<p>Run the eval in CI. Set thresholds, for example "pass rate must not drop more than 2 points and p95 latency must stay under the target." A cheaper model that keeps quality within tolerance is a win; a better answer that doubles cost may not be.</p>

<h2>Step 5: Monitor after launch</h2>
<ul>
<li>Log inputs, outputs, cost and latency with privacy in mind.</li>
<li>Sample real traffic for human review and add misses to the golden set.</li>
<li>Track user signals such as thumbs down, retries and handoffs to a human.</li>
</ul>

<h2>Common mistakes</h2>
<ul>
<li>Testing only happy-path examples.</li>
<li>Letting the judge model grade its own family of outputs without calibration.</li>
<li>Optimizing quality while ignoring cost, then being surprised by the bill.</li>
</ul>
`,
    faqs: [
      { q: "What is an LLM eval?", a: "A repeatable test that runs an AI feature against a fixed set of inputs and scores the outputs against defined criteria, so you can compare versions objectively." },
      { q: "How big should an eval dataset be?", a: "Start small, around 50 to 200 diverse cases, and grow it with real failures. A small, high-quality set you actually run beats a large one that nobody maintains." },
      { q: "Why track latency percentiles instead of the average?", a: "Averages hide slow outliers. The p95 shows what the slowest 5% of users experience, which usually drives complaints and drop-off." },
    ],
  },

  "marketing-funnel-metrics-that-matter": {
    tldr: "Track one or two metrics per funnel stage, then connect them to money: <dfn>CAC</dfn> (cost to acquire a customer), <dfn>ROAS</dfn> (revenue per ad dollar) and <dfn>payback period</dfn> (months to earn CAC back). Vanity metrics like impressions alone do not tell you if marketing is working.",
    body: `
<h2>The funnel at a glance</h2>
<div class="geo-table-wrap not-typeset">
<table class="geo-table">
<caption>Funnel stages and the metrics worth watching</caption>
<thead><tr><th>Stage</th><th>Question</th><th>Key metrics</th></tr></thead>
<tbody>
<tr><td>Awareness</td><td>Are the right people seeing us?</td><td>Reach, CPM, share of qualified traffic</td></tr>
<tr><td>Interest</td><td>Do they care enough to click?</td><td>CTR, cost per click, landing page bounce</td></tr>
<tr><td>Conversion</td><td>Do they sign up or buy?</td><td>Conversion rate, cost per lead</td></tr>
<tr><td>Activation</td><td>Do they reach the first value?</td><td>Activation rate, time to value</td></tr>
<tr><td>Retention and revenue</td><td>Do they stay and pay?</td><td>Retention, repeat purchase, LTV</td></tr>
</tbody>
</table>
</div>

<h2>Connecting the funnel to money</h2>
<ul>
<li><strong>CAC</strong> = total sales and marketing spend ÷ new customers acquired.</li>
<li><strong>ROAS</strong> = revenue attributed to ads ÷ ad spend.</li>
<li><strong>LTV:CAC</strong> compares lifetime value to acquisition cost; many teams aim for a ratio comfortably above 1 and check what is sustainable for their model.</li>
<li><strong>Payback period</strong> = CAC ÷ monthly gross margin per customer, so it tells you how long cash is tied up.</li>
</ul>

<h2>A quick example</h2>
<p>Suppose you spend 10,000,000 IDR on ads and win 50 customers. CAC is 200,000 IDR. If each customer brings 80,000 IDR gross margin per month, payback is 2.5 months. If the same spend produced 20 customers, payback would be 6.25 months, which may be too slow for your cash position.</p>

<h2>Traps that make dashboards lie</h2>
<ul>
<li><strong>Blended vs channel CAC:</strong> a cheap organic base can hide an expensive paid channel.</li>
<li><strong>Attribution windows:</strong> last-click credit favors bottom-funnel channels and undervalues awareness.</li>
<li><strong>Averages across segments:</strong> look at cohorts and channels separately.</li>
<li><strong>Ignoring quality:</strong> cheap leads that never activate are not cheap.</li>
</ul>

<h2>Tie it back to product data</h2>
<p>Marketing metrics are only half the story. Pair them with product funnels and cohorts, as described in <a href="sql-ga4-mixpanel-product-funnel.html">Building a Clean Product Analytics Stack</a>, so you can see whether acquired users actually stick.</p>
`,
    faqs: [
      { q: "What is the difference between CAC and ROAS?", a: "CAC is the cost to acquire one customer across the spend you include, while ROAS is revenue generated per unit of ad spend. CAC is about cost per customer; ROAS is about return per ad dollar." },
      { q: "What is a payback period?", a: "The time it takes for the gross margin from a customer to cover what it cost to acquire them. Shorter payback means cash returns faster." },
      { q: "Why can attribution be misleading?", a: "Different models give credit to different touchpoints. Last-click, for example, over-credits the final channel and under-credits earlier awareness activity." },
    ],
  },
};

// ---------------------------------------------------------------------------
// Mindmap data (own paraphrase of the book structure). Used by the mindmap page.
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
        { t: "Three rules", c: [
          { t: "Talk about their life, not your idea" },
          { t: "Past specifics over future opinions" },
          { t: "Talk less, listen more" },
        ]},
        { t: "Bad data", c: [
          { t: "Compliments", c: [{ t: "Thank them, steer back to facts" }] },
          { t: "Fluff", c: [{ t: "Generic claims" }, { t: "Hypotheticals: 'I would...'" }] },
          { t: "Ideas", c: [{ t: "Ask why they want it" }] },
        ]},
        { t: "Good questions", c: [
          { t: "Talk me through the last time..." },
          { t: "What else have you tried?" },
          { t: "What does this cost you?" },
          { t: "Why does that matter?" },
        ]},
        { t: "Commitment & advancement", c: [
          { t: "Time" },
          { t: "Reputation: an introduction" },
          { t: "Money: a pre-order" },
          { t: "No next step = a polite no" },
        ]},
        { t: "Apply it", c: [
          { t: "Pair interviews with funnel data" },
          { t: "Write down what you learned" },
          { t: "Share notes with the team" },
        ]},
      ],
    },
  },
};
