// Științe – Cunoașterea mediului (P–II), Științe ale naturii (III–IV),
// apoi Biologie (V–VIII), cu noțiuni de Fizică (VI–VIII) și Chimie (VII–VIII).

SUBJECTS.push({
  id: "stiinte",
  name: "Științe",
  icon: "🔬",
  hero: "Hai să explorăm natura!",
  tagline: "Plante, animale, corpul uman, Pământul, spațiul și experimente.",
  tabs: [["cards", "📚 Noțiuni"], ["lessons", "🧠 Lecții"], ["quiz", "🎯 Quiz"], ["resources", "🔗 Resurse"]],
  cardHint: "Apasă pe un cartonaș ca să vezi explicația.",
  cardQuiz: "front",
  grades: [
    {
      id: "pregatitoare", level: "Cunoașterea mediului",
      intro: "Anotimpurile, corpul nostru, plantele și animalele din jurul nostru.",
      topics: [
        { title: "Anotimpuri", icon: "🍂", cards: [["primăvara", "înfloresc copacii, vin păsările călătoare", "🌸"], ["vara", "e cald, se coc fructele", "☀️"], ["toamna", "cad frunzele, culegem roadele", "🍂"], ["iarna", "ninge și e frig", "⛄"]] },
        { title: "Simțurile", icon: "👀", cards: [["văzul", "cu ochii", "👀"], ["auzul", "cu urechile", "👂"], ["mirosul", "cu nasul", "👃"], ["gustul", "cu limba", "👅"], ["pipăitul", "cu pielea", "✋"]] }
      ],
      lessons: [
        { title: "Avem 5 simțuri", text: "Cu ajutorul simțurilor aflăm cum este lumea din jur.", examples: ["Lămâia e acră → gustul", "Clopoțelul sună → auzul"] },
        { title: "Ce au nevoie plantele?", text: "Plantele au nevoie de <b>apă</b>, <b>lumină</b>, <b>aer</b> și <b>pământ</b> ca să crească.", examples: ["Udăm florile din ghiveci.", "Le punem lângă fereastră."] }
      ],
      quiz: [
        { q: "În ce anotimp ninge?", options: ["iarna", "vara", "primăvara"], answer: 0 },
        { q: "Cu ce simțim mirosul unei flori?", options: ["cu nasul", "cu urechile", "cu mâinile"], answer: 0 },
        { q: "De ce are nevoie o plantă?", options: ["de apă și lumină", "de întuneric", "de bomboane"], answer: 0 }
      ],
      resources: ["natgeoKids", "manuale"]
    },
    {
      id: "clasa1", level: "Cunoașterea mediului",
      intro: "Părțile plantei, animale domestice și sălbatice, ziua și noaptea.",
      topics: [
        { title: "Planta", icon: "🌱", cards: [["rădăcina", "ține planta în pământ și ia apa", "🟫"], ["tulpina", "ține planta dreaptă", "🌿"], ["frunza", "„bucătăria” plantei – face hrana", "🍃"], ["floarea", "din ea se formează fructul", "🌼"], ["fructul", "conține semințele", "🍎"]] },
        { title: "Animale", icon: "🐾", cards: [["animale domestice", "trăiesc lângă om: vaca, oaia, câinele", "🐄"], ["animale sălbatice", "trăiesc liber în natură: lupul, vulpea", "🦊"], ["puiul vacii", "vițelul", "🐮"], ["puiul oii", "mielul", "🐑"], ["puiul găinii", "puiul (de găină)", "🐥"]] }
      ],
      lessons: [
        { title: "Ziua și noaptea", text: "Pământul se învârte în jurul lui însuși. Partea luminată de Soare are <b>zi</b>, cealaltă are <b>noapte</b>.", examples: ["Ziua vedem Soarele.", "Noaptea vedem Luna și stelele."] },
        { title: "Domestic sau sălbatic?", text: "Animalele <b>domestice</b> sunt îngrijite de om și ne ajută. Cele <b>sălbatice</b> își găsesc singure hrana.", examples: ["Calul – domestic", "Ursul – sălbatic"] }
      ],
      quiz: [
        { q: "Care parte a plantei ia apa din pământ?", options: ["rădăcina", "floarea", "frunza"], answer: 0 },
        { q: "Care animal este sălbatic?", options: ["lupul", "vaca", "pisica"], answer: 0 },
        { q: "Cum se numește puiul oii?", options: ["miel", "vițel", "mânz"], answer: 0 }
      ],
      resources: ["natgeoKids", "manuale"]
    },
    {
      id: "clasa2", level: "Cunoașterea mediului",
      intro: "Stările apei, ciclul apei, Soarele, Pământul și Luna.",
      topics: [
        { title: "Apa", icon: "💧", cards: [["solid", "apa înghețată – gheața", "🧊"], ["lichid", "apa care curge", "💧"], ["gaz", "vaporii de apă", "♨️"], ["topirea", "gheața se transformă în apă", "🫠"], ["evaporarea", "apa se transformă în vapori", "☁️"]] },
        { title: "Cerul", icon: "🌍", cards: [["Soarele", "o stea care ne dă lumină și căldură", "☀️"], ["Pământul", "planeta noastră", "🌍"], ["Luna", "satelitul Pământului", "🌙"], ["un an", "cât îi ia Pământului să înconjoare Soarele", "🔄"]] }
      ],
      lessons: [
        { title: "Ciclul apei", text: "Soarele încălzește apa → se <b>evaporă</b> → vaporii formează <b>nori</b> → apa cade ca <b>ploaie</b> sau <b>zăpadă</b> → ajunge în râuri și mări.", examples: ["Băltoaca dispare după-amiaza → evaporare", "Geamul aburit iarna → condensare"] },
        { title: "Corpul care plutește", text: "Unele obiecte <b>plutesc</b> pe apă (lemnul), altele se <b>scufundă</b> (piatra).", examples: ["Dopul plutește.", "Cheia se scufundă."] }
      ],
      quiz: [
        { q: "Gheața este apă în stare:", options: ["solidă", "lichidă", "gazoasă"], answer: 0 },
        { q: "Luna este:", options: ["satelitul Pământului", "o stea", "o planetă"], answer: 0 },
        { q: "Când apa devine vapori, are loc:", options: ["evaporarea", "înghețarea", "topirea"], answer: 0 }
      ],
      resources: ["natgeoKids", "nasaKids", "manuale"]
    },
    {
      id: "clasa3", level: "Științe ale naturii",
      intro: "Ciclul de viață, corpul uman, forțele, magneții, lumina și umbra.",
      topics: [
        { title: "Corpul uman", icon: "🫀", cards: [["scheletul", "susține corpul – are peste 200 de oase", "🦴"], ["mușchii", "ne ajută să ne mișcăm", "💪"], ["inima", "pompează sângele în tot corpul", "❤️"], ["plămânii", "cu ei respirăm", "🫁"], ["creierul", "conduce tot corpul", "🧠"]] },
        { title: "Forțe și lumină", icon: "🧲", cards: [["forța", "o împingere sau o tragere", "🫸"], ["magnetul", "atrage obiectele din fier", "🧲"], ["polii magnetului", "nord și sud – polii diferiți se atrag", "↔️"], ["umbra", "se formează când un obiect oprește lumina", "👤"], ["gravitația", "trage obiectele spre Pământ", "🍎"]] }
      ],
      lessons: [
        { title: "Ciclul de viață al fluturelui", text: "<b>ou → omidă → pupă (crisalidă) → fluture</b>. Această transformare se numește metamorfoză.", examples: ["La broască: ou → mormoloc → broască"] },
        { title: "Ce atrage magnetul?", text: "Magnetul atrage obiectele din <b>fier</b> (cuie, agrafe). Nu atrage lemnul, plasticul sau hârtia.", examples: ["agrafa – DA", "creionul de lemn – NU"] }
      ],
      quiz: [
        { q: "Ce organ pompează sângele?", options: ["inima", "plămânii", "stomacul"], answer: 0 },
        { q: "Ce atrage magnetul?", options: ["un cui", "o gumă", "o foaie"], answer: 0 },
        { q: "Din omidă, după pupă, iese un:", options: ["fluture", "mormoloc", "păianjen"], answer: 0 },
        { q: "De ce cade mărul din copac?", options: ["din cauza gravitației", "din cauza magnetului", "din cauza umbrei"], answer: 0 }
      ],
      resources: ["natgeoKids", "phet", "manuale"]
    },
    {
      id: "clasa4", level: "Științe ale naturii",
      intro: "Habitate, lanțuri trofice, sistemul solar, circuitul electric și materialele.",
      topics: [
        { title: "Viețuitoare", icon: "🌳", cards: [["habitat", "locul unde trăiește o viețuitoare", "🏞️"], ["ierbivor", "mănâncă plante: iepurele, căprioara", "🐰"], ["carnivor", "mănâncă alte animale: lupul, vulturul", "🐺"], ["omnivor", "mănâncă de toate: ursul, omul", "🐻"], ["lanț trofic", "cine pe cine mănâncă: iarbă → iepure → vulpe", "🔗"]] },
        { title: "Sistemul solar", icon: "🪐", cards: [["Mercur", "cea mai apropiată planetă de Soare", "☿️"], ["Venus", "cea mai fierbinte planetă", "🔥"], ["Marte", "planeta roșie", "🔴"], ["Jupiter", "cea mai mare planetă", "🪐"], ["8 planete", "Mercur, Venus, Pământ, Marte, Jupiter, Saturn, Uranus, Neptun", "🌌"]] }
      ],
      lessons: [
        { title: "Circuitul electric simplu", text: "Are nevoie de o <b>sursă</b> (baterie), <b>fire</b>, un <b>consumator</b> (bec) și un <b>întrerupător</b>. Becul se aprinde doar dacă circuitul e <b>închis</b>.", examples: ["Metalele conduc curentul (conductori).", "Plasticul și lemnul nu-l conduc (izolatori)."] },
        { title: "Protejăm mediul", text: "Reciclăm hârtia, plasticul și sticla, economisim apa și curentul.", examples: ["Închidem robinetul când ne spălăm pe dinți.", "Stingem lumina când ieșim din cameră."] }
      ],
      quiz: [
        { q: "Ce fel de animal este iepurele?", options: ["ierbivor", "carnivor", "omnivor"], answer: 0 },
        { q: "Cea mai mare planetă este:", options: ["Jupiter", "Pământul", "Marte"], answer: 0 },
        { q: "Care material conduce curentul electric?", options: ["cuprul", "plasticul", "lemnul"], answer: 0 },
        { q: "Câte planete are sistemul solar?", options: ["8", "9", "7"], answer: 0 }
      ],
      resources: ["nasaKids", "natgeoKids", "phet", "manuale"]
    },
    {
      id: "clasa5", level: "Biologie",
      intro: "Lumea vie, celula, ecosistemele (pădurea, balta) și relațiile dintre viețuitoare.",
      topics: [
        { title: "Celula", icon: "🦠", cards: [["celula", "cea mai mică unitate a unui organism viu", "🔬"], ["membrana", "învelișul care protejează celula", "🫧"], ["nucleul", "„centrul de comandă” – conține informația ereditară", "🎯"], ["citoplasma", "substanța din interiorul celulei", "💧"], ["cloroplaste", "doar la plante – fac fotosinteza", "🟢"]] },
        { title: "Ecosisteme", icon: "🌲", cards: [["ecosistem", "biotop (mediul) + biocenoză (viețuitoarele)", "🌍"], ["biotop", "mediul fără viață: apă, sol, aer, lumină", "🏞️"], ["biocenoză", "toate viețuitoarele dintr-un loc", "🐸"], ["producători", "plantele – își fac singure hrana", "🌱"], ["descompunători", "bacterii și ciuperci care descompun resturile", "🍄"]] }
      ],
      lessons: [
        { title: "Celula vegetală vs. animală", text: "Celula vegetală are în plus <b>perete celular</b>, <b>cloroplaste</b> și o <b>vacuolă mare</b>.", examples: ["Celula de ceapă – vegetală", "Celula din obraz – animală"] },
        { title: "Microscopul", text: "Cu el vedem lucruri foarte mici. Are <b>ocular</b> (pe unde privim), <b>obiectiv</b> și <b>măsuță</b> pentru lamă.", examples: ["Mărire = mărirea ocularului × mărirea obiectivului"] }
      ],
      quiz: [
        { q: "Ce conține informația ereditară a celulei?", options: ["nucleul", "membrana", "peretele celular"], answer: 0 },
        { q: "Cloroplastele se găsesc în celula:", options: ["vegetală", "animală", "ambele"], answer: 0 },
        { q: "Ecosistem = biotop + ...", options: ["biocenoză", "microscop", "celulă"], answer: 0 },
        { q: "Ciupercile care descompun frunzele sunt:", options: ["descompunători", "producători", "consumatori"], answer: 0 }
      ],
      resources: ["khanBio", "natgeoKids", "manuale"]
    },
    {
      id: "clasa6", level: "Biologie și Fizică",
      intro: "Funcțiile plantelor și animalelor, clasificarea viețuitoarelor; la fizică: mărimi, unități de măsură, mișcarea.",
      topics: [
        { title: "Biologie", icon: "🌿", cards: [["fotosinteza", "planta face hrană din apă + CO₂, cu lumină, și eliberează oxigen", "☀️"], ["respirația", "consumă oxigen și eliberează CO₂", "🫁"], ["vertebrate", "au coloană vertebrală: pești, amfibieni, reptile, păsări, mamifere", "🦴"], ["nevertebrate", "nu au coloană: insecte, melci, viermi", "🐌"], ["mamifere", "puii se hrănesc cu lapte", "🐋"]] },
        { title: "Fizică", icon: "📏", cards: [["mărime fizică", "o proprietate care se poate măsura: lungime, masă, timp", "📐"], ["metrul (m)", "unitatea pentru lungime", "📏"], ["kilogramul (kg)", "unitatea pentru masă", "⚖️"], ["secunda (s)", "unitatea pentru timp", "⏱️"], ["viteza", "v = distanța / timp", "🏎️"]] }
      ],
      lessons: [
        { title: "Fotosinteza", text: "<b>apă + dioxid de carbon + lumină → glucoză (hrană) + oxigen</b>. Are loc în frunze, în cloroplaste.", examples: ["De aceea pădurile sunt „plămânii” planetei."] },
        { title: "Viteza", text: "Viteza arată cât de repede se mișcă un corp: <b>v = d / t</b>. Unitatea în SI: <b>m/s</b>.", examples: ["100 m în 20 s → v = 5 m/s", "36 km/h = 10 m/s"] }
      ],
      quiz: [
        { q: "Ce gaz eliberează plantele prin fotosinteză?", options: ["oxigen", "dioxid de carbon", "azot"], answer: 0 },
        { q: "Balena este:", options: ["mamifer", "pește", "reptilă"], answer: 0 },
        { q: "Unitatea de măsură pentru masă în SI este:", options: ["kilogramul", "metrul", "litrul"], answer: 0 },
        { q: "Un biciclist parcurge 60 m în 10 s. Viteza este:", options: ["6 m/s", "600 m/s", "50 m/s"], answer: 0 }
      ],
      resources: ["khanBio", "phet", "natgeoKids", "manuale"]
    },
    {
      id: "clasa7", level: "Biologie, Fizică, Chimie",
      intro: "Corpul uman (digestie, respirație, circulație), forțe și energie, primele noțiuni de chimie.",
      topics: [
        { title: "Corpul uman", icon: "🫀", cards: [["sistemul digestiv", "transformă hrana în substanțe pe care corpul le poate folosi", "🍽️"], ["sistemul respirator", "aduce oxigen și elimină dioxid de carbon", "🫁"], ["sistemul circulator", "inima și vasele de sânge transportă substanțele", "❤️"], ["globulele roșii", "transportă oxigenul", "🔴"], ["globulele albe", "apără corpul de microbi", "⚪"]] },
        { title: "Chimie", icon: "⚗️", cards: [["atomul", "cea mai mică particulă dintr-un element", "⚛️"], ["elementul chimic", "un tip de atomi: H, O, C, Fe...", "🧪"], ["molecula", "atomi legați între ei: H₂O", "🔗"], ["substanță pură", "are o singură compoziție: apa distilată", "💎"], ["amestec", "mai multe substanțe împreună: aerul, apa sărată", "🥣"]] }
      ],
      lessons: [
        { title: "Drumul sângelui", text: "<b>Inima</b> pompează sângele prin <b>artere</b> spre organe; se întoarce prin <b>vene</b>. În plămâni sângele primește oxigen.", examples: ["Pulsul arată bătăile inimii (~70/minut în repaus)."] },
        { title: "Forța de greutate", text: "<b>G = m · g</b>, unde g ≈ 10 N/kg pe Pământ. Se măsoară în newtoni (N) cu dinamometrul.", examples: ["m = 5 kg → G = 50 N"] }
      ],
      quiz: [
        { q: "Ce transportă globulele roșii?", options: ["oxigen", "hrană", "microbi"], answer: 0 },
        { q: "Formula apei este:", options: ["H₂O", "CO₂", "O₂"], answer: 0 },
        { q: "Aerul este:", options: ["un amestec", "o substanță pură", "un element chimic"], answer: 0 },
        { q: "Greutatea unui corp de 3 kg (g = 10 N/kg) este:", options: ["30 N", "3 N", "13 N"], answer: 0 }
      ],
      resources: ["khanBio", "phet", "manuale"]
    },
    {
      id: "clasa8", level: "Biologie, Fizică, Chimie",
      intro: "Genetică și sănătate, ecologie umană; electricitate și căldură; acizi, baze și săruri.",
      topics: [
        { title: "Genetică și ecologie", icon: "🧬", cards: [["ADN", "molecula care poartă informația ereditară", "🧬"], ["gena", "o porțiune de ADN care determină o trăsătură", "🔖"], ["cromozomi", "omul are 46 (23 de perechi)", "🧩"], ["mutația", "o modificare a materialului genetic", "🔀"], ["dezvoltare durabilă", "folosim resursele fără să le epuizăm pentru generațiile viitoare", "♻️"]] },
        { title: "Fizică și chimie", icon: "⚡", cards: [["intensitatea curentului (I)", "se măsoară în amperi (A)", "⚡"], ["legea lui Ohm", "I = U / R", "🔌"], ["acid", "gust acru, înroșește turnesolul (pH < 7)", "🍋"], ["bază", "albăstrește turnesolul (pH > 7)", "🧼"], ["neutralizarea", "acid + bază → sare + apă", "🧂"]] }
      ],
      lessons: [
        { title: "Legea lui Ohm", text: "Intensitatea curentului printr-un rezistor: <b>I = U / R</b> (U – tensiunea în volți, R – rezistența în ohmi).", examples: ["U = 12 V, R = 4 Ω → I = 3 A"] },
        { title: "Scara pH", text: "pH-ul arată cât de acidă sau bazică e o soluție: <b>0–7 acid</b>, <b>7 neutru</b>, <b>7–14 bazic</b>.", examples: ["sucul de lămâie ≈ 2 (acid)", "apa pură = 7 (neutru)", "săpunul ≈ 10 (bazic)"] }
      ],
      quiz: [
        { q: "Câți cromozomi are o celulă umană obișnuită?", options: ["46", "23", "92"], answer: 0 },
        { q: "U = 10 V, R = 5 Ω. Intensitatea este:", options: ["2 A", "50 A", "15 A"], answer: 0 },
        { q: "O soluție cu pH = 3 este:", options: ["acidă", "bazică", "neutră"], answer: 0 },
        { q: "Acid + bază →", options: ["sare + apă", "oxigen", "metal"], answer: 0 }
      ],
      resources: ["khanBio", "phet", "manuale"]
    }
  ]
});
