LE LAB DE MONSIEUR TOMASI - class portal

FOLDER CONTENTS
  index.html           the portal itself (never needs editing)
  liens.js             EVERYTHING you edit: links, classes, colors, bonus activities, rules, teacher links
  missions-modele.csv  template to import into Google Sheets for the "Mission du jour"
  jeux/                your own exercises (each one is a single .html file)
  robots.txt           asks search engines not to list the site

PAGE ADDRESSES (useful for desktop shortcuts; the teacher corner lists them all with a Copy button)
  your-site/#prof       teacher corner: dashboards, mission status, class addresses, link checker
  your-site/#ce2-3      the CE2-3 class page
  your-site/#ce1        the CE1 level page
  your-site/#club       Computer Club
  your-site/#jeux       Salle des jeux
  your-site/#regles     Les règles du Lab
  your-site/#ecran-ce2-3  the CE2-3 mission in very large letters, for the projector
                          (the teacher corner has a "Projeter la mission" link for every class)

HOW STUDENTS GET AROUND
  The main address always opens the home page. After a student has opened their class once,
  the home page shows a "Ta classe : CE2-3 →" button that takes them straight back to it
  (remembered in their own session only).

EDITING LIENS.JS
  Open it in a plain-text editor (Notepad on Windows, TextEdit in plain-text mode on Mac, or VS Code).
  Each tile is one line in the LIENS list. Copy a line, paste it, change the text:
       section  "sites", "gestes" (Les gestes du pro: mouse, keyboard, files) or "exercices"
       groupe   for sites: "Français et anglais", "Maths et sciences", "Clavier et code" or "Jeux et découvertes"
       titre, texte        name and description in French
       titreEn, texteEn    the same in English (international section and English switch)
       icone    an emoji, used as a backup when the website's own icon cannot load
       favicon  false to always show the emoji instead of the website's icon
       lien     a web address, or "jeux/your-file.html" for your own exercises
                ({niveau} becomes ce1, ce2, cm1 or cm2; {langue} becomes en or fr)
       pour     who sees it: ["tous"], a level ["ce1"], classes ["cm2-1"], or ["club"]
       sauf     (optional) classes that should NOT see it
  Other lists in the same file: NIVEAUX (belt colors), GROUPES (zone colors), JEUX (games room),
  FINI (bonus activities behind "J'ai fini !"), LECTURE_A_VOIX_HAUTE (pages with 🔊 buttons),
  REGLES (lab rules), PROF (your dashboards), SECTION_INTERNATIONALE (English class pages).
  After saving, upload the whole folder again.

MISSION DU JOUR WITH GOOGLE SHEETS (one-time setup)
  1. Go to sheets.google.com and create a blank spreadsheet.
  2. File > Import > Upload: choose missions-modele.csv, then "Replace current sheet".
  3. Fill the "mission" column. Optional: a web address in the "lien" column adds an "Ouvrir" button.
       classe = tous      every class
       classe = ce2       every CE2 class
       classe = ce2-3     only CE2-3 (several rows = several missions)
     The most precise row wins: a ce2-3 row replaces the ce2 rows, which replace the tous rows.
     An empty mission is ignored. Write in English for the international classes.
  4. File > Share > Publish to the web. Choose the sheet tab and "Comma-separated values (.csv)",
     then Publish, and copy the address it gives you.
  5. In liens.js, paste that address between the quotes of MISSIONS_CSV = "".
     Paste the normal address of your spreadsheet in FEUILLE_MISSIONS (for the teacher corner).
  6. Upload the folder one last time.
  From then on, just edit the spreadsheet. Changes appear on the portal within a few minutes.
  If "Publish to the web" is greyed out, your school account blocks it: use a personal Google account.
  The published sheet can be read by anyone who has its address, so never put student names in it.

BELTS IN THE EXERCISES
  Each exercise has its own belt, from white to black, earned step by step. The next step is shown
  under the exercise's title. Belts are saved in each student's own session, nowhere else.

NEW EXERCISES
  Put the .html file in the jeux folder, then add a line in LIENS with lien: "jeux/your-file.html".
