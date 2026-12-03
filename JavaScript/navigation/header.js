/* ============================================================
   ZERA'S CRAFT - HEADER CONTROLLER + BUILDER MOBILE UNIFICADO
   Controla aberturas, abas, subpainéis e gera o menu mobile
   a partir do mesmo HTML do menu desktop.
============================================================ */

(() => {
  if (window.__zcHeaderInit) return;
  window.__zcHeaderInit = true;

  const lockScroll = () => {
    if (typeof window.lockScroll === "function" && window.lockScroll !== lockScroll) {
      window.lockScroll();
      return;
    }
    document.documentElement.classList.add("z-lock-scroll");
    document.body.classList.add("z-lock-scroll");
  };

  const unlockScroll = () => {
    if (typeof window.unlockScroll === "function" && window.unlockScroll !== unlockScroll) {
      window.unlockScroll();
      return;
    }
    document.documentElement.classList.remove("z-lock-scroll");
    document.body.classList.remove("z-lock-scroll");
  };

  const hasOpenDesktopMenu = () => document.querySelectorAll(".znav-mega-btn.open").length > 0;

  const isMobileMenuOpen = () => {
    const sidebar = document.getElementById("zmobSidebar");
    return Boolean(sidebar && sidebar.classList.contains("active"));
  };

  const syncScrollLock = () => {
    const searchModal = document.getElementById("zSearchModal");
    const hasSearchOpen = Boolean(searchModal && searchModal.classList.contains("active"));

    if (hasOpenDesktopMenu() || isMobileMenuOpen() || hasSearchOpen) {
      lockScroll();
    } else {
      unlockScroll();
    }
  };

  /* ----------------------------------------------------------
     1. DESKTOP MEGA MENU & ABAS
  ---------------------------------------------------------- */
  window.closeAllDesktopMenus = function closeAllDesktopMenus() {
    document.querySelectorAll(".znav-mega-btn.open").forEach((btn) => {
      btn.classList.remove("open");
    });
    syncScrollLock();
  };

  window.openDesktopMenu = function openDesktopMenu(btn) {
    if (!btn) return;
    window.closeAllDesktopMenus();
    btn.classList.add("open");

    const panel = btn.querySelector(".znav-mega-grid");
    if (panel) {
      const tabs = panel.querySelectorAll(".znav-tab");
      const contents = panel.querySelectorAll(".znav-tab-content");
      if (tabs.length > 0 && contents.length > 0) {
        tabs.forEach((tab) => tab.classList.remove("active"));
        contents.forEach((content) => content.classList.remove("active"));
        tabs[0].classList.add("active");
        contents[0].classList.add("active");
      }
    }
    syncScrollLock();
  };

  window.toggleMegaMenu = function toggleMegaMenu(evt) {
    if (!evt) return;
    if (evt.target.closest(".znav-mega-panel") || evt.target.closest(".znav-simple-drop")) {
      return;
    }

    const clickedBtn = evt.currentTarget || evt.target.closest(".znav-mega-btn");
    if (!clickedBtn) return;

    if (clickedBtn.classList.contains("open")) {
      window.closeAllDesktopMenus();
    } else {
      window.openDesktopMenu(clickedBtn);
    }
  };

  window.switchZnavTab = function switchZnavTab(evt, targetId) {
    if (!evt) return;
    evt.preventDefault();
    evt.stopPropagation();

    const trigger = evt.currentTarget || evt.target.closest(".znav-tab");
    const parentGrid = trigger ? trigger.closest(".znav-mega-grid") : null;
    if (!parentGrid || !trigger) return;

    parentGrid.querySelectorAll(".znav-tab").forEach((tab) => tab.classList.remove("active"));
    parentGrid.querySelectorAll(".znav-tab-content").forEach((content) => content.classList.remove("active"));

    trigger.classList.add("active");
    const target = targetId ? parentGrid.querySelector(`#${CSS.escape(targetId)}`) : null;
    if (target) target.classList.add("active");
  };

  /* ----------------------------------------------------------
     2. MOBILE SIDEBAR & SUBPAINÉIS
  ---------------------------------------------------------- */
  let slideResetTimer = null;

  window.openMobileMenu = function openMobileMenu(evt) {
    if (evt && typeof evt.preventDefault === "function") evt.preventDefault();
    if (slideResetTimer) {
      clearTimeout(slideResetTimer);
      slideResetTimer = null;
    }

    window.closeAllDesktopMenus();

    const sidebar = document.getElementById("zmobSidebar");
    const overlay = document.getElementById("zmobOverlay");
    if (sidebar) sidebar.classList.add("active");
    if (overlay) overlay.classList.add("active");

    syncScrollLock();
  };

  window.closeMobileMenu = function closeMobileMenu() {
    const sidebar = document.getElementById("zmobSidebar");
    const overlay = document.getElementById("zmobOverlay");
    if (sidebar) sidebar.classList.remove("active");
    if (overlay) overlay.classList.remove("active");

    syncScrollLock();

    if (slideResetTimer) clearTimeout(slideResetTimer);
    slideResetTimer = setTimeout(() => {
      window.slideBack();
      slideResetTimer = null;
    }, 300);
  };

  window.toggleMobileMenu = function toggleMobileMenu(evt) {
    if (evt && typeof evt.preventDefault === "function") evt.preventDefault();
    if (isMobileMenuOpen()) window.closeMobileMenu();
    else window.openMobileMenu(evt);
  };

  window.slideMobile = function slideMobile(panelId) {
    if (!panelId) return;
    const mainPanel = document.getElementById("zpanel-main");
    const targetPanel = document.getElementById(panelId);

    document.querySelectorAll(".zpanel-sub.active").forEach((panel) => {
      if (panel !== targetPanel) panel.classList.remove("active");
    });

    if (mainPanel) mainPanel.classList.add("slide-left");
    if (targetPanel) targetPanel.classList.add("active");
  };

  window.slideBack = function slideBack() {
    const mainPanel = document.getElementById("zpanel-main");
    if (mainPanel) mainPanel.classList.remove("slide-left");
    document.querySelectorAll(".zpanel-sub").forEach((panel) => panel.classList.remove("active"));
  };

  /* ----------------------------------------------------------
     3. MONTAGEM DO MENU MOBILE A PARTIR DO DOM DESKTOP
  ---------------------------------------------------------- */
  const buildMobileFromDesktop = () => {
    const sliderWrapper = document.getElementById("zmobSliderWrapper");
    const desktopMenu = document.getElementById("znavDesktopMenu");
    const externalList = document.getElementById("znavExternalList");
    const discordLink = document.querySelector("[data-znav-discord]");
    if (!sliderWrapper || !desktopMenu) return;

    const sections = Array.from(desktopMenu.querySelectorAll(":scope > .znav-mega-btn"));
    const discordHref = discordLink ? discordLink.getAttribute("href") : "#";

    const mainPanel = document.createElement("div");
    mainPanel.className = "zmob-panel";
    mainPanel.id = "zpanel-main";

    const mainUl = document.createElement("ul");
    mainUl.className = "zmob-list";

    const subPanelsHtml = [];

    sections.forEach((secLi) => {
      const secKey = secLi.getAttribute("data-znav-section") || "secao";
      const secTitle = secLi.getAttribute("data-znav-title") || "SEÇÃO";
      const panelId = `zpanel-${secKey}`;

      const li = document.createElement("li");
      li.onclick = () => window.slideMobile(panelId);
      li.innerHTML = `<span>${secTitle}</span><i class="fas fa-chevron-right"></i>`;
      mainUl.appendChild(li);

      const tabs = Array.from(secLi.querySelectorAll(".znav-tab"));
      const contents = Array.from(secLi.querySelectorAll(".znav-tab-content"));

      const itemsHtml = tabs.map((tab, idx) => {
        const labelEl = tab.querySelector("span");
        const titleText = labelEl ? labelEl.textContent.trim() : `Item ${idx + 1}`;
        const fxClass = tab.getAttribute("data-fx") || "";
        const imgSrc = tab.getAttribute("data-img") || "assets/images/geral/banner-fundo.gif";
        const descText = tab.getAttribute("data-desc") || "";

        let targetHref = "#";
        if (contents[idx]) {
          const firstLink = contents[idx].querySelector(".znav-col-right a[href]");
          if (firstLink && firstLink.getAttribute("href")) {
            targetHref = firstLink.getAttribute("href");
          }
        }

        const particlesDiv = fxClass ? '<div class="znav-particles-layer"></div>' : "";
        const safeHref = targetHref.replace(/"/g, "&quot;");
        const safeImg = imgSrc.replace(/"/g, "&quot;");

        return `
          <li>
            <a href="${safeHref}" class="${fxClass}">
              ${particlesDiv}
              <img src="${safeImg}" alt="${titleText}">
              <div class="zmob-item-info">
                <span class="zmob-item-title">${titleText}</span>
                <span class="zmob-item-desc">${descText}</span>
              </div>
              <i class="fas fa-chevron-right zmob-item-icon"></i>
            </a>
          </li>
        `;
      }).join("");

      subPanelsHtml.push(`
        <div class="zmob-panel zpanel-sub" id="${panelId}">
          <button type="button" class="zmob-back-btn" onclick="slideBack()">
            <i class="fas fa-chevron-left"></i> VOLTAR
          </button>
          <h2 class="zmob-title">${secTitle}</h2>
          <ul class="zmob-item-list">
            ${itemsHtml}
          </ul>
          <div class="zmob-green-line"></div>
          <ul class="zmob-list-small">
            <li><a href="#downloads" class="zmob-link-accent">Ir para Downloads</a></li>
            <li><a href="#resgatar">Resgatar código de presente</a></li>
          </ul>
        </div>
      `);
    });

    const groupHeader = document.createElement("li");
    groupHeader.className = "zmob-group-header";
    groupHeader.innerHTML = `<span>SUPORTE</span>`;
    mainUl.appendChild(groupHeader);

    const searchLi = document.createElement("li");
    searchLi.onclick = () => {
      if (typeof window.openSearch === "function") window.openSearch();
      if (typeof window.closeMobileMenu === "function") window.closeMobileMenu();
    };
    searchLi.innerHTML = `<div class="zmob-flex-align"><i class="fas fa-search zmob-ic"></i><span>PESQUISAR</span></div><i class="fas fa-chevron-right"></i>`;
    mainUl.appendChild(searchLi);

    const extLi = document.createElement("li");
    extLi.onclick = () => window.slideMobile("zpanel-links");
    extLi.innerHTML = `<div class="zmob-flex-align"><i class="fas fa-external-link-alt zmob-ic"></i><span>LINKS EXTERNOS</span></div><i class="fas fa-chevron-right"></i>`;
    mainUl.appendChild(extLi);

    const discLi = document.createElement("li");
    discLi.innerHTML = `<a href="${discordHref}" target="_blank" rel="noopener"><div class="zmob-flex-align"><i class="fab fa-discord zmob-ic"></i><span>NOSSO DISCORD</span></div><i class="fas fa-chevron-right"></i></a>`;
    mainUl.appendChild(discLi);

    const extLinks = externalList ? Array.from(externalList.querySelectorAll("a")) : [];
    const extItemsHtml = extLinks.map((a) => {
      const href = a.getAttribute("href") || "#";
      const text = a.textContent.trim();
      return `<li class="zmob-list-links"><a href="${href}"><span>${text}</span><i class="fas fa-chevron-right"></i></a></li>`;
    }).join("");

    subPanelsHtml.push(`
      <div class="zmob-panel zpanel-sub" id="zpanel-links">
        <button type="button" class="zmob-back-btn" onclick="slideBack()">
          <i class="fas fa-chevron-left"></i> VOLTAR
        </button>
        <h2 class="zmob-title">LINKS EXTERNOS</h2>
        <ul class="zmob-list">
          ${extItemsHtml}
        </ul>
      </div>
    `);

    mainPanel.appendChild(mainUl);
    sliderWrapper.innerHTML = "";
    sliderWrapper.appendChild(mainPanel);
    sliderWrapper.insertAdjacentHTML("beforeend", subPanelsHtml.join(""));
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildMobileFromDesktop);
  } else {
    buildMobileFromDesktop();
  }

  /* ----------------------------------------------------------
     4. FECHAMENTO GLOBAL (FORA / OVERLAY / ESC)
  ---------------------------------------------------------- */
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".znav-mega-btn") && hasOpenDesktopMenu()) {
      window.closeAllDesktopMenus();
    }

    if (e.target.id === "zmobOverlay" || e.target.closest("#zmobOverlay")) {
      window.closeMobileMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" || e.keyCode === 27) {
      if (hasOpenDesktopMenu()) window.closeAllDesktopMenus();
      if (isMobileMenuOpen()) window.closeMobileMenu();
    }
  });
})();