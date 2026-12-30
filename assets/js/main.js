(function () {
    const root = document.documentElement;
    const STORAGE_KEY = 'portfolio-theme';
    const VALID_VIEWS = ['about', 'projects', 'experience', 'skills', 'contact'];

    // 1. 浅深色主题切换
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
        root.setAttribute('data-theme', saved);
    }

    const themeBtn = document.getElementById('themeToggle');
    function syncThemeIcon() {
        if (!themeBtn) return;
        const isDark = root.getAttribute('data-theme') === 'dark';
        themeBtn.setAttribute('aria-label', isDark ? '切换为浅色模式' : '切换为深色模式');
        themeBtn.title = isDark ? '切换为浅色模式' : '切换为深色模式';
        themeBtn.innerHTML = isDark
            ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17" height="17"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
            : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17" height="17"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }

    if (themeBtn) {
        syncThemeIcon();
        themeBtn.addEventListener('click', function () {
            const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            localStorage.setItem(STORAGE_KEY, next);
            syncThemeIcon();
        });
    }

    // 2. 多视图页面切换（支持 Hash 路由与前进/后退）
    const views = Array.from(document.querySelectorAll('.page-view[data-view]'));
    const navButtons = Array.from(document.querySelectorAll('[data-nav-view]'));

    function activateView(viewName, updateHash) {
        const target = VALID_VIEWS.includes(viewName) ? viewName : 'about';
        views.forEach(function (v) {
            const isActive = v.getAttribute('data-view') === target;
            v.classList.toggle('active', isActive);
            v.hidden = !isActive;
        });
        navButtons.forEach(function (btn) {
            const isActive = btn.getAttribute('data-nav-view') === target;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-current', isActive ? 'page' : 'false');
        });
        if (updateHash && window.location.hash !== '#' + target) {
            try {
                history.pushState(null, '', '#' + target);
            } catch (e) {
                window.location.hash = target;
            }
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
    }

    document.querySelectorAll('[data-goto]').forEach(function (el) {
        el.addEventListener('click', function (e) {
            const target = el.getAttribute('data-goto');
            if (!target) return;
            e.preventDefault();
            activateView(target, true);
        });
    });

    navButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const target = btn.getAttribute('data-nav-view');
            if (target) activateView(target, true);
        });
    });

    window.addEventListener('hashchange', function () {
        const hash = window.location.hash.replace(/^#/, '');
        activateView(hash || 'about', false);
    });

    // 初始视图解析
    const initialHash = window.location.hash.replace(/^#/, '');
    activateView(initialHash || 'about', false);

    // 3. 项目内 Segmented Tabs 切换
    document.querySelectorAll('[data-tab-group]').forEach(function (group) {
        const buttons = Array.from(group.querySelectorAll('.tab-btn[data-tab]'));
        const panels = Array.from(group.querySelectorAll('.tab-panel[data-panel]'));
        buttons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                const target = btn.getAttribute('data-tab');
                buttons.forEach(function (b) {
                    const active = b === btn;
                    b.classList.toggle('active', active);
                    b.setAttribute('aria-selected', active ? 'true' : 'false');
                });
                panels.forEach(function (p) {
                    p.classList.toggle('active', p.getAttribute('data-panel') === target);
                });
            });
        });
    });

    // 4. Toast 提示
    const toast = document.getElementById('toast');
    let toastTimer = null;
    function showToast(msg) {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toast.classList.remove('show');
        }, 2200);
    }

    // 5. 一键复制
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const text = btn.getAttribute('data-copy');
            if (!text) return;
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(function () {
                    showToast('已复制：' + text);
                }).catch(function () {
                    showToast('请手动复制：' + text);
                });
            } else {
                showToast('请手动复制：' + text);
            }
        });
    });

    // 6. 下载简历反馈提示
    document.querySelectorAll('[data-download-cv]').forEach(function (link) {
        link.addEventListener('click', function () {
            showToast('正在下载简历 PDF...');
        });
    });

    // 7. 微信弹窗与截图灯箱
    const wechatModal = document.getElementById('wechatModal');
    document.querySelectorAll('[data-open-wechat]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            if (wechatModal) wechatModal.classList.add('open');
        });
    });

    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');

    document.querySelectorAll('[data-lightbox]').forEach(function (card) {
        card.addEventListener('click', function () {
            if (!lightbox || !lightboxImg) return;
            lightboxImg.src = card.getAttribute('data-lightbox') || '';
            lightboxImg.alt = card.getAttribute('data-caption') || '';
            if (lightboxCaption) {
                lightboxCaption.textContent = card.getAttribute('data-caption') || '';
            }
            lightbox.classList.add('open');
        });
    });

    document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const modal = btn.closest('.modal-backdrop');
            if (modal) modal.classList.remove('open');
        });
    });

    document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
        backdrop.addEventListener('click', function (e) {
            if (e.target === backdrop) backdrop.classList.remove('open');
        });
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal-backdrop.open').forEach(function (m) {
                m.classList.remove('open');
            });
        }
    });
})();
