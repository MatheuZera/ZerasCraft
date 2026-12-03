// CACHE PARA offline.html
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((reg) => {
                console.log('Service Worker registrado com sucesso:', reg.scope);
            })
            .catch((err) => {
                console.log('Falha ao registrar o Service Worker:', err);
            });
    });
}

// SISTEMA PARA manutencao.html
(function () {
    // Evita loop infinito caso o usuário já esteja na página de manutenção
    const currentPath = window.location.pathname;
    if (currentPath.includes('manutencao.html')) {
        return;
    }

    // Faz a checagem do status
    fetch('status.json?' + new Date().getTime()) // O parâmetro evita cache do navegador
        .then(response => response.json())
        .then(data => {
            if (data.manutencao === true) {
                // Redireciona imediatamente para a tela de manutenção
                window.location.href = 'manutencao.html';
            }
        })
        .catch(error => {
            console.error('Erro ao verificar o sistema de manutenção:', error);
        });
})();















































(() => {
    // 1. Gaveta Menu Dark (3 níveis: 2 apenas texto + 1 definitivo com imagens sutis e keyframes)
    const drawerEl = document.getElementById('drawer-primary');
    const backdropEl = document.getElementById('zc-drawer-backdrop');
    let drawerCloseTimer = null;

    function resetAllDrawerLayersImmediate() {
        document.querySelectorAll('.zc-drawer-layer').forEach(layer => {
            layer.classList.remove('open', 'closing');
            layer.style.display = 'none';
        });
    }

    // 10. Interatividade do Footer (destaque ativo nos links + navegação suave sem # na URL)
    document.querySelectorAll('footer.wiki-root-footer a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const hash = link.getAttribute('href');
            if (!hash || hash === '#') return;
            const target = document.querySelector(hash);
            if (!target) return;

            e.preventDefault();
            document.querySelectorAll('.zc-footer-links a').forEach(a => a.classList.remove('active-link'));
            if (link.closest('.zc-footer-links')) {
                link.classList.add('active-link');
            }
            navigateToMatchedElement(target);
        });
    });

    window.toggleDrawer = (open) => {
        if (!drawerEl || !backdropEl) return;
        clearTimeout(drawerCloseTimer);

        if (open) {
            resetAllDrawerLayersImmediate();
            drawerEl.classList.remove('closing');
            drawerEl.style.display = 'flex';
            void drawerEl.offsetWidth;
            drawerEl.classList.add('open');
            backdropEl.classList.add('open');
        } else {
            if (!drawerEl.classList.contains('open') && drawerEl.style.display === 'none') return;
            drawerEl.classList.remove('open');
            drawerEl.classList.add('closing');
            backdropEl.classList.remove('open');

            drawerCloseTimer = setTimeout(() => {
                drawerEl.classList.remove('closing');
                drawerEl.style.display = 'none';
                resetAllDrawerLayersImmediate();
            }, 260);
        }
    };

    window.openDrawerLayer = (layerId) => {
        const layer = document.getElementById(layerId);
        if (!layer) return;
        if (!layer.classList.contains('level-media')) {
            document.querySelectorAll('.zc-drawer-layer.level-text').forEach(other => {
                if (other.id !== layerId) {
                    other.classList.remove('open', 'closing');
                    other.style.display = 'none';
                }
            });
        }
        layer.classList.remove('closing');
        layer.style.display = 'flex';
        void layer.offsetWidth;
        layer.classList.add('open');
    };

    window.closeDrawerLayer = (layerId) => {
        const layer = document.getElementById(layerId);
        if (!layer) return;
        layer.classList.remove('open');
        layer.classList.add('closing');
        setTimeout(() => {
            layer.classList.remove('closing');
            layer.style.display = 'none';
        }, 240);
    };

    window.focusDrawerSearch = () => {
        toggleDrawer(false);
        setTimeout(() => {
            const inp = document.getElementById('wikiSearchInput');
            if (inp) {
                inp.scrollIntoView({ behavior: 'smooth', block: 'center' });
                inp.focus();
            }
        }, 260);
    };

    // 2. Acordeão Sidebar Esquerda
    window.toggleSidebarSection = (btn) => {
        btn.classList.toggle('collapsed');
        btn.nextElementSibling.classList.toggle('collapsed');
    };

    // 3. Abas de Navegação e Franquias (no mobile apenas o acionado exibe o texto)
    window.setActiveNav = (btn) => {
        document.querySelectorAll('.header-nav-bar .wiki-header-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    };

    window.selectFranchise = (tabName) => {
        document.querySelectorAll('.franchise-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabName);
        });
        const tpl = document.getElementById(`franchise-data-${tabName}`) || document.getElementById('franchise-data-minecraft');
        const badge = document.getElementById('franchiseActiveBadge');
        const icon = document.getElementById('franchiseActiveIcon');
        const title = document.getElementById('franchiseActiveTitle');
        const desc = document.getElementById('franchiseActiveDesc');
        const tagsBox = document.getElementById('franchiseActiveTags');
        if (!tpl || !badge || !icon || !title || !desc || !tagsBox) return;

        badge.style.backgroundColor = tpl.dataset.color || '#3c8527';
        badge.style.borderColor = tpl.dataset.border || '#1d4d13';
        badge.style.borderBottomColor = tpl.dataset.border || '#1d4d13';
        icon.src = tpl.dataset.icon || 'assets/images/grass_block.png';
        title.textContent = tpl.dataset.title || '';

        const srcDesc = tpl.content.querySelector('.franchise-desc-src');
        const srcTags = tpl.content.querySelector('.franchise-tags-src');
        if (srcDesc) desc.innerHTML = srcDesc.innerHTML;
        if (srcTags) tagsBox.innerHTML = srcTags.innerHTML;
    };

    window.scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.remove('search-highlight-pulse');
        void el.offsetWidth;
        el.classList.add('search-highlight-pulse');
    };


    // 4. Barra de Pesquisa Avançada: Pesquisa por TAGS HTML (<h2, <section, <button, etc.) + STRING GLOBAL da Página
    const searchInput = document.getElementById('wikiSearchInput');
    const clearBtn = document.getElementById('wikiClearSearch');
    const suggestionsBox = document.getElementById('wikiSearchSuggestions');
    const searchModeBtn = document.getElementById('wikiSearchModeBtn');
    let domIndex = [];
    let advancedSearchMode = false;

    // Normaliza texto removendo acentos para busca inteligente ("versoes" encontra "Versões")
    function normalizeStr(str) {
        return (str || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');
    }

    function escapeHtml(str) {
        return (str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    function enrichPageWithSearchTags() {
        const tagMap = [
            { sel: '#secao-herois', tags: 'herois atualizacoes natureza selvagem quarta queda 2026 almofada floresta salpicada acampamento gelo' },
            { sel: '#secao-versoes', tags: 'versoes java edition bedrock edition snapshot preview 26.3 26.4 26.66 26.70' },
            { sel: '#secao-all-versions', tags: 'all versions todas as versoes education launcher bedrock editor dedicated server windows ios android fire os' },
            { sel: '#secao-categorias', tags: 'categorias guias trading brewing enchanting mobs blocks items biomes effects crafting smelting smithing structures redstone commands history tutorials' },
            { sel: '#secao-sobre', tags: 'sobre o jogo about the game franchise news noticias mojang java bedrock education china realms' },
            { sel: '#secao-criadores', tags: 'criadores creators mods addons resource packs data packs marketplace protocol wilderness bound' },
            { sel: '#secao-idiomas', tags: 'idiomas languages deutsch espanol francais italiano portugues translation projects' },
            { sel: 'aside.wiki-left-sidebar', tags: 'sidebar esquerda navegacao comunidade wiki versoes recentes paginas uteis ferramentas discord' },
            { sel: 'aside.right-column', tags: 'sidebar direita did you know wiki tools calculators news related communities' },
            { sel: 'header.wiki-header', tags: 'cabecalho header menu navegacao pesquisa search create account log in' },
            { sel: 'footer.wiki-root-footer', tags: 'footer rodape zeras craft matheuzera comunidade feedbacks parcerias equipe discord' }
        ];

        tagMap.forEach(({ sel, tags }) => {
            document.querySelectorAll(sel).forEach(el => {
                const current = el.getAttribute('data-wiki-tags') || '';
                if (!current.includes(tags)) {
                    el.setAttribute('data-wiki-tags', `${current} ${tags}`.trim());
                }
            });
        });

        document.querySelectorAll('.cat-card, .hero-tag, .btn-3d, .wiki-header-btn, .franchise-tab, .wiki-left-links a, .zc-footer-links a').forEach(el => {
            if (el.dataset.searchEnriched) return;
            el.dataset.searchEnriched = '1';
            const txt = (el.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
            const imgAlt = (el.querySelector('img')?.alt || '').toLowerCase();
            const idVal = (el.id || '').toLowerCase();
            const hrefVal = (el.getAttribute('href') || '').toLowerCase();
            const extra = [txt, imgAlt, idVal, hrefVal].filter(Boolean).join(' ');
            if (extra) {
                const existing = el.getAttribute('data-wiki-tags') || '';
                el.setAttribute('data-wiki-tags', `${existing} ${extra}`.trim());
            }
        });
    }

    function buildDomIndex() {
        enrichPageWithSearchTags();
        const seen = new Set();
        domIndex = [];

        const ignoredTags = new Set(['script', 'style', 'svg', 'path', 'noscript', 'meta', 'link', 'head', 'html', 'template', 'data', 'br', 'hr']);
        const tagIcons = {
            section: 'assets/images/grass_block.png',
            article: 'assets/images/painting.png',
            aside: 'assets/images/chest.png',
            nav: 'assets/images/compass.png',
            header: 'assets/images/grass_block.png',
            h1: 'assets/images/grass_block.png',
            h2: 'assets/images/grass_block.png',
            h3: 'assets/images/book_and_quill.png',
            h4: 'assets/images/enchanted_book.png',
            h5: 'assets/images/enchanted_book.png',
            button: 'assets/images/redstone_dust.png',
            a: 'assets/images/compass.png',
            li: 'assets/images/paper.png',
            p: 'assets/images/paper.png',
            div: 'assets/images/chest.png',
            span: 'assets/images/emerald.png',
            footer: 'assets/images/bedrock.png'
        };

        document.body.querySelectorAll('*').forEach(el => {
            const tag = el.tagName.toLowerCase();
            if (ignoredTags.has(tag)) return;
            if (el.closest('#searchWrapper') || el.closest('#wikiRichTooltip') || el.closest('template')) return;

            // Ignora containers genéricos que apenas envolvem outros elementos sem texto direto próprio
            if ((tag === 'div' || tag === 'span') && !el.id && !el.getAttribute('data-wiki-tags')) {
                const hasDirectText = Array.from(el.childNodes).some(
                    n => n.nodeType === Node.TEXT_NODE && n.textContent.trim().length > 0
                );
                if (!hasDirectText) return;
            }

            const rawText = (el.textContent || '').replace(/\s+/g, ' ').trim();
            const ownTagsAttr = (el.getAttribute('data-wiki-tags') || '').replace(/\s+/g, ' ').trim();
            const idAttr = el.id ? `#${el.id}` : '';
            const classAttr = typeof el.className === 'string'
                ? el.className.split(/\s+/).filter(Boolean).map(c => `.${c}`).join(' ')
                : '';

            if (!rawText && !ownTagsAttr) return;
            if (rawText.length > 650 && tag !== 'section' && tag !== 'footer' && tag !== 'aside') return;

            const titleSource = rawText || ownTagsAttr || idAttr;
            const key = `${tag}::${idAttr}::${titleSource.slice(0, 100)}`;
            if (seen.has(key)) return;
            seen.add(key);

            const img = el.querySelector('img');
            const resolvedIcon = img
                ? (img.getAttribute('src') || img.getAttribute('url') || tagIcons[tag])
                : (tagIcons[tag] || 'assets/images/grass_block.png');

            const fullBlob = `${rawText} ${ownTagsAttr} <${tag}> ${tag} ${idAttr} ${classAttr}`;

            domIndex.push({
                tag,
                idAttr,
                text: rawText,
                searchBlobNorm: normalizeStr(fullBlob),
                displayTitle: titleSource.slice(0, 78) + (titleSource.length > 78 ? '...' : ''),
                icon: resolvedIcon,
                element: el
            });
        });
    }

    function highlight(text, query) {
        const safeText = escapeHtml(text);
        if (!query) return safeText;
        const cleanQ = query.replace(/[<>]/g, '').trim();
        if (!cleanQ) return safeText;

        const normText = normalizeStr(text);
        const normQuery = normalizeStr(cleanQ);
        const qLen = normQuery.length;
        if (!qLen) return safeText;

        let result = '';
        let cursor = 0;
        let idx = normText.indexOf(normQuery, cursor);

        while (idx !== -1) {
            result += escapeHtml(text.slice(cursor, idx));
            result += `<mark>${escapeHtml(text.slice(idx, idx + qLen))}</mark>`;
            cursor = idx + qLen;
            idx = normText.indexOf(normQuery, cursor);
        }
        result += escapeHtml(text.slice(cursor));
        return result;
    }

    function navigateToMatchedElement(el) {
        if (!el) return;

        // Restaura caso o bloco esteja oculto pelo filtro avançado
        el.classList.remove('advanced-hidden-block');
        el.querySelectorAll('.advanced-hidden-block').forEach(c => c.classList.remove('advanced-hidden-block'));

        // Abre o acordeão "All versions" se o elemento estiver dentro dele
        const closedVer = el.closest('.all-versions-content');
        if (closedVer && !closedVer.classList.contains('open')) {
            closedVer.classList.add('open');
            if (closedVer.previousElementSibling) closedVer.previousElementSibling.classList.add('open');
        }

        // Abre o menu da barra lateral esquerda se o elemento estiver dentro dele
        const closedLinks = el.closest('.wiki-left-links');
        if (closedLinks && closedLinks.classList.contains('collapsed')) {
            closedLinks.classList.remove('collapsed');
            if (closedLinks.previousElementSibling) closedLinks.previousElementSibling.classList.remove('collapsed');
        }

        // Seleciona diretamente o elemento encontrado
        const target = el.matches('section, article, aside, header, footer, nav, h1, h2, h3, h4, h5, h6, button, a, li, p, div, span')
            ? el
            : (el.closest('section, article, .wiki-box, .right-wiki-box, .version-box, footer') || el);

        // Rola a visualização suavemente até o elemento exato sem alterar a URL
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.classList.remove('search-highlight-pulse');
        void target.offsetWidth;
        target.classList.add('search-highlight-pulse');
        setTimeout(() => target.classList.remove('search-highlight-pulse'), 2050);
    }

    function renderSuggestions(rawQuery = '') {
        if (!suggestionsBox) return;
        const q = rawQuery.trim();
        const normQ = normalizeStr(q);
        const cleanTagQuery = normQ.replace(/[<>]/g, '').trim();
        const isTagSyntax = /^<[^>]+>?$/.test(q);

        const matches = !q
            ? domIndex
            : domIndex.filter(item => {
                if (isTagSyntax) {
                    return item.tag === cleanTagQuery || item.tag.startsWith(cleanTagQuery);
                }
                return (
                    item.tag === cleanTagQuery ||
                    item.searchBlobNorm.includes(normQ)
                );
            });

        // Prioriza correspondência exata de tag HTML no topo
        if (cleanTagQuery) {
            matches.sort((a, b) => {
                const aExactTag = a.tag === cleanTagQuery ? 0 : 1;
                const bExactTag = b.tag === cleanTagQuery ? 0 : 1;
                return aExactTag - bExactTag;
            });
        }

        const fragment = document.createDocumentFragment();
        const cfg = document.getElementById('wiki-search-config')?.dataset || {};

        const header = document.createElement('div');
        header.className = 'wiki-sug-header';
        header.innerHTML = `<span>${q ? `${cfg.queryTitlePrefix || 'Resultados para'} "${escapeHtml(q)}"` : (cfg.emptyTitle || 'Todos os elementos HTML da página')}</span><span>${matches.length} ${cfg.itemsSuffix || 'itens'}</span>`;
        fragment.appendChild(header);

        if (matches.length === 0) {
            const emptyRow = document.createElement('div');
            emptyRow.className = 'wiki-sug-item';
            emptyRow.style.cursor = 'default';
            emptyRow.innerHTML = `
                <div class="wiki-sug-info">
                    <span class="wiki-sug-title">Nenhum elemento ou tag encontrado para "${escapeHtml(q)}"</span>
                    <span class="wiki-sug-sub">Tente buscar por tags como &lt;h2&gt;, &lt;section&gt;, &lt;button&gt;, &lt;a&gt; ou palavras do texto.</span>
                </div>
            `;
            fragment.appendChild(emptyRow);
        } else {
            matches.slice(0, 35).forEach(item => {
                const row = document.createElement('div');
                row.className = 'wiki-sug-item';
                const idBadge = item.idAttr ? `<span class="wiki-sug-tag-pill" style="background:#e6f4ea;color:#1e6b2d;border-color:#b7dfc0;">${escapeHtml(item.idAttr)}</span>` : '';
                row.innerHTML = `
                    <div class="wiki-sug-thumb"><img src="${escapeHtml(item.icon)}" alt="" onerror="this.src='assets/images/grass_block.png'"></div>
                    <div class="wiki-sug-info">
                        <span class="wiki-sug-title">${highlight(item.displayTitle, cleanTagQuery)}</span>
                        <div class="wiki-sug-meta">
                            <span class="wiki-sug-tag-pill">&lt;${escapeHtml(item.tag)}&gt;</span>
                            ${idBadge}
                            <span class="wiki-sug-sub">${cfg.subLabel || 'Clique para ir até este elemento'}</span>
                        </div>
                    </div>
                `;
                row.addEventListener('click', () => {
                    suggestionsBox.classList.remove('open');
                    navigateToMatchedElement(item.element);
                });
                fragment.appendChild(row);
            });
        }

        const footer = document.createElement('div');
        footer.className = 'wiki-sug-footer';
        footer.innerHTML = `🔍 <span>${q ? `${cfg.footerQueryPrefix || 'Ir para o primeiro resultado de'} <strong>${escapeHtml(q)}</strong>` : (cfg.footerEmptyHint || 'Dica: digite uma tag (ex: <strong>h3</strong>, <strong>button</strong>) ou qualquer texto')}</span>`;
        footer.addEventListener('click', () => {
            if (matches[0]) {
                navigateToMatchedElement(matches[0].element);
            }
            suggestionsBox.classList.remove('open');
        });
        fragment.appendChild(footer);

        suggestionsBox.innerHTML = '';
        suggestionsBox.appendChild(fragment);

        if (advancedSearchMode) {
            suggestionsBox.classList.remove('open');
            suggestionsBox.style.display = 'none';
        } else {
            suggestionsBox.style.display = '';
            suggestionsBox.classList.add('open');
        }
    }

    function isInsideSidebars(el) {
        return Boolean(el.closest('aside.wiki-left-sidebar') || el.closest('aside.right-column'));
    }

    function getFilterableContainers() {
        return Array.from(document.querySelectorAll('.left-column > section, .left-column .wiki-box, .left-column .cat-card, .left-column .hero-card, .left-column .version-box')).filter(el => {
            if (isInsideSidebars(el)) return false;
            if (el.closest('#searchWrapper') || el.closest('#wikiSearchSuggestions')) return false;
            return true;
        });
    }

    function applyAdvancedSectionFilter(rawQuery = '') {
        const containers = getFilterableContainers();
        const words = normalizeStr(rawQuery).trim().split(/\s+/).filter(Boolean);

        if (!advancedSearchMode || !words.length) {
            containers.forEach(el => el.classList.remove('advanced-hidden-block'));
            return;
        }

        // Primeiro calcula quais elementos dão match
        const matchSet = new Set();
        containers.forEach(el => {
            const tag = el.tagName.toLowerCase();
            const blob = normalizeStr(`${el.textContent || ''} ${el.getAttribute('data-wiki-tags') || ''} ${el.id || ''} <${tag}> ${tag}`);
            const isMatch = words.some(w => {
                const cleanW = w.replace(/[<>]/g, '');
                return blob.includes(w) || (cleanW && tag === cleanW);
            });
            if (isMatch) matchSet.add(el);
        });

        // Mostra o elemento se ele próprio deu match, se algum filho deu match ou se algum pai já deu match
        containers.forEach(el => {
            const selfMatched = matchSet.has(el);
            const childMatched = Array.from(matchSet).some(m => el !== m && el.contains(m));
            const parentMatched = Array.from(matchSet).some(m => m !== el && m.contains(el));
            el.classList.toggle('advanced-hidden-block', !(selfMatched || childMatched || parentMatched));
        });
    }

    function syncSuggestionsMenuByMode() {
        if (!suggestionsBox) return;
        if (advancedSearchMode) {
            suggestionsBox.classList.remove('open');
            suggestionsBox.style.display = 'none';
        } else {
            suggestionsBox.style.display = '';
            if (document.activeElement === searchInput || searchInput.value.trim().length > 0) {
                if (!domIndex.length) buildDomIndex();
                renderSuggestions(searchInput.value);
            }
        }
    }

    if (searchInput && clearBtn && suggestionsBox) {
        searchInput.addEventListener('focus', () => {
            if (!domIndex.length) buildDomIndex();
            if (!advancedSearchMode) {
                renderSuggestions(searchInput.value);
            } else {
                syncSuggestionsMenuByMode();
            }
        });

        searchInput.addEventListener('input', (e) => {
            const val = e.target.value;
            clearBtn.style.display = val ? 'inline-block' : 'none';
            if (!domIndex.length) buildDomIndex();
            applyAdvancedSectionFilter(val);
            if (!advancedSearchMode) {
                renderSuggestions(val);
            } else {
                syncSuggestionsMenuByMode();
            }
        });

        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const firstItem = suggestionsBox.querySelector('.wiki-sug-item');
                if (firstItem && !advancedSearchMode) {
                    firstItem.click();
                }
            } else if (e.key === 'Escape') {
                suggestionsBox.classList.remove('open');
                searchInput.blur();
            }
        });

        clearBtn.addEventListener('click', () => {
            searchInput.value = '';
            clearBtn.style.display = 'none';
            applyAdvancedSectionFilter('');
            renderSuggestions('');
            searchInput.focus();
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('#searchWrapper')) {
                suggestionsBox.classList.remove('open');
            }
        });
    }

    if (searchModeBtn) {
        searchModeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            advancedSearchMode = !advancedSearchMode;
            searchModeBtn.classList.toggle('advanced-active', advancedSearchMode);
            document.getElementById('searchWrapper')?.classList.toggle('advanced-mode', advancedSearchMode);
            searchModeBtn.innerHTML = advancedSearchMode ? '<i class="fas fa-filter"></i>' : '<i class="fas fa-sliders"></i>';
            if (!domIndex.length) buildDomIndex();
            applyAdvancedSectionFilter(searchInput.value);
            syncSuggestionsMenuByMode();
        });
    }

    // Constrói o índice imediatamente e garante reconstrução após carregamento completo
    buildDomIndex();
    window.addEventListener('load', buildDomIndex);


    // 5. Sincroniza scroll da aba lateral esquerda caso ultrapasse o final de "In other languages" (ponto final central/direita)
    function syncLeftSidebarToLanguagesEnd() {
        const leftSidebar = document.querySelector('aside.wiki-left-sidebar');
        const appShell = document.querySelector('.app-shell');
        const idiomasEl = document.getElementById('secao-idiomas');
        if (!leftSidebar || !appShell || !idiomasEl) return;

        if (window.innerWidth <= 1024) {
            leftSidebar.style.maxHeight = '';
            leftSidebar.classList.remove('has-overflow-scroll');
            return;
        }

        const shellRect = appShell.getBoundingClientRect();
        const idiomasRect = idiomasEl.getBoundingClientRect();
        // Ponto final entre a aba central e a aba lateral direita (base de #secao-idiomas)
        const endPointHeight = Math.max(360, Math.round(idiomasRect.bottom - shellRect.top));

        leftSidebar.style.maxHeight = `${endPointHeight}px`;

        // Se o conteúdo interno da aba lateral esquerda passar desse ponto, ativa o scroll na divisão com In other languages
        if (leftSidebar.scrollHeight > endPointHeight + 2) {
            leftSidebar.classList.add('has-overflow-scroll');
        } else {
            leftSidebar.classList.remove('has-overflow-scroll');
        }
    }

    window.addEventListener('DOMContentLoaded', () => {
        syncLeftSidebarToLanguagesEnd();
        setTimeout(syncLeftSidebarToLanguagesEnd, 150);
    });
    window.addEventListener('resize', syncLeftSidebarToLanguagesEnd);
    document.addEventListener('click', () => {
        setTimeout(syncLeftSidebarToLanguagesEnd, 280);
    });


    // 6. Tooltip rico: lê thumb, pixel e texto diretamente dos atributos data-* do HTML
    const richTooltip = document.createElement('div');
    richTooltip.className = 'wiki-rich-tooltip';
    richTooltip.id = 'wikiRichTooltip';
    richTooltip.innerHTML = `
                <div class="wiki-tt-thumb-banner" id="wikiTtBanner"><img id="wikiTtImg" src="" alt=""></div>
                <div class="wiki-tt-body"><div class="wiki-tt-text" id="wikiTtText"></div></div>
                <div class="wiki-tt-footer"><span>⚙</span></div>
            `;
    document.body.appendChild(richTooltip);

    const ttBanner = document.getElementById('wikiTtBanner');
    const ttImg = document.getElementById('wikiTtImg');
    const ttText = document.getElementById('wikiTtText');

    function positionRichTooltip(cardEl) {
        const rect = cardEl.getBoundingClientRect();
        const ttWidth = Math.min(340, window.innerWidth * 0.92);
        const ttHeight = richTooltip.offsetHeight || 245;

        let left = rect.left + rect.width / 2 - ttWidth / 2;
        left = Math.max(10, Math.min(left, window.innerWidth - ttWidth - 10));

        let top = rect.top - ttHeight - 12;
        let flipDown = false;
        if (top < 10) {
            top = rect.bottom + 12;
            flipDown = true;
        }

        const arrowPos = Math.max(18, Math.min(rect.left + rect.width / 2 - left - 6, ttWidth - 28));
        richTooltip.style.setProperty('--arrow-left', `${arrowPos}px`);
        richTooltip.style.width = `${ttWidth}px`;
        richTooltip.style.left = `${left}px`;
        richTooltip.style.top = `${top}px`;
        richTooltip.classList.toggle('flip-down', flipDown);
    }

    document.querySelectorAll('.cat-card').forEach(card => {
        const label = (card.querySelector('.cat-label-bottom')?.textContent || card.querySelector('img')?.alt || '').trim();
        const fallbackImg = card.querySelector('img')?.getAttribute('url') || card.querySelector('img')?.src || 'assets/images/grass_block.png';

        card.addEventListener('mouseenter', () => {
            const thumb = card.getAttribute('data-tt-thumb') || fallbackImg;
            const isPixel = (card.getAttribute('data-tt-pixel') || 'true') !== 'false';
            const text = card.getAttribute('data-tt-text') || `<strong>${label}</strong>`;
            ttImg.src = thumb;
            ttImg.alt = label;
            ttBanner.classList.toggle('is-pixel-icon', isPixel);
            ttText.innerHTML = text;
            richTooltip.classList.add('visible');
            positionRichTooltip(card);
        });

        card.addEventListener('mousemove', () => {
            if (richTooltip.classList.contains('visible')) {
                positionRichTooltip(card);
            }
        });

        card.addEventListener('mouseleave', () => {
            richTooltip.classList.remove('visible');
        });
    });

    // 7. Expansão de "14 idiomas"
    window.toggleLangDropdown = (e) => {
        e.stopPropagation();
        const menu = document.getElementById('langDropdownMenu');
        const btn = document.getElementById('langDropdownBtn');
        if (!menu || !btn) return;
        const willOpen = !menu.classList.contains('open');
        menu.classList.toggle('open', willOpen);
        btn.classList.toggle('active-open', willOpen);
    };

    window.closeLangDropdown = () => {
        document.getElementById('langDropdownMenu')?.classList.remove('open');
        document.getElementById('langDropdownBtn')?.classList.remove('active-open');
    };

    // 7b. "Ver código-fonte": hover exibe grade de ferramentas com ícones PNG via src= e links
    const verCodigoFonteBtn = document.getElementById('verCodigoFonteBtn');
    const sourceHoverPopover = document.getElementById('sourceHoverPopover');
    let sourcePinnedByClick = false;
    let sourceHoverTimer = null;

    function positionSourcePopover() {
        if (!verCodigoFonteBtn || !sourceHoverPopover) return;
        const r = verCodigoFonteBtn.getBoundingClientRect();
        const w = Math.min(500, window.innerWidth * 0.95);
        const left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, window.innerWidth - w - 8));
        const top = r.bottom + 6;
        sourceHoverPopover.style.width = `${w}px`;
        sourceHoverPopover.style.left = `${left}px`;
        sourceHoverPopover.style.top = `${top}px`;
    }

    if (verCodigoFonteBtn && sourceHoverPopover) {
        verCodigoFonteBtn.addEventListener('mouseenter', () => {
            clearTimeout(sourceHoverTimer);
            closeHistoryCard();
            closeMoreDropdown();
            sourceHoverPopover.classList.add('open');
            positionSourcePopover();
        });

        verCodigoFonteBtn.addEventListener('mouseleave', () => {
            sourceHoverTimer = setTimeout(() => {
                if (!sourcePinnedByClick && !sourceHoverPopover.matches(':hover')) {
                    sourceHoverPopover.classList.remove('open');
                }
            }, 140);
        });

        sourceHoverPopover.addEventListener('mouseenter', () => {
            clearTimeout(sourceHoverTimer);
        });

        sourceHoverPopover.addEventListener('mouseleave', () => {
            sourceHoverTimer = setTimeout(() => {
                if (!sourcePinnedByClick) {
                    sourceHoverPopover.classList.remove('open');
                }
            }, 120);
        });

        window.addEventListener('resize', () => {
            if (sourceHoverPopover.classList.contains('open')) positionSourcePopover();
        });
    }

    window.toggleSourcePopover = (e) => {
        e.stopPropagation();
        closeHistoryCard();
        closeMoreDropdown();
        sourcePinnedByClick = !sourcePinnedByClick;
        if (sourcePinnedByClick) {
            sourceHoverPopover?.classList.add('open');
            positionSourcePopover();
        } else {
            sourceHoverPopover?.classList.remove('open');
        }
    };

    window.closeSourcePopover = () => {
        sourcePinnedByClick = false;
        sourceHoverPopover?.classList.remove('open');
    };

    // 8. "Ver histórico": hover abre card avançado com links; clique abre link clicável nele
    const verHistoricoBtn = document.getElementById('verHistoricoBtn');
    const historyHoverCard = document.getElementById('historyHoverCard');
    const historyModeBadge = document.getElementById('historyModeBadge');
    let historyPinnedByClick = false;
    let historyHoverTimer = null;

    function positionFloatingBelow(triggerEl, boxEl) {
        const r = triggerEl.getBoundingClientRect();
        const w = boxEl.offsetWidth || 260;
        const left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8));
        const top = r.bottom + 4;
        boxEl.style.left = `${left}px`;
        boxEl.style.top = `${top}px`;
    }

    if (verHistoricoBtn && historyHoverCard) {
        verHistoricoBtn.addEventListener('mouseenter', () => {
            clearTimeout(historyHoverTimer);
            historyModeBadge.textContent = 'Hover card';
            historyHoverCard.classList.add('open');
            positionFloatingBelow(verHistoricoBtn, historyHoverCard);
        });

        verHistoricoBtn.addEventListener('mouseleave', () => {
            historyHoverTimer = setTimeout(() => {
                if (!historyPinnedByClick && !historyHoverCard.matches(':hover')) {
                    historyHoverCard.classList.remove('open');
                }
            }, 140);
        });

        historyHoverCard.addEventListener('mouseenter', () => {
            clearTimeout(historyHoverTimer);
        });

        historyHoverCard.addEventListener('mouseleave', () => {
            historyHoverTimer = setTimeout(() => {
                if (!historyPinnedByClick) {
                    historyHoverCard.classList.remove('open');
                }
            }, 120);
        });
    }

    window.toggleHistoryClickCard = (e) => {
        e.stopPropagation();
        closeMoreDropdown();
        setActiveNav(verHistoricoBtn);
        historyPinnedByClick = !historyPinnedByClick;
        if (historyPinnedByClick) {
            historyModeBadge.textContent = 'Link ativo';
            historyHoverCard.classList.add('open');
            positionFloatingBelow(verHistoricoBtn, historyHoverCard);
        } else {
            historyHoverCard.classList.remove('open');
        }
    };

    window.closeHistoryCard = () => {
        historyPinnedByClick = false;
        historyHoverCard?.classList.remove('open');
    };

    // 9. "Mais": ao clicar apenas abre um card em lista de links
    const maisDropdownBtn = document.getElementById('maisDropdownBtn');
    const moreLinksDropdown = document.getElementById('moreLinksDropdown');

    window.toggleMoreDropdown = (e) => {
        e.stopPropagation();
        closeHistoryCard();
        if (!moreLinksDropdown || !maisDropdownBtn) return;
        const willOpen = !moreLinksDropdown.classList.contains('open');
        moreLinksDropdown.classList.toggle('open', willOpen);
        if (willOpen) {
            positionFloatingBelow(maisDropdownBtn, moreLinksDropdown);
        }
    };

    window.closeMoreDropdown = () => {
        moreLinksDropdown?.classList.remove('open');
    };

    document.addEventListener('click', (e) => {
        if (!e.target.closest('#langDropdownWrapper')) closeLangDropdown();
        if (!e.target.closest('#historyNavWrapper') && !e.target.closest('#historyHoverCard')) closeHistoryCard();
        if (!e.target.closest('#moreNavWrapper') && !e.target.closest('#moreLinksDropdown')) closeMoreDropdown();
        if (!e.target.closest('#sourceNavWrapper') && !e.target.closest('#sourceHoverPopover')) closeSourcePopover();
    });

})();