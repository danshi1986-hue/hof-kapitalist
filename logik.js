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
   mit 20 Erfolgen, das Hof-Übergaben übersteht.
   v4.6 (26.12.2026, Chanties Kritik „die Zahlen sind utopisch groß –
   richte dich an den anderen Spielen aus, mehr Leiter-Updates, Gold-Status"):
   ZAHLEN NEU AUSGERICHTET nach dem Vorbild Adventure Capitalist (dort:
   Engel = 150 × √(Verdienst/10^15), +2 % je Engel, Upgrade-Preise wachsen
   ungefähr so schnell wie der Verdienst, den sie freischalten): Die
   utopischen Preis-Leitern wurden abgeflacht – Leiter-Stufen wachsen nach
   den ersten Stufen nur noch sanft (Stufe 100 statt 25), die 5 globalen
   Upgrades aus v4.5 kosten 100× weniger und öffnen bei erreichbaren
   Anlagen-Zahlen, die prozedurale Global-Leiter wächst mit ×3 statt ×60
   je Art-Schritt, die Engel-Werk-Preise flachen nach dem 6. Schritt auf
   ×1,03 ab, die tiefen Betriebs-Upgrade-Preise wachsen langsamer.
   BESTANDSSCHUTZ: Kein Preis wurde erhöht, kein gekaufter Effekt
   abgeschwächt – bestehende Spielstände stehen nach der Migration
   nirgendwo schlechter da (per Test geprüft). Dazu: Leiter-Stufen bis
   100, 3 weitere Upgrades je Leiter (60 gesamt), 3 weitere Team-Upgrades
   (6 gesamt) und der neue 👑 GOLD-STATUS: 7 Ränge nach Lebenszeit-
   Verdienst (Bronze → Legende) mit dauerhaftem Gewinn-Bonus, der
   Hof-Übergaben übersteht. NACHTRAG (Chantis Screenshot aus v4.5):
   Zahlenformat ohne Obergrenze (Einheiten bis 10^123, nie Ziffern-
   ketten oder e+-Schreibweise), Layout-Schutz für lange Zahlen und
   ein Engel-SOFT-CAP: Bis 1.000 Engel zählt jeder voll, darüber
   wächst die wirksame Engel-Zahl nur noch logarithmisch – Chanties
   ~10^20 aktive Engel zeigten sonst „+1,09…e+61 %" Bonus an.
   v4.7 (26.12.2026, Chanties Wunsch „noch mehr Leiter und Engel –
   mach am besten alle nochmal 100-mal mehr als jetzt"): LEITER und
   ENGEL-UPGRADES massiv vervielfacht. Leiter-Stufen jetzt bis 250
   (Wachstum hinter Stufe 100 noch sanfter: ×1,04/×1,03/×1,02 – alle
   Faktoren bis Stufe 100 unverändert). Leiter-Upgrades von 66 auf
   666: Die 66 handgebauten (60 je-Leiter + 6 Team) bleiben an ihren
   Positionen, danach 60 prozedurale „Ausbaustufen" je Leiter im
   bewährten Muster (Gewinn ×3 / Tempo ×2 / Gewinn ×2 im Wechsel,
   Schwellen bis Stufe 250, Preise ×1,3 je Stufe ab dem Legendenbrief).
   Engel-Upgrades von 150 auf 1.500: Die 150 bisherigen bleiben
   unverändert (IDs = Migration), die bewährte Generator-Logik läuft
   einfach weiter (gleiche Effekt-Rotation, gleiches abgeflachtes
   Preis-Raster ×1,03 je Schritt – das letzte Engelwerk kostet so
   ~1,4×10^23 Engel, ein ehrliches Fernziel; KEINE Rückkehr zu den
   alten 10^19-Preisen der Zwischenschritte). Betriebs-Basiswerte,
   Engel-Formel und der Soft-Cap bleiben unverändert; Bestandsschutz
   wie immer per Test geprüft (kein Stand wird schlechter).
   v4.8 (26.12.2026, DRINGENDER HOTFIX – Chanties Screenshot aus v4.7:
   bei ihm war ALLES „∞"): URSACHE: Mit allen 1.500 Engel-Upgrades
   (davon ~750 Gewinn-Werke ×3/×5) wuchs das Faktor-Produkt in
   gewinnFaktor() über die größte darstellbare JavaScript-Zahl
   (~1,8×10^308) hinaus → Ertrag = Infinity → abrechnen() schrieb
   Infinity in Geld und Runden-Verdienst → die Übergabe-Formel machte
   daraus Infinity Engel → danach waren auch Geld und Preise ∞
   (Anlagen-Preise laufen schon ab ~5.100 Anlagen über: 1,15^n).
   FIX 1 – SÄTTIGENDE ARITHMETIK: Zentrale Obergrenze MAX_WERT
   (1×10^300) mit gedeckelt()/malDeckeln() an allen zentralen
   Rechenstellen (Faktor-Produkte in gewinnFaktor/tempoFaktor/
   Leiter-Faktoren, Ertrag pro Zyklus, abrechnen, Übergabe,
   Anlagen-Preise, Tagesbonus, Erfolgs-Belohnungen). Alle Faktoren
   sind ≥ 1, deshalb ist das Deckelungsergebnis exakt das Minimum
   aus echtem Wert und Grenze – normale Spielstände rechnen exakt
   wie bisher (per Simulations- und Faktor-Tests geprüft).
   FIX 2 – REPARATUR kaputter Stände in spielstandSicher(): Nicht-
   endliche Kernwerte (Infinity/NaN bzw. null – so landet Infinity
   nach JSON-Speicherung im Speicher) werden ehrlich ersetzt:
   Engel aus dem Lebenszeit-Verdienst rückgerechnet, mindestens
   aber 1,69×10^69 (Chanties letzter bestätigter Stand aus v4.6);
   Geld → 1×10^60 €; Verdienste → zum reparierten Engel-Stand
   passende endliche Werte. Der Stand bekommt dann das Kennzeichen
   `repariert`, die App zeigt einmalig einen ehrlichen Hinweis.
   Reparatur ist idempotent und lässt gesunde Stände unverändert.
   ZUSATZ (Chanti, 26.12.2026, 22:09 Uhr): Kaufmengen-Taste ×1000
   als vierte Stufe neben ×1/×10/×100 – Kauf-Logik, Preis und
   Cap-Verhalten (99.999) laufen wie bei den bisherigen Stufen über
   stand.kaufMenge, die Auswahl wird wie gehabt gespeichert. */
'use strict';

/* ---------- Konstanten ---------- */

const PREIS_FAKTOR = 1.15;

/* Max-Level (v4): höchstens 99.999 Anlagen je Betrieb – hartes Kauf-Cap. */
const MAX_ANLAGEN = 99999;

/* ---------- Sättigende Arithmetik (v4.8-Hotfix) ----------
   MAX_WERT ist die zentrale Obergrenze für JEDEN Spielwert (Geld,
   Engel, Faktoren, Preise, Erträge). Sie liegt bewusst deutlich unter
   der größten JavaScript-Zahl (~1,8×10^308), damit auch Summen und
   Produkte zweier Grenzwerte nicht mehr überlaufen können, bevor sie
   gedeckelt werden. gedeckelt(x) klemmt einen Wert in den Bereich
   [−MAX_WERT, +MAX_WERT] (NaN → 0, ±Infinity → ±MAX_WERT);
   malDeckeln(a, b) multipliziert sättigend. Da alle Spiel-Faktoren
   ≥ 1 sind, ist das Ergebnis exakt min(echter Wert, MAX_WERT). */
const MAX_WERT = 1e300;
function gedeckelt(x) {
  if (typeof x !== 'number' || isNaN(x)) return 0;
  if (x > MAX_WERT) return MAX_WERT;
  if (x < -MAX_WERT) return -MAX_WERT;
  return x;
}
function malDeckeln(a, b) { return gedeckelt(a * b); }

/* Reparatur-Ersatzwerte für kaputte Spielstände (v4.8, siehe
   spielstandSicher): Geld-Ersatz für die laufende Runde und die
   Mindest-Engel-Zahl = Chanties letzter bestätigter Stand aus dem
   v4.6-Screenshot (1,69 Duovigint. Engel = 1,69×10^69). */
const REPARATUR_GELD = 1e60;
const REPARATUR_MIN_ENGEL = 1.69e69;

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

/* ---------- Leiter-Ausbau (v4.4, in v4.6 stark erweitert) ----------
   Jeder eingestellte Leiter hat eine Stufe von 1 bis LEITER_MAX_STUFE.
   Stufe 1 = exakt das alte Verhalten (nur Dauerlauf, KEIN Zusatzeffekt).
   Jede weitere Stufe gibt seinem Betrieb Gewinn +25 % (eigener Faktor),
   jede 5. Stufe (5, 10, 15, …, 250) zusätzlich Tempo +10 %.
   Die „Führungskräfte-Akademie" (globales Leiter-Upgrade) verstärkt beide
   Stufen-Schritte um +50 % (Gewinn +37,5 %, Tempo +15 %), das
   „Elite-Training" (v4.6) legt noch einmal +50 % obendrauf (zusammen:
   Gewinn +50 %, Tempo +20 % je Schritt). */
const LEITER_MAX_STUFE = 250; /* v4.7: 250 statt 100 – Chanti hatte wieder alle durch */
const LEITER_GEWINN_SCHRITT = 0.25; /* +25 % Gewinn je Stufe über 1 */
const LEITER_TEMPO_SCHRITT = 0.10;  /* +10 % Tempo je volle 5 Stufen */
/* Kosten der nächsten Stufe ab Stufe k: Einstellpreis × FAKTOR(k).
   KALIBRIERUNG v4.4 (historisch): Basis 2×10^9 und Wachstum ×5 je Stufe –
   mit der ×5-Leiter kostete die Stufe 25 aber schon Einstellpreis ×
   1,2×10^26 (für Direktorin Dana ~10^35 €) – „utopisch groß" (Chanti,
   v4.6). NEU in v4.6: Die Stufen 2–6 behalten exakt die alten Preise
   (Basis × 5^(k−1) – so bleibt das frühe Spiel unverändert und die
   1. Übergabe im Korridor), danach flacht das Wachstum wie bei der
   Vorlage Adventure Capitalist deutlich ab: ×1,35 (bis Stufe 15),
   ×1,15 (bis 30), ×1,10 (bis 60), ×1,06 (bis 100). Der Faktor für die
   Stufe 100 liegt damit bei ~3,5×10^16 statt ~10^85 (alte ×5-Fortsetzung) –
   tiefe Stufen sind Langzeit-Ziele in Stunden/Tagen statt in
   astronomischen Summen. Kein Stufen-Preis wurde gegenüber v4.5 erhöht.
   v4.7: Max-Stufe 250 – hinter Stufe 100 wächst es noch sanfter weiter
   (×1,04 bis 150, ×1,03 bis 200, ×1,02 bis 250). Die Faktoren bis
   Stufe 100 bleiben dadurch exakt gleich (per Test geprüft); der
   Faktor für Stufe 250 liegt bei ~3,0×10^18 (für Direktorin Dana
   ~4,5×10^27 €, für Hühner-Hilde ~3,0×10^21 €) – Fernziele, aber in
   derselben Größenordnung wie die späten Upgrade-Leitern. */
const LEITER_STUFEN_KOSTEN_BASIS = 2000000000;
const LEITER_STUFEN_KOSTEN_WACHSTUM = 5; /* gilt nur noch für die ersten Stufen (Preise der Stufen 2–6 wie in v4.5) */
/* Wachstums-Segmente ab Stufe k (Kauf von Stufe k auf k+1): [ab k, Faktor]. */
const LEITER_STUFEN_WACHSTUM_AB = [[5, 1.35], [15, 1.15], [30, 1.10], [60, 1.06], [100, 1.04], [150, 1.03], [200, 1.02]]; /* v4.7: Segmente ab 100 ergänzt */
function leiterStufenWachstum(k) {
  let g = LEITER_STUFEN_KOSTEN_WACHSTUM;
  for (const seg of LEITER_STUFEN_WACHSTUM_AB) if (k >= seg[0]) g = seg[1];
  return g;
}
/* FAKTOR(k) für k = 1..249 (Kosten der Stufe k+1 = Einstellpreis × FAKTOR(k)). */
const LEITER_STUFEN_FAKTOREN = (() => {
  const f = [0, LEITER_STUFEN_KOSTEN_BASIS];
  for (let k = 1; k < LEITER_MAX_STUFE; k++) f[k + 1] = f[k] * leiterStufenWachstum(k);
  return f;
})();
function leiterStufenFaktor(k) { return LEITER_STUFEN_FAKTOREN[k]; }

/* Einmalige Upgrades je Leiter (Geld), an seine Stufe geknüpft:
   (a) Schulung – Gewinn ×2, ab Stufe 3, 10× Einstellpreis
   (b) Erfahrung – Tempo ×2, ab Stufe 8, 50× Einstellpreis
   (c) Meisterbrief – Gewinn ×3, ab Stufe 15, 250× Einstellpreis
   (d) Vertiefung – Gewinn ×3, ab Stufe 30, 500× Einstellpreis (v4.6)
   (e) Meisterschaft – Tempo ×2, ab Stufe 50, 2.500× Einstellpreis (v4.6)
   (f) Legendenbrief – Gewinn ×3, ab Stufe 75, 10.000× Einstellpreis (v4.6)
   Zusammen 60 Leiter-Upgrades. Die Reihenfolge ist Migration: Die ersten
   3 Einträge bleiben an ihren Positionen, die v4.6-Arten hängen hinten an.
   Der Personalrabatt gilt NICHT für sie (er senkt nur Einstell- und
   Stufen-Kosten).
   v4.7: Dahinter 60 prozedurale „Ausbaustufen" je Leiter (n = 1..60,
   Positionen 6..65) – zusammen 66 Arten je Leiter, also 660 Leiter-
   Upgrades + 6 Team-Upgrades = 666 gesamt. Muster wie gehabt im
   Dreier-Wechsel: Gewinn ×3, Tempo ×2, Gewinn ×2. Die Schwellen
   verteilen sich gleichmäßig von Stufe 83 bis zur neuen Max-Stufe 250,
   die Preis-Faktoren wachsen ab dem Legendenbrief (10.000) sanft mit
   ×1,3 je Ausbaustufe (letzte: ~6,9×10^10 × Einstellpreis – für
   Direktorin Dana ~1,0×10^27 €, also in der Größenordnung ihrer
   tiefen Stufen-Preise). Namen: „Ausbaustufe N" (siehe
   leiterUpgradeName). */
const LEITER_UPGRADE_ARTEN_BASIS = [
  { id: 'schulung',      stufeMin: 3,  preisFaktor: 10,    art: 'gewinn', faktor: 2 },
  { id: 'erfahrung',     stufeMin: 8,  preisFaktor: 50,    art: 'tempo',  faktor: 2 },
  { id: 'meisterbrief',  stufeMin: 15, preisFaktor: 250,   art: 'gewinn', faktor: 3 },
  { id: 'vertiefung',    stufeMin: 30, preisFaktor: 500,   art: 'gewinn', faktor: 3 },
  { id: 'meisterschaft', stufeMin: 50, preisFaktor: 2500,  art: 'tempo',  faktor: 2 },
  { id: 'legendenbrief', stufeMin: 75, preisFaktor: 10000, art: 'gewinn', faktor: 3 }
];
const LEITER_UPGRADE_FORTSETZUNG = 60; /* v4.7: Ausbaustufen je Leiter */
const LEITER_UPGRADE_ARTEN = (() => {
  const liste = LEITER_UPGRADE_ARTEN_BASIS.slice();
  for (let n = 1; n <= LEITER_UPGRADE_FORTSETZUNG; n++) {
    const stufeMin = Math.min(LEITER_MAX_STUFE, 80 + Math.round(n * 170 / LEITER_UPGRADE_FORTSETZUNG));
    const muster = (n - 1) % 3; /* 0: Gewinn ×3 · 1: Tempo ×2 · 2: Gewinn ×2 */
    liste.push({
      id: 'ausbau-' + n,
      stufeMin,
      preisFaktor: Math.round(10000 * Math.pow(1.3, n)),
      art: muster === 1 ? 'tempo' : 'gewinn',
      faktor: muster === 1 ? 2 : (muster === 0 ? 3 : 2)
    });
  }
  return liste;
})();
/* Eigene Namen je Leiter und Art: [Schulung, Erfahrung, Meisterbrief,
   Vertiefung, Meisterschaft, Legendenbrief] je Leiter-Index.
   Die 60 Ausbaustufen (v4.7) heißen systematisch „Ausbaustufe N". */
const LEITER_UPGRADE_NAMEN = [
  ['Eierkunde-Schulung',        'Erfahrung: Sammelrunde im Schlaf', 'Meisterbrief der Legehennen',   'Vertiefung: Lege-Rhythmus',        'Meisterschaft: Flinke Hände',       'Legendenbrief der Legehennen'],
  ['Marktverkauf-Schulung',     'Erfahrung: Markt im Schlaf',       'Meisterbrief des Markthandels', 'Vertiefung: Kundenflüsterer',      'Meisterschaft: Markt-Turbo',        'Legendenbrief des Markthandels'],
  ['Getreidekunde-Schulung',    'Erfahrung: Ernte im Schlaf',       'Meisterbrief des Getreidebaus', 'Vertiefung: Korn-Analyse',         'Meisterschaft: Ernte-Turbo',        'Legendenbrief des Getreidebaus'],
  ['Maiskunde-Schulung',        'Erfahrung: Mais im Schlaf',        'Meisterbrief des Maisbaus',     'Vertiefung: Mais-Genetik',         'Meisterschaft: Kolben-Turbo',       'Legendenbrief des Maisbaus'],
  ['Viehhaltungs-Schulung',     'Erfahrung: Stall im Schlaf',       'Meisterbrief der Viehhaltung',  'Vertiefung: Herden-Feintuning',    'Meisterschaft: Stall-Turbo',        'Legendenbrief der Viehhaltung'],
  ['Imker-Schulung',            'Erfahrung: Bienen im Schlaf',      'Meisterbrief der Imkerei',      'Vertiefung: Schwarm-Verstehen',    'Meisterschaft: Bienen-Turbo',       'Legendenbrief der Imkerei'],
  ['Weinbau-Schulung',          'Erfahrung: Reben im Schlaf',       'Meisterbrief des Weinbaus',     'Vertiefung: Reben-Feinschnitt',    'Meisterschaft: Lese-Turbo',         'Legendenbrief des Weinbaus'],
  ['Molkerei-Schulung',         'Erfahrung: Molkerei im Schlaf',    'Meisterbrief der Molkerei',     'Vertiefung: Milch-Feintuning',     'Meisterschaft: Abfüll-Turbo',       'Legendenbrief der Molkerei'],
  ['Maschinentechnik-Schulung', 'Erfahrung: Schrauben im Schlaf',   'Meisterbrief der Landtechnik',  'Vertiefung: Präzisions-Schrauben', 'Meisterschaft: Werkstatt-Turbo',    'Legendenbrief der Landtechnik'],
  ['Management-Schulung',       'Erfahrung: Konzern im Schlaf',     'Meisterbrief der Konzernführung', 'Vertiefung: Konzern-Strategie',  'Meisterschaft: Management-Turbo',   'Legendenbrief der Konzernführung']
];
function leiterUpgradeName(i, a) {
  if (a < LEITER_UPGRADE_NAMEN[i].length) return LEITER_UPGRADE_NAMEN[i][a];
  return 'Ausbaustufe ' + (a - LEITER_UPGRADE_NAMEN[i].length + 1); /* v4.7: prozedurale Fortsetzung */
}
function leiterUpgradeText(a) {
  const art = LEITER_UPGRADE_ARTEN[a];
  return (art.art === 'gewinn' ? 'Gewinn seines Betriebs ×' : 'Tempo seines Betriebs ×') + art.faktor +
    ' · braucht Leiter-Stufe ' + art.stufeMin;
}

/* Globale Leiter-Upgrades (einmalig, Geld, eigene Karte in der Leiter-Ansicht).
   Voraussetzung: so viele Leiter eingestellt. Der Personalrabatt wirkt nur
   auf künftige Käufe (Einstellung + Stufen), nie rückwirkend. */
const LEITER_GLOBAL_UPGRADES = [
  { id: 'akademie',       name: 'Führungskräfte-Akademie', preis: 100000000,  minLeiter: 5,  text: 'Alle Leiter-Stufen-Effekte +50 % stärker (Gewinn-Schritt +37,5 % statt +25 %, Tempo-Schritt +15 % statt +10 %)' },
  { id: 'personalrabatt', name: 'Personalrabatt',          preis: 10000000,   minLeiter: 2,  text: 'Alle Leiter-Einstell- und Stufen-Kosten −25 % (nur für künftige Käufe, keine Rückerstattung)' },
  { id: 'zweite-schicht', name: 'Zweite Schicht',          preis: 1000000000, minLeiter: 8,  text: 'Betriebe mit Leiter produzieren offline doppelt so schnell' },
  /* v4.6: 3 weitere Team-Upgrades (IDs ans Ende gehängt = Migration bleibt positionsgleich). */
  { id: 'stufenrabatt',   name: 'Stufen-Rabatt',           preis: 500000000000,    minLeiter: 4,  text: 'Alle Leiter-Stufen kosten 25 % weniger (wirkt zusätzlich zum Personalrabatt – zusammen −43,75 %)' },
  { id: 'elite-training', name: 'Elite-Training',          preis: 5000000000000,   minLeiter: 6,  text: 'Alle Leiter-Stufen-Effekte noch einmal +50 % stärker (mit der Akademie zusammen: Gewinn-Schritt +50 %, Tempo-Schritt +20 %)' },
  { id: 'nacht-team',     name: 'Nacht-Team',              preis: 50000000000000,  minLeiter: 10, text: 'Betriebe mit Leiter produzieren offline dreifach so schnell (mit der Zweiten Schicht zusammen; ohne sie doppelt)' }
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
/* Preis-Faktor der Gewinn-Stufen: Stufen 1–13 (j = 0..12) wie bisher
   10 × 5^j, danach (v4.6, Zahlen-Neuausrichtung) nur noch ×2,2 je Stufe
   statt ×5 – die alte ×5-Leiter erreichte bei Stufe 120 Faktor 10×5^119
   (~10^84, „utopisch groß"). Kein Preis der Stufen 1–13 ändert sich. */
function upgradePreisFaktor(j) {
  return j <= 12 ? 10 * Math.pow(5, j) : 10 * Math.pow(5, 12) * Math.pow(2.2, j - 12);
}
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
/* Preis-Faktor der Tempo-Stufen: Stufen 1–4 (j = 0..3) wie bisher
   500 × 50^j, danach (v4.6) nur noch ×2,5 je Stufe statt ×50 – die alte
   Leiter endete bei Faktor 500×50^29 (~10^52). Stufen 1–4 unverändert. */
function tempoUpgradePreisFaktor(j) {
  return j <= 3 ? 500 * Math.pow(50, j) : 500 * Math.pow(50, 3) * Math.pow(2.5, j - 3);
}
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
   Arten im Wechsel Gewinn/Gewinn/Tempo/Engel. Preise je Art-Schritt:
   bis v4.5 ×60 (letzte Gewinn-Stufe ~10^104 € – „utopisch groß"),
   seit v4.6 nur noch ×3 – das entspricht dem Verdienst-Wachstum, das
   ein Gewinn-Upgrade selbst freischaltet (×3), wie bei der Vorlage
   Adventure Capitalist: Jede weitere Stufe bleibt damit in ähnlicher
   Spar-Zeit erreichbar statt exponentiell wegzulaufen. */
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
      preis: basisPreis[art] * Math.pow(3, zaehler[art]), /* v4.6: ×3 statt ×60 (siehe Kopf-Kommentar der globalen Upgrades) */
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
   PREIS-KALIBRIERUNG v4.5 (historisch): Die Preise wurden per Simulation
   auf 5×10^19 … 5×10^23 angehoben, weil die ursprünglich vorgesehenen
   Preise die 1. Übergabe auf 18,0 Min. gedrückt hätten.
   NEU-KALIBRIERUNG v4.6 (Chanti: „die Zahlen sind utopisch groß"): Die
   v4.5-Preise waren für echte Spieler praktisch unerreichbar (Goldene
   Zeiten: 5×10^23 € ≈ 4.000 komplette Runden-Verdienste). Deshalb sind
   alle fünf deutlich günstiger (÷2,5 bis ÷250 gegenüber v4.5) und die
   Schwellen auf erreichbare Werte gesenkt bzw. gehalten
   (750 / 1.500 / 2.000 / 3.000 / 4.500 Anlagen). ACHTUNG Pacing: Eine
   erste Fassung (÷100 überall) drückte die simulierte 1. Übergabe auf
   20,6 Min. – Marketing (×3 auf ALLES) und Express-Logistik (Tempo ×2)
   wirkten schon in Runde 1 zu früh. Die Endpreise sind deshalb so
   gewählt, dass beide in Runde 1 erst ganz am Ende erschwinglich
   werden (Marketing 2×10^19 € ≈ 16 % des Runden-Verdienstes), in
   späteren Runden aber schnell erreichbar sind – die Simulation hält
   den Korridor 30–75 Min. für die 1. Übergabe (siehe Test).
   Wer eines der Upgrades schon gekauft hat, behält es unverändert. */
const GLOBAL_UPGRADES_V45 = [
  { name: 'Marketing-Abteilung', schwelle: 750,  preis: 2e19, art: 'gewinn' },
  { name: 'Express-Logistik',    schwelle: 1500, preis: 2e19, art: 'tempo' },
  { name: 'Forschungs-Labor',    schwelle: 2000, preis: 1e20, art: 'gewinn' },
  { name: 'KI-Hofverwaltung',    schwelle: 3000, preis: 2e20, art: 'gewinn', faktor: 4 },
  { name: 'Goldene Zeiten',      schwelle: 4500, preis: 1e21, art: 'engel', bonus: 0.02 }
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
   Betriebs-×5 im Wechsel der Betriebe, Engel-Satz-Stufen bis +40 %),
   in v4.7 mit derselben Logik auf 1.500 verlängert.
   Preise: bis v4.5 durchgehend 2.500 × 1,32^m – das letzte Engelwerk
   kostete damit ~10^19 Engel („utopisch groß", in keiner Spielzeit
   erreichbar). Seit v4.6 wächst der Preis nur bis Schritt 6 im
   ×1,32-Raster (wie bisher, 13.225 Engel) und danach sanft mit ×1,03
   je Schritt – das letzte Engelwerk kostet so ~600.000 Engel, ein
   ehrliches Fernziel für Langzeit-Spieler. Kein Preis wurde erhöht.
   v4.7: Dieselbe Generator-Logik läuft bis 1.500 weiter (Effekt-
   Rotation und Preis-Raster unverändert, Engel-Satz weiter bei +40 %
   gedeckelt). Zwischenpreise: Engelwerk 500 ≈ 1,9×10^10 Engel,
   Engelwerk 1.000 ≈ 4,9×10^16 Engel, Engelwerk 1.500 ≈ 1,3×10^23
   Engel – der ferne Schwanz ist ein Langzeit-Ziel für Extrem-Stände
   wie Chanties (10^69 Engel), die ersten 150 Preise sind exakt die
   aus v4.6 (Bestandsschutz). */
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
const ENGEL_STUFEN_GESAMT = 1500; /* v4.7: 1.500 statt 150 – Generator-Logik unverändert weitergelaufen */
const ENGEL_UPGRADES = (() => {
  const liste = ENGEL_UPGRADES_BASIS.slice();
  const ikonen = ['🌟', '⚡', '✨', '🚜', '☁️', '🌈', '😇', '👑'];
  for (let m = 1; liste.length < ENGEL_STUFEN_GESAMT; m++) {
    const nr = liste.length + 1;
    /* v4.6: ×1,32 nur bis Schritt 6, danach ×1,03 (siehe Kommentar oben). */
    const preis = Math.round(2500 * Math.pow(1.32, Math.min(m, 6)) * Math.pow(1.03, Math.max(0, m - 6)));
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

/* Effekt-Teillisten (v4.7, reine Rechen-Optimierung): Die Faktor-Funktionen
   unten laufen bei 1.500 Engel-Upgrades sonst je Aufruf über die ganze
   Liste. Sie durchsuchen jetzt nur die Werke ihrer eigenen Effekt-Art –
   die Reihenfolge der Multiplikationen (und damit jedes Ergebnis) bleibt
   exakt gleich, es entfallen nur die von vornherein nicht passenden
   Einträge. */
const ENGEL_WERKE_GEWINN = ENGEL_UPGRADES.filter(eu => eu.effekt && eu.effekt.gewinn);
const ENGEL_WERKE_TEMPO = ENGEL_UPGRADES.filter(eu => eu.effekt && eu.effekt.tempo);
const ENGEL_WERKE_SATZ = ENGEL_UPGRADES.filter(eu => eu.effekt && eu.effekt.engelSatz);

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
    leiterUpgrades: BETRIEBE.map(() => LEITER_UPGRADE_ARTEN.map(() => false)), /* v4.4: je Leiter eine Liste über alle Upgrade-Arten (v4.7: 66) */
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
  /* v4.8: zahl() deckelt endliche Werte zusätzlich auf MAX_WERT –
     ein endlicher, aber riesiger Alt-Wert (z. B. 10^305) würde sonst
     bei der nächsten Multiplikation doch wieder überlaufen. */
  const zahl = (v, d) => (typeof v === 'number' && isFinite(v) && v >= 0 ? Math.min(v, MAX_WERT) : d);
  /* ---------- Reparatur kaputter Kernwerte (v4.8-Hotfix) ----------
     „Kaputt" heißt: Der Wert ist eine nicht-endliche Zahl
     (Infinity/NaN) oder null. null ist genau das, was aus Infinity
     wird, wenn der Stand als JSON gespeichert und wieder geladen
     wird – Chanties v4.7-Stand trug so überall ∞. Fehlende Felder
     (undefined, alte Stände), Texte oder negative Zahlen sind KEINE
     Korruption und laufen wie bisher über die Standardwerte.
     Ersatz-Regeln (ehrlich, großzügig, nichts wird still genullt):
     · Engel: aus dem endlichen Lebenszeit-Verdienst über die
       Engel-Formel rückgerechnet, mindestens REPARATUR_MIN_ENGEL
       (1,69×10^69 = Chanties letzter bestätigter Stand aus v4.6).
     · Geld: REPARATUR_GELD (1×10^60 €) für die laufende Runde.
     · Lebenszeit-Verdienst: aus den reparierten Engeln per
       Umkehr-Formel abgeleitet ((Engel/100)² × Nenner).
     · Runden-Verdienst: der kleinere der beiden Werte oben.
     · Engel gesamt verdient: reparierte aktive + ausgegebene Engel.
     Wurde repariert, bekommt der Stand das Kennzeichen `repariert`
     (die App zeigt einmalig einen Hinweis). Die Reparatur ist
     idempotent: Alle Ersatzwerte sind endlich, ein zweites Laden
     ändert nichts mehr und setzt kein neues Kennzeichen. Gesunde
     Stände durchlaufen exakt den bisherigen Pfad. */
  const kernKaputt = v => (typeof v === 'number' && !isFinite(v)) || v === null;
  const verdienstFuerEngel = e => gedeckelt(Math.pow(e / 100, 2) * ENGEL_NENNER);
  let repariert = false;
  let lg = kernKaputt(ro.lebenszeitGesamt) ? null : zahl(ro.lebenszeitGesamt, 0);
  let eng = kernKaputt(ro.engel) ? null : Math.floor(zahl(ro.engel, 0));
  if (eng === null) {
    repariert = true;
    const ausVerdienst = lg !== null ? Math.floor(100 * Math.sqrt(lg / ENGEL_NENNER)) : 0;
    eng = Math.min(MAX_WERT, Math.max(ausVerdienst, REPARATUR_MIN_ENGEL));
  }
  if (lg === null) { repariert = true; lg = verdienstFuerEngel(eng); }
  if (kernKaputt(ro.lebenszeitRunde)) { repariert = true; s.lebenszeitRunde = Math.min(lg, verdienstFuerEngel(eng)); }
  else s.lebenszeitRunde = zahl(ro.lebenszeitRunde, 0);
  if (kernKaputt(ro.geld)) { repariert = true; s.geld = REPARATUR_GELD; }
  else s.geld = zahl(ro.geld, s.geld);
  s.lebenszeitGesamt = lg;
  s.engel = eng;
  if (kernKaputt(ro.engelAusgegeben)) {
    repariert = true;
    const gesamtRoh = kernKaputt(ro.engelGesamtVerdient) ? null : zahl(ro.engelGesamtVerdient, 0);
    s.engelAusgegeben = (gesamtRoh !== null && gesamtRoh >= eng) ? Math.floor(gesamtRoh) - eng : 0;
  } else s.engelAusgegeben = Math.floor(zahl(ro.engelAusgegeben, 0));
  if (kernKaputt(ro.engelGesamtVerdient)) { repariert = true; s.engelGesamtVerdient = Math.min(MAX_WERT, eng + s.engelAusgegeben); }
  else s.engelGesamtVerdient = Math.floor(zahl(ro.engelGesamtVerdient, 0));
  if (repariert) s.repariert = true;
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
  if ([1, 10, 100, 1000].includes(ro.kaufMenge)) s.kaufMenge = ro.kaufMenge; /* v4.8: ×1000-Stufe (Chantis Wunsch) */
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
  for (const eu of ENGEL_WERKE_SATZ) {
    if (s.engelUpgrades && s.engelUpgrades[eu.id]) {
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

/* ---------- Engel-Soft-Cap (v4.6) ----------
   Bis v4.5 wuchs der Engel-Bonus LINEAR mit der Engel-Zahl
   (Faktor = 1 + Satz × Engel). Bei Extrem-Spielständen explodierte das:
   Chanti hatte ~10^20 aktive Engel bei Satz +51 % → Bonus „+1,09…e+61 %"
   (wissenschaftliche Schreibweise in der Anzeige, Ökonomie komplett
   entgleist). NEU: Bis ENGEL_SOFT_CAP (1.000) Engel zählt jeder Engel
   voll wie bisher (alle normalen Spielstände und alle bisherigen Tests
   bleiben exakt gleich). Darüber wächst die WIRKSAME Engel-Zahl nur
   noch logarithmisch: wirksam = 1.000 × (1 + ln(Engel/1.000)).
   Beispiele (Satz +51 %): 10^6 Engel → wirksam ~7.908 → Bonus ~+403.000 %;
   10^20 Engel → wirksam ~40.100 → Bonus ~+2,0 Mio. %; 10^44 Engel →
   wirksam ~95.400 → Bonus ~+4,9 Mio. %. Die Engel selbst, alle Käufe
   und der Satz je Engel bleiben unverändert erhalten (Bestandsschutz) –
   nur das Weglaufen des Gesamt-Bonus wird gebremst. Die Übergabe-Formel
   (neue Engel aus dem Runden-Verdienst) ist davon unberührt. */
const ENGEL_SOFT_CAP = 1000;
function engelWirksamAnzahl(n) {
  n = Math.max(0, gedeckelt(n || 0)); /* v4.8: Eingang deckeln – log(Infinity) wäre wieder Infinity */
  if (n <= ENGEL_SOFT_CAP) return n;
  return ENGEL_SOFT_CAP * (1 + Math.log(n / ENGEL_SOFT_CAP));
}
function engelWirksam(s) { return engelWirksamAnzahl(s.engel); }
function engelFaktor(s) { return gedeckelt(1 + engelBonusPro(s) * engelWirksam(s)); }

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

/* Aktuelle Stufe eines Leiters (1..250). Alte Stände ohne das Feld → Stufe 1. */
function leiterStufe(s, i) {
  if (!Array.isArray(s.leiterStufen)) return 1;
  const st = Math.floor(s.leiterStufen[i] || 1);
  return Math.min(LEITER_MAX_STUFE, Math.max(1, st));
}
function leiterGlobalGekauft(s, id) { return !!(s.leiterGlobalUpgrades && s.leiterGlobalUpgrades[id]); }
function eingestellteLeiter(s) { return s.leiter.filter(Boolean).length; }
/* Stufen-Schritte: Akademie verstärkt um +50 %, Elite-Training (v4.6)
   legt noch einmal +50 % obendrauf – zusammen verdoppeln sich die Schritte
   (Gewinn +50 %, Tempo +20 % je Schritt). */
function leiterSchrittVerstaerkung(s) {
  return 1 + (leiterGlobalGekauft(s, 'akademie') ? 0.5 : 0) + (leiterGlobalGekauft(s, 'elite-training') ? 0.5 : 0);
}
function leiterGewinnSchritt(s) { return LEITER_GEWINN_SCHRITT * leiterSchrittVerstaerkung(s); }
function leiterTempoSchritt(s) { return LEITER_TEMPO_SCHRITT * leiterSchrittVerstaerkung(s); }
function leiterUpgradeGekauft(s, i, a) { return !!(Array.isArray(s.leiterUpgrades) && s.leiterUpgrades[i] && s.leiterUpgrades[i][a]); }

/* Gewinn-Faktor nur aus dem Leiter-Ausbau (Stufen + Schulung/Meisterbrief).
   Ohne Leiter oder auf Stufe 1 ohne Upgrades exakt 1 – Migration ändert nichts.
   v4.8: Multiplikationen sättigend (malDeckeln), damit das Produkt
   auch mit allen 66 Upgrade-Arten niemals Infinity wird. */
function leiterGewinnFaktor(s, i) {
  if (!s.leiter[i]) return 1;
  let f = 1 + (leiterStufe(s, i) - 1) * leiterGewinnSchritt(s);
  LEITER_UPGRADE_ARTEN.forEach((art, a) => {
    if (art.art === 'gewinn' && leiterUpgradeGekauft(s, i, a)) f = malDeckeln(f, art.faktor);
  });
  return f;
}
/* Tempo-Faktor nur aus dem Leiter-Ausbau (5er-Stufen + Erfahrung). */
function leiterTempoFaktor(s, i) {
  if (!s.leiter[i]) return 1;
  let f = 1 + Math.floor(leiterStufe(s, i) / 5) * leiterTempoSchritt(s);
  LEITER_UPGRADE_ARTEN.forEach((art, a) => {
    if (art.art === 'tempo' && leiterUpgradeGekauft(s, i, a)) f = malDeckeln(f, art.faktor);
  });
  return f;
}

/* Gesamt-Tempo-Faktor eines Betriebs (größer = schneller). */
function tempoFaktor(s, i) {
  const a = s.betriebe[i].anlagen;
  let f = Math.pow(2, meilensteineNachArt(a, 'tempo'));
  f = malDeckeln(f, spezialFaktoren(a).tempo);
  s.tempoUpgrades[i].forEach(g => { if (g) f = malDeckeln(f, 2); });
  s.globalUpgrades.forEach((g, j) => { if (g && GLOBAL_UPGRADES[j].art === 'tempo') f = malDeckeln(f, 2); });
  f = malDeckeln(f, globalSpezialFaktoren(gesamtAnlagen(s)).tempo);
  for (const eu of ENGEL_WERKE_TEMPO) {
    if (s.engelUpgrades && s.engelUpgrades[eu.id]) f = malDeckeln(f, eu.effekt.tempo);
  }
  f = malDeckeln(f, leiterTempoFaktor(s, i)); /* v4.4: Leiter-Ausbau */
  return f;
}

/* Sekunden für einen Zyklus (alle Tempo-Faktoren eingerechnet). */
function dauerSekunden(s, i) {
  return BETRIEBE[i].basisDauer / tempoFaktor(s, i);
}

/* Gewinn-Faktor eines Betriebs OHNE Anlagen-Zahl, Basis-Ertrag und Engel-Bonus:
   Gewinn-Meilensteine, Spezial-Meilensteine, Betriebs-/Global-Upgrades,
   globale Spezial-Meilensteine und Engel-Upgrades.
   v4.8: JEDER Multiplikations-Schritt läuft über malDeckeln – das
   Gesamt-Produkt (mit allen 1.500 Engel-Upgrades ~750 Gewinn-Werke)
   lief in v4.7 sonst über 1,8×10^308 hinaus auf Infinity (die
   Überlauf-Ursache aus Chanties Screenshot). */
function gewinnFaktor(s, i) {
  const a = s.betriebe[i].anlagen;
  let f = Math.pow(2, meilensteineNachArt(a, 'gewinn'));
  f = malDeckeln(f, spezialFaktoren(a).gewinn);
  s.upgrades[i].forEach((g, j) => { if (g) f = malDeckeln(f, UPGRADE_FAKTOREN[j]); });
  s.globalUpgrades.forEach((g, j) => { if (g && GLOBAL_UPGRADES[j].art === 'gewinn') f = malDeckeln(f, (GLOBAL_UPGRADES[j].faktor || 3)); });
  f = malDeckeln(f, globalSpezialFaktoren(gesamtAnlagen(s)).gewinn);
  for (const eu of ENGEL_WERKE_GEWINN) {
    if (s.engelUpgrades && s.engelUpgrades[eu.id] &&
        (eu.effekt.betrieb === undefined || eu.effekt.betrieb === i)) f = malDeckeln(f, eu.effekt.gewinn);
  }
  f = malDeckeln(f, leiterGewinnFaktor(s, i)); /* v4.4: Leiter-Ausbau */
  return f;
}

/* Ertrag eines kompletten Zyklus (alle Anlagen, alle Multiplikatoren,
   inkl. Hof-Engel und 👑 Gold-Status-Bonus). v4.8: schrittweise
   sättigend multipliziert – das Ergebnis ist höchstens MAX_WERT. */
function ertragProZyklus(s, i) {
  const b = s.betriebe[i];
  if (b.anlagen <= 0) return 0;
  return malDeckeln(malDeckeln(malDeckeln(b.anlagen * BETRIEBE[i].basisErtrag, gewinnFaktor(s, i)), engelFaktor(s)), goldFaktor(s));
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

/* v4.8: Preise sättigend gedeckelt – 1,15^n läuft ab ~5.100 Anlagen
   über die größte JavaScript-Zahl hinaus (in v4.7 stand bei Chanti
   deshalb „Kaufen ×100 – ∞ €" auf dem Knopf). Ein gedeckelter Preis
   von MAX_WERT ist praktisch unbezahlbar, aber endlich und ehrlich. */
function preisNaechste(i, anlagen) { return gedeckelt(BETRIEBE[i].basisPreis * Math.pow(PREIS_FAKTOR, anlagen)); }

/* Exakter Gesamtpreis für `menge` weitere Anlagen ab `anlagen`. */
function kaufPreis(i, anlagen, menge) {
  const start = preisNaechste(i, anlagen);
  return gedeckelt(start * (Math.pow(PREIS_FAKTOR, menge) - 1) / (PREIS_FAKTOR - 1));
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

/* Rabatt-Faktor für Stufen-Kosten: Personalrabatt (−25 %) und
   Stufen-Rabatt (v4.6, noch einmal −25 %) wirken multiplikativ zusammen
   (zusammen −43,75 %). Gilt nur für Stufen-Kosten, nicht für Upgrades. */
function leiterStufenRabattFaktor(s) {
  return (leiterGlobalGekauft(s, 'personalrabatt') ? 0.75 : 1) * (leiterGlobalGekauft(s, 'stufenrabatt') ? 0.75 : 1);
}
/* Kosten der NÄCHSTEN Stufe (von der aktuellen Stufe k auf k+1):
   Einstellpreis × FAKTOR(k) (abgeflachte Leiter, siehe oben), mit Rabatten. */
function leiterStufenPreis(s, i) {
  const k = leiterStufe(s, i);
  if (k >= LEITER_MAX_STUFE) return Infinity;
  return LEITER[i].preis * leiterStufenFaktor(k) * leiterStufenRabattFaktor(s);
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
   kalibrierter fester Multiplikator auf die Bauplan-Preise.
   v4.4/v4.5: 10^8 (Schulung & Erfahrung in Runde 1 erreichbar, Meisterbrief
   über die Stufen-Schwelle 15 ein späteres Ziel, 1. Übergabe 30,4 Min.).
   v4.6 (Zahlen-Neuausrichtung): 10^7 – alle Leiter-Upgrades kosten damit
   10× weniger als in v4.5 (z. B. Meisterbrief für Direktorin Dana
   3,75×10^18 statt 3,75×10^19 €); die Schwellen (Stufe 3/8/15/30/50/75)
   bleiben die eigentliche Bremse, die Simulation hält den Korridor. */
const LEITER_UPGRADE_PREIS_BASIS = 10000000;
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

/* Zähler für den Leiter-Ausbau: 660 Leiter-Upgrades (66 je Leiter, v4.7)
   + 6 globale Leiter-Upgrades (Team-Upgrades) = 666 gesamt.
   Wird getrennt vom großen Cash-Upgrade-Zähler (1.645) ausgewiesen. */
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
  const rabatt = leiterStufenRabattFaktor(s);
  for (;;) {
    let bester = -1, bestPreis = Infinity;
    BETRIEBE.forEach((_, i) => {
      if (!s.leiter[i] || stufen[i] >= LEITER_MAX_STUFE) return;
      const p = LEITER[i].preis * leiterStufenFaktor(stufen[i]) * rabatt;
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

/* Offline-Tempo-Faktor für Leiter-Betriebe: 1 = normal, 2 = „Zweite
   Schicht" (v4.4) oder „Nacht-Team" (v4.6) allein, 3 = beide zusammen. */
function leiterOfflineFaktor(s) {
  return 1 + (leiterGlobalGekauft(s, 'zweite-schicht') ? 1 : 0) + (leiterGlobalGekauft(s, 'nacht-team') ? 1 : 0);
}

/* Alle fälligen Zyklen abrechnen (Tick + Offline). Liefert {verdienst, zyklen}.
   Mit Leiter: so viele volle Zyklen wie in die Zeit passen, Rest läuft weiter.
   Ohne Leiter: höchstens ein Zyklus, danach Stillstand.
   Mit `offline = true` (nur der Willkommen-zurück-Lauf beim App-Start)
   produzieren Leiter-Betriebe mit den Team-Upgrades „Zweite Schicht"
   und/oder „Nacht-Team" schneller (Faktor = leiterOfflineFaktor): Die
   virtuelle vergangene Zeit wird mit dem Faktor multipliziert, der Rest
   im laufenden Zyklus exakt durch den Faktor zurückgerechnet. Das
   Ergebnis meldet zweiteSchicht: true, sobald ein Leiter-Betrieb so
   mindestens einen Zyklus geschafft hat (Feldname aus v4.4 beibehalten –
   bedeutet jetzt allgemein „Offline-Beschleunigung war aktiv"). */
function abrechnen(s, jetzt, offline) {
  let verdienst = 0, zyklen = 0, zweiteSchichtAktiv = false;
  const offFaktor = offline ? leiterOfflineFaktor(s) : 1;
  BETRIEBE.forEach((_, i) => {
    const b = s.betriebe[i];
    if (b.zyklusStart === null || b.anlagen < 1) return;
    const dauerMs = dauerSekunden(s, i) * 1000;
    const vergangen = jetzt - b.zyklusStart;
    const ertrag = ertragProZyklus(s, i);
    if (s.leiter[i] && offFaktor > 1) {
      /* Beschleunigte Geschwindigkeit: Zyklus ist schon nach Dauer/Faktor fertig. */
      const virtuell = vergangen * offFaktor;
      if (virtuell < dauerMs) return;
      const n = Math.floor(virtuell / dauerMs);
      /* v4.8: n kann bei winziger Zyklusdauer nicht-endlich werden –
         dann ist der Verdienst ohnehin an der Obergrenze und der
         Zyklus startet ehrlich jetzt neu, statt zyklusStart zu
         zerschießen (Infinity/NaN im Spielstand). */
      if (!isFinite(n)) { verdienst = MAX_WERT; b.zyklusStart = jetzt; zweiteSchichtAktiv = true; return; }
      verdienst = gedeckelt(verdienst + malDeckeln(n, ertrag));
      zyklen += n;
      zweiteSchichtAktiv = true;
      b.zyklusStart = jetzt - (virtuell - n * dauerMs) / offFaktor;
      return;
    }
    if (vergangen < dauerMs) return;
    if (s.leiter[i]) {
      const n = Math.floor(vergangen / dauerMs);
      if (!isFinite(n)) { verdienst = MAX_WERT; b.zyklusStart = jetzt; return; } /* v4.8, siehe oben */
      verdienst = gedeckelt(verdienst + malDeckeln(n, ertrag));
      zyklen += n;
      b.zyklusStart += n * dauerMs;
    } else {
      verdienst = gedeckelt(verdienst + ertrag);
      zyklen += 1;
      b.zyklusStart = null;
    }
  });
  if (verdienst > 0) {
    /* v4.8: Gutschriften sättigend – Geld und Verdienste laufen an
       MAX_WERT an, statt auf Infinity zu kippen. */
    s.geld = gedeckelt(s.geld + verdienst);
    s.lebenszeitRunde = gedeckelt(s.lebenszeitRunde + verdienst);
    s.lebenszeitGesamt = gedeckelt(s.lebenszeitGesamt + verdienst);
    s.statistik.zyklen += zyklen;
  }
  return { verdienst, zyklen, zweiteSchicht: zweiteSchichtAktiv };
}

/* ---------- Hof-Engel / Übergabe ---------- */

function engelFuerUebergabe(s) {
  /* v4.8: Runden-Verdienst wird vorher gedeckelt gelesen – selbst ein
     (z. B. importierter) Infinity-Wert ergäbe so nur den endlichen
     Grenz-Betrag statt Infinity Engel (die v4.7-Kaskade). */
  return Math.floor(gedeckelt(100 * Math.sqrt(gedeckelt(s.lebenszeitRunde) / ENGEL_NENNER)));
}

function uebergabe(s) {
  const neue = engelFuerUebergabe(s);
  if (neue < 1) return 0;
  const behalten = {
    engel: gedeckelt(s.engel + neue), /* v4.8: Engel-Summe sättigend */
    engelAusgegeben: s.engelAusgegeben,
    engelUpgrades: s.engelUpgrades,
    engelGesamtVerdient: gedeckelt(s.engelGesamtVerdient + neue),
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
      /* v4.8: Stunden-Rate sättigend (Ertrag/Dauer kann sonst bei
         winziger Dauer überlaufen). */
      rate = gedeckelt(rate + gedeckelt(ertragProZyklus(s, i) / dauerSekunden(s, i) * 3600));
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
  s.geld = gedeckelt(s.geld + betrag); /* v4.8: sättigend */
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
  if (e.belohnung.geld) s.geld = gedeckelt(s.geld + e.belohnung.geld); /* v4.8: sättigend */
  if (e.belohnung.engel) s.engel = gedeckelt(s.engel + e.belohnung.engel);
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

/* ---------- 👑 Gold-Status (v4.6) ----------
   Rang-Leiter nach dem Lebenszeit-Verdienst (s.lebenszeitGesamt –
   Verdienst aller Runden zusammen; bleibt bei Hof-Übergaben erhalten,
   deshalb bleibt auch der Rang erhalten). Jeder Rang gibt einen
   dauerhaften Gewinn-Bonus auf ALLE Erträge: +10 % je Rang, beim
   Gold-Rang ein größerer Schritt (+25 Prozentpunkte statt +10).
   Der Bonus ist rein abgeleitet (kein eigenes Spielstand-Feld nötig –
   Migration entfällt, alte Stände bekommen ihren Rang sofort).
   Schwellen per Simulation plausibilisiert: Bronze (2×10^20 €) erreicht
   ein aktiver Spieler mit der ersten Übergabe (Runden-Verdienst
   ~1,25×10^20 €), Gold (5×10^21 €) nach einigen Stunden aktiven Spiels,
   Platin/Diamant sind Tages-Ziele, Meister/Legende Fernziele.
   Runde 1 bleibt unberührt: Die Bronze-Schwelle liegt ÜBER dem
   Verdienst der ersten Runde, der erste Bonus wirkt also erst ab
   Runde 2 – der bewährte Pacing-Korridor (1. Engel ~16 Min.,
   1. Übergabe ~30 Min.) bleibt exakt erhalten. */
const GOLD_STATUS = [
  { name: 'Bronze',  icon: '🥉', schwelle: 2e20, bonus: 0.10 },
  { name: 'Silber',  icon: '🥈', schwelle: 1e21, bonus: 0.20 },
  { name: 'Gold',    icon: '👑', schwelle: 5e21, bonus: 0.45 },
  { name: 'Platin',  icon: '💠', schwelle: 5e22, bonus: 0.55 },
  { name: 'Diamant', icon: '💎', schwelle: 5e23, bonus: 0.65 },
  { name: 'Meister', icon: '🎖️', schwelle: 2e25, bonus: 0.75 },
  { name: 'Legende', icon: '🌟', schwelle: 1e27, bonus: 0.85 }
];
/* Aktueller Gold-Status eines Stands: {index (−1 = noch kein Rang),
   rang (Objekt oder null), bonus (0 ohne Rang), naechster (nächster Rang
   oder null beim höchsten), fortschritt (0..1 zum nächsten Rang)}. */
function goldStatus(s) {
  let index = -1;
  for (let r = 0; r < GOLD_STATUS.length; r++) {
    if (s.lebenszeitGesamt >= GOLD_STATUS[r].schwelle) index = r;
  }
  const rang = index >= 0 ? GOLD_STATUS[index] : null;
  const naechster = (index + 1 < GOLD_STATUS.length) ? GOLD_STATUS[index + 1] : null;
  let fortschritt = 1;
  if (naechster) {
    const von = rang ? rang.schwelle : 0;
    fortschritt = Math.max(0, Math.min(1, (s.lebenszeitGesamt - von) / (naechster.schwelle - von)));
  }
  return { index, rang, bonus: rang ? rang.bonus : 0, naechster, fortschritt };
}
/* Dauerhafter Gewinn-Faktor aus dem Gold-Status (1 ohne Rang). */
function goldFaktor(s) { return 1 + goldStatus(s).bonus; }

/* ---------- Zahlenformat (deutsch, mit Einheiten) ---------- */

/* Einheiten-Leiter in 1.000er-Schritten, absteigend. Bis v4.5 endete sie
   bei Qui. (10^18) – größere Zahlen fielen auf die voll ausgeschriebene
   Ziffernkette zurück und liefen aus dem Layout (Chantis Engel-Ansicht
   in v4.5: „214.627.317.256.163.040.000… Qui."). Seit v4.6 ist die Leiter
   bis Quadragint. (10^123) fortgesetzt (Namensfolge wie im Spiel
   begonnen: … Qui., Sex., Sep., Okt., Non., Dez., Undez. usw.).
   Darüber stapelt formatZahl die größte Einheit (siehe unten) – es
   erscheint NIE eine ausgeschriebene Ziffernkette und NIE eine
   wissenschaftliche Schreibweise (e+) in der Anzeige. */
const EINHEITEN = [
  { wert: 1e123, name: 'Quadragint.' },
  { wert: 1e120, name: 'Novemtrigint.' },
  { wert: 1e117, name: 'Oktotrigint.' },
  { wert: 1e114, name: 'Septentrigint.' },
  { wert: 1e111, name: 'Sextrigint.' },
  { wert: 1e108, name: 'Quintrigint.' },
  { wert: 1e105, name: 'Quattuortrigint.' },
  { wert: 1e102, name: 'Tretrigint.' },
  { wert: 1e99,  name: 'Duotrigint.' },
  { wert: 1e96,  name: 'Untrigint.' },
  { wert: 1e93,  name: 'Trigint.' },
  { wert: 1e90,  name: 'Novemvigint.' },
  { wert: 1e87,  name: 'Oktovigint.' },
  { wert: 1e84,  name: 'Septenvigint.' },
  { wert: 1e81,  name: 'Sexvigint.' },
  { wert: 1e78,  name: 'Quinvigint.' },
  { wert: 1e75,  name: 'Quattuorvigint.' },
  { wert: 1e72,  name: 'Trevigint.' },
  { wert: 1e69,  name: 'Duovigint.' },
  { wert: 1e66,  name: 'Unvigint.' },
  { wert: 1e63,  name: 'Vigint.' },
  { wert: 1e60,  name: 'Novemdez.' },
  { wert: 1e57,  name: 'Oktodez.' },
  { wert: 1e54,  name: 'Septendez.' },
  { wert: 1e51,  name: 'Sexdez.' },
  { wert: 1e48,  name: 'Quindez.' },
  { wert: 1e45,  name: 'Quattuordez.' },
  { wert: 1e42,  name: 'Tredez.' },
  { wert: 1e39,  name: 'Duodez.' },
  { wert: 1e36,  name: 'Undez.' },
  { wert: 1e33,  name: 'Dez.' },
  { wert: 1e30,  name: 'Non.' },
  { wert: 1e27,  name: 'Okt.' },
  { wert: 1e24,  name: 'Sep.' },
  { wert: 1e21,  name: 'Sex.' },
  { wert: 1e18,  name: 'Qui.' },
  { wert: 1e15,  name: 'Brd.' },
  { wert: 1e12,  name: 'Bio.' },
  { wert: 1e9,   name: 'Mrd.' },
  { wert: 1e6,   name: 'Mio.' },
  { wert: 1e3,   name: 'Tsd.' }
];

function deutsch(x, stellen) {
  return x.toLocaleString('de-DE', { minimumFractionDigits: stellen, maximumFractionDigits: stellen });
}

function formatZahl(x) {
  /* v4.8: Nie mehr „∞" und nie „e+" – ein nicht-endlicher Wert wird
     als Grenzbetrag MAX_WERT angezeigt (seit der sättigenden
     Arithmetik können Spielwerte ohnehin nicht mehr überlaufen;
     das hier ist nur noch die ehrliche Notbremse der Anzeige). */
  if (typeof x !== 'number' || isNaN(x)) return '0';
  if (!isFinite(x)) x = x < 0 ? -MAX_WERT : MAX_WERT;
  if (x < 0) return '-' + formatZahl(-x);
  if (x < 1000) {
    /* Kleine Beträge: ganze Euro, außer es gibt echte Cent-Reste. */
    return deutsch(Math.floor(x), 0);
  }
  for (const e of EINHEITEN) {
    if (x >= e.wert) {
      const v = x / e.wert;
      if (v < 1000) {
        const stellen = v >= 100 ? 0 : (v >= 10 ? 1 : 2);
        return deutsch(v, stellen) + ' ' + e.name;
      }
      /* Größer als die größte Einheit: größte Einheit stapeln
         (z. B. „5,00 Quadragint. Quadragint.") – niemals Ziffernkette,
         niemals e+-Schreibweise. */
      return formatZahl(v) + ' ' + e.name;
    }
  }
  return deutsch(Math.floor(x), 0);
}

/* Prozent-Anzeige ohne wissenschaftliche Schreibweise: große Prozent-
   Werte (z. B. Engel-Bonus bei Extrem-Spielständen) laufen über
   formatZahl, kleine bleiben ganze Zahlen wie bisher. */
function formatProzent(x) { return formatZahl(x) + ' %'; }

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
  PREIS_FAKTOR, MAX_ANLAGEN, MAX_WERT, gedeckelt, malDeckeln, REPARATUR_GELD, REPARATUR_MIN_ENGEL,
  BETRIEBE, LEITER, MEILENSTEINE, MEILENSTEIN_ARTEN, meilensteinArt,
  LEITER_MAX_STUFE, LEITER_GEWINN_SCHRITT, LEITER_TEMPO_SCHRITT, LEITER_STUFEN_KOSTEN_BASIS, LEITER_STUFEN_KOSTEN_WACHSTUM, LEITER_UPGRADE_PREIS_BASIS,
  leiterStufenFaktor, leiterStufenRabattFaktor, leiterOfflineFaktor, leiterSchrittVerstaerkung,
  GOLD_STATUS, goldStatus, goldFaktor,
  LEITER_UPGRADE_ARTEN, LEITER_UPGRADE_NAMEN, leiterUpgradeName, leiterUpgradeText, LEITER_GLOBAL_UPGRADES,
  SPEZIAL_MEILENSTEINE, GLOBAL_SPEZIAL,
  UPGRADE_SCHWELLEN, UPGRADE_FAKTOREN, upgradePreisFaktor, upgradeName,
  TEMPO_UPGRADE_SCHWELLEN, tempoUpgradePreisFaktor, tempoUpgradeName, TEMPO_UPGRADE_NAMEN,
  UPGRADE_NAMEN, GLOBAL_UPGRADES, globalUpgradeText, ENGEL_NENNER, ENGEL_BONUS_PRO, ENGEL_UPGRADES, ENGEL_STUFEN_GESAMT,
  neuerSpielstand, spielstandSicher, engelFaktor, engelBonusPro, engelSatzStufe, engelWirkungGeld,
  ENGEL_SOFT_CAP, engelWirksam, engelWirksamAnzahl, formatProzent,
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
