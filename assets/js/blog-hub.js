/* Blog hub: topic filter (progressive enhancement; all cards visible without JS). */
(function () {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-topic-tab]'));
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-topic]'));
    var empty = document.getElementById('topic-empty');
    var shelf = document.getElementById('book-shelf');
    if (!tabs.length) return;

    var valid = tabs.map(function (t) { return t.getAttribute('data-topic-tab'); });

    function apply(topic, push) {
        if (valid.indexOf(topic) === -1) topic = 'all';
        var shown = 0;
        cards.forEach(function (c) {
            var match = topic === 'all' || c.getAttribute('data-topic') === topic;
            c.hidden = !match;
            if (match && c.classList.contains('post-card')) shown++;
        });
        tabs.forEach(function (t) {
            t.setAttribute('aria-selected', t.getAttribute('data-topic-tab') === topic ? 'true' : 'false');
        });
        if (shelf) shelf.hidden = !(topic === 'all' || topic === 'ebook');
        if (empty) empty.classList.toggle('is-visible', shown === 0);
        if (push) {
            var url = new URL(window.location.href);
            if (topic === 'all') url.searchParams.delete('topic'); else url.searchParams.set('topic', topic);
            history.replaceState(null, '', url.toString());
            if (typeof window.trackPortfolioEvent === 'function') {
                window.trackPortfolioEvent('blog_topic_filter', { topic: topic });
            }
        }
    }

    tabs.forEach(function (t, i) {
        t.addEventListener('click', function () { apply(t.getAttribute('data-topic-tab'), true); });
        t.addEventListener('keydown', function (e) {
            var n = null;
            if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
            if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
            if (n) { e.preventDefault(); n.focus(); n.click(); }
        });
    });

    apply(new URLSearchParams(window.location.search).get('topic') || 'all', false);
})();
