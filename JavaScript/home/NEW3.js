(function () {
  const heroBox = document.getElementById('zcPortalHero');
  const bgImg = document.getElementById('zcPortalBg');
  const centerEl = document.getElementById('zcPortalCenter');
  const titleEl = document.getElementById('zcPortalTitle');
  const subEl = document.getElementById('zcPortalSub');
  const captionEl = document.getElementById('zcPortalCaption');
  const prevBtn = document.getElementById('zcPortalPrev');
  const nextBtn = document.getElementById('zcPortalNext');
  const records = Array.from(document.querySelectorAll('#zcPortalSlidesData .zc-slide-record'));

  if (!heroBox || !bgImg || !titleEl || !subEl || !captionEl || records.length === 0) return;

  const slides = records.map((el, idx) => ({
    index: Number(el.dataset.index ?? idx),
    src: el.dataset.src || '',
    alt: el.dataset.alt || '',
    title: el.dataset.title || '',
    sub: el.dataset.subtitle || '',
    caption: el.dataset.caption || ''
  }));

  let currentIndex = Number(heroBox.dataset.activeIndex || 0);
  let swapTimer = null;

  function renderSlide(index, animate) {
    const total = slides.length;
    currentIndex = ((index % total) + total) % total;
    const item = slides[currentIndex];
    heroBox.dataset.activeIndex = String(currentIndex);

    const applyValues = () => {
      if (item.src) bgImg.src = item.src;
      bgImg.alt = item.alt;
      titleEl.textContent = item.title;
      subEl.textContent = item.sub;
      captionEl.textContent = item.caption;
    };

    if (!animate) {
      applyValues();
      return;
    }

    bgImg.classList.add('is-switching');
    if (centerEl) centerEl.classList.add('is-switching');

    window.clearTimeout(swapTimer);
    swapTimer = window.setTimeout(() => {
      applyValues();
      bgImg.classList.remove('is-switching');
      if (centerEl) centerEl.classList.remove('is-switching');
    }, 150);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1, true));
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1, true));
  }

  heroBox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      renderSlide(currentIndex - 1, true);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      renderSlide(currentIndex + 1, true);
    }
  });

  renderSlide(currentIndex, false);
})();













(function () {
  const promoBox = document.getElementById('zcPromoBox');
  const bgImg = document.getElementById('zcPromoBgImg');
  const container = document.getElementById('zcPromoParticles');

  if (promoBox && bgImg) {
    const customBgUrl = (promoBox.dataset.bgUrl || '').trim();
    const customBgAlt = (promoBox.dataset.bgAlt || '').trim();
    if (customBgUrl) {
      bgImg.src = customBgUrl;
    }
    if (customBgAlt) {
      bgImg.alt = customBgAlt;
    }
  }

  if (!container) return;

  const palette = [
    { bg: '#e9ecef', border: '#8c939b' },
    { bg: '#f1f3f5', border: '#72777d' },
    { bg: '#eef6ec', border: '#3c8527' },
    { bg: '#f0ecff', border: '#6b4eff' }
  ];

  const totalParticles = 26;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < totalParticles; i++) {
    const dot = document.createElement('span');
    dot.className = 'zc-promo-particle';

    const size = Math.floor(Math.random() * 8) + 6; // 6px a 13px
    const x = (Math.random() * 92 + 4).toFixed(2); // 4% a 96%
    const y = (Math.random() * 88 + 6).toFixed(2); // 6% a 94%
    const dx = ((Math.random() * 28 + 8) * (Math.random() < 0.5 ? -1 : 1)).toFixed(1);
    const dy = ((Math.random() * 24 + 8) * (Math.random() < 0.5 ? -1 : 1)).toFixed(1);
    const dur = (Math.random() * 5 + 5.5).toFixed(2); // 5.5s a 10.5s
    const delay = (Math.random() * -6).toFixed(2); // começa já em movimento
    const tone = palette[Math.floor(Math.random() * palette.length)];

    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${x}%`;
    dot.style.top = `${y}%`;
    dot.style.backgroundColor = tone.bg;
    dot.style.borderColor = tone.border;
    dot.style.setProperty('--zc-dx', `${dx}px`);
    dot.style.setProperty('--zc-dy', `${dy}px`);
    dot.style.setProperty('--zc-dur', `${dur}s`);
    dot.style.setProperty('--zc-delay', `${delay}s`);

    fragment.appendChild(dot);
  }

  container.replaceChildren(fragment);
})();










(function () {
  const triggerBtn = document.getElementById('zwkAllVersionsBtn');
  const panelEl = document.getElementById('zwkAllVersionsContent');
  const iconEl = document.getElementById('zwkAllVersionsIcon');

  if (!triggerBtn || !panelEl) return;

  triggerBtn.addEventListener('click', () => {
    const isExpanded = triggerBtn.getAttribute('aria-expanded') === 'true';
    const nextExpanded = !isExpanded;

    triggerBtn.setAttribute('aria-expanded', String(nextExpanded));
    panelEl.classList.toggle('is-collapsed', !nextExpanded);

    if (iconEl) {
      iconEl.classList.toggle('fa-chevron-up', nextExpanded);
      iconEl.classList.toggle('fa-chevron-down', !nextExpanded);
    }
  });
})();













(function () {
  const tabs = Array.from(document.querySelectorAll('#zwkCategoriesPanel .zwk-cat-tab'));
  const stage = document.getElementById('zwkCatStage');
  const tiles = Array.from(document.querySelectorAll('#zwkCategoriesPanel .zwk-cat-tile'));
  const popover = document.getElementById('zwkCatPopover');
  const popupImg = document.getElementById('zwkCatPopupImg');
  const popoverText = document.getElementById('zwkCatPopoverText');
  const uiNote = document.getElementById('zwkCatUiNote');
  const slotA = document.getElementById('zwkCatSlotA');
  const slotB = document.getElementById('zwkCatSlotB');
  const slotOut = document.getElementById('zwkCatSlotOut');
  const gearBtn = document.getElementById('zwkCatGearBtn');

  if (!stage || !popover || !popoverText) return;

  function positionOverAboveTile(tile) {
    if (window.innerWidth <= 620) {
      popover.style.left = '12px';
      popover.style.top = '12px';
      return;
    }

    const stageRect = stage.getBoundingClientRect();
    const tileRect = tile.getBoundingClientRect();
    const popWidth = popover.offsetWidth || 360;
    const popHeight = popover.offsetHeight || 240;

    const tileCenterX = tileRect.left - stageRect.left + tileRect.width / 2;
    let left = tileCenterX - popWidth / 2;
    let top = tileRect.top - stageRect.top - popHeight + 28;

    const maxLeft = Math.max(12, stage.clientWidth - popWidth - 12);
    left = Math.min(Math.max(12, left), maxLeft);
    top = Math.max(8, Math.min(top, Math.max(8, stage.clientHeight - popHeight - 8)));

    const arrowOffset = Math.min(Math.max(20, tileCenterX - left), popWidth - 20);
    popover.style.setProperty('--zwk-arrow-left', `${arrowOffset}px`);
    popover.style.left = `${left}px`;
    popover.style.top = `${top}px`;
  }

  function showTooltipForTile(tile) {
    if (!tile) return;

    const title = tile.dataset.title || 'Mecânica';
    const summary = tile.dataset.summary || '';
    const imgUrl = tile.dataset.popupImg || '';
    const imgAlt = tile.dataset.popupAlt || title;
    const note = tile.dataset.note || 'Detalhes';
    const a = tile.dataset.slotA || 'Entrada A';
    const b = tile.dataset.slotB || 'Entrada B';
    const out = tile.dataset.result || 'Resultado';

    if (popupImg) {
      popupImg.src = imgUrl;
      popupImg.alt = imgAlt;
    }

    popoverText.innerHTML = `<strong>${title}</strong> ${summary.replace(new RegExp(`^${title}\\s*`, 'i'), '')}`;
    if (uiNote) uiNote.textContent = note;
    if (slotA) slotA.textContent = a;
    if (slotB) slotB.textContent = b;
    if (slotOut) slotOut.textContent = out;

    popover.classList.remove('is-hidden');
    positionOverAboveTile(tile);
  }

  function hideTooltip() {
    popover.classList.add('is-hidden');
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
    });
  });

  tiles.forEach((tile) => {
    tile.addEventListener('mouseenter', () => showTooltipForTile(tile));
    tile.addEventListener('mouseleave', () => {
      window.setTimeout(() => {
        const stillOverTile = tiles.some((el) => el.matches(':hover'));
        if (!stillOverTile) hideTooltip();
      }, 30);
    });
    tile.addEventListener('focus', () => showTooltipForTile(tile));
    tile.addEventListener('blur', () => {
      window.setTimeout(() => {
        const stillFocused = tiles.some((el) => el === document.activeElement);
        if (!stillFocused) hideTooltip();
      }, 30);
    });
  });

  if (gearBtn) {
    gearBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      popover.classList.toggle('is-compact');
    });
  }
})();














(function () {
  const sparksContainer = document.getElementById('zwkPromoSparks');
  if (!sparksContainer) return;

  const totalSparks = 18;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < totalSparks; i++) {
    const spark = document.createElement('span');
    spark.className = 'zwk-promo-spark';

    const size = Math.floor(Math.random() * 6) + 5;
    const x = (Math.random() * 90 + 5).toFixed(1);
    const y = (Math.random() * 88 + 6).toFixed(1);
    const dx = ((Math.random() * 16 + 5) * (Math.random() < 0.5 ? -1 : 1)).toFixed(1);
    const dy = ((Math.random() * 16 + 5) * (Math.random() < 0.5 ? -1 : 1)).toFixed(1);
    const dur = (Math.random() * 3 + 3.5).toFixed(2);
    const delay = (Math.random() * -4).toFixed(2);

    spark.style.width = `${size}px`;
    spark.style.height = `${size}px`;
    spark.style.left = `${x}%`;
    spark.style.top = `${y}%`;
    spark.style.setProperty('--zwk-s-dx', `${dx}px`);
    spark.style.setProperty('--zwk-s-dy', `${dy}px`);
    spark.style.setProperty('--zwk-s-dur', `${dur}s`);
    spark.style.setProperty('--zwk-s-delay', `${delay}s`);

    fragment.appendChild(spark);
  }

  sparksContainer.replaceChildren(fragment);
})();























(function () {
  const mobileItems = Array.from(document.querySelectorAll('#zwkTrlMobileList .zwk-trl-m-item'));
  const tabs = Array.from(document.querySelectorAll('#zwkTrailersPanel .zwk-trl-tab'));
  const posterEl = document.getElementById('zwkTrlPoster');
  const embedEl = document.getElementById('zwkTrlEmbed');
  const playBtn = document.getElementById('zwkTrlPlayBtn');
  const playIcon = document.getElementById('zwkTrlPlayIcon');
  const watchLink = document.getElementById('zwkTrlWatchLink');
  const descEl = document.getElementById('zwkTrlDesc');
  const ctaEl = document.getElementById('zwkTrlCta');

  if (!mobileItems.length) return;

  function getYoutubeThumb(mediaId) {
    return `https://img.youtube.com/vi/${encodeURIComponent(mediaId)}/maxresdefault.jpg`;
  }

  function applyThumb(img, item) {
    if (!img) return;
    const mediaId = (item.dataset.mediaId || '').trim();
    if (!mediaId) return;

    img.onerror = () => {
      img.onerror = null;
      img.src = `https://img.youtube.com/vi/${encodeURIComponent(mediaId)}/hqdefault.jpg`;
    };
    img.src = getYoutubeThumb(mediaId);
  }

  function setPlayIcon(icon, isPlaying) {
    if (!icon) return;
    icon.classList.toggle('fa-pause', isPlaying);
    icon.classList.toggle('fa-play', !isPlaying);
  }

  function togglePlayer(poster, host, icon, item) {
    if (!poster || !host) return;
    const mediaId = (item.dataset.mediaId || '').trim();
    if (!mediaId) return;

    const currentIframe = host.querySelector('iframe');
    const isOpen = Boolean(currentIframe) && !host.classList.contains('is-hidden');

    if (isOpen) {
      host.replaceChildren();
      host.classList.add('is-hidden');
      poster.classList.remove('is-hidden');
      setPlayIcon(icon, false);
      return;
    }

    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(mediaId)}?autoplay=1&rel=0`;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    iframe.title = item.dataset.ctaLabel || 'Trailer do YouTube';

    host.replaceChildren(iframe);
    host.classList.remove('is-hidden');
    poster.classList.add('is-hidden');
    setPlayIcon(icon, true);
  }

  function stopPlayer(poster, host, icon) {
    if (host) {
      host.replaceChildren();
      host.classList.add('is-hidden');
    }
    if (poster) {
      poster.classList.remove('is-hidden');
    }
    setPlayIcon(icon, false);
  }

  let currentIdx = 0;

  function selectGame(index) {
    const item = mobileItems[index];
    if (!item) return;
    currentIdx = index;

    tabs.forEach((tab, idx) => {
      const active = idx === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    applyThumb(posterEl, item);

    if (watchLink) watchLink.href = item.dataset.watchUrl || '#';
    if (descEl) descEl.textContent = item.dataset.desc || '';
    if (ctaEl) {
      ctaEl.href = item.dataset.ctaHref || '#';
      const span = ctaEl.querySelector('span');
      if (span) span.textContent = item.dataset.ctaLabel || 'SAIBA MAIS';
    }

    stopPlayer(posterEl, embedEl, playIcon);
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectGame(idx));
  });

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      const currentItem = mobileItems[currentIdx];
      if (currentItem) togglePlayer(posterEl, embedEl, playIcon, currentItem);
    });
  }

  mobileItems.forEach((item) => {
    const head = item.querySelector('.zwk-trl-m-head');
    const body = item.querySelector('.zwk-trl-m-body');
    const arrow = item.querySelector('.zwk-trl-m-arrow');
    const mPoster = item.querySelector('.zwk-trl-poster');
    const mEmbed = item.querySelector('.zwk-trl-embed');
    const mPlay = item.querySelector('.zwk-trl-play-btn');
    const mIcon = mPlay ? mPlay.querySelector('i') : null;

    applyThumb(mPoster, item);

    if (head && body) {
      head.addEventListener('click', () => {
        const open = head.getAttribute('aria-expanded') === 'true';
        const next = !open;
        head.setAttribute('aria-expanded', String(next));
        body.classList.toggle('is-hidden', !next);
        if (arrow) {
          arrow.classList.toggle('fa-chevron-up', next);
          arrow.classList.toggle('fa-chevron-down', !next);
        }
        if (!next) stopPlayer(mPoster, mEmbed, mIcon);
      });
    }

    if (mPlay) {
      mPlay.addEventListener('click', () => {
        togglePlayer(mPoster, mEmbed, mIcon, item);
      });
    }
  });

  selectGame(0);
})();



















(function () {
  const root = document.getElementById('zwkPlanPicker');
  if (!root) return;

  const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));
  const lead = document.getElementById('zwkPlnLead');
  const accButtons = Array.from(root.querySelectorAll('.zwk-pln-acc-btn'));

  const leadTexts = {
    zwkPlnTabBedrock: 'Os planos para Bedrock estão disponíveis em consoles, dispositivos móveis e computadores com Windows.',
    zwkPlnTabJava: 'Os planos para Java são voltados para computador (Windows, Linux e macOS).'
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      const targetId = tab.getAttribute('aria-controls');
      panels.forEach((panel) => {
        const match = panel.id === targetId;
        panel.classList.toggle('is-active', match);
        panel.hidden = !match;
      });

      if (lead && leadTexts[tab.id]) {
        lead.textContent = leadTexts[tab.id];
      }
    });
  });

  accButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const next = !expanded;
      const body = btn.nextElementSibling;
      const icon = btn.querySelector('i');

      btn.setAttribute('aria-expanded', String(next));
      if (body) body.hidden = !next;
      if (icon) {
        icon.className = next ? 'fas fa-chevron-up' : 'fas fa-chevron-down';
      }
    });
  });
})();




















(function () {
  const root = document.getElementById('zwkFaqSection');
  if (!root) return;

  const triggers = Array.from(root.querySelectorAll('.zwk-faq-trigger'));

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      const next = !isOpen;
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      const icon = btn.querySelector('.zwk-faq-icon');

      btn.setAttribute('aria-expanded', String(next));
      if (panel) panel.hidden = !next;
      if (icon) {
        icon.className = next
          ? 'fas fa-chevron-up zwk-faq-icon'
          : 'fas fa-chevron-down zwk-faq-icon';
      }
    });
  });
})();






















(() => {
  const root = document.getElementById("zwkNewsHub");
  if (!root) return;

  const MAX_PAGES = 3;
  const gridEl = document.getElementById("zwkNewsGrid");
  const allCards = gridEl ? Array.from(gridEl.querySelectorAll(".zwk-nws-card")) : [];
  const counterEl = document.getElementById("zwkNewsCounter");
  const sortEl = document.getElementById("zwkNewsSort");
  const filterBtn = document.getElementById("zwkFiltersToggle");
  const drawerEl = document.getElementById("zwkFiltersDrawer");
  const closeDrawerBtn = document.getElementById("zwkFiltersClose");
  const clearBtn = document.getElementById("zwkFiltersClear");
  const applyBtn = document.getElementById("zwkFiltersApply");
  const badgeEl = document.getElementById("zwkFilterBadge");
  const drawerCountEl = document.getElementById("zwkDrawerCount");
  const catCountEl = document.getElementById("zwkCatCount");
  const gameCountEl = document.getElementById("zwkGameCount");
  const emptyEl = document.getElementById("zwkNewsEmpty");
  const paginationEl = document.getElementById("zwkNewsPagination");
  const pageButtons = Array.from(root.querySelectorAll(".zwk-nws-page-btn"));
  const pageMetaEl = document.getElementById("zwkPageMeta");
  const prevPageBtn = document.getElementById("zwkPrevPage");
  const nextPageBtn = document.getElementById("zwkNextPage");
  const chips = Array.from(root.querySelectorAll(".zwk-nws-chip"));

  let currentPage = 1;
  let sortMode = "recent";
  let appliedFilters = { category: new Set(), edition: new Set() };
  let draftFilters = { category: new Set(), edition: new Set() };

  function getTitle(card) {
    const el = card.querySelector(".zwk-nws-card-title");
    return el ? el.textContent.trim() : "";
  }

  function matchFilters(card, filterSet) {
    const cats = (card.getAttribute("data-category") || "").trim().split(/\s+/).filter(Boolean);
    const eds = (card.getAttribute("data-edition") || "").trim().split(/\s+/).filter(Boolean);

    const catOk =
      filterSet.category.size === 0 ||
      cats.some((c) => filterSet.category.has(c));
    const edOk =
      filterSet.edition.size === 0 ||
      eds.some((e) => filterSet.edition.has(e));

    return catOk && edOk;
  }

  function getMatchingCards(filterSet = appliedFilters) {
    return allCards.filter((card) => matchFilters(card, filterSet));
  }

  function getSortedCards(cards) {
    const list = cards.slice();
    if (sortMode === "az") {
      list.sort((a, b) => getTitle(a).localeCompare(getTitle(b), "pt-BR"));
    } else if (sortMode === "za") {
      list.sort((a, b) => getTitle(b).localeCompare(getTitle(a), "pt-BR"));
    } else {
      list.sort((a, b) => Number(a.getAttribute("data-order") || 0) - Number(b.getAttribute("data-order") || 0));
    }
    return list;
  }

  function syncChipVisuals() {
    chips.forEach((chip) => {
      const type = chip.getAttribute("data-filter-type");
      const val = chip.getAttribute("data-value");
      const active = draftFilters[type] && draftFilters[type].has(val);
      chip.classList.toggle("is-selected", Boolean(active));
    });

    if (catCountEl) catCountEl.textContent = `(${draftFilters.category.size})`;
    if (gameCountEl) gameCountEl.textContent = `(${draftFilters.edition.size})`;
    if (drawerCountEl) {
      const previewCount = getMatchingCards(draftFilters).length;
      drawerCountEl.textContent = `${previewCount} Resultados`;
    }
  }

  function syncFilterBadge() {
    const totalActive = appliedFilters.category.size + appliedFilters.edition.size;
    if (!badgeEl) return;
    if (totalActive > 0) {
      badgeEl.textContent = String(totalActive);
      badgeEl.hidden = false;
    } else {
      badgeEl.hidden = true;
    }
  }

  function render() {
    const hasFilter = appliedFilters.category.size > 0 || appliedFilters.edition.size > 0;
    const matched = getMatchingCards(appliedFilters);
    const sorted = getSortedCards(matched);
    const totalCount = sorted.length;

    if (gridEl) {
      sorted.forEach((card) => gridEl.appendChild(card));
    }

    let activePageCards = [];
    let visiblePagesCount = MAX_PAGES;

    if (totalCount === 0) {
      allCards.forEach((card) => card.classList.remove("is-visible"));
      if (emptyEl) emptyEl.hidden = false;
      if (paginationEl) paginationEl.hidden = true;
      if (counterEl) counterEl.textContent = "0 cards";
      return;
    }

    if (emptyEl) emptyEl.hidden = true;

    if (!hasFilter && sortMode === "recent") {
      const pagesPresent = Array.from(
        new Set(sorted.map((c) => Number(c.getAttribute("data-page") || 1)))
      ).filter((p) => p >= 1 && p <= MAX_PAGES);

      visiblePagesCount = Math.max(1, Math.min(MAX_PAGES, pagesPresent.length || MAX_PAGES));
      if (currentPage > visiblePagesCount) currentPage = visiblePagesCount;

      activePageCards = sorted.filter((c) => Number(c.getAttribute("data-page") || 1) === currentPage);
    } else {
      const perPage = Math.max(1, Math.ceil(totalCount / MAX_PAGES));
      visiblePagesCount = Math.max(1, Math.min(MAX_PAGES, Math.ceil(totalCount / perPage)));
      if (currentPage > visiblePagesCount) currentPage = visiblePagesCount;

      const startIdx = (currentPage - 1) * perPage;
      activePageCards = sorted.slice(startIdx, startIdx + perPage);
    }

    const activeSet = new Set(activePageCards);
    allCards.forEach((card) => {
      card.classList.toggle("is-visible", activeSet.has(card));
    });

    if (counterEl) {
      counterEl.textContent = `${totalCount} ${totalCount === 1 ? "card" : "cards"} • Pág. ${currentPage}/${visiblePagesCount}`;
    }

    if (paginationEl) {
      paginationEl.hidden = visiblePagesCount <= 1;
    }

    pageButtons.forEach((btn) => {
      const p = Number(btn.getAttribute("data-page"));
      const allowed = p <= visiblePagesCount;
      btn.hidden = !allowed;
      btn.classList.toggle("is-active", p === currentPage);
      if (p === currentPage) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    if (pageMetaEl) pageMetaEl.textContent = `de ${visiblePagesCount}`;
    if (prevPageBtn) prevPageBtn.disabled = currentPage <= 1;
    if (nextPageBtn) nextPageBtn.disabled = currentPage >= visiblePagesCount;
  }

  if (sortEl) {
    sortEl.addEventListener("change", (e) => {
      sortMode = e.target.value;
      currentPage = 1;
      render();
    });
  }

  if (filterBtn && drawerEl) {
    filterBtn.addEventListener("click", () => {
      const willOpen = drawerEl.hidden;
      if (willOpen) {
        draftFilters = {
          category: new Set(appliedFilters.category),
          edition: new Set(appliedFilters.edition)
        };
        syncChipVisuals();
      }
      drawerEl.hidden = !willOpen;
      filterBtn.setAttribute("aria-expanded", String(willOpen));
    });
  }

  if (closeDrawerBtn && drawerEl && filterBtn) {
    closeDrawerBtn.addEventListener("click", () => {
      drawerEl.hidden = true;
      filterBtn.setAttribute("aria-expanded", "false");
    });
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const type = chip.getAttribute("data-filter-type");
      const val = chip.getAttribute("data-value");
      if (!type || !val || !draftFilters[type]) return;
      if (draftFilters[type].has(val)) {
        draftFilters[type].delete(val);
      } else {
        draftFilters[type].add(val);
      }
      syncChipVisuals();
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      draftFilters.category.clear();
      draftFilters.edition.clear();
      syncChipVisuals();
    });
  }

  if (applyBtn && drawerEl && filterBtn) {
    applyBtn.addEventListener("click", () => {
      appliedFilters = {
        category: new Set(draftFilters.category),
        edition: new Set(draftFilters.edition)
      };
      currentPage = 1;
      syncFilterBadge();
      render();
      drawerEl.hidden = true;
      filterBtn.setAttribute("aria-expanded", "false");
    });
  }

  pageButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = Number(btn.getAttribute("data-page"));
      if (p >= 1 && p <= MAX_PAGES) {
        currentPage = p;
        render();
      }
    });
  });

  if (prevPageBtn) {
    prevPageBtn.addEventListener("click", () => {
      if (currentPage > 1) {
        currentPage -= 1;
        render();
      }
    });
  }

  if (nextPageBtn) {
    nextPageBtn.addEventListener("click", () => {
      const totalCount = getMatchingCards(appliedFilters).length;
      const perPage = Math.max(1, Math.ceil(totalCount / MAX_PAGES));
      const visiblePagesCount = Math.max(1, Math.min(MAX_PAGES, Math.ceil(totalCount / perPage)));
      if (currentPage < visiblePagesCount) {
        currentPage += 1;
        render();
      }
    });
  }

  syncFilterBadge();
  render();
})();




















(() => {
  const root = document.getElementById("zwkRealmsBlock");
  if (!root) return;

  const stageEl = document.getElementById("zwkYtStage");
  const playBtn = document.getElementById("zwkYtPlayBtn");

  if (!stageEl || !playBtn) return;

  playBtn.addEventListener("click", () => {
    const videoId = (stageEl.getAttribute("data-video-id") || "").trim();
    if (!videoId) return;

    const iframe = document.createElement("iframe");
    iframe.className = "zwk-rlm-iframe";
    iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
    iframe.title = "Player do YouTube";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;

    stageEl.innerHTML = "";
    stageEl.appendChild(iframe);
  });
})();