/**
 * Lightweight Portfolio Funnel Analytics (GA4 Ready)
 * Paste your real GA4 Measurement ID (e.g. "G-XXXXXXXXXX") below when ready.
 * Tracks recruiter conversion events: cv_download, copy_email, copy_sql, contact_submit, case_study_open, lang_toggle.
 */
(function () {
    var GA4_MEASUREMENT_ID = window.PANDU_GA4_ID || "";

    if (GA4_MEASUREMENT_ID && /^G-[A-Z0-9]+$/i.test(GA4_MEASUREMENT_ID)) {
        var s = document.createElement("script");
        s.async = true;
        s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA4_MEASUREMENT_ID);
        document.head.appendChild(s);

        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag("js", new Date());
        window.gtag("config", GA4_MEASUREMENT_ID, { anonymize_ip: true });
    }

    window.trackPortfolioEvent = function (eventName, params) {
        try {
            if (typeof window.gtag === "function") {
                window.gtag("event", eventName, params || {});
            }
        } catch (e) {}
    };

    document.addEventListener("click", function (e) {
        var el = e.target.closest("[data-track]");
        if (!el) return;
        window.trackPortfolioEvent(el.getAttribute("data-track"), {
            label: el.getAttribute("data-track-label") || (el.textContent || "").trim().slice(0, 60),
            page_path: window.location.pathname
        });
    });
})();
