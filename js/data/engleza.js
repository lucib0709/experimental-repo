// Engleză – aliniat la programa de Limba modernă 1 și la nivelurile CEFR / Cambridge Young Learners.

const GRADES = [
  {
    id: "pregatitoare",
    name: "Clasa pregătitoare",
    short: "P",
    level: "Pre-A1 (inițiere)",
    color: "#ff8a65",
    mascot: "🐣",
    intro: "Primii pași în engleză: cuvinte simple, culori, numere și salutări. Totul prin imagini și sunete.",
    topics: [
      { title: "Culori", icon: "🎨", words: [
        ["red", "roșu", "🔴"], ["blue", "albastru", "🔵"], ["green", "verde", "🟢"], ["yellow", "galben", "🟡"],
        ["orange", "portocaliu", "🟠"], ["purple", "mov", "🟣"], ["black", "negru", "⚫"], ["white", "alb", "⚪"]
      ]},
      { title: "Numere 1–10", icon: "🔢", words: [
        ["one", "unu", "1️⃣"], ["two", "doi", "2️⃣"], ["three", "trei", "3️⃣"], ["four", "patru", "4️⃣"], ["five", "cinci", "5️⃣"],
        ["six", "șase", "6️⃣"], ["seven", "șapte", "7️⃣"], ["eight", "opt", "8️⃣"], ["nine", "nouă", "9️⃣"], ["ten", "zece", "🔟"]
      ]},
      { title: "Animale", icon: "🐶", words: [
        ["dog", "câine", "🐶"], ["cat", "pisică", "🐱"], ["bird", "pasăre", "🐦"], ["fish", "pește", "🐟"],
        ["cow", "vacă", "🐮"], ["duck", "rață", "🦆"], ["horse", "cal", "🐴"], ["pig", "porc", "🐷"]
      ]},
      { title: "Jucării", icon: "🧸", words: [
        ["ball", "minge", "⚽"], ["doll", "păpușă", "🪆"], ["teddy bear", "ursuleț", "🧸"], ["car", "mașinuță", "🚗"],
        ["kite", "zmeu", "🪁"], ["balloon", "balon", "🎈"]
      ]}
    ],
    phrases: [
      ["Hello!", "Bună!"], ["Goodbye!", "La revedere!"], ["What's your name?", "Cum te cheamă?"],
      ["My name is Ana.", "Mă numesc Ana."], ["Thank you!", "Mulțumesc!"], ["How old are you?", "Câți ani ai?"], ["I'm six.", "Am șase ani."]
    ],
    grammar: [
      { title: "Salutul", text: "Spunem <b>Hello!</b> când ne întâlnim și <b>Goodbye!</b> sau <b>Bye!</b> când plecăm.", examples: ["Hello, teacher!", "Bye, Mum!"] },
      { title: "Ce este?", text: "Arătăm spre un obiect și întrebăm <b>What is it?</b> Răspundem: <b>It's a ...</b>", examples: ["What is it? – It's a cat.", "It's a red ball."] }
    ],
    resources: ["bcKids", "superSimple", "manuale"]
  },
  {
    id: "clasa1",
    name: "Clasa I",
    short: "I",
    level: "Pre-A1",
    color: "#ffb74d",
    mascot: "🐥",
    intro: "Familia, corpul, fructele și obiectele din clasă. Învățăm să spunem ce ne place.",
    topics: [
      { title: "Familia", icon: "👨‍👩‍👧", words: [
        ["mother", "mamă", "👩"], ["father", "tată", "👨"], ["sister", "soră", "👧"], ["brother", "frate", "👦"],
        ["grandma", "bunica", "👵"], ["grandpa", "bunicul", "👴"], ["baby", "bebeluș", "👶"]
      ]},
      { title: "Corpul", icon: "🙋", words: [
        ["head", "cap", "🗣️"], ["eyes", "ochi", "👀"], ["nose", "nas", "👃"], ["mouth", "gură", "👄"],
        ["ears", "urechi", "👂"], ["hand", "mână", "✋"], ["foot", "picior (laba)", "🦶"], ["leg", "picior", "🦵"]
      ]},
      { title: "Fructe", icon: "🍎", words: [
        ["apple", "măr", "🍎"], ["banana", "banană", "🍌"], ["orange", "portocală", "🍊"], ["pear", "pară", "🍐"],
        ["grapes", "struguri", "🍇"], ["strawberry", "căpșună", "🍓"], ["cherry", "cireașă", "🍒"]
      ]},
      { title: "În clasă", icon: "✏️", words: [
        ["pencil", "creion", "✏️"], ["book", "carte", "📕"], ["bag", "ghiozdan", "🎒"], ["scissors", "foarfecă", "✂️"],
        ["crayon", "creion colorat", "🖍️"], ["ruler", "riglă", "📏"]
      ]}
    ],
    phrases: [
      ["I like apples.", "Îmi plac merele."], ["I don't like grapes.", "Nu-mi plac strugurii."], ["This is my mother.", "Aceasta este mama mea."],
      ["Stand up!", "Ridică-te!"], ["Sit down, please.", "Stai jos, te rog."], ["Open your book.", "Deschide cartea."], ["Good morning!", "Bună dimineața!"]
    ],
    grammar: [
      { title: "I like / I don't like", text: "Ca să spui ce îți place: <b>I like</b> + lucru. Ca să spui ce nu îți place: <b>I don't like</b> + lucru.", examples: ["I like bananas.", "I don't like pears."] },
      { title: "This is ...", text: "Prezentăm pe cineva sau ceva cu <b>This is ...</b>", examples: ["This is my brother.", "This is my bag."] }
    ],
    resources: ["bcKids", "superSimple", "starters", "manuale"]
  },
  {
    id: "clasa2",
    name: "Clasa a II-a",
    short: "II",
    level: "Pre-A1",
    color: "#fff176",
    mascot: "🐤",
    intro: "Haine, mâncare, casa și emoțiile. Începem propoziții scurte cu „I have got” și „I can”.",
    topics: [
      { title: "Haine", icon: "👕", words: [
        ["T-shirt", "tricou", "👕"], ["dress", "rochie", "👗"], ["trousers", "pantaloni", "👖"], ["shoes", "pantofi", "👟"],
        ["hat", "pălărie", "👒"], ["socks", "șosete", "🧦"], ["coat", "palton", "🧥"]
      ]},
      { title: "Mâncare", icon: "🍕", words: [
        ["bread", "pâine", "🍞"], ["milk", "lapte", "🥛"], ["cheese", "brânză", "🧀"], ["egg", "ou", "🥚"],
        ["cake", "prăjitură", "🍰"], ["pizza", "pizza", "🍕"], ["water", "apă", "💧"], ["ice cream", "înghețată", "🍦"]
      ]},
      { title: "Casa", icon: "🏠", words: [
        ["house", "casă", "🏠"], ["bed", "pat", "🛏️"], ["door", "ușă", "🚪"], ["window", "fereastră", "🪟"],
        ["chair", "scaun", "🪑"], ["kitchen", "bucătărie", "🍳"], ["bathroom", "baie", "🛁"]
      ]},
      { title: "Emoții", icon: "😊", words: [
        ["happy", "fericit", "😊"], ["sad", "trist", "😢"], ["angry", "supărat", "😠"], ["tired", "obosit", "😴"],
        ["scared", "speriat", "😨"], ["hungry", "flămând", "😋"]
      ]}
    ],
    phrases: [
      ["I've got a red hat.", "Am o pălărie roșie."], ["I can jump.", "Eu pot să sar."], ["I can't swim.", "Nu pot să înot."],
      ["How are you?", "Ce mai faci?"], ["I'm fine, thank you.", "Sunt bine, mulțumesc."], ["Where is the cat?", "Unde este pisica?"], ["It's under the bed.", "Este sub pat."]
    ],
    grammar: [
      { title: "have got", text: "Spunem ce avem cu <b>I have got</b> (scurt: <b>I've got</b>). Pentru el/ea: <b>He/She has got</b>.", examples: ["I've got a dog.", "She has got a blue dress."] },
      { title: "can / can't", text: "<b>can</b> = a putea / a ști să. <b>can't</b> = nu pot.", examples: ["I can run.", "Fish can't fly."] },
      { title: "Prepoziții de loc", text: "<b>in</b> = în, <b>on</b> = pe, <b>under</b> = sub.", examples: ["The ball is under the chair.", "The book is on the table."] }
    ],
    resources: ["bcKids", "starters", "superSimple", "manuale"]
  },
  {
    id: "clasa3",
    name: "Clasa a III-a",
    short: "III",
    level: "A1",
    color: "#aed581",
    mascot: "🐸",
    intro: "Engleza devine materie obligatorie! Zilele săptămânii, vremea, școala și verbul „to be”.",
    topics: [
      { title: "Zilele săptămânii", icon: "📅", words: [
        ["Monday", "luni", "1️⃣"], ["Tuesday", "marți", "2️⃣"], ["Wednesday", "miercuri", "3️⃣"], ["Thursday", "joi", "4️⃣"],
        ["Friday", "vineri", "5️⃣"], ["Saturday", "sâmbătă", "6️⃣"], ["Sunday", "duminică", "7️⃣"]
      ]},
      { title: "Vremea", icon: "🌦️", words: [
        ["sunny", "însorit", "☀️"], ["rainy", "ploios", "🌧️"], ["cloudy", "înnorat", "☁️"], ["snowy", "cu zăpadă", "❄️"],
        ["windy", "cu vânt", "🌬️"], ["hot", "cald (fierbinte)", "🥵"], ["cold", "frig", "🥶"]
      ]},
      { title: "Materii școlare", icon: "🏫", words: [
        ["Maths", "Matematică", "➗"], ["English", "Engleză", "🇬🇧"], ["Music", "Muzică", "🎵"], ["Art", "Desen", "🎨"],
        ["PE (sport)", "Educație fizică", "⚽"], ["Science", "Științe", "🔬"]
      ]},
      { title: "Animale sălbatice", icon: "🦁", words: [
        ["lion", "leu", "🦁"], ["elephant", "elefant", "🐘"], ["monkey", "maimuță", "🐒"], ["giraffe", "girafă", "🦒"],
        ["bear", "urs", "🐻"], ["snake", "șarpe", "🐍"], ["tiger", "tigru", "🐯"], ["crocodile", "crocodil", "🐊"]
      ]}
    ],
    phrases: [
      ["What's the weather like?", "Cum e vremea?"], ["It's sunny today.", "Azi e însorit."], ["What day is it today?", "Ce zi e azi?"],
      ["It's Monday.", "Este luni."], ["My favourite subject is Art.", "Materia mea preferată este desenul."], ["Can I go out, please?", "Pot să ies, vă rog?"], ["I don't understand.", "Nu înțeleg."]
    ],
    grammar: [
      { title: "Verbul to be (a fi)", text: "<b>I am</b>, <b>you are</b>, <b>he/she/it is</b>, <b>we are</b>, <b>they are</b>. Forme scurte: I'm, you're, he's, it's, we're, they're.", examples: ["I am nine.", "She is my friend.", "They are in the park."] },
      { title: "Pluralul substantivelor", text: "De obicei adăugăm <b>-s</b>: cat → cats. După s, x, ch, sh adăugăm <b>-es</b>: box → boxes. Excepții: child → children, mouse → mice.", examples: ["two dogs", "three boxes", "five children"] },
      { title: "a / an", text: "Folosim <b>an</b> înaintea cuvintelor care încep cu sunet de vocală, și <b>a</b> în rest.", examples: ["a monkey", "an elephant", "an apple"] }
    ],
    resources: ["bcKids", "starters", "movers", "manuale"]
  },
  {
    id: "clasa4",
    name: "Clasa a IV-a",
    short: "IV",
    level: "A1",
    color: "#4db6ac",
    mascot: "🐢",
    intro: "Rutina zilnică, ora, orașul și Present Simple. Învățăm să povestim despre ziua noastră.",
    topics: [
      { title: "Rutina zilnică", icon: "⏰", words: [
        ["get up", "a se trezi", "🛌"], ["have breakfast", "a lua micul dejun", "🥣"], ["brush teeth", "a se spăla pe dinți", "🪥"],
        ["go to school", "a merge la școală", "🏫"], ["do homework", "a face temele", "📝"], ["go to bed", "a merge la culcare", "😴"]
      ]},
      { title: "Orașul", icon: "🏙️", words: [
        ["park", "parc", "🌳"], ["hospital", "spital", "🏥"], ["shop", "magazin", "🏪"], ["library", "bibliotecă", "📚"],
        ["bank", "bancă", "🏦"], ["cinema", "cinematograf", "🎬"], ["station", "gară", "🚉"], ["street", "stradă", "🛣️"]
      ]},
      { title: "Meserii", icon: "👩‍⚕️", words: [
        ["doctor", "doctor", "🧑‍⚕️"], ["teacher", "profesor", "🧑‍🏫"], ["farmer", "fermier", "🧑‍🌾"], ["cook", "bucătar", "🧑‍🍳"],
        ["pilot", "pilot", "🧑‍✈️"], ["firefighter", "pompier", "🧑‍🚒"], ["police officer", "polițist", "👮"]
      ]},
      { title: "Anotimpuri și luni", icon: "🍂", words: [
        ["spring", "primăvară", "🌸"], ["summer", "vară", "🏖️"], ["autumn", "toamnă", "🍂"], ["winter", "iarnă", "⛄"],
        ["January", "ianuarie", "🎆"], ["May", "mai", "🌷"], ["September", "septembrie", "🎒"], ["December", "decembrie", "🎄"]
      ]}
    ],
    phrases: [
      ["What time is it?", "Cât e ceasul?"], ["It's seven o'clock.", "Este ora șapte."], ["It's half past eight.", "Este opt și jumătate."],
      ["I get up at seven.", "Mă trezesc la ora șapte."], ["Where is the library?", "Unde este biblioteca?"], ["Go straight on and turn left.", "Mergi drept înainte și fă la stânga."], ["When is your birthday?", "Când e ziua ta?"]
    ],
    grammar: [
      { title: "Present Simple", text: "Pentru obiceiuri și lucruri care se întâmplă des. La <b>he/she/it</b> adăugăm <b>-s</b> la verb. Negativ: <b>don't / doesn't</b> + verb. Întrebare: <b>Do / Does</b> ... ?", examples: ["I play football on Saturdays.", "She gets up at seven.", "Does he like Maths? – Yes, he does."] },
      { title: "Adverbe de frecvență", text: "<b>always</b> (mereu), <b>usually</b> (de obicei), <b>sometimes</b> (uneori), <b>never</b> (niciodată). Stau înaintea verbului, dar după <b>to be</b>.", examples: ["I always brush my teeth.", "He is never late."] },
      { title: "Prepoziții de timp", text: "<b>at</b> + oră, <b>on</b> + zi, <b>in</b> + lună / anotimp.", examples: ["at 8 o'clock", "on Friday", "in summer"] }
    ],
    resources: ["bcKids", "movers", "manuale", "bbcBitesize"]
  },
  {
    id: "clasa5",
    name: "Clasa a V-a",
    short: "V",
    level: "A1+",
    color: "#4fc3f7",
    mascot: "🦊",
    intro: "Hobby-uri, sporturi, descrieri de persoane și Present Continuous. Comparăm cele două timpuri prezente.",
    topics: [
      { title: "Hobby-uri și sporturi", icon: "🎮", words: [
        ["reading", "cititul", "📖"], ["swimming", "înotul", "🏊"], ["cycling", "mersul pe bicicletă", "🚴"], ["painting", "pictura", "🖌️"],
        ["playing chess", "jocul de șah", "♟️"], ["dancing", "dansul", "💃"], ["skateboarding", "skateboarding", "🛹"], ["gaming", "jocurile video", "🎮"]
      ]},
      { title: "Aspect fizic", icon: "🧑", words: [
        ["tall", "înalt", "📏"], ["short", "scund", "🤏"], ["curly hair", "păr creț", "👩‍🦱"], ["straight hair", "păr drept", "💇"],
        ["blond", "blond", "👱"], ["glasses", "ochelari", "👓"], ["beard", "barbă", "🧔"]
      ]},
      { title: "Personalitate", icon: "💭", words: [
        ["friendly", "prietenos", "🤝"], ["funny", "amuzant", "😂"], ["shy", "timid", "🙈"], ["clever", "deștept", "🧠"],
        ["lazy", "leneș", "🦥"], ["brave", "curajos", "🦸"], ["kind", "amabil", "💖"]
      ]},
      { title: "Tehnologie", icon: "💻", words: [
        ["computer", "calculator", "💻"], ["mobile phone", "telefon mobil", "📱"], ["tablet", "tabletă", "📲"], ["headphones", "căști", "🎧"],
        ["camera", "aparat foto", "📷"], ["keyboard", "tastatură", "⌨️"]
      ]}
    ],
    phrases: [
      ["What do you do in your free time?", "Ce faci în timpul liber?"], ["I'm really into music.", "Sunt pasionat de muzică."], ["What does she look like?", "Cum arată ea?"],
      ["She's tall with long hair.", "E înaltă, cu părul lung."], ["What are you doing?", "Ce faci (acum)?"], ["I'm doing my homework.", "Îmi fac temele."], ["That sounds great!", "Sună grozav!"]
    ],
    grammar: [
      { title: "Present Continuous", text: "Pentru acțiuni care au loc <b>acum</b>: <b>am/is/are + verb-ing</b>.", examples: ["I am reading a book now.", "They are playing football.", "Is it raining? – Yes, it is."] },
      { title: "Present Simple vs Continuous", text: "Simple = obiceiuri (<i>every day, usually</i>). Continuous = acum (<i>now, at the moment, look!</i>).", examples: ["I usually walk to school, but today I'm going by bus."] },
      { title: "Adjective posesive", text: "<b>my, your, his, her, its, our, their</b>.", examples: ["This is her bike.", "Their house is big."] }
    ],
    resources: ["bcKids", "movers", "flyers", "manuale"]
  },
  {
    id: "clasa6",
    name: "Clasa a VI-a",
    short: "VI",
    level: "A2",
    color: "#7986cb",
    mascot: "🦉",
    intro: "Trecutul! Povești, vacanțe, natura și Past Simple. Comparăm lucruri cu adjective.",
    topics: [
      { title: "Vacanțe și călătorii", icon: "✈️", words: [
        ["holiday", "vacanță", "🏝️"], ["suitcase", "valiză", "🧳"], ["passport", "pașaport", "🛂"], ["ticket", "bilet", "🎫"],
        ["beach", "plajă", "🏖️"], ["mountains", "munți", "🏔️"], ["tent", "cort", "⛺"], ["map", "hartă", "🗺️"]
      ]},
      { title: "Natura", icon: "🌲", words: [
        ["forest", "pădure", "🌲"], ["river", "râu", "🏞️"], ["lake", "lac", "💧"], ["island", "insulă", "🏝️"],
        ["desert", "deșert", "🏜️"], ["volcano", "vulcan", "🌋"], ["waterfall", "cascadă", "💦"]
      ]},
      { title: "Verbe neregulate", icon: "🔁", words: [
        ["go – went", "a merge – a mers", "🚶"], ["see – saw", "a vedea – a văzut", "👀"], ["eat – ate", "a mânca – a mâncat", "🍽️"],
        ["buy – bought", "a cumpăra – a cumpărat", "🛍️"], ["have – had", "a avea – a avut", "🎁"], ["write – wrote", "a scrie – a scris", "✍️"], ["swim – swam", "a înota – a înotat", "🏊"]
      ]},
      { title: "Sănătate", icon: "🩺", words: [
        ["headache", "durere de cap", "🤕"], ["cold", "răceală", "🤧"], ["fever", "febră", "🌡️"], ["stomachache", "durere de burtă", "😣"],
        ["medicine", "medicament", "💊"], ["dentist", "dentist", "🦷"]
      ]}
    ],
    phrases: [
      ["Where did you go on holiday?", "Unde ai fost în vacanță?"], ["I went to the seaside.", "Am fost la mare."], ["Did you have a good time?", "Te-ai distrat?"],
      ["What's the matter?", "Ce s-a întâmplat? / Ce ai?"], ["I've got a headache.", "Mă doare capul."], ["You should see a doctor.", "Ar trebui să mergi la doctor."], ["It was amazing!", "A fost uimitor!"]
    ],
    grammar: [
      { title: "Past Simple", text: "Pentru acțiuni terminate în trecut. Verbe regulate: <b>-ed</b> (play → played). Verbe neregulate se învață (go → went). Negativ: <b>didn't + verb</b>. Întrebare: <b>Did ... + verb?</b>", examples: ["I visited my grandparents yesterday.", "We didn't go to school.", "Did you see the film?"] },
      { title: "Comparativ și superlativ", text: "Adjective scurte: <b>-er / the -est</b> (tall → taller → the tallest). Lungi: <b>more / the most</b>. Neregulate: good → better → the best; bad → worse → the worst.", examples: ["An elephant is bigger than a dog.", "This is the most beautiful lake."] },
      { title: "should / shouldn't", text: "Pentru sfaturi.", examples: ["You should drink water.", "You shouldn't eat too many sweets."] }
    ],
    resources: ["bcTeens", "flyers", "ket", "manuale"]
  },
  {
    id: "clasa7",
    name: "Clasa a VII-a",
    short: "VII",
    level: "A2+",
    color: "#ba68c8",
    mascot: "🐬",
    intro: "Viitorul, planurile, mediul înconjurător și Present Perfect. Exprimăm opinii.",
    topics: [
      { title: "Mediul înconjurător", icon: "🌍", words: [
        ["pollution", "poluare", "🏭"], ["recycle", "a recicla", "♻️"], ["rubbish", "gunoi", "🗑️"], ["climate change", "schimbări climatice", "🌡️"],
        ["save energy", "a economisi energie", "💡"], ["endangered", "pe cale de dispariție", "🐼"], ["plastic", "plastic", "🧴"]
      ]},
      { title: "Media și internet", icon: "🌐", words: [
        ["website", "site", "🌐"], ["download", "a descărca", "⬇️"], ["password", "parolă", "🔑"], ["social media", "rețele sociale", "📱"],
        ["news", "știri", "📰"], ["advert", "reclamă", "📺"], ["podcast", "podcast", "🎙️"]
      ]},
      { title: "Sentimente și relații", icon: "💬", words: [
        ["proud", "mândru", "🏅"], ["jealous", "gelos", "😒"], ["embarrassed", "jenat", "😳"], ["worried", "îngrijorat", "😟"],
        ["excited", "entuziasmat", "🤩"], ["disappointed", "dezamăgit", "😞"], ["get on with", "a se înțelege cu", "🤝"]
      ]},
      { title: "Mâncare și gătit", icon: "🍳", words: [
        ["boil", "a fierbe", "♨️"], ["fry", "a prăji", "🍳"], ["bake", "a coace", "🥖"], ["slice", "a tăia felii", "🔪"],
        ["recipe", "rețetă", "📜"], ["ingredients", "ingrediente", "🧂"], ["delicious", "delicios", "😋"]
      ]}
    ],
    phrases: [
      ["What are you going to do this weekend?", "Ce ai de gând să faci weekendul ăsta?"], ["I think it will rain.", "Cred că va ploua."], ["Have you ever been to London?", "Ai fost vreodată la Londra?"],
      ["In my opinion, ...", "După părerea mea, ..."], ["I agree with you.", "Sunt de acord cu tine."], ["I'm not sure about that.", "Nu sunt sigur de asta."], ["We should recycle more.", "Ar trebui să reciclăm mai mult."]
    ],
    grammar: [
      { title: "Viitorul: will vs going to", text: "<b>will</b> = predicții, decizii pe loc, promisiuni. <b>be going to</b> = planuri și intenții deja hotărâte.", examples: ["I'll help you with that bag.", "I'm going to visit my aunt on Saturday."] },
      { title: "Present Perfect", text: "<b>have/has + participiu (V3)</b>. Legătură între trecut și prezent; experiențe de viață (<i>ever, never, already, yet, just</i>).", examples: ["I have never eaten sushi.", "She has already finished her homework.", "Have you seen this film yet?"] },
      { title: "Must / have to / mustn't", text: "<b>must</b> / <b>have to</b> = obligație. <b>mustn't</b> = interdicție. <b>don't have to</b> = nu e necesar.", examples: ["You mustn't use your phone in class.", "We don't have to wear a uniform."] }
    ],
    resources: ["bcTeens", "ket", "bbcBitesize", "manuale"]
  },
  {
    id: "clasa8",
    name: "Clasa a VIII-a",
    short: "VIII",
    level: "A2+ / B1",
    color: "#f06292",
    mascot: "🦅",
    intro: "Pregătire pentru liceu: condiționale, diateza pasivă, vorbirea indirectă și vocabular pentru eseuri.",
    topics: [
      { title: "Educație și cariere", icon: "🎓", words: [
        ["career", "carieră", "💼"], ["skills", "abilități", "🛠️"], ["degree", "diplomă universitară", "🎓"], ["apply for", "a aplica pentru", "📝"],
        ["interview", "interviu", "🗣️"], ["salary", "salariu", "💰"], ["volunteer", "voluntar / a face voluntariat", "🙋"]
      ]},
      { title: "Știință și invenții", icon: "🔬", words: [
        ["invent", "a inventa", "💡"], ["discover", "a descoperi", "🔭"], ["experiment", "experiment", "🧪"], ["research", "cercetare", "📊"],
        ["robot", "robot", "🤖"], ["space", "spațiu cosmic", "🚀"], ["device", "dispozitiv", "📟"]
      ]},
      { title: "Cuvinte de legătură", icon: "🔗", words: [
        ["however", "totuși", "↔️"], ["although", "deși", "🤔"], ["therefore", "prin urmare", "➡️"], ["moreover", "în plus", "➕"],
        ["on the other hand", "pe de altă parte", "⚖️"], ["in conclusion", "în concluzie", "🏁"], ["for example", "de exemplu", "📌"]
      ]},
      { title: "Phrasal verbs", icon: "🧩", words: [
        ["give up", "a renunța", "🏳️"], ["look after", "a avea grijă de", "🤲"], ["find out", "a afla", "🔍"], ["turn on", "a porni", "🔛"],
        ["put off", "a amâna", "⏳"], ["look forward to", "a aștepta cu nerăbdare", "🤩"], ["take part in", "a participa la", "🙌"]
      ]}
    ],
    phrases: [
      ["If I were you, I would ...", "Dacă aș fi în locul tău, aș ..."], ["What would you do if ...?", "Ce ai face dacă ...?"], ["It is said that ...", "Se spune că ..."],
      ["I'm looking forward to hearing from you.", "Aștept cu nerăbdare răspunsul tău."], ["Could you explain that again?", "Ai putea explica din nou?"], ["The main advantage is ...", "Principalul avantaj este ..."], ["To sum up, ...", "Pe scurt / În concluzie, ..."]
    ],
    grammar: [
      { title: "Condiționale (0, 1, 2)", text: "<b>0</b>: adevăruri generale (If + prezent, prezent). <b>1</b>: posibil în viitor (If + prezent, will + verb). <b>2</b>: ipotetic (If + trecut, would + verb).", examples: ["If you heat ice, it melts.", "If it rains, we will stay home.", "If I had a million euros, I would travel the world."] },
      { title: "Diateza pasivă", text: "<b>be + participiu (V3)</b>. Accentul cade pe acțiune, nu pe cine o face.", examples: ["English is spoken all over the world.", "The telephone was invented by Bell."] },
      { title: "Vorbirea indirectă", text: "Când relatăm ce a spus cineva, timpul verbului „face un pas înapoi”: am/is → was, will → would, can → could.", examples: ["\"I am tired.\" → She said (that) she was tired.", "\"I will call you.\" → He said he would call me."] }
    ],
    resources: ["bcTeens", "ket", "pet", "manuale"]
  }
];

// Întrebări de gramatică pentru quiz (pe lângă cele generate automat din vocabular)
const GRAMMAR_QUIZ = {
  pregatitoare: [
    { q: "What is it? – It's ___ cat.", options: ["a", "an", "the two"], answer: 0 },
    { q: "Cum spui „Bună!”?", options: ["Hello!", "Goodbye!", "Thank you!"], answer: 0 }
  ],
  clasa1: [
    { q: "I ___ bananas. 🍌😋", options: ["like", "likes", "liking"], answer: 0 },
    { q: "___ is my father.", options: ["This", "These", "Are"], answer: 0 }
  ],
  pregatitoare: [
    { q: "I ___ got a dog.", options: ["have", "has", "am"], answer: 0 },
    { q: "Fish ___ fly.", options: ["can't", "can", "is"], answer: 0 },
    { q: "The cat is ___ the bed. (sub)", options: ["under", "on", "in"], answer: 0 }
  ],
  clasa3: [
    { q: "She ___ my friend.", options: ["is", "am", "are"], answer: 0 },
    { q: "They ___ in the park.", options: ["are", "is", "am"], answer: 0 },
    { q: "___ elephant", options: ["an", "a", "—"], answer: 0 },
    { q: "Pluralul lui „child” este:", options: ["children", "childs", "childes"], answer: 0 }
  ],
  clasa4: [
    { q: "She ___ up at seven.", options: ["gets", "get", "getting"], answer: 0 },
    { q: "___ he like Maths?", options: ["Does", "Do", "Is"], answer: 0 },
    { q: "I play football ___ Saturday.", options: ["on", "in", "at"], answer: 0 },
    { q: "School starts ___ 8 o'clock.", options: ["at", "on", "in"], answer: 0 }
  ],
  clasa5: [
    { q: "Look! It ___ .", options: ["is raining", "rains", "rain"], answer: 0 },
    { q: "I usually ___ to school.", options: ["walk", "am walking", "walking"], answer: 0 },
    { q: "This is Maria and that is ___ bike.", options: ["her", "his", "their"], answer: 0 },
    { q: "What ___ you doing now?", options: ["are", "do", "is"], answer: 0 }
  ],
  clasa6: [
    { q: "Yesterday I ___ to the cinema.", options: ["went", "go", "goed"], answer: 0 },
    { q: "___ you see the film?", options: ["Did", "Do", "Was"], answer: 0 },
    { q: "An elephant is ___ than a dog.", options: ["bigger", "more big", "biggest"], answer: 0 },
    { q: "This is the ___ day of my life!", options: ["best", "goodest", "better"], answer: 0 },
    { q: "You ___ see a doctor.", options: ["should", "shoulds", "should to"], answer: 0 }
  ],
  clasa7: [
    { q: "Have you ever ___ to London?", options: ["been", "went", "go"], answer: 0 },
    { q: "Look at those clouds! It ___ rain.", options: ["is going to", "goes to", "will to"], answer: 0 },
    { q: "She has ___ finished her homework.", options: ["already", "yet", "ever"], answer: 0 },
    { q: "You ___ use your phone during the test. (interdicție)", options: ["mustn't", "don't have to", "must"], answer: 0 },
    { q: "The phone is ringing. – I ___ answer it!", options: ["'ll", "'m going", "am"], answer: 0 }
  ],
  clasa8: [
    { q: "If it rains, we ___ at home.", options: ["will stay", "would stay", "stayed"], answer: 0 },
    { q: "If I ___ rich, I would buy a boat.", options: ["were", "am", "will be"], answer: 0 },
    { q: "English ___ all over the world.", options: ["is spoken", "speaks", "is speaking"], answer: 0 },
    { q: "\"I am tired.\" → She said she ___ tired.", options: ["was", "is", "will be"], answer: 0 },
    { q: "I'm looking forward to ___ you.", options: ["seeing", "see", "saw"], answer: 0 },
    { q: "It was raining. ___, we went for a walk.", options: ["However", "Therefore", "Because"], answer: 0 }
  ]
};

// Lecții după manual: ilustrații originale (generate cu tools/ilustratii.py) + audio + zone pe imagine pentru jocul „Find it!”.
// Zonele sunt dreptunghiuri în procente din imagine: [x1, y1, x2, y2].
const BOOK_LESSONS = {
  pregatitoare: [
    {
      id: "u4-l1",
      unit: 4, lesson: 1,
      title: "Dressing up",
      ro: "Ne costumăm",
      pages: "pag. 34–35",
      image: "assets/lectii/engleza-u4-l1/scena.svg",
      phrase: ["Where's my T-shirt?", "Unde e tricoul meu?"],
      // Piste citite de vocea browserului. Textele sunt scrise pentru aplicație (nu sunt din manual).
      // w = indexul cuvântului de evidențiat pe imagine
      tracks: [
        { title: "Listen, point, and repeat.", ro: "Ascultă, arată cu degetul și repetă.", repeat: true,
          lines: [{ en: "T-shirt", ro: "tricou", w: 0 }, { en: "skirt", ro: "fustă", w: 1 }, { en: "shoe", ro: "pantof", w: 2 },
                  { en: "hat", ro: "pălărie", w: 3 }, { en: "jumper", ro: "pulover", w: 4 }, { en: "sock", ro: "șosetă", w: 5 }] },
        { title: "Chant: Where's my hat?", ro: "Cântecel – ascultă, apoi spune-l și tu.", rate: 0.95, gap: 250,
          lines: [{ en: "Where's my T-shirt? Where's my hat?", w: 3 }, { en: "Where's my jumper? Where's my cat?", w: 4 },
                  { en: "Skirt and shoe, sock and hat,", w: 5 }, { en: "Dressing up, and that is that!" }] },
        { title: "Listen and repeat: Where's my ...?", ro: "Întrebări de repetat.", repeat: true,
          lines: [{ en: "Where's my T-shirt?", ro: "Unde e tricoul meu?", w: 0 }, { en: "Where's my skirt?", ro: "Unde e fusta mea?", w: 1 },
                  { en: "Where's my hat?", ro: "Unde e pălăria mea?", w: 3 }, { en: "Where's my sock?", ro: "Unde e șoseta mea?", w: 5 }] }
      ],
      words: [
        { en: "T-shirt", ro: "tricou", emo: "👕", zones: [[17.1, 40.9, 32.9, 60.7], [41.3, 41.9, 52.1, 54]] },
        { en: "skirt", ro: "fustă", emo: "👗", zones: [[40.4, 54.3, 52.9, 70.3]] },
        { en: "shoe", ro: "pantof", emo: "👠", zones: [[43, 79.5, 50.6, 85.5], [33, 90, 39.8, 96.5], [20.2, 78.6, 30, 84]] },
        { en: "hat", ro: "pălărie", emo: "👒", zones: [[56, 70, 70.8, 86.5]] },
        { en: "jumper", ro: "pulover", emo: "🧶", zones: [[71.8, 79.5, 89.8, 96]] },
        { en: "sock", ro: "șosetă", emo: "🧦", zones: [[91.4, 82.6, 98.2, 97], [76.8, 48, 81.4, 61]] }
      ],
      extra: [["dressing up", "a se costuma / a se îmbrăca în haine de joacă", "🎭"], ["having fun", "a se distra", "🎉"]]
    }
    ,{
      id: "u4-l2",
      unit: 4, lesson: 2,
      title: "The red socks",
      ro: "Șosetele roșii (poveste)",
      pages: "pag. 36",
      image: "assets/lectii/engleza-u4-l2/pagina.svg",
      phrase: ["Be careful!", "Ai grijă!"],
      phrases: [["Be careful!", "Ai grijă!"], ["Here you are.", "Poftim. / Ia de aici."], ["One red sock.", "O șosetă roșie."], ["Two red socks.", "Două șosete roșii."]],
      // descrieri simple ale imaginilor (scrise pentru aplicație, nu textul din manual)
      story: [
        { img: "assets/lectii/engleza-u4-l2/cadre/1.svg", en: "The cat is sleeping. The mice are scared.", ro: "Pisica doarme. Șoriceii sunt speriați." },
        { img: "assets/lectii/engleza-u4-l2/cadre/2.svg", en: "A mouse climbs up the drawers.", ro: "Un șoricel se cațără pe sertare." },
        { img: "assets/lectii/engleza-u4-l2/cadre/3.svg", en: "The mice find red socks.", ro: "Șoriceii găsesc șosete roșii." },
        { img: "assets/lectii/engleza-u4-l2/cadre/4.svg", en: "One red sock is walking! The cat opens one eye.", ro: "O șosetă roșie merge! Pisica deschide un ochi." },
        { img: "assets/lectii/engleza-u4-l2/cadre/5.svg", en: "Two red socks! The cat is surprised.", ro: "Două șosete roșii! Pisica e mirată." },
        { img: "assets/lectii/engleza-u4-l2/cadre/6.svg", en: "The mice are safe in their house.", ro: "Șoriceii sunt în siguranță în căsuța lor." }
      ],
      actOut: "Jucați povestea! Unul e pisica, doi sunt șoriceii. Spuneți „Be careful!” când pisica se uită și „Here you are.” când dați șoseta.",
      tracks: [
        { title: "Listen to the story.", ro: "Ascultă povestea – cadrele se schimbă singure.", frames: true, gap: 900,
          lines: [{ en: "The cat is sleeping. The mice are scared.", ro: "Pisica doarme. Șoriceii sunt speriați.", frame: 0 },
                  { en: "A mouse climbs up the drawers.", ro: "Un șoricel se cațără pe sertare.", frame: 1 },
                  { en: "The mice find red socks.", ro: "Șoriceii găsesc șosete roșii.", frame: 2 },
                  { en: "One red sock is walking! The cat opens one eye.", ro: "O șosetă roșie merge! Pisica deschide un ochi.", frame: 3 },
                  { en: "Two red socks! The cat is surprised.", ro: "Două șosete roșii! Pisica e mirată.", frame: 4 },
                  { en: "The mice are safe in their house.", ro: "Șoriceii sunt în siguranță în căsuța lor.", frame: 5 }] },
        { title: "Listen and repeat.", ro: "Ascultă și repetă expresiile.", repeat: true,
          lines: [{ en: "Be careful!", ro: "Ai grijă!" }, { en: "Here you are.", ro: "Poftim." },
                  { en: "One red sock.", ro: "O șosetă roșie." }, { en: "Two red socks.", ro: "Două șosete roșii." }] },
        { title: "Chant: One red sock", ro: "Cântecel – ascultă, apoi spune-l și tu.", rate: 0.95, gap: 250,
          lines: ["One red sock, two red socks,", "Walking, walking, tick-tock-tock.", "Be careful, little mouse!", "Here you are! Run to the house!"] }
      ],
      words: [],
      extra: [["sock", "șosetă", "🧦"], ["red", "roșu", "🔴"], ["cat", "pisică", "🐱"], ["mouse / mice", "șoarece / șoareci", "🐭"]]
    },
    // ---- Lecții noi EduFun (desene și texte proprii, același format) ----
    {
      id: "u5-l1",
      unit: 5, lesson: 1,
      title: "My toys",
      ro: "Jucăriile mele",
      pages: "lecție EduFun",
      image: "assets/lectii/engleza-u5-l1/scena.svg",
      phrase: ["What's this? It's a ball.", "Ce este asta? Este o minge."],
      tracks: [
        { title: "Listen, point, and repeat.", ro: "Ascultă, arată cu degetul și repetă.", repeat: true,
          lines: [{ en: "ball", ro: "minge", w: 0 }, { en: "doll", ro: "păpușă", w: 1 }, { en: "teddy bear", ro: "ursuleț", w: 2 },
                  { en: "car", ro: "mașinuță", w: 3 }, { en: "kite", ro: "zmeu", w: 4 }, { en: "plane", ro: "avion", w: 5 },
                  { en: "balloon", ro: "balon", w: 6 }, { en: "box", ro: "cutie", w: 7 }] },
        { title: "Chant: What's this?", ro: "Cântecel – ascultă, apoi spune-l și tu.", rate: 0.95, gap: 250,
          lines: [{ en: "What's this? It's a ball!", w: 0 }, { en: "What's this? It's a doll!", w: 1 },
                  { en: "Teddy bear and kite and car,", w: 2 }, { en: "Toys, toys, here we are!", w: 7 }] },
        { title: "Listen and repeat: What's this?", ro: "Întrebare și răspuns, de repetat.", repeat: true,
          lines: [{ en: "What's this? It's a kite.", ro: "Ce e asta? E un zmeu.", w: 4 }, { en: "What's this? It's a plane.", ro: "Ce e asta? E un avion.", w: 5 },
                  { en: "What's this? It's a car.", ro: "Ce e asta? E o mașinuță.", w: 3 }, { en: "What's this? It's a balloon.", ro: "Ce e asta? E un balon.", w: 6 }] }
      ],
      words: [
        { en: "ball", ro: "minge", emo: "⚽", zones: [[42.5, 77.1, 50.8, 91.4]] },
        { en: "doll", ro: "păpușă", emo: "🪆", zones: [[23.2, 52.3, 31.8, 78.3]] },
        { en: "teddy bear", ro: "ursuleț", emo: "🧸", zones: [[54, 23.7, 62.7, 42.3]] },
        { en: "car", ro: "mașinuță", emo: "🚗", zones: [[58.2, 84.3, 70.7, 95.1]] },
        { en: "kite", ro: "zmeu", emo: "🪁", zones: [[11.7, 12.9, 21.7, 35.7]] },
        { en: "plane", ro: "avion", emo: "✈️", zones: [[38.2, 35.1, 51, 46]] },
        { en: "balloon", ro: "balon", emo: "🎈", zones: [[82.2, 29.3, 91.2, 48.9]] },
        { en: "box", ro: "cutie", emo: "📦", zones: [[76, 66.9, 97.5, 93.1]] }
      ],
      extra: [["toys", "jucării", "🧸"], ["cat", "pisică", "🐱"]]
    },
    {
      id: "u5-l2",
      unit: 5, lesson: 2,
      title: "The ball",
      ro: "Mingea (poveste)",
      pages: "lecție EduFun",
      image: "assets/lectii/engleza-u5-l2/pagina.svg",
      phrase: ["Here you are!", "Poftim!"],
      phrases: [["Catch!", "Prinde!"], ["Oh no!", "Oh, nu!"], ["Be quiet!", "Liniște!"], ["Here you are!", "Poftim!"], ["Thank you!", "Mulțumesc!"], ["Let's play!", "Hai să ne jucăm!"]],
      story: [
        { img: "assets/lectii/engleza-u5-l2/cadre/1.svg", en: "The mice are playing with a ball. Catch!", ro: "Șoriceii se joacă cu o minge. Prinde!" },
        { img: "assets/lectii/engleza-u5-l2/cadre/2.svg", en: "Oh no! The ball is rolling to the cat.", ro: "Oh, nu! Mingea se rostogolește spre pisică." },
        { img: "assets/lectii/engleza-u5-l2/cadre/3.svg", en: "The cat is sleeping. Be quiet!", ro: "Pisica doarme. Liniște!" },
        { img: "assets/lectii/engleza-u5-l2/cadre/4.svg", en: "The cat opens her eyes. She sees the ball.", ro: "Pisica deschide ochii. Vede mingea." },
        { img: "assets/lectii/engleza-u5-l2/cadre/5.svg", en: "The cat pushes the ball. Here you are!", ro: "Pisica împinge mingea. Poftim!" },
        { img: "assets/lectii/engleza-u5-l2/cadre/6.svg", en: "Thank you! Let's play!", ro: "Mulțumim! Hai să ne jucăm!" }
      ],
      actOut: "Jucați povestea cu o minge adevărată! Unul e pisica, doi sunt șoriceii. Spuneți „Catch!”, „Be quiet!”, „Here you are!” și „Thank you!”.",
      tracks: [
        { title: "Listen to the story.", ro: "Ascultă povestea – cadrele se schimbă singure.", frames: true, gap: 900,
          lines: [{ en: "The mice are playing with a ball. Catch!", ro: "Șoriceii se joacă cu o minge. Prinde!", frame: 0 },
                  { en: "Oh no! The ball is rolling to the cat.", ro: "Oh, nu! Mingea se rostogolește spre pisică.", frame: 1 },
                  { en: "The cat is sleeping. Be quiet!", ro: "Pisica doarme. Liniște!", frame: 2 },
                  { en: "The cat opens her eyes. She sees the ball.", ro: "Pisica deschide ochii. Vede mingea.", frame: 3 },
                  { en: "The cat pushes the ball. Here you are!", ro: "Pisica împinge mingea. Poftim!", frame: 4 },
                  { en: "Thank you! Let's play!", ro: "Mulțumim! Hai să ne jucăm!", frame: 5 }] },
        { title: "Listen and repeat.", ro: "Ascultă și repetă expresiile.", repeat: true,
          lines: [{ en: "Catch!", ro: "Prinde!" }, { en: "Be quiet!", ro: "Liniște!" }, { en: "Here you are!", ro: "Poftim!" },
                  { en: "Thank you!", ro: "Mulțumesc!" }, { en: "Let's play!", ro: "Hai să ne jucăm!" }] },
        { title: "Chant: Roll the ball", ro: "Cântecel – ascultă, apoi spune-l și tu.", rate: 0.95, gap: 250,
          lines: ["Roll, roll, roll the ball,", "Don't wake up the cat at all!", "Here you are! Thank you, friend!", "Let's play together till the end!"] }
      ],
      words: [],
      extra: [["ball", "minge", "⚽"], ["cat", "pisică", "🐱"], ["mouse / mice", "șoarece / șoareci", "🐭"], ["play", "a se juca", "🎲"]]
    }
  ]
};

SUBJECTS.push({
  id: "engleza",
  name: "Engleză",
  icon: "🇬🇧",
  speakLang: "en-GB",
  tagline: "Cuvinte noi, expresii, gramatică pe înțeles și quiz-uri distractive.",
  hero: "Hello! Hai să învățăm engleză!",
  tabs: [["book", "📘 Lecții"], ["cards", "📚 Vocabular"], ["phrases", "💬 Expresii"], ["lessons", "🧠 Gramatică"], ["quiz", "🎯 Quiz"], ["resources", "🔗 Resurse"]],
  cardHint: "Apasă pe un cartonaș ca să vezi traducerea. Apasă 🔊 ca să auzi cuvântul.",
  cardQuiz: "both",
  grades: GRADES.map(g => ({
    id: g.id,
    level: "Nivel " + g.level,
    intro: g.intro,
    topics: g.topics.map(t => ({ title: t.title, icon: t.icon, cards: t.words })),
    phrases: g.phrases,
    lessons: g.grammar,
    quiz: GRAMMAR_QUIZ[g.id] || [],
    resources: g.resources,
    book: BOOK_LESSONS[g.id] || []
  }))
});
