// Registrul materiilor (fiecare fișier din js/data/ adaugă o materie aici)
// și resursele externe comune, referite prin cheie din fiecare clasă.
const SUBJECTS = [];

const RESOURCES = {
  // Engleză
  bcKids: { name: "British Council – LearnEnglish Kids", url: "https://learnenglishkids.britishcouncil.org/", desc: "Cântece, povești, jocuri și fișe gratuite pentru copii." },
  bcTeens: { name: "British Council – LearnEnglish Teens", url: "https://learnenglishteens.britishcouncil.org/", desc: "Gramatică, vocabular și lecturi pentru 13–17 ani." },
  starters: { name: "Cambridge Pre A1 Starters", url: "https://www.cambridgeenglish.org/exams-and-tests/starters/", desc: "Exemple de teste și lista de cuvinte pentru nivelul Starters." },
  movers: { name: "Cambridge A1 Movers", url: "https://www.cambridgeenglish.org/exams-and-tests/movers/", desc: "Exemple de teste și lista de cuvinte pentru nivelul Movers." },
  flyers: { name: "Cambridge A2 Flyers", url: "https://www.cambridgeenglish.org/exams-and-tests/flyers/", desc: "Exemple de teste pentru nivelul Flyers." },
  ket: { name: "Cambridge A2 Key for Schools", url: "https://www.cambridgeenglish.org/exams-and-tests/key-for-schools/", desc: "Teste de exersare pentru nivelul A2 (KET)." },
  pet: { name: "Cambridge B1 Preliminary for Schools", url: "https://www.cambridgeenglish.org/exams-and-tests/preliminary-for-schools/", desc: "Teste de exersare pentru nivelul B1 (PET)." },
  superSimple: { name: "Super Simple Songs (YouTube)", url: "https://www.youtube.com/@SuperSimpleSongs", desc: "Cântece simple pentru cei mici: culori, numere, rutine." },
  bbcBitesize: { name: "BBC Learning English", url: "https://www.bbc.co.uk/learningenglish/", desc: "Lecții scurte de gramatică, vocabular și pronunție." },

  // Comune
  manuale: { name: "Manuale digitale (manuale.edu.ro)", url: "https://www.manuale.edu.ro/", desc: "Manualele școlare aprobate de Ministerul Educației, în format digital." },
  didactic: { name: "Didactic.ro", url: "https://www.didactic.ro/", desc: "Fișe de lucru, teste și materiale făcute de profesori din România." },
  subiecte: { name: "Subiecte Evaluarea Națională (subiecte.edu.ro)", url: "https://subiecte.edu.ro/", desc: "Subiecte și bareme oficiale din anii trecuți – pentru clasa a VIII-a." },

  // Matematică
  khanMath: { name: "Khan Academy – Matematică", url: "https://www.khanacademy.org/math", desc: "Lecții video și exerciții gratuite, pe niveluri (în engleză)." },
  mathPlayground: { name: "Math Playground", url: "https://www.mathplayground.com/", desc: "Jocuri de calcul și logică pentru cei mici (în engleză)." },
  geogebra: { name: "GeoGebra", url: "https://www.geogebra.org/", desc: "Desen geometric și grafice de funcții, interactiv (are și interfață în română)." },

  // Limba română
  dex: { name: "DEX online", url: "https://dexonline.ro/", desc: "Dicționarul explicativ al limbii române: sensuri, sinonime, flexiuni." },

  // Științe
  natgeoKids: { name: "National Geographic Kids", url: "https://kids.nationalgeographic.com/", desc: "Animale, natură și spațiu, cu poze spectaculoase (în engleză)." },
  nasaKids: { name: "NASA Space Place", url: "https://spaceplace.nasa.gov/", desc: "Sistemul solar și știința spațiului pentru copii (în engleză)." },
  phet: { name: "PhET – simulări interactive", url: "https://phet.colorado.edu/", desc: "Experimente virtuale de fizică, chimie și biologie (multe traduse în română)." },
  khanBio: { name: "Khan Academy – Biologie", url: "https://www.khanacademy.org/science/biology", desc: "Lecții despre celulă, corpul uman, genetică și ecologie (în engleză)." }
};

// Clasele (nume, culoare, mascotă) – comune tuturor materiilor
const GRADE_META = [
  { id: "pregatitoare", name: "Clasa pregătitoare", short: "P", color: "#ff8a65", mascot: "🐣" },
  { id: "clasa1", name: "Clasa I", short: "I", color: "#ffb74d", mascot: "🐥" },
  { id: "clasa2", name: "Clasa a II-a", short: "II", color: "#fff176", mascot: "🐤" },
  { id: "clasa3", name: "Clasa a III-a", short: "III", color: "#aed581", mascot: "🐸" },
  { id: "clasa4", name: "Clasa a IV-a", short: "IV", color: "#4db6ac", mascot: "🐢" },
  { id: "clasa5", name: "Clasa a V-a", short: "V", color: "#4fc3f7", mascot: "🦊" },
  { id: "clasa6", name: "Clasa a VI-a", short: "VI", color: "#7986cb", mascot: "🦉" },
  { id: "clasa7", name: "Clasa a VII-a", short: "VII", color: "#ba68c8", mascot: "🐬" },
  { id: "clasa8", name: "Clasa a VIII-a", short: "VIII", color: "#f06292", mascot: "🦅" }
];
