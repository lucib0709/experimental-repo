// Matematică – după programa școlară „Matematică și explorări ale mediului” (P–II),
// „Matematică” (III–IV) și „Matematică” gimnaziu (V–VIII).
// Exercițiile de calcul se generează automat în app.js (PRACTICE), pe nivelul fiecărei clase.

SUBJECTS.push({
  id: "matematica",
  name: "Matematică",
  icon: "🔢",
  hero: "Hai să ne jucăm cu numerele!",
  tagline: "Noțiuni explicate simplu, exerciții de calcul care nu se termină niciodată și quiz-uri.",
  tabs: [["practice", "✏️ Exerciții"], ["explain", "💡 Explicații"], ["cards", "📚 Noțiuni"], ["lessons", "🧠 Lecții"], ["quiz", "🎯 Quiz"], ["resources", "🔗 Resurse"]],
  cardHint: "Apasă pe un cartonaș ca să vezi explicația.",
  cardQuiz: "front",
  grades: [
    {
      id: "pregatitoare", level: "Numere 0–31",
      intro: "Numărăm, comparăm și facem primele adunări și scăderi până la 10.",
      topics: [
        { title: "Forme", icon: "🔺", cards: [["cerc", "e rotund, ca o roată", "⚪"], ["pătrat", "are 4 laturi egale", "🟥"], ["triunghi", "are 3 laturi", "🔺"], ["dreptunghi", "are 4 laturi: 2 lungi și 2 scurte", "▭"]] },
        { title: "Comparăm", icon: "⚖️", cards: [["mai mult", "sunt mai multe obiecte", "🍎🍎🍎"], ["mai puțin", "sunt mai puține obiecte", "🍎"], ["la fel de multe", "numărul e egal", "🟰"], ["primul / ultimul", "cine e în față / cine e la coadă", "🚂"]] }
      ],
      lessons: [
        { title: "Adunarea", text: "Când <b>adunăm</b>, punem obiectele laolaltă și numărăm toate. Semnul este <b>+</b>.", examples: ["2 mere + 3 mere = 5 mere", "4 + 1 = 5"] },
        { title: "Scăderea", text: "Când <b>scădem</b>, luăm obiecte și numărăm câte au rămas. Semnul este <b>−</b>.", examples: ["5 baloane − 2 sparte = 3 baloane", "7 − 3 = 4"] }
      ],
      quiz: [
        { q: "Câte laturi are un triunghi?", options: ["3", "4", "5"], answer: 0 },
        { q: "Care număr este mai mare?", options: ["8", "5", "3"], answer: 0 },
        { q: "Ce număr urmează după 9?", options: ["10", "8", "11"], answer: 0 }
      ],
      resources: ["mathPlayground", "manuale"]
    },
    {
      id: "clasa1", level: "Numere 0–100",
      intro: "Numere până la 100, zeci și unități, adunări și scăderi până la 20 și primele unități de măsură.",
      topics: [
        { title: "Zeci și unități", icon: "🧮", cards: [["unitate", "un singur obiect – cifra din dreapta", "1️⃣"], ["zece", "un pachet de 10 unități", "🔟"], ["35", "3 zeci și 5 unități", "🧮"], ["număr par", "se termină în 0, 2, 4, 6, 8", "👯"], ["număr impar", "se termină în 1, 3, 5, 7, 9", "🦄"]] },
        { title: "Măsurăm", icon: "📏", cards: [["metrul", "măsoară lungimea", "📏"], ["litrul", "măsoară cât lichid încape", "🥛"], ["ora", "măsoară timpul – are 60 de minute", "🕐"], ["leul", "banii noștri – 1 leu are 100 de bani", "🪙"]] }
      ],
      lessons: [
        { title: "Adunarea cu trecere peste 10", text: "Completăm întâi până la 10, apoi adăugăm ce a rămas.", examples: ["8 + 5 = 8 + 2 + 3 = 10 + 3 = 13", "7 + 6 = 7 + 3 + 3 = 13"] },
        { title: "Termenii adunării și scăderii", text: "La adunare: <b>termen + termen = sumă</b>. La scădere: <b>descăzut − scăzător = diferență</b>.", examples: ["4 + 5 = 9 (9 este suma)", "9 − 4 = 5 (5 este diferența)"] }
      ],
      quiz: [
        { q: "Câte zeci are numărul 47?", options: ["4", "7", "47"], answer: 0 },
        { q: "Care număr este par?", options: ["12", "15", "9"], answer: 0 },
        { q: "Câte minute are o oră?", options: ["60", "100", "24"], answer: 0 },
        { q: "La 9 − 4 = 5, cum se numește 5?", options: ["diferență", "sumă", "termen"], answer: 0 }
      ],
      resources: ["mathPlayground", "khanMath", "manuale"]
    },
    {
      id: "clasa2", level: "Numere 0–1000",
      explain: ["suma3"],   // explicații interactive (vezi EXPLAINERS în app.js)
      intro: "Numere până la 1000, adunări și scăderi cu trecere și începutul înmulțirii.",
      topics: [
        { title: "Înmulțirea", icon: "✖️", cards: [["înmulțirea", "adunarea repetată a aceluiași număr", "✖️"], ["3 × 4", "4 + 4 + 4 = 12", "🍪"], ["factori", "numerele care se înmulțesc", "🔢"], ["produs", "rezultatul înmulțirii", "🎯"], ["× 0", "orice număr înmulțit cu 0 dă 0", "0️⃣"]] },
        { title: "Corpuri geometrice", icon: "🧊", cards: [["cub", "are 6 fețe pătrate", "🧊"], ["sferă", "e rotundă peste tot, ca mingea", "⚽"], ["cilindru", "ca o conservă", "🥫"], ["con", "ca o înghețată la cornet", "🍦"]] }
      ],
      lessons: [
        { title: "Sute, zeci, unități", text: "Un număr de trei cifre are <b>sute</b>, <b>zeci</b> și <b>unități</b>.", examples: ["482 = 4 sute + 8 zeci + 2 unități", "305 = 3 sute + 0 zeci + 5 unități"] },
        { title: "Înmulțirea ca adunare repetată", text: "În loc să adunăm de mai multe ori același număr, înmulțim.", examples: ["5 + 5 + 5 = 3 × 5 = 15", "2 × 6 = 6 + 6 = 12"] }
      ],
      quiz: [
        { q: "Câte sute are 735?", options: ["7", "3", "5"], answer: 0 },
        { q: "4 + 4 + 4 + 4 este același lucru cu:", options: ["4 × 4", "4 + 4", "8 × 4"], answer: 0 },
        { q: "Cum se numește rezultatul înmulțirii?", options: ["produs", "sumă", "diferență"], answer: 0 },
        { q: "Câte fețe are un cub?", options: ["6", "4", "8"], answer: 0 }
      ],
      resources: ["mathPlayground", "khanMath", "manuale"]
    },
    {
      id: "clasa3", level: "Numere 0–10 000",
      intro: "Tabla înmulțirii, împărțirea, numere până la 10 000 și primele fracții.",
      topics: [
        { title: "Împărțirea", icon: "➗", cards: [["împărțirea", "împărțim în părți egale", "🍕"], ["deîmpărțit", "numărul care se împarte", "🎂"], ["împărțitor", "în câte părți împărțim", "✂️"], ["cât", "rezultatul împărțirii", "🎯"], ["proba", "cât × împărțitor = deîmpărțit", "✅"]] },
        { title: "Fracții", icon: "🍕", cards: [["o doime (1/2)", "un întreg tăiat în 2 părți egale – luăm una", "🌗"], ["o pătrime (1/4)", "un întreg în 4 părți egale – luăm una", "🍕"], ["numărător", "numărul de sus – câte părți luăm", "⬆️"], ["numitor", "numărul de jos – în câte părți am împărțit", "⬇️"]] }
      ],
      lessons: [
        { title: "Tabla înmulțirii – trucuri", text: "La <b>× 9</b>: cifrele rezultatului adunate dau 9. La <b>× 5</b>: rezultatul se termină în 0 sau 5. Ordinea factorilor nu contează.", examples: ["9 × 7 = 63 (6 + 3 = 9)", "6 × 8 = 8 × 6 = 48"] },
        { title: "Împărțirea e opusul înmulțirii", text: "Dacă știi tabla înmulțirii, știi și împărțirea.", examples: ["7 × 6 = 42, deci 42 : 6 = 7", "36 : 4 = 9 pentru că 9 × 4 = 36"] }
      ],
      quiz: [
        { q: "Cât face 7 × 8?", options: ["56", "54", "48"], answer: 0 },
        { q: "Cum se numește rezultatul împărțirii?", options: ["cât", "produs", "rest"], answer: 0 },
        { q: "La fracția 3/4, numitorul este:", options: ["4", "3", "7"], answer: 0 },
        { q: "Ce este mai mult dintr-o pizza?", options: ["1/2", "1/4", "1/8"], answer: 0 }
      ],
      resources: ["khanMath", "mathPlayground", "didactic", "manuale"]
    },
    {
      id: "clasa4", level: "Numere 0–1 000 000",
      intro: "Numere mari, ordinea efectuării operațiilor, fracții și probleme cu mai multe etape.",
      topics: [
        { title: "Ordinea operațiilor", icon: "🧩", cards: [["1. paranteze", "rezolvăm întâi ce e în paranteze", "( )"], ["2. × și :", "apoi înmulțirile și împărțirile", "✖️"], ["3. + și −", "la final adunările și scăderile", "➕"], ["de la stânga la dreapta", "operațiile de același fel le facem în ordine", "➡️"]] },
        { title: "Geometrie", icon: "📐", cards: [["perimetru", "suma lungimilor tuturor laturilor", "📏"], ["unghi drept", "ca un colț de caiet – 90°", "📐"], ["drepte paralele", "nu se întâlnesc niciodată", "🛤️"], ["drepte perpendiculare", "se întâlnesc și formează unghi drept", "➕"]] }
      ],
      lessons: [
        { title: "Ordinea efectuării operațiilor", text: "Înmulțirea și împărțirea se fac <b>înaintea</b> adunării și scăderii, dacă nu sunt paranteze.", examples: ["5 + 3 × 4 = 5 + 12 = 17", "(5 + 3) × 4 = 8 × 4 = 32"] },
        { title: "Fracții egale cu întregul", text: "Dacă numărătorul e egal cu numitorul, fracția e un întreg.", examples: ["4/4 = 1 întreg", "3/8 din 24 = 24 : 8 × 3 = 9"] }
      ],
      quiz: [
        { q: "Cât face 6 + 2 × 5?", options: ["16", "40", "13"], answer: 0 },
        { q: "Perimetrul unui pătrat cu latura 5 cm este:", options: ["20 cm", "25 cm", "10 cm"], answer: 0 },
        { q: "Cum se citește 205 000?", options: ["două sute cinci mii", "douăzeci mii cinci", "două mii cincizeci"], answer: 0 },
        { q: "Fracția 5/5 este:", options: ["egală cu întregul", "mai mică decât întregul", "mai mare decât întregul"], answer: 0 }
      ],
      resources: ["khanMath", "didactic", "manuale"]
    },
    {
      id: "clasa5", level: "Numere naturale și fracții",
      intro: "Puteri, divizibilitate, fracții ordinare și zecimale, primele noțiuni de geometrie.",
      topics: [
        { title: "Puteri și divizibilitate", icon: "⚡", cards: [["2³", "2 × 2 × 2 = 8 (bază 2, exponent 3)", "⚡"], ["a⁰", "orice număr (diferit de 0) la puterea 0 este 1", "1️⃣"], ["divizibil cu 2", "ultima cifră e pară", "2️⃣"], ["divizibil cu 3", "suma cifrelor se împarte la 3", "3️⃣"], ["divizibil cu 5", "ultima cifră e 0 sau 5", "5️⃣"], ["număr prim", "are doar 2 divizori: 1 și el însuși", "💎"]] },
        { title: "Fracții", icon: "🍰", cards: [["fracție subunitară", "numărătorul < numitorul (ex. 2/5)", "🔽"], ["fracție echiunitară", "numărătorul = numitorul (ex. 3/3)", "🟰"], ["amplificare", "înmulțim sus și jos cu același număr", "🔍"], ["simplificare", "împărțim sus și jos cu același număr", "✂️"], ["0,25", "fracție zecimală = 25/100 = 1/4", "🔢"]] }
      ],
      lessons: [
        { title: "Reguli de calcul cu puteri", text: "La înmulțire, exponenții se <b>adună</b>; la împărțire se <b>scad</b>; puterea unei puteri: exponenții se <b>înmulțesc</b>.", examples: ["2³ × 2⁴ = 2⁷", "5⁶ : 5² = 5⁴", "(3²)³ = 3⁶"] },
        { title: "Adunarea fracțiilor", text: "Dacă au același numitor, adunăm numărătorii. Altfel, le aducem la același numitor.", examples: ["2/7 + 3/7 = 5/7", "1/2 + 1/3 = 3/6 + 2/6 = 5/6"] }
      ],
      quiz: [
        { q: "Cât face 3⁴?", options: ["81", "12", "27"], answer: 0 },
        { q: "Care număr este prim?", options: ["13", "15", "21"], answer: 0 },
        { q: "Simplificată, 6/8 devine:", options: ["3/4", "2/3", "1/2"], answer: 0 },
        { q: "Numărul 1 236 se divide cu:", options: ["3", "5", "10"], answer: 0 },
        { q: "0,5 este egal cu:", options: ["1/2", "1/5", "5/100"], answer: 0 }
      ],
      resources: ["khanMath", "geogebra", "didactic", "manuale"]
    },
    {
      id: "clasa6", level: "Rapoarte și numere întregi",
      intro: "Mulțimi, c.m.m.d.c. și c.m.m.m.c., rapoarte, proporții, procente și numerele întregi.",
      topics: [
        { title: "Rapoarte și procente", icon: "📊", cards: [["raport", "câtul a două numere, scris a/b", "⚖️"], ["proporție", "egalitatea a două rapoarte: a/b = c/d", "🟰"], ["proprietatea fundamentală", "produsul extremilor = produsul mezilor", "✖️"], ["procent", "o fracție cu numitorul 100 (p%)", "💯"], ["25% din 80", "25/100 × 80 = 20", "🛍️"]] },
        { title: "Numere întregi", icon: "🌡️", cards: [["număr întreg negativ", "mai mic decât 0, ca −5 °C", "🥶"], ["modulul |−7|", "distanța până la 0 → 7", "📏"], ["(−) × (−)", "dă rezultat pozitiv (+)", "➕"], ["(+) × (−)", "dă rezultat negativ (−)", "➖"], ["opusul lui 4", "−4", "🔄"]] }
      ],
      lessons: [
        { title: "c.m.m.d.c. și c.m.m.m.c.", text: "Descompunem numerele în factori primi. <b>c.m.m.d.c.</b> = factorii comuni, la puterea cea mai mică. <b>c.m.m.m.c.</b> = factorii comuni și necomuni, la puterea cea mai mare.", examples: ["12 = 2²·3, 18 = 2·3²", "(12, 18) = 2·3 = 6", "[12, 18] = 2²·3² = 36"] },
        { title: "Adunarea numerelor întregi", text: "Semne la fel: adunăm modulele și păstrăm semnul. Semne diferite: scădem modulele și păstrăm semnul celui cu modul mai mare.", examples: ["(−3) + (−5) = −8", "(−9) + 4 = −5", "7 − (−2) = 7 + 2 = 9"] }
      ],
      quiz: [
        { q: "Cât face (−4) × (−6)?", options: ["24", "−24", "−10"], answer: 0 },
        { q: "Cât este 10% din 350?", options: ["35", "3,5", "350"], answer: 0 },
        { q: "Dacă x/4 = 6/8, atunci x =", options: ["3", "2", "12"], answer: 0 },
        { q: "c.m.m.d.c. al numerelor 8 și 12 este:", options: ["4", "24", "2"], answer: 0 },
        { q: "|−9| =", options: ["9", "−9", "0"], answer: 0 }
      ],
      resources: ["khanMath", "geogebra", "didactic", "manuale"]
    },
    {
      id: "clasa7", level: "Numere reale și geometrie",
      intro: "Radicali, numere reale, ecuații, patrulatere, cercul, asemănarea și teorema lui Pitagora.",
      topics: [
        { title: "Numere reale", icon: "√", cards: [["√49", "7, pentru că 7² = 49", "√"], ["număr irațional", "nu se poate scrie ca fracție (ex. √2, π)", "♾️"], ["√a · √b", "= √(a·b)", "✖️"], ["scoaterea factorilor", "√12 = √(4·3) = 2√3", "📤"], ["raționalizarea", "1/√2 = √2/2", "🔄"]] },
        { title: "Geometrie", icon: "📐", cards: [["teorema lui Pitagora", "în triunghiul dreptunghic: c₁² + c₂² = ipotenuza²", "📐"], ["ipotenuza", "latura opusă unghiului drept – cea mai lungă", "↗️"], ["paralelogram", "are laturile opuse paralele și egale", "▱"], ["aria cercului", "π · r²", "⭕"], ["lungimea cercului", "2 · π · r", "🔁"]] }
      ],
      lessons: [
        { title: "Ecuații de gradul I", text: "Izolăm necunoscuta: mutăm termenii dintr-o parte în alta schimbându-le semnul, apoi împărțim la coeficient.", examples: ["3x + 5 = 20 → 3x = 15 → x = 5", "2(x − 1) = 10 → x − 1 = 5 → x = 6"] },
        { title: "Teorema lui Pitagora", text: "Într-un triunghi dreptunghic, pătratul ipotenuzei este egal cu suma pătratelor catetelor.", examples: ["catete 3 și 4 → ipotenuza = √(9 + 16) = 5", "catete 6 și 8 → ipotenuza = 10"] }
      ],
      quiz: [
        { q: "√81 =", options: ["9", "8", "40,5"], answer: 0 },
        { q: "Soluția ecuației 4x − 3 = 13 este:", options: ["4", "2,5", "−4"], answer: 0 },
        { q: "Catetele 5 și 12 → ipotenuza =", options: ["13", "17", "15"], answer: 0 },
        { q: "Care număr este irațional?", options: ["√3", "√16", "0,5"], answer: 0 },
        { q: "√18 se scrie mai simplu:", options: ["3√2", "2√3", "9√2"], answer: 0 }
      ],
      resources: ["khanMath", "geogebra", "didactic", "manuale"]
    },
    {
      id: "clasa8", level: "Pregătire Evaluarea Națională",
      intro: "Calcul algebric, formule de calcul prescurtat, funcții, ecuații și geometrie în spațiu.",
      topics: [
        { title: "Calcul algebric", icon: "🧮", cards: [["(a + b)²", "a² + 2ab + b²", "➕"], ["(a − b)²", "a² − 2ab + b²", "➖"], ["(a − b)(a + b)", "a² − b²", "✖️"], ["factor comun", "ab + ac = a(b + c)", "📦"], ["funcția liniară", "f(x) = ax + b – graficul e o dreaptă", "📈"]] },
        { title: "Geometrie în spațiu", icon: "🧊", cards: [["volumul cubului", "V = l³", "🧊"], ["volumul paralelipipedului", "V = L · l · h", "📦"], ["volumul cilindrului", "V = π · r² · h", "🥫"], ["volumul conului", "V = π · r² · h / 3", "🍦"], ["volumul sferei", "V = 4πr³ / 3", "⚽"]] }
      ],
      lessons: [
        { title: "Formule de calcul prescurtat", text: "Le folosim ca să desfacem sau să descompunem expresii rapid.", examples: ["(x + 3)² = x² + 6x + 9", "x² − 25 = (x − 5)(x + 5)"] },
        { title: "Funcția f(x) = ax + b", text: "Ca să aflăm valoarea funcției, înlocuim x. Graficul intersectează axa Oy în punctul (0, b).", examples: ["f(x) = 2x − 1 → f(3) = 5", "f(x) = −x + 4 taie Oy în (0, 4)"] }
      ],
      quiz: [
        { q: "(x + 5)² =", options: ["x² + 10x + 25", "x² + 25", "x² + 5x + 25"], answer: 0 },
        { q: "x² − 49 se descompune în:", options: ["(x − 7)(x + 7)", "(x − 7)²", "(x − 49)(x + 1)"], answer: 0 },
        { q: "Dacă f(x) = 3x + 2, atunci f(−1) =", options: ["−1", "5", "1"], answer: 0 },
        { q: "Volumul unui cub cu latura 4 cm este:", options: ["64 cm³", "16 cm³", "48 cm³"], answer: 0 },
        { q: "Graficul lui f(x) = 2x + 6 taie axa Oy în:", options: ["(0, 6)", "(6, 0)", "(−3, 0)"], answer: 0 }
      ],
      resources: ["subiecte", "khanMath", "geogebra", "manuale"]
    }
  ]
});
