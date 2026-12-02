// Limba română – după programa „Comunicare în limba română” (P–II)
// și „Limba și literatura română” (III–VIII).

SUBJECTS.push({
  id: "romana",
  name: "Limba română",
  icon: "📖",
  hero: "Hai să descoperim limba română!",
  tagline: "Litere, cuvinte, gramatică și noțiuni de literatură, explicate pe înțeles.",
  tabs: [["cards", "📚 Noțiuni"], ["lessons", "🧠 Lecții"], ["quiz", "🎯 Quiz"], ["resources", "🔗 Resurse"]],
  cardHint: "Apasă pe un cartonaș ca să vezi explicația.",
  cardQuiz: "front",
  grades: [
    {
      id: "pregatitoare", level: "Comunicare",
      intro: "Ascultăm, vorbim, descoperim sunetele și primele litere.",
      topics: [
        { title: "Sunete și silabe", icon: "🔤", cards: [["sunet", "ce auzim când vorbim", "👂"], ["silabă", "o bucățică de cuvânt pe care o batem din palme: ca-să", "👏"], ["cuvânt", "are un înțeles: casă, mamă, soare", "💬"], ["propoziție", "câteva cuvinte care spun ceva: Ana citește.", "📝"]] },
        { title: "Cuvinte magice", icon: "✨", cards: [["Te rog!", "când cerem ceva", "🙏"], ["Mulțumesc!", "când primim ceva", "💐"], ["Scuze!", "când greșim", "😔"], ["Bună ziua!", "când salutăm", "👋"]] }
      ],
      lessons: [
        { title: "Despărțim în silabe", text: "Bătem din palme pentru fiecare silabă.", examples: ["ma-mă (2 silabe)", "pi-si-că (3 silabe)", "soa-re (2 silabe)"] },
        { title: "Primul sunet", text: "Ascultăm cu ce sunet începe cuvântul.", examples: ["mmmăr începe cu M", "aaaaripă începe cu A"] }
      ],
      quiz: [
        { q: "Câte silabe are cuvântul „ba-na-nă”?", options: ["3", "2", "4"], answer: 0 },
        { q: "Cu ce sunet începe „soare”?", options: ["S", "O", "R"], answer: 0 },
        { q: "Ce spunem când primim un cadou?", options: ["Mulțumesc!", "Scuze!", "La revedere!"], answer: 0 }
      ],
      resources: ["didactic", "manuale"]
    },
    {
      id: "clasa1", level: "Citit-scris",
      intro: "Alfabetul, literele mari și mici, cuvinte și propoziții scrise corect.",
      topics: [
        { title: "Litere", icon: "🔠", cards: [["vocale", "a, ă, â, e, i, î, o, u", "🎵"], ["consoane", "b, c, d, f, g, h, j, k, l, m, n, p, r, s, ș, t, ț, v, x, z...", "🔤"], ["literă mare", "la începutul propoziției și la nume", "🅰️"], ["alfabetul", "are 31 de litere", "📜"]] },
        { title: "Semne la final", icon: "❗", cards: [["punctul (.)", "la sfârșitul unei propoziții care spune ceva", "⚫"], ["semnul întrebării (?)", "când întrebăm", "❓"], ["semnul exclamării (!)", "când strigăm sau ne mirăm", "❗"]] }
      ],
      lessons: [
        { title: "Litera mare", text: "Scriem cu literă mare <b>prima literă din propoziție</b> și <b>numele</b> de persoane, animale, orașe.", examples: ["Maria merge la școală.", "Câinele meu se numește Rex.", "Locuiesc în Cluj."] },
        { title: "Grupurile de litere", text: "Unele sunete se scriu cu două sau trei litere: <b>ce, ci, che, chi, ge, gi, ghe, ghi</b>.", examples: ["cer, cinema", "chec, chibrit", "geantă, ghete"] }
      ],
      quiz: [
        { q: "Câte litere are alfabetul limbii române?", options: ["31", "26", "28"], answer: 0 },
        { q: "Care este o vocală?", options: ["e", "m", "t"], answer: 0 },
        { q: "Ce semn punem la final: „Cum te cheamă_”", options: ["?", ".", "!"], answer: 0 },
        { q: "Care cuvânt se scrie corect?", options: ["ghetuțe", "getuțe", "gheetuțe"], answer: 0 }
      ],
      resources: ["didactic", "manuale"]
    },
    {
      id: "clasa2", level: "Comunicare",
      intro: "Sinonime, antonime, semne de punctuație și primele ortograme.",
      topics: [
        { title: "Cuvinte prietene", icon: "🤝", cards: [["sinonime", "cuvinte cu înțeles asemănător: frumos – drăguț", "🤝"], ["antonime", "cuvinte cu înțeles opus: mare – mic", "↔️"], ["omonime", "se scriu la fel, dar înseamnă altceva: broască (animal / de la ușă)", "🐸"], ["virgula (,)", "face o mică pauză sau desparte cuvinte înșirate", "〰️"], ["linia de dialog (–)", "arată că cineva vorbește", "💬"]] },
        { title: "Ortograme", icon: "✍️", cards: [["sau", "ori: Vii azi sau mâine?", "🔀"], ["s-au", "se + au: Copiii s-au jucat.", "🧩"], ["la", "Merg la școală.", "📍"], ["l-a", "pe el + a: L-a ajutat.", "🧩"], ["ia", "Ia o carte! (a lua)", "🤲"], ["i-a", "lui + a: I-a dat un măr.", "🍎"]] }
      ],
      lessons: [
        { title: "sau sau s-au?", text: "Dacă poți înlocui cu <b>ori</b>, scrii <b>sau</b>. Dacă e o acțiune făcută de mai mulți (se + au), scrii <b>s-au</b>.", examples: ["Vrei suc sau apă?", "Ei s-au dus în parc."] },
        { title: "Dialogul", text: "Replicile personajelor încep pe rând nou, cu <b>linie de dialog</b>.", examples: ["– Unde mergi? întrebă Ion.", "– La bunica! răspunse Ana."] }
      ],
      quiz: [
        { q: "Antonimul lui „cald” este:", options: ["rece", "fierbinte", "călduț"], answer: 0 },
        { q: "Completează: „Copiii ___ jucat afară.”", options: ["s-au", "sau", "s-a"], answer: 0 },
        { q: "Completează: „___ dat mamei o floare.”", options: ["I-a", "Ia", "Iar"], answer: 0 },
        { q: "Sinonimul lui „voios” este:", options: ["vesel", "trist", "obosit"], answer: 0 }
      ],
      resources: ["dex", "didactic", "manuale"]
    },
    {
      id: "clasa3", level: "Părți de vorbire",
      intro: "Substantivul, adjectivul, verbul, pronumele personal și textul narativ.",
      topics: [
        { title: "Părți de vorbire", icon: "🧩", cards: [["substantivul", "denumește ființe, lucruri, fenomene: copil, masă, ploaie", "🏷️"], ["adjectivul", "arată cum e substantivul: frumos, mare, roșu", "🎨"], ["verbul", "arată acțiunea sau starea: aleargă, doarme", "🏃"], ["pronumele personal", "ține locul unui nume: eu, tu, el, ea, noi, voi, ei, ele", "👤"], ["numeralul", "arată numărul sau ordinea: trei, al doilea", "🔢"]] },
        { title: "Textul", icon: "📜", cards: [["titlul", "numele textului", "🏷️"], ["alineatul", "începe un rând nou, puțin mai la dreapta", "↪️"], ["text narativ", "povestește întâmplări", "📚"], ["personaj", "cine participă la întâmplare", "🧙"]] }
      ],
      lessons: [
        { title: "Substantivul: număr și gen", text: "Substantivul are <b>număr</b> (singular / plural) și <b>gen</b> (masculin: un – doi, feminin: o – două, neutru: un – două).", examples: ["un pom – doi pomi (masculin)", "o floare – două flori (feminin)", "un scaun – două scaune (neutru)"] },
        { title: "Verbul: timpurile", text: "Verbul arată <b>când</b> se petrece acțiunea: prezent, trecut, viitor.", examples: ["Eu citesc. (prezent)", "Eu am citit. (trecut)", "Eu voi citi. (viitor)"] }
      ],
      quiz: [
        { q: "Ce parte de vorbire este „aleargă”?", options: ["verb", "substantiv", "adjectiv"], answer: 0 },
        { q: "„Floare” este de genul:", options: ["feminin", "masculin", "neutru"], answer: 0 },
        { q: "În „Pisica albă doarme”, adjectivul este:", options: ["albă", "pisica", "doarme"], answer: 0 },
        { q: "„Noi vom merge” este la timpul:", options: ["viitor", "prezent", "trecut"], answer: 0 }
      ],
      resources: ["dex", "didactic", "manuale"]
    },
    {
      id: "clasa4", level: "Propoziția",
      intro: "Părțile principale de propoziție, ortograme, descrierea și scrisoarea.",
      topics: [
        { title: "Părți de propoziție", icon: "🏗️", cards: [["predicatul", "arată ce face subiectul – răspunde la „ce face?”", "⚙️"], ["subiectul", "arată cine face acțiunea – răspunde la „cine?”", "👤"], ["părți secundare", "completează înțelesul: atributul, complementul", "➕"], ["propoziție simplă", "are doar subiect și predicat: Copilul râde.", "1️⃣"], ["propoziție dezvoltată", "are și părți secundare: Copilul vesel râde tare.", "🌳"]] },
        { title: "Compunerea", icon: "📝", cards: [["introducerea", "prezintă locul, timpul, personajele", "🚪"], ["cuprinsul", "povestește întâmplarea", "📖"], ["încheierea", "arată cum s-a terminat", "🏁"], ["descrierea", "prezintă cum arată un loc sau o persoană", "🖼️"], ["scrisoarea", "are dată, formulă de adresare, conținut, încheiere, semnătură", "✉️"]] }
      ],
      lessons: [
        { title: "Subiectul și predicatul", text: "Găsim întâi <b>predicatul</b> (ce se face?), apoi întrebăm <b>cine</b> face → subiectul.", examples: ["Fluturii zboară. → zboară (predicat), fluturii (subiect)", "Ana scrie o scrisoare."] },
        { title: "Ortograme: ne-am / neam, v-a / va", text: "Dacă poți descompune în două cuvinte (ne + am, v + a), scrii cu cratimă.", examples: ["Ne-am jucat mult. (noi ne am)", "Ce neam vechi! (familie)", "V-a sunat bunica.", "El va pleca mâine."] }
      ],
      quiz: [
        { q: "În „Câinele latră”, predicatul este:", options: ["latră", "câinele", "nu are"], answer: 0 },
        { q: "Subiectul răspunde la întrebarea:", options: ["cine?", "ce face?", "unde?"], answer: 0 },
        { q: "Completează: „Bunica ___ trimis un pachet.”", options: ["ne-a", "nea", "ne"], answer: 0 },
        { q: "Partea compunerii care povestește întâmplarea:", options: ["cuprinsul", "introducerea", "încheierea"], answer: 0 }
      ],
      resources: ["dex", "didactic", "manuale"]
    },
    {
      id: "clasa5", level: "Gimnaziu – început",
      intro: "Comunicarea, sunetele limbii, vocabularul, substantivul și verbul; textul narativ și momentele subiectului.",
      topics: [
        { title: "Fonetică", icon: "🔊", cards: [["diftong", "două vocale în aceeași silabă: soa-re (oa)", "2️⃣"], ["triftong", "trei vocale în aceeași silabă: le-oai-că (oai)", "3️⃣"], ["hiat", "două vocale alăturate, în silabe diferite: po-e-zi-e", "✂️"], ["accentul", "silaba pe care apăsăm mai tare: cá-să", "🎯"]] },
        { title: "Textul narativ", icon: "📚", cards: [["expozițiunea", "prezintă timpul, locul și personajele", "🎬"], ["intriga", "întâmplarea care declanșează acțiunea", "💥"], ["desfășurarea acțiunii", "întâmplările principale", "🏃"], ["punctul culminant", "momentul de maximă tensiune", "⛰️"], ["deznodământul", "cum se încheie totul", "🏁"], ["narator", "cel care povestește întâmplările", "🗣️"]] }
      ],
      lessons: [
        { title: "Momentele subiectului", text: "Acțiunea unei opere epice se desfășoară în 5 momente: <b>expozițiune, intrigă, desfășurarea acțiunii, punct culminant, deznodământ</b>.", examples: ["Exemplu: în „Amintiri din copilărie” (Ion Creangă), fragmentul cu cireșele"] },
        { title: "Verbul: moduri personale", text: "<b>Indicativ</b> (acțiune sigură), <b>conjunctiv</b> (să...), <b>condițional-optativ</b> (aș...), <b>imperativ</b> (poruncă).", examples: ["Eu citesc. (indicativ)", "Vreau să citesc. (conjunctiv)", "Aș citi. (condițional)", "Citește! (imperativ)"] }
      ],
      quiz: [
        { q: "În „soare”, grupul „oa” este:", options: ["diftong", "triftong", "hiat"], answer: 0 },
        { q: "Momentul de maximă tensiune este:", options: ["punctul culminant", "intriga", "expozițiunea"], answer: 0 },
        { q: "„Aș pleca” este la modul:", options: ["condițional-optativ", "indicativ", "imperativ"], answer: 0 },
        { q: "În „poezie”, „o-e” formează:", options: ["hiat", "diftong", "triftong"], answer: 0 }
      ],
      resources: ["dex", "didactic", "manuale"]
    },
    {
      id: "clasa6", level: "Morfologie și figuri de stil",
      intro: "Cazurile substantivului, pronumele, numeralul și figurile de stil.",
      topics: [
        { title: "Cazurile", icon: "📦", cards: [["nominativ", "cine? ce? – Copilul citește.", "1️⃣"], ["acuzativ", "pe cine? ce? – Văd copilul.", "2️⃣"], ["genitiv", "al, a, ai, ale cui? – Cartea copilului.", "3️⃣"], ["dativ", "cui? – Dau copilului o carte.", "4️⃣"], ["vocativ", "când strigăm – Copile!", "📣"]] },
        { title: "Figuri de stil", icon: "🎭", cards: [["epitetul", "un adjectiv care arată o însușire deosebită: codrul înverzit", "🎨"], ["comparația", "asemănare cu „ca”, „precum”: alb ca zăpada", "⚖️"], ["personificarea", "lucrurile primesc însușiri omenești: vântul cântă", "🌬️"], ["enumerația", "înșirare de termeni: flori, fluturi, păsări", "📋"], ["repetiția", "un cuvânt repetat pentru accent", "🔁"]] }
      ],
      lessons: [
        { title: "Recunoașterea cazului", text: "Pune întrebarea potrivită pentru cuvântul respectiv.", examples: ["Mama gătește. → cine? → nominativ", "Jucăria fratelui → a cui? → genitiv", "Dau florii apă → cui? → dativ"] },
        { title: "Figurile de stil în poezie", text: "Poeții le folosesc ca să facă imaginile mai vii.", examples: ["„Soarele râde” → personificare", "„ochi ca cerul” → comparație", "„dulce glas” → epitet"] }
      ],
      quiz: [
        { q: "„Luna se uită în lac” conține o:", options: ["personificare", "comparație", "enumerație"], answer: 0 },
        { q: "În „Cartea Mariei”, „Mariei” este în cazul:", options: ["genitiv", "dativ", "nominativ"], answer: 0 },
        { q: "„Ochi albaștri ca marea” conține o:", options: ["comparație", "personificare", "repetiție"], answer: 0 },
        { q: "„Ioane, vino aici!” – „Ioane” este în cazul:", options: ["vocativ", "nominativ", "acuzativ"], answer: 0 }
      ],
      resources: ["dex", "didactic", "manuale"]
    },
    {
      id: "clasa7", level: "Sintaxă și genuri literare",
      intro: "Modurile nepersonale, adverbul, prepoziția, complementele și genurile literare.",
      topics: [
        { title: "Moduri nepersonale", icon: "⚙️", cards: [["infinitivul", "a + verb: a citi, a merge", "♾️"], ["gerunziul", "se termină în -ând / -ind: citind, mergând", "🏃"], ["participiul", "arată o acțiune încheiată: citit, mers", "✅"], ["supinul", "de / la / pentru + participiu: de citit", "📌"]] },
        { title: "Genuri literare", icon: "🎭", cards: [["genul epic", "povestește întâmplări – are narator și acțiune", "📚"], ["genul liric", "exprimă sentimente – are eu liric", "💗"], ["genul dramatic", "e scris pentru scenă – are replici și indicații", "🎭"], ["eul liric", "vocea care își exprimă trăirile în poezie", "🗣️"], ["strofa", "grup de versuri dintr-o poezie", "📜"]] }
      ],
      lessons: [
        { title: "Complementele", text: "<b>Complementul direct</b>: pe cine? ce? <b>Complementul indirect</b>: cui? <b>Circumstanțialele</b>: de loc (unde?), de timp (când?), de mod (cum?).", examples: ["Citesc o carte. (direct)", "Îi scriu prietenului. (indirect)", "Mâine plecăm la munte. (timp, loc)"] },
        { title: "Adverbul", text: "Arată <b>locul, timpul sau modul</b> unei acțiuni și nu își schimbă forma.", examples: ["aici, acolo (loc)", "azi, mâine (timp)", "repede, bine (mod)"] }
      ],
      quiz: [
        { q: "„Citind” este la modul:", options: ["gerunziu", "infinitiv", "participiu"], answer: 0 },
        { q: "Poezia lirică exprimă mai ales:", options: ["sentimente", "dialoguri", "întâmplări"], answer: 0 },
        { q: "În „Merg la mare”, „la mare” este complement:", options: ["circumstanțial de loc", "direct", "indirect"], answer: 0 },
        { q: "„Repede” este:", options: ["adverb", "adjectiv", "verb"], answer: 0 }
      ],
      resources: ["dex", "didactic", "manuale"]
    },
    {
      id: "clasa8", level: "Pregătire Evaluarea Națională",
      intro: "Fraza și propozițiile subordonate, genul dramatic, textul argumentativ și recapitularea pentru examen.",
      topics: [
        { title: "Fraza", icon: "🔗", cards: [["fraza", "are două sau mai multe propoziții (tot atâtea predicate)", "🔗"], ["coordonarea", "propoziții egale ca importanță, legate prin și, dar, ori", "🟰"], ["subordonarea", "o propoziție depinde de alta, legată prin că, să, care, când", "⬇️"], ["subordonata subiectivă", "ține locul subiectului: Cine se scoală de dimineață departe ajunge.", "👤"], ["subordonata completivă directă", "ține locul complementului direct: Știu că vei veni.", "🎯"]] },
        { title: "Pentru examen", icon: "📝", cards: [["textul argumentativ", "ipoteză + argumente + concluzie", "⚖️"], ["comedia", "specie dramatică ce ridiculizează defecte omenești", "😂"], ["caracterizarea personajului", "trăsături + modalități de caracterizare (directă/indirectă)", "🧑‍🎨"], ["tema", "ideea generală despre care vorbește textul", "💡"], ["motivul literar", "imagine care se repetă și susține tema", "🔁"]] }
      ],
      lessons: [
        { title: "Analiza frazei", text: "1. Subliniezi predicatele. 2. Delimitezi propozițiile. 3. Găsești elementele de relație (și, că, care...). 4. Stabilești felul propozițiilor.", examples: ["/Am aflat/ că vii mâine/. → principală + completivă directă", "/Ploua/ și /bătea vântul/. → două principale coordonate"] },
        { title: "Textul argumentativ", text: "Formulezi o <b>ipoteză</b> (părerea ta), aduci <b>două argumente</b> cu exemple și închei cu o <b>concluzie</b>.", examples: ["Consider că lectura este importantă...", "În primul rând... În al doilea rând...", "Prin urmare..."] }
      ],
      quiz: [
        { q: "Câte propoziții are o frază cu 3 predicate?", options: ["3", "2", "1"], answer: 0 },
        { q: "„Știu că ai dreptate” conține o subordonată:", options: ["completivă directă", "subiectivă", "atributivă"], answer: 0 },
        { q: "„O scrisoare pierdută” de I.L. Caragiale este o:", options: ["comedie", "baladă", "fabulă"], answer: 0 },
        { q: "Partea în care îți spui părerea, la început, se numește:", options: ["ipoteză", "concluzie", "argument"], answer: 0 }
      ],
      resources: ["subiecte", "dex", "didactic", "manuale"]
    }
  ]
});
