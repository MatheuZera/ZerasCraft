/* ============================================================
   ZERA'S CRAFT - JUKEBOX PLAYER (BORDA REAL + TRANSIÇÕES + 3 CORES)
   ============================================================ */

(function () {
  const DEFAULT_PNG = "assets/images/geral/jukebox.webp";

  const PLAYLIST_FOLDERS = [
    { folder: "_", label: "Geral (_)", png: DEFAULT_PNG },
    { folder: "background", label: "Ambiente (Background)", png: DEFAULT_PNG },
    { folder: "c418", label: "C418", png: DEFAULT_PNG },
    { folder: "creative", label: "Creative", png: DEFAULT_PNG },
    { folder: "end", label: "End", png: DEFAULT_PNG },
    { folder: "musicas-unicas", label: "Músicas Únicas", png: DEFAULT_PNG },
    { folder: "musics", label: "Músicas", png: DEFAULT_PNG },
    { folder: "nether", label: "Nether", png: DEFAULT_PNG },
    { folder: "records", label: "Discos (Records)", png: DEFAULT_PNG },
    { folder: "remix", label: "Remix", png: DEFAULT_PNG },
    { folder: "water", label: "Water", png: DEFAULT_PNG }
  ];

  const FALLBACK_TRACKS = {
    _: [],
    background: [
      { title: "A Familiar Room", file: "a_familiar_room.mp3" },
      { title: "Aerie", file: "Aerie.mp3" },
      { title: "An Ordinary Day", file: "an_ordinary_day.mp3" },
      { title: "Ancestry", file: "ancestry.mp3" },
      { title: "Bromeliad", file: "bromeliad.mp3" },
      { title: "Calm 1", file: "calm1.mp3" },
      { title: "Calm 2", file: "calm2.mp3" },
      { title: "Calm 3", file: "calm3.mp3" },
      { title: "Comforting", file: "Comforting.mp3" },
      { title: "Creator", file: "Creator.mp3" },
      { title: "Dunes", file: "dunes.mp3" },
      { title: "Echo In The Wind", file: "echo_in_the_wind.mp3" },
      { title: "Firebugs", file: "firebugs.mp3" },
      { title: "Floating Dream", file: "floating_dream.mp3" },
      { title: "Hal 1", file: "hal1.mp3" },
      { title: "Hal 2", file: "hal2.mp3" },
      { title: "Hal 3", file: "hal3.mp3" },
      { title: "Hal 4", file: "hal4.mp3" },
      { title: "Infinity", file: "Infinity.mp3" },
      { title: "Labyrinthine", file: "labyrinthine.mp3" },
      { title: "Left", file: "Left.mp3" },
      { title: "Nuance 1", file: "nuance1.mp3" },
      { title: "Nuance 2", file: "nuance2.mp3" },
      { title: "One More Day", file: "one_more_day.mp3" },
      { title: "Otherside", file: "Otherside.mp3" },
      { title: "Piano 1", file: "piano1.mp3" },
      { title: "Piano 2", file: "piano2.mp3" },
      { title: "Piano 3", file: "piano3.mp3" },
      { title: "Stand Tall", file: "stand_tall.mp3" },
      { title: "Wending", file: "wending.mp3" }
    ],
    c418: [
      { title: "Aria Math", file: "Aria-Math.mp3" },
      { title: "Beginning", file: "Beginning.mp3" },
      { title: "Biome Fest", file: "Biome-Fest.mp3" },
      { title: "Blind Spots", file: "Blind-Spots.mp3" },
      { title: "Clark", file: "Clark.mp3" },
      { title: "Danny", file: "Danny.mp3" },
      { title: "Dreiton", file: "Dreiton.mp3" },
      { title: "Dry Hands", file: "Dry-Hands.mp3" },
      { title: "Floating Trees", file: "Floating-Trees.mp3" },
      { title: "Haggstrom", file: "Haggstrom.mp3" },
      { title: "Key", file: "Key.mp3" },
      { title: "Living Mice", file: "Living-Mice.mp3" },
      { title: "Mice On Venus", file: "Mice-On-Venus.mp3" },
      { title: "Minecraft", file: "Minecraft.mp3" },
      { title: "Moog City 1", file: "Moog-City1.mp3" },
      { title: "Moog City 2", file: "Moog-City2.mp3" },
      { title: "Mutation", file: "Mutation.mp3" },
      { title: "Sweden", file: "Sweden.mp3" },
      { title: "Taswell", file: "Taswell.mp3" },
      { title: "Wet Hands", file: "Wet-Hands.mp3" }
    ],
    creative: [
      { title: "Creative 1", file: "Creative1.mp3" },
      { title: "Creative 2", file: "Creative2.mp3" },
      { title: "Creative 3", file: "Creative3.mp3" },
      { title: "Creative 4", file: "Creative4.mp3" },
      { title: "Creative 5", file: "Creative5.mp3" },
      { title: "Creative 6", file: "Creative6.mp3" }
    ],
    end: [
      { title: "Boss", file: "Boss.mp3" },
      { title: "Credits", file: "Credits.mp3" },
      { title: "End", file: "End.mp3" }
    ],
    "musicas-unicas": [
      { title: "Musica Epica", file: "musica-epica.mp3" },
      { title: "Musica", file: "musica.mp3" }
    ],
    musics: [
      { title: "Alone", file: "Alone.mp3" },
      { title: "Aria Math Lofi", file: "Aria-Math-Lofi.mp3" },
      { title: "Megalovania", file: "Megalovania.mp3" },
      { title: "Over The Waterfall", file: "Over-the-Waterfall.mp3" },
      { title: "Rat Dance", file: "Rat-Dance.mp3" },
      { title: "TheFatRat Note Block", file: "TheFatRat_Note Block.mp3" }
    ],
    nether: [
      { title: "Chrysopoeia", file: "Chrysopoeia.mp3" },
      { title: "Nether 1", file: "Nether1.mp3" },
      { title: "Nether 2", file: "Nether2.mp3" },
      { title: "Nether 3", file: "Nether3.mp3" },
      { title: "Nether 4", file: "Nether4.mp3" },
      { title: "Rubedo", file: "Rubedo.mp3" },
      { title: "So Below", file: "So_Below.mp3" }
    ],
    records: [
      { title: "Blocks", file: "Blocks.mp3" },
      { title: "Cat", file: "Cat.mp3" },
      { title: "Far", file: "Far.mp3" },
      { title: "Mall", file: "Mall.mp3" },
      { title: "Mellohi", file: "Mellohi.mp3" },
      { title: "Otherside", file: "Otherside.mp3" },
      { title: "Pigstep Master", file: "Pigstep_Master.mp3" },
      { title: "Relic", file: "Relic.mp3" },
      { title: "Stal", file: "Stal.mp3" },
      { title: "Strad", file: "Strad.mp3" },
      { title: "Wait", file: "Wait.mp3" },
      { title: "Ward", file: "Ward.mp3" }
    ],
    remix: [
      { title: "Aria Math Piano", file: "Aria-Math-Piano.mp3" },
      { title: "Aria Math", file: "Aria-Math.mp3" },
      { title: "Cat Remix", file: "Cat-Remix.mp3" },
      { title: "Minecraft Remix", file: "Minecraft-Remix.mp3" },
      { title: "Pigstep Remix", file: "Pigstep-Remix.mp3" },
      { title: "Sweden", file: "Sweden.mp3" }
    ],
    water: [
      { title: "Axolotl", file: "Axolotl.mp3" },
      { title: "Dragon Fish", file: "Dragon_Fish.mp3" },
      { title: "Shuniji", file: "Shuniji.mp3" }
    ]
  };

  function resolveAssetsBaseUrl() {
    const scriptEl =
      document.currentScript ||
      Array.from(document.querySelectorAll("script")).find(
        (s) => s.src && s.src.includes("player.js")
      );

    if (scriptEl && scriptEl.src) {
      return new URL("../../assets/", scriptEl.src).href;
    }
    if (window.ROOT_PATH) {
      return new URL("assets/", window.ROOT_PATH).href;
    }
    return new URL("assets/", window.location.href).href;
  }

  function formatTrackTitle(filename) {
    return (
      String(filename || "")
        .replace(/\.[^/.]+$/, "")
        .replace(/[-_]+/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .replace(/\b\w/g, (ch) => ch.toUpperCase()) || "Sem título"
    );
  }

  async function loadPlaylistsFromAssets(musicRootUrl) {
    const tracks = [];

    for (const cfg of PLAYLIST_FOLDERS) {
      const folderUrl = `${musicRootUrl}${encodeURIComponent(cfg.folder)}/`;
      let rawFiles = [];

      try {
        const res = await fetch(`${folderUrl}manifest.json`, { cache: "no-store" });
        if (res.ok) {
          const parsed = await res.json();
          if (Array.isArray(parsed)) rawFiles = parsed;
        }
      } catch (_) {}

      if (!rawFiles.length && Array.isArray(FALLBACK_TRACKS[cfg.folder])) {
        rawFiles = FALLBACK_TRACKS[cfg.folder];
      }

      for (const item of rawFiles) {
        if (!item) continue;
        if (typeof item === "string") {
          tracks.push({
            playlist: cfg.label,
            folder: cfg.folder,
            title: formatTrackTitle(item),
            src: `${folderUrl}${encodeURIComponent(item)}`,
            png: cfg.png || DEFAULT_PNG
          });
        } else if (item.file) {
          tracks.push({
            playlist: cfg.label,
            folder: cfg.folder,
            title: item.title || formatTrackTitle(item.file),
            src: `${folderUrl}${encodeURIComponent(item.file)}`,
            png: item.png || cfg.png || DEFAULT_PNG
          });
        }
      }
    }

    return tracks;
  }

  window.initJukeboxPlayer = function () {
    const audio = document.getElementById("backgroundAudio");
    const triggerBtn = document.getElementById("zwkPlayerTrigger");
    const orbitDiv1 = document.getElementById("zwkOrbitDiv1");
    const segTop = document.getElementById("zwkSegTop");
    const segRight = document.getElementById("zwkSegRight");
    const segBottom = document.getElementById("zwkSegBottom");
    const segLeft = document.getElementById("zwkSegLeft");
    const triggerPng = document.getElementById("zwkTriggerPng");
    const panel = document.getElementById("zwkPlayerPanel");
    const titlesBox = panel?.querySelector(".zwk-panel-titles");

    const noticeBox = document.getElementById("zwkPlayerNotice");
    const noticeTag = document.getElementById("zwkNoticeTag");
    const noticeMsg = document.getElementById("zwkNoticeMsg");

    const titleEl = document.getElementById("zwkPlayerTitle");
    const playlistEl = document.getElementById("zwkPlayerPlaylist");
    const currentTimeEl = document.getElementById("zwkTimeCurrent");
    const durationEl = document.getElementById("zwkTimeDuration");
    const timelineSlider = document.getElementById("zwkTimelineSlider");

    const prevBtn = document.getElementById("zwkPrevBtn");
    const playPauseBtn = document.getElementById("zwkPlayPauseBtn");
    const playPauseIcon = document.getElementById("zwkPlayPauseIcon");
    const nextBtn = document.getElementById("zwkNextBtn");

    const modeBtn = document.getElementById("zwkModeBtn");
    const modeIcon = document.getElementById("zwkModeIcon");
    const volumeSlider = document.getElementById("zwkVolumeSlider");
    const volumeIcon = document.getElementById("zwkVolumeIcon");

    const listBtn = document.getElementById("zwkListBtn");
    const overlay = document.getElementById("zwkPlaylistOverlay");
    const closePlaylistBtn = document.getElementById("zwkClosePlaylist");
    const playlistBody = document.getElementById("zwkPlaylistBody");
    const playlistCountEl = document.getElementById("zwkPlaylistCount");

    if (!audio || !triggerBtn || !panel) return;
    if (triggerBtn.dataset.zwkBound === "1") return;
    triggerBtn.dataset.zwkBound = "1";

    const assetsBase = resolveAssetsBaseUrl();
    const fallbackPngUrl = new URL(DEFAULT_PNG, assetsBase.replace(/assets\/$/, "")).href;
    const musicRootUrl = `${assetsBase}audios/music/`;

    const MODES = ["sequencial", "aleatorio", "loop"];
    const MODE_META = {
      sequencial: { label: "Sequencial / Contínuo", icon: "fas fa-list-ol" },
      aleatorio:  { label: "Aleatório", icon: "fas fa-random" },
      loop:       { label: "Loop (Repetir música)", icon: "fas fa-repeat" }
    };

    let playlist = [];
    let currentIndex = Number(localStorage.getItem("zwk_song_idx")) || 0;
    let currentMode = MODES.includes(localStorage.getItem("zwk_song_mode"))
      ? localStorage.getItem("zwk_song_mode")
      : "sequencial";
    let isSeeking = false;
    let errorStreak = 0;
    let noticeTimer = null;
    let playlistBuilt = false;
    let finishTimer = null;
    let skipRetryTimer = null;
    let actionAnimTimer = null;
    let rafId = null;

    // 3 cores: 'ok' (verde) | 'warn' (laranja) | 'err' (vermelho)
    const showNotice = (tag, text, status = "ok", duration = 2600) => {
      if (!noticeBox || !noticeTag || !noticeMsg) return;
      const validStatus = ["ok", "warn", "err"].includes(status) ? status : "ok";
      noticeTag.textContent = tag;
      noticeMsg.textContent = text;
      noticeBox.className = `zwk-wiki-box zwk-player-notice show is-${validStatus}`;
      clearTimeout(noticeTimer);
      if (duration > 0) {
        noticeTimer = setTimeout(() => {
          noticeBox.classList.remove("show");
        }, duration);
      }
    };

    // Transição visual ao pular, voltar ou trocar modo
    const playActionTransition = (kind) => {
      clearTimeout(actionAnimTimer);
      orbitDiv1?.classList.remove("is-skip-next", "is-skip-prev", "is-mode-switch");
      panel?.classList.remove("is-mode-flash");
      titlesBox?.classList.remove("is-anim-next", "is-anim-prev");

      void orbitDiv1?.offsetWidth;

      if (kind === "next") {
        orbitDiv1?.classList.add("is-skip-next");
        titlesBox?.classList.add("is-anim-next");
      } else if (kind === "prev") {
        orbitDiv1?.classList.add("is-skip-prev");
        titlesBox?.classList.add("is-anim-prev");
      } else if (kind === "mode") {
        orbitDiv1?.classList.add("is-mode-switch");
        panel?.classList.add("is-mode-flash");
      }

      actionAnimTimer = setTimeout(() => {
        orbitDiv1?.classList.remove("is-skip-next", "is-skip-prev", "is-mode-switch");
        panel?.classList.remove("is-mode-flash");
        titlesBox?.classList.remove("is-anim-next", "is-anim-prev");
      }, 280);
    };

    // Borda em tempo real nos 4 lados (0.0 -> 1.0)
    const setBorderRatio = (ratio) => {
      if (!segTop || !segRight || !segBottom || !segLeft) return;
      const r = Math.max(0, Math.min(1, Number.isFinite(ratio) ? ratio : 0));

      const pTop    = Math.min(1, Math.max(0, r / 0.25));
      const pRight  = Math.min(1, Math.max(0, (r - 0.25) / 0.25));
      const pBottom = Math.min(1, Math.max(0, (r - 0.50) / 0.25));
      const pLeft   = Math.min(1, Math.max(0, (r - 0.75) / 0.25));

      segTop.style.width    = `${(pTop * 100).toFixed(2)}%`;
      segRight.style.height = `${(pRight * 100).toFixed(2)}%`;
      segBottom.style.width = `${(pBottom * 100).toFixed(2)}%`;
      segLeft.style.height  = `${(pLeft * 100).toFixed(2)}%`;
    };

    const syncTimelineAndBorder = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        const cur = audio.currentTime;
        const dur = audio.duration;
        if (!isSeeking && timelineSlider) {
          timelineSlider.value = String(cur);
        }
        if (currentTimeEl) currentTimeEl.textContent = fmtTime(cur);
        if (durationEl) durationEl.textContent = fmtTime(dur);
        if (!orbitDiv1?.classList.contains("is-finished")) {
          setBorderRatio(cur / dur);
        }
      }
    };

    const stopBorderLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const borderLoop = () => {
      syncTimelineAndBorder();
      if (!audio.paused && !audio.ended) {
        rafId = requestAnimationFrame(borderLoop);
      } else {
        rafId = null;
      }
    };

    const startBorderLoop = () => {
      stopBorderLoop();
      syncTimelineAndBorder();
      rafId = requestAnimationFrame(borderLoop);
    };

    const triggerButtonFullSpin = () => {
      if (!orbitDiv1) return;
      clearTimeout(finishTimer);
      setBorderRatio(1);
      orbitDiv1.classList.remove("is-finished");
      void orbitDiv1.offsetWidth;
      orbitDiv1.classList.add("is-finished");
      finishTimer = setTimeout(() => {
        orbitDiv1.classList.remove("is-finished");
        setBorderRatio(0);
      }, 850);
    };

    const fmtTime = (sec) => {
      if (!Number.isFinite(sec) || sec < 0) return "00:00";
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    };

    const resolvePngUrl = (rawPng) => {
      const candidate = (rawPng && String(rawPng).trim()) || DEFAULT_PNG;
      try {
        return new URL(candidate, window.location.href).href;
      } catch (_) {
        return fallbackPngUrl;
      }
    };

    const applyButtonPng = (track) => {
      if (!triggerPng) return;
      const targetUrl = resolvePngUrl(track && track.png);
      if (triggerPng.dataset.loadedUrl === targetUrl) return;
      triggerPng.dataset.loadedUrl = targetUrl;
      triggerPng.onerror = () => {
        triggerPng.onerror = null;
        triggerPng.dataset.loadedUrl = fallbackPngUrl;
        triggerPng.src = fallbackPngUrl;
      };
      triggerPng.src = targetUrl;
    };

    const updateActivePlaylistRow = () => {
      if (!playlistBody) return;
      playlistBody.querySelectorAll(".zwk-song-row-btn").forEach((btn) => {
        const isCurrent = Number(btn.dataset.idx) === currentIndex;
        btn.classList.toggle("active", isCurrent);
        const badge = btn.querySelector(".zwk-song-row-badge");
        if (badge) badge.textContent = isCurrent ? "Atual" : "";
      });
    };

    const buildPlaylistOnce = () => {
      if (!playlistBody || playlistBuilt) return;
      playlistBuilt = true;
      playlistBody.innerHTML = "";

      if (playlistCountEl) {
        playlistCountEl.textContent = `${playlist.length} ${playlist.length === 1 ? "faixa" : "faixas"}`;
      }

      if (!playlist.length) {
        playlistBody.innerHTML = "<p>Nenhuma música encontrada em assets/audios/music/.</p>";
        return;
      }

      const groups = {};
      playlist.forEach((item, idx) => {
        const cat = item.playlist || "Geral";
        if (!groups[cat]) groups[cat] = [];
        groups[cat].push({ ...item, idx });
      });

      Object.entries(groups).forEach(([catName, tracks]) => {
        const groupBox = document.createElement("div");
        groupBox.className = "zwk-cat-group";

        const heading = document.createElement("div");
        heading.className = "zwk-cat-heading";
        heading.innerHTML = `<span>${catName}</span><span>${tracks.length}</span>`;
        groupBox.appendChild(heading);

        tracks.forEach((track) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "zwk-btn-3d zwk-song-row-btn";
          btn.dataset.idx = String(track.idx);

          const left = document.createElement("span");
          left.className = "zwk-song-row-left";

          const img = document.createElement("img");
          img.className = "zwk-song-icon";
          img.alt = "";
          img.loading = "lazy";
          img.onerror = () => {
            img.onerror = null;
            img.src = fallbackPngUrl;
          };
          img.src = resolvePngUrl(track.png);

          const label = document.createElement("span");
          label.className = "zwk-song-row-title";
          label.textContent = track.title;

          left.append(img, label);

          const rightBadge = document.createElement("span");
          rightBadge.className = "zwk-song-row-badge";
          rightBadge.textContent = track.idx === currentIndex ? "Atual" : "";

          btn.append(left, rightBadge);
          btn.addEventListener("click", () => {
            errorStreak = 0;
            loadTrack(track.idx, true, "Selecionada", "next");
            setPlaylistModalOpen(false);
          });

          groupBox.appendChild(btn);
        });

        playlistBody.appendChild(groupBox);
      });
    };

    const setPlaylistModalOpen = (open) => {
      if (!overlay) return;
      overlay.classList.toggle("open", open);
      overlay.setAttribute("aria-hidden", String(!open));
      document.documentElement.classList.toggle("zwk-scroll-locked", open);
      document.body.classList.toggle("zwk-scroll-locked", open);
    };

    const syncModeUi = () => {
      const meta = MODE_META[currentMode] || MODE_META.sequencial;
      if (modeIcon) modeIcon.className = meta.icon;
      if (modeBtn) {
        modeBtn.title = `Modo: ${meta.label}`;
        modeBtn.classList.toggle("active", currentMode !== "sequencial");
      }
    };

    const syncPlayUi = () => {
      const playing = !audio.paused;
      if (playPauseIcon) playPauseIcon.className = playing ? "fas fa-pause" : "fas fa-play";
    };

    const skipAfterErrorUntilPlayable = () => {
      clearTimeout(skipRetryTimer);
      stopBorderLoop();
      if (!playlist.length) return;

      if (errorStreak >= playlist.length) {
        errorStreak = 0;
        showNotice("ERRO", "Nenhuma música conseguiu tocar", "err", 3500);
        return;
      }

      showNotice("ERRO", `Falha em "${playlist[currentIndex]?.title || "faixa"}"`, "err", 850);

      skipRetryTimer = setTimeout(() => {
        playActionTransition("next");
        showNotice("PULANDO", "Procurando próxima música...", "ok", 1800);
        const nextIdx = currentMode === "aleatorio"
          ? Math.floor(Math.random() * playlist.length)
          : currentIndex + 1;
        loadTrack(nextIdx, true, "Próxima faixa", "next");
      }, 650);
    };

    const loadTrack = (idx, autoPlay = false, skipReason = "", direction = "") => {
      clearTimeout(skipRetryTimer);
      stopBorderLoop();

      if (!playlist.length) {
        applyButtonPng(null);
        if (playlistEl) playlistEl.textContent = "VAZIA";
        if (titleEl) titleEl.textContent = "Nenhuma música disponível";
        audio.removeAttribute("src");
        setBorderRatio(0);
        showNotice("VAZIO", "Nenhuma música encontrada nas pastas", "err");
        return;
      }

      currentIndex = ((idx % playlist.length) + playlist.length) % playlist.length;
      const track = playlist[currentIndex];

      if (direction === "next" || direction === "prev") {
        playActionTransition(direction);
      }

      applyButtonPng(track);
      if (playlistEl) playlistEl.textContent = track.playlist || "Playlist";
      if (titleEl) titleEl.textContent = track.title || "Sem título";

      orbitDiv1?.classList.remove("is-finished");
      setBorderRatio(0);
      if (currentTimeEl) currentTimeEl.textContent = "00:00";
      if (durationEl) durationEl.textContent = "00:00";
      if (timelineSlider) timelineSlider.value = "0";

      audio.src = track.src || "";
      localStorage.setItem("zwk_song_idx", String(currentIndex));
      updateActivePlaylistRow();

      if (autoPlay && track.src) {
        const tag = direction === "prev" ? "VOLTANDO" : "PULANDO";
        showNotice(tag, skipReason ? `${skipReason}: ${track.title}` : `Carregando: ${track.title}`, "ok", 1800);
        audio
          .play()
          .then(() => {
            errorStreak = 0;
            syncPlayUi();
            startBorderLoop();
            showNotice("TOCANDO", `${track.title}`, "ok", 2400);
          })
          .catch(() => {
            syncPlayUi();
            errorStreak += 1;
            skipAfterErrorUntilPlayable();
          });
      } else {
        syncPlayUi();
      }
    };

    const togglePlayPause = () => {
      if (!playlist.length || !audio.src) {
        showNotice("ERRO", "Impossível abrir: nenhuma faixa disponível", "err");
        return;
      }
      const track = playlist[currentIndex];
      if (audio.paused) {
        errorStreak = 0;
        showNotice("PULANDO", `Carregando: ${track.title}`, "ok", 1600);
        audio
          .play()
          .then(() => {
            errorStreak = 0;
            syncPlayUi();
            startBorderLoop();
            showNotice("TOCANDO", `${track.title}`, "ok", 2400);
          })
          .catch(() => {
            syncPlayUi();
            errorStreak += 1;
            skipAfterErrorUntilPlayable();
          });
      } else {
        clearTimeout(skipRetryTimer);
        stopBorderLoop();
        audio.pause();
        syncPlayUi();
        showNotice("PAUSADO", `Pausado: ${track.title}`, "warn");
      }
    };

    const restartTrack = (autoPlay = true, fromEnd = false) => {
      const track = playlist[currentIndex];
      audio.currentTime = 0;
      setBorderRatio(0);
      playActionTransition("prev");
      showNotice(
        "VOLTANDO",
        fromEnd ? `Fim da faixa — repetindo: ${track?.title || ""}` : `Voltando ao início: ${track?.title || ""}`,
        "ok"
      );
      if (autoPlay && audio.src) {
        audio
          .play()
          .then(() => {
            syncPlayUi();
            startBorderLoop();
            showNotice("TOCANDO", `${track?.title || ""}`, "ok", 2400);
          })
          .catch(() => {
            syncPlayUi();
            errorStreak += 1;
            skipAfterErrorUntilPlayable();
          });
      }
    };

    const nextTrack = (fromEnd = false) => {
      if (!playlist.length) return;
      errorStreak = 0;
      if (currentMode === "loop") {
        restartTrack(true, fromEnd);
        return;
      }
      if (currentMode === "aleatorio") {
        if (playlist.length === 1) return restartTrack(true, fromEnd);
        let next = currentIndex;
        while (next === currentIndex) {
          next = Math.floor(Math.random() * playlist.length);
        }
        loadTrack(next, true, fromEnd ? "Concluída • Aleatório" : "Próxima (Aleatório)", "next");
        return;
      }
      loadTrack(currentIndex + 1, true, fromEnd ? "Concluída • Sequencial" : "Próxima música", "next");
    };

    const prevTrack = () => {
      if (!playlist.length) return;
      errorStreak = 0;
      if (currentMode === "loop") {
        restartTrack(true, false);
        return;
      }
      loadTrack(currentIndex - 1, true, "Música anterior", "prev");
    };

    const cycleMode = () => {
      const nextIdx = (MODES.indexOf(currentMode) + 1) % MODES.length;
      currentMode = MODES[nextIdx];
      localStorage.setItem("zwk_song_mode", currentMode);
      syncModeUi();
      playActionTransition("mode");
      showNotice("MODO", `Modo: ${MODE_META[currentMode].label}`, "ok");
    };

    const togglePanel = (forceOpen) => {
      const willOpen = typeof forceOpen === "boolean" ? forceOpen : !panel.classList.contains("open");
      panel.classList.toggle("open", willOpen);
      panel.setAttribute("aria-hidden", String(!willOpen));
      showNotice("PAINEL", willOpen ? "Painel aberto" : "Painel recolhido", "ok", 1600);
    };

    let clickBurst = 0;
    let burstTimer = null;

    triggerBtn.addEventListener("click", () => {
      clickBurst += 1;
      clearTimeout(burstTimer);

      burstTimer = setTimeout(() => {
        if (clickBurst === 1) {
          togglePanel();
        } else if (clickBurst === 2) {
          togglePlayPause();
        } else if (clickBurst >= 3) {
          nextTrack(false);
        }
        clickBurst = 0;
      }, 260);
    });

    prevBtn?.addEventListener("click", prevTrack);
    playPauseBtn?.addEventListener("click", togglePlayPause);
    nextBtn?.addEventListener("click", () => nextTrack(false));
    modeBtn?.addEventListener("click", cycleMode);

    const savedVol = parseFloat(localStorage.getItem("zwk_song_vol"));
    audio.volume = Number.isFinite(savedVol) ? Math.min(1, Math.max(0, savedVol)) : 0.8;
    if (volumeSlider) volumeSlider.value = String(audio.volume);

    const syncVolumeIcon = () => {
      if (!volumeIcon) return;
      if (audio.muted || audio.volume === 0) volumeIcon.className = "fas fa-volume-xmark";
      else if (audio.volume < 0.5) volumeIcon.className = "fas fa-volume-low";
      else volumeIcon.className = "fas fa-volume-high";
    };
    syncVolumeIcon();

    volumeSlider?.addEventListener("input", (e) => {
      audio.volume = parseFloat(e.target.value);
      audio.muted = audio.volume === 0;
      localStorage.setItem("zwk_song_vol", String(audio.volume));
      syncVolumeIcon();
      const pct = Math.round(audio.volume * 100);
      if (audio.muted || pct === 0) {
        showNotice("MUDO", "Volume em 0% (mudo)", "warn", 1600);
      } else {
        showNotice("VOLUME", `Volume ajustado para ${pct}%`, "ok", 1600);
      }
    });

    audio.addEventListener("waiting", () => {
      if (!audio.paused && audio.src) {
        showNotice("PULANDO", `Carregando: ${playlist[currentIndex]?.title || "faixa"}...`, "ok", 2200);
      }
    });

    audio.addEventListener("error", () => {
      if (!playlist.length || !audio.src) return;
      errorStreak += 1;
      skipAfterErrorUntilPlayable();
    });

    audio.addEventListener("playing", () => {
      errorStreak = 0;
      syncPlayUi();
      startBorderLoop();
      showNotice("TOCANDO", `${playlist[currentIndex]?.title || "Faixa"}`, "ok", 2400);
    });

    audio.addEventListener("loadedmetadata", () => {
      if (durationEl) durationEl.textContent = fmtTime(audio.duration);
      if (timelineSlider) timelineSlider.max = String(audio.duration || 100);
      syncTimelineAndBorder();
    });

    audio.addEventListener("timeupdate", syncTimelineAndBorder);

    timelineSlider?.addEventListener("input", () => {
      isSeeking = true;
      const val = parseFloat(timelineSlider.value);
      if (currentTimeEl) currentTimeEl.textContent = fmtTime(val);
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setBorderRatio(val / audio.duration);
      }
    });

    timelineSlider?.addEventListener("change", () => {
      audio.currentTime = parseFloat(timelineSlider.value);
      isSeeking = false;
      syncTimelineAndBorder();
      showNotice("TIMELINE", `Posição: ${fmtTime(audio.currentTime)}`, "ok", 1400);
    });

    audio.addEventListener("pause", () => {
      stopBorderLoop();
      syncPlayUi();
    });

    audio.addEventListener("ended", () => {
      stopBorderLoop();
      triggerButtonFullSpin();
      nextTrack(true);
    });

    listBtn?.addEventListener("click", () => {
      buildPlaylistOnce();
      updateActivePlaylistRow();
      setPlaylistModalOpen(true);
      showNotice("LISTA", "Lista aberta (scroll da página travado)", "ok", 1600);
    });

    closePlaylistBtn?.addEventListener("click", () => {
      setPlaylistModalOpen(false);
    });

    overlay?.addEventListener("click", (e) => {
      if (e.target === overlay) {
        setPlaylistModalOpen(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && overlay?.classList.contains("open")) {
        setPlaylistModalOpen(false);
      }
    });

    syncModeUi();
    applyButtonPng(null);
    setBorderRatio(0);

    loadPlaylistsFromAssets(musicRootUrl).then((loaded) => {
      playlist = loaded;
      playlistBuilt = false;
      buildPlaylistOnce();
      loadTrack(currentIndex, false);
    });
  };

  const bootPlayer = () => {
    if (!document.getElementById("zwkPlayerTrigger")) return;
    window.initJukeboxPlayer();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootPlayer);
  } else {
    bootPlayer();
  }

  document.addEventListener("zc:componentLoaded", (e) => {
    if (e.detail?.placeholderId === "auto-load_music-player-jukebox") {
      bootPlayer();
    }
  });
})();