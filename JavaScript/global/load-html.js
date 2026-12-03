/* ============================================================
   ZERA'S CRAFT - ENGINE DE AUTOLOAD UNIVERSAL
   Compatível com Raiz e Sub-pastas (GitHub Pages / Local)
============================================================ */

// [ÁREA DE CONFIGURAÇÃO] - Todos os componentes do site centralizados aqui
const COMPONENTS = [
  {
    placeholderId: "auto-load_footer",
    htmlPath: "../HTML/navigation/footer.html",
    cssPath: "CSS/style.css",
    cssOrder: 10,
    // Extrai o <footer> de dentro de <aside><div>...<footer> e formata a estrutura
    structure: {
      extractSelector: "footer",
      mode: "unwrap", // "unwrap" | "flatten" | "keep-aside"
      cleanEmptyWrappers: true,
      targetClass: "zc-ordered-footer",
      targetAttr: { "data-zc-formatted": "footer" }
    }
  },
  //////////////////////////////////////////
  {
    placeholderId: "auto-load_left-column",
    htmlPath: "../HTML/layout/left-column.html",
    cssPath: "CSS/style.css",
    cssOrder: 20
  },
  {
    placeholderId: "auto-load_right-column",
    htmlPath: "../HTML/layout/right-column.html",
    cssPath: "CSS/style.css",
    cssOrder: 21
  },
  //////////////////////////////////////////
  {
    placeholderId: "auto-load_navigation-desktop",
    htmlPath: "../HTML/navigation/navigation-desktop.html",
    cssPath: "CSS/style.css",
    cssOrder: 5
  },
  {
    placeholderId: "auto-load_navigation-menu",
    htmlPath: "../HTML/navigation/navigation-menu.html",
    cssPath: "CSS/style.css",
    cssOrder: 6
  },
  {
    placeholderId: "auto-load_navigation-mobile",
    htmlPath: "../HTML/navigation/navigation-mobile.html",
    cssPath: "CSS/style.css",
    cssOrder: 7
  },
  //////////////////////////////////////////
  {
    placeholderId: "auto-load_music-player-jukebox",
    htmlPath: "../HTML/home/music-player-jukebox.html",
    cssPath: "CSS/style.css",
    cssOrder: 30
  },
];

/* ========================================================= */

// 1. Detecção Dinâmica da Raiz do Projeto
const getProjectRoot = () => {
  const script =
    document.currentScript ||
    Array.from(document.querySelectorAll("script")).find(
      (s) => s.src && s.src.includes("load-html.js")
    );
  if (script && script.src) {
    return new URL("../", script.src).href;
  }
  return window.location.origin + "/";
};

const ROOT_PATH = getProjectRoot();

/* ========================================================= */

// 2. Injeção Ordenada de CSS (evita duplicar e respeita cssOrder)
function injectCSS(cssRelativePath, order = 50) {
  if (!cssRelativePath) return;
  const fullCssUrl = new URL(cssRelativePath, ROOT_PATH).href;

  let existing = document.querySelector(`link[rel="stylesheet"][href="${fullCssUrl}"]`);
  if (!existing) {
    existing = document.createElement("link");
    existing.rel = "stylesheet";
    existing.href = fullCssUrl;
    existing.dataset.zcCssOrder = String(order);
    document.head.appendChild(existing);
  } else if (!existing.dataset.zcCssOrder || Number(order) < Number(existing.dataset.zcCssOrder)) {
    existing.dataset.zcCssOrder = String(order);
  }

  // Reordena os <link> injetados pelo engine para manter previsibilidade nos estilos
  const managedLinks = Array.from(document.querySelectorAll('link[data-zc-css-order]'));
  managedLinks.sort((a, b) => Number(a.dataset.zcCssOrder) - Number(b.dataset.zcCssOrder));
  managedLinks.forEach((lnk) => document.head.appendChild(lnk));
}

/* ========================================================= */

// 2b. Formatador Automático da Estrutura HTML para Ordenação de CSS
function formatComponentStructure(container, structureConfig) {
  if (!container || !structureConfig) return;

  const {
    extractSelector,
    mode = "unwrap", // "unwrap" = extrai só o elemento alvo; "flatten" = coloca [TITULO, DESCRIÇÃO, FOOTER] em ordem direta
    cleanEmptyWrappers = true,
    targetClass = "",
    targetAttr = {}
  } = structureConfig;

  let extractedNodes = [];

  if (extractSelector) {
    extractedNodes = Array.from(container.querySelectorAll(extractSelector));
  }

  if (mode === "unwrap" && extractedNodes.length > 0) {
    const frag = document.createDocumentFragment();

    extractedNodes.forEach((node) => {
      if (targetClass) {
        targetClass.split(/\s+/).filter(Boolean).forEach((cls) => node.classList.add(cls));
      }
      if (targetAttr && typeof targetAttr === "object") {
        Object.entries(targetAttr).forEach(([k, v]) => node.setAttribute(k, v));
      }
      frag.appendChild(node);
    });

    container.replaceChildren(frag);
    return;
  }

  if (mode === "flatten") {
    // Achata uma árvore aninhada (ex: aside > div > titulo + div(descricao) + footer)
    // em irmãos diretos ordenados para facilitar seletores CSS diretos (`> *`)
    const flatNodes = [];
    const rootAside = container.querySelector("aside");
    const sourceRoot = rootAside || container;

    const collectLeafOrTarget = (el) => {
      if (el.matches && el.matches("footer, header, nav, article, section, h1, h2, h3, h4, p")) {
        flatNodes.push(el);
        return;
      }

      const children = Array.from(el.children || []);
      if (children.length === 0) {
        if ((el.textContent || "").trim() || el.querySelector("img, a, button, input")) {
          flatNodes.push(el);
        }
        return;
      }

      // Se for uma <div> wrapper que contém apenas um bloco de descrição/conteúdo, desce nela
      children.forEach((child) => collectLeafOrTarget(child));
    };

    collectLeafOrTarget(sourceRoot);

    if (flatNodes.length > 0) {
      const orderedFrag = document.createDocumentFragment();
      flatNodes.forEach((node, idx) => {
        node.dataset.zcOrder = String(idx + 1);
        if (targetClass && node.matches("footer")) {
          targetClass.split(/\s+/).filter(Boolean).forEach((cls) => node.classList.add(cls));
        }
        orderedFrag.appendChild(node);
      });

      if (rootAside && cleanEmptyWrappers) {
        rootAside.replaceChildren(orderedFrag);
      } else {
        container.replaceChildren(orderedFrag);
      }
    }
  }
}

/* ========================================================= */

// 3. Carregador Individual de Componente HTML
function loadComponent({ placeholderId, htmlPath, cssPath, cssOrder = 50, structure, onLoaded }) {
  const placeholder = document.getElementById(placeholderId);
  if (!placeholder) return Promise.resolve();

  if (cssPath) injectCSS(cssPath, cssOrder);

  const fullHtmlUrl = new URL(htmlPath, ROOT_PATH).href;

  return fetch(fullHtmlUrl)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status} ao carregar ${fullHtmlUrl}`);
      return res.text();
    })
    .then((html) => {
      // Monta em um fragmento temporário primeiro para formatar a estrutura antes de entrar no DOM final
      const tempWrapper = document.createElement("div");
      tempWrapper.innerHTML = html;

      if (structure) {
        formatComponentStructure(tempWrapper, structure);
      }

      // Extrai scripts antes de mover os nós para o placeholder
      const scripts = Array.from(tempWrapper.querySelectorAll("script"));
      scripts.forEach((s) => s.remove());

      placeholder.replaceChildren(...Array.from(tempWrapper.childNodes));

      // Re-executa scripts internos caso o componente possua algum
      scripts.forEach((oldScript) => {
        const newScript = document.createElement("script");
        Array.from(oldScript.attributes).forEach((attr) =>
          newScript.setAttribute(attr.name, attr.value)
        );
        if (!oldScript.src) {
          newScript.appendChild(document.createTextNode(oldScript.innerHTML));
        }
        placeholder.appendChild(newScript);
      });

      if (typeof onLoaded === "function") {
        onLoaded(placeholder);
      }

      document.dispatchEvent(
        new CustomEvent("zc:componentLoaded", { detail: { placeholderId } })
      );
    })
    .catch((err) => console.error(`[Autoload Error - ${placeholderId}]:`, err));
}

/* ========================================================= */

// 4. Execução do Carregamento Automático de Todos os Componentes
const initAutoload = () => {
  const orderedComponents = [...COMPONENTS].sort(
    (a, b) => (a.cssOrder ?? 50) - (b.cssOrder ?? 50)
  );

  Promise.all(orderedComponents.map((comp) => loadComponent(comp))).then(() => {
    window.zcAllLoaded = true;
    document.dispatchEvent(new CustomEvent("zc:allLoaded"));
  });
};

// Inicialização ao carregar o DOM
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAutoload);
} else {
  initAutoload();
}

/* ========================================================= */

// 5. Gatilho para Tradutores / Scripts Pós-Carregamento
window.zcReady = function (callback) {
  if (typeof callback !== "function") return;
  if (window.zcAllLoaded) {
    callback();
  } else {
    document.addEventListener("zc:allLoaded", callback, { once: true });
  }
};