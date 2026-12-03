(function () {
  const root = document.getElementById('zwkBannerShowcase');
  if (!root) return;

  const heroImg = document.getElementById('zwkBanHeroImg');
  const titleEl = document.getElementById('zwkBanTitle');
  const descEl = document.getElementById('zwkBanDesc');
  const descScrollEl = root.querySelector('.zwk-ban-desc-scroll');
  const ctaEl = document.getElementById('zwkBanCta');
  const cards = Array.from(root.querySelectorAll('.zwk-ban-thumb-card'));

  if (!cards.length) return;

  function activateCard(card) {
    if (!card) return;

    cards.forEach((c) => {
      const active = c === card;
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-selected', String(active));
    });

    if (heroImg && card.dataset.heroImg) {
      heroImg.classList.add('is-fading');
      window.setTimeout(() => {
        heroImg.src = card.dataset.heroImg;
        heroImg.alt = card.dataset.title || 'Banner principal';
        heroImg.classList.remove('is-fading');
      }, 90);
    }

    if (titleEl && card.dataset.title) {
      titleEl.textContent = card.dataset.title;
    }

    if (descEl && card.dataset.desc) {
      descEl.textContent = card.dataset.desc;
      if (descScrollEl) descScrollEl.scrollTop = 0;
    }

    if (ctaEl) {
      if (card.dataset.ctaHref) ctaEl.href = card.dataset.ctaHref;
      const span = ctaEl.querySelector('span');
      if (span && card.dataset.ctaLabel) {
        span.textContent = card.dataset.ctaLabel;
      }
    }
  }

  cards.forEach((card) => {
    card.addEventListener('click', () => activateCard(card));
  });
})();















































(function () {
  const showcase = document.getElementById('sistemas-exclusivos');
  if (!showcase) return;

  const thumbEl = document.getElementById('zcSystemThumb');
  const titleEl = document.getElementById('zcSystemCaptionTitle');
  const descEl = document.getElementById('zcSystemCaptionDesc');
  const buttons = Array.from(showcase.querySelectorAll('.zc-system-btn'));

  const systemsData = {
    guildas: {
      src: 'https://minecraft.wiki/images/Emerald_JE3_BE3.png',
      alt: 'Destaque do Sistema de Guildas',
      title: 'SISTEMA DE GUILDAS',
      desc: 'Crie o teu clã, recruta amigos, desbloqueia vantagens coletivas e domina territórios no servidor.'
    },
    economia: {
      src: 'https://minecraft.wiki/images/Gold_Ingot_JE3_BE2.png',
      alt: 'Destaque da Economia Dinâmica',
      title: 'ECONOMIA DINÂMICA',
      desc: 'O mercado é controlado 100% pelos jogadores de forma estratégica, com trocas, leilões e oferta e procura.'
    },
    bosses: {
      src: 'https://minecraft.wiki/images/Diamond_Sword_JE3_BE3.png',
      alt: 'Destaque dos Bosses Épicos',
      title: 'BOSSES ÉPICOS',
      desc: 'Enfrenta chefes customizados em masmorras sombrias com mecânicas próprias e loots raros.'
    },
    habilidades: {
      src: 'https://minecraft.wiki/images/Enchanted_Book.gif',
      alt: 'Destaque das Habilidades RPG',
      title: 'HABILIDADES RPG',
      desc: 'Evolui mineração, combate e perícias para tornar o teu personagem único ao longo da jornada.'
    }
  };

  function selectSystem(key) {
    const data = systemsData[key];
    if (!data) return;

    buttons.forEach((btn) => {
      const isMatch = btn.dataset.system === key;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    if (thumbEl) {
      thumbEl.src = data.src;
      thumbEl.alt = data.alt;
    }
    if (titleEl) titleEl.textContent = data.title;
    if (descEl) descEl.textContent = data.desc;
  }

  buttons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      selectSystem(btn.dataset.system);
    });

    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        const next = buttons[(idx + 1) % buttons.length];
        next.focus();
        selectSystem(next.dataset.system);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = buttons[(idx - 1 + buttons.length) % buttons.length];
        prev.focus();
        selectSystem(prev.dataset.system);
      }
    });
  });
})();



































(function () {
  const root = document.getElementById('detalhes-servidor');
  if (!root) return;

  // 1. Troca de Abas (Detalhes, Recursos, Requisitos)
  const tabButtons = Array.from(root.querySelectorAll('.zc-tab-btn'));
  const tabPanels = Array.from(root.querySelectorAll('.zc-tab-panel'));

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.tab;

      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      tabPanels.forEach((panel) => {
        const isMatch = panel.id === targetId;
        panel.classList.toggle('is-active', isMatch);
        panel.hidden = !isMatch;
      });
    });
  });

  // 2. Galeria Multi-Imagens + Botão Próxima Imagem
  const mainImg = document.getElementById('zcGalleryMainImg');
  const captionEl = document.getElementById('zcGalleryCaption');
  const nextBtn = document.getElementById('zcGalleryNextBtn');
  const thumbs = Array.from(root.querySelectorAll('.zc-thumb-item'));
  let currentIndex = 0;

  function setSlide(index) {
    if (!thumbs.length) return;
    currentIndex = (index + thumbs.length) % thumbs.length;
    const activeThumb = thumbs[currentIndex];

    thumbs.forEach((t, i) => t.classList.toggle('is-active', i === currentIndex));

    if (mainImg && activeThumb.dataset.src) {
      mainImg.src = activeThumb.dataset.src;
      const thumbImg = activeThumb.querySelector('img');
      if (thumbImg) mainImg.alt = thumbImg.alt;
    }

    if (captionEl && activeThumb.dataset.caption) {
      captionEl.textContent = activeThumb.dataset.caption;
    }
  }

  thumbs.forEach((thumb, idx) => {
    thumb.addEventListener('click', () => setSlide(idx));
  });

  if (nextBtn) {
    nextBtn.addEventListener('click', () => setSlide(currentIndex + 1));
  }

  // 3. Mostrar mais / Mostrar menos na Descrição
  const toggleBtn = document.getElementById('zcDescToggleBtn');
  const descBody = document.getElementById('zcDescBody');

  if (toggleBtn && descBody) {
    toggleBtn.addEventListener('click', () => {
      const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      const nextState = !expanded;

      toggleBtn.setAttribute('aria-expanded', String(nextState));
      descBody.classList.toggle('is-collapsed', !nextState);
      const label = toggleBtn.querySelector('span');
      if (label) label.textContent = nextState ? 'Mostrar menos' : 'Mostrar mais';
    });
  }
})();






















(function () {
  const carousel = document.getElementById('galeria-multi-seletor');
  if (!carousel) return;

  const mainImg = document.getElementById('zcCarouselMainImg');
  const captionEl = document.getElementById('zcCarouselCaption');
  const prevBtn = document.getElementById('zcCarouselPrev');
  const nextBtn = document.getElementById('zcCarouselNext');
  const thumbs = Array.from(carousel.querySelectorAll('.zc-carousel-thumb'));
  let activeIndex = 0;

  function goToSlide(index) {
    if (!thumbs.length) return;
    activeIndex = (index + thumbs.length) % thumbs.length;
    const current = thumbs[activeIndex];

    thumbs.forEach((btn, idx) => {
      const selected = idx === activeIndex;
      btn.classList.toggle('is-active', selected);
      btn.setAttribute('aria-selected', String(selected));
    });

    if (mainImg && current.dataset.src) {
      mainImg.src = current.dataset.src;
      const thumbImg = current.querySelector('img');
      if (thumbImg) mainImg.alt = thumbImg.alt;
    }

    if (captionEl && current.dataset.caption) {
      captionEl.textContent = current.dataset.caption;
    }

    current.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
  }

  thumbs.forEach((btn, idx) => {
    btn.addEventListener('click', () => goToSlide(idx));
  });

  if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(activeIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(activeIndex + 1));
})();
























(function () {
  const section = document.getElementById('modos-de-jogo');
  if (!section) return;

  const triggers = Array.from(section.querySelectorAll('.zc-mode-acc-trigger'));

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const nextState = !expanded;
      const panel = btn.nextElementSibling;

      btn.setAttribute('aria-expanded', String(nextState));
      if (panel) {
        panel.hidden = !nextState;
      }
    });
  });
})();







































(function () {
  const container = document.getElementById('demo-tooltips');
  if (!container) return;

  // Suporte a toque/clique em telas sensíveis ao toque (sem quebrar hover no desktop)
  const items = Array.from(container.querySelectorAll('[data-tip]'));

  items.forEach((el) => {
    el.addEventListener('click', (e) => {
      if (window.matchMedia('(hover: none)').matches) {
        e.preventDefault();
        const wasOpen = el.classList.contains('is-open');
        items.forEach((other) => other.classList.remove('is-open'));
        if (!wasOpen) el.classList.add('is-open');
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-tip]')) {
      items.forEach((el) => el.classList.remove('is-open'));
    }
  });
})();














(function () {
  const box = document.getElementById('ui-alerts-breadcrumb');
  if (!box) return;

  box.querySelectorAll('.zc-alert-close').forEach((btn) => {
    btn.addEventListener('click', () => {
      const alertEl = btn.closest('.zc-alert');
      if (alertEl) alertEl.remove();
    });
  });
})();






























(function () {
  const toggleBtn = document.getElementById('zcLinksToggle');
  const menu = document.getElementById('zcLinksMenu');
  if (!toggleBtn || !menu) return;

  function setMenuState(open) {
    toggleBtn.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setMenuState(!isOpen);
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.zc-dropdown-wrap')) {
      setMenuState(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setMenuState(false);
    }
  });
})();
































(function () {
  const section = document.getElementById('zwkLatestNews');
  if (!section) return;

  const subCards = Array.from(section.querySelectorAll('.zwk-ln-sub-card'));
  subCards.forEach((card) => {
    card.addEventListener('keydown', (e) => {
      if (e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });
})();





























(function () {
  const goalRoot = document.getElementById('zwkDiscordGoal');
  if (!goalRoot) return;

  const titleEl = document.getElementById('zwkDgoalTitle');
  const subEl = document.getElementById('zwkDgoalSub');
  const inviteTagEl = document.getElementById('zwkDgoalInviteTag');
  const guildImgEl = document.getElementById('zwkDgoalGuildImg');
  const fallbackIconEl = document.getElementById('zwkDgoalFallbackIcon');
  const guildNameEl = document.getElementById('zwkDgoalGuildName');
  const guildIdEl = document.getElementById('zwkDgoalGuildId');
  const boostTierEl = document.getElementById('zwkDgoalBoostTier');
  const exactPctEl = document.getElementById('zwkDgoalExactPct');
  const currentEl = document.getElementById('zwkDgoalCurrent');
  const onlineEl = document.getElementById('zwkDgoalOnline');
  const targetEl = document.getElementById('zwkDgoalTarget');
  const pctLabelEl = document.getElementById('zwkDgoalPctLabel');
  const rawPctEl = document.getElementById('zwkDgoalRawPct');
  const barFillEl = document.getElementById('zwkDgoalBarFill');
  const progressBarEl = document.getElementById('zwkDgoalProgressBar');
  const footerNoteEl = document.getElementById('zwkDgoalFooterNote');
  const ctaEl = document.getElementById('zwkDgoalCta');

  const decimals = Math.min(4, Math.max(0, Number(goalRoot.dataset.decimals ?? 1)));

  function formatPct(value) {
    return `${Number(value).toFixed(decimals)}%`;
  }

  function extractInviteCode(rawInvite) {
    if (!rawInvite) return '';
    const trimmed = String(rawInvite).trim();
    const match = trimmed.match(/(?:discord\.gg\/|discord\.com\/invite\/|discordapp\.com\/invite\/)?([a-zA-Z0-9-]+)(?:[/?#].*)?$/);
    return match ? match[1] : '';
  }

  function formatBoostTier(tier) {
    const n = Number(tier ?? 0);
    if (n <= 0) return 'Sem Nível (Nível 0)';
    return `Nível ${n}`;
  }

  function renderProgress(currentMembers, onlineMembers, targetMembers) {
    const safeCurrent = Math.max(0, Number(currentMembers || 0));
    const safeOnline = Math.max(0, Number(onlineMembers || 0));
    const safeTarget = Math.max(1, Number(targetMembers || 100));

    if (currentEl) currentEl.textContent = safeCurrent.toLocaleString('pt-BR');
    if (onlineEl) onlineEl.textContent = safeOnline.toLocaleString('pt-BR');
    if (targetEl) targetEl.textContent = safeTarget.toLocaleString('pt-BR');

    const rawPercent = (safeCurrent / safeTarget) * 100;
    const preciseStr = formatPct(rawPercent);
    const barWidth = Math.min(100, Math.max(0, rawPercent));

    let displayText = preciseStr;
    let extraText = 'Em andamento';

    if (rawPercent > 100) {
      const extraCycles = Math.max(1, Math.floor((rawPercent - 100) / 100) + 1);
      displayText = `100% +${extraCycles}`;
      extraText = `${preciseStr} exatos da meta`;
    } else if (rawPercent === 100) {
      displayText = '100%';
      extraText = 'Meta exata atingida';
    } else {
      const remaining = Math.max(0, 100 - rawPercent);
      extraText = `Faltam ${formatPct(remaining)} para a meta`;
    }

    if (exactPctEl) exactPctEl.textContent = preciseStr;
    if (pctLabelEl) pctLabelEl.textContent = displayText;
    if (rawPctEl) rawPctEl.textContent = extraText;
    if (progressBarEl) progressBarEl.setAttribute('aria-valuenow', String(Number(barWidth.toFixed(decimals))));

    requestAnimationFrame(() => {
      if (barFillEl) {
        barFillEl.style.width = `${barWidth}%`;
      }
    });
  }

  async function loadDiscordInvite() {
    const inviteInput = goalRoot.dataset.invite || '';
    const targetMembers = Math.max(1, Number(goalRoot.dataset.target || 100));
    const inviteCode = extractInviteCode(inviteInput);

    if (inviteTagEl) {
      inviteTagEl.textContent = inviteCode ? `INVITE: ${inviteCode}` : 'INVITE: INVÁLIDO';
    }

    if (ctaEl && inviteInput) {
      ctaEl.href = inviteInput.startsWith('http')
        ? inviteInput
        : `https://discord.gg/${inviteCode}`;
    }

    if (!inviteCode) {
      if (titleEl) titleEl.textContent = 'CONVITE NÃO CONFIGURADO';
      if (subEl) subEl.textContent = 'Informe uma URL de convite válida em data-invite.';
      renderProgress(0, 0, targetMembers);
      return;
    }

    try {
      const response = await fetch(
        `https://discord.com/api/v10/invites/${encodeURIComponent(inviteCode)}?with_counts=true`,
        { cache: 'no-store' }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const guild = data && data.guild ? data.guild : {};
      const guildName = guild.name || 'SERVIDOR DISCORD';
      const guildId = guild.id || '---';
      const guildIcon = guild.icon || '';
      const guildDescription = guild.description || '';
      const boostTier = formatBoostTier(guild.premium_tier);
      const totalMembers = Number(data.approximate_member_count ?? 0);
      const onlineMembers = Number(data.approximate_presence_count ?? 0);

      if (titleEl) titleEl.textContent = guildName;
      if (guildNameEl) guildNameEl.textContent = guildName;
      if (guildIdEl) guildIdEl.textContent = guildId;
      if (boostTierEl) boostTierEl.textContent = boostTier;

      if (subEl) {
        subEl.textContent = guildDescription
          ? guildDescription
          : `Meta coletiva de membros para o servidor ${guildName}.`;
      }

      if (guildId && guildIcon && guildImgEl) {
        const ext = guildIcon.startsWith('a_') ? 'gif' : 'png';
        guildImgEl.src = `https://cdn.discordapp.com/icons/${guildId}/${guildIcon}.${ext}?size=128`;
        guildImgEl.alt = `Ícone de ${guildName}`;
        guildImgEl.style.display = 'block';
        if (fallbackIconEl) fallbackIconEl.style.display = 'none';
      } else {
        if (guildImgEl) guildImgEl.style.display = 'none';
        if (fallbackIconEl) fallbackIconEl.style.display = 'inline-block';
      }

      if (footerNoteEl) {
        footerNoteEl.innerHTML = `<i class="fas fa-check-circle" aria-hidden="true"></i><span>Servidor <strong>${guildName}</strong> carregado via convite <strong>${inviteCode}</strong>.</span>`;
      }

      renderProgress(totalMembers, onlineMembers, targetMembers);
    } catch (err) {
      if (titleEl) titleEl.textContent = 'SERVIDOR INDISPONÍVEL';
      if (subEl) subEl.textContent = 'Não foi possível carregar os dados do convite no momento.';
      if (guildNameEl) guildNameEl.textContent = 'Erro na consulta';
      if (guildIdEl) guildIdEl.textContent = '---';
      if (boostTierEl) boostTierEl.textContent = '---';
      if (footerNoteEl) {
        footerNoteEl.innerHTML = `<i class="fas fa-exclamation-triangle" aria-hidden="true"></i><span>Verifique se o link de convite é válido e não expirou.</span>`;
      }
      renderProgress(0, 0, targetMembers);
    }
  }

  loadDiscordInvite();
})();


























(function () {
  const root = document.getElementById('zwkSimpleTabs');
  if (!root) return;

  const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));

  function activateTab(targetTab) {
    if (!targetTab) return;

    tabs.forEach((tab) => {
      const isSelected = tab === targetTab;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
    });

    const targetPanelId = targetTab.getAttribute('aria-controls');
    panels.forEach((panel) => {
      const isMatch = panel.id === targetPanelId;
      panel.classList.toggle('is-active', isMatch);
      panel.hidden = !isMatch;
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => activateTab(tab));
  });
})();





















(function () {
  const root = document.getElementById('zwkMarketplaceAddons');
  if (!root) return;

  const track = document.getElementById('zwkMktTrack');
  const prevBtn = document.getElementById('zwkMktPrev');
  const nextBtn = document.getElementById('zwkMktNext');
  if (!track) return;

  let isAnimating = false;

  function bindCardSelection() {
    const allCards = Array.from(track.querySelectorAll('.zwk-mkt-card'));
    allCards.forEach((card) => {
      if (card.dataset.zwkBound) return;
      card.dataset.zwkBound = '1';
      card.addEventListener('click', () => {
        track.querySelectorAll('.zwk-mkt-card').forEach((c) => c.classList.remove('is-selected'));
        card.classList.add('is-selected');
      });
    });
  }

  function getStepSize() {
    const firstCard = track.querySelector('.zwk-mkt-card');
    if (!firstCard) return 0;
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || '16') || 16;
    return firstCard.getBoundingClientRect().width + gap;
  }

  function slideNext() {
    if (isAnimating || track.children.length < 2) return;
    const step = getStepSize();
    if (!step) return;

    isAnimating = true;
    track.classList.remove('is-instant');
    track.style.transform = `translate3d(-${step}px, 0, 0)`;

    const onEnd = () => {
      track.removeEventListener('transitionend', onEnd);
      track.classList.add('is-instant');
      track.appendChild(track.firstElementChild);
      track.style.transform = 'translate3d(0, 0, 0)';
      void track.offsetWidth;
      track.classList.remove('is-instant');
      isAnimating = false;
    };

    track.addEventListener('transitionend', onEnd);
  }

  function slidePrev() {
    if (isAnimating || track.children.length < 2) return;
    const step = getStepSize();
    if (!step) return;

    isAnimating = true;
    track.classList.add('is-instant');
    track.insertBefore(track.lastElementChild, track.firstElementChild);
    track.style.transform = `translate3d(-${step}px, 0, 0)`;
    void track.offsetWidth;

    requestAnimationFrame(() => {
      track.classList.remove('is-instant');
      track.style.transform = 'translate3d(0, 0, 0)';
    });

    const onEnd = () => {
      track.removeEventListener('transitionend', onEnd);
      isAnimating = false;
    };

    track.addEventListener('transitionend', onEnd);
  }

  bindCardSelection();

  if (nextBtn) nextBtn.addEventListener('click', slideNext);
  if (prevBtn) prevBtn.addEventListener('click', slidePrev);
})();






























(function () {
  const root = document.getElementById('zwkRealmsCompare');
  if (!root) return;

  const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));
  const tooltip = document.getElementById('zwkRlmTooltip');
  const qmarks = Array.from(root.querySelectorAll('.zwk-rlm-qmark'));

  let activeTrigger = null;

  function hideTooltip() {
    if (!tooltip) return;
    tooltip.classList.remove('is-visible');
    tooltip.setAttribute('aria-hidden', 'true');
    if (activeTrigger) {
      activeTrigger.classList.remove('is-open');
      activeTrigger = null;
    }
  }

  function positionTooltip(trigger) {
    if (!tooltip || !trigger) return;
    const rect = trigger.getBoundingClientRect();
    const tipRect = tooltip.getBoundingClientRect();
    const gap = 8;

    let left = rect.left + rect.width / 2 - tipRect.width / 2;
    const minLeft = 10;
    const maxLeft = window.innerWidth - tipRect.width - 10;
    if (left < minLeft) left = minLeft;
    if (left > maxLeft) left = Math.max(minLeft, maxLeft);

    let top = rect.top - tipRect.height - gap;
    if (top < 10) {
      top = rect.bottom + gap;
    }

    tooltip.style.left = `${Math.round(left)}px`;
    tooltip.style.top = `${Math.round(top)}px`;
  }

  function showTooltip(trigger) {
    if (!tooltip || !trigger) return;
    const text = trigger.getAttribute('data-tooltip');
    if (!text) return;

    if (activeTrigger && activeTrigger !== trigger) {
      activeTrigger.classList.remove('is-open');
    }

    activeTrigger = trigger;
    trigger.classList.add('is-open');
    tooltip.textContent = text;
    tooltip.setAttribute('aria-hidden', 'false');
    tooltip.classList.add('is-visible');
    positionTooltip(trigger);
  }

  function activateTab(targetTab) {
    if (!targetTab) return;
    hideTooltip();

    tabs.forEach((tab) => {
      const selected = tab === targetTab;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
    });

    const targetId = targetTab.getAttribute('aria-controls');
    panels.forEach((panel) => {
      const match = panel.id === targetId;
      panel.classList.toggle('is-active', match);
      panel.hidden = !match;
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => activateTab(tab));
  });

  qmarks.forEach((btn) => {
    btn.addEventListener('mouseenter', () => showTooltip(btn));
    btn.addEventListener('focus', () => showTooltip(btn));
    btn.addEventListener('mouseleave', hideTooltip);
    btn.addEventListener('blur', hideTooltip);
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (activeTrigger === btn && tooltip.classList.contains('is-visible')) {
        hideTooltip();
      } else {
        showTooltip(btn);
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest || !e.target.closest('.zwk-rlm-qmark')) {
      hideTooltip();
    }
  });

  window.addEventListener('scroll', () => {
    if (activeTrigger && tooltip && tooltip.classList.contains('is-visible')) {
      positionTooltip(activeTrigger);
    }
  }, { passive: true });

  window.addEventListener('resize', () => {
    if (activeTrigger && tooltip && tooltip.classList.contains('is-visible')) {
      positionTooltip(activeTrigger);
    }
  });
})();























(function () {
  const root = document.getElementById('zwkTrialSupport');
  if (!root) return;

  const searchInput = document.getElementById('zwkSupportSearch');
  const clearBtn = document.getElementById('zwkSupportClear');
  const emptyMsg = document.getElementById('zwkSupportEmpty');
  const blocks = Array.from(root.querySelectorAll('.zwk-sup-block'));
  const items = Array.from(root.querySelectorAll('.zwk-sup-acc-item'));
  const triggers = Array.from(root.querySelectorAll('.zwk-sup-acc-trigger'));

  function setExpanded(trigger, expand) {
    const item = trigger.closest('.zwk-sup-acc-item');
    const panel = item ? item.querySelector('.zwk-sup-acc-panel') : null;
    trigger.setAttribute('aria-expanded', String(expand));
    if (panel) {
      panel.hidden = !expand;
    }
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      setExpanded(trigger, !isOpen);
    });
  });

  function filterArticles(query) {
    const normalized = query
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();

    let totalVisible = 0;

    items.forEach((item) => {
      const rawText = (item.getAttribute('data-searchable') || '') + ' ' + item.textContent;
      const cleanText = rawText
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

      const matches = !normalized || cleanText.includes(normalized);
      item.hidden = !matches;

      if (matches) {
        totalVisible += 1;
        if (normalized) {
          const trigger = item.querySelector('.zwk-sup-acc-trigger');
          if (trigger) setExpanded(trigger, true);
        }
      }
    });

    blocks.forEach((block) => {
      const visibleInBlock = block.querySelectorAll('.zwk-sup-acc-item:not([hidden])').length;
      block.hidden = visibleInBlock === 0;
    });

    if (emptyMsg) {
      emptyMsg.hidden = totalVisible > 0;
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      filterArticles(e.target.value);
    });
  }

  if (clearBtn && searchInput) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      filterArticles('');
      searchInput.focus();
    });
  }
})();