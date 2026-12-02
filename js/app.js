(() => {
  const app = document.getElementById("app");
  const TABS = [
    { id: "vocabular", label: "📚 Vocabular" },
    { id: "expresii", label: "💬 Expresii" },
    { id: "gramatica", label: "🧠 Gramatică" },
    { id: "quiz", label: "🎯 Quiz" },
    { id: "resurse", label: "🔗 Resurse" }
  ];

  // ---------- progres (localStorage, cu fallback sigur) ----------
  const store = {
    get() { try { return JSON.parse(localStorage.getItem("englishfun-stars") || "{}"); } catch { return {}; } },
    set(v) { try { localStorage.setItem("englishfun-stars", JSON.stringify(v)); } catch { /* ignorăm */ } }
  };
  const updateStarsTotal = () => {
    const s = store.get();
    document.getElementById("starsTotal").textContent = Object.values(s).reduce((a, b) => a + b, 0);
  };

  // ---------- pronunție ----------
  let voice = null;
  const pickVoice = () => {
    const vs = speechSynthesis.getVoices();
    voice = vs.find(v => v.lang === "en-GB") || vs.find(v => v.lang.startsWith("en")) || null;
  };
  if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  const speak = (text) => {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/ – /g, ", "));
    u.lang = "en-GB"; u.rate = 0.85; if (voice) u.voice = voice;
    speechSynthesis.speak(u);
  };

  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const speakBtn = (text) => `<button class="speak" data-say="${esc(text)}" aria-label="Ascultă: ${esc(text)}">🔊</button>`;
  const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  // ---------- pagina principală ----------
  function renderHome() {
    const stars = store.get();
    app.innerHTML = `
      <section class="hero">
        <h1><span class="wave">👋</span> Hello! Hai să învățăm engleză!</h1>
        <p>Alege clasa ta și descoperă cuvinte noi, expresii, gramatică pe înțeles și quiz-uri distractive.</p>
      </section>
      <section class="grade-grid">
        ${GRADES.map(g => `
          <button class="grade-card" style="--g:${g.color}" data-grade="${g.id}">
            <span class="mascot">${g.mascot}</span>
            <span class="badge">${g.short}</span>
            <h2>${g.name}</h2>
            <span class="lvl">Nivel ${g.level}</span>
            <span class="prog">${stars[g.id] ? "⭐".repeat(stars[g.id]) : "Începe acum →"}</span>
          </button>`).join("")}
      </section>`;
    app.querySelectorAll("[data-grade]").forEach(b => b.onclick = () => { location.hash = `#/clasa/${b.dataset.grade}`; });
  }

  // ---------- pagina clasei ----------
  function renderGrade(grade, tab) {
    document.documentElement.style.setProperty("--grade", grade.color);
    app.innerHTML = `
      <a class="back" href="#/">← Toate clasele</a>
      <div class="grade-head">
        <div class="mascot">${grade.mascot}</div>
        <div>
          <span class="lvl">Nivel ${grade.level}</span>
          <h1>${grade.name}</h1>
          <p>${grade.intro}</p>
        </div>
      </div>
      <nav class="tabs" role="tablist">
        ${TABS.map(t => `<a class="tab" role="tab" href="#/clasa/${grade.id}/${t.id}" aria-selected="${t.id === tab}">${t.label}</a>`).join("")}
      </nav>
      <section id="panel"></section>`;
    const panel = document.getElementById("panel");
    ({ vocabular: renderVocab, expresii: renderPhrases, gramatica: renderGrammar, quiz: renderQuiz, resurse: renderResources }[tab])(grade, panel);
  }

  function renderVocab(grade, panel, topicIdx = 0) {
    const topic = grade.topics[topicIdx];
    panel.innerHTML = `
      <div class="topic-pills">
        ${grade.topics.map((t, i) => `<button class="pill" data-topic="${i}" aria-pressed="${i === topicIdx}">${t.icon} ${t.title}</button>`).join("")}
      </div>
      <p class="hint">Apasă pe un cartonaș ca să vezi traducerea. Apasă 🔊 ca să auzi cuvântul.</p>
      <div class="cards">
        ${topic.words.map(([en, ro, emo]) => `
          <div class="flip" tabindex="0" role="button" aria-label="${esc(en)}">
            <div class="flip-inner">
              <div class="face"><div class="emo">${emo}</div><div class="en">${esc(en)}</div>${speakBtn(en)}</div>
              <div class="face back"><div class="emo">${emo}</div><div class="ro">${esc(ro)}</div><div class="en" style="font-size:1rem">${esc(en)}</div></div>
            </div>
          </div>`).join("")}
      </div>`;
    panel.querySelectorAll("[data-topic]").forEach(b => b.onclick = () => renderVocab(grade, panel, +b.dataset.topic));
    panel.querySelectorAll(".flip").forEach(c => {
      const toggle = (e) => { if (e.target.closest(".speak")) return; c.classList.toggle("flipped"); };
      c.onclick = toggle;
      c.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(e); } };
    });
  }

  function renderPhrases(grade, panel) {
    panel.innerHTML = `
      <h2 class="section-title">💬 Expresii utile</h2>
      <div class="list">
        ${grade.phrases.map(([en, ro]) => `
          <div class="row">${speakBtn(en)}<div><div class="en">${esc(en)}</div><div class="ro">${esc(ro)}</div></div></div>`).join("")}
      </div>`;
  }

  function renderGrammar(grade, panel) {
    panel.innerHTML = `
      <h2 class="section-title">🧠 Gramatică pe înțeles</h2>
      <div class="grammar-list">
        ${grade.grammar.map(g => `
          <article class="gcard">
            <h3>${g.title}</h3>
            <div>${g.text}</div>
            <ul>${g.examples.map(ex => `<li>${speakBtn(ex)} ${esc(ex)}</li>`).join("")}</ul>
          </article>`).join("")}
      </div>`;
  }

  function renderResources(grade, panel) {
    panel.innerHTML = `
      <h2 class="section-title">🔗 Materiale recomandate pentru ${grade.name.toLowerCase()}</h2>
      <div class="res-grid">
        ${grade.resources.map(k => RESOURCES[k]).map(r => `
          <a class="res" href="${r.url}" target="_blank" rel="noopener noreferrer">
            <strong>${esc(r.name)}</strong><span>${esc(r.desc)}</span><em>Deschide ↗</em>
          </a>`).join("")}
      </div>`;
  }

  // ---------- quiz ----------
  function buildQuiz(grade) {
    const all = grade.topics.flatMap(t => t.words);
    const vocabQs = shuffle(all).slice(0, 6).map((w, i) => {
      const wrong = shuffle(all.filter(x => x !== w)).slice(0, 2);
      if (i % 2 === 0) {
        // engleză → română
        const opts = shuffle([w, ...wrong]);
        return { q: `Ce înseamnă „${w[0]}”?`, emo: w[2], say: w[0], options: opts.map(o => o[1]), answer: opts.indexOf(w) };
      }
      // română → engleză
      const opts = shuffle([w, ...wrong]);
      return { q: `Cum se spune „${w[1]}” în engleză?`, emo: w[2], options: opts.map(o => o[0]), answer: opts.indexOf(w) };
    });
    const gramQs = shuffle(GRAMMAR_QUIZ[grade.id] || []).slice(0, 4).map(g => {
      const idx = shuffle(g.options.map((_, i) => i));
      return { q: g.q, options: idx.map(i => g.options[i]), answer: idx.indexOf(g.answer) };
    });
    return shuffle([...vocabQs, ...gramQs]);
  }

  function renderQuiz(grade, panel) {
    const qs = buildQuiz(grade);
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
        if (k === q.answer) { score++; fb.textContent = shuffle(["Bravo! 🎉", "Super! 🌟", "Corect! 👏", "Excelent! 🚀"])[0]; }
        else { b.classList.add("wrong"); fb.textContent = `Aproape! Răspunsul corect: ${q.options[q.answer]}`; }
        setTimeout(() => { i++; show(); }, k === q.answer ? 900 : 1800);
      });
    };

    const finish = () => {
      const pct = score / qs.length;
      const stars = pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : pct > 0 ? 1 : 0;
      const s = store.get();
      if (stars > (s[grade.id] || 0)) { s[grade.id] = stars; store.set(s); updateStarsTotal(); }
      panel.innerHTML = `
        <div class="quiz result">
          <h2>${stars === 3 ? "Fantastic! 🏆" : stars === 2 ? "Foarte bine! 🎉" : "Continuă să exersezi! 💪"}</h2>
          <div class="stars">${"⭐".repeat(stars)}${"☆".repeat(3 - stars)}</div>
          <p>Ai răspuns corect la <b>${score}</b> din <b>${qs.length}</b> întrebări.</p>
          <button class="btn" id="again">Joacă din nou 🔄</button>
        </div>`;
      document.getElementById("again").onclick = () => renderQuiz(grade, panel);
    };
    show();
  }

  // ---------- rutare ----------
  function route() {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    const [, page, id, tab] = location.hash.split("/");
    const grade = page === "clasa" && GRADES.find(g => g.id === id);
    if (grade) renderGrade(grade, TABS.some(t => t.id === tab) ? tab : "vocabular");
    else { document.documentElement.style.removeProperty("--grade"); renderHome(); }
    window.scrollTo({ top: 0 });
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest(".speak");
    if (b) { e.stopPropagation(); speak(b.dataset.say); }
  });
  window.addEventListener("hashchange", route);
  updateStarsTotal();
  route();
})();
