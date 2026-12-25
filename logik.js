/* Chantis Hof-Kapitalist – Spiellogik (rein, ohne DOM, Node-testbar).
   Mechanik nach dem Idle-Tycoon-Prinzip: Betriebe antippen → Zyklus läuft →
   Ertrag. Anlagen kaufen (Preis × 1,15 je Anlage), Leiter automatisieren,
   Meilensteine verdoppeln das Tempo, Upgrades verdreifachen Erträge,
   Hof-Engel geben bei der Hof-Übergabe einen dauerhaften Bonus. */
'use strict';

/* ---------- Konstanten ---------- */

const PREIS_FAKTOR = 1.15;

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

/* Meilensteine je Betrieb: abwechselnd Tempo ×2 und Gewinn ×2.
   25 = Tempo, 50 = Gewinn, 100 = Tempo, 200 = Gewinn, 300 = Tempo, 400 = Gewinn.
   Bei 400 Anlagen also kumulativ Tempo ×8 und Gewinn ×8. */
const MEILENSTEINE = [25, 50, 100, 200, 300, 400];
const MEILENSTEIN_ARTEN = { 25: 'tempo', 50: 'gewinn', 100: 'tempo', 200: 'gewinn', 300: 'tempo', 400: 'gewinn' };
function meilensteinArt(m) { return MEILENSTEIN_ARTEN[m] || 'tempo'; }

/* Spezial-Meilensteine je Betrieb (Schnapszahlen & Glückszahlen):
   Faktoren werden aus der Anlagen-Zahl abgeleitet (gelten ab der Schwelle dauerhaft). */
const SPEZIAL_MEILENSTEINE = [
  { schwelle: 77,   gewinn: 7, tempo: 1, name: 'Schnapszahl 77!' },
  { schwelle: 111,  gewinn: 1, tempo: 2, name: 'Schnapszahl 111!' },
  { schwelle: 222,  gewinn: 2, tempo: 1, name: 'Schnapszahl 222!' },
  { schwelle: 777,  gewinn: 7, tempo: 1, name: 'Glückszahl 777!' },
  { schwelle: 1111, gewinn: 2, tempo: 2, name: 'Schnapszahl 1.111!' }
];

/* Globale Spezial-Meilensteine (Gesamt-Anlagen über alle Betriebe). */
const GLOBAL_SPEZIAL = [
  { schwelle: 777,   gewinn: 7, tempo: 1, name: 'Glückszahl 777!' },
  { schwelle: 7777,  gewinn: 7, tempo: 2, name: 'Mega-Zahl 7.777!' },
  { schwelle: 66666, gewinn: 6, tempo: 1, name: 'Fernziel 66.666!' }
];

/* Betriebs-Upgrades: Ertrag ×3, frei bei 10 / 25 / 50 / 100 / 200 / 300 Anlagen,
   Preis = 10× / 50× / 250× / 1.250× / 6.250× / 31.250× Basis-Preis des Betriebs. */
const UPGRADE_SCHWELLEN = [10, 25, 50, 100, 200, 300];
const UPGRADE_PREIS_FAKTOREN = [10, 50, 250, 1250, 6250, 31250];
const UPGRADE_NAMEN = [
  ['Gute Legehennen', 'Sonnengereifte Tomaten', 'Goldene Weizengarben', 'Süßer Silomais', 'Glückliche Kühe', 'Blütenhonig-Linie', 'Edle Rebsorten', 'Frische Vollmilch-Linie', 'Präzisions-Traktoren', 'Eigene Vertriebsflotte'],
  ['Doppelter Legeplatz', 'Marktstand XL', 'Mähdrescher-Flotte', 'Bewässerungsanlage', 'Melkroboter', 'Imker-Team', 'Keller-Ausbau', 'Käserei-Anbau', 'Montageband II', 'Regionale Filialen'],
  ['Legehof-Imperium', 'Großmarkt-Halle', 'Agrar-Flugfeld', 'Mais-Kombinat', 'Biohof-Siegel', 'Honig-Manufaktur', 'Weingut-Schloss', 'Molkerei-Konzern', 'Fabrik-Erweiterung', 'Weltmarkt-Büro'],
  ['Freiland-Paradies', 'Gewächshaus-Park', 'Silo-Türme', 'Trocknungsanlage XL', 'Weide-Imperium', 'Bienenhotel-Kette', 'Barrique-Keller', 'Abfüll-Großanlage', 'Roboter-Montage', 'Börsen-Schwergewicht'],
  ['Eier-Sortierfabrik', 'Frischlogistik-Netz', 'Getreide-Börse', 'Mais-Veredelung', 'Bio-Premium-Siegel', 'Propolis-Labor', 'Weinstraße-Marke', 'Jogurt-Imperium', 'Autonome Traktoren', 'Globale Handelsrouten'],
  ['Frühstücksei-Weltmarke', 'Gemüse-Handelsimperium', 'Export-Vertrag', 'Popcorn-Weltmarke', 'Rinderzucht-Verband', 'Honig-Weltvertrieb', 'Champagner-Linie', 'Milchpulver-Export', 'Weltweite Werks-Kette', 'Agrar-Weltkonzern']
];

/* Globale Upgrades: Ertrag aller Betriebe ×3, frei bei so vielen Anlagen insgesamt. */
const GLOBAL_UPGRADES = [
  { name: 'Starke Gemeinschaft', schwelle: 25,  preis: 500000 },
  { name: 'Genossenschafts-Netz', schwelle: 100, preis: 50000000 },
  { name: 'Agrar-Holding',         schwelle: 250, preis: 5000000000 },
  { name: 'Genossenschafts-Imperium', schwelle: 500,  preis: 500000000000 },
  { name: 'Börsennotierter Hof',      schwelle: 1000, preis: 50000000000000 },
  { name: 'Weltmarkt-Dominanz',       schwelle: 2000, preis: 5000000000000000 }
];

/* Hof-Engel: neue Engel = floor(100 × √(Lebenszeit-Verdienst der Runde / NENNER)).
   Nenner per Simulation geeicht (v1: 6×10^19 → 1. Engel nach ~97 Min.).
   NEUE EICHUNG v2 (25.12.2026): Die neuen Gewinn-Meilensteine (×2 bei 50/200/400),
   die Spezial-Meilensteine (×7 bei 77/777) und die zusätzlichen Upgrade-Stufen
   beschleunigen das Einkommen so stark, dass der 1. Engel mit dem alten Nenner
   schon nach ~20 Min. gefallen wäre. Die Betriebs-Werte (Preise/Erträge/Dauern/
   Faktor 1,15) bleiben unverändert – der Nenner ist der dafür vorgesehene Hebel:
   Mit 10^24 erreicht der Referenz-Spieler die 1-Engel-Schwelle (10^20 € Runden-
   Verdienst) wieder nach ~100 Min. aktivem Spiel (Zielkorridor 1–3 Std.).
   Die Leiter-Preise wurden in der Simulation geprüft und unverändert gelassen:
   Das Einkommen wächst so schnell exponentiell, dass selbst verzehnfachte
   Leiter-Preise die Automatisierung nur um wenige Minuten verzögern würden. */
const ENGEL_NENNER = 1000000000000000000000000;
const ENGEL_BONUS_PRO = 0.02; /* +2 % Ertrag je aktivem Engel (Basis-Stufe) */

/* Engel-Upgrades: werden mit Hof-Engeln bezahlt. Ausgegebene Engel zählen danach
   NICHT mehr für den Engel-Bonus. Einmalig kaufbar, bleiben bei Übergaben erhalten.
   „Himmlische Buchhaltung" ersetzt den „Engel-Verstärker" (Stufen-Logik, nicht additiv):
   Bonus je Engel = 2 % Basis, 4 % mit Verstärker, 6 % mit Buchhaltung. */
const ENGEL_UPGRADES = [
  { id: 'giesskanne',  name: 'Goldene Gießkanne',     icon: '🌟', preis: 10,  text: 'Alle Gewinne ×3' },
  { id: 'turbo',       name: 'Turbo-Dünger',          icon: '⚡', preis: 25,  text: 'Alle Tempos ×2 – jeder Zyklus dauert nur halb so lang' },
  { id: 'verstaerker', name: 'Engel-Verstärker',      icon: '✨', preis: 50,  text: 'Jeder aktive Engel gibt +4 % statt +2 %' },
  { id: 'traktor',     name: 'Goldener Traktor',      icon: '🚜', preis: 150, text: 'Alle Gewinne ×3' },
  { id: 'buchhaltung', name: 'Himmlische Buchhaltung', icon: '📖', preis: 400, text: 'Jeder aktive Engel gibt +6 % statt +2 % (ersetzt den Engel-Verstärker, nicht zusätzlich)' }
];

/* ---------- Spielstand ---------- */

function neuerSpielstand() {
  return {
    version: 2,
    geld: BETRIEBE[0].basisPreis, /* genug für die erste Anlage */
    lebenszeitRunde: 0,            /* Verdienst seit der letzten Übergabe */
    lebenszeitGesamt: 0,           /* Verdienst aller Zeiten (Statistik) */
    engel: 0,                      /* AKTIVE Hof-Engel (zählen für den Bonus, bleiben für immer) */
    engelAusgegeben: 0,            /* für Engel-Upgrades ausgegebene Engel (kein Bonus mehr) */
    engelGesamtVerdient: 0,
    uebergaben: 0,
    betriebe: BETRIEBE.map(() => ({ anlagen: 0, zyklusStart: null })),
    leiter: BETRIEBE.map(() => false),
    upgrades: BETRIEBE.map(() => UPGRADE_SCHWELLEN.map(() => false)),
    globalUpgrades: GLOBAL_UPGRADES.map(() => false),
    engelUpgrades: { giesskanne: false, turbo: false, verstaerker: false, traktor: false, buchhaltung: false },
    kaufMenge: 1,
    einstellungen: { sound: true },
    statistik: { zyklen: 0, kaeufe: 0, spielzeitSek: 0 },
    erstelltAm: Date.now(),
    zuletztGespeichert: Date.now()
  };
}

/* Beliebiges (evtl. altes/kaputtes) Objekt in einen gültigen Stand überführen. */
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
  if (Array.isArray(ro.upgrades)) {
    ro.upgrades.forEach((u, i) => {
      if (i >= BETRIEBE.length || !Array.isArray(u)) return;
      u.forEach((v, j) => { if (j < UPGRADE_SCHWELLEN.length) s.upgrades[i][j] = !!v; });
    });
  }
  if (Array.isArray(ro.globalUpgrades)) ro.globalUpgrades.forEach((v, i) => { if (i < GLOBAL_UPGRADES.length) s.globalUpgrades[i] = !!v; });
  if (ro.engelUpgrades && typeof ro.engelUpgrades === 'object') {
    ENGEL_UPGRADES.forEach(eu => { s.engelUpgrades[eu.id] = !!ro.engelUpgrades[eu.id]; });
  }
  s.version = 2;
  if ([1, 10, 100].includes(ro.kaufMenge)) s.kaufMenge = ro.kaufMenge;
  if (ro.einstellungen && typeof ro.einstellungen === 'object') s.einstellungen.sound = ro.einstellungen.sound !== false;
  if (ro.statistik && typeof ro.statistik === 'object') {
    s.statistik.zyklen = Math.floor(zahl(ro.statistik.zyklen, 0));
    s.statistik.kaeufe = Math.floor(zahl(ro.statistik.kaeufe, 0));
    s.statistik.spielzeitSek = zahl(ro.statistik.spielzeitSek, 0);
  }
  if (typeof ro.erstelltAm === 'number') s.erstelltAm = ro.erstelltAm;
  return s;
}

/* ---------- Ableitungen ---------- */

/* Bonus-Satz je aktivem Engel: 2 % Basis, 4 % mit Verstärker, 6 % mit Buchhaltung. */
function engelBonusPro(s) {
  if (s.engelUpgrades && s.engelUpgrades.buchhaltung) return 0.06;
  if (s.engelUpgrades && s.engelUpgrades.verstaerker) return 0.04;
  return ENGEL_BONUS_PRO;
}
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

/* Gesamt-Tempo-Faktor eines Betriebs (größer = schneller). */
function tempoFaktor(s, i) {
  const a = s.betriebe[i].anlagen;
  let f = Math.pow(2, meilensteineNachArt(a, 'tempo'));
  f *= spezialFaktoren(a).tempo;
  f *= globalSpezialFaktoren(gesamtAnlagen(s)).tempo;
  if (s.engelUpgrades && s.engelUpgrades.turbo) f *= 2;
  return f;
}

/* Sekunden für einen Zyklus (alle Tempo-Faktoren eingerechnet). */
function dauerSekunden(s, i) {
  return BETRIEBE[i].basisDauer / tempoFaktor(s, i);
}

/* Gewinn-Faktor eines Betriebs OHNE Anlagen-Zahl, Basis-Ertrag und Engel-Bonus:
   Gewinn-Meilensteine, Spezial-Meilensteine, Betriebs-/Global-Upgrades,
   globale Spezial-Meilensteine und Engel-Upgrades (Gießkanne/Traktor). */
function gewinnFaktor(s, i) {
  const a = s.betriebe[i].anlagen;
  let f = Math.pow(2, meilensteineNachArt(a, 'gewinn'));
  f *= spezialFaktoren(a).gewinn;
  s.upgrades[i].forEach(g => { if (g) f *= 3; });
  s.globalUpgrades.forEach(g => { if (g) f *= 3; });
  f *= globalSpezialFaktoren(gesamtAnlagen(s)).gewinn;
  if (s.engelUpgrades && s.engelUpgrades.giesskanne) f *= 3;
  if (s.engelUpgrades && s.engelUpgrades.traktor) f *= 3;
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
  const preis = kaufPreis(i, s.betriebe[i].anlagen, menge);
  if (s.geld < preis) return false;
  s.geld -= preis;
  s.betriebe[i].anlagen += menge;
  s.statistik.kaeufe += menge;
  return true;
}

function leiterKaufen(s, i) {
  if (s.leiter[i] || s.betriebe[i].anlagen < 1) return false;
  if (s.geld < LEITER[i].preis) return false;
  s.geld -= LEITER[i].preis;
  s.leiter[i] = true;
  /* Läuft gerade kein Zyklus, startet der Leiter sofort einen. */
  if (s.betriebe[i].zyklusStart === null) s.betriebe[i].zyklusStart = Date.now();
  return true;
}

function upgradeVerfuegbar(s, i, j) {
  return !s.upgrades[i][j] && s.betriebe[i].anlagen >= UPGRADE_SCHWELLEN[j];
}
function upgradePreis(i, j) { return BETRIEBE[i].basisPreis * UPGRADE_PREIS_FAKTOREN[j]; }
function upgradeKaufen(s, i, j) {
  if (!upgradeVerfuegbar(s, i, j)) return false;
  const p = upgradePreis(i, j);
  if (s.geld < p) return false;
  s.geld -= p;
  s.upgrades[i][j] = true;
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

/* Zähler für die Upgrades-Ansicht: nur kaufbare Cash-Upgrades (Betrieb + global).
   Engel-Upgrades und Spezial-Meilensteine werden getrennt ausgewiesen. */
function upgradesZaehler(s) {
  let gekauft = 0;
  s.upgrades.forEach(u => u.forEach(g => { if (g) gekauft++; }));
  s.globalUpgrades.forEach(g => { if (g) gekauft++; });
  return { gekauft, gesamt: BETRIEBE.length * UPGRADE_SCHWELLEN.length + GLOBAL_UPGRADES.length };
}
function betriebUpgradesZaehler(s, i) {
  let gekauft = 0;
  s.upgrades[i].forEach(g => { if (g) gekauft++; });
  return { gekauft, gesamt: UPGRADE_SCHWELLEN.length };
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
   Ohne Leiter: höchstens ein Zyklus, danach Stillstand. */
function abrechnen(s, jetzt) {
  let verdienst = 0, zyklen = 0;
  BETRIEBE.forEach((_, i) => {
    const b = s.betriebe[i];
    if (b.zyklusStart === null || b.anlagen < 1) return;
    const dauerMs = dauerSekunden(s, i) * 1000;
    const vergangen = jetzt - b.zyklusStart;
    if (vergangen < dauerMs) return;
    const ertrag = ertragProZyklus(s, i);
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
  return { verdienst, zyklen };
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
    erstelltAm: s.erstelltAm
  };
  const frisch = neuerSpielstand();
  Object.assign(s, frisch, behalten);
  s.geld = frisch.geld;
  return neue;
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
  PREIS_FAKTOR, BETRIEBE, LEITER, MEILENSTEINE, MEILENSTEIN_ARTEN, meilensteinArt,
  SPEZIAL_MEILENSTEINE, GLOBAL_SPEZIAL,
  UPGRADE_SCHWELLEN, UPGRADE_PREIS_FAKTOREN,
  UPGRADE_NAMEN, GLOBAL_UPGRADES, ENGEL_NENNER, ENGEL_BONUS_PRO, ENGEL_UPGRADES,
  neuerSpielstand, spielstandSicher, engelFaktor, engelBonusPro,
  meilensteineErreicht, meilensteineNachArt, naechsterMeilenstein,
  spezialFaktoren, naechsterSpezialMeilenstein, globalSpezialFaktoren, naechsterGlobalSpezial,
  tempoFaktor, gewinnFaktor,
  dauerSekunden, ertragProZyklus, gesamtAnlagen, betriebSichtbar, betriebEntdeckt,
  preisNaechste, kaufPreis, maxKaufbar, kaufen, leiterKaufen,
  upgradeVerfuegbar, upgradePreis, upgradeKaufen, globalUpgradeVerfuegbar, globalUpgradeKaufen,
  engelUpgrade, engelUpgradeGekauft, engelUpgradeKaufbar, engelUpgradeKaufen,
  upgradesZaehler, betriebUpgradesZaehler,
  zyklusLaeuft, zyklusStarten, zyklusFortschritt, abrechnen,
  engelFuerUebergabe, uebergabe, formatZahl, formatGeld, formatDauer
};

if (typeof module !== 'undefined' && module.exports) module.exports = API;
if (typeof window !== 'undefined') window.HK = API;
