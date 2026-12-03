(function () {
    if (window.location.protocol === 'file:') {
        document.querySelectorAll('a[href^="/"]').forEach(function (el) {
            var h = el.getAttribute('href');
            var isSub = window.location.pathname.includes('/projects/') || window.location.pathname.includes('/blog/') || window.location.pathname.includes('/about/') || window.location.pathname.includes('/credentials/');
            var prefix = isSub ? '../' : '';
            if (h === '/' || h === '/index.html' || h === '/#home') {
                el.setAttribute('href', prefix + 'index.html');
            } else if (h.startsWith('/#')) {
                el.setAttribute('href', prefix + 'index.html' + h.substring(1));
            } else {
                el.setAttribute('href', prefix + h.substring(1));
            }
        });
    }

    var toggle = document.getElementById('mobile-sidebar-toggle');
    var sidebar = document.getElementById('docs-sidebar');
    function setOpen(open) {
        if (!toggle || !sidebar) return;
        sidebar.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.documentElement.classList.toggle('drawer-open', open);
        document.body.classList.toggle('drawer-open', open);
    }

    if (toggle && sidebar) {
        toggle.addEventListener('click', function () {
            setOpen(!sidebar.classList.contains('is-open'));
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && sidebar.classList.contains('is-open')) {
                setOpen(false);
            }
        });

        sidebar.addEventListener('click', function (e) {
            var link = e.target.closest('.toc-link, .sidebar-link');
            if (link && sidebar.classList.contains('is-open')) {
                setOpen(false);
            }
        });
    }

    // Table of Contents (Daftar Isi) scrollspy (re-bindable after EN/ID DOM swap)
    var activeObserver = null;
    function bindTocScrollspy() {
        if (activeObserver) { activeObserver.disconnect(); activeObserver = null; }
        var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc-link[href^="#"]'));
        if (!tocLinks.length) return;
        var headings = [];
        tocLinks.forEach(function (a) {
            var id = a.getAttribute('href').slice(1);
            var target = document.getElementById(id);
            if (target) headings.push(target);
        });

        function setActive(id) {
            tocLinks.forEach(function (a) {
                var active = a.getAttribute('href') === '#' + id;
                a.classList.toggle('is-active', active);
                if (active) a.setAttribute('aria-current', 'location');
                else a.removeAttribute('aria-current');
            });
        }

        if (headings.length) {
            setActive(headings[0].id);
            if ('IntersectionObserver' in window) {
                activeObserver = new IntersectionObserver(function (entries) {
                    var visible = entries.filter(function (e) { return e.isIntersecting; });
                    if (visible.length) {
                        visible.sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; });
                        setActive(visible[0].target.id);
                    }
                }, { rootMargin: '-76px 0px -65% 0px', threshold: 0 });
                headings.forEach(function (h) { activeObserver.observe(h); });
            }

            tocLinks.forEach(function (a) {
                if (!a.dataset.tocBound) {
                    a.dataset.tocBound = '1';
                    a.addEventListener('click', function () {
                        setActive(a.getAttribute('href').slice(1));
                    });
                }
            });
        }
    }
    window.refreshTocScrollspy = bindTocScrollspy;
    bindTocScrollspy();

    // Interactive article labs (delegated so they survive EN/ID DOM swaps)
    function syncReadinessLab(lab) {
        if (!lab) return;
        var gates = Array.prototype.slice.call(lab.querySelectorAll('[data-ai-gate]'));
        var total = gates.length || 6;
        var done = gates.filter(function (g) { return g.getAttribute('aria-pressed') === 'true'; }).length;
        var pct = Math.round((done / total) * 100);
        var scoreEl = lab.querySelector('[data-ai-score]');
        var tierEl = lab.querySelector('[data-ai-tier]');
        var fillEl = lab.querySelector('[data-ai-fill]');
        var adviceEl = lab.querySelector('[data-ai-advice]');

        if (scoreEl) scoreEl.textContent = done + ' / ' + total + ' (' + pct + '%)';
        if (fillEl) {
            fillEl.style.width = pct + '%';
            fillEl.classList.toggle('is-mid', done >= 3 && done <= 4);
            fillEl.classList.toggle('is-high', done >= 5);
        }
        if (tierEl) {
            var tierText = done >= 5 ? lab.getAttribute('data-tier-high') : (done >= 3 ? lab.getAttribute('data-tier-mid') : lab.getAttribute('data-tier-low'));
            tierEl.textContent = tierText || '';
            tierEl.classList.toggle('is-mid', done >= 3 && done <= 4);
            tierEl.classList.toggle('is-high', done >= 5);
        }
        if (adviceEl) {
            var missing = gates.find(function (g) { return g.getAttribute('aria-pressed') !== 'true'; });
            if (missing) {
                var prefix = lab.getAttribute('data-next-prefix') || 'Next priority: ';
                adviceEl.textContent = prefix + (missing.getAttribute('data-ai-next') || '');
            } else {
                adviceEl.textContent = lab.getAttribute('data-all-done') || 'All six production gates are covered.';
            }
        }
    }

    document.addEventListener('click', function (e) {
        var tab = e.target.closest('[data-ai-tab]');
        if (tab) {
            var lab = tab.closest('.ai-lab');
            var key = tab.getAttribute('data-ai-tab');
            if (lab && key) {
                lab.querySelectorAll('[data-ai-tab]').forEach(function (btn) {
                    btn.setAttribute('aria-selected', btn === tab ? 'true' : 'false');
                });
                lab.querySelectorAll('[data-ai-panel]').forEach(function (panel) {
                    panel.hidden = panel.getAttribute('data-ai-panel') !== key;
                });
            }
            return;
        }

        var gate = e.target.closest('[data-ai-gate]');
        if (gate) {
            var nextState = gate.getAttribute('aria-pressed') === 'true' ? 'false' : 'true';
            gate.setAttribute('aria-pressed', nextState);
            syncReadinessLab(gate.closest('[data-ai-readiness]'));
            return;
        }

        var reset = e.target.closest('[data-ai-reset]');
        if (reset) {
            var rLab = reset.closest('[data-ai-readiness]');
            if (rLab) {
                rLab.querySelectorAll('[data-ai-gate]').forEach(function (g) { g.setAttribute('aria-pressed', 'false'); });
                syncReadinessLab(rLab);
            }
        }
    });

    document.querySelectorAll('[data-ai-readiness]').forEach(syncReadinessLab);
})();

function copyCode(btn) {
    var text = btn.getAttribute('data-copy');
    if (!text) {
        var codeBox = btn.closest('.code-box, .article-code');
        if (!codeBox) return;
        var pre = codeBox.querySelector('pre');
        text = pre ? pre.innerText : '';
    }
    if (!text) return;
    navigator.clipboard.writeText(text).then(function () {
        var copyIcon = btn.querySelector('.copy-icon');
        var checkIcon = btn.querySelector('.check-icon');
        if (copyIcon && checkIcon) {
            copyIcon.classList.add('hidden');
            checkIcon.classList.remove('hidden');
            setTimeout(function () {
                copyIcon.classList.remove('hidden');
                checkIcon.classList.add('hidden');
            }, 2000);
            return;
        }
        var prev = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(function () { btn.textContent = prev; }, 2000);
    });
}
