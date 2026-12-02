(() => {
  const app = document.getElementById("app");
  const subjectNav = document.getElementById("subjectNav");
  const DEFAULT_SUBJECT = "engleza";

  // ---------- utilitare ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const fmtAns = (n) => String(n).replace("-", "−").replace(".", ",");
  const fmt = (n) => (n < 0 ? "(" + String(n).replace("-", "−") + ")" : n >= 10000 ? n.toLocaleString("ro-RO") : String(n));

  // ---------- persistență (localStorage, cu fallback sigur) ----------
  const safeGet = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } };
  const safeSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignorăm */ } };
  // stele: { "materie:clasa": 0..3 }  (cheile vechi fără „:” sunt de la engleză)
  const getStars = () => {
    const s = safeGet("englishfun-stars", {});
    for (const k of Object.keys(s)) if (!k.includes(":")) { s[`engleza:${k}`] = Math.max(s[`engleza:${k}`] || 0, s[k]); delete s[k]; }
    return s;
  };
  const setStars = (s) => safeSet("englishfun-stars", s);
  const updateStarsTotal = () => {
    document.getElementById("starsTotal").textContent = Object.values(getStars()).reduce((a, b) => a + b, 0);
  };

  // ---------- pronunție ----------
  // Alegem o voce engleză, preferând vocile instalate local (merg și fără internet).
  const voices = {};
  const hasTTS = "speechSynthesis" in window;
  const pickVoices = () => {
    const vs = speechSynthesis.getVoices();
    const en = vs.filter(v => /^en([-_]|$)/i.test(v.lang));
    const gb = en.filter(v => /^en[-_]GB/i.test(v.lang));
    voices["en-GB"] = gb.find(v => v.localService) || gb[0] || en.find(v => v.localService) || en[0] || null;
  };
  if (hasTTS) { pickVoices(); speechSynthesis.addEventListener("voiceschanged", pickVoices); }
  const voiceReady = () => hasTTS && !!voices["en-GB"];

  const VOICE_HELP = `<b>🔇 Browserul nu are o voce în engleză, așa că nu poate citi cu voce tare.</b><br>
    Încearcă: <b>Firefox</b> sau <b>Microsoft Edge</b>, telefonul (Android / iPhone),
    sau, pe Linux, pornește Chrome cu <code>google-chrome --enable-speech-dispatcher</code>.`;
  let toastTimer;
  const showVoiceHelp = () => {
    let t = document.getElementById("voiceToast");
    if (!t) { t = document.createElement("div"); t.id = "voiceToast"; t.className = "toast"; document.body.appendChild(t); }
    t.innerHTML = VOICE_HELP; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 9000);
  };

  const makeUtterance = (text, lang, rate) => {
    const u = new SpeechSynthesisUtterance(text.replace(/ – /g, ", "));
    u.lang = lang; u.rate = rate; if (voices[lang]) u.voice = voices[lang];
    return u;
  };
  const speak = (text, lang) => {
    if (!voiceReady()) { if (hasTTS) pickVoices(); if (!voiceReady()) { showVoiceHelp(); return; } }
    speechSynthesis.cancel();
    // mică pauză după cancel(): Chrome pierde uneori o rostire pornită imediat după oprire
    setTimeout(() => speechSynthesis.speak(makeUtterance(text, lang, 0.85)), 60);
  };
  let currentSubject = null;
  let playToken = 0; // se schimbă la oprire / navigare, ca să întrerupă pistele în curs
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  // Rostește și așteaptă finalul. Întoarce true dacă s-a auzit ceva.
  const sayAsync = (text, lang, rate = 0.85) => new Promise(res => {
    if (!voiceReady()) return setTimeout(() => res(false), 900 + text.length * 60);
    const u = makeUtterance(text, lang, rate);
    let done = false, started = false;
    const fin = (ok) => { if (!done) { done = true; res(ok); } };
    u.onstart = () => { started = true; };
    u.onend = () => fin(true);
    u.onerror = (e) => fin(e.error === "interrupted" || e.error === "canceled" ? started : false);
    setTimeout(() => fin(started), 2500 + text.length * 130); // siguranță dacă nu vine „onend”
    speechSynthesis.speak(u);
  });
  const speakBtn = (text) => currentSubject && currentSubject.speakLang
    ? `<button class="speak" data-say="${esc(text)}" aria-label="Ascultă: ${esc(text)}">🔊</button>` : "";

  // generatoarele de exerciții sunt în js/exercitii.js (PRACTICE)

  // ---------- meniul de materii ----------
  function renderSubjectNav(activeId, gradeId) {
    subjectNav.innerHTML = SUBJECTS.map(s => {
      const hasGrade = gradeId && s.grades.some(g => g.id === gradeId);
      const href = hasGrade ? `#/${s.id}/${gradeId}` : `#/${s.id}`;
      return `<a class="subject" href="${href}" aria-current="${s.id === activeId ? "page" : "false"}"><span>${s.icon}</span>${esc(s.name)}</a>`;
    }).join("");
    const active = subjectNav.querySelector('[aria-current="page"]');
    if (active) subjectNav.scrollLeft = active.offsetLeft - (subjectNav.clientWidth - active.offsetWidth) / 2;
  }

  // ---------- pagina principală (alegerea clasei) ----------
  function renderHome(subject) {
    const stars = getStars();
    app.innerHTML = `
      <section class="hero">
        <h1><span class="wave">👋</span> ${esc(subject.hero)}</h1>
        <p>Alege clasa ta. ${esc(subject.tagline)}</p>
      </section>
      <section class="grade-grid">
        ${subject.grades.map(sg => {
          const g = GRADE_META.find(m => m.id === sg.id);
          const st = stars[`${subject.id}:${g.id}`];
          return `
          <a class="grade-card" style="--g:${g.color}" href="#/${subject.id}/${g.id}">
            <span class="mascot">${g.mascot}</span>
            <span class="badge">${g.short}</span>
            <h2>${g.name}</h2>
            <span class="lvl">${esc(sg.level)}</span>
            <span class="prog">${st ? "⭐".repeat(st) : "Începe acum →"}</span>
          </a>`;
        }).join("")}
      </section>`;
  }

  // ---------- pagina clasei ----------
  function renderGrade(subject, grade, tab, sub) {
    const meta = GRADE_META.find(m => m.id === grade.id);
    const tabs = subject.tabs.filter(([id]) =>
      (id !== "book" || (grade.book && grade.book.length)) && (id !== "explain" || (grade.explain && grade.explain.length)));
    if (!tabs.some(([id]) => id === tab)) tab = tabs[0][0];
    document.documentElement.style.setProperty("--grade", meta.color);
    app.innerHTML = `
      <a class="back-link" href="#/${subject.id}">← ${esc(subject.name)}: toate clasele</a>
      <div class="grade-head">
        <div class="mascot">${meta.mascot}</div>
        <div>
          <span class="lvl">${subject.icon} ${esc(subject.name)} · ${esc(grade.level)}</span>
          <h1>${meta.name}</h1>
          <p>${esc(grade.intro)}</p>
        </div>
      </div>
      <nav class="tabs" role="tablist">
        ${tabs.map(([id, label]) => `<a class="tab" role="tab" href="#/${subject.id}/${grade.id}/${id}" aria-selected="${id === tab}">${label}</a>`).join("")}
      </nav>
      <section id="panel"></section>`;
    const panel = document.getElementById("panel");
    const views = { book: renderBook, explain: renderExplain, cards: renderCards, phrases: renderPhrases, lessons: renderLessons, practice: renderPractice, quiz: renderQuiz, resources: renderResources };
    views[tab](subject, grade, panel, meta, sub);
  }

  // ---------- explicații interactive, pas cu pas ----------
  const EXPLAINERS = {
    suma3: {
      title: "Trei numere ascunse",
      icon: "🕵️",
      desc: "a + b + c, a + b și b + c sunt cunoscute. Cum aflăm a, b și c?",
      example: () => ({ a: 228, b: 261, c: 437 }),
      random: () => { const r = (x, y) => x + Math.floor(Math.random() * (y - x + 1)); const a = r(100, 399), b = r(100, 399); return { a, b, c: r(100, 999 - a - b) }; },
      render: renderSuma3
    }
  };

  function renderExplain(subject, grade, panel, meta, id) {
    const list = grade.explain.filter(k => EXPLAINERS[k]);
    if (!id || !EXPLAINERS[id]) {
      if (list.length === 1) return EXPLAINERS[list[0]].render(subject, grade, panel, EXPLAINERS[list[0]]);
      panel.innerHTML = `<h2 class="section-title">💡 Explicații pas cu pas</h2>
        <div class="book-list">${list.map(k => `<a class="book-item explain-item" href="#/${subject.id}/${grade.id}/explain/${k}">
          <div><strong>${EXPLAINERS[k].icon} ${esc(EXPLAINERS[k].title)}</strong><span class="ro">${esc(EXPLAINERS[k].desc)}</span></div></a>`).join("")}</div>`;
      return;
    }
    EXPLAINERS[id].render(subject, grade, panel, EXPLAINERS[id]);
  }

  // a + b + c = S, a + b = X, b + c = Y — explicat cu un „model în bare” (ca o ciocolată tăiată în 3 bucăți)
  function renderSuma3(subject, grade, panel, ex) {
    let v = ex.example(), step = 0;
    const COL = { a: "#ef5350", b: "#42a5f5", c: "#66bb6a" };

    const draw = () => {
      const { a, b, c } = v, S = a + b + c, X = a + b, Y = b + c;
      const known = { a: step >= 4, b: step >= 5, c: step >= 2 };
      const dim = { a: step === 2, b: step === 2 || step === 4, c: step === 4 };
      // lățimi proporționale, dar destul de late ca să încapă textul
      const W = 540, x0 = 30, minW = 120;
      let ws = [a, b, c].map(n => Math.max(minW, W * n / S));
      const k = W / ws.reduce((p, q) => p + q, 0); ws = ws.map(w => w * k);
      const xs = [x0, x0 + ws[0], x0 + ws[0] + ws[1], x0 + W];
      const by = 110, bh = 56;
      const seg = (i, key) => `
        <g opacity="${dim[key] ? 0.22 : 1}">
          <rect x="${xs[i] + 2}" y="${by}" width="${ws[i] - 4}" height="${bh}" rx="10" fill="${COL[key]}" stroke="#2d2a32" stroke-width="3"/>
          ${[...Array(4)].map((_, j) => `<path d="M${xs[i] + 2 + (ws[i] - 4) * (j + 1) / 5},${by + 4} L${xs[i] + 2 + (ws[i] - 4) * (j + 1) / 5},${by + bh - 4}" stroke="#00000022" stroke-width="2"/>`).join("")}
          <text x="${xs[i] + ws[i] / 2}" y="${by + 37}" text-anchor="middle" font-size="26" font-weight="800" fill="#fff" font-family="Baloo 2, sans-serif">${key} = ${known[key] ? (key === "a" ? a : key === "b" ? b : c) : "?"}</text>
        </g>
        ${dim[key] ? `<rect x="${xs[i] + 2}" y="${by}" width="${ws[i] - 4}" height="${bh}" rx="10" fill="none" stroke="#2d2a32" stroke-width="3" stroke-dasharray="8 6"/>
          <text x="${xs[i] + ws[i] / 2}" y="${step === 4 ? by - 10 : by + bh + 22}" text-anchor="middle" font-size="15" font-weight="800" fill="#e53935" font-family="Nunito, sans-serif">o scoatem</text>` : ""}`;
      const brace = (x1, x2, y, up, label, color, show) => !show ? "" : `
        <path d="M${x1 + 4},${y + (up ? 14 : -14)} L${x1 + 4},${y} L${x2 - 4},${y} L${x2 - 4},${y + (up ? 14 : -14)}" fill="none" stroke="${color}" stroke-width="4" stroke-linejoin="round"/>
        <rect x="${(x1 + x2) / 2 - 62}" y="${up ? y - 32 : y + 6}" width="124" height="28" rx="14" fill="${color}"/>
        <text x="${(x1 + x2) / 2}" y="${up ? y - 12 : y + 26}" text-anchor="middle" font-size="18" font-weight="800" fill="#fff" font-family="Nunito, sans-serif">${label}</text>`;
      const svgBars = `
        <svg class="bar-model" viewBox="0 0 600 250" role="img" aria-label="Model în bare pentru a, b și c">
          ${brace(xs[0], xs[3], 44, true, `toate = ${S}`, "#5e35b1", true)}
          ${brace(xs[0], xs[2], 94, true, `a + b = ${X}`, "#ef6c00", step >= 1 && step !== 3 && step !== 4)}
          ${brace(xs[1], xs[3], 182, false, `b + c = ${Y}`, "#00897b", step >= 3 && step !== 5)}
          ${seg(0, "a")}${seg(1, "b")}${seg(2, "c")}
        </svg>`;

      const L = (k) => `<span class="v-${k} letter">${k}</span>`;
      const steps = [
        { t: "Avem trei numere ascunse",
          h: `Gândește-te la o <b>ciocolată</b> 🍫 ruptă în trei bucăți: ${L("a")}, ${L("b")} și ${L("c")}. Nu știm cât e fiecare bucată, dar avem <b>trei indicii</b>.<br>Indiciul 1: toată ciocolata are <b>${S}</b> pătrățele.` },
        { t: "Indiciul 2: a + b",
          h: `Bucățile ${L("a")} și ${L("b")} puse la un loc au <b>${X}</b> pătrățele. Vezi acolada portocalie? Ea arată ${L("a")} + ${L("b")}.` },
        { t: "Trucul: scoatem a + b din tot",
          h: `Dacă din <b>toată</b> ciocolata (${S}) mâncăm bucățile ${L("a")} și ${L("b")} (${X}), ce rămâne? <b>Doar bucata ${L("c")}!</b>`,
          calc: { top: S, bottom: X, res: c, label: `c = ${S} − ${X}` } },
        { t: "Indiciul 3: b + c",
          h: `Bucățile ${L("b")} și ${L("c")} puse la un loc au <b>${Y}</b> pătrățele. Vezi acolada verde de jos?` },
        { t: "Același truc: scoatem b + c din tot",
          h: `Din <b>toată</b> ciocolata (${S}) mâncăm ${L("b")} și ${L("c")} (${Y}). Rămâne <b>doar bucata ${L("a")}!</b>`,
          calc: { top: S, bottom: Y, res: a, label: `a = ${S} − ${Y}` } },
        { t: "Mai lipsește b",
          h: `Știm că ${L("a")} + ${L("b")} = ${X} și acum știm că ${L("a")} = ${a}. Din ${X} scoatem ${L("a")} și rămâne ${L("b")}.`,
          calc: { top: X, bottom: a, res: b, label: `b = ${X} − ${a}` } },
        { t: "Verificăm! ✔",
          h: `Adunăm toate trei bucățile: <b>${a} + ${b} + ${c} = ${S}</b>. Exact cât toată ciocolata! 🎉<br>
              Am găsit: ${L("a")} = <b>${a}</b>, ${L("b")} = <b>${b}</b>, ${L("c")} = <b>${c}</b>.`,
          done: true }
      ];
      const st = steps[step];
      box.innerHTML = `
        <div class="explain">
          <div class="explain-head">
            <h2>${ex.icon} ${esc(ex.title)}</h2>
            <div class="clues">${[`a + b + c = ${S}`, `a + b = ${X}`, `b + c = ${Y}`].map((l, i) =>
              `<div class="clue ${i === 0 || (i === 1 && step >= 1) || (i === 2 && step >= 3) ? "" : "faded"}">${colorLetters(l)}</div>`).join("")}</div>
          </div>
          ${svgBars}
          <div class="explain-step">
            <div class="step-num">Pasul ${step + 1} din ${steps.length}</div>
            <h3>${st.t}</h3>
            <p>${st.h}</p>
            ${st.calc ? `<div class="calc"><div class="calc-label">${colorLetters(st.calc.label)}</div>${columnHtml({ top: st.calc.top, bottom: st.calc.bottom, op: "−" }, st.calc.res)}</div>` : ""}
            ${st.done ? `<div class="celebrate">⭐ 🍫 ⭐</div>` : ""}
          </div>
          <div class="story-nav">
            <button class="btn" data-go="-1" ${step === 0 ? "disabled" : ""}>← Înapoi</button>
            <div class="dots">${steps.map((_, i) => `<button class="dot" data-i="${i}" aria-current="${i === step}" aria-label="Pasul ${i + 1}"></button>`).join("")}</div>
            <button class="btn" data-go="1" ${step === steps.length - 1 ? "disabled" : ""}>Pasul următor →</button>
          </div>
          <div class="explain-actions">
            <button class="btn ghost" id="newEx">🎲 Alt exemplu</button>
            <button class="btn ghost" id="tryBtn">✏️ Exersează și tu</button>
          </div>
          <div class="rule">
            <b>Regula pe scurt:</b><br>
            ${colorLetters("c = (a + b + c) − (a + b)")}<br>
            ${colorLetters("a = (a + b + c) − (b + c)")}<br>
            ${colorLetters("b = (a + b) − a")}
          </div>
        </div>`;
      box.querySelectorAll("[data-go]").forEach(bt => bt.onclick = () => { step += +bt.dataset.go; draw(); });
      box.querySelectorAll(".dot").forEach(bt => bt.onclick = () => { step = +bt.dataset.i; draw(); });
      box.querySelector("#newEx").onclick = () => { v = ex.random(); step = 0; draw(); };
      box.querySelector("#tryBtn").onclick = () => { newTry(); tryBox.scrollIntoView({ behavior: "smooth", block: "start" }); };
    };

    // --- exercițiu de test, pe aceeași pagină (nu se șterge când schimbi pașii explicației) ---
    let t, hints = 0, solved = 0, tries = 0;
    const newTry = () => { t = ex.random(); hints = 0; renderTry(); };
    const renderTry = () => {
      const S = t.a + t.b + t.c, X = t.a + t.b, Y = t.b + t.c;
      const HINTS = [
        `Află întâi ${colorLetters("c")}: din tot scoate ${colorLetters("a + b")} → ${colorLetters(`c = ${S} − ${X}`)}`,
        `Apoi ${colorLetters("a")}: din tot scoate ${colorLetters("b + c")} → ${colorLetters(`a = ${S} − ${Y}`)}`,
        `La final ${colorLetters("b")}: din ${colorLetters("a + b")} scoate ${colorLetters("a")} → ${colorLetters(`b = ${X} − a`)}`
      ];
      tryBox.innerHTML = `
        <div class="explain try-box">
          <h2>✏️ Acum încearcă tu!</h2>
          <div class="qnum" style="text-align:center">Rezolvate corect: <b>${solved}</b> din ${tries}</div>
          <div class="clues">${[`a + b + c = ${S}`, `a + b = ${X}`, `b + c = ${Y}`].map(l => `<div class="clue">${colorLetters(l)}</div>`).join("")}</div>
          <form class="multi-form" autocomplete="off">
            <div class="multi-row">
              ${["a", "b", "c"].map(k => `<label class="multi-in v-${k}"><span>${k} =</span><input data-k="${k}" inputmode="numeric" aria-label="${k}"></label>`).join("")}
            </div>
            <div class="explain-actions">
              <button class="btn" type="submit">Verifică</button>
              <button class="btn ghost" type="button" id="hintBtn" ${hints >= HINTS.length ? "disabled" : ""}>💡 Indiciu</button>
              <button class="btn ghost" type="button" id="againBtn">🔄 Alt exercițiu</button>
            </div>
          </form>
          <div class="hints">${HINTS.slice(0, hints).map((h, i) => `<div class="hint-line">${i + 1}. ${h}</div>`).join("")}</div>
          <div class="feedback" style="text-align:center"></div>
        </div>`;
      const form = tryBox.querySelector("form"), fb = tryBox.querySelector(".feedback");
      const inputs = [...tryBox.querySelectorAll(".multi-in input")];
      tryBox.querySelector("#hintBtn").onclick = () => {
        const vals = inputs.map(i => i.value);
        hints++; renderTry();
        tryBox.querySelectorAll(".multi-in input").forEach((i, k) => { i.value = vals[k]; });
      };
      tryBox.querySelector("#againBtn").onclick = newTry;
      form.onsubmit = (e) => {
        e.preventDefault();
        if (inputs.some(i => i.value.trim() === "" || isNaN(+i.value.trim()))) { fb.textContent = "Completează toate cele trei numere 🙂"; return; }
        const want = [t.a, t.b, t.c];
        const res = inputs.map((i, k) => +i.value.trim() === want[k]);
        inputs.forEach((i, k) => { i.classList.remove("correct", "wrong"); void i.offsetWidth; i.classList.add(res[k] ? "correct" : "wrong"); });
        tries++;
        if (res.every(Boolean)) {
          solved++;
          tryBox.querySelector(".qnum").innerHTML = `Rezolvate corect: <b>${solved}</b> din ${tries}`;
          inputs.forEach(i => { i.disabled = true; });
          fb.innerHTML = `🎉 Bravo! Verificare: ${t.a} + ${t.b} + ${t.c} = ${S} ✔ <br><button class="btn small" type="button" id="nextBtn">Următorul exercițiu →</button>`;
          fb.querySelector("#nextBtn").onclick = newTry;
        } else {
          tryBox.querySelector(".qnum").innerHTML = `Rezolvate corect: <b>${solved}</b> din ${tries}`;
          fb.innerHTML = `Mai încearcă 🙂 Căsuțele roșii nu sunt bune încă.${hints < HINTS.length ? " Poți cere un 💡 indiciu." : ""}`;
        }
      };
    };

    panel.innerHTML = `<div id="explainBox"></div><div id="tryBox"></div>`;
    const box = panel.querySelector("#explainBox"), tryBox = panel.querySelector("#tryBox");
    draw();
    newTry();
  }

  // ---------- lecții din manual ----------
  function renderBook(subject, grade, panel, meta, lessonId) {
    const lesson = grade.book.find(l => l.id === lessonId);
    if (!lesson) {
      panel.innerHTML = `
        <h2 class="section-title">📘 Lecții din manual</h2>
        <div class="book-list">
          ${grade.book.map(l => `
            <a class="book-item" href="#/${subject.id}/${grade.id}/book/${l.id}">
              <img src="${l.image}" alt="" loading="lazy">
              <div><span class="lvl">Unit ${l.unit} · Lesson ${l.lesson} · ${esc(l.pages)}</span>
              <strong>${esc(l.title)}</strong><span class="ro">${esc(l.ro)}</span></div>
            </a>`).join("")}
        </div>`;
      return;
    }
    const idx = grade.book.indexOf(lesson);
    const prev = grade.book[idx - 1], next = grade.book[idx + 1];
    const words = lesson.words || [];
    const hasScene = words.some(w => w.zones && w.zones.length);
    const story = lesson.story || [];
    const say = (t) => speak(t, subject.speakLang);

    const zonesHtml = words.flatMap((w, wi) => (w.zones || []).map(([x1, y1, x2, y2]) =>
      `<button class="zone" data-w="${wi}" style="left:${x1}%;top:${y1}%;width:${x2 - x1}%;height:${y2 - y1}%" aria-label="${esc(w.en)}"></button>`)).join("");

    const sceneHtml = hasScene ? `
      <div class="mode-bar">
        <button class="pill" data-mode="explore" aria-pressed="true">👆 Explorează</button>
        <button class="pill" data-mode="find" aria-pressed="false">🔎 Joc: Find it!</button>
        <span class="mode-msg" id="modeMsg">Apasă pe un cuvânt sau pe un obiect din imagine.</span>
      </div>
      <div class="scene" id="scene">
        <img src="${lesson.image}" alt="${esc(lesson.title)} – ilustrația lecției">
        ${zonesHtml}
      </div>` : "";

    const storyHtml = story.length ? `
      <div class="mode-bar">
        <button class="pill" data-smode="read" aria-pressed="true">📖 Povestea</button>
        <button class="pill" data-smode="order" aria-pressed="false">🔢 Joc: Pune în ordine</button>
        <button class="pill" data-smode="page" aria-pressed="false">🖼️ Toată pagina</button>
      </div>
      <div id="storyBox"></div>` : "";

    panel.innerHTML = `
      <a class="back-link" href="#/${subject.id}/${grade.id}/book">← Toate lecțiile</a>
      <div class="lesson-head">
        <span class="lvl">Unit ${lesson.unit} · Lesson ${lesson.lesson} · ${esc(lesson.pages)}</span>
        <h2>${esc(lesson.title)} <span class="ro">– ${esc(lesson.ro)}</span></h2>
        <p class="key-phrase">${speakBtn(lesson.phrase[0])}<b>${esc(lesson.phrase[0])}</b> <span class="ro">${esc(lesson.phrase[1])}</span></p>
      </div>
      <h3 class="section-title">🎧 Ascultă</h3>
      <div class="audio-list">
        ${(lesson.tracks || []).map((t, i) => `
          <div class="audio-item">
            <button class="play" data-t="${i}" aria-label="Pornește: ${esc(t.title)}">▶</button>
            <div><b>${esc(t.title)}</b><span class="ro">${esc(t.ro)}</span></div>
          </div>`).join("")}
      </div>
      <div class="now-playing" id="nowPlaying" hidden></div>
      ${sceneHtml}
      ${storyHtml}

      <div class="word-chips">
        ${words.map((w, wi) => `<button class="chip" data-w="${wi}"><span>${w.emo}</span><b>${esc(w.en)}</b><small>${esc(w.ro)}</small></button>`).join("")}
        ${(lesson.extra || []).map(([en, ro, emo]) => `<span class="chip static"><span>${emo}</span><b>${esc(en)}</b><small>${esc(ro)}</small>${speakBtn(en)}</span>`).join("")}
      </div>

      ${lesson.phrases ? `
        <h3 class="section-title">💬 Expresii din lecție</h3>
        <div class="list">${lesson.phrases.map(([en, ro]) => `<div class="row">${speakBtn(en)}<div><div class="en">${esc(en)}</div><div class="ro">${esc(ro)}</div></div></div>`).join("")}</div>` : ""}

      ${lesson.actOut ? `<div class="act-out">🎭 <div><b>Act out the story</b><br>${esc(lesson.actOut)}</div></div>` : ""}


      <nav class="lesson-nav">
        ${prev ? `<a class="btn" href="#/${subject.id}/${grade.id}/book/${prev.id}">← ${esc(prev.title)}</a>` : "<span></span>"}
        ${next ? `<a class="btn" href="#/${subject.id}/${grade.id}/book/${next.id}">${esc(next.title)} →</a>` : ""}
      </nav>`;

    let flashWord = () => {}, showFrame = () => {};
    if (hasScene) setupScene();
    if (story.length) setupStory();
    setupTracks();

    // --- piste audio citite de browser (text original, fără înregistrări din manual) ---
    function setupTracks() {
      const box = panel.querySelector("#nowPlaying");
      const buttons = panel.querySelectorAll(".play");
      const stop = () => {
        playToken++; if ("speechSynthesis" in window) speechSynthesis.cancel();
        buttons.forEach(b => { b.textContent = "▶"; b.classList.remove("on"); });
        box.hidden = true; box.innerHTML = "";
      };
      buttons.forEach(b => b.onclick = async () => {
        const wasOn = b.classList.contains("on");
        stop();
        if (wasOn) return;
        const track = lesson.tracks[+b.dataset.t];
        const token = playToken;
        b.textContent = "■"; b.classList.add("on");
        box.hidden = false;
        if (hasTTS) pickVoices();
        const muted = !voiceReady();
        let heardAny = false;
        await wait(80); // lasă cancel() să se termine înainte de prima rostire
        if (track.frames && story.length) showFrame(0);
        for (const line of track.lines) {
          const l = typeof line === "string" ? { en: line } : line;
          if (token !== playToken) return;
          if (l.w !== undefined) flashWord(l.w);
          if (l.frame !== undefined) showFrame(l.frame);
          box.innerHTML = `<div class="np-en">${esc(l.en)}</div>${l.ro ? `<div class="np-ro">${esc(l.ro)}</div>` : ""}`
            + (muted ? `<div class="np-help">${VOICE_HELP}</div>` : "");
          heardAny = (await sayAsync(l.en, subject.speakLang, track.rate || 0.85)) || heardAny;
          if (!heardAny && !muted && token === playToken) box.insertAdjacentHTML("beforeend", `<div class="np-help">${VOICE_HELP}</div>`);
          if (token !== playToken) return;
          if (track.repeat) {
            box.insertAdjacentHTML("beforeend", `<div class="np-repeat">🗣️ Acum tu! Repetă.</div>`);
            await wait(track.pause || 2200);
          } else await wait(track.gap || 350);
        }
        if (token === playToken) stop();
      });
    }

    // --- imagine cu zone: Explorează / Find it! ---
    function setupScene() {
      const scene = panel.querySelector("#scene"), msg = panel.querySelector("#modeMsg");
      let mode = "explore", target = -1, found = 0, tries = 0, order = [];
      const flash = (wi, cls) => scene.querySelectorAll(`.zone[data-w="${wi}"]`).forEach(z => { z.classList.remove(cls); void z.offsetWidth; z.classList.add(cls); });
      flashWord = (wi) => { clearZones(); flash(wi, "show"); };
      const clearZones = () => scene.querySelectorAll(".zone").forEach(z => z.classList.remove("show", "ok", "bad"));
      const ask = () => {
        if (!order.length) {
          msg.innerHTML = `🏆 Gata! Ai găsit ${found} din ${tries} încercări. <button class="btn small" id="again">Încă o dată</button>`;
          panel.querySelector("#again").onclick = startFind; target = -1; return;
        }
        target = order.shift();
        const w = words[target];
        msg.innerHTML = `Where's the <b>${esc(w.en)}</b>? ${speakBtn("Where's the " + w.en + "?")}`;
        say(`Where's the ${w.en}?`);
      };
      const startFind = () => { clearZones(); found = 0; tries = 0; order = shuffle(words.map((_, i) => i).filter(i => words[i].zones && words[i].zones.length)); ask(); };
      panel.querySelectorAll("[data-mode]").forEach(b => b.onclick = () => {
        mode = b.dataset.mode;
        panel.querySelectorAll("[data-mode]").forEach(x => x.setAttribute("aria-pressed", x === b));
        scene.classList.toggle("finding", mode === "find");
        if (mode === "find") startFind();
        else { clearZones(); target = -1; msg.textContent = "Apasă pe un cuvânt sau pe un obiect din imagine."; }
      });
      const choose = (wi) => {
        const w = words[wi];
        if (mode === "explore" || target < 0) {
          clearZones(); flash(wi, "show");
          msg.innerHTML = `${w.emo} <b>${esc(w.en)}</b> = ${esc(w.ro)}`;
          say(w.en); return;
        }
        tries++;
        if (wi === target) {
          found++; flash(wi, "ok"); msg.innerHTML = `✅ Yes! It's the <b>${esc(w.en)}</b>!`;
          say(`Yes! The ${w.en}!`); target = -1;
          setTimeout(ask, 1400);
        } else {
          flash(wi, "bad"); msg.innerHTML = `❌ That's the <b>${esc(w.en)}</b>. Where's the <b>${esc(words[target].en)}</b>?`;
        }
      };
      scene.addEventListener("click", (e) => {
        const z = e.target.closest(".zone");
        if (z) choose(+z.dataset.w);
        else if (mode === "find" && target >= 0) { tries++; msg.innerHTML = `Nu e acolo 🙂 Where's the <b>${esc(words[target].en)}</b>?`; }
      });
      panel.querySelectorAll(".chip[data-w]").forEach(c => c.onclick = () => {
        if (mode === "find") { say(words[+c.dataset.w].en); return; }
        choose(+c.dataset.w);
      });
    }

    // --- poveste pe cadre: citire / ordonare / pagina întreagă ---
    function setupStory() {
      const box = panel.querySelector("#storyBox");
      let cur = 0;

      showFrame = (i) => {
        cur = i;
        panel.querySelectorAll("[data-smode]").forEach(x => x.setAttribute("aria-pressed", x.dataset.smode === "read"));
        showRead();
      };
      const showRead = () => {
        const f = story[cur];
        box.innerHTML = `
          <div class="story">
            <div class="story-frame">
              <img src="${f.img}" alt="Cadrul ${cur + 1}">
              <span class="story-num">${cur + 1} / ${story.length}</span>
            </div>
            <div class="story-caption">
              <p class="en">${speakBtn(f.en)} ${esc(f.en)}</p>
              <p class="ro">${esc(f.ro)}</p>
            </div>
            <div class="story-nav">
              <button class="btn" data-go="-1" ${cur === 0 ? "disabled" : ""}>← Înapoi</button>
              <div class="dots">${story.map((_, i) => `<button class="dot" data-i="${i}" aria-current="${i === cur}" aria-label="Cadrul ${i + 1}"></button>`).join("")}</div>
              <button class="btn" data-go="1" ${cur === story.length - 1 ? "disabled" : ""}>Înainte →</button>
            </div>
          </div>`;
        box.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { cur += +b.dataset.go; showRead(); });
        box.querySelectorAll(".dot").forEach(b => b.onclick = () => { cur = +b.dataset.i; showRead(); });
      };

      const showOrder = () => {
        const mixed = shuffle(story.map((_, i) => i));
        let next = 0, mistakes = 0;
        box.innerHTML = `
          <p class="mode-msg" id="orderMsg">Apasă pe cadre în ordinea poveștii: ce s-a întâmplat <b>primul</b>?</p>
          <div class="order-grid">
            ${mixed.map(i => `<button class="order-card" data-i="${i}"><img src="${story[i].img}" alt="Cadru"><span class="badge-num"></span></button>`).join("")}
          </div>`;
        const msg = box.querySelector("#orderMsg");
        box.querySelectorAll(".order-card").forEach(c => c.onclick = () => {
          if (c.classList.contains("done")) return;
          const i = +c.dataset.i;
          if (i === next) {
            c.classList.add("done"); c.querySelector(".badge-num").textContent = i + 1;
            say(story[i].en);
            next++;
            msg.innerHTML = next === story.length
              ? `🏆 Bravo! Ai pus povestea în ordine${mistakes === 1 ? " (cu o greșeală)" : mistakes ? ` (cu ${mistakes} greșeli)` : " din prima"}! <button class="btn small" id="again">Încă o dată</button>`
              : `✅ Corect! Ce urmează? (cadrul ${next + 1})`;
            const again = box.querySelector("#again"); if (again) again.onclick = showOrder;
          } else {
            mistakes++; c.classList.remove("bad"); void c.offsetWidth; c.classList.add("bad");
            msg.innerHTML = `Mai încearcă 🙂 Căutăm cadrul <b>${next + 1}</b>.`;
          }
        });
      };

      const showPage = () => { box.innerHTML = `<div class="scene"><img src="${lesson.image}" alt="${esc(lesson.title)} – ilustrația lecției"></div>`; };

      panel.querySelectorAll("[data-smode]").forEach(b => b.onclick = () => {
        panel.querySelectorAll("[data-smode]").forEach(x => x.setAttribute("aria-pressed", x === b));
        ({ read: showRead, order: showOrder, page: showPage })[b.dataset.smode]();
      });
      showRead();
    }
  }

  function renderCards(subject, grade, panel, meta, topicIdx) {
    topicIdx = typeof topicIdx === "number" ? topicIdx : 0;
    const topic = grade.topics[topicIdx];
    panel.innerHTML = `
      <div class="topic-pills">
        ${grade.topics.map((t, i) => `<button class="pill" data-topic="${i}" aria-pressed="${i === topicIdx}">${t.icon} ${esc(t.title)}</button>`).join("")}
      </div>
      <p class="hint">${esc(subject.cardHint)}</p>
      <div class="cards">
        ${topic.cards.map(([front, back, emo]) => `
          <div class="flip" tabindex="0" role="button" aria-label="${esc(front)}">
            <div class="flip-inner">
              <div class="face"><div class="emo">${emo}</div><div class="en">${esc(front)}</div>${speakBtn(front)}</div>
              <div class="face back"><div class="ro ${back.length > 28 ? "long" : ""}">${esc(back)}</div><div class="small">${esc(front)}</div></div>
            </div>
          </div>`).join("")}
      </div>`;
    panel.querySelectorAll("[data-topic]").forEach(b => b.onclick = () => renderCards(subject, grade, panel, meta, +b.dataset.topic));
    panel.querySelectorAll(".flip").forEach(c => {
      const toggle = (e) => { if (e.target.closest(".speak")) return; c.classList.toggle("flipped"); };
      c.onclick = toggle;
      c.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(e); } };
    });
  }

  function renderPhrases(subject, grade, panel) {
    panel.innerHTML = `
      <h2 class="section-title">💬 Expresii utile</h2>
      <div class="list">
        ${grade.phrases.map(([en, ro]) => `
          <div class="row">${speakBtn(en)}<div><div class="en">${esc(en)}</div><div class="ro">${esc(ro)}</div></div></div>`).join("")}
      </div>`;
  }

  function renderLessons(subject, grade, panel) {
    panel.innerHTML = `
      <h2 class="section-title">🧠 Explicat pe înțeles</h2>
      <div class="grammar-list">
        ${grade.lessons.map(g => `
          <article class="gcard">
            <h3>${esc(g.title)}</h3>
            <div>${g.text}</div>
            <ul>${g.examples.map(ex => `<li>${speakBtn(ex)} ${esc(ex)}</li>`).join("")}</ul>
          </article>`).join("")}
      </div>`;
  }

  function renderResources(subject, grade, panel, meta) {
    panel.innerHTML = `
      <h2 class="section-title">🔗 Materiale recomandate · ${esc(subject.name)}, ${meta.name.toLowerCase()}</h2>
      <div class="res-grid">
        ${grade.resources.map(k => RESOURCES[k]).map(r => `
          <a class="res" href="${r.url}" target="_blank" rel="noopener noreferrer">
            <strong>${esc(r.name)}</strong><span>${esc(r.desc)}</span><em>Deschide ↗</em>
          </a>`).join("")}
      </div>`;
  }

  // ---------- operații scrise în coloană ----------
  // answer: "boxes" = căsuțe pentru fiecare cifră, "?" = semn de întrebare (la quiz), număr = rezultatul scris
  function columnHtml(col, answer) {
    const top = String(col.top), bottom = String(col.bottom);
    const w = Math.max(top.length, bottom.length, typeof answer === "number" ? String(answer).length : 0);
    const cells = (str) => [...str.padStart(w, " ")].map(d => `<span class="cd">${d === " " ? "" : d}</span>`).join("");
    const last = typeof answer === "number" ? cells(String(answer)).replaceAll('class="cd"', 'class="cd cd-res"')
      : answer === "boxes"
      ? [...Array(w)].map((_, i) => `<input class="cd-in" data-i="${i}" inputmode="numeric" aria-label="Cifra ${w - i} de la dreapta">`).join("")
      : `${"<span class=\"cd\"></span>".repeat(w - 1)}<span class="cd q">?</span>`;
    return `<div class="column-op" style="--w:${w}">
      <span class="cop"></span>${cells(top)}
      <span class="cop">${col.op}</span>${cells(bottom)}
      <span class="cline"></span>
      <span class="cop"></span>${last}
    </div>`;
  }

  // ---------- exerciții cu răspuns scris (matematică) ----------
  function renderPractice(subject, grade, panel) {
    const gen = PRACTICE[grade.id];
    let solved = 0, tries = 0, streak = 0, current = gen();
    const show = () => {
      if (current.multi) return showMulti();
      const col = current.col;
      panel.innerHTML = `
        <div class="quiz practice">
          <div class="qnum">Corecte: <b>${solved}</b> din ${tries}${streak >= 3 ? ` · 🔥 ${streak} la rând` : ""}</div>
          <div class="kind">${esc(current.kind || "Exercițiu")}</div>
          <form class="practice-form" autocomplete="off">
            ${col ? `
              ${/[a-zăâîșț]{3,}/i.test(current.q) && !/^\d/.test(current.q) ? `<p class="word-problem">${esc(current.q)}</p>` : ""}
              ${columnHtml(col, "boxes")}
              <p class="hint">Începe cu unitățile, din dreapta. Dacă cifra de sus e mai mică, „împrumută” 1 de la cifra din stânga.</p>
              <div class="practice-row"><button class="btn" type="submit">Verifică</button></div>` : `
              <div class="question"><span>${esc(current.q)}</span>${/[=?]/.test(current.q) ? "" : "<span>=</span>"}</div>
              <div class="practice-row">
                <input class="answer" type="text" inputmode="decimal" aria-label="Răspunsul tău" placeholder="?">
                <button class="btn" type="submit">Verifică</button>
              </div>`}
          </form>
          <div class="feedback"></div>
          <p class="hint">Exercițiile se generează la nesfârșit. Numere negative: scrie „-5”. Zecimale: „2,5”.</p>
        </div>`;
      const form = panel.querySelector("form"), fb = panel.querySelector(".feedback");
      const boxes = [...panel.querySelectorAll(".cd-in")];
      const input = panel.querySelector(".answer");
      if (boxes.length) {
        boxes[boxes.length - 1].focus();
        boxes.forEach((bx, i) => {
          // scriem de la dreapta spre stânga: după fiecare cifră, cursorul trece în căsuța din stânga
          const put = (digits) => {
            let j = i;
            for (const d of digits) { if (j < 0) break; boxes[j].value = d; j--; }
            boxes[Math.max(j, 0)].focus();
          };
          bx.oninput = () => { // tastaturi de telefon / lipire
            const d = bx.value.replace(/\D/g, "");
            bx.value = "";
            if (d) put(d);
          };
          bx.onkeydown = (e) => {
            if (/^\d$/.test(e.key) && !e.ctrlKey && !e.metaKey) { e.preventDefault(); put(e.key); return; }
            if (e.key === "Backspace" && !bx.value && i < boxes.length - 1) { e.preventDefault(); boxes[i + 1].value = ""; boxes[i + 1].focus(); }
            if (e.key === "ArrowLeft" && i > 0) boxes[i - 1].focus();
            if (e.key === "ArrowRight" && i < boxes.length - 1) boxes[i + 1].focus();
          };
          bx.onfocus = () => bx.select();
        });
      } else input.focus();

      form.onsubmit = (e) => {
        e.preventDefault();
        let raw;
        if (boxes.length) {
          const vals = boxes.map(b => b.value), first = vals.findIndex(v => v !== "");
          if (first < 0) { fb.textContent = "Scrie cifrele rezultatului în căsuțe 🙂"; return; }
          if (vals.slice(first).some(v => v === "")) { fb.textContent = "Completează cifrele până la unități, fără căsuțe goale între ele 🙂"; return; }
          raw = vals.slice(first).join("");
        } else {
          raw = input.value.trim().replace(",", ".").replace("−", "-").replace(/\s/g, "");
          if (raw === "" || isNaN(+raw)) { fb.textContent = "Scrie un număr 🙂"; return; }
        }
        tries++;
        const ok = Math.abs(+raw - current.a) < 1e-9;
        if (ok) { solved++; streak++; } else streak = 0;
        (boxes.length ? boxes : [input]).forEach(x => { x.disabled = true; x.classList.add(ok ? "correct" : "wrong"); });
        form.querySelector("button").disabled = true;
        fb.innerHTML = ok ? pick(["Bravo! 🎉", "Super! 🌟", "Corect! 👏", "Excelent! 🚀"]) : `Aproape! Răspunsul corect este <b>${fmtAns(current.a)}</b>.`;
        setTimeout(() => { current = gen(); show(); }, ok ? 900 : 2400);
      };
    };

    // exerciții cu mai multe necunoscute (ex.: a, b, c)
    const showMulti = () => {
      const m = current.multi;
      panel.innerHTML = `
        <div class="quiz practice">
          <div class="qnum">Corecte: <b>${solved}</b> din ${tries}${streak >= 3 ? ` · 🔥 ${streak} la rând` : ""}</div>
          <div class="kind">${esc(current.kind)}</div>
          <div class="clues">${current.lines.map(l => `<div class="clue">${colorLetters(esc(l))}</div>`).join("")}</div>
          <form class="practice-form multi-form" autocomplete="off">
            <div class="multi-row">
              ${m.map(x => `<label class="multi-in v-${x.k}"><span>${x.k} =</span><input data-k="${x.k}" inputmode="numeric" aria-label="${x.k}"></label>`).join("")}
            </div>
            <div class="practice-row"><button class="btn" type="submit">Verifică</button></div>
          </form>
          <div class="feedback"></div>
          ${current.explain ? `<p class="hint"><a href="#/${subject.id}/${grade.id}/explain/${current.explain}">💡 Nu știi cum? Vezi explicația pas cu pas</a></p>` : ""}
        </div>`;
      const form = panel.querySelector("form"), fb = panel.querySelector(".feedback");
      const inputs = [...panel.querySelectorAll(".multi-in input")];
      inputs[0].focus();
      form.onsubmit = (e) => {
        e.preventDefault();
        if (inputs.some(i => i.value.trim() === "" || isNaN(+i.value.trim()))) { fb.textContent = "Completează toate cele trei numere 🙂"; return; }
        tries++;
        const res = m.map((x, i) => +inputs[i].value.trim() === x.a);
        const ok = res.every(Boolean);
        if (ok) { solved++; streak++; } else streak = 0;
        inputs.forEach((i, k) => { i.disabled = true; i.classList.add(res[k] ? "correct" : "wrong"); });
        form.querySelector("button").disabled = true;
        fb.innerHTML = ok ? pick(["Bravo! 🎉 Ai găsit toate numerele!", "Super detectiv! 🕵️", "Corect! 👏"])
          : `Aproape! Corect era: ${m.map(x => `<b>${x.k} = ${x.a}</b>`).join(", ")}.`;
        setTimeout(() => { current = gen(); show(); }, ok ? 1200 : 4000);
      };
    };
    show();
  }

  // literele a, b, c colorate la fel peste tot (în exerciții și în explicații)
  const colorLetters = (html) => html.replace(/\b([abc])\b/g, '<span class="v-$1 letter">$1</span>');

  // ---------- quiz ----------
  function numericChoices(a) {
    const set = new Set([a]);
    const deltas = shuffle([1, -1, 2, -2, 10, -10, 3, -3]);
    for (const d of deltas) { if (set.size >= 3) break; const v = a + d; if (a < 0 || v >= 0) set.add(v); }
    return shuffle([...set]);
  }

  function buildQuiz(subject, grade) {
    const TOTAL = 10;
    const all = grade.topics.flatMap(t => t.cards);
    const nCards = subject.cardQuiz === "both" ? 6 : 4;
    const cardQs = shuffle(all).slice(0, nCards).map((w, i) => {
      const opts = shuffle([w, ...shuffle(all.filter(x => x !== w)).slice(0, 2)]);
      if (subject.cardQuiz === "both" && i % 2 === 1) {
        return { q: `Cum se spune „${w[1]}” în engleză?`, emo: w[2], options: opts.map(o => o[0]), answer: opts.indexOf(w) };
      }
      return { q: subject.cardQuiz === "both" ? `Ce înseamnă „${w[0]}”?` : `Ce este „${w[0]}”?`, emo: w[2], say: w[0], options: opts.map(o => o[1]), answer: opts.indexOf(w) };
    });
    const fixed = shuffle(grade.quiz).slice(0, TOTAL - cardQs.length).map(g => {
      const idx = shuffle(g.options.map((_, i) => i));
      return { q: g.q, options: idx.map(i => g.options[i]), answer: idx.indexOf(g.answer) };
    });
    let qs = [...cardQs, ...fixed];
    const gen = PRACTICE[grade.id];
    if (subject.id === "matematica" && gen) {
      while (qs.length < TOTAL) {
        const p = gen();
        if (p.multi) { const x = pick(p.multi); p.a = x.a; p.q = `${p.lines.join(";  ")}.  Cât este ${x.k}?`; p.col = null; }
        const opts = numericChoices(p.a);
        qs.push({ q: p.col ? (/^\d/.test(p.q) ? "Cât face?" : p.q) : `${p.q}${/[=?]/.test(p.q) ? "" : " = ?"}`, col: p.col, options: opts.map(fmtAns), answer: opts.indexOf(p.a) });
      }
    }
    return shuffle(qs);
  }

  function renderQuiz(subject, grade, panel) {
    const qs = buildQuiz(subject, grade);
    let i = 0, score = 0;

    const show = () => {
      if (i >= qs.length) return finish();
      const q = qs[i];
      panel.innerHTML = `
        <div class="quiz">
          <div class="progress"><div style="width:${(i / qs.length) * 100}%"></div></div>
          <div class="qnum">Întrebarea ${i + 1} din ${qs.length} · Scor: ${score}</div>
          <div class="question">${q.emo ? `<span class="big-emo">${q.emo}</span>` : ""}<span>${esc(q.q)}</span>${q.say ? speakBtn(q.say) : ""}</div>
          ${q.col ? columnHtml(q.col, "?") : ""}
          <div class="options">${q.options.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div>
          <div class="feedback"></div>
        </div>`;
      const fb = panel.querySelector(".feedback");
      panel.querySelectorAll(".opt").forEach(b => b.onclick = () => {
        const k = +b.dataset.k;
        panel.querySelectorAll(".opt").forEach(x => x.disabled = true);
        panel.querySelector(`.opt[data-k="${q.answer}"]`).classList.add("correct");
        if (k === q.answer) { score++; fb.textContent = pick(["Bravo! 🎉", "Super! 🌟", "Corect! 👏", "Excelent! 🚀"]); }
        else { b.classList.add("wrong"); fb.textContent = `Aproape! Răspunsul corect: ${q.options[q.answer]}`; }
        setTimeout(() => { i++; show(); }, k === q.answer ? 900 : 1800);
      });
    };

    const finish = () => {
      const pct = score / qs.length;
      const stars = pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : pct > 0 ? 1 : 0;
      const s = getStars(), key = `${subject.id}:${grade.id}`;
      if (stars > (s[key] || 0)) s[key] = stars;
      setStars(s); updateStarsTotal();
      panel.innerHTML = `
        <div class="quiz result">
          <h2>${stars === 3 ? "Fantastic! 🏆" : stars === 2 ? "Foarte bine! 🎉" : "Continuă să exersezi! 💪"}</h2>
          <div class="stars">${"⭐".repeat(stars)}${"☆".repeat(3 - stars)}</div>
          <p>Ai răspuns corect la <b>${score}</b> din <b>${qs.length}</b> întrebări.</p>
          <button class="btn" id="again">Joacă din nou 🔄</button>
        </div>`;
      document.getElementById("again").onclick = () => renderQuiz(subject, grade, panel);
    };
    show();
  }

  // ---------- rutare: #/<materie>/<clasă>/<tab> ----------
  function route() {
    playToken++;
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    let [, sId, gId, tab, sub] = location.hash.split("/");
    if (sId === "clasa") sId = "engleza"; // linkuri vechi: #/clasa/<id>/<tab>
    const legacyTabs = { vocabular: "cards", expresii: "phrases", gramatica: "lessons", resurse: "resources" };
    tab = legacyTabs[tab] || tab;

    const subject = SUBJECTS.find(s => s.id === sId) || SUBJECTS.find(s => s.id === safeGet("edufun-subject", DEFAULT_SUBJECT)) || SUBJECTS[0];
    currentSubject = subject;
    safeSet("edufun-subject", subject.id);
    const grade = subject.grades.find(g => g.id === gId);

    renderSubjectNav(subject.id, grade && grade.id);
    if (grade) renderGrade(subject, grade, tab, sub);
    else { document.documentElement.style.removeProperty("--grade"); renderHome(subject); }
    document.title = `${subject.name}${grade ? " · " + GRADE_META.find(m => m.id === grade.id).name : ""} – EduFun`;
    window.scrollTo({ top: 0 });
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest(".speak");
    if (b && currentSubject && currentSubject.speakLang) { e.stopPropagation(); speak(b.dataset.say, currentSubject.speakLang); }
  });
  window.addEventListener("hashchange", route);
  updateStarsTotal();
  route();
})();
