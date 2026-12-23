/* ==========================================================================
   KidPlay - Client-Side Store: Favourites, Playlists, History & Parent Controls
   (js/favourites.js)
   ========================================================================== */
(function () {
  "use strict";

  const KEYS = {
    favourites: "kidplay_favourites_v2",
    playlists: "kidplay_playlists_v2",
    history: "kidplay_history_v1",
    settings: "kidplay_parent_settings_v1",
    screenTime: "kidplay_screen_time_v1",
    recentSearches: "kidplay_recent_searches_v2",
    parentUnlocked: "kidplay_parent_unlocked_session",
    users: "kidplay_users_v1",
    activeUser: "kidplay_active_user_v1"
  };

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  const DEFAULT_SETTINGS = {
    pin: "1234",
    dailyLimitMinutes: 60,
    allowedAges: ["3-5", "6-8", "9-12"],
    blockedCategories: [],
    blockedVideos: [],
    bedtimeMode: false,
    bedtimeStart: "20:30",
    bedtimeEnd: "07:00",
    autoplay: true,
    safeSearchOnly: true
  };

  const DEFAULT_PLAYLISTS = [
    { id: "pl-cocomelon", name: "CoComelon Sing-Along", icon: "🍉", color: "#22c55e", videoIds: ["cm-01", "cm-02", "cm-03", "cm-04"] },
    { id: "pl-telugu", name: "Telugu Rhymes (తెలుగు)", icon: "🦜", color: "#ea580c", videoIds: ["tl-01", "tl-02", "tl-03", "tl-04"] },
    { id: "pl-english", name: "English Nursery Rhymes", icon: "🎶", color: "#8b5cf6", videoIds: ["en-01", "en-02", "en-03", "en-04"] },
    { id: "pl-bedtime", name: "Bedtime Cozy Mix", icon: "🌙", color: "#6d28d9", videoIds: ["en-01", "kp-02", "kp-09"] }
  ];

  const DEFAULT_HISTORY = [
    { videoId: "kp-01", watchedAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(), progress: 0.62 },
    { videoId: "kp-04", watchedAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(), progress: 1.0 }
  ];

  function ensureSeeds() {
    if (!localStorage.getItem(KEYS.favourites)) writeJSON(KEYS.favourites, ["cm-01", "tl-01", "en-01", "kp-01"]);
    if (!localStorage.getItem(KEYS.playlists)) writeJSON(KEYS.playlists, DEFAULT_PLAYLISTS);
    if (!localStorage.getItem(KEYS.history)) writeJSON(KEYS.history, DEFAULT_HISTORY);
    if (!localStorage.getItem(KEYS.settings)) writeJSON(KEYS.settings, DEFAULT_SETTINGS);
  }
  ensureSeeds();

  function emit(type) {
    window.dispatchEvent(new CustomEvent("kidplay:store-change", { detail: { type } }));
  }

  function getFavourites() { return readJSON(KEYS.favourites, []); }
  function isFavourite(videoId) { return getFavourites().includes(videoId); }
  function toggleFavourite(videoId) {
    const favs = getFavourites();
    const idx = favs.indexOf(videoId);
    let added = false;
    if (idx === -1) { favs.unshift(videoId); added = true; } else { favs.splice(idx, 1); }
    writeJSON(KEYS.favourites, favs);
    emit("favourites");
    return added;
  }
  function clearFavourites() { writeJSON(KEYS.favourites, []); emit("favourites"); }

  function getPlaylists() { return readJSON(KEYS.playlists, DEFAULT_PLAYLISTS); }
  function getPlaylistById(id) { return getPlaylists().find((p) => p.id === id) || null; }
  function createPlaylist({ name, icon = "⭐", color = "#7b61ff" }) {
    const list = getPlaylists();
    const pl = { id: "pl-" + Date.now().toString(36), name: (name || "My Playlist").trim().slice(0, 40), icon, color, videoIds: [] };
    list.unshift(pl);
    writeJSON(KEYS.playlists, list);
    emit("playlists");
    return pl;
  }
  function deletePlaylist(id) {
    writeJSON(KEYS.playlists, getPlaylists().filter((p) => p.id !== id));
    emit("playlists");
  }
  function toggleVideoInPlaylist(playlistId, videoId) {
    const list = getPlaylists();
    const target = list.find((p) => p.id === playlistId);
    if (!target) return false;
    const idx = target.videoIds.indexOf(videoId);
    let added = false;
    if (idx === -1) { target.videoIds.push(videoId); added = true; } else { target.videoIds.splice(idx, 1); }
    writeJSON(KEYS.playlists, list);
    emit("playlists");
    return added;
  }

  function getHistory() { return readJSON(KEYS.history, []); }
  function recordWatch(videoId, progress = 0.05) {
    const all = getHistory();
    const existing = all.find((item) => item.videoId === videoId);
    const list = all.filter((item) => item.videoId !== videoId);
    const mergedProgress = existing ? Math.max(existing.progress || 0, Math.min(1, progress)) : Math.min(1, progress);
    list.unshift({ videoId, watchedAt: new Date().toISOString(), progress: mergedProgress });
    writeJSON(KEYS.history, list.slice(0, 50));
    emit("history");
  }
  function getProgress(videoId) {
    const entry = getHistory().find((h) => h.videoId === videoId);
    return entry ? Math.round((entry.progress || 0) * 100) : 0;
  }
  function removeHistoryItem(videoId) {
    writeJSON(KEYS.history, getHistory().filter((item) => item.videoId !== videoId));
    emit("history");
  }
  function clearHistory() { writeJSON(KEYS.history, []); emit("history"); }

  function getSettings() { return Object.assign({}, DEFAULT_SETTINGS, readJSON(KEYS.settings, {})); }
  function saveSettings(partial) {
    const merged = Object.assign({}, getSettings(), partial);
    writeJSON(KEYS.settings, merged);
    emit("settings");
    return merged;
  }
  function verifyPin(pin) { return String(pin).trim() === String(getSettings().pin).trim(); }
  function isParentUnlocked() { return sessionStorage.getItem(KEYS.parentUnlocked) === "true"; }
  function setParentUnlocked(val) {
    if (val) sessionStorage.setItem(KEYS.parentUnlocked, "true");
    else sessionStorage.removeItem(KEYS.parentUnlocked);
  }

  function getScreenTime() {
    const today = todayKey();
    const raw = readJSON(KEYS.screenTime, null);
    if (!raw || raw.date !== today) {
      const fresh = {
        date: today,
        secondsToday: 780,
        weeklyMinutes: { Mon: 32, Tue: 24, Wed: 41, Thu: 19, Fri: 38, Sat: 46, Sun: 13 },
        byCategory: { science: 360, music: 240, stories: 180 }
      };
      writeJSON(KEYS.screenTime, fresh);
      return fresh;
    }
    return raw;
  }
  function addScreenSeconds(seconds, categoryId) {
    const st = getScreenTime();
    st.secondsToday += seconds;
    const todayLabel = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date().getDay()];
    st.weeklyMinutes = st.weeklyMinutes || {};
    st.weeklyMinutes[todayLabel] = Math.round(st.secondsToday / 60);
    if (categoryId) {
      st.byCategory = st.byCategory || {};
      st.byCategory[categoryId] = (st.byCategory[categoryId] || 0) + seconds;
    }
    writeJSON(KEYS.screenTime, st);
    emit("screenTime");
    return st;
  }
  function getRemainingMinutes() {
    return Math.max(0, Math.round(getSettings().dailyLimitMinutes - getScreenTime().secondsToday / 60));
  }
  function isBedtimeNow() {
    const settings = getSettings();
    if (!settings.bedtimeMode) return false;
    const now = new Date();
    const cur = now.getHours() * 60 + now.getMinutes();
    const [sh, sm] = (settings.bedtimeStart || "20:30").split(":").map(Number);
    const [eh, em] = (settings.bedtimeEnd || "07:00").split(":").map(Number);
    const start = sh * 60 + sm;
    const end = eh * 60 + em;
    return start > end ? cur >= start || cur < end : cur >= start && cur < end;
  }
  function grantBonusMinutes(minutes = 15) {
    saveSettings({ dailyLimitMinutes: Math.min(240, getSettings().dailyLimitMinutes + minutes) });
  }

  function getRecentSearches() { return readJSON(KEYS.recentSearches, ["cocomelon", "telugu", "twinkle", "chitti chilakamma", "bus", "phonics"]); }
  function addRecentSearch(query) {
    const clean = (query || "").trim();
    if (!clean) return;
    const list = getRecentSearches().filter((q) => q.toLowerCase() !== clean.toLowerCase());
    list.unshift(clean);
    writeJSON(KEYS.recentSearches, list.slice(0, 6));
  }

  const DEFAULT_USERS = [
    {
      id: "u-demo-parent",
      name: "Parent Account",
      email: "parent@kidplay.app",
      password: "kidplay123",
      role: "parent",
      avatar: "🛡️",
      ageGroup: "all"
    },
    {
      id: "u-kid-leo",
      name: "Leo",
      email: "leo@kidplay.app",
      password: "1234",
      role: "kid",
      avatar: "🦁",
      ageGroup: "3-5"
    },
    {
      id: "u-kid-ananya",
      name: "Ananya",
      email: "ananya@kidplay.app",
      password: "1234",
      role: "kid",
      avatar: "🦋",
      ageGroup: "6-8"
    }
  ];

  function getUsers() {
    const raw = readJSON(KEYS.users, null);
    if (!Array.isArray(raw) || !raw.length) {
      writeJSON(KEYS.users, DEFAULT_USERS);
      return DEFAULT_USERS;
    }
    return raw;
  }

  function getActiveUser() {
    return readJSON(KEYS.activeUser, null);
  }

  function setActiveUser(user) {
    if (user) {
      const safe = { id: user.id, name: user.name, email: user.email, role: user.role, avatar: user.avatar, ageGroup: user.ageGroup || "all" };
      writeJSON(KEYS.activeUser, safe);
    } else {
      localStorage.removeItem(KEYS.activeUser);
    }
    emit("auth");
  }

  function loginUser(email, password) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanPass = String(password || "").trim();
    const match = getUsers().find(
      (u) => u.email.toLowerCase() === cleanEmail && u.password === cleanPass
    );
    if (!match) return { ok: false, error: "Invalid email or password. Try parent@kidplay.app / kidplay123." };
    setActiveUser(match);
    return { ok: true, user: match };
  }

  function loginByProfileId(userId) {
    const match = getUsers().find((u) => u.id === userId);
    if (!match) return null;
    setActiveUser(match);
    return match;
  }

  function registerUser({ name, email, password, role = "kid", avatar = "🚀", ageGroup = "3-5" }) {
    const cleanName = String(name || "").trim();
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanPass = String(password || "").trim();
    if (!cleanName || cleanName.length < 2) return { ok: false, error: "Please enter a name (at least 2 letters)." };
    if (!cleanEmail || !cleanEmail.includes("@")) return { ok: false, error: "Please enter a valid email address." };
    if (cleanPass.length < 4) return { ok: false, error: "Password must be at least 4 characters." };
    const users = getUsers();
    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: "An account with this email already exists. Please Sign In." };
    }
    const created = {
      id: "u-" + Date.now().toString(36),
      name: cleanName.slice(0, 28),
      email: cleanEmail,
      password: cleanPass,
      role,
      avatar,
      ageGroup
    };
    users.push(created);
    writeJSON(KEYS.users, users);
    setActiveUser(created);
    return { ok: true, user: created };
  }

  function logoutUser() {
    localStorage.removeItem(KEYS.activeUser);
    sessionStorage.removeItem(KEYS.parentUnlocked);
    emit("auth");
  }

  function resetAll() {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
    sessionStorage.removeItem(KEYS.parentUnlocked);
    ensureSeeds();
    emit("reset");
  }

  window.KidPlayStore = {
    getFavourites, isFavourite, toggleFavourite, clearFavourites,
    getPlaylists, getPlaylistById, createPlaylist, deletePlaylist, toggleVideoInPlaylist,
    getHistory, recordWatch, getProgress, removeHistoryItem, clearHistory,
    getSettings, saveSettings, verifyPin, isParentUnlocked, setParentUnlocked,
    getScreenTime, addScreenSeconds, getRemainingMinutes, isBedtimeNow, grantBonusMinutes,
    getRecentSearches, addRecentSearch,
    getUsers, getActiveUser, setActiveUser, loginUser, loginByProfileId, registerUser, logoutUser,
    resetAll
  };
})();
