/* ==========================================================================
   KidPlay - Shared UI Shell, Animated Player & Page Controllers (js/main.js)
   ========================================================================== */
(function () {
  "use strict";

  const V = () => window.KidPlayVideos;
  const S = () => window.KidPlayStore;
  const Q = () => window.KidPlaySearch;

  function esc(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  function relativeDateLabel(iso) {
    const d = new Date(iso);
    const now = new Date();
    const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startYesterday = new Date(startToday.getTime() - 86400000);
    if (d >= startToday) return "Today";
    if (d >= startYesterday) return "Yesterday";
    return "Earlier";
  }

  function relativeTimeAgo(iso) {
    const diffMin = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.round(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    return `${Math.round(diffHr / 24)}d ago`;
  }

  function toast(message) {
    let stack = document.getElementById("kp-toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.id = "kp-toast-stack";
      stack.className = "kp-toast-stack";
      document.body.appendChild(stack);
    }
    const el = document.createElement("div");
    el.className = "kp-toast";
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 2400);
  }

  function renderShell(activePage) {
    const header = document.getElementById("kp-header");
    const sidebar = document.getElementById("kp-sidebar");
    const mobileNav = document.getElementById("kp-mobile-nav");
    const remMin = S().getRemainingMinutes();
    const favCount = S().getFavourites().length;
    const plCount = S().getPlaylists().length;

    if (header) {
      header.innerHTML = `
        <div class="kp-header-left">
          <a class="kp-brand" href="${V().pagePath("index.html")}" aria-label="KidPlay Home">
            <img src="${V().assetPath("assets/images/logo.svg")}" alt="KidPlay Logo" />
          </a>
        </div>
        <div class="kp-search-wrap">
          <form class="kp-search-form" id="kp-search-form" role="search" autocomplete="off">
            <svg class="kp-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
              <circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path>
            </svg>
            <input id="kp-search-input" class="kp-search-input" type="search" placeholder="Search space, stories, songs, puzzles..." aria-label="Search videos" />
            <button type="submit" class="kp-search-btn">Search</button>
          </form>
          <div class="kp-search-dropdown" id="kp-search-dropdown"></div>
        </div>
        <div class="kp-header-actions">
          <div class="kp-time-pill ${remMin <= 10 ? "low" : ""}" id="kp-time-pill" title="Remaining daily screen time">
            ⏱ <span>${remMin}m</span><span class="hide-sm"> left</span>
          </div>
          <a class="kp-parent-pill" href="${V().pagePath("parent-dashboard.html")}" title="Parent Controls">
            🔒 <span class="hide-sm">Parents</span>
          </a>
          <a class="kp-user-pill" id="kp-user-pill" href="${V().pagePath("login.html")}" title="Sign In / Switch Profile">
            ${S().getActiveUser() ? `${esc(S().getActiveUser().avatar)} <span class="hide-sm">${esc(S().getActiveUser().name)}</span>` : `👤 <span class="hide-sm">Sign In</span>`}
          </a>
        </div>`;
    }

    const navItems = [
      { id: "home", label: "Home", emoji: "🏠", href: V().pagePath("index.html") },
      { id: "categories", label: "Explore", emoji: "🧭", href: V().pagePath("categories.html") },
      { id: "favourites", label: "Favourites", emoji: "❤️", href: V().pagePath("favourites.html"), badge: favCount },
      { id: "playlists", label: "Playlists", emoji: "📚", href: V().pagePath("playlists.html"), badge: plCount },
      { id: "history", label: "History", emoji: "🕒", href: V().pagePath("history.html") },
      { id: "parent", label: "Parent Zone", emoji: "🛡️", href: V().pagePath("parent-dashboard.html") }
    ];

    if (sidebar) {
      sidebar.innerHTML =
        navItems.map((n) => `
          <a class="kp-nav-link ${activePage === n.id ? "active" : ""}" href="${n.href}">
            <span class="kp-nav-emoji">${n.emoji}</span>
            <span class="kp-nav-label">${n.label}</span>
            ${typeof n.badge === "number" ? `<span class="kp-nav-badge" data-badge="${n.id}">${n.badge}</span>` : ""}
          </a>`).join("") +
        `<div class="kp-sidebar-card">
          <img src="${V().assetPath("assets/images/mascot.svg")}" alt="Pip the KidPlay Mascot" />
          <h4>Hi, ${S().getActiveUser() ? esc(S().getActiveUser().name) : "Explorer"}!</h4>
          <p>Every video here is 100% kid-safe &amp; ad-free.</p>
          <a href="${V().pagePath("login.html")}" style="display:inline-block;margin-top:8px;font-size:0.78rem;font-weight:800;color:#7b61ff;">${S().getActiveUser() ? "Switch Profile →" : "Sign In →"}</a>
        </div>`;
    }

    if (mobileNav) {
      mobileNav.innerHTML = navItems.slice(0, 5).map((n) => `
        <a class="${activePage === n.id ? "active" : ""}" href="${n.href}">
          <span class="m-icon">${n.emoji}</span>
          <span>${n.label === "Favourites" ? "Favs" : n.label}</span>
        </a>`).join("");
    }

    if (Q()) Q().initHeaderSearch();
    updateHeaderStats();
  }

  function updateHeaderStats() {
    const pill = document.getElementById("kp-time-pill");
    if (pill) {
      const rem = S().getRemainingMinutes();
      pill.classList.toggle("low", rem <= 10);
      pill.innerHTML = `⏱ <span>${rem}m</span><span class="hide-sm"> left</span>`;
    }
    const favBadge = document.querySelector('[data-badge="favourites"]');
    if (favBadge) favBadge.textContent = String(S().getFavourites().length);
    const plBadge = document.querySelector('[data-badge="playlists"]');
    if (plBadge) plBadge.textContent = String(S().getPlaylists().length);
  }

  function checkScreenLimits(pageId) {
    if (pageId === "parent") return;
    const rem = S().getRemainingMinutes();
    const bedtime = S().isBedtimeNow();
    const existing = document.getElementById("kp-blocker-overlay");
    if (!bedtime && rem > 0) { if (existing) existing.remove(); return; }
    if (existing) return;

    const overlay = document.createElement("div");
    overlay.id = "kp-blocker-overlay";
    overlay.className = "kp-blocker";
    overlay.innerHTML = `
      <div class="kp-blocker-card">
        <div class="moon">${bedtime ? "🌙" : "⏰"}</div>
        <h2>${bedtime ? "Sweet Dreams Time!" : "Screen Time Complete!"}</h2>
        <p>${bedtime ? "KidPlay is resting for bedtime right now. See you bright and early tomorrow!" : "You finished your daily adventure time! Great job watching and learning today."}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <a href="${V().pagePath("parent-dashboard.html")}" class="kp-btn kp-btn-yellow">🔒 Parent Unlock</a>
          <button type="button" class="kp-btn kp-btn-primary" id="kp-add-bonus-btn">+15 Min (PIN)</button>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    overlay.querySelector("#kp-add-bonus-btn").addEventListener("click", () => {
      const pin = prompt("Enter Parent PIN (default: 1234):");
      if (pin === null) return;
      if (S().verifyPin(pin)) {
        if (bedtime) S().saveSettings({ bedtimeMode: false });
        if (rem <= 0) S().grantBonusMinutes(15);
        overlay.remove();
        toast("Parent approved +15 minutes!");
      } else toast("Oops! Wrong PIN.");
    });
  }

  function renderVideoCard(video, options = {}) {
    const isFav = S().isFavourite(video.id);
    const prog = S().getProgress(video.id);
    const href = V().pagePath("video-player.html") + `?id=${encodeURIComponent(video.id)}` + (options.playlistId ? `&playlist=${encodeURIComponent(options.playlistId)}` : "");

    return `
      <article class="kp-card" data-video-id="${esc(video.id)}">
        <a class="kp-card-thumb" href="${href}">
          <img src="${V().thumbUrl(video)}" onerror="this.onerror=null;this.src='${V().assetPath(video.thumbnail)}';" alt="${esc(video.title)}" loading="lazy" />
          <div class="kp-play-overlay"><span class="kp-play-circle">▶</span></div>
          <span class="kp-age-badge">Ages ${esc(video.ageGroup)}</span>
          <span class="kp-duration">${esc(video.duration)}</span>
          ${prog > 0 ? `<div class="kp-card-progress"><span style="width:${prog}%"></span></div>` : ""}
        </a>
        <div class="kp-card-body">
          <a class="kp-card-title" href="${href}">${esc(video.title)}</a>
          <div class="kp-card-meta"><span>${esc(video.channel)}</span><span>⭐ ${esc(video.rating)} • ${esc(video.views)}</span></div>
          <div class="kp-card-footer">
            <span class="kp-cat-pill">${esc(video.category)}</span>
            <div class="kp-card-actions">
              <button type="button" class="kp-icon-btn kp-fav-btn ${isFav ? "active" : ""}" data-fav-id="${esc(video.id)}" title="Toggle Favourite">${isFav ? "❤️" : "🤍"}</button>
              <button type="button" class="kp-icon-btn kp-pl-btn" data-pl-video="${esc(video.id)}" title="Add to Playlist">＋</button>
              ${options.removableFromPlaylist ? `<button type="button" class="kp-icon-btn" data-remove-pl="${esc(options.playlistId)}" data-remove-vid="${esc(video.id)}" title="Remove from Playlist">✕</button>` : ""}
            </div>
          </div>
        </div>
      </article>`;
  }

  function bindCardActions(container, onChange) {
    if (!container) return;
    container.querySelectorAll("[data-fav-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const added = S().toggleFavourite(btn.dataset.favId);
        btn.classList.toggle("active", added);
        btn.textContent = added ? "❤️" : "🤍";
        toast(added ? "Added to Favourites ❤️" : "Removed from Favourites");
        if (onChange) onChange("favourite", btn.dataset.favId, added);
      });
    });
    container.querySelectorAll("[data-pl-video]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openAddToPlaylistModal(btn.dataset.plVideo, () => { if (onChange) onChange("playlist"); });
      });
    });
    container.querySelectorAll("[data-remove-pl]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        S().toggleVideoInPlaylist(btn.dataset.removePl, btn.dataset.removeVid);
        toast("Removed from playlist");
        if (onChange) onChange("playlist-remove");
      });
    });
  }

  function openAddToPlaylistModal(videoId, onDone) {
    const video = V().getById(videoId);
    if (!video) return;
    const backdrop = document.createElement("div");
    backdrop.className = "kp-modal-backdrop";

    function render() {
      const list = S().getPlaylists();
      backdrop.innerHTML = `
        <div class="kp-modal" role="dialog" aria-modal="true">
          <div class="kp-modal-head"><h3>Save to Playlist</h3><button type="button" class="kp-modal-close">✕</button></div>
          <p style="font-size:0.86rem;color:#64748b;font-weight:700;margin-bottom:12px;">${esc(video.title)}</p>
          <div class="kp-picker-list">
            ${list.length ? list.map((pl) => `<button type="button" class="kp-picker-row" data-pid="${esc(pl.id)}"><span>${esc(pl.icon)} ${esc(pl.name)} <small style="color:#64748b;">(${pl.videoIds.length})</small></span><span>${pl.videoIds.includes(videoId) ? "✅ Added" : "＋ Add"}</span></button>`).join("") : `<p style="color:#64748b;font-weight:700;text-align:center;padding:12px;">No playlists yet.</p>`}
          </div>
          <div style="display:flex;gap:8px;justify-content:space-between;">
            <button type="button" class="kp-btn kp-btn-purple kp-btn-sm" id="kp-quick-new-pl">＋ New Playlist</button>
            <button type="button" class="kp-btn kp-btn-ghost kp-btn-sm" id="kp-done-pl">Done</button>
          </div>
        </div>`;
      backdrop.querySelector(".kp-modal-close").addEventListener("click", close);
      backdrop.querySelector("#kp-done-pl").addEventListener("click", close);
      backdrop.querySelectorAll("[data-pid]").forEach((row) => {
        row.addEventListener("click", () => {
          toast(S().toggleVideoInPlaylist(row.dataset.pid, videoId) ? "Added to playlist!" : "Removed from playlist");
          render();
          if (onDone) onDone();
        });
      });
      backdrop.querySelector("#kp-quick-new-pl").addEventListener("click", () => {
        close();
        openCreatePlaylistModal((created) => {
          if (created) { S().toggleVideoInPlaylist(created.id, videoId); toast(`Saved to "${created.name}"!`); if (onDone) onDone(); }
        });
      });
    }
    function close() { backdrop.remove(); }
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) close(); });
    document.body.appendChild(backdrop);
    render();
  }

  function openCreatePlaylistModal(onCreated) {
    const emojis = ["⭐", "🌙", "🌈", "🚀", "🎨", "🎵", "🐳", "🧩"];
    const colors = ["#7b61ff", "#ff6b6b", "#06d6a0", "#0284c7", "#f59e0b", "#ec4899"];
    let selectedEmoji = emojis[0], selectedColor = colors[0];
    const backdrop = document.createElement("div");
    backdrop.className = "kp-modal-backdrop";
    backdrop.innerHTML = `
      <div class="kp-modal" role="dialog" aria-modal="true">
        <div class="kp-modal-head"><h3>Create New Playlist</h3><button type="button" class="kp-modal-close">✕</button></div>
        <form id="kp-create-pl-form">
          <div class="kp-field"><label for="kp-pl-name">Playlist Name</label><input id="kp-pl-name" class="kp-input" type="text" placeholder="e.g. Saturday Cartoons" required maxlength="40" /></div>
          <div class="kp-field"><label>Choose an Icon</label><div class="kp-emoji-picks">${emojis.map((em, i) => `<button type="button" class="kp-emoji-pick ${i === 0 ? "selected" : ""}" data-em="${em}">${em}</button>`).join("")}</div></div>
          <div class="kp-field"><label>Choose a Color</label><div class="kp-color-picks">${colors.map((c, i) => `<button type="button" class="kp-color-pick ${i === 0 ? "selected" : ""}" data-color="${c}" style="background:${c};"></button>`).join("")}</div></div>
          <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:18px;">
            <button type="button" class="kp-btn kp-btn-ghost kp-btn-sm" id="kp-pl-cancel">Cancel</button>
            <button type="submit" class="kp-btn kp-btn-purple kp-btn-sm">Create Playlist</button>
          </div>
        </form>
      </div>`;
    const close = () => backdrop.remove();
    backdrop.querySelector(".kp-modal-close").addEventListener("click", close);
    backdrop.querySelector("#kp-pl-cancel").addEventListener("click", close);
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) close(); });
    backdrop.querySelectorAll(".kp-emoji-pick").forEach((btn) => btn.addEventListener("click", () => {
      selectedEmoji = btn.dataset.em;
      backdrop.querySelectorAll(".kp-emoji-pick").forEach((b) => b.classList.toggle("selected", b === btn));
    }));
    backdrop.querySelectorAll(".kp-color-pick").forEach((btn) => btn.addEventListener("click", () => {
      selectedColor = btn.dataset.color;
      backdrop.querySelectorAll(".kp-color-pick").forEach((b) => b.classList.toggle("selected", b === btn));
    }));
    backdrop.querySelector("#kp-create-pl-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = backdrop.querySelector("#kp-pl-name").value.trim();
      if (!name) return;
      const pl = S().createPlaylist({ name, icon: selectedEmoji, color: selectedColor });
      close();
      toast(`Created "${pl.name}"!`);
      if (onCreated) onCreated(pl);
    });
    document.body.appendChild(backdrop);
    setTimeout(() => backdrop.querySelector("#kp-pl-name").focus(), 50);
  }

  function initHome() {
    const visible = V().getVisibleVideos(S().getSettings());
    const heroBtn = document.getElementById("kp-hero-play");
    if (heroBtn && visible[0]) heroBtn.href = V().pagePath("video-player.html") + `?id=${encodeURIComponent(visible[0].id)}`;

    const catGrid = document.getElementById("kp-home-categories");
    if (catGrid) {
      const blockedCats = S().getSettings().blockedCategories || [];
      catGrid.innerHTML = V().categories.filter((c) => !blockedCats.includes(c.id)).map((c) => {
        const count = visible.filter((v) => v.categoryId === c.id).length;
        return `<a class="kp-cat-card" style="background:${c.color};" href="${V().pagePath("categories.html")}?cat=${encodeURIComponent(c.id)}"><span class="kp-cat-emoji">${c.emoji}</span><h3>${esc(c.name)}</h3><span>${count} video${count === 1 ? "" : "s"}</span></a>`;
      }).join("");
    }

    const contWrap = document.getElementById("kp-continue-section");
    const contGrid = document.getElementById("kp-continue-grid");
    if (contWrap && contGrid) {
      const items = S().getHistory().map((h) => ({ video: V().getById(h.videoId), progress: h.progress })).filter((x) => x.video && V().isAllowed(x.video, S().getSettings()) && x.progress < 0.98).slice(0, 4);
      if (items.length) { contWrap.style.display = "block"; contGrid.innerHTML = items.map((x) => renderVideoCard(x.video)).join(""); bindCardActions(contGrid); }
      else contWrap.style.display = "none";
    }

    // Dedicated Rhyme Shelves
    [
      { catId: "cocomelon", sectionId: "kp-cocomelon-section", gridId: "kp-cocomelon-grid" },
      { catId: "telugu", sectionId: "kp-telugu-section", gridId: "kp-telugu-grid" },
      { catId: "english", sectionId: "kp-english-section", gridId: "kp-english-grid" }
    ].forEach(({ catId, sectionId, gridId }) => {
      const section = document.getElementById(sectionId);
      const grid = document.getElementById(gridId);
      if (!section || !grid) return;
      const list = visible.filter((v) => v.categoryId === catId).slice(0, 8);
      if (!list.length) { section.style.display = "none"; return; }
      section.style.display = "block";
      grid.innerHTML = list.map((v) => renderVideoCard(v)).join("");
      bindCardActions(grid);
    });

    const trendingGrid = document.getElementById("kp-trending-grid");
    const ageChips = document.querySelectorAll("[data-home-age]");
    let selectedAge = "all";
    function renderTrending() {
      if (!trendingGrid) return;
      const list = Q().filterVideos("", { age: selectedAge, sort: "popular" }).slice(0, 8);
      if (!list.length) { trendingGrid.innerHTML = `<div class="kp-empty" style="grid-column:1/-1;"><h3>No videos for this filter</h3><p>Ask a parent to update the age or category settings in Parent Zone.</p></div>`; return; }
      trendingGrid.innerHTML = list.map((v) => renderVideoCard(v)).join("");
      bindCardActions(trendingGrid);
    }
    ageChips.forEach((chip) => chip.addEventListener("click", () => {
      selectedAge = chip.dataset.homeAge;
      ageChips.forEach((c) => c.classList.toggle("active", c === chip));
      renderTrending();
    }));
    renderTrending();
  }

  function initCategories() {
    const params = new URLSearchParams(window.location.search);
    let activeCat = params.get("cat") || "all";
    let activeAge = params.get("age") || "all";
    let activeSort = "popular";
    let searchQ = params.get("q") || "";

    const chipBar = document.getElementById("kp-cat-chips");
    const ageSelect = document.getElementById("kp-filter-age");
    const sortSelect = document.getElementById("kp-filter-sort");
    const grid = document.getElementById("kp-cat-results");
    const summary = document.getElementById("kp-cat-summary");
    if (ageSelect) ageSelect.value = activeAge;

    function renderChips() {
      if (!chipBar) return;
      const blockedCats = S().getSettings().blockedCategories || [];
      const cats = [{ id: "all", name: "All Topics", emoji: "✨" }].concat(V().categories.filter((c) => !blockedCats.includes(c.id)));
      chipBar.innerHTML = cats.map((c) => `<button type="button" class="kp-chip ${activeCat === c.id ? "active" : ""}" data-cat-id="${esc(c.id)}">${c.emoji} ${esc(c.name)}</button>`).join("");
      chipBar.querySelectorAll("[data-cat-id]").forEach((btn) => btn.addEventListener("click", () => { activeCat = btn.dataset.catId; renderChips(); renderGrid(); }));
    }

    function renderGrid() {
      const list = Q().filterVideos(searchQ, { category: activeCat, age: activeAge, sort: activeSort });
      if (summary) summary.textContent = searchQ ? `Showing ${list.length} kid-safe result${list.length === 1 ? "" : "s"} for "${searchQ}"` : `Showing ${list.length} kid-safe video${list.length === 1 ? "" : "s"}`;
      if (!list.length) {
        grid.innerHTML = `<div class="kp-empty" style="grid-column:1/-1;"><img src="${V().assetPath("assets/images/mascot.svg")}" alt="Pip mascot" /><h3>No videos found!</h3><p>Try picking a different topic or clearing your search.</p><button type="button" class="kp-btn kp-btn-purple" id="kp-reset-filters">Show All Videos</button></div>`;
        grid.querySelector("#kp-reset-filters").addEventListener("click", () => {
          activeCat = "all"; activeAge = "all"; searchQ = "";
          if (ageSelect) ageSelect.value = "all";
          const hInput = document.getElementById("kp-search-input");
          if (hInput) hInput.value = "";
          renderChips(); renderGrid();
        });
        return;
      }
      grid.innerHTML = list.map((v) => renderVideoCard(v)).join("");
      bindCardActions(grid);
    }

    if (ageSelect) ageSelect.addEventListener("change", () => { activeAge = ageSelect.value; renderGrid(); });
    if (sortSelect) sortSelect.addEventListener("change", () => { activeSort = sortSelect.value; renderGrid(); });
    renderChips(); renderGrid();
  }

  function initFavourites() {
    const grid = document.getElementById("kp-fav-grid");
    const countLabel = document.getElementById("kp-fav-count");
    const playAllBtn = document.getElementById("kp-fav-playall");
    const clearBtn = document.getElementById("kp-fav-clear");

    function render() {
      const videos = S().getFavourites().map((id) => V().getById(id)).filter((v) => v && V().isAllowed(v, S().getSettings()));
      if (countLabel) countLabel.textContent = `${videos.length} saved favourite${videos.length === 1 ? "" : "s"}`;
      if (playAllBtn) { playAllBtn.style.display = videos.length ? "inline-flex" : "none"; if (videos[0]) playAllBtn.href = V().pagePath("video-player.html") + `?id=${encodeURIComponent(videos[0].id)}`; }
      if (clearBtn) clearBtn.style.display = videos.length ? "inline-flex" : "none";
      if (!videos.length) {
        grid.innerHTML = `<div class="kp-empty" style="grid-column:1/-1;"><img src="${V().assetPath("assets/images/mascot.svg")}" alt="Pip mascot" /><h3>No favourites yet!</h3><p>Tap the heart icon on any video to keep it safe right here.</p><a class="kp-btn kp-btn-primary" href="${V().pagePath("categories.html")}">Explore Videos</a></div>`;
        return;
      }
      grid.innerHTML = videos.map((v) => renderVideoCard(v)).join("");
      bindCardActions(grid, (type) => { if (type === "favourite") render(); });
    }
    if (clearBtn) clearBtn.addEventListener("click", () => { if (confirm("Remove all saved favourites?")) { S().clearFavourites(); toast("Favourites cleared"); render(); } });
    render();
  }

  function initPlaylists() {
    const listWrap = document.getElementById("kp-playlist-grid");
    const detailWrap = document.getElementById("kp-playlist-detail");
    const newBtn = document.getElementById("kp-new-playlist-btn");
    let selectedId = null;

    function render() {
      const playlists = S().getPlaylists();
      if (selectedId && !playlists.find((p) => p.id === selectedId)) selectedId = playlists[0] ? playlists[0].id : null;
      else if (!selectedId && playlists[0]) selectedId = playlists[0].id;

      if (!playlists.length) {
        listWrap.innerHTML = `<div class="kp-empty" style="grid-column:1/-1;"><img src="${V().assetPath("assets/images/mascot.svg")}" alt="Pip mascot" /><h3>Create your first playlist!</h3><p>Group your favorite stories, songs, and space adventures together.</p><button type="button" class="kp-btn kp-btn-purple" id="kp-empty-new-pl">＋ Create Playlist</button></div>`;
        listWrap.querySelector("#kp-empty-new-pl").addEventListener("click", () => openCreatePlaylistModal((pl) => { selectedId = pl.id; render(); }));
        detailWrap.innerHTML = "";
        return;
      }

      listWrap.innerHTML = playlists.map((pl) => `
        <div class="kp-playlist-card ${pl.id === selectedId ? "active" : ""}" data-select-pl="${esc(pl.id)}">
          <div class="kp-playlist-head">
            <div class="kp-playlist-icon" style="background:${esc(pl.color)};">${esc(pl.icon)}</div>
            <div><h3>${esc(pl.name)}</h3><p>${pl.videoIds.length} video${pl.videoIds.length === 1 ? "" : "s"}</p></div>
          </div>
          <div class="kp-playlist-actions">
            ${pl.videoIds[0] ? `<a class="kp-btn kp-btn-primary kp-btn-sm" href="${V().pagePath("video-player.html")}?id=${encodeURIComponent(pl.videoIds[0])}&playlist=${encodeURIComponent(pl.id)}">▶ Play</a>` : `<span style="font-size:0.82rem;color:#64748b;font-weight:700;align-self:center;">Add videos from Explore</span>`}
            <button type="button" class="kp-btn kp-btn-danger kp-btn-sm" style="margin-left:auto;" data-del-pl="${esc(pl.id)}">Delete</button>
          </div>
        </div>`).join("");

      listWrap.querySelectorAll("[data-select-pl]").forEach((card) => card.addEventListener("click", (e) => {
        if (e.target.closest("a") || e.target.closest("[data-del-pl]")) return;
        selectedId = card.dataset.selectPl; render();
      }));
      listWrap.querySelectorAll("[data-del-pl]").forEach((btn) => btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (confirm("Delete this playlist?")) { S().deletePlaylist(btn.dataset.delPl); toast("Playlist deleted"); render(); }
      }));

      const current = playlists.find((p) => p.id === selectedId);
      if (!current) { detailWrap.innerHTML = ""; return; }
      const vids = current.videoIds.map((id) => V().getById(id)).filter(Boolean);
      detailWrap.innerHTML = `
        <div class="kp-section-head"><h2 class="kp-section-title">${esc(current.icon)} ${esc(current.name)}</h2><a class="kp-section-link" href="${V().pagePath("categories.html")}">＋ Add more videos</a></div>
        ${vids.length ? `<div class="kp-grid">${vids.map((v) => renderVideoCard(v, { playlistId: current.id, removableFromPlaylist: true })).join("")}</div>` : `<div class="kp-empty"><h3>This playlist is empty</h3><p>Click the ＋ button on any video card to add it here.</p><a class="kp-btn kp-btn-teal" href="${V().pagePath("categories.html")}">Browse Videos</a></div>`}`;
      bindCardActions(detailWrap, (type) => { if (type === "playlist-remove" || type === "playlist") render(); });
    }
    if (newBtn) newBtn.addEventListener("click", () => openCreatePlaylistModal((pl) => { selectedId = pl.id; render(); }));
    render();
  }

  function initHistory() {
    const wrap = document.getElementById("kp-history-wrap");
    const stats = document.getElementById("kp-history-stats");
    const clearBtn = document.getElementById("kp-clear-history-btn");

    function render() {
      const items = S().getHistory().map((h) => ({ ...h, video: V().getById(h.videoId) })).filter((x) => x.video);
      const minsToday = Math.round(S().getScreenTime().secondsToday / 60);
      const completed = items.filter((i) => i.progress >= 0.9).length;
      if (stats) stats.innerHTML = `
        <div class="kp-stat-box"><div class="label">Minutes Today</div><div class="value" style="color:#7b61ff;">${minsToday} min</div></div>
        <div class="kp-stat-box"><div class="label">Videos Watched</div><div class="value" style="color:#ff6b6b;">${items.length}</div></div>
        <div class="kp-stat-box"><div class="label">Finished Episodes</div><div class="value" style="color:#06d6a0;">${completed}</div></div>
        <div class="kp-stat-box"><div class="label">Daily Limit Left</div><div class="value" style="color:#0284c7;">${S().getRemainingMinutes()} min</div></div>`;
      if (clearBtn) clearBtn.style.display = items.length ? "inline-flex" : "none";
      if (!items.length) {
        wrap.innerHTML = `<div class="kp-empty"><img src="${V().assetPath("assets/images/mascot.svg")}" alt="Pip mascot" /><h3>Your watch history is clean!</h3><p>Start watching a story or science video and we'll save your spot.</p><a class="kp-btn kp-btn-primary" href="${V().pagePath("index.html")}">Go Watch Something</a></div>`;
        return;
      }
      const groups = { Today: [], Yesterday: [], Earlier: [] };
      items.forEach((it) => groups[relativeDateLabel(it.watchedAt)].push(it));
      wrap.innerHTML = Object.entries(groups).filter(([, a]) => a.length).map(([label, arr]) => `
        <div class="kp-history-group"><h3>${label}</h3><div class="kp-history-list">
          ${arr.map((it) => {
            const pct = Math.round((it.progress || 0) * 100);
            const href = V().pagePath("video-player.html") + `?id=${encodeURIComponent(it.video.id)}`;
            return `<div class="kp-history-item">
              <a class="kp-history-thumb" href="${href}"><img src="${V().thumbUrl(it.video)}" onerror="this.onerror=null;this.src='${V().assetPath(it.video.thumbnail)}';" alt="${esc(it.video.title)}" /><span class="kp-duration">${esc(it.video.duration)}</span></a>
              <div class="kp-history-info">
                <a href="${href}"><h4>${esc(it.video.title)}</h4></a>
                <p>${esc(it.video.channel)} • ${esc(it.video.category)} • Watched ${relativeTimeAgo(it.watchedAt)}</p>
                <div class="kp-progress-track"><div class="kp-progress-fill" style="width:${pct}%"></div></div>
                <span style="font-size:0.78rem;color:#64748b;font-weight:800;">${pct >= 98 ? "Completed 🎉" : `${pct}% watched`}</span>
              </div>
              <div style="display:flex;gap:8px;align-items:center;">
                <a class="kp-btn kp-btn-primary kp-btn-sm" href="${href}">${pct >= 98 ? "Rewatch" : "Resume"}</a>
                <button type="button" class="kp-icon-btn" data-rm-hist="${esc(it.video.id)}" title="Remove">✕</button>
              </div>
            </div>`;
          }).join("")}
        </div></div>`).join("");
      wrap.querySelectorAll("[data-rm-hist]").forEach((btn) => btn.addEventListener("click", () => { S().removeHistoryItem(btn.dataset.rmHist); toast("Removed from history"); render(); }));
    }
    if (clearBtn) clearBtn.addEventListener("click", () => { if (confirm("Clear your entire watch history?")) { S().clearHistory(); toast("Watch history cleared"); render(); } });
    render();
  }

  function initVideoPlayer() {
    const params = new URLSearchParams(window.location.search);
    const playlistId = params.get("playlist");
    const settings = S().getSettings();
    const visible = V().getVisibleVideos(settings);
    const video = (params.get("id") && V().getById(params.get("id"))) || visible[0] || V().all[0];
    if (!video) return;

    if (!V().isAllowed(video, settings)) {
      document.getElementById("kp-player-root").innerHTML = `<div class="kp-empty"><img src="${V().assetPath("assets/images/mascot.svg")}" alt="Pip mascot" /><h3>This video is resting for now</h3><p>A parent has turned on filters for this age group or topic.</p><a class="kp-btn kp-btn-purple" href="${V().pagePath("index.html")}">Back Home</a></div>`;
      return;
    }

    S().recordWatch(video.id, Math.max(0.08, (S().getProgress(video.id) || 0) / 100));
    document.title = `${video.title} — KidPlay`;
    document.getElementById("kp-vp-title").textContent = video.title;
    document.getElementById("kp-vp-meta").innerHTML = `<span class="kp-cat-pill">${esc(video.category)}</span><span>Ages ${esc(video.ageGroup)}</span><span>• ${esc(video.channel)}</span><span>• ⭐ ${esc(video.rating)}</span><span>• ${esc(video.views)} views</span>`;
    document.getElementById("kp-vp-desc").textContent = video.description;
    document.getElementById("kp-vp-fact").textContent = video.funFact;

    const favBtn = document.getElementById("kp-vp-fav");
    function syncFavBtn() {
      const f = S().isFavourite(video.id);
      favBtn.innerHTML = f ? "❤️ Saved" : "🤍 Favourite";
      favBtn.classList.toggle("kp-btn-primary", f);
      favBtn.classList.toggle("kp-btn-ghost", !f);
    }
    syncFavBtn();
    favBtn.addEventListener("click", () => { toast(S().toggleFavourite(video.id) ? "Added to Favourites ❤️" : "Removed from Favourites"); syncFavBtn(); });
    document.getElementById("kp-vp-pl").addEventListener("click", () => openAddToPlaylistModal(video.id));

    const quizBox = document.getElementById("kp-vp-quiz");
    if (video.quiz && quizBox) {
      quizBox.innerHTML = `<h3>🧠 Quick Brain Quiz!</h3><p style="font-weight:700;font-size:0.94rem;">${esc(video.quiz.question)}</p><div class="kp-quiz-options">${video.quiz.options.map((opt, idx) => `<button type="button" class="kp-quiz-opt" data-opt="${idx}">${esc(opt)}</button>`).join("")}</div><div class="kp-quiz-feedback" id="kp-quiz-feedback"></div>`;
      quizBox.querySelectorAll(".kp-quiz-opt").forEach((btn) => btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.opt);
        const correct = idx === video.quiz.answerIndex;
        quizBox.querySelectorAll(".kp-quiz-opt").forEach((b, i) => { b.classList.remove("correct", "wrong"); if (i === video.quiz.answerIndex) b.classList.add("correct"); else if (i === idx && !correct) b.classList.add("wrong"); });
        quizBox.querySelector("#kp-quiz-feedback").textContent = correct ? "Awesome job! You got it right! 🎉" : "Nice try! Check the green answer and keep exploring!";
      }));
    }

    const chapWrap = document.getElementById("kp-vp-chapters");
    if (chapWrap) chapWrap.innerHTML = video.chapters.map((ch, idx) => `<button type="button" class="kp-chapter-btn ${idx === 0 ? "active" : ""}" data-seek="${ch.time}"><span>${idx + 1}. ${esc(ch.label)}</span><span style="color:#64748b;">${formatTime(ch.time)}</span></button>`).join("");

    const playlist = playlistId ? S().getPlaylistById(playlistId) : null;
    const queueVideos = playlist ? playlist.videoIds.map((id) => V().getById(id)).filter((v) => v && V().isAllowed(v, settings)) : visible.filter((v) => v.id !== video.id).slice(0, 6);
    document.getElementById("kp-upnext-heading").textContent = playlist ? `${playlist.icon} ${playlist.name}` : "Up Next";
    const upNextWrap = document.getElementById("kp-vp-upnext");
    if (upNextWrap) upNextWrap.innerHTML = queueVideos.map((qv) => `<a class="kp-upnext-item ${qv.id === video.id ? "current" : ""}" href="${V().pagePath("video-player.html")}?id=${encodeURIComponent(qv.id)}${playlist ? `&playlist=${encodeURIComponent(playlist.id)}` : ""}"><img src="${V().thumbUrl(qv)}" onerror="this.onerror=null;this.src='${V().assetPath(qv.thumbnail)}';" alt="${esc(qv.title)}" /><div class="kp-upnext-info"><h4>${esc(qv.title)}</h4><span>${esc(qv.channel)} • ${esc(qv.duration)}</span></div></a>`).join("");

    const iframe = document.getElementById("kp-player-iframe");
    const localVideo = document.getElementById("kp-player-local-video");
    const localInput = document.getElementById("kp-local-mp4-input");
    const customAudio = document.getElementById("kp-custom-audio");
    const audioInput = document.getElementById("kp-local-audio-input");
    const voiceBtn = document.getElementById("kp-ctrl-voice");
    const modeBar = document.getElementById("kp-mode-bar");
    const modeMp4Btn = document.getElementById("kp-mode-mp4");
    const modeYtBtn = document.getElementById("kp-mode-yt");
    const modeCanvasBtn = document.getElementById("kp-mode-canvas");
    const ytExternal = document.getElementById("kp-yt-external");
    const noticeBar = document.getElementById("kp-player-notice");
    const controlsBar = document.getElementById("kp-player-controls");
    const canvas = document.getElementById("kp-player-canvas");
    const ctx = canvas.getContext("2d");
    const stage = document.getElementById("kp-player-stage");
    const bigPlay = document.getElementById("kp-player-bigplay");
    const playBtn = document.getElementById("kp-ctrl-play");
    const scrub = document.getElementById("kp-scrub-bar");
    const timeLabel = document.getElementById("kp-time-label");
    const muteBtn = document.getElementById("kp-ctrl-mute");
    const volBar = document.getElementById("kp-vol-bar");
    const speedBtn = document.getElementById("kp-ctrl-speed");
    const theaterBtn = document.getElementById("kp-ctrl-theater");
    const fullBtn = document.getElementById("kp-ctrl-full");
    const layoutEl = document.getElementById("kp-player-layout");

    // -------- Nursery Rhyme Melodies & Sing-Along Lyrics (Web Audio) --------
    const NOTE = {
      C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
      C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, R: 0
    };

    const MELODIES = {
      twinkle: {
        tempo: 118,
        notes: [
          ["C4",1],["C4",1],["G4",1],["G4",1],["A4",1],["A4",1],["G4",2],
          ["F4",1],["F4",1],["E4",1],["E4",1],["D4",1],["D4",1],["C4",2],
          ["G4",1],["G4",1],["F4",1],["F4",1],["E4",1],["E4",1],["D4",2],
          ["G4",1],["G4",1],["F4",1],["F4",1],["E4",1],["E4",1],["D4",2]
        ],
        lyrics: [
          "Twinkle, twinkle, little star ✨",
          "How I wonder what you are!",
          "Up above the world so high 🌟",
          "Like a diamond in the sky!"
        ]
      },
      abc: {
        tempo: 122,
        notes: [
          ["C4",1],["C4",1],["G4",1],["G4",1],["A4",1],["A4",1],["G4",2],
          ["F4",1],["F4",1],["E4",1],["E4",1],["D4",1],["D4",1],["C4",2],
          ["G4",1],["F4",1],["E4",1],["D4",1],["G4",1],["F4",1],["E4",1],["D4",1],
          ["C4",1],["C4",1],["G4",1],["G4",1],["A4",1],["A4",1],["G4",2]
        ],
        lyrics: [
          "A - B - C - D - E - F - G 🎵",
          "H - I - J - K - L - M - N - O - P!",
          "Q - R - S,  T - U - V!",
          "W - X,  Y and Z! Now I know my ABCs! 🎉"
        ]
      },
      bus: {
        tempo: 132,
        notes: [
          ["C4",0.75],["F4",1],["F4",0.5],["F4",0.5],["F4",1],["A4",1],["C5",1],["A4",1],["F4",2],
          ["G4",1],["E4",1],["C4",2],["C5",1],["A4",1],["F4",2],
          ["C4",0.75],["F4",1],["F4",0.5],["F4",0.5],["F4",1],["A4",1],["C5",1],["A4",1],["F4",2]
        ],
        lyrics: [
          "The wheels on the bus go round and round 🚌",
          "Round and round, round and round!",
          "The horn on the bus goes beep, beep, beep!",
          "All through the town! 🎶"
        ]
      },
      shark: {
        tempo: 126,
        notes: [
          ["D4",1],["E4",1],["G4",0.5],["G4",0.5],["G4",0.5],["G4",0.5],["G4",0.5],["G4",0.5],["G4",1],
          ["D4",1],["E4",1],["G4",0.5],["G4",0.5],["G4",0.5],["G4",0.5],["G4",0.5],["G4",0.5],["G4",1],
          ["G4",0.5],["G4",0.5],["G4",0.5],["F#4",0.5],["E4",1],["D4",2]
        ],
        lyrics: [
          "Baby shark, doo doo doo doo doo doo 🦈",
          "Mommy shark, doo doo doo doo doo doo!",
          "Daddy shark, doo doo doo doo doo doo!",
          "Let's go hunt & swim safe at last! 🌊"
        ]
      },
      bath: {
        tempo: 124,
        notes: [
          ["C4",1],["E4",1],["G4",0.5],["G4",0.5],["G4",0.5],["G4",0.5],["E4",1],["C4",1],
          ["D4",1],["F4",1],["A4",0.5],["A4",0.5],["A4",0.5],["A4",0.5],["F4",1],["D4",1],
          ["G4",1],["E4",1],["C4",1],["E4",1],["G4",2],["C5",2]
        ],
        lyrics: [
          "Wash my hair, doo doo doo doo doo doo 🛁",
          "Scrub my hands & face so clean!",
          "Splash with rubber ducky in the bubbles!",
          "Squeaky clean from head to toe! 🫧"
        ]
      },
      macdonald: {
        tempo: 128,
        notes: [
          ["G4",1],["G4",1],["G4",1],["D4",1],["E4",1],["E4",1],["D4",2],
          ["B4",1],["B4",1],["A4",1],["A4",1],["G4",3],["R",1],
          ["D4",1],["G4",1],["G4",1],["G4",1],["D4",1],["E4",1],["E4",1],["D4",2]
        ],
        lyrics: [
          "Old MacDonald had a farm, E-I-E-I-O! 🐮",
          "And on his farm he had a cow, E-I-E-I-O!",
          "With a moo-moo here and a moo-moo there!",
          "Everywhere a moo-moo, E-I-E-I-O! 🌾"
        ]
      },
      johny: {
        tempo: 124,
        notes: [
          ["C4",1],["E4",1],["G4",1],["E4",1],["C4",1],["G4",1],["F4",2],
          ["D4",1],["F4",1],["A4",1],["F4",1],["D4",1],["A4",1],["G4",2],
          ["C5",1],["G4",1],["E4",1],["C4",1],["G4",1],["D4",1],["C4",2]
        ],
        lyrics: [
          "Johny, Johny! — Yes, Papa! 🍭",
          "Eating sugar? — No, Papa!",
          "Telling lies? — No, Papa!",
          "Open your mouth! — Ha, ha, ha! 😄"
        ]
      },
      phonics: {
        tempo: 122,
        notes: [
          ["C4",1],["E4",1],["G4",1],["G4",1],["A4",1],["G4",1],["E4",2],
          ["F4",1],["A4",1],["G4",1],["E4",1],["D4",1],["E4",1],["C4",2]
        ],
        lyrics: [
          "A is for Apple, a - a - apple! 🍎",
          "B is for Ball, b - b - ball! ⚽",
          "C is for Cat, c - c - cat! 🐱",
          "D is for Duck, d - d - duck! 🦆"
        ]
      },
      telugu_parrot: {
        tempo: 124,
        notes: [
          ["E4",1],["G4",1],["A4",1],["G4",1],["E4",1],["D4",1],["E4",2],
          ["G4",1],["A4",1],["C5",1],["A4",1],["G4",1],["E4",1],["D4",2],
          ["C4",1],["E4",1],["G4",1],["A4",1],["G4",1],["E4",1],["C4",2]
        ],
        lyrics: [
          "చిట్టి చిలకమ్మ అమ్మ కొట్టిందా?  (Chitti Chilakamma!) 🦜",
          "తోటకెళ్ళావా? పండు తెచ్చావా?  (Thotaki vellava?)",
          "గూటిలో పెట్టావా? గుటుక్కుమన్నావా?  (Gutilo pettava?)",
          "Little green parrot, sing along with joy! 💛"
        ]
      },
      telugu_rain: {
        tempo: 118,
        notes: [
          ["G4",1],["G4",1],["E4",1],["G4",1],["A4",1],["G4",1],["E4",2],
          ["F4",1],["F4",1],["D4",1],["F4",1],["G4",1],["F4",1],["D4",2],
          ["C4",1],["E4",1],["G4",1],["E4",1],["D4",1],["D4",1],["C4",2]
        ],
        lyrics: [
          "వాన వాన వల్లప్పా, వాకిలి తిరుగు చెల్లెప్పా! 🌧️",
          "Vaana Vaana Vallappa — Dance in the gentle rain!",
          "తిరుగు తిరుగు తిమ్మప్పా, తిరుపతి కాయ వలెప్పా!",
          "Splash in the puddles with paper boats! ☂️"
        ]
      },
      telugu_horse: {
        tempo: 138,
        notes: [
          ["C4",0.75],["E4",0.75],["G4",0.75],["G4",0.75],["A4",1],["G4",1],["E4",1],
          ["D4",0.75],["F4",0.75],["A4",0.75],["A4",0.75],["G4",1],["F4",1],["E4",1],
          ["C4",1],["G4",1],["E4",1],["G4",1],["C5",2]
        ],
        lyrics: [
          "చల్ చల్ గుర్రం చలాకి గుర్రం!  (Chal Chal Gurram!) 🐴",
          "చక్కని గుర్రం చందమామ గుర్రం!",
          "Gallop, gallop across the sunny green meadow!",
          "Clap your hands and bounce to the beat! 🎶"
        ]
      },
      playful: {
        tempo: 116,
        notes: [
          ["C4",1],["E4",1],["G4",1],["E4",1],["A4",1],["G4",1],["E4",2],
          ["F4",1],["A4",1],["G4",1],["F4",1],["E4",1],["D4",1],["C4",2]
        ],
        lyrics: [
          "Let's explore and learn something awesome! 🚀",
          "Curious minds discover magic every day!",
          "Tap along and check the Fun Fact below! 💡",
          "Try the Quick Brain Quiz when you're ready! 🧠"
        ]
      }
    };

    const SONG_MAP = {
      "cm-01": "bus",
      "cm-02": "bath",
      "cm-03": "shark",
      "cm-04": "abc",
      "cm-05": "bus",
      "cm-06": "abc",
      "tl-01": "telugu_parrot",
      "tl-02": "telugu_rain",
      "tl-03": "telugu_horse",
      "tl-04": "telugu_parrot",
      "en-01": "twinkle",
      "en-02": "macdonald",
      "en-03": "johny",
      "en-04": "phonics",
      "en-05": "macdonald",
      "en-06": "twinkle",
      "en-07": "telugu_rain",
      "en-08": "shark",
      "kp-02": "twinkle",
      "kp-09": "twinkle"
    };

    const activeSong = MELODIES[SONG_MAP[video.id] || "playful"];

    // -------- Real Audio (.mp3 / .ogg) Engine (no synthetic beeps or robotic voice) --------
    let volumeLevel = volBar ? Number(volBar.value) : 1;
    let hasCustomAudio = Boolean(video.mp3Url || video.localAudio);
    let audioObjectUrl = null;
    if (hasCustomAudio && customAudio) {
      customAudio.src = video.localAudio ? V().assetPath(video.localAudio) : video.mp3Url;
      customAudio.loop = false;
      customAudio.muted = false;
      customAudio.volume = volumeLevel;
    }

    function stopAudioLoop() {
      if (customAudio && !customAudio.paused) customAudio.pause();
    }

    function startAudioLoop() {
      if (!playing || mode !== "canvas") return;
      if (hasCustomAudio && customAudio && customAudio.src) {
        customAudio.muted = muted;
        customAudio.volume = volumeLevel;
        customAudio.playbackRate = speeds[speedIdx];
        customAudio.play().catch(() => {});
      }
    }

    function speakLyric() { /* Disabled — real MP3/MP4 audio only */ }
    function stopSpeech() { /* Disabled */ }
    function ensureAudio() { return null; }
    let lastSpokenLyric = -1;
    let ytTimer = null;
    let localObjectUrl = null;

    // -------- Player Mode Switching (mp4 | youtube | local | canvas) --------
    const isFileProtocol = window.location.protocol === "file:";
    const hasYouTube = Boolean(video.youtubeId);
    const hasDirectMp4 = Boolean(video.mp4Url || video.localFile);
    const directMp4Src = video.localFile ? V().assetPath(video.localFile) : (video.mp4Url || "");
    let mode = "canvas"; // "mp4" | "youtube" | "local" | "canvas"

    function showNotice(html) {
      if (!noticeBar) return;
      if (!html) { noticeBar.style.display = "none"; noticeBar.innerHTML = ""; return; }
      noticeBar.style.display = "block";
      noticeBar.innerHTML = html;
    }

    function bindHtml5Tracking(videoEl) {
      if (!videoEl || videoEl.dataset.kpTracked) return;
      videoEl.dataset.kpTracked = "1";
      videoEl.addEventListener("timeupdate", () => {
        if (videoEl.duration > 0 && Math.floor(videoEl.currentTime) % 5 === 0) {
          S().recordWatch(video.id, videoEl.currentTime / videoEl.duration);
        }
      });
      videoEl.addEventListener("error", () => {
        if (mode === "mp4") {
          showNotice("⚠️ This external MP4 stream could not load in your browser right now. Switching to <strong>YouTube / Cartoon View</strong> — or click <strong>📁 Load Real MP4</strong> to play a local file.");
          if (hasYouTube && !isFileProtocol) setPlayerMode("youtube");
          else setPlayerMode("canvas", false);
        }
      });
    }

    function setPlayerMode(nextMode, autoStart = false) {
      mode = nextMode;
      if (ytTimer) { clearInterval(ytTimer); ytTimer = null; }

      if (mode === "mp4" && hasDirectMp4 && localVideo) {
        playing = false;
        stopAudioLoop();
        iframe.style.display = "none";
        iframe.src = "";
        canvas.style.display = "none";
        controlsBar.style.display = "none";
        bigPlay.classList.add("hidden");
        stage.style.cursor = "default";
        if (localVideo.getAttribute("src") !== directMp4Src) {
          localVideo.src = directMp4Src;
          localVideo.load();
        }
        localVideo.poster = V().thumbUrl(video);
        localVideo.muted = false;
        localVideo.volume = 1;
        localVideo.style.display = "block";
        bindHtml5Tracking(localVideo);
        showNotice("🎬 Loading <strong>MP4 stream</strong> from Archive.org... (If it stays blank or slow on your network, click <strong>📺 YouTube</strong> or <strong>📁 Load Real MP4</strong>.)");
        const mp4Timeout = setTimeout(() => {
          if (mode === "mp4" && localVideo.readyState < 2) {
            showNotice("⚠️ The external MP4 stream is taking too long to respond. Click <strong>📺 YouTube</strong> for instant video + audio, or <strong>📁 Load Real MP4</strong>.");
          }
        }, 6000);
        localVideo.addEventListener("loadeddata", () => {
          clearTimeout(mp4Timeout);
          if (mode === "mp4") showNotice("🎬 Playing full <strong>HTML5 MP4 video with original audio</strong> directly inside KidPlay!");
        }, { once: true });
        ytTimer = setInterval(() => {
          if (mode !== "mp4" || localVideo.paused || document.hidden) return;
          S().addScreenSeconds(10, video.categoryId);
          updateHeaderStats();
          checkScreenLimits("video-player");
        }, 10000);
      } else if (mode === "youtube" && hasYouTube) {
        playing = false;
        stopAudioLoop();
        if (localVideo) { localVideo.pause(); localVideo.style.display = "none"; }
        canvas.style.display = "none";
        controlsBar.style.display = "none";
        bigPlay.classList.add("hidden");
        stage.style.cursor = "default";
        iframe.style.display = "block";
        const originParam = window.location.origin && window.location.origin !== "null" ? `&origin=${encodeURIComponent(window.location.origin)}` : "";
        iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(video.youtubeId)}?rel=0&playsinline=1&modestbranding=1${originParam}`;
        iframe.title = video.title;
        if (isFileProtocol) {
          showNotice("💡 Opened via <code>file://</code> — YouTube blocks embeds from local files. Open with <strong>VS Code Live Server</strong> (<code>http://localhost</code>) or click <strong>📁 Play Local MP4</strong>.");
        } else if (video.altYoutubeId) {
          showNotice(`ℹ️ If this upload says <em>Watch on YouTube</em>, try the <button type="button" id="kp-try-alt-yt" style="background:none;border:none;color:#ffd166;font-weight:800;text-decoration:underline;cursor:pointer;padding:0;">alternate video stream</button> or <strong>📁 Play Local MP4</strong>.`);
          const altBtn = document.getElementById("kp-try-alt-yt");
          if (altBtn) altBtn.addEventListener("click", () => {
            const originP = window.location.origin && window.location.origin !== "null" ? `&origin=${encodeURIComponent(window.location.origin)}` : "";
            iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(video.altYoutubeId)}?rel=0&playsinline=1&modestbranding=1${originP}`;
            toast("Switched to alternate video stream!");
          });
        } else {
          showNotice("ℹ️ If YouTube says <em>Watch on YouTube</em>, that channel restricts embedding on external websites. Use <strong>📁 Play Local MP4</strong> to play any downloaded video right here with real audio &amp; video!");
        }
        ytTimer = setInterval(() => {
          if (mode !== "youtube" || document.hidden) return;
          S().addScreenSeconds(10, video.categoryId);
          updateHeaderStats();
          checkScreenLimits("video-player");
        }, 10000);
      } else if (mode === "local" && localVideo && localVideo.src) {
        playing = false;
        stopAudioLoop();
        iframe.style.display = "none";
        iframe.src = "";
        canvas.style.display = "none";
        controlsBar.style.display = "none";
        bigPlay.classList.add("hidden");
        stage.style.cursor = "default";
        localVideo.muted = false;
        localVideo.volume = 1;
        localVideo.style.display = "block";
        bindHtml5Tracking(localVideo);
        localVideo.play().catch(() => {});
        showNotice("📁 Playing your local MP4 video with full original audio right inside KidPlay!");
      } else {
        mode = "canvas";
        iframe.style.display = "none";
        iframe.src = "";
        if (localVideo) { localVideo.pause(); localVideo.style.display = "none"; }
        canvas.style.display = "block";
        controlsBar.style.display = "flex";
        stage.style.cursor = "pointer";
        if (!hasCustomAudio) {
          showNotice("🎬 <strong>Cartoon View</strong> (real audio disabled until you load a file). Click <strong>🎧 Load Real MP3</strong> or <strong>📁 Load Real MP4</strong> to play your own real song audio/video right inside KidPlay.");
        } else {
          showNotice("🎧 Playing your <strong>real MP3/OGG audio</strong> synced with KidPlay's cartoon animation!");
        }
        if (autoStart) { playing = true; startAudioLoop(); }
        syncUI();
      }

      if (modeMp4Btn) modeMp4Btn.classList.toggle("active", mode === "mp4");
      if (modeYtBtn) modeYtBtn.classList.toggle("active", mode === "youtube");
      if (modeCanvasBtn) modeCanvasBtn.classList.toggle("active", mode === "canvas");
    }

    if (modeBar) {
      modeBar.style.display = "flex";
      if (modeMp4Btn) {
        modeMp4Btn.style.display = hasDirectMp4 ? "inline-flex" : "none";
        modeMp4Btn.addEventListener("click", () => setPlayerMode("mp4"));
      }
      if (modeYtBtn) {
        modeYtBtn.style.display = hasYouTube ? "inline-flex" : "none";
        modeYtBtn.addEventListener("click", () => setPlayerMode("youtube"));
      }
      if (modeCanvasBtn) {
        modeCanvasBtn.addEventListener("click", () => setPlayerMode("canvas", true));
      }
      if (ytExternal) {
        ytExternal.style.display = hasYouTube ? "inline-flex" : "none";
        if (hasYouTube) ytExternal.href = `https://www.youtube.com/watch?v=${encodeURIComponent(video.youtubeId)}`;
      }
      if (localInput) {
        localInput.addEventListener("change", () => {
          const file = localInput.files && localInput.files[0];
          if (!file || !localVideo) return;
          if (localObjectUrl) URL.revokeObjectURL(localObjectUrl);
          localObjectUrl = URL.createObjectURL(file);
          localVideo.src = localObjectUrl;
          setPlayerMode("local");
          toast(`Playing "${file.name}" inside KidPlay!`);
        });
      }
      if (audioInput && customAudio) {
        audioInput.addEventListener("change", () => {
          const file = audioInput.files && audioInput.files[0];
          if (!file) return;
          if (audioObjectUrl) URL.revokeObjectURL(audioObjectUrl);
          audioObjectUrl = URL.createObjectURL(file);
          customAudio.src = audioObjectUrl;
          customAudio.loop = true;
          customAudio.controls = true;
          customAudio.style.display = "block";
          hasCustomAudio = true;
          setPlayerMode("canvas", true);
          showNotice(`🎧 Playing real audio <strong>${esc(file.name)}</strong> synced with KidPlay's cartoon animation!`);
          toast(`Audio loaded! Playing with animation.`);
        });
      }
    }

    const totalSec = video.durationSeconds;
    let currentTime = Math.min(totalSec * 0.9, (S().getProgress(video.id) / 100) * totalSec);
    if (currentTime > totalSec - 10) currentTime = 0;
    let playing = false, muted = false, speedIdx = 1, lastFrame = performance.now(), accumStoreSec = 0;
    const speeds = [0.75, 1, 1.25, 1.5];
    scrub.max = String(totalSec);

    function currentChapter() {
      let active = video.chapters[0];
      for (const ch of video.chapters) if (currentTime >= ch.time) active = ch;
      return active;
    }

    function drawScene(t) {
      const w = canvas.width, h = canvas.height;
      const theme = video.animationTheme;
      const songKey = SONG_MAP[video.id] || video.animationTheme;
      const p = t * 0.002 * (playing ? speeds[speedIdx] : 0.15);

      // Helper for fluffy cartoon clouds
      function drawCloud(cx, cy, s) {
        ctx.fillStyle = "rgba(255,255,255,0.92)";
        ctx.beginPath();
        ctx.arc(cx, cy, 24 * s, 0, Math.PI * 2);
        ctx.arc(cx + 22 * s, cy - 10 * s, 28 * s, 0, Math.PI * 2);
        ctx.arc(cx + 48 * s, cy, 22 * s, 0, Math.PI * 2);
        ctx.fill();
      }

      if (songKey === "bus") {
        // Sky, sun, scrolling clouds, rolling hills, road, smiling yellow school bus!
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, "#38BDF8"); sky.addColorStop(1, "#BAE6FD");
        ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#FFD166"; ctx.beginPath(); ctx.arc(w - 130, 90, 52, 0, Math.PI * 2); ctx.fill();
        for (let i = 0; i < 3; i++) drawCloud(((i * 360 - p * 42) % (w + 180) + w + 180) % (w + 180) - 90, 88 + (i % 2) * 38, 1);
        ctx.fillStyle = "#22C55E"; ctx.fillRect(0, h - 185, w, 90);
        ctx.fillStyle = "#475569"; ctx.fillRect(0, h - 120, w, 120);
        for (let i = 0; i < 8; i++) {
          const dx = ((i * 150 - p * 120) % (w + 150) + w + 150) % (w + 150) - 75;
          ctx.fillStyle = "#FFD166"; ctx.fillRect(dx, h - 68, 70, 10);
        }
        // Scrolling trees
        for (let i = 0; i < 4; i++) {
          const tx = ((i * 280 - p * 70) % (w + 140) + w + 140) % (w + 140) - 70;
          ctx.fillStyle = "#78350F"; ctx.fillRect(tx, h - 220, 18, 48);
          ctx.fillStyle = "#16A34A"; ctx.beginPath(); ctx.arc(tx + 9, h - 236, 36, 0, Math.PI * 2); ctx.fill();
        }
        // Bouncing yellow school bus
        const by = h - 296 + Math.sin(p * 6) * 5;
        ctx.fillStyle = "#FFD166"; ctx.strokeStyle = "#1F2937"; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.roundRect(220, by, 520, 186, 38); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FF9F43"; ctx.fillRect(224, by + 114, 512, 24);
        for (let i = 0; i < 4; i++) {
          ctx.fillStyle = "#7DD3FC";
          ctx.beginPath(); ctx.roundRect(256 + i * 114, by + 30, 90, 68, 14); ctx.fill(); ctx.stroke();
          // Wipers / happy passenger dots
          ctx.fillStyle = ["#FF6B6B", "#7B61FF", "#06D6A0", "#F472B6"][i];
          ctx.beginPath(); ctx.arc(301 + i * 114, by + 76 + Math.sin(p * 5 + i) * 4, 16, 0, Math.PI * 2); ctx.fill();
        }
        // Spinning wheels
        [345, 615].forEach((wx) => {
          ctx.save(); ctx.translate(wx, h - 110); ctx.rotate(p * 5);
          ctx.fillStyle = "#1F2937"; ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#E2E8F0"; ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#FF6B6B"; ctx.fillRect(-4, -18, 8, 36);
          ctx.restore();
        });
      } else if (songKey === "bath") {
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, "#06B6D4"); bg.addColorStop(1, "#0284C7");
        ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 20; i++) {
          const bx = (i * 58 + Math.sin(p * 1.4 + i) * 26) % w;
          const by = h - ((t * 0.09 + i * 44) % h);
          ctx.fillStyle = "rgba(255,255,255,0.32)"; ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(bx, by, 14 + (i % 18), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        // Bobbing ducky
        const dy = 215 + Math.sin(p * 3) * 14;
        ctx.save(); ctx.translate(w / 2, dy); ctx.rotate(Math.sin(p * 2.5) * 0.08);
        ctx.fillStyle = "#FFD166"; ctx.strokeStyle = "#1F2937"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.ellipse(0, 32, 74, 48, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(-40, -16, 40, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FF9F43"; ctx.beginPath(); ctx.moveTo(-76, -18); ctx.lineTo(-104, -6); ctx.lineTo(-76, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#1F2937"; ctx.beginPath(); ctx.arc(-50, -24, 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        // White bathtub
        ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#1F2937"; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.roundRect(200, 290, 560, 150, [16, 16, 80, 80]); ctx.fill(); ctx.stroke();
        for (let i = 0; i < 8; i++) {
          ctx.fillStyle = i % 2 ? "#E0F2FE" : "#FFFFFF";
          ctx.beginPath(); ctx.arc(240 + i * 68, 286 + Math.sin(p * 4 + i) * 6, 36, 0, Math.PI * 2); ctx.fill();
        }
      } else if (songKey === "shark") {
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, "#0EA5E9"); bg.addColorStop(1, "#0369A1");
        ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
        // Seaweed
        for (let i = 0; i < 6; i++) {
          ctx.strokeStyle = "#10B981"; ctx.lineWidth = 18; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(80 + i * 165, h);
          ctx.quadraticCurveTo(80 + i * 165 + Math.sin(p * 2 + i) * 30, h - 80, 80 + i * 165, h - 150);
          ctx.stroke();
        }
        // Family of sharks swimming!
        [
          { y: 170, s: 0.72, col: "#FFD166", sp: 80, off: 0 },
          { y: 270, s: 1.0, col: "#F472B6", sp: 65, off: 260 },
          { y: 345, s: 0.85, col: "#38BDF8", sp: 55, off: 520 }
        ].forEach((sh) => {
          const sx = ((sh.off + p * sh.sp) % (w + 260)) - 130;
          ctx.save(); ctx.translate(sx, sh.y + Math.sin(p * 3 + sh.off) * 14); ctx.scale(sh.s, sh.s);
          ctx.fillStyle = sh.col; ctx.strokeStyle = "#1F2937"; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.ellipse(0, 0, 88, 44, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(-10, -40); ctx.lineTo(-28, -82); ctx.lineTo(18, -36); ctx.closePath(); ctx.fill(); ctx.stroke();
          const wag = Math.sin(p * 8) * 12;
          ctx.beginPath(); ctx.moveTo(-82, 0); ctx.lineTo(-124, -34 + wag); ctx.lineTo(-114, wag * 0.4); ctx.lineTo(-124, 34 + wag); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#1F2937"; ctx.beginPath(); ctx.arc(48, -10, 7, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(50, -13, 2.5, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        });
      } else if (songKey === "telugu_parrot") {
        // Sunny mango orchard + animated flapping green parrot!
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, "#FEF08A"); sky.addColorStop(1, "#FDBA74");
        ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#F59E0B"; ctx.beginPath(); ctx.arc(140, 100, 56, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#78350F"; ctx.lineWidth = 28; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(0, 310); ctx.quadraticCurveTo(480, 260, w, 320); ctx.stroke();
        // Golden hanging mangoes
        [240, 690, 760].forEach((mx, i) => {
          ctx.save(); ctx.translate(mx, 310 + Math.sin(p * 2.5 + i) * 6);
          ctx.fillStyle = "#FACC15"; ctx.strokeStyle = "#1F2937"; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.ellipse(0, 28, 32, 40, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.restore();
        });
        // Flapping happy Chitti Chilakamma!
        const py = 224 + Math.sin(p * 3.5) * 8;
        ctx.save(); ctx.translate(480, py);
        ctx.fillStyle = "#22C55E"; ctx.strokeStyle = "#1F2937"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.ellipse(0, 20, 64, 82, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Animated wing flap
        ctx.save(); ctx.translate(18, 8); ctx.rotate(Math.sin(p * 6) * 0.35);
        ctx.fillStyle = "#86EFAC"; ctx.beginPath(); ctx.ellipse(26, 20, 28, 52, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = "#16A34A"; ctx.beginPath(); ctx.arc(-8, -56, 46, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FF6B6B"; ctx.beginPath(); ctx.moveTo(-50, -56); ctx.quadraticCurveTo(-92, -46, -54, -30); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#1F2937"; ctx.beginPath(); ctx.arc(-20, -64, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(-18, -67, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (songKey === "telugu_rain") {
        // Vaana Vaana Vallappa: rain clouds, falling raindrops, bright umbrella & boat!
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, "#0284C7"); sky.addColorStop(1, "#38BDF8");
        ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
        drawCloud(200, 92, 1.4); drawCloud(620, 98, 1.3);
        ctx.fillStyle = "#E0F2FE";
        for (let i = 0; i < 36; i++) {
          const rx = (i * 34 + p * 20) % w;
          const ry = ((i * 55 + t * 0.35 * (playing ? 1 : 0.2)) % (h - 100));
          ctx.fillRect(rx, ry, 4, 22);
        }
        // Colorful Umbrella bobbing
        const uy = 300 + Math.sin(p * 3) * 10;
        ctx.strokeStyle = "#1F2937"; ctx.lineWidth = 8;
        ctx.beginPath(); ctx.moveTo(480, uy); ctx.lineTo(480, uy + 95); ctx.stroke();
        ctx.fillStyle = "#FF6B6B"; ctx.beginPath(); ctx.arc(480, uy, 128, Math.PI, 0); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FFD166"; ctx.beginPath(); ctx.arc(480, uy, 64, Math.PI, 0); ctx.fill(); ctx.stroke();
        // Paper boat floating
        const bx = ((p * 80) % (w + 140)) - 70;
        ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.moveTo(bx - 42, 412); ctx.lineTo(bx + 42, 412); ctx.lineTo(bx + 26, 434); ctx.lineTo(bx - 26, 434); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FFD166"; ctx.beginPath(); ctx.moveTo(bx, 376); ctx.lineTo(bx + 28, 412); ctx.lineTo(bx - 28, 412); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if (songKey === "telugu_horse") {
        // Galloping toy horse across sunny hills!
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, "#FDE68A"); sky.addColorStop(1, "#FB923C");
        ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#FFD166"; ctx.beginPath(); ctx.arc(780, 96, 52, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#16A34A"; ctx.fillRect(0, 320, w, h - 320);
        const hx = ((p * 110) % (w + 220)) - 110;
        const hy = 250 + Math.abs(Math.sin(p * 7)) * -32;
        ctx.save(); ctx.translate(hx, hy);
        ctx.fillStyle = "#D97706"; ctx.strokeStyle = "#1F2937"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.roundRect(-70, -10, 140, 74, 34); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(38, -68, 50, 76, 22); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(76, -68, 36, 24, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#1F2937"; ctx.beginPath(); ctx.arc(82, -74, 5, 0, Math.PI * 2); ctx.fill();
        const legSwing = Math.sin(p * 10) * 20;
        ctx.fillStyle = "#B45309";
        ctx.fillRect(-48 + legSwing, 54, 22, 54);
        ctx.fillRect(28 - legSwing, 54, 22, 54);
        ctx.restore();
      } else if (songKey === "twinkle" || theme === "night" || theme === "space") {
        // Twinkling smiling star / planet night scene
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, "#0F172A"); sky.addColorStop(0.6, "#312E81"); sky.addColorStop(1, "#6D28D9");
        ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 42; i++) {
          const r = 2 + (i % 4) + Math.sin(p * 3 + i) * 1.4;
          ctx.fillStyle = i % 3 === 0 ? "#FFD166" : "#FFFFFF";
          ctx.beginPath(); ctx.arc((i * 89) % w, (i * 47) % (h - 110), Math.max(1, r), 0, Math.PI * 2); ctx.fill();
        }
        // Giant glowing smiling star
        ctx.save(); ctx.translate(w / 2, 232 + Math.sin(p * 2.5) * 14);
        const sc = 1 + Math.sin(p * 3.5) * 0.08;
        ctx.scale(sc, sc);
        ctx.fillStyle = "#FFD166"; ctx.strokeStyle = "#1F2937"; ctx.lineWidth = 5;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const rad = i % 2 === 0 ? 115 : 52;
          const ang = (i * Math.PI) / 5 - Math.PI / 2;
          if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#1F2937";
        ctx.beginPath(); ctx.arc(-26, -12, 8, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(26, -12, 8, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(0, 12, 26, 0.2, Math.PI - 0.2); ctx.stroke();
        ctx.restore();
      } else if (songKey === "abc" || songKey === "phonics") {
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, "#4ADE80"); bg.addColorStop(1, "#38BDF8");
        ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
        const letters = ["A", "B", "C", "D"];
        const cols = ["#FF6B6B", "#FFD166", "#7B61FF", "#06D6A0"];
        letters.forEach((lt, i) => {
          const by = 180 + Math.abs(Math.sin(p * 3.5 + i * 0.8)) * -52;
          ctx.fillStyle = cols[i]; ctx.strokeStyle = "#1F2937"; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.roundRect(140 + i * 180, by, 130, 130, 28); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#FFFFFF"; ctx.font = "800 72px Fredoka, Nunito, sans-serif"; ctx.textAlign = "center";
          ctx.fillText(lt, 205 + i * 180, by + 90);
        });
        ctx.textAlign = "left";
      } else if (songKey === "macdonald") {
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, "#38BDF8"); sky.addColorStop(1, "#BAE6FD");
        ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
        drawCloud(140 + Math.sin(p) * 30, 90, 1.1);
        ctx.fillStyle = "#FFD166"; ctx.beginPath(); ctx.arc(w - 130, 88, 48, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#22C55E"; ctx.fillRect(0, 320, w, h - 320);
        // Red Barn
        ctx.fillStyle = "#EF4444"; ctx.strokeStyle = "#1F2937"; ctx.lineWidth = 5;
        ctx.fillRect(310, 195, 340, 185); ctx.strokeRect(310, 195, 340, 185);
        ctx.fillStyle = "#DC2626"; ctx.beginPath(); ctx.moveTo(280, 195); ctx.lineTo(480, 90); ctx.lineTo(680, 195); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FFFFFF"; ctx.fillRect(425, 255, 110, 125); ctx.strokeRect(425, 255, 110, 125);
        // Bobbing cow & sheep circles
        [200, 760].forEach((ax, i) => {
          ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(ax, 300 + Math.sin(p * 4 + i) * 12, 46, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#1F2937"; ctx.beginPath(); ctx.arc(ax - 14, 294 + Math.sin(p * 4 + i) * 12, 6, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(ax + 14, 294 + Math.sin(p * 4 + i) * 12, 6, 0, Math.PI * 2); ctx.fill();
        });
      } else {
        // Cheerful rainbow & floating stars scene
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, "#FDE68A"); bg.addColorStop(1, "#FBCFE8");
        ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
        ["#FF6B6B", "#FF9F43", "#FFD166", "#06D6A0", "#4CC9F0"].forEach((col, i) => {
          ctx.strokeStyle = col; ctx.lineWidth = 30;
          ctx.beginPath(); ctx.arc(w / 2, h - 100, 310 - i * 36 + Math.sin(p * 2.4 + i) * 10, Math.PI, 0); ctx.stroke();
        });
      }

      const ch = currentChapter();
      ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
      ctx.beginPath(); ctx.roundRect(36, 30, 440, 48, 24); ctx.fill();
      ctx.fillStyle = "#FFD166"; ctx.font = "800 20px Nunito, Segoe UI, sans-serif";
      ctx.fillText(`🎬 ${ch.label}`, 58, 61);

      // Synced Sing-Along Lyrics banner + optional voice trigger
      const lyrics = activeSong.lyrics || [];
      const lyricIdx = lyrics.length ? Math.floor((currentTime / 6.5)) % lyrics.length : 0;
      const lineText = lyrics[lyricIdx] || video.title;
      if (playing && lyricIdx !== lastSpokenLyric) {
        lastSpokenLyric = lyricIdx;
        speakLyric(lineText);
      }
      ctx.fillStyle = "rgba(15, 23, 42, 0.84)";
      ctx.beginPath(); ctx.roundRect(56, h - 102, w - 112, 72, 22); ctx.fill();
      ctx.strokeStyle = playing ? "#FFD166" : "rgba(255,255,255,0.28)";
      ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = playing ? "#FFFFFF" : "#FDE68A";
      ctx.font = "700 25px Fredoka, Nunito, Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(playing ? lineText : `▶ Tap Play to watch cartoon & hear music!`, w / 2, h - 58);
      ctx.textAlign = "left";
    }

    function syncUI() {
      if (mode !== "canvas") return;
      timeLabel.textContent = `${formatTime(currentTime)} / ${formatTime(totalSec)}`;
      scrub.value = String(currentTime);
      playBtn.textContent = playing ? "⏸ Pause" : "▶ Play";
      bigPlay.classList.toggle("hidden", playing);
      const ch = currentChapter();
      if (chapWrap) chapWrap.querySelectorAll(".kp-chapter-btn").forEach((b) => b.classList.toggle("active", Number(b.dataset.seek) === ch.time));
    }

    const togglePlay = () => {
      if (mode !== "canvas") return;
      playing = !playing;
      if (playing) startAudioLoop();
      else stopAudioLoop();
      syncUI();
    };

    function loop(now) {
      const dt = Math.min(0.25, (now - lastFrame) / 1000);
      lastFrame = now;
      if (mode === "canvas") {
        if (playing) {
          currentTime += dt * speeds[speedIdx];
          accumStoreSec += dt;
          if (accumStoreSec >= 5) {
            S().addScreenSeconds(Math.round(accumStoreSec), video.categoryId);
            S().recordWatch(video.id, currentTime / totalSec);
            accumStoreSec = 0; updateHeaderStats(); checkScreenLimits("video-player");
          }
          if (currentTime >= totalSec) {
            currentTime = totalSec; playing = false; stopAudioLoop(); S().recordWatch(video.id, 1); toast("Episode finished! Great job 🎉");
          }
        }
        drawScene(now);
        syncUI();
      }
      requestAnimationFrame(loop);
    }

    stage.addEventListener("click", (e) => {
      if (mode !== "canvas" || e.target === iframe || e.target === localVideo) return;
      togglePlay();
    });
    playBtn.addEventListener("click", togglePlay);
    scrub.addEventListener("input", () => {
      currentTime = Number(scrub.value);
      if (hasCustomAudio && customAudio && customAudio.duration) {
        customAudio.currentTime = Math.min(customAudio.duration, currentTime);
      }
      S().recordWatch(video.id, currentTime / totalSec);
      syncUI();
    });
    muteBtn.addEventListener("click", () => {
      muted = !muted;
      muteBtn.textContent = muted ? "🔇" : "🔊";
      if (customAudio) customAudio.muted = muted;
    });
    if (volBar) {
      volBar.addEventListener("input", () => {
        volumeLevel = Number(volBar.value);
        muted = volumeLevel === 0;
        muteBtn.textContent = muted ? "🔇" : "🔊";
        if (customAudio) { customAudio.muted = muted; customAudio.volume = volumeLevel; }
      });
    }
    speedBtn.addEventListener("click", () => {
      speedIdx = (speedIdx + 1) % speeds.length;
      speedBtn.textContent = `${speeds[speedIdx]}x`;
      if (customAudio) customAudio.playbackRate = speeds[speedIdx];
    });
    theaterBtn.addEventListener("click", () => layoutEl.classList.toggle("theater"));
    fullBtn.addEventListener("click", () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); else stage.requestFullscreen().catch(() => {}); });
    if (chapWrap) chapWrap.querySelectorAll("[data-seek]").forEach((btn) => btn.addEventListener("click", () => {
      if (mode !== "canvas") setPlayerMode("canvas", false);
      currentTime = Number(btn.dataset.seek);
      playing = true;
      startAudioLoop();
      syncUI();
    }));
    document.addEventListener("keydown", (e) => { if (mode === "canvas" && e.target.tagName !== "INPUT" && e.target.tagName !== "TEXTAREA" && e.code === "Space") { e.preventDefault(); togglePlay(); } });

    // Priority on http://localhost: real YouTube Embed (instant real video + original audio, no slow redirects!)
    // -> real MP4 stream (backup) -> local MP3 audio -> Cartoon View.
    if (hasYouTube && !isFileProtocol) setPlayerMode("youtube");
    else if (hasDirectMp4) setPlayerMode("mp4");
    else if (hasCustomAudio) setPlayerMode("canvas", false);
    else setPlayerMode("canvas", false);
    requestAnimationFrame(loop);
  }

  function initParentDashboard() {
    const gate = document.getElementById("pin-gate");
    const panel = document.getElementById("parent-panel");
    const pinInput = document.getElementById("pin-input");
    const pinError = document.getElementById("pin-error");
    const unlockUI = () => { gate.style.display = "none"; panel.style.display = "block"; renderDashboard(); };
    if (S().isParentUnlocked()) unlockUI(); else { gate.style.display = "block"; panel.style.display = "none"; }

    document.getElementById("pin-form").addEventListener("submit", (e) => {
      e.preventDefault();
      if (S().verifyPin(pinInput.value)) { S().setParentUnlocked(true); pinError.textContent = ""; unlockUI(); }
      else { pinError.textContent = "Incorrect PIN. Try 1234 (default)."; pinInput.value = ""; pinInput.focus(); }
    });

    function renderDashboard() {
      const settings = S().getSettings();
      const st = S().getScreenTime();
      const minsToday = Math.round(st.secondsToday / 60);
      const rem = S().getRemainingMinutes();
      const blockedCats = settings.blockedCategories || [];
      const blockedVids = settings.blockedVideos || [];

      document.getElementById("p-kpi-grid").innerHTML = `
        <div class="p-kpi"><div class="p-kpi-top"><span>Screen Time Today</span><span>⏱</span></div><div class="p-kpi-val">${minsToday} min</div><div class="p-kpi-sub">of ${settings.dailyLimitMinutes} min daily goal</div></div>
        <div class="p-kpi"><div class="p-kpi-top"><span>Time Remaining</span><span>🟢</span></div><div class="p-kpi-val">${rem} min</div><div class="p-kpi-sub">${settings.bedtimeMode ? "Bedtime schedule ON" : "Bedtime schedule OFF"}</div></div>
        <div class="p-kpi"><div class="p-kpi-top"><span>Videos Watched</span><span>📺</span></div><div class="p-kpi-val">${S().getHistory().length}</div><div class="p-kpi-sub">${S().getFavourites().length} saved favourites</div></div>
        <div class="p-kpi"><div class="p-kpi-top"><span>Active Filters</span><span>🛡️</span></div><div class="p-kpi-val">${blockedCats.length + blockedVids.length}</div><div class="p-kpi-sub">Ages: ${settings.allowedAges.join(", ")}</div></div>`;

      const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      const todayLabel = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date().getDay()];
      const weekly = st.weeklyMinutes || {};
      const maxVal = Math.max(30, ...days.map((d) => weekly[d] || 0));
      document.getElementById("p-chart").innerHTML = days.map((d) => {
        const v = weekly[d] || 0;
        return `<div class="p-bar-col"><span class="p-bar-val">${v}m</span><div class="p-bar ${d === todayLabel ? "today" : ""}" style="height:${Math.max(4, Math.round((v / maxVal) * 100))}%"></div></div>`;
      }).join("");
      document.getElementById("p-chart-labels").innerHTML = days.map((d) => `<span>${d === todayLabel ? `${d}*` : d}</span>`).join("");

      document.getElementById("p-limit-range").value = String(settings.dailyLimitMinutes);
      document.getElementById("p-limit-val").textContent = `${settings.dailyLimitMinutes} min`;
      document.getElementById("p-bedtime-toggle").checked = Boolean(settings.bedtimeMode);
      document.getElementById("p-bedtime-start").value = settings.bedtimeStart || "20:30";
      document.getElementById("p-bedtime-end").value = settings.bedtimeEnd || "07:00";
      document.getElementById("p-autoplay-toggle").checked = Boolean(settings.autoplay);

      const ageWrap = document.getElementById("p-age-pills");
      ageWrap.innerHTML = ["3-5", "6-8", "9-12"].map((ag) => `<button type="button" class="p-age-pill ${settings.allowedAges.includes(ag) ? "active" : ""}" data-p-age="${ag}">Ages ${ag}</button>`).join("");
      ageWrap.querySelectorAll("[data-p-age]").forEach((btn) => btn.addEventListener("click", () => {
        const cur = new Set(S().getSettings().allowedAges);
        if (cur.has(btn.dataset.pAge) && cur.size > 1) cur.delete(btn.dataset.pAge); else cur.add(btn.dataset.pAge);
        S().saveSettings({ allowedAges: Array.from(cur).sort() }); toast("Updated allowed age groups"); renderDashboard();
      }));

      const catWrap = document.getElementById("p-cat-controls");
      catWrap.innerHTML = V().categories.map((c) => `
        <div class="p-control-row">
          <div class="p-control-info"><strong>${c.emoji} ${esc(c.name)}</strong><span>${esc(c.description)}</span></div>
          <label class="p-switch"><input type="checkbox" data-cat-toggle="${esc(c.id)}" ${!blockedCats.includes(c.id) ? "checked" : ""} /><span class="p-slider"></span></label>
        </div>`).join("");
      catWrap.querySelectorAll("[data-cat-toggle]").forEach((chk) => chk.addEventListener("change", () => {
        const set = new Set(S().getSettings().blockedCategories || []);
        if (chk.checked) set.delete(chk.dataset.catToggle); else set.add(chk.dataset.catToggle);
        S().saveSettings({ blockedCategories: Array.from(set) }); toast(chk.checked ? "Category allowed" : "Category paused"); renderDashboard();
      }));

      const vidTbody = document.getElementById("p-video-table");
      vidTbody.innerHTML = V().all.map((v) => {
        const isBlocked = blockedVids.includes(v.id);
        const statusAllowed = V().isAllowed(v, settings);
        return `<tr>
          <td><div class="p-video-mini"><img src="${V().thumbUrl(v)}" onerror="this.onerror=null;this.src='${V().assetPath(v.thumbnail)}';" alt="${esc(v.title)}" /><span>${esc(v.title)}</span></div></td>
          <td>${esc(v.category)}</td>
          <td>Ages ${esc(v.ageGroup)}</td>
          <td><span class="p-status-badge ${statusAllowed ? "allowed" : "blocked"}">${statusAllowed ? "Allowed" : "Filtered"}</span></td>
          <td><button type="button" class="kp-btn kp-btn-sm ${isBlocked ? "kp-btn-teal" : "kp-btn-danger"}" data-toggle-vid="${esc(v.id)}">${isBlocked ? "Unblock" : "Block"}</button></td>
        </tr>`;
      }).join("");
      vidTbody.querySelectorAll("[data-toggle-vid]").forEach((btn) => btn.addEventListener("click", () => {
        const set = new Set(S().getSettings().blockedVideos || []);
        if (set.has(btn.dataset.toggleVid)) set.delete(btn.dataset.toggleVid); else set.add(btn.dataset.toggleVid);
        S().saveSettings({ blockedVideos: Array.from(set) }); toast("Video access updated"); renderDashboard();
      }));
    }

    document.getElementById("p-limit-range").addEventListener("input", (e) => { document.getElementById("p-limit-val").textContent = `${e.target.value} min`; });
    document.getElementById("p-limit-range").addEventListener("change", (e) => { S().saveSettings({ dailyLimitMinutes: Number(e.target.value) }); updateHeaderStats(); toast(`Daily limit set to ${e.target.value} minutes`); renderDashboard(); });
    document.getElementById("p-bedtime-toggle").addEventListener("change", (e) => { S().saveSettings({ bedtimeMode: e.target.checked }); toast(e.target.checked ? "Bedtime mode enabled" : "Bedtime mode disabled"); renderDashboard(); });
    document.getElementById("p-bedtime-start").addEventListener("change", (e) => { S().saveSettings({ bedtimeStart: e.target.value }); toast("Bedtime start saved"); });
    document.getElementById("p-bedtime-end").addEventListener("change", (e) => { S().saveSettings({ bedtimeEnd: e.target.value }); toast("Wake-up time saved"); });
    document.getElementById("p-autoplay-toggle").addEventListener("change", (e) => { S().saveSettings({ autoplay: e.target.checked }); toast("Autoplay preference saved"); });
    document.getElementById("p-change-pin-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = document.getElementById("p-new-pin").value.trim();
      if (!/^\d{4}$/.test(val)) { toast("PIN must be exactly 4 digits"); return; }
      S().saveSettings({ pin: val }); document.getElementById("p-new-pin").value = ""; toast("Parent PIN updated!");
    });
    document.getElementById("p-lock-btn").addEventListener("click", () => { S().setParentUnlocked(false); gate.style.display = "block"; panel.style.display = "none"; pinInput.value = ""; toast("Parent Zone locked"); });
    document.getElementById("p-reset-btn").addEventListener("click", () => {
      if (confirm("Reset all KidPlay demo settings, playlists, favourites, and history?")) { S().resetAll(); toast("Demo data reset!"); gate.style.display = "block"; panel.style.display = "none"; }
    });
  }

  // =========================================================================
  // Page 8: Login & Kid Profile Picker (pages/login.html)
  // =========================================================================
  function initLogin() {
    const profileGrid = document.getElementById("kp-profile-grid");
    const activeBox = document.getElementById("kp-login-active-box");
    const tabs = document.querySelectorAll("[data-auth-tab]");
    const signInForm = document.getElementById("kp-signin-form");
    const signUpForm = document.getElementById("kp-signup-form");
    const msgBox = document.getElementById("kp-auth-msg");
    let selectedAvatar = "🚀";

    function showMsg(text, kind) {
      msgBox.textContent = text || "";
      msgBox.className = "kp-auth-msg" + (kind ? ` ${kind}` : "");
    }

    function renderActiveBanner() {
      const active = S().getActiveUser();
      if (!activeBox) return;
      if (!active) { activeBox.style.display = "none"; return; }
      activeBox.style.display = "flex";
      activeBox.innerHTML = `
        <span>Signed in as <strong>${esc(active.avatar)} ${esc(active.name)}</strong> (${active.role === "parent" ? "Parent" : "Ages " + esc(active.ageGroup)})</span>
        <div style="display:flex;gap:8px;">
          <a href="${V().pagePath("index.html")}" class="kp-btn kp-btn-teal kp-btn-sm">Go Home</a>
          <button type="button" class="kp-btn kp-btn-danger kp-btn-sm" id="kp-logout-btn">Sign Out</button>
        </div>`;
      activeBox.querySelector("#kp-logout-btn").addEventListener("click", () => {
        S().logoutUser();
        toast("Signed out safely!");
        renderActiveBanner();
      });
    }

    function renderProfiles() {
      if (!profileGrid) return;
      const users = S().getUsers();
      profileGrid.innerHTML = users
        .map(
          (u) => `
          <button type="button" class="kp-profile-tile" data-pick-user="${esc(u.id)}">
            <span class="av">${esc(u.avatar)}</span>
            <span class="nm">${esc(u.name)}</span>
            <span class="rl">${u.role === "parent" ? "Parent" : "Ages " + esc(u.ageGroup)}</span>
          </button>`
        )
        .join("");
      profileGrid.querySelectorAll("[data-pick-user]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const picked = S().loginByProfileId(btn.dataset.pickUser);
          if (!picked) return;
          toast(`Welcome back, ${picked.name}!`);
          setTimeout(() => {
            window.location.href = V().pagePath(picked.role === "parent" ? "parent-dashboard.html" : "index.html");
          }, 350);
        });
      });
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const isSignIn = tab.dataset.authTab === "signin";
        tabs.forEach((t) => {
          t.classList.toggle("active", t === tab);
          t.setAttribute("aria-selected", String(t === tab));
        });
        signInForm.style.display = isSignIn ? "block" : "none";
        signUpForm.style.display = isSignIn ? "none" : "block";
        showMsg("", "");
      });
    });

    document.querySelectorAll("[data-toggle-pass]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const input = document.getElementById(btn.dataset.togglePass);
        if (!input) return;
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        btn.textContent = show ? "🙈" : "👁";
      });
    });

    document.querySelectorAll("#kp-reg-avatars [data-av]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedAvatar = btn.dataset.av;
        document.querySelectorAll("#kp-reg-avatars [data-av]").forEach((b) => b.classList.toggle("selected", b === btn));
      });
    });

    signInForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("kp-login-email").value;
      const password = document.getElementById("kp-login-password").value;
      const res = S().loginUser(email, password);
      if (!res.ok) { showMsg(res.error, "error"); return; }
      showMsg(`Welcome back, ${res.user.name}! Redirecting...`, "success");
      setTimeout(() => {
        window.location.href = V().pagePath(res.user.role === "parent" ? "parent-dashboard.html" : "index.html");
      }, 450);
    });

    signUpForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const res = S().registerUser({
        name: document.getElementById("kp-reg-name").value,
        email: document.getElementById("kp-reg-email").value,
        password: document.getElementById("kp-reg-password").value,
        role: document.getElementById("kp-reg-role").value,
        ageGroup: document.getElementById("kp-reg-age").value,
        avatar: selectedAvatar
      });
      if (!res.ok) { showMsg(res.error, "error"); return; }
      showMsg(`Account created for ${res.user.name}! Redirecting...`, "success");
      renderProfiles();
      setTimeout(() => {
        window.location.href = V().pagePath(res.user.role === "parent" ? "parent-dashboard.html" : "index.html");
      }, 500);
    });

    renderActiveBanner();
    renderProfiles();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const page = (document.body && document.body.dataset.page) || "home";
    if (page === "login") {
      initLogin();
      return;
    }
    renderShell(page);
    checkScreenLimits(page);
    window.addEventListener("kidplay:store-change", () => updateHeaderStats());
    if (page === "home") initHome();
    else if (page === "categories") initCategories();
    else if (page === "favourites") initFavourites();
    else if (page === "playlists") initPlaylists();
    else if (page === "history") initHistory();
    else if (page === "video-player") initVideoPlayer();
    else if (page === "parent") initParentDashboard();
  });

  window.KidPlayUI = { toast, renderVideoCard };
})();
