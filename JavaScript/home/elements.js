(() => {
  /* ----------------------------------------------------------
     1. ABAS DE GUIA (.guide-tab-btn -> .guide-panel)
     ---------------------------------------------------------- */
  const guideBoxes = Array.from(document.querySelectorAll(".guide-box"));

  guideBoxes.forEach((box) => {
    const buttons = Array.from(box.querySelectorAll(".guide-tab-btn"));
    const panels = Array.from(box.querySelectorAll(".guide-panel"));

    if (buttons.length === 0 || panels.length === 0) return;

    function activateTab(targetId) {
      buttons.forEach((btn) => {
        const isMatch = btn.getAttribute("data-tab") === targetId;
        btn.classList.toggle("active", isMatch);
        btn.setAttribute("aria-selected", String(isMatch));
      });

      panels.forEach((panel) => {
        panel.classList.toggle("active", panel.id === targetId);
      });
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-tab");
        if (targetId) activateTab(targetId);
      });
    });

    const initiallyActive =
      buttons.find((btn) => btn.classList.contains("active")) || buttons[0];
    const initialTarget = initiallyActive.getAttribute("data-tab");
    if (initialTarget) activateTab(initialTarget);
  });

  /* ----------------------------------------------------------
     2. ACORDEÕES (.acc-item / .acc-trigger)
     ---------------------------------------------------------- */
  const accTriggers = Array.from(document.querySelectorAll(".acc-trigger"));

  accTriggers.forEach((trigger) => {
    // Evita duplicar toggle caso o HTML já tenha onclick inline
    if (trigger.hasAttribute("onclick")) {
      trigger.removeAttribute("onclick");
    }

    trigger.addEventListener("click", () => {
      const item = trigger.closest(".acc-item");
      if (!item) return;
      const isOpen = item.classList.toggle("active");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });

  /* ----------------------------------------------------------
     3. CONTADORES NUMÉRICOS (.count-me e .counter)
     ---------------------------------------------------------- */
  function animateNumber(el) {
    if (el.getAttribute("data-counted") === "true") return;
    el.setAttribute("data-counted", "true");

    const rawTarget = (el.getAttribute("data-target") || el.textContent || "0")
      .replace(",", ".")
      .trim();
    const targetVal = parseFloat(rawTarget);
    if (Number.isNaN(targetVal)) return;

    const unit = (el.getAttribute("data-unit") || "").trim();
    const decimals = rawTarget.includes(".")
      ? rawTarget.split(".")[1].length
      : 0;

    const duration = 650;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = targetVal * eased;

      const formatted =
        decimals > 0
          ? current.toFixed(decimals)
          : Math.round(current).toLocaleString("pt-PT");

      el.textContent = unit ? `${formatted} ${unit}` : formatted;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        const finalFormatted =
          decimals > 0
            ? targetVal.toFixed(decimals)
            : Math.round(targetVal).toLocaleString("pt-PT");
        el.textContent = unit ? `${finalFormatted} ${unit}` : finalFormatted;
      }
    }

    requestAnimationFrame(step);
  }

  const counters = Array.from(document.querySelectorAll(".count-me"));
  if (counters.length > 0) {
    if ("IntersectionObserver" in window) {
      const counterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateNumber(entry.target);
              counterObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      counters.forEach((c) => counterObserver.observe(c));
    } else {
      counters.forEach(animateNumber);
    }
  }

  /* ----------------------------------------------------------
     4. LIMPEZA DE LINKS PLACEHOLDER ("LINK" / "hhttps://")
     ---------------------------------------------------------- */
  const actionLinks = Array.from(document.querySelectorAll(".dl-link, .guide-link"));

  actionLinks.forEach((link) => {
    let href = (link.getAttribute("href") || "").trim();

    if (href.toLowerCase().startsWith("hhttps://")) {
      href = "https://" + href.slice(8);
      link.setAttribute("href", href);
    }

    if (!href || href.toUpperCase() === "LINK" || href === "#") {
      link.classList.add("is-disabled");
      link.setAttribute("aria-disabled", "true");
      link.addEventListener("click", (event) => {
        event.preventDefault();
      });
    }
  });
})();