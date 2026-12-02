(() => {
  const app = document.getElementById("app");
  const subjectNav = document.getElementById("subjectNav");
  const DEFAULT_SUBJECT = "engleza";

  // ---------- utilitare ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const fmtAns = (n) => String(n).replace("-", "−");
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

  // ---------- generatoare de exerciții (matematică) ----------
  // fiecare întoarce { q: text, a: număr }
  const PRACTICE = {
    pregatitoare: () => { const a = rnd(0, 9), b = rnd(0, 10 - a); return Math.random() < .5 ? { q: `${a} + ${b}`, a: a + b } : { q: `${a + b} − ${b}`, a: a }; },
    clasa1: () => pick([
      () => { const a = rnd(2, 12), b = rnd(2, 20 - a); return { q: `${a} + ${b}`, a: a + b }; },
      () => { const a = rnd(10, 20), b = rnd(1, a); return { q: `${a} − ${b}`, a: a - b }; },
      () => { const a = rnd(1, 9) * 10, b = rnd(1, 9) * 10; return a + b <= 100 ? { q: `${a} + ${b}`, a: a + b } : { q: `${Math.max(a, b)} − ${Math.min(a, b)}`, a: Math.abs(a - b) }; }
    ])(),
    clasa2: () => pick([
      () => { const a = rnd(100, 600), b = rnd(10, 399); return { q: `${a} + ${b}`, a: a + b }; },
      () => { const a = rnd(200, 999), b = rnd(10, a); return { q: `${a} − ${b}`, a: a - b }; },
      () => { const a = rnd(2, 5), b = rnd(0, 10); return { q: `${a} × ${b}`, a: a * b }; }
    ])(),
    clasa3: () => pick([
      () => { const a = rnd(2, 10), b = rnd(2, 10); return { q: `${a} × ${b}`, a: a * b }; },
      () => { const b = rnd(2, 10), c = rnd(2, 10); return { q: `${b * c} : ${b}`, a: c }; },
      () => { const a = rnd(1000, 6000), b = rnd(100, 3999); return { q: `${fmt(a)} + ${fmt(b)}`, a: a + b }; }
    ])(),
    clasa4: () => pick([
      () => { const a = rnd(2, 50), b = rnd(2, 9), c = rnd(2, 9); return { q: `${a} + ${b} × ${c}`, a: a + b * c }; },
      () => { const b = rnd(2, 9), c = rnd(2, 9), a = rnd(1, 20); return { q: `(${a} + ${b}) × ${c}`, a: (a + b) * c }; },
      () => { const a = rnd(12, 99), b = rnd(2, 9); return { q: `${a} × ${b}`, a: a * b }; },
      () => { const d = pick([2, 4, 5, 10]), n = d * rnd(2, 12), k = rnd(1, d - 1); return { q: `${k}/${d} din ${n}`, a: n / d * k }; }
    ])(),
    clasa5: () => pick([
      () => { const a = rnd(2, 10), e = a > 5 ? 2 : rnd(2, 3); return { q: `${a}${e === 2 ? "²" : "³"}`, a: a ** e }; },
      () => { const a = rnd(2, 5), b = rnd(1, 20); return { q: `${a}² + ${b}`, a: a * a + b }; },
      () => { const e1 = rnd(1, 4), e2 = rnd(1, 4); return { q: `2^${e1} × 2^${e2} = 2^?`, a: e1 + e2 }; },
      () => { const a = rnd(2, 9) * 10, b = rnd(1, 9); return { q: `${a} : 10 + ${b} × 0`, a: a / 10 }; }
    ])(),
    clasa6: () => pick([
      () => { const a = -rnd(1, 20), b = rnd(1, 20); return { q: `${fmt(a)} + ${b}`, a: a + b }; },
      () => { const a = rnd(1, 15), b = -rnd(1, 15); return { q: `${a} − ${fmt(b)}`, a: a - b }; },
      () => { const a = -rnd(2, 9), b = pick([-1, 1]) * rnd(2, 9); return { q: `${fmt(a)} × ${fmt(b)}`, a: a * b }; },
      () => { const p = pick([10, 20, 25, 50, 75]), n = 20 * rnd(1, 15); return { q: `${p}% din ${n}`, a: p * n / 100 }; }
    ])(),
    clasa7: () => pick([
      () => { const x = rnd(-5, 10), a = rnd(2, 6), b = rnd(-10, 15); return { q: `${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${a * x + b}, x = ?`, a: x }; },
      () => { const k = rnd(2, 15); return { q: `√${k * k}`, a: k }; },
      () => { const [p, q, r] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]); return { q: `catete ${p} și ${q} → ipotenuza = ?`, a: r }; }
    ])(),
    clasa8: () => pick([
      () => { const a = rnd(-4, 5) || 2, b = rnd(-9, 9), x = rnd(-4, 5); return { q: `f(x) = ${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}, f(${x}) = ?`, a: a * x + b }; },
      () => { const a = rnd(2, 9), b = rnd(1, 5); return { q: `(${a} + ${b})² − ${a}² − ${b}²`, a: 2 * a * b }; },
      () => { const x = rnd(-6, 9), a = rnd(2, 5), b = rnd(1, 6); return { q: `${a}(x + ${b}) = ${a * (x + b)}, x = ?`, a: x }; },
      () => { const l = rnd(2, 10); return { q: `Volumul cubului cu latura ${l} cm (cm³)`, a: l ** 3 }; }
    ])()
  };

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
    const tabs = subject.tabs.filter(([id]) => id !== "book" || (grade.book && grade.book.length));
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
    const views = { book: renderBook, cards: renderCards, phrases: renderPhrases, lessons: renderLessons, practice: renderPractice, quiz: renderQuiz, resources: renderResources };
    views[tab](subject, grade, panel, meta, sub);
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

  // ---------- exerciții cu răspuns scris (matematică) ----------
  function renderPractice(subject, grade, panel) {
    const gen = PRACTICE[grade.id];
    let solved = 0, tries = 0, current = gen();
    const show = () => {
      panel.innerHTML = `
        <div class="quiz practice">
          <div class="qnum">Exerciții rezolvate corect: <b>${solved}</b> din ${tries}</div>
          <form class="practice-form" autocomplete="off">
            <div class="question"><span>${esc(current.q)}</span>${/[=?]/.test(current.q) ? "" : "<span>=</span>"}</div>
            <div class="practice-row">
              <input class="answer" type="text" inputmode="decimal" aria-label="Răspunsul tău" placeholder="?" autofocus>
              <button class="btn" type="submit">Verifică</button>
            </div>
          </form>
          <div class="feedback"></div>
          <p class="hint">Exercițiile se generează la nesfârșit. Pentru numere negative scrie „-”, de ex. -5.</p>
        </div>`;
      const form = panel.querySelector("form"), input = panel.querySelector(".answer"), fb = panel.querySelector(".feedback");
      input.focus();
      form.onsubmit = (e) => {
        e.preventDefault();
        const raw = input.value.trim().replace(",", ".").replace("−", "-").replace(/\s/g, "");
        if (raw === "" || isNaN(+raw)) { fb.textContent = "Scrie un număr 🙂"; return; }
        tries++;
        const ok = +raw === current.a;
        if (ok) solved++;
        input.disabled = true; form.querySelector("button").disabled = true;
        input.classList.add(ok ? "correct" : "wrong");
        fb.innerHTML = ok ? pick(["Bravo! 🎉", "Super! 🌟", "Corect! 👏", "Excelent! 🚀"]) : `Aproape! Răspunsul corect este <b>${fmtAns(current.a)}</b>.`;
        setTimeout(() => { current = gen(); show(); }, ok ? 900 : 2200);
      };
    };
    show();
  }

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
        const p = gen(), opts = numericChoices(p.a);
        qs.push({ q: `${p.q}${/[=?]/.test(p.q) ? "" : " = ?"}`, options: opts.map(fmtAns), answer: opts.indexOf(p.a) });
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
