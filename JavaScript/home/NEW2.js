(function () {
    const box = document.getElementById('papeis-de-parede');
    if (!box) return;

    // 1. Troca de abas (Minecraft, Dungeons, Legends)
    const tabs = Array.from(box.querySelectorAll('.zc-wp-tab'));
    const panels = Array.from(box.querySelectorAll('.zc-wp-panel'));

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const targetId = tab.dataset.wpTab;

            tabs.forEach((t) => {
                const active = t === tab;
                t.classList.toggle('is-active', active);
                t.setAttribute('aria-selected', String(active));
            });

            panels.forEach((panel) => {
                const match = panel.id === targetId;
                panel.classList.toggle('is-active', match);
                panel.hidden = !match;
            });
        });
    });

    // 2. Carrossel de páginas + botões numerados na aba Minecraft
    const pages = Array.from(box.querySelectorAll('.zc-wp-page'));
    const pageButtons = Array.from(box.querySelectorAll('.zc-wp-page-btn'));
    const pageInfo = document.getElementById('zcWpPageInfo');
    const prevBtn = document.getElementById('zcWpPrev');
    const nextBtn = document.getElementById('zcWpNext');
    let pageIndex = 0;

    function showPage(index) {
        if (!pages.length) return;
        pageIndex = (index + pages.length) % pages.length;

        pages.forEach((page, idx) => {
            page.classList.toggle('is-active', idx === pageIndex);
        });

        pageButtons.forEach((btn, idx) => {
            const active = idx === pageIndex;
            btn.classList.toggle('is-active', active);
            if (active) {
                btn.setAttribute('aria-current', 'page');
            } else {
                btn.removeAttribute('aria-current');
            }
        });

        if (pageInfo) {
            pageInfo.textContent = `Página ${pageIndex + 1} de ${pages.length}`;
        }
    }

    pageButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const targetPage = Number(btn.dataset.gotoPage);
            if (!Number.isNaN(targetPage)) {
                showPage(targetPage);
            }
        });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => showPage(pageIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showPage(pageIndex + 1));
})();






(function () {
    const track = document.getElementById('zcScTrack');
    const pagination = document.getElementById('zcScPagination');
    const prevBtn = document.getElementById('zcScPrev');
    const nextBtn = document.getElementById('zcScNext');
    if (!track) return;

    const cards = Array.from(track.querySelectorAll('.zc-sc-card'));
    const pageBtns = pagination ? Array.from(pagination.querySelectorAll('.zc-sc-page-btn')) : [];
    const total = cards.length;
    if (!total) return;

    let centerIdx = cards.findIndex((c) => c.classList.contains('is-center'));
    if (centerIdx < 0) centerIdx = Math.floor(total / 2);

    function mod(n, m) {
        return ((n % m) + m) % m;
    }

    function applyPositions() {
        const half = Math.floor(total / 2);

        cards.forEach((card, i) => {
            let diff = i - centerIdx;
            if (diff > half) diff -= total;
            if (diff < -half) diff += total;

            card.style.order = String(diff + half + 1);
            card.classList.toggle('is-center', diff === 0);
            card.classList.remove('is-swapping');
        });

        pageBtns.forEach((btn, idx) => {
            const active = idx === centerIdx;
            btn.classList.toggle('is-active', active);
            if (active) btn.setAttribute('aria-current', 'page');
            else btn.removeAttribute('aria-current');
        });
    }

    function goTo(newIndex) {
        centerIdx = mod(newIndex, total);
        cards.forEach((card) => card.classList.add('is-swapping'));
        requestAnimationFrame(() => {
            requestAnimationFrame(applyPositions);
        });
    }

    cards.forEach((card, idx) => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('a') && idx !== centerIdx) {
                goTo(idx);
            }
        });
    });

    pageBtns.forEach((btn, idx) => {
        btn.addEventListener('click', () => goTo(idx));
    });

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(centerIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(centerIdx + 1));

    applyPositions();
})();

















(function () {
    const section = document.getElementById('downloads-servidor');
    if (!section) return;

    const cards = Array.from(section.querySelectorAll('.zc-bedrock-card'));

    cards.forEach((card) => {
        const eulaBox = card.querySelector('.zc-eula-checkbox');
        const dlBtn = card.querySelector('.zc-dl-action-btn');
        if (!eulaBox || !dlBtn) return;

        function syncButton() {
            const agreed = eulaBox.checked;
            dlBtn.disabled = !agreed;
            dlBtn.classList.toggle('is-enabled', agreed);
        }

        eulaBox.addEventListener('change', syncButton);
        syncButton();

        dlBtn.addEventListener('click', () => {
            if (dlBtn.disabled) return;
            const selectedRadio = card.querySelector('input[type="radio"]:checked');
            const platform = card.dataset.platform || 'servidor';
            const version = selectedRadio ? selectedRadio.value : 'release';
            dlBtn.dispatchEvent(
                new CustomEvent('zc:serverDownload', {
                    bubbles: true,
                    detail: { platform, version }
                })
            );
        });
    });
})();












(function () {
    const dlBtn = document.getElementById('zcLauncherDownloadBtn');
    if (!dlBtn) return;

    dlBtn.addEventListener('click', () => {
        dlBtn.dispatchEvent(
            new CustomEvent('zc:launcherDownload', {
                bubbles: true,
                detail: { platform: 'windows' }
            })
        );
    });
})();




















(function () {
    const layers = Array.from(document.querySelectorAll('.zc-particles-layer'));
    const palette = ['#6f42c1', '#7c4dff', '#8e5cff', '#5a32a3', '#9d75ff'];

    layers.forEach((layer) => {
        const count = Number(layer.dataset.particleCount) || 40;
        layer.innerHTML = '';

        for (let i = 0; i < count; i++) {
            const sq = document.createElement('span');
            sq.className = 'zc-square-particle';

            const size = Math.floor(Math.random() * 8) + 5;
            const leftPct = (Math.random() * 100).toFixed(2);
            const duration = (Math.random() * 7 + 7).toFixed(2);
            const delay = -(Math.random() * 12).toFixed(2);
            const drift = ((Math.random() - 0.5) * 64).toFixed(1) + 'px';
            const opacity = (Math.random() * 0.25 + 0.25).toFixed(2);
            const color = palette[i % palette.length];

            sq.style.width = `${size}px`;
            sq.style.height = `${size}px`;
            sq.style.left = `${leftPct}%`;
            sq.style.backgroundColor = color;
            sq.style.animationDuration = `${duration}s`;
            sq.style.animationDelay = `${delay}s`;
            sq.style.setProperty('--p-drift', drift);
            sq.style.setProperty('--p-opacity', opacity);

            layer.appendChild(sq);
        }
    });
})();













(function () {
    const section = document.getElementById('como-jogar');
    if (!section) return;

    const tabs = Array.from(section.querySelectorAll('.zc-htp-step-btn'));
    const panels = Array.from(section.querySelectorAll('.zc-htp-panel'));

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const targetId = tab.dataset.target;

            tabs.forEach((btn) => {
                const active = btn === tab;
                btn.classList.toggle('is-active', active);
                btn.setAttribute('aria-selected', String(active));
            });

            panels.forEach((panel) => {
                const match = panel.id === targetId;
                panel.classList.toggle('is-active', match);
                panel.hidden = !match;
            });
        });
    });

    const copyBtn = section.querySelector('.zc-htp-copy-box');
    if (copyBtn) {
        let feedbackTimer = null;

        copyBtn.addEventListener('click', async () => {
            const ipValue = copyBtn.dataset.copyText || '';
            if (!ipValue) return;

            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(ipValue);
                } else {
                    const tempInput = document.createElement('textarea');
                    tempInput.value = ipValue;
                    document.body.appendChild(tempInput);
                    tempInput.select();
                    document.execCommand('copy');
                    document.body.removeChild(tempInput);
                }
            } catch (_) {
                // Falha silenciosa caso o ambiente bloqueie a área de transferência
            }

            copyBtn.classList.add('is-copied');
            clearTimeout(feedbackTimer);
            feedbackTimer = setTimeout(() => {
                copyBtn.classList.remove('is-copied');
            }, 1800);
        });
    }
})();




















(function () {
    const box = document.getElementById('classificacao-geral');
    if (!box) return;

    const tabs = Array.from(box.querySelectorAll('.zc-lb-tab'));
    const groups = Array.from(box.querySelectorAll('.zc-lb-group'));
    const searchInput = document.getElementById('zcLbSearch');
    const emptyMsg = document.getElementById('zcLbEmpty');

    let activeCat = 'money';

    function applyFilter() {
        const term = (searchInput ? searchInput.value : '').trim().toLowerCase();
        let visibleCount = 0;

        groups.forEach((group) => {
            const isCurrentGroup = group.dataset.group === activeCat;
            group.hidden = !isCurrentGroup;
            if (!isCurrentGroup) return;

            const rows = Array.from(group.querySelectorAll('.zc-lb-row'));
            rows.forEach((row) => {
                const haystack = (row.dataset.search || row.textContent || '').toLowerCase();
                const matches = !term || haystack.includes(term);
                row.hidden = !matches;
                if (matches) visibleCount++;
            });
        });

        if (emptyMsg) {
            emptyMsg.hidden = visibleCount > 0;
        }
    }

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            activeCat = tab.dataset.cat || 'money';

            tabs.forEach((t) => {
                const active = t === tab;
                t.classList.toggle('is-active', active);
                t.setAttribute('aria-selected', String(active));
            });

            applyFilter();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', applyFilter);
    }

    applyFilter();
})();







(function () {
    const section = document.getElementById('plano-de-jogo');
    if (!section) return;

    const dayBtns = Array.from(section.querySelectorAll('.zc-gp-day-btn'));
    const panels = Array.from(section.querySelectorAll('.zc-gp-panel'));
    const prevBtn = document.getElementById('zcGpPrev');
    const nextBtn = document.getElementById('zcGpNext');
    const counterEl = document.getElementById('zcGpCounter');

    const total = panels.length;
    if (!total) return;

    let currentIndex = 0;

    function setPhase(index) {
        currentIndex = ((index % total) + total) % total;

        dayBtns.forEach((btn, idx) => {
            const active = idx === currentIndex;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-selected', String(active));
        });

        panels.forEach((panel, idx) => {
            const match = idx === currentIndex;
            panel.classList.toggle('is-active', match);
            panel.hidden = !match;
        });

        if (counterEl) {
            counterEl.textContent = `${currentIndex + 1} / ${total}`;
        }
    }

    dayBtns.forEach((btn, idx) => {
        btn.addEventListener('click', () => setPhase(idx));
    });

    if (prevBtn) {
        prevBtn.addEventListener('click', () => setPhase(currentIndex - 1));
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => setPhase(currentIndex + 1));
    }

    setPhase(0);
})();













(function () {
    const clogBox = document.getElementById('changelog-servidor');
    if (!clogBox) return;

    const tabs = Array.from(clogBox.querySelectorAll('.zc-clog-tab'));
    const panels = Array.from(clogBox.querySelectorAll('.zc-clog-body'));

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const targetId = tab.getAttribute('aria-controls');

            tabs.forEach((t) => {
                const active = t === tab;
                t.classList.toggle('is-active', active);
                t.setAttribute('aria-selected', String(active));
            });

            panels.forEach((panel) => {
                const match = panel.id === targetId;
                panel.classList.toggle('is-active', match);
                panel.hidden = !match;
            });
        });
    });
})();









(function () {
    const root = document.getElementById('zcWikiSuite');
    if (!root) return;

    root.querySelectorAll('.zc-faq-trigger').forEach((btn) => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.zc-faq-card');
            const body = card ? card.querySelector('.zc-faq-body') : null;
            const icon = btn.querySelector('i');
            const isOpen = btn.getAttribute('aria-expanded') === 'true';
            const nextOpen = !isOpen;

            btn.setAttribute('aria-expanded', String(nextOpen));
            if (body) body.hidden = !nextOpen;
            if (icon) {
                icon.classList.toggle('fa-chevron-up', nextOpen);
                icon.classList.toggle('fa-chevron-down', !nextOpen);
            }
        });
    });

    const form = document.getElementById('zcUnbanFormRefeito');
    const msg = document.getElementById('zcRefMsg');
    if (form && msg) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            msg.hidden = false;
            form.reset();
        });
    }
})();










(function () {
    const slider = document.getElementById('zcHeroSlider');
    if (!slider) return;

    const bgEl = document.getElementById('zcHeroBg');
    const contentEl = slider.querySelector('.zc-hero-content');
    const titleEl = document.getElementById('zcHeroTitle');
    const badgeEl = document.getElementById('zcHeroBadge');
    const descEl = document.getElementById('zcHeroDesc');
    const ctaEl = document.getElementById('zcHeroCta');
    const dots = Array.from(slider.querySelectorAll('.zc-hero-dot'));

    function applySlide(dot, animate) {
        if (!dot) return;

        const bgUrl = dot.getAttribute('data-bg') || '';
        const title = dot.getAttribute('data-title') || '';
        const badge = dot.getAttribute('data-badge') || '';
        const desc = dot.getAttribute('data-desc') || '';
        const ctaText = dot.getAttribute('data-cta') || 'SAIBA MAIS';
        const href = dot.getAttribute('data-href') || '#';

        dots.forEach((d) => {
            const active = d === dot;
            d.classList.toggle('is-active', active);
            d.setAttribute('aria-selected', String(active));
        });

        const updateTextAndBg = () => {
            if (bgEl) {
                bgEl.style.backgroundImage = bgUrl ? `url("${bgUrl}")` : 'none';
            }
            if (titleEl) titleEl.textContent = title;
            if (badgeEl) {
                badgeEl.textContent = badge;
                badgeEl.style.display = badge ? 'inline-flex' : 'none';
            }
            if (descEl) descEl.textContent = desc;
            if (ctaEl) {
                ctaEl.setAttribute('href', href);
                const labelSpan = ctaEl.querySelector('span');
                if (labelSpan) labelSpan.textContent = ctaText;
            }
        };

        if (!animate) {
            updateTextAndBg();
            return;
        }

        if (bgEl) bgEl.classList.add('is-fading');
        if (contentEl) contentEl.classList.add('is-switching');

        window.setTimeout(() => {
            updateTextAndBg();
            if (bgEl) bgEl.classList.remove('is-fading');
            if (contentEl) contentEl.classList.remove('is-switching');
        }, 160);
    }

    dots.forEach((dot) => {
        dot.addEventListener('click', () => applySlide(dot, true));
    });

    // Inicializa com o primeiro botão ativo sem atraso de transição
    const initialDot = dots.find((d) => d.classList.contains('is-active')) || dots[0];
    applySlide(initialDot, false);
})();










(function () {
    const suite = document.getElementById('zcModSuite');
    if (!suite) return;

    // 1. Alternar aba ativa na barra inferior
    const navTabs = Array.from(suite.querySelectorAll('.zc-bottom-tab'));
    navTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            navTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
        });
    });

    // 2. Copiar IP do servidor no Hero da Loja
    const copyBtn = document.getElementById('zcCopyServerIp');
    const ipLabel = document.getElementById('zcIpLabel');
    if (copyBtn && ipLabel) {
        const defaultText = ipLabel.textContent;
        let resetTimer = null;

        copyBtn.addEventListener('click', async () => {
            const ip = copyBtn.getAttribute('data-ip') || defaultText;
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(ip);
                }
            } catch (_) { }

            ipLabel.textContent = 'IP COPIADO!';
            window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(() => {
                ipLabel.textContent = defaultText;
            }, 1600);
        });
    }

    // 3. Alternar região selecionada em Localizações Globais
    const locItems = Array.from(suite.querySelectorAll('.zc-loc-item'));
    locItems.forEach((item) => {
        item.addEventListener('click', () => {
            locItems.forEach((el) => {
                const selected = el === item;
                el.classList.toggle('is-selected', selected);
                el.setAttribute('aria-checked', String(selected));
            });
        });
    });
})();




























































