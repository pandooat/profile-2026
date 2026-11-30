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
    if (toggle && sidebar) {
        function setOpen(open) {
            sidebar.classList.toggle('is-open', open);
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            document.documentElement.classList.toggle('drawer-open', open);
            document.body.classList.toggle('drawer-open', open);
        }

        toggle.addEventListener('click', function () {
            setOpen(!sidebar.classList.contains('is-open'));
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && sidebar.classList.contains('is-open')) {
                setOpen(false);
            }
        });
    }
})();

function copyCode(btn) {
    var text = btn.getAttribute('data-copy');
    if (!text) {
        var codeBox = btn.closest('.code-box');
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
        }
    });
}
