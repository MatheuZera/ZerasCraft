(() => {
    const root = document.getElementById("zwkFlipGrid");
    if (!root) return;

    const cards = Array.from(root.querySelectorAll(".zwk-flp-card"));

    cards.forEach((card) => {
        const openBtn = card.querySelector(".zwk-flp-trigger--open");
        const closeBtn = card.querySelector(".zwk-flp-trigger--close");

        function setFlipped(state) {
            card.classList.toggle("is-flipped", state);
            card.setAttribute("data-flipped", String(state));
        }

        if (openBtn) {
            openBtn.addEventListener("click", (event) => {
                event.stopPropagation();
                setFlipped(true);
            });
        }

        if (closeBtn) {
            closeBtn.addEventListener("click", (event) => {
                event.stopPropagation();
                setFlipped(false);
            });
        }
    });
})();
















(() => {
    const root = document.getElementById("zwkVideoShowcase");
    if (!root) return;

    const stageEl = document.getElementById("zwkMainStage");
    const captionEl = document.getElementById("zwkStageCaption");
    const viewportEl = document.getElementById("zwkVideoViewport");
    const trackEl = document.getElementById("zwkVideoTrack");
    const prevBarBtn = document.getElementById("zwkPrevVideo");
    const nextBarBtn = document.getElementById("zwkNextVideo");
    const prevCarBtn = document.getElementById("zwkCarouselPrev");
    const nextCarBtn = document.getElementById("zwkCarouselNext");

    if (!stageEl || !viewportEl || !trackEl) return;

    const originalCards = Array.from(trackEl.querySelectorAll(".zwk-vsw-card"));
    const total = originalCards.length;
    if (total === 0) return;

    // Triplica os itens para transição circular contínua sem salto brusco
    trackEl.innerHTML = "";
    const clonesBefore = originalCards.map((card, i) => {
        const c = card.cloneNode(true);
        c.setAttribute("data-real-index", String(i));
        return c;
    });
    const clonesMain = originalCards.map((card, i) => {
        const c = card.cloneNode(true);
        c.setAttribute("data-real-index", String(i));
        return c;
    });
    const clonesAfter = originalCards.map((card, i) => {
        const c = card.cloneNode(true);
        c.setAttribute("data-real-index", String(i));
        return c;
    });

    [...clonesBefore, ...clonesMain, ...clonesAfter].forEach((el) => trackEl.appendChild(el));

    const trackCards = Array.from(trackEl.querySelectorAll(".zwk-vsw-card"));
    let slotIndex = total;

    function getYtThumb(videoId) {
        return `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`;
    }

    function mountPoster(videoId, altText) {
        stageEl.setAttribute("data-video-id", videoId);
        stageEl.setAttribute("data-loaded", "false");
        stageEl.innerHTML = "";

        const img = document.createElement("img");
        img.src = getYtThumb(videoId);
        img.alt = altText ? `${altText} — Thumbnail do vídeo` : "Thumbnail do vídeo";
        img.className = "zwk-vsw-poster-img";

        stageEl.appendChild(img);
    }

    function mountYoutubePlayer(videoId, shouldAutoplay) {
        if (!videoId) return;
        stageEl.setAttribute("data-video-id", videoId);
        stageEl.setAttribute("data-loaded", "true");

        const autoplayParam = shouldAutoplay ? "1" : "0";
        const iframe = document.createElement("iframe");
        iframe.className = "zwk-vsw-iframe";
        iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=${autoplayParam}&rel=0`;
        iframe.title = "Player do YouTube";
        iframe.allow =
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;

        stageEl.innerHTML = "";
        stageEl.appendChild(iframe);
    }

    function positionTrack(instant) {
        const targetCard = trackCards[slotIndex];
        if (!targetCard) return;

        const viewWidth = viewportEl.clientWidth;
        const cardCenter = targetCard.offsetLeft + targetCard.offsetWidth / 2;
        const offset = viewWidth / 2 - cardCenter;

        trackEl.style.transition = instant
            ? "none"
            : "transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)";
        trackEl.style.transform = `translate3d(${offset}px, 0, 0)`;

        if (instant) {
            void trackEl.offsetWidth;
        }
    }

    function wrapIfNeeded() {
        if (slotIndex >= total * 2) {
            slotIndex -= total;
            positionTrack(true);
        } else if (slotIndex < total) {
            slotIndex += total;
            positionTrack(true);
        }
    }

    function applyState(options = {}) {
        const { autoplay = true, instant = false } = options;
        const realIndex = ((slotIndex % total) + total) % total;
        const sourceCard = originalCards[realIndex];
        const videoId = (sourceCard.getAttribute("data-video-id") || "").trim();
        const caption = (sourceCard.getAttribute("data-caption") || "").trim();
        const label = (sourceCard.querySelector(".zwk-vsw-card-label")?.textContent || "").trim();

        trackCards.forEach((c, idx) => {
            c.classList.toggle("is-active", idx === slotIndex);
        });

        if (captionEl && caption) {
            captionEl.textContent = caption;
        }

        positionTrack(instant);

        if (stageEl.getAttribute("data-loaded") === "true" || autoplay) {
            mountYoutubePlayer(videoId, autoplay);
        } else {
            mountPoster(videoId, label);
        }
    }

    function goToSlot(nextSlot, autoplay) {
        slotIndex = nextSlot;
        applyState({ autoplay, instant: false });
    }

    trackEl.addEventListener("transitionend", (event) => {
        if (event.target !== trackEl || event.propertyName !== "transform") return;
        wrapIfNeeded();
        trackCards.forEach((c, idx) => {
            c.classList.toggle("is-active", idx === slotIndex);
        });
    });

    trackCards.forEach((card, idx) => {
        card.addEventListener("click", () => {
            goToSlot(idx, true);
        });

        card.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                goToSlot(idx, true);
            }
        });
    });

    function stepPrev() {
        goToSlot(slotIndex - 1, true);
    }

    function stepNext() {
        goToSlot(slotIndex + 1, true);
    }

    if (prevBarBtn) prevBarBtn.addEventListener("click", stepPrev);
    if (nextBarBtn) nextBarBtn.addEventListener("click", stepNext);
    if (prevCarBtn) prevCarBtn.addEventListener("click", stepPrev);
    if (nextCarBtn) nextCarBtn.addEventListener("click", stepNext);

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && stageEl.getAttribute("data-loaded") !== "true") {
                        const activeVideoId = (stageEl.getAttribute("data-video-id") || "").trim();
                        mountYoutubePlayer(activeVideoId, false);
                        observer.disconnect();
                    }
                });
            },
            { threshold: 0.25 }
        );
        observer.observe(stageEl);
    } else {
        mountPoster((stageEl.getAttribute("data-video-id") || "").trim(), "");
    }

    window.addEventListener("resize", () => {
        positionTrack(true);
    });

    applyState({ autoplay: false, instant: true });
})();




























(() => {
    const root = document.getElementById("zwkThumbsCarousel");
    if (!root) return;

    const viewportEl = document.getElementById("zwkThumbViewport");
    const trackEl = document.getElementById("zwkThumbTrack");
    const prevBtn = document.getElementById("zwkThumbPrev");
    const nextBtn = document.getElementById("zwkThumbNext");

    if (!viewportEl || !trackEl) return;

    const originalCards = Array.from(trackEl.querySelectorAll(".zwk-thm-card"));
    const total = originalCards.length;
    if (total === 0) return;

    // Triplica os cards para o loop infinito manter sempre laterais cortados
    trackEl.innerHTML = "";
    const buildSet = (tag) =>
        originalCards.map((card, i) => {
            const clone = card.cloneNode(true);
            clone.classList.remove("is-center");
            clone.setAttribute("data-set", tag);
            clone.setAttribute("data-real-index", String(i));
            return clone;
        });

    const allCards = [...buildSet("before"), ...buildSet("main"), ...buildSet("after")];
    allCards.forEach((card) => trackEl.appendChild(card));

    let slotIndex = total;

    function updateActiveClass() {
        allCards.forEach((card, idx) => {
            card.classList.toggle("is-center", idx === slotIndex);
        });
    }

    function centerSlot(instant) {
        const target = allCards[slotIndex];
        if (!target) return;

        const viewWidth = viewportEl.clientWidth;
        const cardCenter = target.offsetLeft + target.offsetWidth / 2;
        const offset = viewWidth / 2 - cardCenter;

        trackEl.style.transition = instant
            ? "none"
            : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)";
        trackEl.style.transform = `translate3d(${offset}px, 0, 0)`;

        if (instant) {
            void trackEl.offsetWidth;
        }

        updateActiveClass();
    }

    function wrapLoop() {
        if (slotIndex >= total * 2) {
            slotIndex -= total;
            centerSlot(true);
        } else if (slotIndex < total) {
            slotIndex += total;
            centerSlot(true);
        }
    }

    function step(delta) {
        slotIndex += delta;
        centerSlot(false);
    }

    trackEl.addEventListener("transitionend", (event) => {
        if (event.target !== trackEl || event.propertyName !== "transform") return;
        wrapLoop();
    });

    if (prevBtn) prevBtn.addEventListener("click", () => step(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => step(1));

    window.addEventListener("resize", () => centerSlot(true));

    centerSlot(true);
})();















(() => {
    const root = document.getElementById("zwkUpdatesSpotlight");
    if (!root) return;

    const imgEl = document.getElementById("zwkUpdBannerImg");
    const titleEl = document.getElementById("zwkUpdSubTitle");
    const descEl = document.getElementById("zwkUpdDesc");
    const linkEl = document.getElementById("zwkUpdLink");
    const prevBtn = document.getElementById("zwkUpdPrev");
    const nextBtn = document.getElementById("zwkUpdNext");

    if (!imgEl || !titleEl || !descEl) return;

    const updates = [
        {
            image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1280&q=80",
            alt: "Ilustração da atualização em destaque",
            title: "Entre em ação com novos aliados e desafios",
            desc: "Jogue a atualização mais recente da Wiki com novos companheiros de equipa, eventos sazonais e criaturas desafiantes prontas para o combate.",
            href: "#atualizacao-1"
        },
        {
            image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1280&q=80",
            alt: "Novas mecânicas e arenas de exploração",
            title: "Novas arenas, rotas e ajustes de equilíbrio",
            desc: "Explore regiões reformuladas, testes de desempenho e melhorias de interface pensadas para partidas mais fluidas a solo ou em grupo.",
            href: "#atualizacao-2"
        },
        {
            image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1280&q=80",
            alt: "Pacotes comunitários e guias atualizados",
            title: "Guias revisados e conteúdos da comunidade",
            desc: "Confira as notas completas, dicas de progressão e criações em destaque reunidas na Wiki Clara.",
            href: "#atualizacao-3"
        }
    ];

    let index = 0;

    function renderUpdate(nextIndex) {
        index = (nextIndex + updates.length) % updates.length;
        const item = updates[index];

        imgEl.classList.add("is-fading");
        window.setTimeout(() => {
            imgEl.src = item.image;
            imgEl.alt = item.alt;
            titleEl.textContent = item.title;
            descEl.textContent = item.desc;
            if (linkEl) linkEl.setAttribute("href", item.href);
            imgEl.classList.remove("is-fading");
        }, 110);
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", () => renderUpdate(index - 1));
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => renderUpdate(index + 1));
    }
})();




















(() => {
    const root = document.getElementById("zwkMiniHeroSection");
    if (!root) return;

    const playerBox = document.getElementById("zwkMiniHeroPlayer");
    if (!playerBox) return;

    function mountPlayer() {
        if (playerBox.getAttribute("data-loaded") === "true") return;
        const videoId = (playerBox.getAttribute("data-video-id") || "").trim();
        if (!videoId) return;

        playerBox.setAttribute("data-loaded", "true");

        const iframe = document.createElement("iframe");
        iframe.className = "zwk-mhr-iframe";
        iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=0&rel=0`;
        iframe.title = "Player do YouTube";
        iframe.allow =
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;

        playerBox.innerHTML = "";
        playerBox.appendChild(iframe);
    }

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        mountPlayer();
                        observer.disconnect();
                    }
                });
            },
            { threshold: 0.25 }
        );
        observer.observe(playerBox);
    } else {
        mountPlayer();
    }
})();
















(() => {
  const root = document.getElementById("zwkSearchSystem");
  if (!root) return;

  const inputEl = document.getElementById("zwkSearchInput");
  const submitBtn = document.getElementById("zwkSearchSubmit");
  const counterEl = document.getElementById("zwkCharCounter");
  const suggestionsEl = document.getElementById("zwkSuggestionsList");
  const tabsWrap = document.getElementById("zwkCategoryTabs");
  const clearBtn = document.getElementById("zwkClearFilters");
  const topicEl = document.getElementById("zwkFilterTopic");
  const levelEl = document.getElementById("zwkFilterLevel");
  const langEl = document.getElementById("zwkFilterLang");
  const formatEl = document.getElementById("zwkFilterFormat");
  const sortEl = document.getElementById("zwkSortSelect");
  const statusEl = document.getElementById("zwkSearchStatus");
  const gridEl = document.getElementById("zwkResultsGrid");

  if (!inputEl || !gridEl) return;

  // Remove ".html" ou "/index.html" de qualquer URL/rota de página
  function stripHtmlExt(rawPath) {
    const clean = String(rawPath || "").trim();
    if (!clean) return "/";
    const noHtml = clean
      .replace(/\/index\.html(?=[?#]|$)/i, "/")
      .replace(/\.html(?=[?#]|$)/i, "");
    if (!noHtml.startsWith("/") && !/^https?:\/\//i.test(noHtml)) {
      return `/${noHtml}`;
    }
    return noHtml || "/";
  }

  // Remove acentos para busca tolerante
  function normalizeText(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  // Catálogo base de páginas da Wiki (aceita URLs com ou sem .html e limpa automaticamente)
  const wikiPages = [
    {
      id: "pg-1",
      title: "Guia de Sobrevivência e Abrigos",
      type: "guides",
      typeLabel: "Guia",
      route: "/guias/sobrevivencia-e-abrigos.html",
      date: "2026-11-18",
      dateFormatted: "18 novembro 2026",
      topic: "exploracao",
      level: "iniciante",
      lang: "pt",
      format: "tutorial",
      tags: ["sobrevivencia", "abrigos", "noite", "recursos", "inicio"],
      excerpt: "Passo a passo prático para garantir recursos essenciais, iluminação e segurança nos primeiros ciclos.",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "pg-2",
      title: "Sistemas de Redstone e Automação",
      type: "pages",
      typeLabel: "Página",
      route: "/sistemas/redstone-automacao.html",
      date: "2026-11-10",
      dateFormatted: "10 novembro 2026",
      topic: "sistemas",
      level: "intermediario",
      lang: "pt",
      format: "pagina",
      tags: ["redstone", "automacao", "circuitos", "sistemas", "logica"],
      excerpt: "Esquemas de pulsos, portas lógicas e mecanismos confiáveis para fazendas e portas automáticas.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "pg-3",
      title: "Acessibilidade e Interface na Wiki",
      type: "blog",
      typeLabel: "Blog",
      route: "/artigos/acessibilidade-interface.html",
      date: "2026-10-29",
      dateFormatted: "29 outubro 2026",
      topic: "comunidade",
      level: "iniciante",
      lang: "pt",
      format: "artigo",
      tags: ["acessibilidade", "interface", "leitura", "contraste", "wiki"],
      excerpt: "Como estruturamos leitura limpa, contraste nítido e navegação direta para todos os visitantes.",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "pg-4",
      title: "Construção em Escala e Biomas",
      type: "creators",
      typeLabel: "Criadores",
      route: "/criadores/construcao-em-escala.html",
      date: "2026-10-14",
      dateFormatted: "14 outubro 2026",
      topic: "construcao",
      level: "avancado",
      lang: "pt",
      format: "tutorial",
      tags: ["construcao", "biomas", "arquitetura", "detalhes", "criadores"],
      excerpt: "Técnicas de proporção, textura de blocos e integração de estruturas ao relevo natural do mapa.",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "pg-5",
      title: "Configuração de Servidores e Permissões",
      type: "support",
      typeLabel: "Suporte",
      route: "/suporte/servidores-e-permissoes.html",
      date: "2026-09-22",
      dateFormatted: "22 setembro 2026",
      topic: "sistemas",
      level: "intermediario",
      lang: "pt",
      format: "pagina",
      tags: ["servidor", "permissoes", "grupos", "suporte", "configuracao"],
      excerpt: "Boas práticas para organizar cargos, convites de grupo e estabilidade em sessões multijogador.",
      image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "pg-6",
      title: "Adventure Packs & Custom Logic Guide",
      type: "guides",
      typeLabel: "Guia",
      route: "/guides/adventure-packs-logic.html",
      date: "2026-08-30",
      dateFormatted: "30 agosto 2026",
      topic: "exploracao",
      level: "avancado",
      lang: "en",
      format: "tutorial",
      tags: ["adventure", "logic", "packs", "quests", "design"],
      excerpt: "Reference guide covering custom objectives, pacing and encounter design for adventure packs.",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80"
    }
  ].map((item) => ({
    ...item,
    cleanRoute: stripHtmlExt(item.route)
  }));

  // Coleta automaticamente links internos da página atual sem extensão .html para enriquecer a busca
  function collectLivePageLinks() {
    const knownRoutes = new Set(wikiPages.map((p) => p.cleanRoute));
    const domAnchors = Array.from(document.querySelectorAll("a[href]"));

    domAnchors.forEach((anchor, idx) => {
      const href = (anchor.getAttribute("href") || "").trim();
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("javascript:")) {
        return;
      }

      try {
        const parsed = new URL(href, window.location.origin);
        if (parsed.origin !== window.location.origin) return;
        const cleanPath = stripHtmlExt(parsed.pathname);
        if (knownRoutes.has(cleanPath)) return;

        knownRoutes.add(cleanPath);
        const rawTitle = (anchor.textContent || "").trim() || cleanPath;
        wikiPages.push({
          id: `dom-${idx}`,
          title: rawTitle,
          type: "pages",
          typeLabel: "Página",
          route: cleanPath,
          cleanRoute: cleanPath,
          date: "2026-12-01",
          dateFormatted: "01 dezembro 2026",
          topic: "comunidade",
          level: "iniciante",
          lang: "pt",
          format: "pagina",
          tags: [cleanPath.replace(/\//g, " "), rawTitle],
          excerpt: `Página encontrada no site em ${cleanPath}.`,
          image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80"
        });
      } catch (_err) {
        // Ignora URLs inválidas
      }
    });
  }

  let activeType = "all";
  let activeSuggestionIndex = -1;

  function scorePage(page, queryNorm) {
    if (!queryNorm) return 1;
    const titleNorm = normalizeText(page.title);
    const routeNorm = normalizeText(page.cleanRoute);
    const excerptNorm = normalizeText(page.excerpt);
    const tagsNorm = normalizeText((page.tags || []).join(" "));

    let score = 0;
    if (titleNorm === queryNorm) score += 100;
    else if (titleNorm.startsWith(queryNorm)) score += 60;
    else if (titleNorm.includes(queryNorm)) score += 40;

    if (routeNorm.includes(queryNorm)) score += 30;
    if (tagsNorm.includes(queryNorm)) score += 25;
    if (excerptNorm.includes(queryNorm)) score += 15;

    const terms = queryNorm.split(/\s+/).filter(Boolean);
    terms.forEach((term) => {
      if (titleNorm.includes(term)) score += 12;
      if (tagsNorm.includes(term)) score += 8;
      if (routeNorm.includes(term)) score += 8;
      if (excerptNorm.includes(term)) score += 5;
    });

    return score;
  }

  function getFilteredPages() {
    const queryNorm = normalizeText(inputEl.value);
    const topicVal = topicEl ? topicEl.value : "";
    const levelVal = levelEl ? levelEl.value : "";
    const langVal = langEl ? langEl.value : "";
    const formatVal = formatEl ? formatEl.value : "";

    return wikiPages
      .filter((page) => {
        if (topicVal && page.topic !== topicVal) return false;
        if (levelVal && page.level !== levelVal) return false;
        if (langVal && page.lang !== langVal) return false;
        if (formatVal && page.format !== formatVal) return false;

        if (queryNorm) {
          return scorePage(page, queryNorm) > 0;
        }
        return true;
      })
      .map((page) => ({
        ...page,
        score: scorePage(page, queryNorm)
      }));
  }

  function updateTabCounts(pool) {
    if (!tabsWrap) return;
    const counts = {
      all: pool.length,
      pages: pool.filter((p) => p.type === "pages").length,
      guides: pool.filter((p) => p.type === "guides").length,
      blog: pool.filter((p) => p.type === "blog").length,
      support: pool.filter((p) => p.type === "support").length,
      creators: pool.filter((p) => p.type === "creators").length
    };

    Object.entries(counts).forEach(([key, total]) => {
      const span = tabsWrap.querySelector(`[data-count="${key}"]`);
      if (span) span.textContent = String(total);
    });
  }

  function sortPages(list, queryNorm) {
    const sortBy = sortEl ? sortEl.value : "relevance";
    const copy = [...list];

    if (sortBy === "newest") {
      copy.sort((a, b) => b.date.localeCompare(a.date));
    } else if (sortBy === "title") {
      copy.sort((a, b) => a.title.localeCompare(b.title, "pt"));
    } else if (queryNorm) {
      copy.sort((a, b) => b.score - a.score);
    }

    return copy;
  }

  function renderResults() {
    const rawQuery = inputEl.value.trim();
    const queryNorm = normalizeText(rawQuery);
    if (counterEl) {
      counterEl.textContent = `${inputEl.value.length}/200 characters`;
    }

    const pool = getFilteredPages();
    updateTabCounts(pool);

    const byTab = activeType === "all" ? pool : pool.filter((p) => p.type === activeType);
    const ordered = sortPages(byTab, queryNorm);

    if (statusEl) {
      statusEl.textContent = rawQuery
        ? `RESULTADOS PARA "${rawQuery}" (${ordered.length})`
        : `EXIBINDO ${ordered.length} PÁGINA(S) DA WIKI`;
    }

    gridEl.innerHTML = "";

    if (ordered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "zwk-srch-empty";
      empty.textContent = "Nenhuma página encontrada com os filtros atuais.";
      gridEl.appendChild(empty);
      return;
    }

    ordered.forEach((page) => {
      const safeUrl = stripHtmlExt(page.cleanRoute);
      const article = document.createElement("article");
      article.className = "zwk-srch-card";

      article.innerHTML = `
        <div class="zwk-srch-card-media">
          <img src="${page.image}" alt="${page.title}" class="zwk-srch-card-img" />
        </div>
        <div class="zwk-srch-card-body">
          <span class="zwk-srch-card-badge">${page.typeLabel}</span>
          <h3 class="zwk-srch-card-title">
            <a href="${safeUrl}" class="zwk-srch-card-title-link">${page.title}</a>
          </h3>
          <span class="zwk-srch-card-date">${page.dateFormatted}</span>
          <p class="zwk-srch-card-excerpt">${page.excerpt}</p>
          <span class="zwk-srch-card-route">${safeUrl}</span>
        </div>
      `;

      gridEl.appendChild(article);
    });
  }

  function renderSuggestions() {
    if (!suggestionsEl) return;
    const queryNorm = normalizeText(inputEl.value);
    activeSuggestionIndex = -1;

    if (!queryNorm) {
      suggestionsEl.classList.remove("is-open");
      suggestionsEl.innerHTML = "";
      return;
    }

    const matches = wikiPages
      .map((page) => ({ ...page, score: scorePage(page, queryNorm) }))
      .filter((page) => page.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    suggestionsEl.innerHTML = "";

    if (matches.length === 0) {
      suggestionsEl.classList.remove("is-open");
      return;
    }

    matches.forEach((item) => {
      const li = document.createElement("li");
      li.className = "zwk-srch-suggestion-item";
      li.setAttribute("role", "option");
      li.innerHTML = `
        <div class="zwk-srch-suggestion-main">
          <span class="zwk-srch-suggestion-title">${item.title}</span>
          <span class="zwk-srch-suggestion-path">${item.cleanRoute}</span>
        </div>
        <span class="zwk-srch-suggestion-badge">${item.typeLabel}</span>
      `;

      li.addEventListener("mousedown", (event) => {
        event.preventDefault();
        inputEl.value = item.title;
        suggestionsEl.classList.remove("is-open");
        renderResults();
      });

      suggestionsEl.appendChild(li);
    });

    suggestionsEl.classList.add("is-open");
  }

  function updateSuggestionHighlight(items) {
    items.forEach((el, idx) => {
      el.classList.toggle("is-selected", idx === activeSuggestionIndex);
    });
  }

  inputEl.addEventListener("input", () => {
    renderSuggestions();
    renderResults();
  });

  inputEl.addEventListener("focus", () => {
    if (normalizeText(inputEl.value)) {
      renderSuggestions();
    }
  });

  inputEl.addEventListener("blur", () => {
    window.setTimeout(() => {
      suggestionsEl && suggestionsEl.classList.remove("is-open");
    }, 120);
  });

  inputEl.addEventListener("keydown", (event) => {
    if (!suggestionsEl || !suggestionsEl.classList.contains("is-open")) return;
    const items = Array.from(suggestionsEl.querySelectorAll(".zwk-srch-suggestion-item"));
    if (items.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      activeSuggestionIndex = (activeSuggestionIndex + 1) % items.length;
      updateSuggestionHighlight(items);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      activeSuggestionIndex = (activeSuggestionIndex - 1 + items.length) % items.length;
      updateSuggestionHighlight(items);
    } else if (event.key === "Enter" && activeSuggestionIndex >= 0) {
      event.preventDefault();
      const chosenTitle = items[activeSuggestionIndex].querySelector(".zwk-srch-suggestion-title")?.textContent || "";
      inputEl.value = chosenTitle;
      suggestionsEl.classList.remove("is-open");
      renderResults();
    } else if (event.key === "Escape") {
      suggestionsEl.classList.remove("is-open");
    }
  });

  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      suggestionsEl && suggestionsEl.classList.remove("is-open");
      renderResults();
    });
  }

  if (tabsWrap) {
    tabsWrap.addEventListener("click", (event) => {
      const tab = event.target.closest(".zwk-srch-tab");
      if (!tab) return;
      activeType = tab.getAttribute("data-type") || "all";

      tabsWrap.querySelectorAll(".zwk-srch-tab").forEach((t) => {
        const isCurrent = t === tab;
        t.classList.toggle("is-active", isCurrent);
        t.setAttribute("aria-selected", String(isCurrent));
      });

      renderResults();
    });
  }

  [topicEl, levelEl, langEl, formatEl, sortEl].forEach((select) => {
    if (select) {
      select.addEventListener("change", renderResults);
    }
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      inputEl.value = "";
      activeType = "all";
      if (topicEl) topicEl.value = "";
      if (levelEl) levelEl.value = "";
      if (langEl) langEl.value = "";
      if (formatEl) formatEl.value = "";
      if (sortEl) sortEl.value = "relevance";

      if (tabsWrap) {
        tabsWrap.querySelectorAll(".zwk-srch-tab").forEach((t) => {
          const isAll = t.getAttribute("data-type") === "all";
          t.classList.toggle("is-active", isAll);
          t.setAttribute("aria-selected", String(isAll));
        });
      }

      suggestionsEl && suggestionsEl.classList.remove("is-open");
      renderResults();
    });
  }

  collectLivePageLinks();
  renderResults();
})();