/* Chantis Hof-Kapitalist – Spiellogik (rein, ohne DOM, Node-testbar).
   Mechanik nach dem Idle-Tycoon-Prinzip: Betriebe antippen → Zyklus läuft →
   Ertrag. Anlagen kaufen (Preis × 1,15 je Anlage), Leiter automatisieren,
   Meilensteine verdoppeln abwechselnd Tempo und Gewinn, Upgrades
   vervielfachen Erträge, Hof-Engel geben bei der Hof-Übergabe einen
   dauerhaften Bonus.
   v3 (26.12.2026): 12 Gewinn-Stufen + 3 Tempo-Stufen je Betrieb, 14 globale
   Upgrades (darunter Engel-Wirkung gegen Geld), 15 Engel-Upgrades,
   Meilensteine bis 1.000 Anlagen, mehr Spezial-Meilensteine und eine
   deutlich großzügigere Engel-Formel (siehe Eichung unten).
   v4 (26.12.2026, Chanties Zusatz-Wunsch): Alle Upgrade-Leitern VERZEHNFACHT
   (120 Gewinn- + 30 Tempo-Stufen je Betrieb, 140 globale, 150 Engel-Upgrades) –
   die Stufen über den handgebauten v3-Leitern hinaus werden prozedural nach
   denselben Mustern erzeugt (Preise ×5- bzw. ×50-Raster, Gewinn ×3, ab v4
   jede 5. fortgesetzte Stufe ×7, Tempo ×2). Dazu Max-Level: höchstens
   99.999 Anlagen je Betrieb.
   v4.2 (26.12.2026, Chanties Wunsch „ein Knopf, alles updaten"): Sammel-Kauf –
   alle freigeschalteten und leistbaren Geld- bzw. Engel-Upgrades auf einmal
   kaufen, günstigste zuerst (siehe Abschnitt „Alles kaufen" unten).
   v4.4 (26.12.2026, Chanties Wunsch „noch mehr Updates bei den Leitern"):
   Leiter-Ausbau – jeder Leiter hat Stufen 1–25 (Gewinn +25 % je Stufe,
   jede 5. Stufe +10 % Tempo), 3 eigene Upgrades je Leiter (30 gesamt) und
   3 globale Leiter-Upgrades (Akademie, Personalrabatt, Zweite Schicht).
   Stufe 1 ist exakt das alte Verhalten – bestehende Spielstände werden
   durch die Migration weder gestärkt noch geschwächt.
   v4.5 (26.12.2026, Chanties Wunsch „Grafikupdate + ein paar Updates"):
   5 neue globale Upgrades (Marketing-Abteilung, Express-Logistik,
   Forschungs-Labor, KI-Hofverwaltung mit Gewinn ×4, Goldene Zeiten mit
   Engel-Wirkung) – migrationssicher ANS ENDE der globalen Liste gehängt
   (Positionen 140–144), damit alle bisherigen Positionen gleich bleiben.
   Dazu ein Tagesbonus (1× pro Berliner Kalendertag: eine Stunde Verdienst
   der laufenden Betriebe, sonst ein Mindestbetrag) und ein Erfolge-System
   mit 20 Erfolgen, das Hof-Übergaben übersteht. */
'use strict';

/* ---------- Konstanten ---------- */

const PREIS_FAKTOR = 1.15;

/* Max-Level (v4): höchstens 99.999 Anlagen je Betrieb – hartes Kauf-Cap. */
const MAX_ANLAGEN = 99999;

const BETRIEBE = [
  { name: 'Eierstand',          icon: '🥚', basisPreis: 4,           basisErtrag: 1,         basisDauer: 1 },
  { name: 'Gemüsestand',        icon: '🥕', basisPreis: 50,          basisErtrag: 12,        basisDauer: 3 },
  { name: 'Weizenfeld',         icon: '🌾', basisPreis: 600,         basisErtrag: 150,       basisDauer: 6 },
  { name: 'Maisfeld',           icon: '🌽', basisPreis: 7200,        basisErtrag: 1800,      basisDauer: 12 },
  { name: 'Kuhstall',           icon: '🐄', basisPreis: 86000,       basisErtrag: 21500,     basisDauer: 24 },
  { name: 'Großimkerei',        icon: '🐝', basisPreis: 1030000,     basisErtrag: 258000,    basisDauer: 48 },
  { name: 'Weinberg',           icon: '🍇', basisPreis: 12400000,    basisErtrag: 3100000,   basisDauer: 96 },
  { name: 'Großmolkerei',       icon: '🥛', basisPreis: 149000000,   basisErtrag: 37000000,  basisDauer: 192 },
  { name: 'Landmaschinen-Werk', icon: '🚜', basisPreis: 1790000000,  basisErtrag: 447000000, basisDauer: 384 },
  { name: 'Agrar-Konzern',      icon: '🏢', basisPreis: 21500000000, basisErtrag: 5370000000, basisDauer: 768 }
];

const LEITER = [
  { name: 'Hühner-Hilde',   icon: '👩‍🌾', preis: 1000 },
  { name: 'Markt-Max',      icon: '🧑‍🌾', preis: 5000 },
  { name: 'Korn-Karl',      icon: '👨‍🌾', preis: 25000 },
  { name: 'Mais-Maria',     icon: '👩‍🌾', preis: 100000 },
  { name: 'Stall-Stefan',   icon: '🧑‍🌾', preis: 500000 },
  { name: 'Honig-Heinrich', icon: '👨‍🌾', preis: 2500000 },
  { name: 'Reben-Rosa',     icon: '👩‍🌾', preis: 12000000 },
  { name: 'Milch-Monika',   icon: '👩‍🌾', preis: 60000000 },
  { name: 'Schrauber-Sven', icon: '🧑‍🔧', preis: 300000000 },
  { name: 'Direktorin Dana', icon: '👩‍💼', preis: 1500000000 }
];

/* ---------- Leiter-Ausbau (v4.4) ----------
   Jeder eingestellte Leiter hat eine Stufe von 1 bis LEITER_MAX_STUFE.
   Stufe 1 = exakt das alte Verhalten (nur Dauerlauf, KEIN Zusatzeffekt).
   Jede weitere Stufe gibt seinem Betrieb Gewinn +25 % (eigener Faktor),
   jede 5. Stufe (5, 10, 15, 20, 25) zusätzlich Tempo +10 %.
   Kosten der nächsten Stufe ab Stufe k: Einstellpreis × KOSTEN_BASIS × 5^(k−1)
   (zur Kalibrierung von Basis und Wachstum siehe LEITER_STUFEN_KOSTEN_BASIS unten).
   Die „Führungskräfte-Akademie" (globales Leiter-Upgrade) verstärkt beide
   Stufen-Schritte um +50 % (Gewinn +37,5 %, Tempo +15 %). */
const LEITER_MAX_STUFE = 25;
const LEITER_GEWINN_SCHRITT = 0.25; /* +25 % Gewinn je Stufe über 1 */
const LEITER_TEMPO_SCHRITT = 0.10;  /* +10 % Tempo je volle 5 Stufen */
/* Kosten-Basis der Stufen: nächste Stufe ab Stufe k kostet
   Einstellpreis × LEITER_STUFEN_KOSTEN_BASIS × WACHSTUM^(k−1).
   KALIBRIERUNG v4.4 (per Balancing-Simulation, ehrlich dokumentiert):
   Der Bauplan sah Einstellpreis × 2^(Stufe−1) × 0,5 vor (Stufe 2 = 0,5×
   Einstellpreis, Verdopplung je Stufe). Das hat die Simulation klar
   verworfen: Die Einstellpreise (1.000 € bis 1,5 Mrd. €) sind am frühen
   Spiel ausgerichtet, der Runden-Verdienst wächst aber auf ~1,25×10^20 €
   (25 Engel) – alle 24 Stufen aller Leiter hätten zusammen nur ~1,6×10^16 €
   gekostet. Der Optimal-Bot maximierte jeden Leiter fast sofort:
   1. Übergabe nach 4,5 Min. (ohne Ausbau: 33,6 Min.), 20.336 Engel in
   8 Std. (ohne Ausbau: 3.351) – eine klare Trivialisierung. Auch reine
   Preiserhöhungen bei Verdopplung halfen kaum (Basis 300.000 → 20,9 Min.),
   weil der Verdienst im Runden-Endspurt jede am Einstellpreis verankerte
   Verdopplungs-Leiter aufsaugt. Deshalb: Basis 2×10^9 und Wachstum ×5 je
   Stufe (wie die ×5-Leitern der Betriebs-Upgrades). Ergebnis der
   Simulation: 1. Übergabe nach 30,4 Min. (Korridor 30–75 Min. eingehalten),
   Stufen 2–9 in Runde 1 (günstige Leiter weiter, teure weniger),
   Meisterbrief (ab Stufe 15) und tiefe Stufen bleiben Ziele für spätere
   Runden. Die Struktur des Bauplans (25 Stufen, +25 %/+10 % je Stufe,
   Voraussetzungen, Sammel-Knopf) ist unverändert. */
const LEITER_STUFEN_KOSTEN_BASIS = 2000000000;
const LEITER_STUFEN_KOSTEN_WACHSTUM = 5;

/* 3 einmalige Upgrades je Leiter (Geld), an seine Stufe geknüpft:
   (a) Schulung – Gewinn ×2, ab Stufe 3, 10× Einstellpreis
   (b) Erfahrung – Tempo ×2, ab Stufe 8, 50× Einstellpreis
   (c) Meisterbrief – Gewinn ×3, ab Stufe 15, 250× Einstellpreis
   Zusammen 30 Leiter-Upgrades. Der Personalrabatt gilt NICHT für sie
   (er senkt nur Einstell- und Stufen-Kosten). */
const LEITER_UPGRADE_ARTEN = [
  { id: 'schulung',     stufeMin: 3,  preisFaktor: 10,  art: 'gewinn', faktor: 2 },
  { id: 'erfahrung',    stufeMin: 8,  preisFaktor: 50,  art: 'tempo',  faktor: 2 },
  { id: 'meisterbrief', stufeMin: 15, preisFaktor: 250, art: 'gewinn', faktor: 3 }
];
/* Eigene Namen je Leiter und Art: [Schulung, Erfahrung, Meisterbrief] je Leiter-Index. */
const LEITER_UPGRADE_NAMEN = [
  ['Eierkunde-Schulung',        'Erfahrung: Sammelrunde im Schlaf', 'Meisterbrief der Legehennen'],
  ['Marktverkauf-Schulung',     'Erfahrung: Markt im Schlaf',       'Meisterbrief des Markthandels'],
  ['Getreidekunde-Schulung',    'Erfahrung: Ernte im Schlaf',       'Meisterbrief des Getreidebaus'],
  ['Maiskunde-Schulung',        'Erfahrung: Mais im Schlaf',        'Meisterbrief des Maisbaus'],
  ['Viehhaltungs-Schulung',     'Erfahrung: Stall im Schlaf',       'Meisterbrief der Viehhaltung'],
  ['Imker-Schulung',            'Erfahrung: Bienen im Schlaf',      'Meisterbrief der Imkerei'],
  ['Weinbau-Schulung',          'Erfahrung: Reben im Schlaf',       'Meisterbrief des Weinbaus'],
  ['Molkerei-Schulung',         'Erfahrung: Molkerei im Schlaf',    'Meisterbrief der Molkerei'],
  ['Maschinentechnik-Schulung', 'Erfahrung: Schrauben im Schlaf',   'Meisterbrief der Landtechnik'],
  ['Management-Schulung',       'Erfahrung: Konzern im Schlaf',     'Meisterbrief der Konzernführung']
];
function leiterUpgradeName(i, a) { return LEITER_UPGRADE_NAMEN[i][a]; }
function leiterUpgradeText(a) {
  const art = LEITER_UPGRADE_ARTEN[a];
  return (art.art === 'gewinn' ? 'Gewinn seines Betriebs ×' : 'Tempo seines Betriebs ×') + art.faktor +
    ' · braucht Leiter-Stufe ' + art.stufeMin;
}

/* Globale Leiter-Upgrades (einmalig, Geld, eigene Karte in der Leiter-Ansicht).
   Voraussetzung: so viele Leiter eingestellt. Der Personalrabatt wirkt nur
   auf künftige Käufe (Einstellung + Stufen), nie rückwirkend. */
const LEITER_GLOBAL_UPGRADES = [
  { id: 'akademie',       name: 'Führungskräfte-Akademie', preis: 100000000,  minLeiter: 5, text: 'Alle Leiter-Stufen-Effekte +50 % stärker (Gewinn-Schritt +37,5 % statt +25 %, Tempo-Schritt +15 % statt +10 %)' },
  { id: 'personalrabatt', name: 'Personalrabatt',          preis: 10000000,   minLeiter: 2, text: 'Alle Leiter-Einstell- und Stufen-Kosten −25 % (nur für künftige Käufe, keine Rückerstattung)' },
  { id: 'zweite-schicht', name: 'Zweite Schicht',          preis: 1000000000, minLeiter: 8, text: 'Betriebe mit Leiter produzieren offline doppelt so schnell' }
];

/* Meilensteine je Betrieb: abwechselnd Tempo ×2 und Gewinn ×2, bis 1.000 Anlagen.
   25 Tempo, 50 Gewinn, 100 Tempo, 200 Gewinn, … 900 Tempo, 1.000 Gewinn.
   Bei 1.000 Anlagen also kumulativ Tempo ×64 und Gewinn ×64 (nur Meilensteine). */
const MEILENSTEINE = [25, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000];
const MEILENSTEIN_ARTEN = { 25: 'tempo', 50: 'gewinn', 100: 'tempo', 200: 'gewinn', 300: 'tempo', 400: 'gewinn', 500: 'tempo', 600: 'gewinn', 700: 'tempo', 800: 'gewinn', 900: 'tempo', 1000: 'gewinn' };
function meilensteinArt(m) { return MEILENSTEIN_ARTEN[m] || 'tempo'; }

/* Spezial-Meilensteine je Betrieb (Schnapszahlen & Glückszahlen):
   Faktoren werden aus der Anlagen-Zahl abgeleitet (gelten ab der Schwelle dauerhaft). */
const SPEZIAL_MEILENSTEINE = [
  { schwelle: 77,   gewinn: 7, tempo: 1, name: 'Schnapszahl 77!' },
  { schwelle: 111,  gewinn: 1, tempo: 2, name: 'Schnapszahl 111!' },
  { schwelle: 222,  gewinn: 2, tempo: 1, name: 'Schnapszahl 222!' },
  { schwelle: 333,  gewinn: 3, tempo: 1, name: 'Schnapszahl 333!' },
  { schwelle: 555,  gewinn: 1, tempo: 2, name: 'Schnapszahl 555!' },
  { schwelle: 777,  gewinn: 7, tempo: 1, name: 'Glückszahl 777!' },
  { schwelle: 888,  gewinn: 3, tempo: 1, name: 'Schnapszahl 888!' },
  { schwelle: 1111, gewinn: 2, tempo: 2, name: 'Schnapszahl 1.111!' },
  { schwelle: 2222, gewinn: 4, tempo: 1, name: 'Schnapszahl 2.222!' }
];

/* Globale Spezial-Meilensteine (Gesamt-Anlagen über alle Betriebe). */
const GLOBAL_SPEZIAL = [
  { schwelle: 777,   gewinn: 7, tempo: 1, name: 'Glückszahl 777!' },
  { schwelle: 3333,  gewinn: 3, tempo: 1, name: 'Schnapszahl 3.333!' },
  { schwelle: 5555,  gewinn: 5, tempo: 1, name: 'Schnapszahl 5.555!' },
  { schwelle: 7777,  gewinn: 7, tempo: 2, name: 'Mega-Zahl 7.777!' },
  { schwelle: 11111, gewinn: 7, tempo: 2, name: 'Fernziel 11.111!' },
  { schwelle: 22222, gewinn: 7, tempo: 1, name: 'Fernziel 22.222!' },
  { schwelle: 33333, gewinn: 6, tempo: 2, name: 'Fernziel 33.333!' },
  { schwelle: 66666, gewinn: 6, tempo: 1, name: 'Fernziel 66.666!' }
];

/* Betriebs-Gewinn-Upgrades: v3 handgebaut 12 Stufen, in v4 prozedural auf
   120 Stufen verlängert. Die ersten 12 Schwellen sind die v3-Werte
   (10 / 25 / 50 / 100 / 200 / 300 / 400 / 500 / 600 / 700 / 800 / 1.000 –
   Migration!), danach geometrisch fortgesetzt bis höchstens MAX_ANLAGEN.
   Effekt: Stufen 1–12 wie in v3 (×3, bei 500 und 1.000 Anlagen ×7),
   fortgesetzte Stufen ×3, jede 5. Stufe (15, 20, 25, …) ×7.
   Preis = Basis-Preis × 10 × 5^Stufenindex (das v3-Raster, exakt fortgesetzt). */
const UPGRADE_SCHWELLEN_BASIS = [10, 25, 50, 100, 200, 300, 400, 500, 600, 700, 800, 1000];
const UPGRADE_FAKTOREN_BASIS = [3, 3, 3, 3, 3, 3, 3, 7, 3, 3, 3, 7];
const UPGRADE_STUFEN_GESAMT = 120;
function schwellenFortsetzen(basis, anzahl) {
  const liste = basis.slice();
  const start = liste[liste.length - 1];
  const schritte = anzahl - liste.length;
  const ratio = Math.pow(MAX_ANLAGEN / start, 1 / schritte);
  for (let k = 1; k <= schritte; k++) {
    let t = Math.round(start * Math.pow(ratio, k));
    if (t <= liste[liste.length - 1]) t = liste[liste.length - 1] + 1;
    if (t > MAX_ANLAGEN) t = MAX_ANLAGEN;
    liste.push(t);
  }
  return liste;
}
const UPGRADE_SCHWELLEN = schwellenFortsetzen(UPGRADE_SCHWELLEN_BASIS, UPGRADE_STUFEN_GESAMT);
const UPGRADE_FAKTOREN = (() => {
  const f = UPGRADE_FAKTOREN_BASIS.slice();
  for (let j = f.length; j < UPGRADE_STUFEN_GESAMT; j++) f.push((j + 1) % 5 === 0 ? 7 : 3);
  return f;
})();
function upgradePreisFaktor(j) { return 10 * Math.pow(5, j); }
const UPGRADE_NAMEN = [
  ['Gute Legehennen', 'Sonnengereifte Tomaten', 'Goldene Weizengarben', 'Süßer Silomais', 'Glückliche Kühe', 'Blütenhonig-Linie', 'Edle Rebsorten', 'Frische Vollmilch-Linie', 'Präzisions-Traktoren', 'Eigene Vertriebsflotte'],
  ['Doppelter Legeplatz', 'Marktstand XL', 'Mähdrescher-Flotte', 'Bewässerungsanlage', 'Melkroboter', 'Imker-Team', 'Keller-Ausbau', 'Käserei-Anbau', 'Montageband II', 'Regionale Filialen'],
  ['Legehof-Imperium', 'Großmarkt-Halle', 'Agrar-Flugfeld', 'Mais-Kombinat', 'Biohof-Siegel', 'Honig-Manufaktur', 'Weingut-Schloss', 'Molkerei-Konzern', 'Fabrik-Erweiterung', 'Weltmarkt-Büro'],
  ['Freiland-Paradies', 'Gewächshaus-Park', 'Silo-Türme', 'Trocknungsanlage XL', 'Weide-Imperium', 'Bienenhotel-Kette', 'Barrique-Keller', 'Abfüll-Großanlage', 'Roboter-Montage', 'Börsen-Schwergewicht'],
  ['Eier-Sortierfabrik', 'Frischlogistik-Netz', 'Getreide-Börse', 'Mais-Veredelung', 'Bio-Premium-Siegel', 'Propolis-Labor', 'Weinstraße-Marke', 'Jogurt-Imperium', 'Autonome Traktoren', 'Globale Handelsrouten'],
  ['Frühstücksei-Weltmarke', 'Gemüse-Handelsimperium', 'Export-Vertrag', 'Popcorn-Weltmarke', 'Rinderzucht-Verband', 'Honig-Weltvertrieb', 'Champagner-Linie', 'Milchpulver-Export', 'Weltweite Werks-Kette', 'Agrar-Weltkonzern'],
  ['Riesen-Legekolonie', 'Hydrokultur-Hallen', 'Drohnen-Aussaat', 'Mais-Energiepark', 'Premium-Rinderlinie', 'Waben-Großanlage', 'Grand-Cru-Linie', 'Hochtemperatur-Milchwerk', 'Fertigungs-Roboterarme', 'Interkontinental-Netz'],
  ['Eier-Großsortierung', 'Tiefkühl-Logistik XXL', 'Getreide-Terminal', 'Bioethanol-Werk', 'Käse-Reifekeller', 'Honig-Schleuderhalle', 'Sekt-Manufaktur', 'Butter-Großwerk', 'Schwerlast-Montageband', 'Globaler Saatgut-Handel'],
  ['Legeleistungs-Rekordlinie', 'Gemüse-Exportzentrum', 'Ernte-Flugstaffel', 'Maisstärke-Fabrik', 'Weide-Resort Deluxe', 'Bienenstock-Hochhaus', 'Wein-Auktionshaus', 'Milchstraße-Vertrieb', 'Autonome Fabrikhalle', 'Weltweite Börsenplätze'],
  ['Goldenes Ei-Programm', 'Frischwaren-Drehkreuz', 'Silo-Großstadt', 'Popcorn-Kinoverträge', 'Premium-Steaklinie', 'Propolis-Großlabor', 'Jahrgangs-Weinarchiv', 'Joghurt-Weltmarke XL', 'Traktor-Produktionsrekord', 'Agrar-Datenimperium'],
  ['Eier-Veredelungszentrum', 'Gewürz- und Kräuterlinie', 'Getreide-Weltbörse', 'Mais-Genomlinie', 'Bio-Spitzenzucht', 'Honig-Exportimperium', 'Champagner-Weltlinie', 'Milchpulver-Weltwerk', 'Maschinen-Weltrekord', 'Globaler Agrar-Index'],
  ['Weltmarke Frühstücksei Plus', 'Gemüse-Weltimperium', 'Weizen-Weltmonopol', 'Mais-Weltimperium', 'Rinder-Weltverband', 'Honig-Weltmonopol', 'Wein-Weltlegende', 'Milch-Weltkonzern', 'Traktor-Weltimperium', 'Agrar-Galaxie-Konzern']
];

/* Name einer Gewinn-Stufe: Stufen 1–12 haben eigene Namen (UPGRADE_NAMEN),
   fortgesetzte Stufen heißen ehrlich-systematisch „Ausbaustufe N“. */
function upgradeName(i, j) {
  if (j < UPGRADE_NAMEN.length) return UPGRADE_NAMEN[j][i];
  return 'Ausbaustufe ' + (j + 1);
}

/* Betriebs-Tempo-Upgrades (Geld): v3 handgebaut 3 Stufen, in v4 prozedural
   auf 30 Stufen verlängert. Erste Schwellen 50 / 200 / 500 (Migration!),
   danach geometrisch bis höchstens MAX_ANLAGEN. Effekt Tempo ×2 je Stufe.
   Preis = Basis × 500 × 50^Stufenindex (das v3-Raster, exakt fortgesetzt). */
const TEMPO_UPGRADE_SCHWELLEN_BASIS = [50, 200, 500];
const TEMPO_UPGRADE_STUFEN_GESAMT = 30;
const TEMPO_UPGRADE_SCHWELLEN = schwellenFortsetzen(TEMPO_UPGRADE_SCHWELLEN_BASIS, TEMPO_UPGRADE_STUFEN_GESAMT);
function tempoUpgradePreisFaktor(j) { return 500 * Math.pow(50, j); }
const TEMPO_UPGRADE_NAMEN = [
  ['Schnelle Sammelrunde', 'Gemüse-Blitzernte', 'Express-Aussaat', 'Turbo-Bewässerung', 'Melk-Express', 'Imker-Sprintteam', 'Lese-Blitztrupp', 'Abfüll-Turbo', 'Fließband-Tempo Plus', 'Express-Vertriebswege'],
  ['Förderband-System', 'Kühllogistik-Blitz', 'Dresch-Express', 'Ernte-Rennteam', 'Weide-Shuttle', 'Schleuder-Turbo', 'Keller-Expresslift', 'Tankwagen-Flotte', 'Roboter-Fließband', 'Fracht-Drehkreuz'],
  ['Vollautomatische Sammellinie', 'Hochgeschwindigkeits-Logistik', 'Ernte-Flugexpress', 'Mais-Expresswerk', 'Melkroboter-Flotte', 'Bienen-Expressnetz', 'Wein-Expresskeller', 'Milch-Expresspipeline', 'Fertigungs-Überholspur', 'Welt-Expressnetz']
];

function tempoUpgradeName(i, j) {
  if (j < TEMPO_UPGRADE_NAMEN.length) return TEMPO_UPGRADE_NAMEN[j][i];
  return 'Tempo-Ausbaustufe ' + (j + 1);
}

/* Globale Upgrades (Geld), frei bei so vielen Anlagen insgesamt.
   art 'gewinn': Ertrag aller Betriebe ×3 · art 'tempo': Tempo aller Betriebe ×2 ·
   art 'engel': +bonus Gewinn je aktivem Hof-Engel (wie in der Vorlage).
   Die ersten 14 Einträge sind die v3-Upgrades (Reihenfolge = Migration!),
   in v4 prozedural auf 140 fortgesetzt: Schwellen geometrisch bis
   höchstens 950.000 (rechnerisch möglich: 10 Betriebe × 99.999 = 999.990),
   Arten im Wechsel Gewinn/Gewinn/Tempo/Engel, Preise im ×60-Raster je Art. */
const GLOBAL_UPGRADES_BASIS = [
  { name: 'Starke Gemeinschaft',       schwelle: 25,    preis: 500000,             art: 'gewinn' },
  { name: 'Genossenschafts-Netz',      schwelle: 100,   preis: 50000000,           art: 'gewinn' },
  { name: 'Agrar-Holding',             schwelle: 250,   preis: 5000000000,         art: 'gewinn' },
  { name: 'Genossenschafts-Imperium',  schwelle: 500,   preis: 500000000000,       art: 'gewinn' },
  { name: 'Börsennotierter Hof',       schwelle: 1000,  preis: 50000000000000,     art: 'gewinn' },
  { name: 'Weltmarkt-Dominanz',        schwelle: 2000,  preis: 5000000000000000,   art: 'gewinn' },
  { name: 'Agrar-Weltimperium',        schwelle: 3000,  preis: 500000000000000000, art: 'gewinn' },
  { name: 'Galaktische Genossenschaft', schwelle: 5000, preis: 5e19,               art: 'gewinn' },
  { name: 'Universaler Hof-Verbund',   schwelle: 10000, preis: 5e21,               art: 'gewinn' },
  { name: 'Turbo-Logistik',            schwelle: 1500,  preis: 500000000000000,    art: 'tempo' },
  { name: 'Blitz-Verteilung',          schwelle: 6000,  preis: 5e18,               art: 'tempo' },
  { name: 'Goldene Engel-Statue',      schwelle: 500,   preis: 5000000000000,      art: 'engel', bonus: 0.01 },
  { name: 'Engelchor',                 schwelle: 2000,  preis: 5e16,               art: 'engel', bonus: 0.01 },
  { name: 'Himmelskasse',              schwelle: 7500,  preis: 5e20,               art: 'engel', bonus: 0.02 }
];
const GLOBAL_STUFEN_GESAMT = 140;
const GLOBAL_MAX_SCHWELLE = 950000; /* ≤ 10 × MAX_ANLAGEN (999.990) */
const GLOBAL_UPGRADES_KERN = (() => {
  const liste = GLOBAL_UPGRADES_BASIS.slice();
  const start = Math.max(...liste.map(g => g.schwelle)); /* 10.000 */
  const schritte = GLOBAL_STUFEN_GESAMT - liste.length;
  const ratio = Math.pow(GLOBAL_MAX_SCHWELLE / start, 1 / schritte);
  const zaehler = { gewinn: 0, tempo: 0, engel: 0 };
  const basisPreis = { gewinn: 5e21, tempo: 5e18, engel: 5e20 };
  const namen = { gewinn: 'Genossenschafts-Ausbau', tempo: 'Logistik-Ausbau', engel: 'Engelwerk' };
  const artenMuster = ['gewinn', 'gewinn', 'tempo', 'engel'];
  for (let k = 1; k <= schritte; k++) {
    let t = Math.round(start * Math.pow(ratio, k));
    if (t <= liste[liste.length - 1].schwelle) t = liste[liste.length - 1].schwelle + 1;
    if (t > GLOBAL_MAX_SCHWELLE) t = GLOBAL_MAX_SCHWELLE;
    const art = artenMuster[(k - 1) % artenMuster.length];
    zaehler[art] += 1;
    const eintrag = {
      name: namen[art] + ' ' + (liste.length + 1),
      schwelle: t,
      preis: basisPreis[art] * Math.pow(60, zaehler[art]),
      art
    };
    if (art === 'engel') eintrag.bonus = (zaehler.engel % 5 === 0) ? 0.02 : 0.01;
    liste.push(eintrag);
  }
  return liste;
})();
/* v4.5: 5 neue globale Upgrades mit eigenen Namen. Sie werden ANS ENDE der
   Liste gehängt (Positionen 140–144), damit die Positionen 0–139 aller
   bestehenden Spielstände exakt gleich bleiben (Migration verlustfrei).
   PREIS-KALIBRIERUNG (per Balancing-Simulation plausibilisiert, Bot spielt
   optimal und sieht die offenen Upgrades wie die App nach Schwelle
   sortiert): Mit den ursprünglich vorgesehenen Preisen (Marketing 5×10^14,
   Express 5×10^16, Forschung 5×10^15, KI 5×10^17, Goldene Zeiten 5×10^19)
   fiel die 1. Übergabe in der Simulation auf 18,0 Min. (Korridor 30–75)
   und die Engel-Ausbeute explodierte auf 17.089 in 8 Std. (v4.4: 6.492) –
   die neuen Upgrades wirken auf ALLE Betriebe und wären damit schon in
   Runde 1 fast geschenkt gewesen (Runden-Verdienst bis zur Übergabe:
   ~1,25×10^20 €). Deshalb wurde die Preis-Leiter um je 5 Zehnerpotenzen
   angehoben und bleibt sauber steigend:
   5×10^19 < 5×10^20 < 5×10^21 < 5×10^22 < 5×10^23. So sind die neuen
   Upgrades ein spürbarer Schub ab Runde 2, ohne Runde 1 zu trivialisieren.
   (Nebenbei waren auch zwei Vorgaben in sich verdreht: Forschung
   „5 Billiarden" = 5×10^15 wäre günstiger als Express gewesen, KI
   „500 Billiarden" = 5×10^17 hätte mit Forschung kollidiert.) */
const GLOBAL_UPGRADES_V45 = [
  { name: 'Marketing-Abteilung', schwelle: 750,   preis: 5e19, art: 'gewinn' },
  { name: 'Express-Logistik',    schwelle: 1500,  preis: 5e20, art: 'tempo' },
  { name: 'Forschungs-Labor',    schwelle: 4000,  preis: 5e21, art: 'gewinn' },
  { name: 'KI-Hofverwaltung',    schwelle: 12000, preis: 5e22, art: 'gewinn', faktor: 4 },
  { name: 'Goldene Zeiten',      schwelle: 25000, preis: 5e23, art: 'engel', bonus: 0.02 }
];
const GLOBAL_UPGRADES = GLOBAL_UPGRADES_KERN.concat(GLOBAL_UPGRADES_V45);
function globalUpgradeText(g) {
  if (g.art === 'tempo') return 'Tempo aller Betriebe ×2';
  if (g.art === 'engel') return '+' + Math.round(g.bonus * 100) + ' % Gewinn je aktivem Hof-Engel';
  return 'Ertrag aller Betriebe ×' + (g.faktor || 3);
}

/* Hof-Engel: neue Engel = floor(100 × √(Lebenszeit-Verdienst der Runde / NENNER)).
   NEUE EICHUNG v3 (26.12.2026, Chanties Wunsch „Engel sind zu schwer zu erreichen"):
   Der Nenner sinkt von 10^24 (v2) auf 2×10^21 – die 1-Engel-Schwelle liegt damit
   bei 2×10^17 € Runden-Verdienst statt 10^20 €. In der Optimal-Simulation ist
   der 1. Engel nach ~16 Min. möglich (v2: ~91 Min.), die erste Übergabe
   (Bot übergibt bei 25 Engeln) nach ~34 Min. (Zielkorridor 30–60 Min.), und
   Runde 2 braucht nur ~22 Min. – der Engel-Fluss wächst also deutlich.
   Bestehende Spielstände bekommen durch die neue Formel ggf. mehr schwebende
   Engel als bisher – das ist ein gewollter Buff, kein Fehler.
   Die Betriebs-Werte (Preise/Erträge/Dauern/Faktor 1,15) bleiben unverändert. */
const ENGEL_NENNER = 2e21;
const ENGEL_BONUS_PRO = 0.02; /* +2 % Ertrag je aktivem Engel (Basis-Stufe) */

/* Engel-Upgrades: werden mit Hof-Engeln bezahlt. Ausgegebene Engel zählen danach
   NICHT mehr für den Engel-Bonus. Einmalig kaufbar, bleiben bei Übergaben erhalten.
   effekt.engelSatz: Stufen-Logik – der höchste gekaufte Satz gilt (nicht additiv):
   2 % Basis, 4 % Verstärker, 6 % Buchhaltung, 8 % Aureole, 10 % Himmelsthron.
   Dazu kommen die Engel-Wirkungs-Boni aus den globalen Geld-Upgrades additiv obendrauf.
   effekt.betrieb: wirkt nur auf diesen Betrieb (Gewinn ×5).
   Die ersten 15 Einträge sind die handgebauten v3-Upgrades (IDs = Migration!),
   in v4 prozedural auf 150 fortgesetzt (Muster: Gewinn ×3, Tempo ×2,
   Betriebs-×5 im Wechsel der Betriebe, Engel-Satz-Stufen bis +40 %;
   Preise im ×1,32-Raster ab 2.500 Engeln). */
const ENGEL_UPGRADES_BASIS = [
  { id: 'giesskanne',  name: 'Goldene Gießkanne',     icon: '🌟', preis: 10,   text: 'Alle Gewinne ×3', effekt: { gewinn: 3 } },
  { id: 'turbo',       name: 'Turbo-Dünger',          icon: '⚡', preis: 25,   text: 'Alle Tempos ×2 – jeder Zyklus dauert nur halb so lang', effekt: { tempo: 2 } },
  { id: 'verstaerker', name: 'Engel-Verstärker',      icon: '✨', preis: 50,   text: 'Jeder aktive Engel gibt +4 % statt +2 %', effekt: { engelSatz: 0.04 } },
  { id: 'engel-eier',  name: 'Engel-Legehennen',      icon: '🥚', preis: 60,   text: 'Eierstand: Gewinne ×5', effekt: { betrieb: 0, gewinn: 5 } },
  { id: 'fluegel',     name: 'Flügel-Politur',        icon: '🪽', preis: 75,   text: 'Alle Gewinne ×3', effekt: { gewinn: 3 } },
  { id: 'harfe',       name: 'Goldene Harfe',         icon: '🎵', preis: 100,  text: 'Alle Tempos ×2 – jeder Zyklus dauert nur halb so lang', effekt: { tempo: 2 } },
  { id: 'engel-gemuese', name: 'Engel-Gemüsegarten',  icon: '🥕', preis: 120,  text: 'Gemüsestand: Gewinne ×5', effekt: { betrieb: 1, gewinn: 5 } },
  { id: 'traktor',     name: 'Goldener Traktor',      icon: '🚜', preis: 150,  text: 'Alle Gewinne ×3', effekt: { gewinn: 3 } },
  { id: 'engel-weizen', name: 'Engel-Weizenfeld',     icon: '🌾', preis: 250,  text: 'Weizenfeld: Gewinne ×5', effekt: { betrieb: 2, gewinn: 5 } },
  { id: 'wolke',       name: 'Wolken-Fuhrpark',       icon: '☁️', preis: 300,  text: 'Alle Gewinne ×3', effekt: { gewinn: 3 } },
  { id: 'buchhaltung', name: 'Himmlische Buchhaltung', icon: '📖', preis: 400, text: 'Jeder aktive Engel gibt +6 % statt +2 % (ersetzt schwächere Engel-Sätze, nicht zusätzlich)', effekt: { engelSatz: 0.06 } },
  { id: 'sonnenrad',   name: 'Sonnenrad',             icon: '☀️', preis: 600,  text: 'Alle Tempos ×2 – jeder Zyklus dauert nur halb so lang', effekt: { tempo: 2 } },
  { id: 'aureole',     name: 'Heiligenschein XL',     icon: '😇', preis: 800,  text: 'Jeder aktive Engel gibt +8 % statt +2 % (ersetzt schwächere Engel-Sätze, nicht zusätzlich)', effekt: { engelSatz: 0.08 } },
  { id: 'regenbogen',  name: 'Regenbogen-Brücke',     icon: '🌈', preis: 1500, text: 'Alle Gewinne ×3', effekt: { gewinn: 3 } },
  { id: 'thron',       name: 'Himmelsthron',          icon: '👑', preis: 2500, text: 'Jeder aktive Engel gibt +10 % statt +2 % (ersetzt schwächere Engel-Sätze, nicht zusätzlich)', effekt: { engelSatz: 0.10 } }
];
const ENGEL_STUFEN_GESAMT = 150;
const ENGEL_UPGRADES = (() => {
  const liste = ENGEL_UPGRADES_BASIS.slice();
  const ikonen = ['🌟', '⚡', '✨', '🚜', '☁️', '🌈', '😇', '👑'];
  for (let m = 1; liste.length < ENGEL_STUFEN_GESAMT; m++) {
    const nr = liste.length + 1;
    const preis = Math.round(2500 * Math.pow(1.32, m));
    const icon = ikonen[(m - 1) % ikonen.length];
    const art = (m - 1) % 4;
    if (art === 0) {
      liste.push({ id: 'werk-' + m, name: 'Engelwerk ' + nr, icon, preis, text: 'Alle Gewinne ×3', effekt: { gewinn: 3 } });
    } else if (art === 1) {
      liste.push({ id: 'werk-' + m, name: 'Engelwerk ' + nr, icon, preis, text: 'Alle Tempos ×2 – jeder Zyklus dauert nur halb so lang', effekt: { tempo: 2 } });
    } else if (art === 2) {
      const b = (m - 1) % BETRIEBE.length;
      liste.push({ id: 'werk-' + m, name: 'Engelwerk ' + nr, icon, preis, text: BETRIEBE[b].name + ': Gewinne ×5', effekt: { betrieb: b, gewinn: 5 } });
    } else {
      const satz = Math.min(0.40, 0.12 + 0.02 * Math.floor((m - 1) / 4));
      liste.push({ id: 'werk-' + m, name: 'Engelwerk ' + nr, icon, preis, text: 'Jeder aktive Engel gibt +' + Math.round(satz * 100) + ' % statt +2 % (ersetzt schwächere Engel-Sätze, nicht zusätzlich)', effekt: { engelSatz: satz } });
    }
  }
  return liste;
})();

/* ---------- Spielstand ---------- */

function neuerSpielstand() {
  return {
    version: 4,
    geld: BETRIEBE[0].basisPreis, /* genug für die erste Anlage */
    lebenszeitRunde: 0,            /* Verdienst seit der letzten Übergabe */
    lebenszeitGesamt: 0,           /* Verdienst aller Zeiten (Statistik) */
    engel: 0,                      /* AKTIVE Hof-Engel (zählen für den Bonus, bleiben für immer) */
    engelAusgegeben: 0,            /* für Engel-Upgrades ausgegebene Engel (kein Bonus mehr) */
    engelGesamtVerdient: 0,
    uebergaben: 0,
    betriebe: BETRIEBE.map(() => ({ anlagen: 0, zyklusStart: null })),
    leiter: BETRIEBE.map(() => false),
    leiterStufen: BETRIEBE.map(() => 1),              /* v4.4: Stufe 1 = altes Verhalten, kein Zusatzeffekt */
    leiterUpgrades: BETRIEBE.map(() => LEITER_UPGRADE_ARTEN.map(() => false)), /* v4.4: 3 je Leiter */
    leiterGlobalUpgrades: LEITER_GLOBAL_UPGRADES.reduce((o, g) => { o[g.id] = false; return o; }, {}), /* v4.4 */
    upgrades: BETRIEBE.map(() => UPGRADE_SCHWELLEN.map(() => false)),
    tempoUpgrades: BETRIEBE.map(() => TEMPO_UPGRADE_SCHWELLEN.map(() => false)),
    globalUpgrades: GLOBAL_UPGRADES.map(() => false),
    engelUpgrades: ENGEL_UPGRADES.reduce((o, eu) => { o[eu.id] = false; return o; }, {}),
    kaufMenge: 1,
    einstellungen: { sound: true, animationen: true },
    tagesbonusDatum: null,         /* v4.5: Berliner Datum ('JJJJ-MM-TT') des letzten abgehobenen Tagesbonus */
    erfolge: {},                   /* v4.5: Erfolg-ID → 'frei' (freigeschaltet) oder 'abgeholt' (Belohnung kassiert); übersteht Übergaben */
    spieltage: [],                 /* v4.5: Berliner Daten ('JJJJ-MM-TT'), an denen gespielt wurde (für den Erfolg „Treuer Hof") */
    statistik: { zyklen: 0, kaeufe: 0, spielzeitSek: 0 },
    erstelltAm: Date.now(),
    zuletztGespeichert: Date.now()
  };
}

/* Beliebiges (evtl. altes/kaputtes) Objekt in einen gültigen Stand überführen.
   Migration ist additiv: v1/v2-Felder werden positionsgleich übernommen
   (die ersten 6 Gewinn-Stufen und die ersten 6 globalen Upgrades sind in v3
   dieselben Einträge), neue Felder starten leer. */
function spielstandSicher(ro) {
  const s = neuerSpielstand();
  if (!ro || typeof ro !== 'object') return s;
  const zahl = (v, d) => (typeof v === 'number' && isFinite(v) && v >= 0 ? v : d);
  s.geld = zahl(ro.geld, s.geld);
  s.lebenszeitRunde = zahl(ro.lebenszeitRunde, 0);
  s.lebenszeitGesamt = zahl(ro.lebenszeitGesamt, 0);
  s.engel = Math.floor(zahl(ro.engel, 0));
  s.engelAusgegeben = Math.floor(zahl(ro.engelAusgegeben, 0));
  s.engelGesamtVerdient = Math.floor(zahl(ro.engelGesamtVerdient, 0));
  s.uebergaben = Math.floor(zahl(ro.uebergaben, 0));
  if (Array.isArray(ro.betriebe)) {
    ro.betriebe.forEach((b, i) => {
      if (i >= BETRIEBE.length || !b) return;
      s.betriebe[i].anlagen = Math.floor(zahl(b.anlagen, 0));
      s.betriebe[i].zyklusStart = (typeof b.zyklusStart === 'number' && isFinite(b.zyklusStart)) ? b.zyklusStart : null;
    });
  }
  if (Array.isArray(ro.leiter)) ro.leiter.forEach((v, i) => { if (i < BETRIEBE.length) s.leiter[i] = !!v; });
  /* v4.4: Leiter-Ausbau additiv migrieren – alte Stände kennen die Felder nicht,
     dann startet jeder Leiter auf Stufe 1 (kein Zusatzeffekt, Faktoren gleich). */
  if (Array.isArray(ro.leiterStufen)) {
    ro.leiterStufen.forEach((v, i) => {
      if (i >= BETRIEBE.length) return;
      const st = Math.floor(zahl(v, 1));
      s.leiterStufen[i] = Math.min(LEITER_MAX_STUFE, Math.max(1, st));
    });
  }
  if (Array.isArray(ro.leiterUpgrades)) {
    ro.leiterUpgrades.forEach((u, i) => {
      if (i >= BETRIEBE.length || !Array.isArray(u)) return;
      u.forEach((v, a) => { if (a < LEITER_UPGRADE_ARTEN.length) s.leiterUpgrades[i][a] = !!v; });
    });
  }
  if (ro.leiterGlobalUpgrades && typeof ro.leiterGlobalUpgrades === 'object') {
    LEITER_GLOBAL_UPGRADES.forEach(g => { s.leiterGlobalUpgrades[g.id] = !!ro.leiterGlobalUpgrades[g.id]; });
  }
  if (Array.isArray(ro.upgrades)) {
    ro.upgrades.forEach((u, i) => {
      if (i >= BETRIEBE.length || !Array.isArray(u)) return;
      u.forEach((v, j) => { if (j < UPGRADE_SCHWELLEN.length) s.upgrades[i][j] = !!v; });
    });
  }
  if (Array.isArray(ro.tempoUpgrades)) {
    ro.tempoUpgrades.forEach((u, i) => {
      if (i >= BETRIEBE.length || !Array.isArray(u)) return;
      u.forEach((v, j) => { if (j < TEMPO_UPGRADE_SCHWELLEN.length) s.tempoUpgrades[i][j] = !!v; });
    });
  }
  if (Array.isArray(ro.globalUpgrades)) ro.globalUpgrades.forEach((v, i) => { if (i < GLOBAL_UPGRADES.length) s.globalUpgrades[i] = !!v; });
  if (ro.engelUpgrades && typeof ro.engelUpgrades === 'object') {
    ENGEL_UPGRADES.forEach(eu => { s.engelUpgrades[eu.id] = !!ro.engelUpgrades[eu.id]; });
  }
  s.version = 4;
  if ([1, 10, 100].includes(ro.kaufMenge)) s.kaufMenge = ro.kaufMenge;
  if (ro.einstellungen && typeof ro.einstellungen === 'object') {
    s.einstellungen.sound = ro.einstellungen.sound !== false;
    s.einstellungen.animationen = ro.einstellungen.animationen !== false;
  }
  /* v4.5: Tagesbonus-Datum, Erfolge und Spieltage additiv migrieren.
     Fehlt das Tagesbonus-Datum (alle Stände vor v4.5), bleibt es null –
     der Bonus ist dann sofort abholbar. Erfolge werden nur mit bekannten
     IDs und gültigen Status-Werten übernommen. */
  s.tagesbonusDatum = (typeof ro.tagesbonusDatum === 'string' && ro.tagesbonusDatum) ? ro.tagesbonusDatum : null;
  s.erfolge = {};
  if (ro.erfolge && typeof ro.erfolge === 'object') {
    ERFOLGE.forEach(e => {
      if (ro.erfolge[e.id] === 'frei' || ro.erfolge[e.id] === 'abgeholt') s.erfolge[e.id] = ro.erfolge[e.id];
    });
  }
  s.spieltage = [];
  if (Array.isArray(ro.spieltage)) {
    const gesehen = new Set();
    ro.spieltage.forEach(d => {
      if (typeof d === 'string' && d && !gesehen.has(d)) { gesehen.add(d); s.spieltage.push(d); }
    });
    if (s.spieltage.length > 400) s.spieltage = s.spieltage.slice(-400);
  }
  if (ro.statistik && typeof ro.statistik === 'object') {
    s.statistik.zyklen = Math.floor(zahl(ro.statistik.zyklen, 0));
    s.statistik.kaeufe = Math.floor(zahl(ro.statistik.kaeufe, 0));
    s.statistik.spielzeitSek = zahl(ro.statistik.spielzeitSek, 0);
  }
  if (typeof ro.erstelltAm === 'number') s.erstelltAm = ro.erstelltAm;
  return s;
}

/* ---------- Ableitungen ---------- */

/* Basis-Satz je aktivem Engel aus den Engel-Upgrades (Stufen: höchster gilt). */
function engelSatzStufe(s) {
  let satz = ENGEL_BONUS_PRO;
  for (const eu of ENGEL_UPGRADES) {
    if (eu.effekt && eu.effekt.engelSatz && s.engelUpgrades && s.engelUpgrades[eu.id]) {
      satz = Math.max(satz, eu.effekt.engelSatz);
    }
  }
  return satz;
}
/* Zusatz-Satz je Engel aus den globalen Geld-Upgrades (Engel-Wirkung, additiv). */
function engelWirkungGeld(s) {
  let z = 0;
  GLOBAL_UPGRADES.forEach((g, j) => { if (g.art === 'engel' && s.globalUpgrades[j]) z += g.bonus; });
  return z;
}
/* Gesamt-Satz je aktivem Engel = Stufe (Engel-Upgrades) + Wirkung (Geld-Upgrades). */
function engelBonusPro(s) { return engelSatzStufe(s) + engelWirkungGeld(s); }
function engelFaktor(s) { return 1 + engelBonusPro(s) * s.engel; }

function meilensteineErreicht(anlagen) {
  let n = 0;
  for (const m of MEILENSTEINE) if (anlagen >= m) n++;
  return n;
}
function meilensteineNachArt(anlagen, art) {
  let n = 0;
  for (const m of MEILENSTEINE) if (anlagen >= m && meilensteinArt(m) === art) n++;
  return n;
}
function naechsterMeilenstein(anlagen) {
  for (const m of MEILENSTEINE) if (anlagen < m) return m;
  return null;
}

/* Kumulierte Spezial-Faktoren eines Betriebs bei `anlagen` Anlagen. */
function spezialFaktoren(anlagen) {
  let gewinn = 1, tempo = 1;
  for (const sm of SPEZIAL_MEILENSTEINE) {
    if (anlagen >= sm.schwelle) { gewinn *= sm.gewinn; tempo *= sm.tempo; }
  }
  return { gewinn, tempo };
}
function naechsterSpezialMeilenstein(anlagen) {
  for (const sm of SPEZIAL_MEILENSTEINE) if (anlagen < sm.schwelle) return sm;
  return null;
}
/* Kumulierte globale Spezial-Faktoren bei `gesamt` Anlagen insgesamt. */
function globalSpezialFaktoren(gesamt) {
  let gewinn = 1, tempo = 1;
  for (const sm of GLOBAL_SPEZIAL) {
    if (gesamt >= sm.schwelle) { gewinn *= sm.gewinn; tempo *= sm.tempo; }
  }
  return { gewinn, tempo };
}
function naechsterGlobalSpezial(gesamt) {
  for (const sm of GLOBAL_SPEZIAL) if (gesamt < sm.schwelle) return sm;
  return null;
}

/* ---------- Leiter-Faktoren (v4.4) ---------- */

/* Aktuelle Stufe eines Leiters (1..25). Alte Stände ohne das Feld → Stufe 1. */
function leiterStufe(s, i) {
  if (!Array.isArray(s.leiterStufen)) return 1;
  const st = Math.floor(s.leiterStufen[i] || 1);
  return Math.min(LEITER_MAX_STUFE, Math.max(1, st));
}
function leiterGlobalGekauft(s, id) { return !!(s.leiterGlobalUpgrades && s.leiterGlobalUpgrades[id]); }
function eingestellteLeiter(s) { return s.leiter.filter(Boolean).length; }
/* Stufen-Schritte, mit Akademie um +50 % verstärkt. */
function leiterGewinnSchritt(s) { return LEITER_GEWINN_SCHRITT * (leiterGlobalGekauft(s, 'akademie') ? 1.5 : 1); }
function leiterTempoSchritt(s) { return LEITER_TEMPO_SCHRITT * (leiterGlobalGekauft(s, 'akademie') ? 1.5 : 1); }
function leiterUpgradeGekauft(s, i, a) { return !!(Array.isArray(s.leiterUpgrades) && s.leiterUpgrades[i] && s.leiterUpgrades[i][a]); }

/* Gewinn-Faktor nur aus dem Leiter-Ausbau (Stufen + Schulung/Meisterbrief).
   Ohne Leiter oder auf Stufe 1 ohne Upgrades exakt 1 – Migration ändert nichts. */
function leiterGewinnFaktor(s, i) {
  if (!s.leiter[i]) return 1;
  let f = 1 + (leiterStufe(s, i) - 1) * leiterGewinnSchritt(s);
  LEITER_UPGRADE_ARTEN.forEach((art, a) => {
    if (art.art === 'gewinn' && leiterUpgradeGekauft(s, i, a)) f *= art.faktor;
  });
  return f;
}
/* Tempo-Faktor nur aus dem Leiter-Ausbau (5er-Stufen + Erfahrung). */
function leiterTempoFaktor(s, i) {
  if (!s.leiter[i]) return 1;
  let f = 1 + Math.floor(leiterStufe(s, i) / 5) * leiterTempoSchritt(s);
  LEITER_UPGRADE_ARTEN.forEach((art, a) => {
    if (art.art === 'tempo' && leiterUpgradeGekauft(s, i, a)) f *= art.faktor;
  });
  return f;
}

/* Gesamt-Tempo-Faktor eines Betriebs (größer = schneller). */
function tempoFaktor(s, i) {
  const a = s.betriebe[i].anlagen;
  let f = Math.pow(2, meilensteineNachArt(a, 'tempo'));
  f *= spezialFaktoren(a).tempo;
  s.tempoUpgrades[i].forEach(g => { if (g) f *= 2; });
  s.globalUpgrades.forEach((g, j) => { if (g && GLOBAL_UPGRADES[j].art === 'tempo') f *= 2; });
  f *= globalSpezialFaktoren(gesamtAnlagen(s)).tempo;
  for (const eu of ENGEL_UPGRADES) {
    if (eu.effekt && eu.effekt.tempo && s.engelUpgrades && s.engelUpgrades[eu.id]) f *= eu.effekt.tempo;
  }
  f *= leiterTempoFaktor(s, i); /* v4.4: Leiter-Ausbau */
  return f;
}

/* Sekunden für einen Zyklus (alle Tempo-Faktoren eingerechnet). */
function dauerSekunden(s, i) {
  return BETRIEBE[i].basisDauer / tempoFaktor(s, i);
}

/* Gewinn-Faktor eines Betriebs OHNE Anlagen-Zahl, Basis-Ertrag und Engel-Bonus:
   Gewinn-Meilensteine, Spezial-Meilensteine, Betriebs-/Global-Upgrades,
   globale Spezial-Meilensteine und Engel-Upgrades. */
function gewinnFaktor(s, i) {
  const a = s.betriebe[i].anlagen;
  let f = Math.pow(2, meilensteineNachArt(a, 'gewinn'));
  f *= spezialFaktoren(a).gewinn;
  s.upgrades[i].forEach((g, j) => { if (g) f *= UPGRADE_FAKTOREN[j]; });
  s.globalUpgrades.forEach((g, j) => { if (g && GLOBAL_UPGRADES[j].art === 'gewinn') f *= (GLOBAL_UPGRADES[j].faktor || 3); });
  f *= globalSpezialFaktoren(gesamtAnlagen(s)).gewinn;
  for (const eu of ENGEL_UPGRADES) {
    if (eu.effekt && eu.effekt.gewinn && s.engelUpgrades && s.engelUpgrades[eu.id] &&
        (eu.effekt.betrieb === undefined || eu.effekt.betrieb === i)) f *= eu.effekt.gewinn;
  }
  f *= leiterGewinnFaktor(s, i); /* v4.4: Leiter-Ausbau */
  return f;
}

/* Ertrag eines kompletten Zyklus (alle Anlagen, alle Multiplikatoren). */
function ertragProZyklus(s, i) {
  const b = s.betriebe[i];
  if (b.anlagen <= 0) return 0;
  return b.anlagen * BETRIEBE[i].basisErtrag * gewinnFaktor(s, i) * engelFaktor(s);
}

function gesamtAnlagen(s) { return s.betriebe.reduce((sum, b) => sum + b.anlagen, 0); }

/* Sichtbar: Betrieb 0 immer, sonst wenn der Vorgänger mindestens 1 Anlage hat.
   Zusätzlich ist immer der nächste noch nicht entdeckte Betrieb als Vorschau sichtbar. */
function betriebSichtbar(s, i) {
  if (i === 0) return true;
  return s.betriebe[i - 1].anlagen >= 1;
}
function betriebEntdeckt(s, i) { /* gekauft werden kann nur, was entdeckt ist */
  if (i === 0) return true;
  return s.betriebe[i - 1].anlagen >= 1 || s.betriebe[i].anlagen >= 1;
}

/* ---------- Kaufen ---------- */

function preisNaechste(i, anlagen) { return BETRIEBE[i].basisPreis * Math.pow(PREIS_FAKTOR, anlagen); }

/* Exakter Gesamtpreis für `menge` weitere Anlagen ab `anlagen`. */
function kaufPreis(i, anlagen, menge) {
  const start = preisNaechste(i, anlagen);
  return start * (Math.pow(PREIS_FAKTOR, menge) - 1) / (PREIS_FAKTOR - 1);
}

/* Größte Menge (bis obergrenze), die mit `geld` ab `anlagen` kaufbar ist. */
function maxKaufbar(i, anlagen, geld, obergrenze) {
  let m = 0;
  while (m < obergrenze && kaufPreis(i, anlagen, m + 1) <= geld) m++;
  return m;
}

function kaufen(s, i, menge) {
  if (!betriebEntdeckt(s, i) || menge < 1) return false;
  /* Max-Level: höchstens MAX_ANLAGEN Anlagen je Betrieb – Menge wird gedeckelt. */
  const rest = MAX_ANLAGEN - s.betriebe[i].anlagen;
  if (rest <= 0) return false;
  menge = Math.min(menge, rest);
  const preis = kaufPreis(i, s.betriebe[i].anlagen, menge);
  if (s.geld < preis) return false;
  s.geld -= preis;
  s.betriebe[i].anlagen += menge;
  s.statistik.kaeufe += menge;
  return true;
}

/* Einstellpreis eines Leiters – mit Personalrabatt (globales Leiter-Upgrade)
   25 % günstiger. Der Rabatt wirkt nur auf künftige Käufe. */
function leiterEinstellPreis(s, i) {
  return LEITER[i].preis * (leiterGlobalGekauft(s, 'personalrabatt') ? 0.75 : 1);
}

function leiterKaufen(s, i) {
  if (s.leiter[i] || s.betriebe[i].anlagen < 1) return false;
  const preis = leiterEinstellPreis(s, i);
  if (s.geld < preis) return false;
  s.geld -= preis;
  s.leiter[i] = true;
  if (Array.isArray(s.leiterStufen)) s.leiterStufen[i] = 1; /* startet immer auf Stufe 1 */
  /* Läuft gerade kein Zyklus, startet der Leiter sofort einen. */
  if (s.betriebe[i].zyklusStart === null) s.betriebe[i].zyklusStart = Date.now();
  return true;
}

/* ---------- Leiter-Ausbau kaufen (v4.4) ---------- */

/* Kosten der NÄCHSTEN Stufe (von der aktuellen Stufe k auf k+1):
   Einstellpreis × LEITER_STUFEN_KOSTEN_BASIS × WACHSTUM^(k−1), mit Personalrabatt −25 %. */
function leiterStufenPreis(s, i) {
  const k = leiterStufe(s, i);
  if (k >= LEITER_MAX_STUFE) return Infinity;
  return LEITER[i].preis * LEITER_STUFEN_KOSTEN_BASIS * Math.pow(LEITER_STUFEN_KOSTEN_WACHSTUM, k - 1) * (leiterGlobalGekauft(s, 'personalrabatt') ? 0.75 : 1);
}
function leiterStufeKaufen(s, i) {
  if (!s.leiter[i]) return false;
  if (!Array.isArray(s.leiterStufen)) s.leiterStufen = BETRIEBE.map(() => 1);
  if (leiterStufe(s, i) >= LEITER_MAX_STUFE) return false;
  const p = leiterStufenPreis(s, i);
  if (s.geld < p) return false;
  s.geld -= p;
  s.leiterStufen[i] = leiterStufe(s, i) + 1;
  return true;
}

/* Preis-Basis der Leiter-Upgrades: Die Bauplan-Preise (10×/50×/250×
   Einstellpreis, alle 30 zusammen nur ~5,8×10^11 €) waren in der Simulation
   praktisch kostenlos und drückten die 1. Übergabe zusammen mit den Stufen
   auf unter 23 Min. – deshalb wie bei den Stufen ein per Simulation
   kalibrierter fester Multiplikator auf die Bauplan-Preise (mit ihm:
   1. Übergabe 30,4 Min., Schulung & Erfahrung in Runde 1 erreichbar,
   Meisterbrief bleibt über die Stufen-Schwelle 15 ein späteres Ziel). */
const LEITER_UPGRADE_PREIS_BASIS = 100000000;
function leiterUpgradePreis(i, a) { return LEITER[i].preis * LEITER_UPGRADE_ARTEN[a].preisFaktor * LEITER_UPGRADE_PREIS_BASIS; }
function leiterUpgradeVerfuegbar(s, i, a) {
  return s.leiter[i] && !leiterUpgradeGekauft(s, i, a) && leiterStufe(s, i) >= LEITER_UPGRADE_ARTEN[a].stufeMin;
}
function leiterUpgradeKaufen(s, i, a) {
  if (!leiterUpgradeVerfuegbar(s, i, a)) return false;
  const p = leiterUpgradePreis(i, a);
  if (s.geld < p) return false;
  s.geld -= p;
  if (!Array.isArray(s.leiterUpgrades)) s.leiterUpgrades = BETRIEBE.map(() => LEITER_UPGRADE_ARTEN.map(() => false));
  s.leiterUpgrades[i][a] = true;
  return true;
}

function leiterGlobalUpgrade(id) { return LEITER_GLOBAL_UPGRADES.find(g => g.id === id) || null; }
function leiterGlobalVerfuegbar(s, id) {
  const g = leiterGlobalUpgrade(id);
  return !!g && !leiterGlobalGekauft(s, id) && eingestellteLeiter(s) >= g.minLeiter;
}
function leiterGlobalKaufen(s, id) {
  if (!leiterGlobalVerfuegbar(s, id)) return false;
  const g = leiterGlobalUpgrade(id);
  if (s.geld < g.preis) return false;
  s.geld -= g.preis;
  if (!s.leiterGlobalUpgrades || typeof s.leiterGlobalUpgrades !== 'object') {
    s.leiterGlobalUpgrades = LEITER_GLOBAL_UPGRADES.reduce((o, x) => { o[x.id] = false; return o; }, {});
  }
  s.leiterGlobalUpgrades[id] = true;
  return true;
}

/* Zähler für den Leiter-Ausbau: 30 Leiter-Upgrades + 3 globale Leiter-Upgrades.
   Wird getrennt vom großen Cash-Upgrade-Zähler (1.640) ausgewiesen. */
function leiterUpgradesZaehler(s) {
  let gekauft = 0;
  if (Array.isArray(s.leiterUpgrades)) s.leiterUpgrades.forEach(u => { if (Array.isArray(u)) u.forEach(v => { if (v) gekauft++; }); });
  LEITER_GLOBAL_UPGRADES.forEach(g => { if (leiterGlobalGekauft(s, g.id)) gekauft++; });
  return { gekauft, gesamt: BETRIEBE.length * LEITER_UPGRADE_ARTEN.length + LEITER_GLOBAL_UPGRADES.length };
}

/* ---------- Sammel-Kauf: Leiter-Stufen (v4.4) ----------
   „⚡ Alle Leiter verbessern" wertet alle leistbaren Leiter-Stufen auf –
   günstigste nächste Stufe zuerst (wie beim Alles-kaufen der Upgrades).
   Die Zähl-Funktion simuliert mit lokalen Kopien (Geld + Stufen), ohne den
   Stand zu verändern; Stufen-Käufe verändern keine anderen Preise, deshalb
   ist die Simulation exakt. */

function kaufbareLeiterStufen(s) {
  let geld = s.geld, anzahl = 0, gesamtPreis = 0;
  const stufen = BETRIEBE.map((_, i) => leiterStufe(s, i));
  const rabatt = leiterGlobalGekauft(s, 'personalrabatt') ? 0.75 : 1;
  for (;;) {
    let bester = -1, bestPreis = Infinity;
    BETRIEBE.forEach((_, i) => {
      if (!s.leiter[i] || stufen[i] >= LEITER_MAX_STUFE) return;
      const p = LEITER[i].preis * LEITER_STUFEN_KOSTEN_BASIS * Math.pow(LEITER_STUFEN_KOSTEN_WACHSTUM, stufen[i] - 1) * rabatt;
      if (p < bestPreis) { bestPreis = p; bester = i; }
    });
    if (bester < 0 || bestPreis > geld) break;
    geld -= bestPreis; gesamtPreis += bestPreis; anzahl++; stufen[bester]++;
  }
  return { anzahl, gesamtPreis };
}

/* Kauft alle leistbaren Leiter-Stufen (günstigste zuerst) über die
   Einzelkauf-Funktion. Liefert {anzahl, gesamtPreis}. */
function alleLeiterStufenKaufen(s) {
  let anzahl = 0, gesamtPreis = 0;
  for (;;) {
    let bester = -1, bestPreis = Infinity;
    BETRIEBE.forEach((_, i) => {
      if (!s.leiter[i] || leiterStufe(s, i) >= LEITER_MAX_STUFE) return;
      const p = leiterStufenPreis(s, i);
      if (p < bestPreis) { bestPreis = p; bester = i; }
    });
    if (bester < 0) break;
    if (!leiterStufeKaufen(s, bester)) break;
    anzahl++; gesamtPreis += bestPreis;
  }
  return { anzahl, gesamtPreis };
}

function upgradeVerfuegbar(s, i, j) {
  return !s.upgrades[i][j] && s.betriebe[i].anlagen >= UPGRADE_SCHWELLEN[j];
}
function upgradePreis(i, j) { return BETRIEBE[i].basisPreis * upgradePreisFaktor(j); }
function upgradeKaufen(s, i, j) {
  if (!upgradeVerfuegbar(s, i, j)) return false;
  const p = upgradePreis(i, j);
  if (s.geld < p) return false;
  s.geld -= p;
  s.upgrades[i][j] = true;
  return true;
}

function tempoUpgradeVerfuegbar(s, i, j) {
  return !s.tempoUpgrades[i][j] && s.betriebe[i].anlagen >= TEMPO_UPGRADE_SCHWELLEN[j];
}
function tempoUpgradePreis(i, j) { return BETRIEBE[i].basisPreis * tempoUpgradePreisFaktor(j); }
function tempoUpgradeKaufen(s, i, j) {
  if (!tempoUpgradeVerfuegbar(s, i, j)) return false;
  const p = tempoUpgradePreis(i, j);
  if (s.geld < p) return false;
  s.geld -= p;
  s.tempoUpgrades[i][j] = true;
  return true;
}

function globalUpgradeVerfuegbar(s, j) {
  return !s.globalUpgrades[j] && gesamtAnlagen(s) >= GLOBAL_UPGRADES[j].schwelle;
}
function globalUpgradeKaufen(s, j) {
  if (!globalUpgradeVerfuegbar(s, j)) return false;
  if (s.geld < GLOBAL_UPGRADES[j].preis) return false;
  s.geld -= GLOBAL_UPGRADES[j].preis;
  s.globalUpgrades[j] = true;
  return true;
}

/* ---------- Engel-Upgrades (mit Engeln bezahlen) ---------- */

function engelUpgrade(id) { return ENGEL_UPGRADES.find(e => e.id === id) || null; }
function engelUpgradeGekauft(s, id) { return !!(s.engelUpgrades && s.engelUpgrades[id]); }
function engelUpgradeKaufbar(s, id) {
  const eu = engelUpgrade(id);
  return !!eu && !engelUpgradeGekauft(s, id) && s.engel >= eu.preis;
}
function engelUpgradeKaufen(s, id) {
  if (!engelUpgradeKaufbar(s, id)) return false;
  const eu = engelUpgrade(id);
  s.engel -= eu.preis;               /* ausgegebene Engel geben keinen Bonus mehr */
  s.engelAusgegeben += eu.preis;
  s.engelUpgrades[id] = true;
  return true;
}

/* ---------- Alles kaufen (v4.2) ----------
   Ein Knopf kauft ALLE aktuell freigeschalteten und leistbaren Upgrades auf
   einmal – günstigste zuerst, damit das Geld optimal verteilt wird.
   Die Kauf-Funktionen rufen exakt die Einzelkauf-Funktionen oben auf
   (gleiche Schwellen, Preise, Effekte, keine Doppelzählung).
   Die Zähl-Funktionen simulieren denselben Ablauf mit einer lokalen
   Geld-/Engel-Kopie, ohne den Stand zu verändern – so stimmt die Zahl auf
   dem Knopf immer mit dem überein, was der Kauf wirklich kaufen würde.
   (Upgrade-Käufe verändern weder Anlagen-Zahlen noch Preise oder Schwellen,
   deshalb ist die Simulation exakt.) */

function geldUpgradeKandidaten(s) {
  const liste = [];
  BETRIEBE.forEach((_, i) => {
    UPGRADE_SCHWELLEN.forEach((_, j) => {
      if (upgradeVerfuegbar(s, i, j)) liste.push({ art: 'gewinn', i, j, preis: upgradePreis(i, j) });
    });
    TEMPO_UPGRADE_SCHWELLEN.forEach((_, j) => {
      if (tempoUpgradeVerfuegbar(s, i, j)) liste.push({ art: 'tempo', i, j, preis: tempoUpgradePreis(i, j) });
    });
  });
  GLOBAL_UPGRADES.forEach((g, j) => {
    if (globalUpgradeVerfuegbar(s, j)) liste.push({ art: 'global', j, preis: g.preis });
  });
  liste.sort((a, b) => a.preis - b.preis); /* günstigste zuerst */
  return liste;
}

/* Wie viele Geld-Upgrades ein „Alles kaufen" jetzt kaufen würde + Gesamtpreis. */
function kaufbareGeldUpgrades(s) {
  let geld = s.geld, anzahl = 0, gesamtPreis = 0;
  for (const k of geldUpgradeKandidaten(s)) {
    if (k.preis <= geld) { geld -= k.preis; anzahl++; gesamtPreis += k.preis; }
  }
  return { anzahl, gesamtPreis };
}

/* Kauft alle leistbaren Geld-Upgrades (günstigste zuerst) über die
   Einzelkauf-Funktionen. Liefert {anzahl, gesamtPreis}. */
function alleGeldUpgradesKaufen(s) {
  let anzahl = 0, gesamtPreis = 0;
  for (const k of geldUpgradeKandidaten(s)) {
    let okKauf = false;
    if (k.art === 'gewinn') okKauf = upgradeKaufen(s, k.i, k.j);
    else if (k.art === 'tempo') okKauf = tempoUpgradeKaufen(s, k.i, k.j);
    else okKauf = globalUpgradeKaufen(s, k.j);
    if (okKauf) { anzahl++; gesamtPreis += k.preis; }
  }
  return { anzahl, gesamtPreis };
}

function engelUpgradeKandidaten(s) {
  return ENGEL_UPGRADES
    .filter(eu => !engelUpgradeGekauft(s, eu.id))
    .map(eu => ({ id: eu.id, preis: eu.preis }))
    .sort((a, b) => a.preis - b.preis); /* günstigste zuerst */
}

/* Wie viele Engel-Upgrades ein „Alles kaufen" jetzt kaufen würde + Gesamtkosten in Engeln. */
function kaufbareEngelUpgrades(s) {
  let engel = s.engel, anzahl = 0, gesamtPreis = 0;
  for (const k of engelUpgradeKandidaten(s)) {
    if (k.preis <= engel) { engel -= k.preis; anzahl++; gesamtPreis += k.preis; }
  }
  return { anzahl, gesamtPreis };
}

/* Kauft alle leistbaren Engel-Upgrades (günstigste zuerst) über die
   Einzelkauf-Funktion. Liefert {anzahl, gesamtPreis} (in Engeln). */
function alleEngelUpgradesKaufen(s) {
  let anzahl = 0, gesamtPreis = 0;
  for (const k of engelUpgradeKandidaten(s)) {
    if (engelUpgradeKaufen(s, k.id)) { anzahl++; gesamtPreis += k.preis; }
  }
  return { anzahl, gesamtPreis };
}

/* Zähler für die Upgrades-Ansicht: nur kaufbare Cash-Upgrades
   (Betriebs-Gewinn + Betriebs-Tempo + global). Engel-Upgrades und
   Spezial-Meilensteine werden getrennt ausgewiesen. */
function upgradesZaehler(s) {
  let gekauft = 0;
  s.upgrades.forEach(u => u.forEach(g => { if (g) gekauft++; }));
  s.tempoUpgrades.forEach(u => u.forEach(g => { if (g) gekauft++; }));
  s.globalUpgrades.forEach(g => { if (g) gekauft++; });
  return {
    gekauft,
    gesamt: BETRIEBE.length * (UPGRADE_SCHWELLEN.length + TEMPO_UPGRADE_SCHWELLEN.length) + GLOBAL_UPGRADES.length
  };
}
function betriebUpgradesZaehler(s, i) {
  let gekauft = 0;
  s.upgrades[i].forEach(g => { if (g) gekauft++; });
  s.tempoUpgrades[i].forEach(g => { if (g) gekauft++; });
  return { gekauft, gesamt: UPGRADE_SCHWELLEN.length + TEMPO_UPGRADE_SCHWELLEN.length };
}
function engelUpgradesZaehler(s) {
  let gekauft = 0;
  ENGEL_UPGRADES.forEach(eu => { if (engelUpgradeGekauft(s, eu.id)) gekauft++; });
  return { gekauft, gesamt: ENGEL_UPGRADES.length };
}

/* ---------- Zyklen ---------- */

function zyklusLaeuft(s, i) { return s.betriebe[i].zyklusStart !== null; }

function zyklusStarten(s, i, jetzt) {
  const b = s.betriebe[i];
  if (b.anlagen < 1 || b.zyklusStart !== null) return false;
  b.zyklusStart = (typeof jetzt === 'number') ? jetzt : Date.now();
  return true;
}

/* Fortschritt 0..1 des laufenden Zyklus (für Balken), null wenn keiner läuft. */
function zyklusFortschritt(s, i, jetzt) {
  const b = s.betriebe[i];
  if (b.zyklusStart === null) return null;
  const dauerMs = dauerSekunden(s, i) * 1000;
  const f = ((jetzt - b.zyklusStart) / dauerMs);
  return Math.max(0, Math.min(1, f));
}

/* Alle fälligen Zyklen abrechnen (Tick + Offline). Liefert {verdienst, zyklen}.
   Mit Leiter: so viele volle Zyklen wie in die Zeit passen, Rest läuft weiter.
   Ohne Leiter: höchstens ein Zyklus, danach Stillstand.
   v4.4: Mit `offline = true` (nur der Willkommen-zurück-Lauf beim App-Start)
   und gekauftem globalen Leiter-Upgrade „Zweite Schicht" zählen Leiter-
   Betriebe die Abwesenheit doppelt (doppelte Geschwindigkeit): Die virtuelle
   vergangene Zeit verdoppelt sich, der Rest im laufenden Zyklus wird exakt
   halbiert zurückgerechnet. Das Ergebnis meldet zweiteSchicht: true, sobald
   ein Leiter-Betrieb so mindestens einen Zyklus geschafft hat. */
function abrechnen(s, jetzt, offline) {
  let verdienst = 0, zyklen = 0, zweiteSchichtAktiv = false;
  const doppelt = !!offline && leiterGlobalGekauft(s, 'zweite-schicht');
  BETRIEBE.forEach((_, i) => {
    const b = s.betriebe[i];
    if (b.zyklusStart === null || b.anlagen < 1) return;
    const dauerMs = dauerSekunden(s, i) * 1000;
    const vergangen = jetzt - b.zyklusStart;
    const ertrag = ertragProZyklus(s, i);
    if (s.leiter[i] && doppelt) {
      /* Doppelte Geschwindigkeit: Zyklus ist schon nach halber Dauer fertig. */
      const virtuell = vergangen * 2;
      if (virtuell < dauerMs) return;
      const n = Math.floor(virtuell / dauerMs);
      verdienst += n * ertrag;
      zyklen += n;
      zweiteSchichtAktiv = true;
      b.zyklusStart = jetzt - (virtuell - n * dauerMs) / 2;
      return;
    }
    if (vergangen < dauerMs) return;
    if (s.leiter[i]) {
      const n = Math.floor(vergangen / dauerMs);
      verdienst += n * ertrag;
      zyklen += n;
      b.zyklusStart += n * dauerMs;
    } else {
      verdienst += ertrag;
      zyklen += 1;
      b.zyklusStart = null;
    }
  });
  if (verdienst > 0) {
    s.geld += verdienst;
    s.lebenszeitRunde += verdienst;
    s.lebenszeitGesamt += verdienst;
    s.statistik.zyklen += zyklen;
  }
  return { verdienst, zyklen, zweiteSchicht: zweiteSchichtAktiv };
}

/* ---------- Hof-Engel / Übergabe ---------- */

function engelFuerUebergabe(s) {
  return Math.floor(100 * Math.sqrt(s.lebenszeitRunde / ENGEL_NENNER));
}

function uebergabe(s) {
  const neue = engelFuerUebergabe(s);
  if (neue < 1) return 0;
  const behalten = {
    engel: s.engel + neue,
    engelAusgegeben: s.engelAusgegeben,
    engelUpgrades: s.engelUpgrades,
    engelGesamtVerdient: s.engelGesamtVerdient + neue,
    uebergaben: s.uebergaben + 1,
    lebenszeitGesamt: s.lebenszeitGesamt,
    einstellungen: s.einstellungen,
    statistik: s.statistik,
    erfolge: s.erfolge,               /* v4.5: Erfolge bleiben bei Übergaben erhalten */
    tagesbonusDatum: s.tagesbonusDatum, /* v4.5: kein zweiter Tagesbonus durch eine Übergabe am selben Tag */
    spieltage: s.spieltage,           /* v4.5: gespielte Tage bleiben erhalten */
    erstelltAm: s.erstelltAm
  };
  const frisch = neuerSpielstand();
  Object.assign(s, frisch, behalten);
  s.geld = frisch.geld;
  return neue;
}

/* ---------- Berliner Datum (für Tagesbonus & Spieltage, v4.5) ----------
   Der Tageswechsel zählt nach Berliner Zeit (Europe/Berlin), nicht nach
   UTC und nicht nach der Handy-Zeitzone. Intl mit fester Zeitzone liefert
   das in Browser und Node gleichermaßen. */
const BERLIN_DATUM_FMT = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' });
const BERLIN_ZEIT_FMT = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
/* Berliner Kalendertag zu einem Zeitstempel als 'JJJJ-MM-TT'. */
function berlinDatum(ms) { return BERLIN_DATUM_FMT.format(new Date(ms)); }
/* Millisekunden bis zur nächsten Berliner Mitternacht (für den Countdown).
   Gerechnet aus der Berliner Wanduhr-Zeit; nur an den zwei Zeitumstellungs-
   Tagen im Jahr kann die Anzeige um die Umstellungs-Stunde abweichen. */
function msBisBerlinerMitternacht(ms) {
  const teile = {};
  for (const p of BERLIN_ZEIT_FMT.formatToParts(new Date(ms))) teile[p.type] = p.value;
  const h = (parseInt(teile.hour, 10) || 0) % 24;
  const m = parseInt(teile.minute, 10) || 0;
  const sek = parseInt(teile.second, 10) || 0;
  return ((23 - h) * 3600 + (59 - m) * 60 + (60 - sek)) * 1000 - (ms % 1000);
}
/* Merkt den heutigen Berliner Tag als Spieltag (für den Erfolg „Treuer Hof").
   Liefert true, wenn der Tag neu eingetragen wurde. */
function spieltagMerken(s, jetztMs) {
  if (!Array.isArray(s.spieltage)) s.spieltage = [];
  const d = berlinDatum(jetztMs);
  if (s.spieltage.includes(d)) return false;
  s.spieltage.push(d);
  if (s.spieltage.length > 400) s.spieltage = s.spieltage.slice(-400);
  return true;
}

/* ---------- Tagesbonus (v4.5) ----------
   Einmal pro Berliner Kalendertag abholbar. Der Betrag ist eine Stunde
   Verdienst der LAUFENDEN Betriebe – das sind die Betriebe mit Leiter,
   denn nur sie produzieren von allein weiter. Gibt es noch keine laufenden
   Betriebe, zahlt der Bonus ehrlich einen Mindestbetrag:
   100 € × (1 + Gesamt-Anlagen/10), gerundet.
   Der Bonus zählt nur als Geld (nicht als „Verdienst" für Engel/Statistik),
   damit er die Engel-Formel nicht zusätzlich beschleunigt. */
function laufenderVerdienstProStunde(s) {
  let rate = 0;
  BETRIEBE.forEach((_, i) => {
    if (s.leiter[i] && s.betriebe[i].anlagen >= 1) {
      rate += ertragProZyklus(s, i) / dauerSekunden(s, i) * 3600;
    }
  });
  return rate;
}
function tagesbonusMindestbetrag(s) { return Math.round(100 * (1 + gesamtAnlagen(s) / 10)); }
function tagesbonusBetrag(s) {
  const rate = laufenderVerdienstProStunde(s);
  return rate > 0 ? Math.round(rate) : tagesbonusMindestbetrag(s);
}
function tagesbonusVerfuegbar(s, jetztMs) {
  return s.tagesbonusDatum !== berlinDatum(jetztMs);
}
/* Holt den Bonus ab: zahlt den Betrag aufs Geld und merkt sich den Berliner
   Tag. Liefert den ausgezahlten Betrag (0, wenn heute schon abgeholt). */
function tagesbonusAbholen(s, jetztMs) {
  if (!tagesbonusVerfuegbar(s, jetztMs)) return 0;
  const betrag = tagesbonusBetrag(s);
  s.geld += betrag;
  s.tagesbonusDatum = berlinDatum(jetztMs);
  return betrag;
}

/* ---------- Erfolge (v4.5) ----------
   20 Erfolge mit deutscher Beschreibung und einmaliger Belohnung.
   Sie schalten sich automatisch frei, sobald ihre Bedingung erfüllt ist;
   die Belohnung gibt es erst beim Abholen (Knopf in den Freischaltungen).
   Erfolge stehen in einem eigenen Spielstand-Bereich (s.erfolge) und
   bleiben bei Hof-Übergaben erhalten.
   Geld-Belohnungen zählen nur als Geld (nicht als „Verdienst");
   Engel-Belohnungen erhöhen nur die AKTIVEN Engel, nicht die Statistik
   „Engel insgesamt geholt" – sonst würden sich Engel-Erfolge selbst
   weiterschalten (Kaskade). */
const ERFOLGE = [
  { id: 'erster-leiter',        icon: '🧑‍🌾', name: 'Teamstart',        text: 'Stelle deinen ersten Leiter ein.',                              ziel: 1,       aktuell: s => eingestellteLeiter(s),                    belohnung: { geld: 5000 } },
  { id: 'alle-leiter',          icon: '👥', name: 'Volle Mannschaft', text: 'Alle 10 Leiter gleichzeitig eingestellt.',                      ziel: 10,      aktuell: s => eingestellteLeiter(s),                    belohnung: { geld: 5e12 } },
  { id: 'anlagen-100',          icon: '🏭', name: 'Hundert voll',     text: 'Baue insgesamt 100 Anlagen in einer Runde.',                    ziel: 100,     aktuell: s => gesamtAnlagen(s),                         belohnung: { geld: 50000 } },
  { id: 'anlagen-1000',         icon: '🏘️', name: 'Tausender-Marke',  text: 'Baue insgesamt 1.000 Anlagen in einer Runde.',                  ziel: 1000,    aktuell: s => gesamtAnlagen(s),                         belohnung: { geld: 5e6 } },
  { id: 'anlagen-10000',        icon: '🏙️', name: 'Zehntausend!',     text: 'Baue insgesamt 10.000 Anlagen in einer Runde.',                 ziel: 10000,   aktuell: s => gesamtAnlagen(s),                         belohnung: { geld: 5e8 } },
  { id: 'engel-10',             icon: '👼', name: 'Engel-Anfänger',   text: 'Hole insgesamt 10 Hof-Engel bei Übergaben.',                    ziel: 10,      aktuell: s => s.engelGesamtVerdient,                    belohnung: { engel: 2 } },
  { id: 'engel-100',            icon: '😇', name: 'Engel-Sammler',    text: 'Hole insgesamt 100 Hof-Engel bei Übergaben.',                   ziel: 100,     aktuell: s => s.engelGesamtVerdient,                    belohnung: { engel: 10 } },
  { id: 'engel-1000',           icon: '🌟', name: 'Engel-Legende',    text: 'Hole insgesamt 1.000 Hof-Engel bei Übergaben.',                 ziel: 1000,    aktuell: s => s.engelGesamtVerdient,                    belohnung: { engel: 50 } },
  { id: 'uebergaben-5',         icon: '🔄', name: 'Neustart-Profi',   text: 'Übergib deinen Hof 5 Mal.',                                     ziel: 5,       aktuell: s => s.uebergaben,                             belohnung: { geld: 1e9 } },
  { id: 'uebergaben-25',        icon: '♻️', name: 'Serien-Gründer',   text: 'Übergib deinen Hof 25 Mal.',                                    ziel: 25,      aktuell: s => s.uebergaben,                             belohnung: { geld: 1e11 } },
  { id: 'uebergaben-100',       icon: '🏆', name: 'Übergabe-König',   text: 'Übergib deinen Hof 100 Mal.',                                   ziel: 100,     aktuell: s => s.uebergaben,                             belohnung: { engel: 25 } },
  { id: 'erster-meisterbrief',  icon: '🎓', name: 'Meisterprüfung',   text: 'Kaufe deinen ersten Meisterbrief bei einem Leiter.',            ziel: 1,       aktuell: s => (Array.isArray(s.leiterUpgrades) ? s.leiterUpgrades.reduce((n, u) => n + (Array.isArray(u) && u[2] ? 1 : 0), 0) : 0), belohnung: { geld: 1e12 } },
  { id: 'verdienst-runde-bio',  icon: '💰', name: 'Bio.-Runde',       text: 'Verdiene 1 Bio. € in einer einzigen Runde.',                    ziel: 1e12,    aktuell: s => s.lebenszeitRunde,                        belohnung: { geld: 1e10 } },
  { id: 'verdienst-runde-brd',  icon: '💎', name: 'Brd.-Runde',       text: 'Verdiene 1 Brd. € in einer einzigen Runde.',                    ziel: 1e15,    aktuell: s => s.lebenszeitRunde,                        belohnung: { geld: 1e12 } },
  { id: 'verdienst-gesamt-qui', icon: '🌌', name: 'Qui.-Karriere',    text: 'Verdiene insgesamt 1 Qui. € (alle Runden zusammen).',           ziel: 1e18,    aktuell: s => s.lebenszeitGesamt,                       belohnung: { geld: 1e14 } },
  { id: 'spieltage-7',          icon: '📅', name: 'Treuer Hof',       text: 'Spiele an 7 verschiedenen Tagen.',                              ziel: 7,       aktuell: s => (Array.isArray(s.spieltage) ? s.spieltage.length : 0), belohnung: { geld: 1e6 } },
  { id: 'zyklen-1000',          icon: '🔁', name: 'Tausend Zyklen',   text: 'Schließe 1.000 Produktions-Zyklen ab.',                         ziel: 1000,    aktuell: s => (s.statistik ? s.statistik.zyklen : 0),   belohnung: { geld: 100000 } },
  { id: 'zyklen-100000',        icon: '⚙️', name: 'Zyklen-Maschine',  text: 'Schließe 100.000 Produktions-Zyklen ab.',                       ziel: 100000,  aktuell: s => (s.statistik ? s.statistik.zyklen : 0),   belohnung: { geld: 5e7 } },
  { id: 'leiter-stufe-10',      icon: '📈', name: 'Aufsteiger',       text: 'Bringe einen Leiter auf Stufe 10.',                             ziel: 10,      aktuell: s => BETRIEBE.reduce((mx, _, i) => Math.max(mx, leiterStufe(s, i)), 0), belohnung: { geld: 1e13 } },
  { id: 'erstes-engel-upgrade', icon: '✨', name: 'Himmlischer Einkauf', text: 'Kaufe dein erstes Engel-Upgrade.',                           ziel: 1,       aktuell: s => engelUpgradesZaehler(s).gekauft,          belohnung: { engel: 5 } }
];
function erfolgDef(id) { return ERFOLGE.find(e => e.id === id) || null; }
/* Status eines Erfolgs: 'frei' (freigeschaltet, Belohnung offen),
   'abgeholt' (Belohnung kassiert) oder null (noch gesperrt). */
function erfolgStatus(s, id) { return (s.erfolge && s.erfolge[id]) || null; }
/* Prüft alle Bedingungen und schaltet neu erfüllte Erfolge frei.
   Liefert die Liste der NEU freigeschalteten Erfolge (für Feier-Meldungen). */
function erfolgePruefen(s) {
  if (!s.erfolge || typeof s.erfolge !== 'object') s.erfolge = {};
  const neu = [];
  for (const e of ERFOLGE) {
    if (s.erfolge[e.id]) continue;
    let ist = 0;
    try { ist = e.aktuell(s) || 0; } catch (err) { ist = 0; }
    if (ist >= e.ziel) { s.erfolge[e.id] = 'frei'; neu.push(e); }
  }
  return neu;
}
/* Holt die Belohnung eines freigeschalteten Erfolgs ab (nur einmal).
   Liefert die Belohnung ({geld} oder {engel}) oder null. */
function erfolgAbholen(s, id) {
  const e = erfolgDef(id);
  if (!e || erfolgStatus(s, id) !== 'frei') return null;
  s.erfolge[id] = 'abgeholt';
  if (e.belohnung.geld) s.geld += e.belohnung.geld;
  if (e.belohnung.engel) s.engel += e.belohnung.engel;
  return e.belohnung;
}
function erfolgeZaehler(s) {
  let freigeschaltet = 0, abgeholt = 0;
  ERFOLGE.forEach(e => {
    const st = erfolgStatus(s, e.id);
    if (st === 'frei') freigeschaltet++;
    else if (st === 'abgeholt') { freigeschaltet++; abgeholt++; }
  });
  return { freigeschaltet, abgeholt, gesamt: ERFOLGE.length };
}
function erfolgBelohnungText(e) {
  if (e.belohnung.geld) return formatGeld(e.belohnung.geld);
  if (e.belohnung.engel) return '+' + e.belohnung.engel + ' 👼 Hof-Engel';
  return '';
}

/* ---------- Zahlenformat (deutsch, mit Einheiten) ---------- */

const EINHEITEN = [
  { wert: 1e18, name: 'Qui.' },
  { wert: 1e15, name: 'Brd.' },
  { wert: 1e12, name: 'Bio.' },
  { wert: 1e9,  name: 'Mrd.' },
  { wert: 1e6,  name: 'Mio.' },
  { wert: 1e3,  name: 'Tsd.' }
];

function deutsch(x, stellen) {
  return x.toLocaleString('de-DE', { minimumFractionDigits: stellen, maximumFractionDigits: stellen });
}

function formatZahl(x) {
  if (!isFinite(x)) return '∞';
  if (x < 0) return '-' + formatZahl(-x);
  if (x < 1000) {
    /* Kleine Beträge: ganze Euro, außer es gibt echte Cent-Reste. */
    return deutsch(Math.floor(x), 0);
  }
  for (const e of EINHEITEN) {
    if (x >= e.wert) {
      const v = x / e.wert;
      const stellen = v >= 100 ? 0 : (v >= 10 ? 1 : 2);
      return deutsch(v, stellen) + ' ' + e.name;
    }
  }
  return deutsch(Math.floor(x), 0);
}

function formatGeld(x) { return formatZahl(x) + ' €'; }

/* Dauer hübsch: 1 Sek., 3 Sek., 2 Min., 1 Std. 5 Min. */
function formatDauer(sek) {
  if (sek < 60) return deutsch(Math.round(sek * 10) / 10, sek % 1 ? 1 : 0) + ' Sek.';
  if (sek < 3600) {
    const m = Math.floor(sek / 60), r = Math.round(sek % 60);
    return r ? m + ' Min. ' + r + ' Sek.' : m + ' Min.';
  }
  const h = Math.floor(sek / 3600), m = Math.round((sek % 3600) / 60);
  return m ? h + ' Std. ' + m + ' Min.' : h + ' Std.';
}

/* ---------- Exporte ---------- */

const API = {
  PREIS_FAKTOR, MAX_ANLAGEN, BETRIEBE, LEITER, MEILENSTEINE, MEILENSTEIN_ARTEN, meilensteinArt,
  LEITER_MAX_STUFE, LEITER_GEWINN_SCHRITT, LEITER_TEMPO_SCHRITT, LEITER_STUFEN_KOSTEN_BASIS, LEITER_STUFEN_KOSTEN_WACHSTUM, LEITER_UPGRADE_PREIS_BASIS,
  LEITER_UPGRADE_ARTEN, LEITER_UPGRADE_NAMEN, leiterUpgradeName, leiterUpgradeText, LEITER_GLOBAL_UPGRADES,
  SPEZIAL_MEILENSTEINE, GLOBAL_SPEZIAL,
  UPGRADE_SCHWELLEN, UPGRADE_FAKTOREN, upgradePreisFaktor, upgradeName,
  TEMPO_UPGRADE_SCHWELLEN, tempoUpgradePreisFaktor, tempoUpgradeName, TEMPO_UPGRADE_NAMEN,
  UPGRADE_NAMEN, GLOBAL_UPGRADES, globalUpgradeText, ENGEL_NENNER, ENGEL_BONUS_PRO, ENGEL_UPGRADES,
  neuerSpielstand, spielstandSicher, engelFaktor, engelBonusPro, engelSatzStufe, engelWirkungGeld,
  leiterStufe, leiterGlobalGekauft, eingestellteLeiter, leiterGewinnSchritt, leiterTempoSchritt,
  leiterUpgradeGekauft, leiterGewinnFaktor, leiterTempoFaktor,
  meilensteineErreicht, meilensteineNachArt, naechsterMeilenstein,
  spezialFaktoren, naechsterSpezialMeilenstein, globalSpezialFaktoren, naechsterGlobalSpezial,
  tempoFaktor, gewinnFaktor,
  dauerSekunden, ertragProZyklus, gesamtAnlagen, betriebSichtbar, betriebEntdeckt,
  preisNaechste, kaufPreis, maxKaufbar, kaufen, leiterKaufen, leiterEinstellPreis,
  leiterStufenPreis, leiterStufeKaufen,
  leiterUpgradePreis, leiterUpgradeVerfuegbar, leiterUpgradeKaufen,
  leiterGlobalUpgrade, leiterGlobalVerfuegbar, leiterGlobalKaufen, leiterUpgradesZaehler,
  kaufbareLeiterStufen, alleLeiterStufenKaufen,
  upgradeVerfuegbar, upgradePreis, upgradeKaufen,
  tempoUpgradeVerfuegbar, tempoUpgradePreis, tempoUpgradeKaufen,
  globalUpgradeVerfuegbar, globalUpgradeKaufen,
  engelUpgrade, engelUpgradeGekauft, engelUpgradeKaufbar, engelUpgradeKaufen,
  kaufbareGeldUpgrades, alleGeldUpgradesKaufen, kaufbareEngelUpgrades, alleEngelUpgradesKaufen,
  upgradesZaehler, betriebUpgradesZaehler, engelUpgradesZaehler,
  zyklusLaeuft, zyklusStarten, zyklusFortschritt, abrechnen,
  engelFuerUebergabe, uebergabe, formatZahl, formatGeld, formatDauer,
  GLOBAL_UPGRADES_V45,
  berlinDatum, msBisBerlinerMitternacht, spieltagMerken,
  laufenderVerdienstProStunde, tagesbonusMindestbetrag, tagesbonusBetrag, tagesbonusVerfuegbar, tagesbonusAbholen,
  ERFOLGE, erfolgDef, erfolgStatus, erfolgePruefen, erfolgAbholen, erfolgeZaehler, erfolgBelohnungText
};

if (typeof module !== 'undefined' && module.exports) module.exports = API;
if (typeof window !== 'undefined') window.HK = API;
