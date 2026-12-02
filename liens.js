/* ==================================================================
   LE LAB DE MONSIEUR TOMASI : everything you edit is in this file.
   Open it in a plain-text editor, change what you need, save,
   then upload the whole folder again. index.html never needs editing.
   ================================================================== */

const LAB = { titre: "Le Lab de Monsieur Tomasi", titreEn: "Mr. Tomasi’s Lab" };

// The four levels. Each level has classes 1 to 4 (CE1-1, CE1-2...).
// couleur = the level's judo belt: yellow, orange, green, blue.
const NIVEAUX = [
  { id: "ce1", nom: "CE1", us: "2nd grade", couleur: "#FFD43B", classes: [1, 2, 3, 4] },
  { id: "ce2", nom: "CE2", us: "3rd grade", couleur: "#FF9A3C", classes: [1, 2, 3, 4] },
  { id: "cm1", nom: "CM1", us: "4th grade", couleur: "#4CD964", classes: [1, 2, 3, 4] },
  { id: "cm2", nom: "CM2", us: "5th grade", couleur: "#4C8DFF", classes: [1, 2, 3, 4] }
];
// The Computer Club is the black belt, drawn with a gold edge.
const CLUB = { nom: "Computer Club", nomEn: "Computer Club", couleur: "#E8C26A", ceintureNoire: true };

// International section: these class pages are in English,
// and {langue} in a link becomes "en" for them ("fr" for every other class).
const SECTION_INTERNATIONALE = ["ce1-1", "ce2-1", "cm1-1", "cm2-1"];

// The colored zones that group the tiles on a class page, in this order:
// French name, English name, zone color, and the small symbol next to the heading.
const GROUPES = [
  { fr: "Français et anglais", en: "Languages",           couleur: "#FF4D6D", symbole: "Aa" },
  { fr: "Maths et sciences",   en: "Math and science",    couleur: "#22E5E5", symbole: "π" },
  { fr: "Clavier et code",     en: "Typing and coding",   couleur: "#A06CFF", symbole: "</>" },
  { fr: "Jeux et découvertes", en: "Games and discovery", couleur: "#EEF0FF", symbole: "✦" }
];

// The "Les gestes du pro" section on class pages (computer skills): name, color and symbol.
const SECTION_GESTES = { fr: "Les gestes du pro", en: "Pro moves", couleur: "#F25CFF", symbole: "↖" };

// One line per tile.
//   section : "sites" (outside websites), "gestes" (Les gestes du pro: mouse, keyboard, files)
//             or "exercices" (your other exercises in the jeux folder)
//   groupe  : the French name of one of the GROUPES above (sites only)
//   titre, texte     : name and description in French
//   titreEn, texteEn : name and description in English (for the international section and the English switch)
//   pour    : who sees it: "tous" (all 16 classes), a level ("ce1"), a class ("cm2-1"), or "club"
//   sauf    : (optional) classes or levels that should NOT see it
//   lien    : web address, or "jeux/your-file.html".
//             {niveau} becomes ce1, ce2, cm1 or cm2; {langue} becomes en or fr.
//   icone   : any emoji
// To add something: copy a line, paste it below, and change the text.
const LIENS = [
  // Français et anglais
  { section: "sites", groupe: "Français et anglais", titre: "Lalilo", texte: "Lecture, conjugaison, grammaire, orthographe", icone: "📖",
    lien: "https://student.lalilo.com/#/login", pour: ["tous"], sauf: ["ce1-1", "ce2-1", "cm1-1", "cm2-1"] },
  { section: "sites", groupe: "Français et anglais", titre: "Lalilo", texte: "Lire en anglais", texteEn: "Reading practice", icone: "📖",
    lien: "https://student.lalilo.com/#/login?curriculum=EN", pour: ["ce1-1"] },
  { section: "sites", groupe: "Français et anglais", titre: "L’instit", texte: "Exercices de français et de maths", icone: "🍎",
    lien: "https://www.linstit.com/", pour: ["tous"], sauf: ["ce1-1", "ce2-1", "cm1-1", "cm2-1"] },
  { section: "sites", groupe: "Français et anglais", titre: "Storyline Online", texte: "Des histoires lues en anglais", texteEn: "Picture books read aloud", icone: "🎬",
    lien: "https://storylineonline.net/", pour: ["tous"] },
  { section: "sites", groupe: "Français et anglais", titre: "Topmarks : jeux d’anglais", texte: "Orthographe, grammaire, lecture en anglais",
    titreEn: "Topmarks: English games", texteEn: "Spelling, grammar, reading", icone: "🔤",
    lien: "https://www.topmarks.co.uk/english-games/7-11-years", pour: ["tous"] },

  // Maths et sciences
  { section: "sites", groupe: "Maths et sciences", titre: "Prodigy", texte: "Les maths en jouant", texteEn: "Math through play", icone: "🧙",
    lien: "https://play.prodigygame.com/", pour: ["tous"] },
  { section: "sites", groupe: "Maths et sciences", titre: "Khan Academy", texte: "Maths et bien plus", texteEn: "Math and much more", icone: "📐",
    lien: "https://accounts.khanacademy.org/login?continue=https%3A%2F%2Fwww.khanacademy.org%2F", pour: ["tous"] },
  { section: "sites", groupe: "Maths et sciences", titre: "Calcul@TICE", texte: "S’entraîner au calcul mental", icone: "🧮",
    lien: "https://calculatice.ac-lille.fr/exercices/", pour: ["tous"], sauf: ["ce1-1", "ce2-1", "cm1-1", "cm2-1"] },
  { section: "sites", groupe: "Maths et sciences", titre: "Hit the Button", texte: "Calcul mental en anglais", texteEn: "Quick-fire mental math", icone: "⚡",
    lien: "https://www.topmarks.co.uk/maths-games/hit-the-button", pour: ["ce1-1", "ce2-1", "cm1-1", "cm2-1"] },
  { section: "sites", groupe: "Maths et sciences", titre: "La course aux nombres", texte: "Le concours de calcul mental", icone: "🏁",
    lien: "https://sites.google.com/view/zan-la-course-aux-nombres/{niveau}", pour: ["tous"], sauf: ["ce1-1", "ce2-1", "cm1-1", "cm2-1"] },
  { section: "sites", groupe: "Maths et sciences", titre: "IXL", texte: "S’entraîner", texteEn: "Practice", icone: "🎯",
    lien: "https://www.ixl.com/signin/lyceela", pour: ["cm2-1"] },
  { section: "sites", groupe: "Maths et sciences", titre: "Castor informatique", texte: "Les défis d’informatique", icone: "🦫",
    lien: "https://castor-informatique.fr/", pour: ["cm1-2", "cm1-3", "cm1-4", "cm2-2", "cm2-3", "cm2-4"] },
  // PhET: different simulations for each level
  { section: "sites", groupe: "Maths et sciences", titre: "PhET : faire 10", texte: "Compléter à 10 pour additionner",
    titreEn: "PhET: Make a Ten", texteEn: "Make 10 to add", icone: "🔟",
    lien: "https://phet.colorado.edu/{langue}/simulations/make-a-ten", pour: ["ce1"] },
  { section: "sites", groupe: "Maths et sciences", titre: "PhET : comparer les nombres", texte: "Plus grand, plus petit",
    titreEn: "PhET: Number Compare", texteEn: "Greater or less", icone: "⚖️",
    lien: "https://phet.colorado.edu/{langue}/simulations/number-compare", pour: ["ce1"] },
  { section: "sites", groupe: "Maths et sciences", titre: "PhET : multiplications", texte: "Les tables en jeu",
    titreEn: "PhET: Multiplication", texteEn: "Times tables game", icone: "✖️",
    lien: "https://phet.colorado.edu/{langue}/simulations/arithmetic", pour: ["ce2"] },
  { section: "sites", groupe: "Maths et sciences", titre: "PhET : fractions", texte: "Découvrir les fractions",
    titreEn: "PhET: Fractions", texteEn: "Discover fractions", icone: "🍰",
    lien: "https://phet.colorado.edu/{langue}/simulations/fractions-intro", pour: ["ce2"] },
  { section: "sites", groupe: "Maths et sciences", titre: "PhET : fractions égales", texte: "Les fractions équivalentes",
    titreEn: "PhET: Equal Fractions", texteEn: "Equivalent fractions", icone: "🍰",
    lien: "https://phet.colorado.edu/{langue}/simulations/fractions-equality", pour: ["cm1"] },
  { section: "sites", groupe: "Maths et sciences", titre: "PhET : multiplier", texte: "La multiplication en rectangles",
    titreEn: "PhET: Multiply", texteEn: "Multiplication with rectangles", icone: "🟦",
    lien: "https://phet.colorado.edu/{langue}/simulations/area-model-multiplication", pour: ["cm1"] },
  { section: "sites", groupe: "Maths et sciences", titre: "PhET : nombres mixtes", texte: "Fractions et nombres mixtes",
    titreEn: "PhET: Mixed Numbers", texteEn: "Fractions and mixed numbers", icone: "🍰",
    lien: "https://phet.colorado.edu/{langue}/simulations/fractions-mixed-numbers", pour: ["cm2"] },
  { section: "sites", groupe: "Maths et sciences", titre: "PhET : forces et mouvement", texte: "Pousser, tirer, frotter",
    titreEn: "PhET: Forces and Motion", texteEn: "Push, pull, friction", icone: "🛷",
    lien: "https://phet.colorado.edu/{langue}/simulations/forces-and-motion-basics", pour: ["cm2"] },

  // Clavier et code
  { section: "sites", groupe: "Clavier et code", titre: "edclub", texte: "Taper au clavier", texteEn: "Typing practice", icone: "⌨️",
    lien: "https://lyceefrancaisla.edclub.com/", pour: ["tous", "club"] },
  { section: "sites", groupe: "Clavier et code", titre: "Blockly Games", texte: "Des énigmes pour apprendre à coder", texteEn: "Puzzles to learn coding", icone: "🧩",
    lien: "https://blockly.games/?lang={langue}", pour: ["tous", "club"] },
  { section: "sites", groupe: "Clavier et code", titre: "Scratch", texte: "Créer des jeux et des histoires", texteEn: "Make games and stories", icone: "🐱",
    lien: "https://scratch.mit.edu/", pour: ["club"] },
  { section: "sites", groupe: "Clavier et code", titre: "LEGO SPIKE", texte: "Programmer les robots LEGO", texteEn: "Program LEGO robots", icone: "🤖",
    lien: "https://spike.legoeducation.com/essential/lobby/", pour: ["tous", "club"] },
  { section: "sites", groupe: "Clavier et code", titre: "LEGO Coding Canvas", texte: "Les kits LEGO Informatique et IA", texteEn: "LEGO Computer Science & AI kits", icone: "🧱",
    lien: "https://code.legoeducation.com/", pour: ["ce2", "cm1", "cm2", "club"] },

  // Jeux et découvertes
  { section: "sites", groupe: "Jeux et découvertes", titre: "Logiciel éducatif", texte: "Jeux de français et de maths", texteEn: "French and math games", icone: "🎲",
    lien: "https://www.logicieleducatif.fr/niveau/{niveau}", pour: ["tous"] },
  { section: "sites", groupe: "Jeux et découvertes", titre: "Topmarks : jeux de maths", texte: "Des jeux de maths par thème",
    titreEn: "Topmarks: Math games", texteEn: "Math games by topic", icone: "🔢",
    lien: "https://www.topmarks.co.uk/maths-games/7-11-years", pour: ["ce1-1", "ce2-1", "cm1-1", "cm2-1"] },
  { section: "sites", groupe: "Jeux et découvertes", titre: "Interland", texte: "La sécurité sur Internet (anglais)", texteEn: "Online safety (English)", icone: "🛡️",
    lien: "https://beinternetawesome.withgoogle.com/en_us/interland/", pour: ["ce1-1", "ce2-1", "cm1-1", "cm2-1", "club"] },
  { section: "sites", groupe: "Jeux et découvertes", titre: "Interland", texte: "La sécurité sur Internet (français)", texteEn: "Online safety (French)", icone: "🛡️",
    lien: "https://beinternetawesome.withgoogle.com/fr_all/interland/", pour: ["tous", "club"], sauf: ["ce1-1", "ce2-1", "cm1-1", "cm2-1"] },
  { section: "sites", groupe: "Jeux et découvertes", titre: "Lumni : la cité romaine", texte: "Explorer une ville romaine", icone: "🏛️",
    lien: "https://www.lumni.fr/jeu/cite-romaine", pour: ["ce2-2", "ce2-3", "ce2-4"] },

  // Nos exercices
  { section: "exercices", titre: "Conjugaison : le présent", texte: "Les 10 verbes à connaître", icone: "✏️",
    lien: "jeux/conjugaison-present.html", pour: ["ce1", "ce2"], sauf: ["ce1-1", "ce2-1", "cm1-1", "cm2-1"] },
  { section: "exercices", titre: "Conjugaison : les 4 temps", texte: "Présent, futur, imparfait, passé composé", icone: "📚",
    lien: "jeux/conjugaison-4-temps.html", pour: ["ce2", "cm1"], sauf: ["ce1-1", "ce2-1", "cm1-1", "cm2-1"] },
  { section: "gestes", titre: "La souris", texte: "Cliquer, glisser, sélectionner", titreEn: "The mouse", texteEn: "Click, drag, select", icone: "🖱️",
    lien: "jeux/la-souris.html", pour: ["ce1", "ce2"] },
  { section: "gestes", titre: "Les raccourcis clavier", texte: "Copier, coller, annuler…", titreEn: "Keyboard shortcuts", texteEn: "Copy, paste, undo…", icone: "⌨️",
    lien: "jeux/raccourcis-clavier.html", pour: ["tous", "club"] },
  { section: "exercices", titre: "Les cartes binaires", texte: "Compter comme un ordinateur", titreEn: "Binary cards", texteEn: "Count like a computer", icone: "🃏",
    lien: "jeux/cartes-binaires.html", pour: ["ce2", "cm1", "cm2", "club"] },
  { section: "exercices", titre: "Le pixel art", texte: "Dessiner avec des codes", titreEn: "Pixel art", texteEn: "Draw with codes", icone: "🎨",
    lien: "jeux/pixel-art.html", pour: ["tous", "club"] },
  { section: "gestes", titre: "Enregistrer mon travail", texte: "Un dossier, une page, bien rangés", titreEn: "Saving my work", texteEn: "A folder, a page, saved properly", icone: "💾",
    lien: "jeux/mon-dossier.html", pour: ["tous", "club"] }
];

// The games room. code: true shows "avec un code" / "with a code" under the name.
const JEUX = [
  { titre: "Blooket", lien: "https://play.blooket.com/play", couleur: "#4FE3E8", code: true },
  { titre: "Gimkit", lien: "https://www.gimkit.com/join", couleur: "#B08CFF", code: true },
  { titre: "Kahoot", lien: "https://kahoot.it/", couleur: "#FFB45C", code: true },
  { titre: "Chrome Music Lab", lien: "https://musiclab.chromeexperiments.com/", couleur: "#6FEA9E", code: false }
];


// ===== Mission du jour =====
// The address of your Google Sheet "published to the web" as CSV (see README).
// Leave "" to hide the mission banner.
const MISSIONS_CSV = "https://docs.google.com/spreadsheets/d/e/2PACX-1vThcxDX52QuZnyy5fMwyQ48zpL-ov3oZjl3QFetf42hbfJkV73lCo9sBwPQFtc4UbKkrmLcU6D74Ypc/pub?output=csv";
// The normal address of the same Google Sheet, shown in the teacher corner (#prof) so you can open it quickly.
const FEUILLE_MISSIONS = "https://docs.google.com/spreadsheets/d/1msWUWa4_BHq9bg0fA9aRpV3Mj7zjj8YqwMEr2Tii90o/edit?gid=870791916#gid=870791916";

// ===== J'ai fini ! =====
// Bonus activities shown when a student clicks "J'ai fini !". Same format as LIENS (no section, no groupe).
const FINI = [
  { titre: "edclub", texte: "Encore un peu de clavier", texteEn: "More typing practice", icone: "⌨️",
    lien: "https://lyceefrancaisla.edclub.com/", pour: ["tous", "club"] },
  { titre: "Lalilo", texte: "Lecture, conjugaison, grammaire", icone: "📖",
    lien: "https://student.lalilo.com/#/login", pour: ["tous"], sauf: ["ce1-1", "ce2-1", "cm1-1", "cm2-1"] },
  { titre: "Lalilo", texte: "Lire en anglais", texteEn: "Reading practice", icone: "📖",
    lien: "https://student.lalilo.com/#/login?curriculum=EN", pour: ["ce1-1"] },
  { titre: "Code.org", texte: "Continue ton parcours de code", texteEn: "Keep going with your coding course", icone: "💻",
    lien: "https://studio.code.org/", pour: ["tous", "club"] },
  { titre: "Calcul@TICE", texte: "Du calcul mental", icone: "🧮",
    lien: "https://calculatice.ac-lille.fr/exercices/", pour: ["tous"], sauf: ["ce1-1", "ce2-1", "cm1-1", "cm2-1"] },
  { titre: "Hit the Button", texte: "Calcul mental en anglais", texteEn: "Quick-fire mental math", icone: "⚡",
    lien: "https://www.topmarks.co.uk/maths-games/hit-the-button", pour: ["ce1-1", "ce2-1", "cm1-1", "cm2-1"] }
];

// ===== Read-aloud =====
// Classes or levels whose pages get a 🔊 button on each tile (the browser reads the tile aloud).
const LECTURE_A_VOIX_HAUTE = ["ce1"];

// ===== Website icons =====
// true: tiles show each website's own icon, with the emoji as a backup.
// false: emoji only. To keep the emoji on a single tile, add  favicon: false  to its line.
const ICONES_DES_SITES = true;

// ===== Les règles du Lab =====
const REGLES = [
  { icone: "🔐", fr: "Je me connecte avec ma propre session.", en: "I log in with my own session." },
  { icone: "🎧", fr: "Je prends soin du matériel : casque, clavier et souris.", en: "I take care of the equipment: headphones, keyboard and mouse." },
  { icone: "🚫", fr: "Pas de nourriture ni de boisson près des ordinateurs.", en: "No food or drinks near the computers." },
  { icone: "💬", fr: "Sur Internet, je suis bienveillant et je ne donne jamais d’informations personnelles.", en: "Online, I am kind and I never share personal information." },
  { icone: "🙋", fr: "Si quelque chose me met mal à l’aise, je le dis tout de suite à un adulte.", en: "If something makes me uncomfortable, I tell an adult right away." },
  { icone: "👋", fr: "À la fin, je me déconnecte et je range mon casque.", en: "At the end, I log out and put my headphones away." }
];

// ===== Espace prof (#prof) =====
// Your own links: dashboards, tools. Not shown anywhere a student would click.
const PROF = [
  { titre: "Code.org", lien: "https://studio.code.org/home" },
  { titre: "edclub", lien: "https://lyceefrancaisla.edclub.com/" },
  { titre: "Prodigy", lien: "https://sso.prodigygame.com/login" },
  { titre: "Lalilo", lien: "https://app.lalilo.com/" },
  { titre: "Khan Academy", lien: "https://www.khanacademy.org/" },
  { titre: "IXL", lien: "https://www.ixl.com/signin/lyceela" },
  { titre: "Blooket", lien: "https://dashboard.blooket.com/" },
  { titre: "Gimkit", lien: "https://www.gimkit.com/" },
  { titre: "Kahoot", lien: "https://create.kahoot.it/" }
];
