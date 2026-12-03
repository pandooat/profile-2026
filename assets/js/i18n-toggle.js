/**
 * Bilingual EN / ID Toggle for Pandu Pramana Atmaja Portfolio & Blog Articles
 * Default: English (global SEO/AEO/GEO). Persists preference in localStorage ("pandu_lang").
 *
 * Supports:
 *   1) legacy single button:  <button data-lang-toggle>
 *   2) segmented switch:      <div class="lang-switch"><button data-lang-set="en">EN</button><button data-lang-set="id">ID</button></div>
 *   3) blog hub translations: window.PANDU_I18N_EXTRA (assets/js/i18n-blog.js)
 *   4) full article EN/ID:    window.PANDU_ARTICLE_ID (assets/js/articles-id/<slug>.js)
 */
(function () {
    var DICT = {
        id: {
            "hero.subtitle": "DATA ANALYST & PRODUCT MANAGER",
            "about.p1": "Data Analyst & Product Manager berbasis di Jawa Tengah, Indonesia yang menjembatani perilaku pengguna, analitik SQL/GA4/Mixpanel, dan eksekusi teknis untuk merilis produk berdampak tinggi. Berlatar belakang Ilmu & Teknologi Pangan UNS serta Quality Control di Jepang, saya memperlakukan setiap rilis produk seperti eksperimen terkontrol.",
            "about.p2": "Tersertifikasi Google Business Intelligence dan Digital Product Management, saya memimpin pertumbuhan produk di OXO (+40% user engagement) dan membangun Cryptonus Indonesia dari nol—serta rutin berbagi studi kasus Product Analytics, A/B Testing, dan Roadmapping.",
            "about.mobile": "Data Analyst & Product Manager dari Jawa Tengah, Indonesia yang menggabungkan SQL, GA4, Mixpanel, Google BI, A/B testing, dan technical QA untuk pertumbuhan produk terukur.",
            "about.focus.title": "Fokus Utama",
            "about.focus.1.t": "Product Analytics & Business Intelligence",
            "about.focus.1.d": "Analisis kohort SQL, diagnostik funnel GA4 & Mixpanel, serta dashboard KPI siap keputusan.",
            "about.focus.2.t": "Eksperimen A/B & Pertumbuhan Produk",
            "about.focus.2.d": "Meningkatkan user engagement OXO sebesar 40% lewat roadmap berbasis hipotesis dan optimasi funnel.",
            "about.focus.3.t": "Jembatan Data, Produk & Technical QA",
            "about.focus.3.d": "Mengubah sinyal Voice-of-Customer menjadi spesifikasi produk jelas dengan HTML/CSS/JS, React, UI/UX, dan QA.",
            "btn.readall": "Baca Selengkapnya",
            "btn.downloadcv": "Unduh CV (PDF)",
            "btn.viewprojects": "Lihat Semua Proyek",
            "contact.avail": "[OK] Terbuka untuk posisi Data Analyst, Product Analyst & Product Manager, serta konsultasi product analytics.",
            "contact.send": "Kirim Pesan",
            "aboutpage.lead": "Pandu Pramana Atmaja — Data Analyst & Product Manager yang menghubungkan telemetri SQL/BI, perilaku pengguna, dan eksperimen terkontrol dari Jawa Tengah, Indonesia.",
            "aboutpage.status": "Terbuka untuk Peran Data Analyst & PM",
            "aboutpage.tldr": "Singkatnya, Pandu Pramana Atmaja menggabungkan ketelitian eksperimen Ilmu Pangan (UNS), analitik Google Business Intelligence, dan 10 bulan Quality Control di Jepang dengan Product Management—mendorong +40% engagement di OXO dan penurunan cacat produk -10%.",
            "projects.intro": "Kumpulan studi kasus Product Management, eksperimen A/B, product analytics SQL/BI, dan pengukuran kualitas oleh Pandu Pramana Atmaja.",
            "credentials.intro": "Sertifikasi terverifikasi Data Analytics, Business Intelligence, Generative AI, Product Management, SEO, dan Quality Assurance milik Pandu Pramana Atmaja.",
            "credentials.m.total": "Kredensial terverifikasi",
            "credentials.m.specs": "Spesialisasi",
            "credentials.m.courses": "Sertifikat kursus",
            "credentials.m.domains": "Bidang keahlian",
            "credentials.specs.title": "Spesialisasi & Sertifikasi Profesional",
            "credentials.core.title": "Kredensial Tambahan LinkedIn & Industri",
            "credentials.courses.title": "Sertifikat Kursus",
            "credentials.edu.title": "Pendidikan & Penghargaan",
            "credentials.toolkit.title": "Perangkat Data, AI & Produk",
            "home.blog.subtitle": "Catatan praktis terbaru seputar Product Management, SQL & Data Analytics, AI Engineering, Marketing, dan ringkasan buku.",
            "home.blog.all": "Semua artikel",
            "home.blog.read": "Baca artikel",
            "blog.intro": "Catatan praktis seputar Product Management, Data Analyst, Data Science, AI Engineer, Marketing, serta ringkasan buku dan mindmap oleh Pandu Pramana Atmaja.",
            "blog.topic.all": "Semua",
            "blog.shelf.title": "Rak Buku & Mindmap",
            "blog.shelf.desc": "Ringkasan buku dengan kata-kata sendiri, lengkap dengan mindmap interaktif.",
            "blog.empty": "Belum ada tulisan untuk topik ini.",
            "blog.read": "Baca selengkapnya →",
            "blog.book.summary": "Baca Ringkasan",
            "blog.book.mindmap": "Buka Mindmap",
            "blog.byline": "Oleh",
            "article.back": "Kembali ke Blog",
            "article.toc": "Daftar Isi",
            "article.writtenby": "Ditulis oleh"
        }
    };

    if (window.PANDU_I18N_EXTRA && typeof window.PANDU_I18N_EXTRA === "object") {
        Object.keys(window.PANDU_I18N_EXTRA).forEach(function (k) {
            DICT.id[k] = window.PANDU_I18N_EXTRA[k];
        });
    }

    var originals = {};
    var articleOrig = null;

    function captureOriginals() {
        document.querySelectorAll("[data-i18n]").forEach(function (el) {
            var k = el.getAttribute("data-i18n");
            if (k && !(k in originals)) {
                originals[k] = el.textContent;
            }
        });
    }

    function captureArticleOriginals() {
        if (articleOrig || !window.PANDU_ARTICLE_ID) return;
        var titleEl = document.querySelector("h1.doc-title");
        var subEl = document.querySelector(".doc-subtitle");
        var catEl = document.querySelector(".doc-cat-pill");
        var tldrLabelEl = document.querySelector(".geo-tldr-label");
        var tldrBodyEl = document.querySelector(".geo-tldr-body") ||
            (document.querySelector(".geo-tldr") ? document.querySelector(".geo-tldr").lastElementChild : null);
        var bookLabelEl = document.querySelector(".callout-amber .callout-label");
        var bookBodyEl = document.querySelector(".callout-amber p");
        var flowEl = document.getElementById("article-content-flow");
        var tocOrig = {};
        document.querySelectorAll(".toc-link[href^='#']").forEach(function (a) {
            tocOrig[a.getAttribute("href").slice(1)] = a.textContent;
        });

        articleOrig = {
            title: titleEl ? titleEl.textContent : null,
            subtitle: subEl ? subEl.textContent : null,
            catLabel: catEl ? catEl.textContent : null,
            tldrLabel: tldrLabelEl ? tldrLabelEl.textContent : null,
            tldrHtml: tldrBodyEl ? tldrBodyEl.innerHTML : null,
            bookLabel: bookLabelEl ? bookLabelEl.textContent : null,
            bookHtml: bookBodyEl ? bookBodyEl.innerHTML : null,
            flowHtml: flowEl ? flowEl.innerHTML : null,
            toc: tocOrig
        };
    }

    function applyArticleLang(lang) {
        var data = window.PANDU_ARTICLE_ID;
        if (!data) return;
        captureArticleOriginals();

        var isId = lang === "id";
        var titleEl = document.querySelector("h1.doc-title");
        var subEl = document.querySelector(".doc-subtitle");
        var catEl = document.querySelector(".doc-cat-pill");
        var tldrLabelEl = document.querySelector(".geo-tldr-label");
        var tldrBodyEl = document.querySelector(".geo-tldr-body") ||
            (document.querySelector(".geo-tldr") ? document.querySelector(".geo-tldr").lastElementChild : null);
        var bookLabelEl = document.querySelector(".callout-amber .callout-label");
        var bookBodyEl = document.querySelector(".callout-amber p");
        var flowEl = document.getElementById("article-content-flow");

        if (titleEl) titleEl.textContent = isId && data.title ? data.title : articleOrig.title;
        if (subEl) subEl.textContent = isId && data.subtitle ? data.subtitle : articleOrig.subtitle;
        if (catEl && articleOrig.catLabel !== null) {
            catEl.textContent = isId && data.catLabel ? data.catLabel : articleOrig.catLabel;
        }
        if (tldrLabelEl) tldrLabelEl.textContent = isId && data.tldrLabel ? data.tldrLabel : articleOrig.tldrLabel;
        if (tldrBodyEl) tldrBodyEl.innerHTML = isId && data.tldr ? data.tldr : articleOrig.tldrHtml;
        if (bookLabelEl && articleOrig.bookLabel !== null) {
            bookLabelEl.textContent = isId && data.bookBannerLabel ? data.bookBannerLabel : articleOrig.bookLabel;
        }
        if (bookBodyEl && articleOrig.bookHtml !== null) {
            bookBodyEl.innerHTML = isId && data.bookBannerHtml ? data.bookBannerHtml : articleOrig.bookHtml;
        }
        if (flowEl && articleOrig.flowHtml !== null) {
            flowEl.innerHTML = isId && data.flowHtml ? data.flowHtml : articleOrig.flowHtml;
        }

        document.querySelectorAll(".toc-link[href^='#']").forEach(function (a) {
            var id = a.getAttribute("href").slice(1);
            if (isId && data.tocLabels && data.tocLabels[id]) {
                a.textContent = data.tocLabels[id];
            } else if (articleOrig.toc[id] !== undefined) {
                a.textContent = articleOrig.toc[id];
            }
        });

        if (typeof window.refreshTocScrollspy === "function") {
            window.refreshTocScrollspy();
        }
    }

    function applyLang(lang) {
        captureOriginals();
        document.documentElement.setAttribute("data-lang", lang);
        document.documentElement.setAttribute("lang", lang === "id" ? "id" : "en");

        document.querySelectorAll("[data-i18n]").forEach(function (el) {
            var k = el.getAttribute("data-i18n");
            if (lang === "id" && DICT.id[k]) {
                el.textContent = DICT.id[k];
            } else if (originals[k] !== undefined) {
                el.textContent = originals[k];
            }
        });

        applyArticleLang(lang);

        // Segmented switch
        document.querySelectorAll("[data-lang-set]").forEach(function (btn) {
            btn.setAttribute("aria-pressed", btn.getAttribute("data-lang-set") === lang ? "true" : "false");
        });

        // Legacy single toggle button
        document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
            var isId = lang === "id";
            btn.setAttribute("aria-pressed", isId ? "true" : "false");
            var enSpan = btn.querySelector(".lang-en");
            var idSpan = btn.querySelector(".lang-id");
            if (enSpan && idSpan) {
                enSpan.style.opacity = isId ? "0.45" : "1";
                enSpan.style.fontWeight = isId ? "400" : "700";
                idSpan.style.opacity = isId ? "1" : "0.45";
                idSpan.style.fontWeight = isId ? "700" : "400";
            }
        });
        try { localStorage.setItem("pandu_lang", lang); } catch (e) {}
    }

    function track(lang) {
        if (typeof window.trackPortfolioEvent === "function") {
            window.trackPortfolioEvent("lang_toggle", { language: lang });
        }
    }

    function init() {
        captureOriginals();
        captureArticleOriginals();
        var saved = "en";
        try { saved = localStorage.getItem("pandu_lang") || "en"; } catch (e) {}
        applyLang(saved === "id" ? "id" : "en");

        document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                var cur = document.documentElement.getAttribute("data-lang") || "en";
                var next = cur === "en" ? "id" : "en";
                applyLang(next);
                track(next);
            });
        });

        document.querySelectorAll("[data-lang-set]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                var next = btn.getAttribute("data-lang-set") === "id" ? "id" : "en";
                if ((document.documentElement.getAttribute("data-lang") || "en") === next) return;
                applyLang(next);
                track(next);
            });
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
