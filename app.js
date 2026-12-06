(function () {
  const data = window.TEXTBOOK_DATA;
  if (!data || !Array.isArray(data.lessons) || !data.lessons.length) return;

  // ==================== 靜態配置與對照表 ====================
  const STORAGE_KEY = "jyut_textbook_prefs_v3";
  const PARTS = ["上編", "中編", "下編"];
  const TABS = [
    { key: "dialogue", icon: "💬", label: "課文對話" },
    { key: "vocab", icon: "🗂️", label: "詞彙卡片" },
    { key: "grammar", icon: "📘", label: "語音語法" },
    { key: "culture", icon: "🍵", label: "趣談傳意" },
    { key: "practice", icon: "✏️", label: "練習朗讀" }
  ];

  // 第 4 課「入聲韻母」補齊左側 7 個主元音，與 4-4.mp3 朗讀順序對齊
  const CHECKED_FINAL_ORDER = [
    ["a", "阿", "主元音"], ["ab", "鴨", "-b 韻尾"], ["ad", "（押）", "-d 韻尾"], ["ag", "（客）", "-g 韻尾"],
    ["eb", "（急）", "-b 韻尾"], ["ed", "（不）", "-d 韻尾"], ["eg", "（德）", "-g 韻尾"],
    ["é", "（些）", "主元音"], ["ég", "（尺）", "-g 韻尾"],
    ["i", "衣", "主元音"], ["ib", "葉", "-b 韻尾"], ["id", "熱", "-d 韻尾"], ["ig", "翼", "-g 韻尾"],
    ["o", "柯", "主元音"], ["od", "（渴）", "-d 韻尾"], ["og", "（惡）", "-g 韻尾"],
    ["u", "烏", "主元音"], ["ud", "活", "-d 韻尾"], ["ug", "屋", "-g 韻尾"],
    ["ü", "於", "主元音"], ["üd", "月", "-d 韻尾"],
    ["ê", "（靴）", "主元音"], ["êd", "（律）", "-d 韻尾"], ["êg", "（約）", "-g 韻尾"]
  ];

  const PHONETIC_MATRIX_DEFS = {
    "韻母（甲）": {
      colsGp: ["單元音", "-i", "-o", "-m", "-n", "-ng"],
      colsJp: ["單元音", "-i", "-u", "-m", "-n", "-ng"],
      rows: [
        { lead: "a", cells: ["ai", "ao", "am", "an", "ang"] },
        { lead: null, cells: ["ei", "eo", "em", "en", "eng"] }
      ]
    },
    "入聲韻母": {
      colsGp: ["主元音", "-b", "-d", "-g"],
      colsJp: ["主元音", "-p", "-t", "-k"],
      rows: [
        { lead: "a", cells: ["ab", "ad", "ag"] },
        { lead: null, cells: ["eb", "ed", "eg"] },
        { lead: "é", cells: [null, null, "ég"] },
        { lead: "i", cells: ["ib", "id", "ig"] },
        { lead: "o", cells: [null, "od", "og"] },
        { lead: "u", cells: [null, "ud", "ug"] },
        { lead: "ü", cells: [null, "üd", null] },
        { lead: "ê", cells: [null, "êd", "êg"] }
      ]
    },
    "韻母（乙）": {
      colsGp: ["單元音", "-i", "-u", "-m", "-n", "-ng"],
      colsJp: ["單元音", "-i", "-u", "-m", "-n", "-ng"],
      rows: [
        { lead: "é", cells: ["éi", null, null, null, "éng"] },
        { lead: "i", cells: [null, "iu", "im", "in", "ing"] },
        { lead: "o", cells: ["oi", "ou", null, "on", "ong"] },
        { lead: "ü", cells: [null, null, null, "ün", null] }
      ]
    },
    "韻母（丙）": {
      colsGp: ["單元音", "-i / -ü", "-n", "-ng"],
      colsJp: ["單元音", "-i", "-n", "-ng"],
      rows: [
        { lead: "ê", cells: ["êu", "ên", "êng"] },
        { lead: "u", cells: ["ui", "un", "ung"] }
      ]
    }
  };

  // 廣拼 → 粵拼（LSHK Jyutping）映射表
  const SUP_TONE_MAP = { "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6" };
  const JQX_INIT_MAP = { j: "z", q: "c", x: "s" };
  const YU_FINAL_MAP = { u: "yu", un: "yun", ud: "yut" };
  const Y_U_FINAL_MAP = { u: "yu", un: "yun", ud: "yut", ug: "uk", ung: "ung" };
  const GZ_FINAL_TO_JP = {
    a: "aa", ai: "aai", ao: "aau", am: "aam", an: "aan", ang: "aang", ab: "aap", ad: "aat", ag: "aak",
    ei: "ai", eo: "au", em: "am", en: "an", eng: "ang", eb: "ap", ed: "at", eg: "ak",
    "é": "e", "éi": "ei", "ém": "em", "én": "en", "éng": "eng", "éb": "ep", "éd": "et", "ég": "ek", "éo": "eu",
    "ê": "oe", "êu": "eoi", "ên": "eon", "êd": "eot", "êng": "oeng", "êg": "oek",
    i: "i", iu: "iu", im: "im", in: "in", ing: "ing", ib: "ip", id: "it", ig: "ik",
    o: "o", oi: "oi", ou: "ou", on: "on", ong: "ong", od: "ot", og: "ok",
    u: "u", ui: "ui", un: "un", ung: "ung", ud: "ut", ug: "uk",
    "ü": "yu", "ün": "yun", "üd": "yut"
  };
  const GP_INITIAL_TO_JP = {
    j: "z", q: "c", x: "s", y: "j", gu: "gw", ku: "kw",
    "z (j)": "z", "c (q)": "c", "s (x)": "s", "j (z)": "z", "q (c)": "c", "x (s)": "s"
  };
  const GP_CODA_TO_JP = { b: "p", d: "t", g: "k" };
  const IPA_TAIL_TO_JP = {
    "-b 韻尾": "-p 韻尾", "-d 韻尾": "-t 韻尾", "-g 韻尾": "-k 韻尾",
    "-o 韻尾": "-u 韻尾", "-ü 韻尾": "-i 韻尾"
  };
  const TOPIC_TO_JP = {
    "關於 eo 韻母": "關於 au（廣拼 eo）韻母",
    "關於 êu 韻母": "關於 eoi（廣拼 êu）韻母",
    "關於 êng 韻母": "關於 oeng（廣拼 êng）韻母",
    "聲母、韻母 e- 的辨別": "聲母、短 a（廣拼 e-）韻母的辨別",
    "韻母 o-, i-, é- 的辨別": "韻母 o-, i-, e-（廣拼 é-）的辨別",
    "韻母 ê-, u- 的辨別": "韻母 oe-/eo-（廣拼 ê-）, u- 的辨別"
  };

  // ==================== 資料初始化與音頻映射注入 ====================
  function splitContrastParts(text) {
    const parts = String(text || "").split(/\s*[—–]+\s*/).map((s) => s.trim()).filter(Boolean);
    return parts.length ? parts : [String(text || "").trim()];
  }

  function normalizePhoneticsChart(ph) {
    if (!ph || !Array.isArray(ph.chart)) return;
    if (ph.topic === "聲調") {
      ph.chart.forEach((c) => { if (c && typeof c === "object") delete c.audio; });
      return;
    }
    if (ph.topic !== "入聲韻母" || !ph.chart.length) return;
    if (ph.chart.some((c) => c && String(c.symbol || "").trim() === "a")) return;
    const bySym = new Map(ph.chart.filter(Boolean).map((c) => [String(c.symbol || "").trim(), c]));
    ph.chart = CHECKED_FINAL_ORDER.map(([sym, ch, ipa]) => bySym.get(sym) || { symbol: sym, char: ch, ipa, audio: "" });
  }

  (function initLessonAudio(tb, map) {
    const hasMap = Boolean(map && typeof map === "object");
    tb.lessons.forEach((lesson) => {
      const lid = lesson.id;
      const ph = lesson.phonetics;
      if (ph && typeof ph === "object") normalizePhoneticsChart(ph);
      if (!hasMap) return;

      (lesson.dialogues || []).forEach((item, i) => {
        if (!item.scene || item.cantonese) {
          const spec = map[`L${lid}:dialogue:${i}`];
          if (spec) item.audio = spec;
        }
      });

      const vocab = lesson.vocabulary || {};
      (vocab.core || []).forEach((v, i) => {
        const spec = map[`L${lid}:core:${i}`];
        if (spec) v.audio = spec;
      });

      const supp = vocab.supplementary || [];
      if (supp.length) {
        if (Array.isArray(supp[0].items)) {
          supp.forEach((grp, g) => (grp.items || []).forEach((it, i) => {
            const spec = map[`L${lid}:supp:${g}:${i}`];
            if (spec) it.audio = spec;
          }));
        } else {
          supp.forEach((it, i) => {
            const spec = map[`L${lid}:supp:${i}`];
            if (spec) it.audio = spec;
          });
        }
      }

      if (ph && typeof ph === "object") {
        if (ph.topic !== "聲調") {
          (ph.chart || []).forEach((c, i) => {
            const spec = map[`L${lid}:ph_chart:${i}`];
            if (spec) c.audio = spec;
          });
        }
        (ph.examples || []).forEach((ex, g) => (ex.words || []).forEach((w, i) => {
          const spec = map[`L${lid}:ph_ex:${g}:${i}`];
          if (spec) w.audio = spec;
        }));
        (ph.contrasts || []).forEach((con, g) => (con.pairs || []).forEach((p, i) => {
          if (!p || typeof p !== "object" || p.audio === undefined || p.audio === null) return;
          p._partAudios = splitContrastParts(p.text).map((_, k) => map[`L${lid}:ph_con:${g}:${i}:${k}`] || "");
        }));
      }

      const ls = lesson.listening;
      if (ls && Array.isArray(ls.groups)) {
        let lsFile = "";
        ls.groups.forEach((grp, g) => (grp.lines || []).forEach((line, i) => {
          const spec = map[`L${lid}:listen:${g}:${i}`];
          if (spec) {
            line.audio = spec;
            if (!lsFile) lsFile = spec.split("|")[0].trim();
          }
        }));
        if (!ls.fullAudio && lsFile) ls.fullAudio = lsFile;
      }

      if (lesson.reading && map[`L${lid}:reading`]) {
        lesson.reading.fullAudio = map[`L${lid}:reading`];
      }
    });
  })(data, window.TEXTBOOK_AUDIO_MAP);

  // ==================== 廣拼 → 粵拼轉換引擎 ====================
  const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

  function convertSyllableGzToJp(rawBase) {
    if (!rawBase) return null;
    const isCap = rawBase[0] !== rawBase[0].toLowerCase();
    const cap = (s) => (isCap && s ? s[0].toUpperCase() + s.slice(1) : s);

    const lower = rawBase.toLowerCase();
    if (lower === "ceon") return cap("ceon");

    let s = lower.replace(/í/g, "i").replace(/[èē]/g, "ê");
    if (s === "cén" || s === "yén" || s === "gég" || s === "yég") s = s.replace("é", "ê");
    else if (s === "heu") s = "hêu";

    if (s === "m" || s === "ng") return cap(s);

    let init = "";
    let fin = s;
    if (/^(?:gu|ku)[aeoéê]/.test(s)) {
      init = s[0] + "w";
      fin = s.slice(2);
    } else if (s.startsWith("ng") && s.length > 2) {
      init = "ng";
      fin = s.slice(2);
    } else if (s.startsWith("ch") && hasOwn(GZ_FINAL_TO_JP, s.slice(2))) {
      init = "c";
      fin = s.slice(2);
    } else if (/^[bpmfdtnlgkhzcsjqxyw]/.test(s)) {
      init = s[0];
      fin = s.slice(1);
    }

    if (JQX_INIT_MAP[init]) {
      const jpInit = JQX_INIT_MAP[init];
      if (YU_FINAL_MAP[fin]) return cap(jpInit + YU_FINAL_MAP[fin]);
      init = jpInit;
    } else if (init === "y") {
      if (Y_U_FINAL_MAP[fin]) return cap("j" + Y_U_FINAL_MAP[fin]);
      init = "j";
    }

    const mappedFin = GZ_FINAL_TO_JP[fin];
    return mappedFin ? cap(init + mappedFin) : null;
  }

  function convertPinyinRuns(str, toneClass, mapTone) {
    if (!str || state.pinyinScheme !== "jp") return str || "";
    const text = String(str);
    const re = new RegExp(`([A-Za-zêéüèēíÊÉÜ]+)(${toneClass})`, "g");
    const nextRe = new RegExp(`^[A-Za-zêéüèēíÊÉÜ]+${toneClass}`);
    return text.replace(re, (match, base, toneRaw, offset) => {
      const jp = convertSyllableGzToJp(base);
      if (!jp) return match;
      const tone = mapTone ? mapTone(toneRaw) : toneRaw;
      return jp + tone + (nextRe.test(text.slice(offset + match.length)) ? "-" : "");
    });
  }

  const toJp = (str) => convertPinyinRuns(str, "[¹²³⁴⁵⁶]+", (t) => t.replace(/[¹²³⁴⁵⁶]/g, (c) => SUP_TONE_MAP[c] || c));
  const toJpAscii = (str) => convertPinyinRuns(str, "[1-6]");

  function convertPhoneticSymbol(sym) {
    const s = String(sym || "").trim();
    if (!s || state.pinyinScheme !== "jp") return s;
    if (hasOwn(GP_INITIAL_TO_JP, s)) return GP_INITIAL_TO_JP[s];
    if (hasOwn(GZ_FINAL_TO_JP, s)) return GZ_FINAL_TO_JP[s];
    if (s.includes("→")) {
      const [left, right] = s.split("→").map((x) => x.trim());
      return `${left} → ${GP_INITIAL_TO_JP[right] || GZ_FINAL_TO_JP[right] || right}`;
    }
    return s;
  }

  function convertPhoneticIpa(ipa) {
    const s = String(ipa || "").trim();
    if (!s || state.pinyinScheme !== "jp") return s;
    if (/^\[[a-zêéü]+\]$/.test(s)) {
      const jp = convertSyllableGzToJp(s.slice(1, -1));
      return jp ? `[${jp}]` : s;
    }
    return IPA_TAIL_TO_JP[s] || toJp(s);
  }

  function convertExampleLabel(label) {
    const s = String(label || "");
    if (!s || state.pinyinScheme !== "jp") return s;
    const m = s.match(/^(\(\d+\)\s*)(.+)$/);
    if (!m) return toJp(s);
    const body = m[2].trim();
    if (/[¹²³⁴⁵⁶]/.test(body)) return m[1] + toJp(body);
    return m[1] + (GP_INITIAL_TO_JP[body] || GZ_FINAL_TO_JP[body] || convertSyllableGzToJp(body) || body);
  }

  function convertContrastTitle(title) {
    const s = String(title || "");
    if (!s || state.pinyinScheme !== "jp") return s;
    if (s === "j/q/x — z/c/s 對比") return "z / c / s 對比（廣拼分 j/q/x）";
    return s
      .replace(/(^|[^A-Za-zêéüÊÉÜ])(gu|ku)(?![A-Za-zêéüÊÉÜ])/g, (_, p, m) => p + (GP_INITIAL_TO_JP[m] || m))
      .replace(/-b(?![A-Za-z])/g, "-p").replace(/-d(?![A-Za-z])/g, "-t").replace(/-g(?![A-Za-z])/g, "-k")
      .replace(
        /(^|[^A-Za-zêéüÊÉÜ])(ai|ao|am|an|ang|ei|eo|em|en|eng|éng|ég|éi|é|êg|êd|êng|ên|êu|ê|üd|ün|ü)(?![A-Za-zêéüÊÉÜ])/g,
        (_, p, m) => p + (GZ_FINAL_TO_JP[m] || m)
      );
  }

  // ==================== 狀態管理與 DOM 參照 ====================
  function loadPrefs() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); }
    catch { return {}; }
  }

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        lessonId: state.currentLessonId,
        pinyinScheme: state.pinyinScheme
      }));
    } catch {}
  }

  const saved = loadPrefs();
  const state = {
    currentLessonId: data.lessons.some((l) => l.id === saved.lessonId) ? saved.lessonId : data.lessons[0].id,
    currentTab: "dialogue",
    pinyinScheme: saved.pinyinScheme === "jp" ? "jp" : "gz",
    loadedFilePath: "",
    playToken: 0,
    segmentStart: 0,
    segmentEnd: null,
    isSeeking: false,
    seekGuardTimer: null,
    currentPlayingEl: null,
    playAllBtn: null,
    rafId: null,
    toastTimer: null
  };

  const audio = new Audio();
  audio.preload = "auto";

  const $ = (id) => document.getElementById(id);
  const els = {
    bookTitle: $("bookTitle"),
    bookSubtitle: $("bookSubtitle"),
    lessonNav: $("lessonNav"),
    lessonContainer: $("lessonContainer"),
    pinyinSchemeBtn: $("pinyinSchemeBtn"),
    sidebar: $("sidebar"),
    sidebarOverlay: $("sidebarOverlay"),
    menuToggleBtn: $("menuToggleBtn"),
    closeSidebarBtn: $("closeSidebarBtn"),
    miniPlayer: $("miniPlayer"),
    miniPlayerText: $("miniPlayerText"),
    miniProgressFill: $("miniProgressFill"),
    miniStopBtn: $("miniStopBtn"),
    toast: $("toast")
  };

  function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    clearTimeout(state.toastTimer);
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    state.toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2400);
  }

  function parseTimeToSeconds(str) {
    if (!str) return null;
    const clean = str.trim();
    if (!clean.includes(":")) {
      const n = parseFloat(clean);
      return Number.isNaN(n) ? null : n;
    }
    const p = clean.split(":").map(Number);
    if (p.some(Number.isNaN)) return null;
    if (p.length === 2) return p[0] * 60 + p[1];
    if (p.length === 3) return p[0] * 3600 + p[1] * 60 + p[2];
    return null;
  }

  // ==================== 音頻播放引擎（rAF + timeupdate 雙重邊界監控） ====================
  function cancelPlaybackLoop() {
    if (state.rafId !== null) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
  }

  function clearSeekGuard() {
    if (state.seekGuardTimer !== null) {
      clearTimeout(state.seekGuardTimer);
      state.seekGuardTimer = null;
    }
  }

  function armSeekGuard(token) {
    clearSeekGuard();
    state.seekGuardTimer = setTimeout(() => {
      if (state.playToken !== token) return;
      state.isSeeking = false;
      audio.muted = false;
    }, 350);
  }

  function checkSegmentBounds(token) {
    if (state.playToken !== token || audio.paused || audio.seeking) return;
    if (state.isSeeking) {
      if (Math.abs(audio.currentTime - state.segmentStart) < 1.5) {
        state.isSeeking = false;
        audio.muted = false;
        clearSeekGuard();
      } else {
        return;
      }
    }
    const effEnd = state.segmentEnd !== null ? state.segmentEnd : (audio.duration || 0);
    const span = effEnd - state.segmentStart;
    if (span > 0) {
      const pct = Math.min(100, Math.max(0, ((audio.currentTime - state.segmentStart) / span) * 100));
      els.miniProgressFill.style.width = pct + "%";
    }
    if (state.segmentEnd !== null && audio.currentTime >= state.segmentEnd) stopAudio();
  }

  function startPlaybackLoop(token) {
    cancelPlaybackLoop();
    function tick() {
      if (state.playToken !== token || audio.paused) {
        state.rafId = null;
        return;
      }
      checkSegmentBounds(token);
      if (state.playToken === token && !audio.paused) state.rafId = requestAnimationFrame(tick);
    }
    state.rafId = requestAnimationFrame(tick);
  }

  function setElPlaying(el, playing) {
    if (!el) return;
    el.classList.toggle("is-playing", playing);
    const icon = el.querySelector(".js-play-icon");
    if (icon) icon.textContent = playing ? "■" : "▶";
  }

  function stopAudio() {
    state.playToken += 1;
    state.isSeeking = false;
    state.segmentEnd = null;
    cancelPlaybackLoop();
    clearSeekGuard();
    audio.pause();
    audio.muted = false;
    setElPlaying(state.currentPlayingEl, false);
    state.currentPlayingEl = null;
    if (state.playAllBtn) {
      state.playAllBtn.textContent = "▶ 連播課文";
      state.playAllBtn = null;
    }
    els.miniPlayer.classList.remove("show");
    els.miniProgressFill.style.width = "0%";
    document.body.classList.remove("audio-active");
  }

  function playSegment(src, targetEl, labelText, isPlayAll) {
    if (!isPlayAll && state.currentPlayingEl === targetEl && !audio.paused) {
      stopAudio();
      return;
    }

    const token = ++state.playToken;
    cancelPlaybackLoop();
    clearSeekGuard();
    audio.pause();

    if (!isPlayAll && state.playAllBtn) {
      state.playAllBtn.textContent = "▶ 連播課文";
      state.playAllBtn = null;
    }
    setElPlaying(state.currentPlayingEl, false);

    if (!src) {
      stopAudio();
      showToast("尚未配置此段音頻");
      return;
    }

    const [rawPath, startStr, endStr] = src.split("|");
    const filePath = rawPath.trim();
    const parsedStart = parseTimeToSeconds(startStr);
    const startTime = parsedStart !== null ? parsedStart : 0;
    const endTime = parseTimeToSeconds(endStr);

    state.segmentStart = startTime;
    state.segmentEnd = endTime;
    state.currentPlayingEl = targetEl;
    setElPlaying(targetEl, true);

    els.miniPlayerText.textContent = labelText || "正在播放錄音...";
    els.miniProgressFill.style.width = "0%";
    els.miniPlayer.classList.add("show");
    document.body.classList.add("audio-active");

    if (state.loadedFilePath === filePath && audio.readyState >= 1) {
      audio.muted = false;
      if (Math.abs(audio.currentTime - startTime) > 0.03) {
        state.isSeeking = true;
        audio.currentTime = startTime;
        armSeekGuard(token);
      } else {
        state.isSeeking = false;
      }
    } else {
      state.loadedFilePath = filePath;
      state.isSeeking = startTime > 0;
      audio.muted = startTime > 0;
      audio.src = filePath;
      audio.load();
      audio.addEventListener("loadedmetadata", () => {
        if (state.playToken !== token) return;
        if (startTime > 0) {
          audio.currentTime = startTime;
          armSeekGuard(token);
        } else {
          state.isSeeking = false;
          audio.muted = false;
        }
      }, { once: true });
    }

    const playPromise = audio.play();
    startPlaybackLoop(token);

    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          if (state.playToken !== token) return;
          if (!audio.seeking && Math.abs(audio.currentTime - startTime) < 1.0) {
            state.isSeeking = false;
            audio.muted = false;
            clearSeekGuard();
          }
          startPlaybackLoop(token);
        })
        .catch((err) => {
          if (state.playToken !== token || (err && err.name === "AbortError")) return;
          stopAudio();
          showToast("找不到音頻文件：" + filePath);
        });
    }
  }

  audio.addEventListener("play", () => startPlaybackLoop(state.playToken));
  audio.addEventListener("seeked", () => { state.isSeeking = false; audio.muted = false; clearSeekGuard(); });
  audio.addEventListener("timeupdate", () => checkSegmentBounds(state.playToken));
  audio.addEventListener("ended", stopAudio);
  audio.addEventListener("error", () => {
    if (!state.loadedFilePath) return;
    const badPath = state.loadedFilePath;
    state.loadedFilePath = "";
    stopAudio();
    showToast("音頻載入失敗：" + badPath);
  });

  function startPlayAll(btn) {
    if (state.playAllBtn === btn) {
      stopAudio();
      return;
    }
    const fullSrc = (btn.dataset.audio || "").trim();
    if (!fullSrc) {
      showToast("本課課文尚未配置音頻");
      return;
    }
    stopAudio();
    state.playAllBtn = btn;
    btn.textContent = "■ 停止連播";
    playSegment(fullSrc, btn, btn.dataset.label || "課文全文朗讀", true);
  }

  // ==================== 共用視圖元件 ====================
  function renderDialogueRow(item, num) {
    return `
      <div class="dialogue-row interactive-tile js-audio-trigger" data-audio="${esc(item.audio || "")}" data-label="${esc(item.cantonese || item.word || "")}">
        <div class="audio-circle js-play-icon">▶</div>
        <div class="dialogue-content">
          <div class="dialogue-top-line">
            <span class="line-num">${String(num).padStart(2, "0")}</span>
            <div class="text-cantonese">${esc(item.cantonese || item.word || "")}</div>
          </div>
          ${item.pinyin ? `<div class="text-pinyin">${esc(toJp(item.pinyin))}</div>` : ""}
          ${item.mandarin || item.meaning ? `<div class="text-mandarin">${esc(item.mandarin || item.meaning)}</div>` : ""}
        </div>
      </div>`;
  }

  function renderVocabGrid(list) {
    return `<div class="vocab-grid">${list.map((v) => `
      <div class="vocab-card interactive-tile js-audio-trigger" data-audio="${esc(v.audio || "")}" data-label="${esc(v.word)}">
        <div class="vocab-top">
          <span class="vocab-word">${esc(v.word)}</span>
          <span class="vocab-play-mini js-play-icon">▶</span>
        </div>
        ${v.pinyin ? `<div class="text-pinyin">${esc(toJp(v.pinyin))}</div>` : ""}
        ${v.meaning ? `<div class="text-mandarin">${esc(v.meaning)}</div>` : ""}
      </div>`).join("")}</div>`;
  }

  function renderComparePairs(pairs) {
    if (!pairs || !pairs.length) return "";
    return pairs.map((p) => `
      <div class="compare-pair">
        <div class="compare-col"><span class="compare-tag tag-yue">粵</span><strong>${esc(toJp(p.cantonese))}</strong></div>
        <div class="compare-col"><span class="compare-tag tag-pth">普</span><span>${esc(p.mandarin)}</span></div>
      </div>`).join("");
  }

  function renderDefCards(cards) {
    if (!cards || !cards.length) return "";
    return `<div class="def-card-grid">${cards.map((c) => `
      <div class="def-card">
        <div class="def-card-head">
          <div class="def-term-group">
            <span class="def-term">${esc(toJp(c.term))}</span>
            ${c.pinyin ? `<span class="def-pinyin text-pinyin">${esc(toJp(c.pinyin))}</span>` : ""}
          </div>
          ${c.mandarin ? `<span class="def-mandarin-pill">${esc(c.mandarin)}</span>` : ""}
        </div>
        ${c.desc ? `<div class="def-desc">${esc(toJp(c.desc))}</div>` : ""}
        ${c.example ? `<div class="def-example">${esc(toJp(c.example))}</div>` : ""}
      </div>`).join("")}</div>`;
  }

  function renderExplanationBlocks(blocks) {
    return blocks.map((g) => `
      <div class="grammar-block">
        ${g.title ? `<h4>${esc(toJp(g.title))}</h4>` : ""}
        ${g.explanation ? `<p class="grammar-desc">${esc(toJp(g.explanation))}</p>` : ""}
        ${(g.bullets && g.bullets.length) ? `<ul class="grammar-bullets">${g.bullets.map((b) => `<li>${esc(toJp(b))}</li>`).join("")}</ul>` : ""}
        ${renderComparePairs(g.pairs)}
        ${(g.subBlocks || []).map((sb) => `
          <div class="grammar-subblock">
            ${sb.subtitle ? `<div class="grammar-subtitle">${esc(toJp(sb.subtitle))}</div>` : ""}
            ${sb.desc ? `<p class="grammar-desc">${esc(toJp(sb.desc))}</p>` : ""}
            ${renderComparePairs(sb.pairs)}
          </div>`).join("")}
        ${g.note ? `<div class="grammar-note">${esc(toJp(g.note))}</div>` : ""}
        ${(g.cards && g.cards.length) ? `${g.cardsTitle ? `<div class="sub-heading">${esc(g.cardsTitle)}</div>` : ""}${renderDefCards(g.cards)}` : ""}
      </div>`).join("");
  }

  // ==================== 語音、聆聽與練習渲染 ====================
  function renderSoundMatrix(ph, matrixDef) {
    const bySym = new Map((ph.chart || []).map((c) => [String(c.symbol || "").trim(), c]));
    const cols = state.pinyinScheme === "jp" ? matrixDef.colsJp : matrixDef.colsGp;
    const isWide = cols.length > 4;

    const renderCell = (cellSpec, isLead) => {
      const item = typeof cellSpec === "string" ? bySym.get(cellSpec) : cellSpec;
      if (!item) return `<div class="sound-matrix-empty ${isLead ? "is-lead-col" : ""}" aria-hidden="true"></div>`;
      const playable = item.audio !== undefined && item.audio !== null;
      const dispSym = convertPhoneticSymbol(item.symbol);
      const cls = ["sound-matrix-cell", isLead ? "is-lead-col" : "", playable ? "interactive-tile js-audio-trigger" : "is-ref-only"].filter(Boolean).join(" ");
      return `
        <div class="${cls}" ${playable ? `data-audio="${esc(item.audio)}" data-label="${esc(dispSym + " " + item.char)}"` : ""}>
          ${playable ? `<span class="sound-chip-play js-play-icon">▶</span>` : ""}
          <span class="sound-matrix-sym">${esc(dispSym)}</span>
          <span class="sound-matrix-char">${esc(item.char)}</span>
        </div>`;
    };

    return `
      <div class="sound-matrix-wrap ${isWide ? "is-wide" : ""}">
        <div class="sound-matrix cols-${cols.length}">
          ${cols.map((col, idx) => `<div class="sound-matrix-th ${idx === 0 ? "is-lead-col" : ""}">${esc(col)}</div>`).join("")}
          ${matrixDef.rows.map((row) => renderCell(row.lead, true) + row.cells.map((c) => renderCell(c, false)).join("")).join("")}
        </div>
      </div>
      ${isWide ? `<p class="matrix-scroll-tip">↔ 手機端可左右滑動對齊檢視各韻尾</p>` : ""}
      ${ph.chartFootnote ? `<p class="chart-footnote">${esc(ph.chartFootnote)}</p>` : ""}`;
  }

  function renderPhoneticsCard(ph) {
    if (ph === null) return "";
    if (!ph || (!ph.topic && !ph.note && !(ph.chart && ph.chart.length) && !(ph.examples && ph.examples.length))) {
      return `<section class="section-card"><h3 class="section-title">五（一）語音講解</h3><div class="empty-slot">尚未填入語音講解</div></section>`;
    }

    const isToneChart = ph.topic === "聲調";
    let chartHtml = "";
    if (ph.chart && ph.chart.length) {
      const matrixDef = PHONETIC_MATRIX_DEFS[ph.topic];
      chartHtml = matrixDef ? renderSoundMatrix(ph, matrixDef) : `
        <div class="sound-chart-grid">${ph.chart.map((c) => {
          const playable = !isToneChart && c.audio !== undefined && c.audio !== null;
          const dispSym = convertPhoneticSymbol(c.symbol);
          const dispIpa = convertPhoneticIpa(c.ipa);
          return `
            <div class="sound-chip ${playable ? "interactive-tile js-audio-trigger" : ""}" ${playable ? `data-audio="${esc(c.audio)}" data-label="${esc(dispSym + " " + c.char)}"` : ""}>
              ${playable ? `<span class="sound-chip-play js-play-icon">▶</span>` : ""}
              <span class="sound-chip-sym">${esc(dispSym)}</span>
              <span class="sound-chip-char">${esc(c.char)}</span>
              ${dispIpa ? `<span class="sound-chip-ipa">${esc(dispIpa)}</span>` : ""}
            </div>`;
        }).join("")}</div>
        ${ph.chartFootnote ? `<p class="chart-footnote">${esc(ph.chartFootnote)}</p>` : ""}`;
    }

    const noteHtml = ph.note ? `<div class="sub-heading">1. 說明</div><p class="grammar-desc">${esc(toJp(ph.note))}</p>` : "";

    const examplesHtml = (ph.examples && ph.examples.length) ? `
      <div class="sub-heading">2. 字例</div>
      <div class="phonetic-examples-grid">${ph.examples.map((ex) => `
        <div class="phonetic-ex-card">
          <span class="phonetic-ex-head">${esc(convertExampleLabel(ex.label))}</span>
          <div class="phonetic-ex-words">${(ex.words || []).map((w) => {
            const playable = w.audio !== undefined && w.audio !== null;
            return `
              <div class="phonetic-word-row ${playable ? "interactive-tile js-audio-trigger" : ""}" ${playable ? `data-audio="${esc(w.audio)}" data-label="${esc(w.word)}"` : ""}>
                <div class="phonetic-word-text"><strong>${esc(w.word)}</strong><span class="text-pinyin">${esc(toJp(w.pinyin))}</span></div>
                ${playable ? `<span class="phonetic-play-xs js-play-icon">▶</span>` : ""}
              </div>`;
          }).join("")}</div>
        </div>`).join("")}</div>` : "";

    const contrastsHtml = (ph.contrasts && ph.contrasts.length) ? `
      <div class="sub-heading">3. 對比</div>
      ${ph.contrasts.map((grp, i) => `
        <div class="contrast-group">
          <strong>(${i + 1}) ${esc(convertContrastTitle(grp.title || ""))}</strong>
          <div class="contrast-chips">${(grp.pairs || []).map((p) => {
            const isObj = p && typeof p === "object";
            const text = isObj ? p.text : p;
            if (!isObj || p.audio === undefined || p.audio === null) {
              return `<span class="contrast-chip"><span>${esc(toJp(text))}</span></span>`;
            }
            const parts = splitContrastParts(text);
            const partAudios = Array.isArray(p._partAudios) ? p._partAudios : [];
            if (parts.length > 1) {
              return `<div class="contrast-pair-box">${parts.map((partText, k) => {
                const disp = toJp(partText);
                return `${k > 0 ? `<span class="contrast-dash">—</span>` : ""}
                  <button type="button" class="contrast-sub-btn interactive-tile js-audio-trigger" data-audio="${esc(partAudios[k] || "")}" data-label="${esc(disp)}">
                    <span class="contrast-play-icon js-play-icon">▶</span><span>${esc(disp)}</span>
                  </button>`;
              }).join("")}</div>`;
            }
            const disp = toJp(text);
            return `
              <span class="contrast-chip interactive-tile js-audio-trigger" data-audio="${esc(partAudios[0] || p.audio || "")}" data-label="${esc(disp)}">
                <span class="contrast-play-icon js-play-icon">▶</span><span>${esc(disp)}</span>
              </span>`;
          }).join("")}</div>
        </div>`).join("")}` : "";

    let drillsHtml = "";
    if (ph.drills) {
      const lessonWords = (ph.drills.lessonWords || []).length ? `
        <div class="grammar-subtitle">（1）課文詞語</div>
        <div class="contrast-chips" style="margin-bottom:10px;">
          ${ph.drills.lessonWords.map((w) => `<span class="contrast-chip">${esc(w.word)} <span class="text-pinyin">${esc(toJp(w.pinyin))}</span></span>`).join("")}
        </div>` : "";
      const extraItems = (ph.drills.extra || []).length ? `
        <div class="grammar-subtitle">（2）補充練習</div>
        ${ph.drills.extra.map((item) => `
          <div class="drill-sentence">
            <div style="font-weight:800;">${esc(item.text)}</div>
            ${item.pinyin ? `<div class="text-pinyin">${esc(toJp(item.pinyin))}</div>` : ""}
            ${item.note ? `<div class="text-mandarin">${esc(toJp(item.note))}</div>` : ""}
          </div>`).join("")}` : "";
      if (lessonWords || extraItems) drillsHtml = `<div class="sub-heading">4. 發音練習</div>${lessonWords}${extraItems}`;
    }

    const dispTopic = state.pinyinScheme === "jp" ? (TOPIC_TO_JP[ph.topic] || ph.topic) : ph.topic;
    return `
      <section class="section-card">
        <h3 class="section-title">五（一）語音講解${dispTopic ? "：" + esc(dispTopic) : ""}</h3>
        ${chartHtml}${noteHtml}${examplesHtml}${contrastsHtml}${drillsHtml}
      </section>`;
  }

  function renderListeningCard(ls) {
    if (!ls || !(ls.groups && ls.groups.length)) return "";
    return `
      <section class="section-card">
        <div class="section-header-row">
          <h3 class="section-title">${esc(ls.title || "七、會話聆聽練習")}</h3>
          <button type="button" class="pill-btn accent-btn js-audio-trigger" data-audio="${esc(ls.fullAudio || "")}" data-label="會話聆聽錄音">
            <span class="js-play-icon">▶</span> 播放整節錄音
          </button>
        </div>
        ${ls.groups.map((grp) => `
          <div class="listening-group">
            ${grp.title ? `<div class="listening-group-title">${esc(grp.title)}</div>` : ""}
            ${(grp.lines || []).map((line) => {
              const playable = line.audio !== undefined && line.audio !== null;
              return `
                <div class="listening-line ${playable ? "interactive-tile js-audio-trigger" : ""}" ${playable ? `data-audio="${esc(line.audio)}" data-label="${esc((line.speaker ? line.speaker + "：" : "") + line.text.slice(0, 14))}"` : ""}>
                  <div>${line.speaker ? `<span class="listening-speaker">${esc(line.speaker)}：</span>` : ""}<span>${esc(line.text)}</span></div>
                  ${playable ? `<span class="phonetic-play-xs js-play-icon">▶</span>` : ""}
                </div>`;
            }).join("")}
          </div>`).join("")}
      </section>`;
  }

  function mapFillCharAnswer(ans, title) {
    const a = String(ans || "").trim();
    if (!a || state.pinyinScheme !== "jp" || /^[1-6]$/.test(a)) return a;
    if (title.includes("入聲韻尾") && GP_CODA_TO_JP[a]) return GP_CODA_TO_JP[a];
    if (title.includes("聲母")) return GP_INITIAL_TO_JP[a] || a;
    if (title.includes("韻母")) return GZ_FINAL_TO_JP[a] || a;
    if (/[1-6]$/.test(a)) return toJpAscii(a);
    return convertSyllableGzToJp(a) || a;
  }

  function renderExerciseGroups(groups) {
    if (!groups || !groups.length) return `<div class="empty-slot">尚未填入練習題</div>`;
    const isJp = state.pinyinScheme === "jp";

    return groups.map((grp, gIdx) => {
      let body = "";
      let dispTitle = grp.title || "";
      let dispInst = grp.instruction || "";
      if (isJp) {
        dispTitle = dispTitle.replace("（b / d / g）", "（p / t / k）");
        dispInst = toJp(dispInst)
          .replace(/韻尾為 b/g, "韻尾為 p").replace(/韻母為 an/g, "韻母為 aan")
          .replace(/聲母為 d（注意圓唇聲母 gu 與後鼻音 ng）/g, "聲母為 d（注意圓唇聲母 gw 與後鼻音 ng）")
          .replace(/本書廣州話拼音方案/g, "香港粵拼方案").replace(/dai6ga1/g, "daai6-gaa1");
      }

      if (grp.type === "fill-word") {
        const isPyTask = /粵語拼音/.test(grp.title || "");
        body = `
          <div class="fill-word-grid">${(grp.items || []).map((it, i) => {
            const rawAns = it.answer || "";
            const dispAns = (isPyTask && isJp) ? toJpAscii(rawAns) : rawAns;
            const rawAccepts = (it.accept && it.accept.length) ? it.accept : [rawAns];
            const accepts = (isPyTask && isJp) ? Array.from(new Set(rawAccepts.map((x) => toJpAscii(toJp(x))))) : rawAccepts;
            return `
              <div class="fill-word-item">
                <div class="fill-word-prompt"><span class="line-num">${i + 1}</span><span>${esc(toJp(it.prompt))}</span></div>
                <input type="text" class="fill-input js-fill-word-input" placeholder="${isPyTask ? "輸入對應拼音..." : "輸入對應詞語..."}"
                       data-answer="${esc(dispAns)}" data-accept="${esc(JSON.stringify(accepts))}" data-is-pinyin="${isPyTask ? "1" : ""}" autocomplete="off" />
                <div class="fill-feedback js-fill-feedback"></div>
              </div>`;
          }).join("")}</div>
          <div class="quiz-actions">
            <button type="button" class="pill-btn active js-check-fill-word">檢查答案</button>
            <button type="button" class="pill-btn accent-btn js-reveal-fill-word">顯示全部答案</button>
            <button type="button" class="pill-btn js-reset-group">清空重填</button>
          </div>`;
      } else if (grp.type === "fill-char") {
        body = `${(grp.sentences || []).map((sent) => `
          <div class="char-sentence-box">
            ${sent.label ? `<div class="grammar-desc" style="margin-bottom:8px;">${esc(sent.label)}</div>` : ""}
            <div class="char-blank-row">${(sent.chars || []).map((ch) => {
              const ans = mapFillCharAnswer(ch.answer, grp.title || "");
              return `
                <div class="char-blank-tile">
                  <span class="char-blank-hanzi">${esc(ch.char)}</span>
                  <input type="text" class="char-input js-fill-char-input" maxlength="6"
                         data-answer="${esc(ans)}" data-pinyin="${esc(toJp(ch.pinyin || ""))}" aria-label="${esc(ch.char)}" autocomplete="off" />
                  <span class="char-ans-hint js-char-hint">${esc(ans)}</span>
                </div>`;
            }).join("")}</div>
          </div>`).join("")}
          <div class="quiz-actions">
            <button type="button" class="pill-btn active js-check-fill-char">檢查答案</button>
            <button type="button" class="pill-btn accent-btn js-reveal-fill-char">顯示正確答案</button>
            <button type="button" class="pill-btn js-reset-group">清空重填</button>
          </div>`;
      } else if (grp.type === "contrast") {
        body =
          ((grp.pairs && grp.pairs.length) ? `<div class="contrast-chips" style="margin-bottom:10px;">${grp.pairs.map((p) => `<span class="contrast-chip">${esc(toJp(p))}</span>`).join("")}</div>` : "") +
          ((grp.items && grp.items.length) ? `<div class="def-card-grid">${grp.items.map((it) => `
            <div class="def-card">
              <div class="def-card-head">
                <div class="def-term-group">
                  <span class="def-term">${esc(it.char)}</span>
                  <span class="def-pinyin text-pinyin">${esc(toJp(it.pinyin))}</span>
                </div>
              </div>
              <div class="yue-char-tags" style="margin-top:4px;">${(it.words || []).map((w) => `<span class="yue-char-tag">${esc(toJp(w))}</span>`).join("")}</div>
            </div>`).join("")}</div>` : "");
      } else if (grp.type === "choice") {
        if (isJp) dispTitle += "（原書廣拼辨析題）";
        body = (grp.items || []).map((ex, i) => `
          <div class="quiz-item">
            <div class="quiz-q">${i + 1}. ${esc(ex.question)}</div>
            <div class="quiz-options">${(ex.options || []).map((opt) =>
              `<button type="button" class="quiz-opt-btn" data-opt="${esc(opt)}" data-ans="${esc(ex.answer)}">${esc(opt)}</button>`).join("")}
            </div>
          </div>`).join("");
      } else if (grp.type === "reveal") {
        body = (grp.items || []).map((ex, i) => `
          <div class="quiz-item">
            <div class="quiz-q">${i + 1}. ${esc(toJp(ex.question))}</div>
            ${ex.answer ? `<button type="button" class="pill-btn js-reveal-btn">查看參考答案</button>
              <div class="quiz-answer-box">參考答案：<strong>${esc(toJp(ex.answer))}</strong></div>` : ""}
          </div>`).join("");
      } else if (grp.type === "speaking") {
        body = `<div class="speaking-box">${(grp.lines || []).map((ln) => `
          <div><span class="speaking-role ${ln.role === "乙" ? "role-b" : ""}">${esc(ln.role)}</span><span>${esc(toJp(ln.text))}</span></div>`).join("")}</div>`;
      }

      return `
        <div class="exercise-group" data-group-index="${gIdx}">
          <h4 class="exercise-group-title">${esc(dispTitle)}</h4>
          ${dispInst ? `<p class="exercise-inst">${esc(dispInst)}</p>` : ""}
          ${body}
        </div>`;
    }).join("");
  }

  // ==================== 頁面主渲染 ====================
  function renderNav() {
    els.lessonNav.innerHTML = PARTS.map((partName) => {
      const partLessons = data.lessons.filter((l) => l.part === partName);
      if (!partLessons.length) return "";
      return `<div class="nav-group-title">${esc(partName)}</div>` + partLessons.map((lesson) => `
        <button type="button" class="nav-item ${lesson.id === state.currentLessonId ? "active" : ""}" data-lesson-id="${lesson.id}">
          <span class="nav-num">${String(lesson.id).padStart(2, "0")}</span>
          <span>${esc(lesson.title || "未命名課程")}</span>
        </button>`).join("");
    }).join("");
  }

  function renderLessonHeader(lesson) {
    const paddedId = String(lesson.id).padStart(2, "0");
    const lead = lesson.leadSentence;
    const leadHtml = (lead && (lead.cantonese || lead.pinyin || lead.mandarin)) ? `
      <div class="lead-quote">
        ${lead.cantonese ? `<div class="lead-cantonese">${esc(lead.cantonese)}</div>` : ""}
        ${lead.pinyin ? `<div class="lead-pinyin">${esc(toJp(lead.pinyin))}</div>` : ""}
        ${lead.mandarin ? `<div class="lead-mandarin">${esc(lead.mandarin)}</div>` : ""}
      </div>` : "";
    return `
      <header class="lesson-header">
        <div class="lesson-title-group">
          <span class="lesson-meta">${esc(lesson.part)} · 第 ${paddedId} 課</span>
          <h2 class="lesson-title">${esc(lesson.title)}</h2>
          ${lesson.pinyinTitle ? `<span class="lesson-pinyin">${esc(toJp(lesson.pinyinTitle))}</span>` : ""}
        </div>
        ${leadHtml}
      </header>`;
  }

  function renderTabContent(lesson) {
    const isLowerPart = lesson.part === "下編";

    if (state.currentTab === "dialogue") {
      if (!lesson.dialogues || !lesson.dialogues.length) {
        return `<section class="section-card"><h3 class="section-title">一、課文</h3><div class="empty-slot">尚未填入課文</div></section>`;
      }
      let lineCounter = 0;
      const rows = lesson.dialogues.map((item) => item.scene
        ? `<div class="scene-divider">${esc(item.scene)}</div>`
        : renderDialogueRow(item, ++lineCounter)).join("");

      const firstDlg = lesson.dialogues.find((it) => it && !it.scene && it.audio && String(it.audio).trim());
      const fullAudio = firstDlg ? String(firstDlg.audio).split("|")[0].trim() : `audio/${lesson.id}-1.mp3`;
      const fullLabel = `第 ${String(lesson.id).padStart(2, "0")} 課 · ${lesson.title}（全文朗讀）`;

      return `
        <section class="section-card">
          <div class="section-header-row">
            <h3 class="section-title">一、課文與普通話對譯</h3>
            <button type="button" class="pill-btn accent-btn js-play-all" data-audio="${esc(fullAudio)}" data-label="${esc(fullLabel)}">▶ 連播課文</button>
          </div>
          <div class="dialogue-list">${rows}</div>
        </section>`;
    }

    if (state.currentTab === "vocab") {
      const core = (lesson.vocabulary && lesson.vocabulary.core) || [];
      const supp = (lesson.vocabulary && lesson.vocabulary.supplementary) || [];
      let suppHtml = `<div class="empty-slot">尚未填入補充語彙</div>`;
      if (supp.length) {
        suppHtml = Array.isArray(supp[0].items)
          ? supp.map((group) => `
              <div class="vocab-group">
                ${group.category ? `<div class="vocab-group-tag">${esc(toJp(group.category))}</div>` : ""}
                ${group.layout === "sentences"
                  ? `<div class="dialogue-list">${(group.items || []).map((it, i) => renderDialogueRow(it, i + 1)).join("")}</div>`
                  : renderVocabGrid(group.items || [])}
              </div>`).join("")
          : renderVocabGrid(supp);
      }
      return `
        <section class="section-card"><h3 class="section-title">二、重點詞彙</h3>${core.length ? renderVocabGrid(core) : `<div class="empty-slot">尚未填入重點詞彙</div>`}</section>
        <section class="section-card"><h3 class="section-title">三、補充語彙</h3>${suppHtml}</section>`;
    }

    if (state.currentTab === "grammar") {
      return `
        <section class="section-card">
          <h3 class="section-title">四、重點理解</h3>
          ${(lesson.keyPoints && lesson.keyPoints.length) ? renderExplanationBlocks(lesson.keyPoints) : `<div class="empty-slot">尚未填入重點理解</div>`}
        </section>
        ${renderPhoneticsCard(lesson.phonetics)}
        <section class="section-card">
          <h3 class="section-title">${isLowerPart ? "五（一）特有詞講解" : "五（二）語法講解"}</h3>
          ${(lesson.grammar && lesson.grammar.length) ? renderExplanationBlocks(lesson.grammar) : `<div class="empty-slot">尚未填入語法講解</div>`}
        </section>`;
    }

    if (state.currentTab === "culture") {
      const cn = lesson.cultureNote || {};
      const cultureCards = renderDefCards(cn.cards);
      const cultureHtml = (cn.content || cultureCards) ? `
        <div class="culture-box">
          ${cn.title ? `<h4 class="culture-title">💡 ${esc(cn.title)}</h4>` : ""}
          ${cn.content ? `<p class="culture-content">${esc(toJp(cn.content))}</p>` : ""}
          ${cultureCards}
        </div>` : `<div class="empty-slot">尚未填入粵語趣談</div>`;

      const comm = lesson.communicative || {};
      const commSection = (comm.items && comm.items.length) ? `
        <section class="section-card">
          <h3 class="section-title">六、傳意項目介紹${comm.topic ? "：" + esc(comm.topic) : ""}</h3>
          <div class="dialogue-list">${comm.items.map((c) => `
            <div class="comm-card">
              <div class="text-cantonese" style="font-size:16px;">${esc(c.phrase)}</div>
              <div class="text-mandarin">${esc(toJp(c.example))}</div>
              ${c.pinyin ? `<div class="text-pinyin">${esc(toJp(c.pinyin))}</div>` : ""}
            </div>`).join("")}</div>
        </section>` : "";

      return `
        <section class="section-card"><h3 class="section-title">${isLowerPart ? "五（二）粵語趣談" : "五（三）粵語趣談"}</h3>${cultureHtml}</section>
        ${commSection}`;
    }

    if (state.currentTab === "practice") {
      const rd = lesson.reading || {};
      const rdTitle = rd.title || "短文朗讀";
      const rdHeading = /^[一二三四五六七八九十]+、/.test(rdTitle) ? rdTitle : `八、${rdTitle}`;
      const paras = (rd.paragraphs || []).map((p) => `
        <div class="reading-para interactive-tile js-audio-trigger" data-audio="${esc(p.audio || rd.fullAudio || "")}" data-label="${esc(rdTitle)}">
          <span class="js-play-icon reading-play-icon">▶</span>${esc(toJp(p.text))}
        </div>`).join("");

      const readingSection = `
        <section class="section-card">
          <div class="section-header-row">
            <h3 class="section-title">${esc(rdHeading)}</h3>
            <button type="button" class="pill-btn accent-btn js-audio-trigger" data-audio="${esc(rd.fullAudio || "")}" data-label="${esc(rdTitle + "全文")}">
              <span class="js-play-icon">▶</span> 播放全文錄音
            </button>
          </div>
          ${paras || `<div class="empty-slot">尚未填入短文朗讀</div>`}
        </section>`;

      if (isLowerPart) {
        const discussionGroups = (lesson.exerciseGroups || []).map((g) => ({ ...g, title: g.title === "九、討論" ? "" : g.title }));
        return renderListeningCard(lesson.listening) + readingSection + (discussionGroups.length
          ? `<section class="section-card"><h3 class="section-title">九、討論</h3>${renderExerciseGroups(discussionGroups)}</section>`
          : "");
      }

      const yueChars = lesson.cantoneseChars || [];
      const yueCharSection = yueChars.length ? `
        <section class="section-card">
          <h3 class="section-title">七、粵字辨認</h3>
          <div class="yue-char-grid">${yueChars.map((yc) => `
            <div class="yue-char-card">
              <div class="yue-char-head">
                <span class="yue-char-big">${esc(yc.char)}</span>
                <span class="text-pinyin">${esc(toJp(yc.pinyin))}</span>
              </div>
              <div class="yue-char-tags">${(yc.examples || []).map((ex) => `<span class="yue-char-tag">${esc(toJp(ex))}</span>`).join("")}</div>
            </div>`).join("")}</div>
        </section>` : "";

      return `
        <section class="section-card"><h3 class="section-title">六／七、練習</h3>${renderExerciseGroups(lesson.exerciseGroups)}</section>
        ${yueCharSection}${readingSection}`;
    }

    return "";
  }

  function renderLesson() {
    const idx = Math.max(0, data.lessons.findIndex((l) => l.id === state.currentLessonId));
    const lesson = data.lessons[idx];
    const prev = idx > 0 ? data.lessons[idx - 1] : null;
    const next = idx < data.lessons.length - 1 ? data.lessons[idx + 1] : null;

    els.lessonContainer.innerHTML =
      renderLessonHeader(lesson) +
      `<div class="tabs-bar">${TABS.map((t) => `
        <button type="button" class="tab-btn ${state.currentTab === t.key ? "active" : ""}" data-tab="${t.key}">
          <span class="tab-icon">${t.icon}</span><span class="tab-label">${t.label}</span>
        </button>`).join("")}</div>` +
      renderTabContent(lesson) +
      `<div class="lesson-footer-nav">
        <button type="button" class="pill-btn js-lesson-jump" data-lesson-id="${prev ? prev.id : ""}" ${prev ? "" : "disabled"}>← ${prev ? esc(prev.title) : "已到第一課"}</button>
        <button type="button" class="pill-btn accent-btn js-lesson-jump" data-lesson-id="${next ? next.id : ""}" ${next ? "" : "disabled"}>${next ? esc(next.title) : "已是最後一課"} →</button>
      </div>`;
  }

  function switchLesson(lessonId) {
    if (!lessonId || lessonId === state.currentLessonId) {
      closeSidebar();
      return;
    }
    stopAudio();
    state.currentLessonId = lessonId;
    state.currentTab = "dialogue";
    savePrefs();
    renderNav();
    renderLesson();
    closeSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== 互動練習批改 ====================
  function handleCheckFillWord(groupEl) {
    const inputs = groupEl.querySelectorAll(".js-fill-word-input");
    let right = 0;
    inputs.forEach((inp) => {
      const val = inp.value.trim();
      let accepts = [];
      try { accepts = JSON.parse(inp.dataset.accept || "[]"); } catch { accepts = [inp.dataset.answer]; }
      const fb = inp.nextElementSibling;
      inp.classList.remove("is-correct", "is-wrong");

      if (!val) {
        fb.textContent = "未填寫";
        fb.className = "fill-feedback err";
        inp.classList.add("is-wrong");
        return;
      }

      const isPy = inp.dataset.isPinyin === "1";
      const norm = (s) => (isPy ? String(s).trim().toLowerCase().replace(/[\s-]+/g, "") : String(s).trim().toLowerCase());
      if (accepts.some((a) => norm(a) === norm(val))) {
        right += 1;
        inp.classList.add("is-correct");
        fb.textContent = "✓ 正確";
        fb.className = "fill-feedback ok";
      } else {
        inp.classList.add("is-wrong");
        fb.textContent = "✗ 正確答案：" + inp.dataset.answer;
        fb.className = "fill-feedback err";
      }
    });
    showToast(`批改完成：答對 ${right} / ${inputs.length} 題`);
  }

  function handleRevealFillWord(groupEl) {
    groupEl.querySelectorAll(".js-fill-word-input").forEach((inp) => {
      inp.value = inp.dataset.answer;
      inp.classList.remove("is-wrong");
      inp.classList.add("is-correct");
      const fb = inp.nextElementSibling;
      fb.textContent = "參考答案";
      fb.className = "fill-feedback ok";
    });
  }

  function handleCheckFillChar(groupEl) {
    const inputs = groupEl.querySelectorAll(".js-fill-char-input");
    let right = 0;
    inputs.forEach((inp) => {
      const val = inp.value.trim().toLowerCase();
      const ans = (inp.dataset.answer || "").trim().toLowerCase();
      const hint = inp.nextElementSibling;
      inp.classList.remove("is-correct", "is-wrong");
      if (val && val === ans) {
        right += 1;
        inp.classList.add("is-correct");
        hint.textContent = inp.dataset.pinyin || ans;
      } else {
        inp.classList.add("is-wrong");
        hint.textContent = ans;
      }
      hint.classList.add("show");
    });
    showToast(`批改完成：答對 ${right} / ${inputs.length} 字`);
  }

  function handleRevealFillChar(groupEl) {
    groupEl.querySelectorAll(".js-fill-char-input").forEach((inp) => {
      inp.value = inp.dataset.answer;
      inp.classList.remove("is-wrong");
      inp.classList.add("is-correct");
      const hint = inp.nextElementSibling;
      hint.textContent = inp.dataset.pinyin || inp.dataset.answer;
      hint.classList.add("show");
    });
  }

  function handleResetGroup(groupEl) {
    groupEl.querySelectorAll("input").forEach((inp) => {
      inp.value = "";
      inp.classList.remove("is-correct", "is-wrong");
    });
    groupEl.querySelectorAll(".js-fill-feedback").forEach((fb) => {
      fb.textContent = "";
      fb.className = "fill-feedback js-fill-feedback";
    });
    groupEl.querySelectorAll(".js-char-hint").forEach((h) => h.classList.remove("show"));
  }

  // ==================== 事件監聽與啟動 ====================
  function syncTopbarUI() {
    const isJp = state.pinyinScheme === "jp";
    els.pinyinSchemeBtn.textContent = isJp ? "粵拼" : "廣拼";
    els.pinyinSchemeBtn.classList.toggle("active", isJp);
  }

  function openSidebar() {
    els.sidebar.classList.add("open");
    els.sidebarOverlay.classList.add("show");
  }

  function closeSidebar() {
    els.sidebar.classList.remove("open");
    els.sidebarOverlay.classList.remove("show");
  }

  els.lessonNav.addEventListener("click", (e) => {
    const btn = e.target.closest(".nav-item");
    if (btn) switchLesson(Number(btn.dataset.lessonId));
  });

  els.lessonContainer.addEventListener("click", (e) => {
    const t = e.target;
    const tabBtn = t.closest(".tab-btn");
    if (tabBtn) { stopAudio(); state.currentTab = tabBtn.dataset.tab; renderLesson(); return; }

    const playAllBtn = t.closest(".js-play-all");
    if (playAllBtn) { startPlayAll(playAllBtn); return; }

    const audioTrigger = t.closest(".js-audio-trigger");
    if (audioTrigger) { playSegment(audioTrigger.dataset.audio, audioTrigger, audioTrigger.dataset.label, false); return; }

    const checkWord = t.closest(".js-check-fill-word");
    if (checkWord) { handleCheckFillWord(checkWord.closest(".exercise-group")); return; }

    const revealWord = t.closest(".js-reveal-fill-word");
    if (revealWord) { handleRevealFillWord(revealWord.closest(".exercise-group")); return; }

    const checkChar = t.closest(".js-check-fill-char");
    if (checkChar) { handleCheckFillChar(checkChar.closest(".exercise-group")); return; }

    const revealChar = t.closest(".js-reveal-fill-char");
    if (revealChar) { handleRevealFillChar(revealChar.closest(".exercise-group")); return; }

    const resetBtn = t.closest(".js-reset-group");
    if (resetBtn) { handleResetGroup(resetBtn.closest(".exercise-group")); return; }

    const optBtn = t.closest(".quiz-opt-btn");
    if (optBtn) {
      optBtn.parentElement.querySelectorAll(".quiz-opt-btn").forEach((b) => b.classList.remove("correct", "wrong"));
      const ok = optBtn.dataset.opt === optBtn.dataset.ans;
      optBtn.classList.add(ok ? "correct" : "wrong");
      showToast(ok ? "答啱喇！正確 ✅" : "唔係呢個喎，再試下！");
      return;
    }

    const revealBtn = t.closest(".js-reveal-btn");
    if (revealBtn) {
      const isShown = revealBtn.nextElementSibling.classList.toggle("show");
      revealBtn.textContent = isShown ? "隱藏參考答案" : "查看參考答案";
      return;
    }

    const jumpBtn = t.closest(".js-lesson-jump");
    if (jumpBtn && !jumpBtn.disabled && jumpBtn.dataset.lessonId) switchLesson(Number(jumpBtn.dataset.lessonId));
  });

  els.pinyinSchemeBtn.addEventListener("click", () => {
    stopAudio();
    state.pinyinScheme = state.pinyinScheme === "gz" ? "jp" : "gz";
    syncTopbarUI();
    savePrefs();
    renderLesson();
    showToast(state.pinyinScheme === "jp" ? "已切換為通用香港粵拼（Jyutping）" : "已切換為《廣州話拼音方案》");
  });

  els.miniStopBtn.addEventListener("click", stopAudio);
  els.menuToggleBtn.addEventListener("click", openSidebar);
  els.closeSidebarBtn.addEventListener("click", closeSidebar);
  els.sidebarOverlay.addEventListener("click", closeSidebar);

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (els.sidebar.classList.contains("open")) closeSidebar();
    else if (!audio.paused) stopAudio();
  });

  els.bookTitle.textContent = data.bookTitle || "粵語互動教程";
  els.bookSubtitle.textContent = data.bookSubtitle || "";
  syncTopbarUI();
  renderNav();
  renderLesson();
})();