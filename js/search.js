/* ==========================================================================
   KidPlay - Live Search & Autocomplete (js/search.js)
   ========================================================================== */
(function () {
  "use strict";

  function filterVideos(query, options = {}) {
    const store = window.KidPlayStore;
    const catalog = window.KidPlayVideos;
    let list = catalog.getVisibleVideos(store ? store.getSettings() : null);

    if (options.category && options.category !== "all") list = list.filter((v) => v.categoryId === options.category);
    if (options.age && options.age !== "all") list = list.filter((v) => v.ageGroup === options.age);
    if (options.maxMinutes) list = list.filter((v) => v.durationSeconds <= options.maxMinutes * 60);

    const q = (query || "").trim().toLowerCase();
    if (q) {
      list = list.filter((v) => [v.title, v.channel, v.category, v.description, ...(v.tags || [])].join(" ").toLowerCase().includes(q));
    }

    const sort = options.sort || "popular";
    list = [...list];
    if (sort === "popular") list.sort((a, b) => catalog.parseViews(b.views) - catalog.parseViews(a.views));
    else if (sort === "newest") list.sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)));
    else if (sort === "shortest") list.sort((a, b) => a.durationSeconds - b.durationSeconds);
    else if (sort === "title") list.sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function initHeaderSearch() {
    const form = document.getElementById("kp-search-form");
    const input = document.getElementById("kp-search-input");
    const dropdown = document.getElementById("kp-search-dropdown");
    if (!form || !input || !dropdown) return;

    const params = new URLSearchParams(window.location.search);
    if (params.get("q") && !input.value) input.value = params.get("q");

    let activeIndex = -1;
    let currentMatches = [];

    function renderDropdown(query) {
      const q = (query || "").trim();
      const catalog = window.KidPlayVideos;

      if (!q) {
        const recents = window.KidPlayStore.getRecentSearches();
        if (!recents.length) { dropdown.classList.remove("open"); return; }
        currentMatches = [];
        dropdown.innerHTML = `
          <div style="padding:6px 10px 4px;font-size:0.75rem;font-weight:800;color:#64748b;text-transform:uppercase;">Try searching</div>
          <div class="kp-chip-row" style="padding:4px 8px 8px;">
            ${recents.map((r) => `<button type="button" class="kp-chip kp-recent-chip" data-query="${escapeHtml(r)}" style="padding:5px 12px;font-size:0.8rem;">🔎 ${escapeHtml(r)}</button>`).join("")}
          </div>`;
        dropdown.classList.add("open");
        dropdown.querySelectorAll(".kp-recent-chip").forEach((btn) => {
          btn.addEventListener("mousedown", (e) => {
            e.preventDefault();
            input.value = btn.dataset.query;
            navigateToSearch(btn.dataset.query);
          });
        });
        return;
      }

      currentMatches = filterVideos(q).slice(0, 6);
      activeIndex = -1;
      if (!currentMatches.length) {
        dropdown.innerHTML = `<div class="kp-search-empty">No kid-safe videos matched "${escapeHtml(q)}". Try "space", "whale", or "pizza"!</div>`;
        dropdown.classList.add("open");
        return;
      }

      dropdown.innerHTML = currentMatches
        .map(
          (v, idx) => `
          <a class="kp-search-suggestion" data-idx="${idx}" href="${catalog.pagePath("video-player.html")}?id=${encodeURIComponent(v.id)}">
            <img src="${catalog.thumbUrl(v)}" onerror="this.onerror=null;this.src='${catalog.assetPath(v.thumbnail)}';" alt="${escapeHtml(v.title)}" />
            <div class="kp-search-suggestion-info">
              <div class="kp-search-suggestion-title">${escapeHtml(v.title)}</div>
              <div class="kp-search-suggestion-meta">${escapeHtml(v.category)} • Ages ${escapeHtml(v.ageGroup)} • ${escapeHtml(v.duration)}</div>
            </div>
          </a>`
        )
        .join("");
      dropdown.classList.add("open");
    }

    function navigateToSearch(query) {
      const q = (query || "").trim();
      if (q) window.KidPlayStore.addRecentSearch(q);
      window.location.href = window.KidPlayVideos.pagePath("categories.html") + (q ? `?q=${encodeURIComponent(q)}` : "");
    }

    input.addEventListener("focus", () => renderDropdown(input.value));
    input.addEventListener("input", () => renderDropdown(input.value));
    input.addEventListener("keydown", (e) => {
      if (!dropdown.classList.contains("open") || !currentMatches.length) return;
      const items = dropdown.querySelectorAll(".kp-search-suggestion");
      if (e.key === "ArrowDown") { e.preventDefault(); activeIndex = (activeIndex + 1) % items.length; }
      else if (e.key === "ArrowUp") { e.preventDefault(); activeIndex = (activeIndex - 1 + items.length) % items.length; }
      else if (e.key === "Escape") { dropdown.classList.remove("open"); return; }
      else if (e.key === "Enter" && activeIndex >= 0 && items[activeIndex]) { e.preventDefault(); window.location.href = items[activeIndex].href; return; }
      else return;
      items.forEach((el, i) => el.classList.toggle("active", i === activeIndex));
    });

    document.addEventListener("click", (e) => {
      if (!form.contains(e.target) && !dropdown.contains(e.target)) dropdown.classList.remove("open");
    });

    form.addEventListener("submit", (e) => { e.preventDefault(); navigateToSearch(input.value); });
  }

  window.KidPlaySearch = { filterVideos, initHeaderSearch };
})();
