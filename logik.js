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
   ein Engel-SOFT-CAP: Bis 1.000 Engel zählt jeder Engel voll, darüber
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
   stand.kaufMenge, die Auswahl wird wie gehabt gespeichert.
   v5.0 (26.12.2026, Chanties Entscheidung „Beides: neue Welt und
   größere Zahlen" + Zusatz „Dazu noch eine Max-Taste" + Zusatz-
   Anforderung „Beachten, dass die Engel auch weiter steigen"):
   TEIL A – GROSSZAHLEN-ENGINE (Abschnitt gleich unten): Die
   10^300-Deckelung aus v4.8 ist ersetzt durch eine echte
   Großzahlen-Rechnung nach dem break_infinity-Prinzip: Jeder
   Kernwert (Geld, Engel, Verdienste, Preise, Erträge, Faktoren)
   ist ein GZ-Objekt {m, e} = Mantisse × 10^Exponent. Kein Wert
   kann je wieder Infinity/NaN werden, die Größenordnung ist
   praktisch unbegrenzt (Exponent bis weit über 10^6). Unterhalb
   von 10^300 rechnet die Engine exakt wie bisher (alle alten
   Logik-Tests laufen inhaltlich weiter, Simulations-Korridore
   unverändert). Das Speicherformat der Kernwerte im Spielstand
   ist jetzt {m, e} (JSON-sicher); die Migration übernimmt alte
   Zahlen-Stände verlustfrei, die v4.8-Reparaturregeln für
   nicht-endliche Werte bleiben wirksam.
   TEIL B – NEUE WELT „MOND-HOF" 🚀: Zweite, eigenständige
   Wirtschaft (Vorbild Adventure Capitalist: Erde → Mond) mit
   eigener Währung (Mond-Taler 🌕), 10 eigenen Betrieben, eigenen
   Leitern, eigenen Upgrade-Leitern (gleiche Generator-Logik,
   ehrliche getrennte Zähler) und eigener Prestige-Währung
   (Sternen-Engel ⭐, eigene Formel, per Simulation auf eine
   erste Mond-Übergabe nach ~1–3 Stunden Mond-Spielzeit
   kalibriert). Freischaltung ab Gold-Status LEGENDE. Jede Welt
   produziert auch weiter, während man in der anderen ist.
   Der Gold-Status zählt den Lebenszeit-Verdienst BEIDER Welten
   zusammen und sein Bonus wirkt in beiden Welten. Tagesbonus
   gilt pro Welt getrennt. Dazu 5 neue Mond-Erfolge (25 gesamt).
   Der Spielstand ist jetzt ein Wurzel-Objekt: {aktivWelt,
   welten: {erde, mond}, einstellungen, spieltage, erfolge, …} –
   jede Welt ist ein eigener Welt-Stand mit der bisherigen
   Struktur. Die Kaufmenge wird PRO WELT gespeichert.
   TEIL C – MAX-TASTE: Kaufmengen-Auswahl bekommt die fünfte
   Stufe „Max": kauft mit einem Tipp so viele Anlagen, wie mit
   dem aktuellen Geld möglich sind (bis 99.999), Preis exakt als
   Summe der Einzelschritte (für große Mengen über die geometrische
   Reihe in der Engine), nie mehr als das vorhandene Geld.
   ZUSATZ ENGEL: Die Engel-Wirkungs-Kurve wurde auf der neuen
   Engine neu kalibriert – bis 1.000 Engel exakt wie bisher,
   darüber gilt jetzt wirksam = 1.000·(1 + ln x) + 1.000·(x^0,25 − 1)
   mit x = Engel/1.000. Sie liegt ÜBERALL auf oder über der alten
   Log-Kurve (Bestandsschutz) und wächst bei sehr großen Beständen
   spürbar weiter, statt gefühlt einzufrieren: Bei 10^141 Engeln
   gibt jede weitere Übergabe in Chanties Größenordnung noch
   +5 % bis +34 % wirksamen Bonus (per Test belegt). Auch der
   Engel-ZUWACHS selbst stagniert nicht mehr: Ohne die alte
   10^300-Kappe wächst der Runden-Verdienst (und damit die
   Übergabe-Engel) in seiner Größenordnung unbegrenzt weiter. */
'use strict';

/* ---------- Großzahlen-Engine (v5.0, Teil A) ----------
   Ein Großzahl-Wert (GZ) ist ein schlichtes Objekt { m, e }:
   Wert = m × 10^e, mit Mantisse m ∈ [1, 10) (Vorzeichen über m)
   oder exakt der Null { m: 0, e: 0 }. Der Exponent e ist eine
   ganze JavaScript-Zahl und kann praktisch beliebig groß werden
   (bis 2^53 exakt darstellbar – gefordert sind ≥ 10^6).
   GZ-Objekte sind unveränderlich gemeint: Jede Rechenfunktion
   liefert ein NEUES Objekt, und sie sind direkt JSON-fähig –
   so landen sie ohne Sonderbehandlung im Spielstand.
   Unterhalb von 10^300 rechnet die Engine mit derselben
   Genauigkeit wie die bisherigen JS-Zahlen (Mantisse = double):
   gzAusZahl/gzZuZahl sind dort verlustfrei, und die alten Tests
   (Toleranz 10^-9 relativ) laufen unverändert weiter. */
function gzNorm(m, e) {
  if (typeof m !== 'number' || !isFinite(m) || m === 0) return { m: 0, e: 0 };
  if (typeof e !== 'number' || !isFinite(e)) e = 0;
  e = Math.round(e);
  const am = Math.abs(m);
  if (am >= 1 && am < 10) return { m, e };
  const lg = Math.floor(Math.log10(am));
  let nm = m / Math.pow(10, lg);
  e += lg;
  /* Rundungs-Nachkorrektur an den Zehnergrenzen */
  if (Math.abs(nm) >= 10) { nm /= 10; e += 1; }
  else if (Math.abs(nm) < 1 && nm !== 0) { nm *= 10; e -= 1; }
  return { m: nm, e };
}
/* GZ aus Zahl, Zeichenkette, {m,e}-Objekt oder GZ (wird kopiert).
   Nicht-endliche Zahlen (Infinity/NaN) werden zur Null – kaputte
   Werte fängt vorher die Reparatur in spielstandSicher() ab;
   hier darf nie ein Infinity/NaN in einen Spielwert gelangen. */
function GZ(x) {
  if (x === null || x === undefined) return { m: 0, e: 0 };
  if (typeof x === 'number') {
    if (!isFinite(x) || x === 0) return { m: 0, e: 0 };
    return gzNorm(x, 0);
  }
  if (typeof x === 'string') {
    const n = Number(x);
    return isFinite(n) ? GZ(n) : { m: 0, e: 0 };
  }
  if (typeof x === 'object') {
    const m = (typeof x.m === 'number' && isFinite(x.m)) ? x.m : 0;
    const e = (typeof x.e === 'number' && isFinite(x.e)) ? Math.round(x.e) : 0;
    if (m === 0) return { m: 0, e: 0 };
    return gzNorm(m, e);
  }
  return { m: 0, e: 0 };
}
const GZ_NULL = Object.freeze({ m: 0, e: 0 });
const GZ_EINS = Object.freeze({ m: 1, e: 0 });
function gzIstNull(a) { return !a || a.m === 0; }
function gzIstPositiv(a) { return !!a && a.m > 0; }
/* Gültiges GZ-Objekt? (für Tests und die Stand-Prüfung) */
function gzIstGueltig(a) {
  return !!a && typeof a === 'object' && typeof a.m === 'number' && isFinite(a.m) &&
    typeof a.e === 'number' && isFinite(a.e) && (a.m === 0 || (Math.abs(a.m) >= 1 && Math.abs(a.m) < 10));
}
function gzAbs(a) { a = GZ(a); return a.m < 0 ? { m: -a.m, e: a.e } : a; }
function gzNeg(a) { a = GZ(a); return a.m === 0 ? { m: 0, e: 0 } : { m: -a.m, e: a.e }; }
/* Vergleich: −1 / 0 / +1 wie üblich. */
function gzVergleich(a, b) {
  a = GZ(a); b = GZ(b);
  if (a.m === 0 && b.m === 0) return 0;
  if (a.m === 0) return b.m > 0 ? -1 : 1;
  if (b.m === 0) return a.m > 0 ? 1 : -1;
  if ((a.m < 0) !== (b.m < 0)) return a.m < 0 ? -1 : 1;
  const neg = a.m < 0;
  if (a.e !== b.e) return (a.e > b.e) !== neg ? 1 : -1;
  if (a.m === b.m) return 0;
  return (a.m > b.m) !== neg ? 1 : -1;
}
function gzGleich(a, b) { return gzVergleich(a, b) === 0; }
function gzKleiner(a, b) { return gzVergleich(a, b) < 0; }
function gzGroesser(a, b) { return gzVergleich(a, b) > 0; }
/* Addition/Subtraktion: Exponenten angleichen; liegt der kleinere
   Wert mehr als 17 Zehnerpotenzen unter dem größeren, ist er
   rechnerisch bedeutungslos (Standard-Verhalten der Idle-Engines)
   und das Ergebnis ist der größere Wert allein. */
function gzPlus(a, b) {
  a = GZ(a); b = GZ(b);
  if (a.m === 0) return b;
  if (b.m === 0) return a;
  if (a.e < b.e) { const t = a; a = b; b = t; }
  const diff = a.e - b.e;
  if (diff > 17) return a;
  const bm = b.m / Math.pow(10, diff);
  return gzNorm(a.m + bm, a.e);
}
function gzMinus(a, b) { return gzPlus(a, gzNeg(GZ(b))); }
function gzMal(a, b) {
  a = GZ(a); b = GZ(b);
  if (a.m === 0 || b.m === 0) return { m: 0, e: 0 };
  return gzNorm(a.m * b.m, a.e + b.e);
}
function gzDurch(a, b) {
  a = GZ(a); b = GZ(b);
  if (a.m === 0 || b.m === 0) return { m: 0, e: 0 };
  return gzNorm(a.m / b.m, a.e - b.e);
}
/* Mit einer gewöhnlichen Zahl multiplizieren/dividieren (Faktoren,
   Prozentsätze, Zähler) – die Zahl selbst darf groß, aber muss
   endlich sein. */
function gzMalZahl(a, f) {
  a = GZ(a);
  if (a.m === 0 || typeof f !== 'number' || !isFinite(f) || f === 0) return { m: 0, e: 0 };
  return gzMal(a, GZ(f));
}
function gzDurchZahl(a, f) {
  a = GZ(a);
  if (a.m === 0 || typeof f !== 'number' || !isFinite(f) || f === 0) return { m: 0, e: 0 };
  return gzDurch(a, GZ(f));
}
/* Potenz mit gewöhnlichem Exponenten p (z. B. Wurzel p = 0,5,
   vierte Wurzel p = 0,25, oder 1,15^n über p = n bei Basis-Zahl). */
function gzPow(a, p) {
  a = GZ(a);
  if (a.m === 0) return { m: 0, e: 0 };
  if (p === 0) return { m: 1, e: 0 };
  if (a.m < 0 && Math.floor(p) !== p) return { m: 0, e: 0 }; /* negative Basis + Bruch-Exponent: im Spiel nicht vorgesehen */
  return gzAusLog10(gzLog10(a) * p);
}
/* Gewöhnliche Basis hoch ganzzahligem/kleinem Exponenten: basis^p als GZ. */
function gzPowZahl(basis, p) {
  if (typeof basis !== 'number' || !isFinite(basis) || basis <= 0) return { m: 0, e: 0 };
  return gzAusLog10(Math.log10(basis) * p);
}
function gzSqrt(a) { return gzPow(a, 0.5); }
/* Zehnerlogarithmus als gewöhnliche Zahl (für Kurven, Schätzungen
   und die Max-Kauf-Rechnung). Für die Null: −Infinity (nur als
   Rechenzwischenwert, nie als Spielwert). */
function gzLog10(a) {
  a = GZ(a);
  if (a.m === 0) return -Infinity;
  return a.e + Math.log10(Math.abs(a.m));
}
/* GZ aus einem Zehnerlogarithmus bauen (Umkehrung zu gzLog10). */
function gzAusLog10(l) {
  if (typeof l !== 'number' || !isFinite(l)) return { m: 0, e: 0 };
  const e = Math.floor(l);
  return gzNorm(Math.pow(10, l - e), e);
}
/* Abrunden auf ganze Zahl (Engel, Anlagen-Geld …). Ab 10^15 ist
   jede GZ rechnerisch bereits ganzzahlig (die Mantisse hat nur
   ~16 signifikante Stellen) – dort ist Floor die Identität. */
function gzFloor(a) {
  a = GZ(a);
  if (a.m === 0 || a.e >= 15) return a;
  const n = a.m * Math.pow(10, a.e);
  const f = a.m < 0 ? Math.ceil(n) : Math.floor(n);
  return GZ(f);
}
/* Als gewöhnliche Zahl lesen – NUR für Anzeigen-Verhältnisse,
   Zähler und Stellen, an denen ein gedeckelter Wert genügt
   (Fortschritt 0..1, Statistik). Läuft der Wert über den
   Zahlenbereich hinaus, kommt die größte endliche Zahl zurück –
   niemals Infinity. Spielwerte selbst bleiben immer GZ. */
function gzZuZahl(a) {
  a = GZ(a);
  if (a.m === 0) return 0;
  if (a.e > 308) return a.m < 0 ? -Number.MAX_VALUE : Number.MAX_VALUE;
  if (a.e < -320) return 0;
  return a.m * Math.pow(10, a.e);
}
/* Wie gzZuZahl, aber mit eigener Obergrenze (z. B. Zyklen-Zähler). */
function gzZuZahlMax(a, max) {
  const z = gzZuZahl(a);
  return z > max ? max : z;
}

/* ---------- Konstanten ---------- */

const PREIS_FAKTOR = 1.15;

/* Max-Level (v4): höchstens 99.999 Anlagen je Betrieb – hartes Kauf-Cap. */
const MAX_ANLAGEN = 99999;

/* Reparatur-Ersatzwerte für kaputte Spielstände (v4.8, in v5.0 als
   GZ): Geld-Ersatz für die laufende Runde und die Mindest-Engel-Zahl
   = Chanties letzter bestätigter Stand aus dem v4.6-Screenshot
   (1,69 Duovigint. Engel = 1,69×10^69). */
const REPARATUR_GELD = GZ(1e60);
const REPARATUR_MIN_ENGEL = GZ(1.69e69);

/* ---------- Welten (v5.0, Teil B) ----------
   Zwei eigenständige Wirtschafts-Welten. Jede Welt hat eigene
   Betriebe, Leiter, Upgrade-Tabellen und eine eigene Prestige-
   Währung. Die Mechanik-Tabellen (Meilensteine, Upgrade-Leitern,
   Leiter-Arten …) teilen sich beide Welten; was Namen, Preise und
   Währung angeht, hat jede Welt ihre eigenen Konstanten unten. */
const WELTEN = {
  erde: {
    key: 'erde', name: 'Erde', icon: '🌍',
    geldLabel: '💰 Dein Geld', geldSuffix: ' €', geldName: 'Euro',
    engelName: 'Hof-Engel', engelNameSingular: 'Engel', engelIcon: '👼',
    uebergabeName: 'Hof', startClaim: 'Dein Hof. Dein Imperium.'
  },
  mond: {
    key: 'mond', name: 'Mond-Hof', icon: '🌕',
    geldLabel: '🌕 Deine Mond-Taler', geldSuffix: ' 🌕', geldName: 'Mond-Taler',
    engelName: 'Sternen-Engel', engelNameSingular: 'Sternen-Engel', engelIcon: '⭐',
    uebergabeName: 'Mond-Hof', startClaim: 'Dein Mond-Hof. Dein Sternen-Imperium.'
  }
};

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

/* Mond-Betriebe (v5.0): Preis-/Ertrags-/Dauer-Leiter exakt wie auf
   der Erde (bewährtes Muster, Faktor 1,15) – nur Namen, Icons und
   Währung (Mond-Taler) sind neu. Startkapital = Preis des ersten
   Betriebs (4 Mond-Taler). */
/* Mond-Betriebe: gleiche Preis-/Ertrags-Leiter wie die Erde, aber die
   Zyklen dauern ×4 so lange (auf dem Mond läuft alles langsamer –
   dadurch ist die Ertrags-Rate je Betrieb ein Viertel der Erde).
   Grund: Der Mond startet mit dem Legende-Gold-Bonus (+85 %) – mit
   Erd-Tempo war die erste Mond-Übergabe in der Simulation schon nach
   ~20 Min. erreicht. Mit ×4-Dauern (und dem Sternen-Engel-Nenner
   9×10^24) liegt sie bei ~2 Std. (Simulation siehe
   tests/test-simulation.js, Korridor 1–3 Std.). Die Preis-Leiter
   selbst (Faktor 1,15 je Anlage) ist unverändert. */
const MOND_BETRIEBE = [
  { name: 'Mond-Eierstand',     icon: '🥚', basisPreis: 4,           basisErtrag: 1,         basisDauer: 4 },
  { name: 'Krater-Kartoffeln',  icon: '🥔', basisPreis: 50,          basisErtrag: 12,        basisDauer: 12 },
  { name: 'Sternen-Weizen',     icon: '🌟', basisPreis: 600,         basisErtrag: 150,       basisDauer: 24 },
  { name: 'Kometen-Mais',       icon: '☄️', basisPreis: 7200,        basisErtrag: 1800,      basisDauer: 48 },
  { name: 'Gravitations-Kuhstall', icon: '🐄', basisPreis: 86000,     basisErtrag: 21500,     basisDauer: 96 },
  { name: 'Astro-Imkerei',      icon: '🐝', basisPreis: 1030000,     basisErtrag: 258000,    basisDauer: 192 },
  { name: 'Mond-Weinberg',      icon: '🍇', basisPreis: 12400000,    basisErtrag: 3100000,   basisDauer: 384 },
  { name: 'Orbital-Molkerei',   icon: '🛰️', basisPreis: 149000000,   basisErtrag: 37000000,  basisDauer: 768 },
  { name: 'Raketen-Teile-Werk', icon: '🚀', basisPreis: 1790000000,  basisErtrag: 447000000, basisDauer: 1536 },
  { name: 'Galaxien-Konzern',   icon: '🛸', basisPreis: 21500000000, basisErtrag: 5370000000, basisDauer: 3072 }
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

/* Mond-Leiter (v5.0): eigene Figuren, Einstellpreise wie auf der Erde. */
const MOND_LEITER = [
  { name: 'Krater-Karla',   icon: '👩‍🚀', preis: 1000 },
  { name: 'Mond-Malte',     icon: '🧑‍🚀', preis: 5000 },
  { name: 'Sternen-Svenja', icon: '👩‍🚀', preis: 25000 },
  { name: 'Kometen-Kurt',   icon: '👨‍🚀', preis: 100000 },
  { name: 'Gravita-Greta',  icon: '👩‍🚀', preis: 500000 },
  { name: 'Astro-Anton',    icon: '👨‍🚀', preis: 2500000 },
  { name: 'Reben-Rudi',     icon: '🧑‍🚀', preis: 12000000 },
  { name: 'Orbital-Olga',   icon: '👩‍🚀', preis: 60000000 },
  { name: 'Raketen-Ralf',   icon: '🧑‍🔧', preis: 300000000 },
  { name: 'Galaxien-Gisela', icon: '👩‍💼', preis: 1500000000 }
];

/* Welt-Zugriffe: Aus dem Welt-Stand (s.welt) die passenden Tabellen. */
function betriebeVon(s) { return (s && s.welt === 'mond') ? MOND_BETRIEBE : BETRIEBE; }
function leiterVon(s) { return (s && s.welt === 'mond') ? MOND_LEITER : LEITER; }
function weltInfo(s) { return WELTEN[(s && s.welt === 'mond') ? 'mond' : 'erde']; }

/* ---------- Leiter-Ausbau (v4.4, in v4.6 stark erweitert) ----------
   Jeder eingestellte Leiter hat eine Stufe von 1 bis LEITER_MAX_STUFE.
   Stufe 1 = exakt das alte Verhalten (nur Dauerlauf, KEIN Zusatzeffekt).
   Jede weitere Stufe gibt seinem Betrieb Gewinn +25 % (eigener Faktor),
   jede 5. Stufe (5, 10, 15, …, 250) zusätzlich Tempo +10 %.
   Die „Führungskräfte-Akademie" (globales Leiter-Upgrade) verstärkt beide
   Stufen-Schritte um +50 % (Gewinn +37,5 %, Tempo +15 %), das
   „Elite-Training" (v4.6) legt noch einmal +50 % obendrauf (zusammen:
   Gewinn +50 %, Tempo +20 % je Schritt). Gilt in beiden Welten gleich. */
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
   Stufe 100 liegt damit bei ~3,5×10^16 statt ~10^85 (alte ×5-Fortsetzung).
   Kein Stufen-Preis wurde gegenüber v4.5 erhöht.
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
   leiterUpgradeName). Gilt in beiden Welten gleich. */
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
/* Mond-Pendant (v5.0): gleiche Arten, eigene Namen je Mond-Leiter. */
const MOND_LEITER_UPGRADE_NAMEN = [
  ['Mond-Eierkunde-Schulung',   'Erfahrung: Sammelrunde im All',    'Meisterbrief der Mond-Legehennen', 'Vertiefung: Lege-Rhythmus im All',  'Meisterschaft: Flinke Hände',      'Legendenbrief der Mond-Legehennen'],
  ['Kartoffelkunde-Schulung',   'Erfahrung: Krater im Schlaf',      'Meisterbrief des Kraterbaus',      'Vertiefung: Krater-Analyse',        'Meisterschaft: Krater-Turbo',       'Legendenbrief des Kraterbaus'],
  ['Sternenweizen-Schulung',    'Erfahrung: Aussaat im All',        'Meisterbrief des Sternenbaus',     'Vertiefung: Sternen-Analyse',       'Meisterschaft: Ernte-Turbo',        'Legendenbrief des Sternenbaus'],
  ['Kometenmais-Schulung',      'Erfahrung: Mais im All',           'Meisterbrief des Kometenbaus',     'Vertiefung: Kometen-Genetik',       'Meisterschaft: Kolben-Turbo',       'Legendenbrief des Kometenbaus'],
  ['Gravitations-Schulung',     'Erfahrung: Stall in Schwerelosigkeit', 'Meisterbrief der Gravitations-Haltung', 'Vertiefung: Herden-Feintuning', 'Meisterschaft: Stall-Turbo',     'Legendenbrief der Gravitations-Haltung'],
  ['Astro-Imker-Schulung',      'Erfahrung: Bienen im All',         'Meisterbrief der Astro-Imkerei',   'Vertiefung: Schwarm-Verstehen',     'Meisterschaft: Bienen-Turbo',       'Legendenbrief der Astro-Imkerei'],
  ['Mondweinbau-Schulung',      'Erfahrung: Reben im All',          'Meisterbrief des Mondweinbaus',    'Vertiefung: Reben-Feinschnitt',     'Meisterschaft: Lese-Turbo',         'Legendenbrief des Mondweinbaus'],
  ['Orbital-Molkerei-Schulung', 'Erfahrung: Molkerei im Orbit',     'Meisterbrief der Orbital-Molkerei', 'Vertiefung: Milch-Feintuning',     'Meisterschaft: Abfüll-Turbo',       'Legendenbrief der Orbital-Molkerei'],
  ['Raketentechnik-Schulung',   'Erfahrung: Schrauben im All',      'Meisterbrief der Raketentechnik',  'Vertiefung: Präzisions-Schrauben',  'Meisterschaft: Werkstatt-Turbo',    'Legendenbrief der Raketentechnik'],
  ['Galaxie-Management-Schulung', 'Erfahrung: Konzern im All',      'Meisterbrief der Galaxie-Führung', 'Vertiefung: Galaxie-Strategie',     'Meisterschaft: Management-Turbo',   'Legendenbrief der Galaxie-Führung']
];
function leiterUpgradeNamenVon(s) { return (s && s.welt === 'mond') ? MOND_LEITER_UPGRADE_NAMEN : LEITER_UPGRADE_NAMEN; }
function leiterUpgradeName(s, i, a) {
  const namen = leiterUpgradeNamenVon(s);
  if (a < namen[i].length) return namen[i][a];
  return 'Ausbaustufe ' + (a - namen[i].length + 1); /* v4.7: prozedurale Fortsetzung */
}
function leiterUpgradeText(a) {
  const art = LEITER_UPGRADE_ARTEN[a];
  return (art.art === 'gewinn' ? 'Gewinn seines Betriebs ×' : 'Tempo seines Betriebs ×') + art.faktor +
    ' · braucht Leiter-Stufe ' + art.stufeMin;
}

/* Globale Leiter-Upgrades (einmalig, Geld der jeweiligen Welt, eigene Karte
   in der Leiter-Ansicht). Voraussetzung: so viele Leiter eingestellt.
   Der Personalrabatt wirkt nur auf künftige Käufe (Einstellung + Stufen),
   nie rückwirkend. Definitionen (IDs, Preise, Effekte) teilen sich beide
   Welten; der Mond zeigt eigene Anzeigenamen (MOND_LEITER_GLOBAL_NAMEN). */
const LEITER_GLOBAL_UPGRADES = [
  { id: 'akademie',       name: 'Führungskräfte-Akademie', preis: 100000000,  minLeiter: 5,  text: 'Alle Leiter-Stufen-Effekte +50 % stärker (Gewinn-Schritt +37,5 % statt +25 %, Tempo-Schritt +15 % statt +10 %)' },
  { id: 'personalrabatt', name: 'Personalrabatt',          preis: 10000000,   minLeiter: 2,  text: 'Alle Leiter-Einstell- und Stufen-Kosten −25 % (nur für künftige Käufe, keine Rückerstattung)' },
  { id: 'zweite-schicht', name: 'Zweite Schicht',          preis: 1000000000, minLeiter: 8,  text: 'Betriebe mit Leiter produzieren offline doppelt so schnell' },
  /* v4.6: 3 weitere Team-Upgrades (IDs ans Ende gehängt = Migration bleibt positionsgleich). */
  { id: 'stufenrabatt',   name: 'Stufen-Rabatt',           preis: 500000000000,    minLeiter: 4,  text: 'Alle Leiter-Stufen kosten 25 % weniger (wirkt zusätzlich zum Personalrabatt – zusammen −43,75 %)' },
  { id: 'elite-training', name: 'Elite-Training',          preis: 5000000000000,   minLeiter: 6,  text: 'Alle Leiter-Stufen-Effekte noch einmal +50 % stärker (mit der Akademie zusammen: Gewinn-Schritt +50 %, Tempo-Schritt +20 %)' },
  { id: 'nacht-team',     name: 'Nacht-Team',              preis: 50000000000000,  minLeiter: 10, text: 'Betriebe mit Leiter produzieren offline dreifach so schnell (mit der Zweiten Schicht zusammen; ohne sie doppelt)' }
];
const MOND_LEITER_GLOBAL_NAMEN = {
  'akademie': 'Mond-Akademie der Flugleiter',
  'personalrabatt': 'Personalrabatt',
  'zweite-schicht': 'Zweite Schicht',
  'stufenrabatt': 'Stufen-Rabatt',
  'elite-training': 'Elite-Training im All',
  'nacht-team': 'Nacht-Team auf dem Mond'
};
function leiterGlobalName(s, id) {
  if (s && s.welt === 'mond' && MOND_LEITER_GLOBAL_NAMEN[id]) return MOND_LEITER_GLOBAL_NAMEN[id];
  const g = LEITER_GLOBAL_UPGRADES.find(x => x.id === id);
  return g ? g.name : id;
}

/* Meilensteine je Betrieb: abwechselnd Tempo ×2 und Gewinn ×2, bis 1.000 Anlagen.
   25 Tempo, 50 Gewinn, 100 Tempo, 200 Gewinn, … 900 Tempo, 1.000 Gewinn.
   Bei 1.000 Anlagen also kumulativ Tempo ×64 und Gewinn ×64 (nur Meilensteine).
   Gilt in beiden Welten gleich. */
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

/* Globale Spezial-Meilensteine (Gesamt-Anlagen über alle Betriebe einer Welt). */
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
   Preis = Basis-Preis × 10 × 5^Stufenindex (das v3-Raster, exakt fortgesetzt).
   Leitern gelten in beiden Welten gleich; nur die Namen sind welt-eigen. */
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
/* Mond-Namen der Gewinn-Stufen (v5.0): gleiche Leiter, eigene Namen je
   Mond-Betrieb (Spalten = Mond-Betriebe in MOND_BETRIEBE-Reihenfolge). */
const MOND_UPGRADE_NAMEN = [
  ['Mond-Legehennen', 'Krater-Kartoffel Premium', 'Sternen-Garben', 'Kometen-Silomais', 'Schwerelose Kühe', 'Astro-Honig-Linie', 'Mondreben-Auslese', 'Orbital-Vollmilch', 'Raketen-Präzisionsteile', 'Galaxien-Vertriebsflotte'],
  ['Doppelter Mond-Legeplatz', 'Kartoffel-Stand XL', 'Sternen-Dreschflotte', 'Kometen-Bewässerung', 'Schwebe-Melkroboter', 'Astro-Imker-Team', 'Krater-Keller-Ausbau', 'Orbital-Käserei', 'Montageband II im All', 'Mond-Filialen'],
  ['Mond-Legeimperium', 'Krater-Großmarkt', 'Sternen-Flugfeld', 'Kometen-Kombinat', 'Mond-Biosiegel', 'Astro-Honig-Manufaktur', 'Mond-Weinschloss', 'Orbital-Molkerei-Konzern', 'Raketen-Fabrik-Ausbau', 'Galaxien-Handelsbüro'],
  ['Mond-Freiland-Paradies', 'Krater-Gewächshaus', 'Sternen-Silotürme', 'Kometen-Trocknung XL', 'Schwebe-Weide-Imperium', 'Astro-Bienenhotel', 'Mond-Barrique-Keller', 'Orbital-Abfüllanlage', 'Roboter-Montage im All', 'Galaxien-Börsengewicht'],
  ['Mond-Eier-Sortierfabrik', 'Krater-Frischlogistik', 'Sternen-Getreidebörse', 'Kometen-Veredelung', 'Mond-Premium-Siegel', 'Astro-Propolis-Labor', 'Mond-Weinstraße', 'Orbital-Jogurt-Imperium', 'Autonome Mond-Rover', 'Galaktische Handelsrouten'],
  ['Mondfrühstücksei-Marke', 'Krater-Handelsimperium', 'Sternen-Exportvertrag', 'Kometen-Popcorn-Marke', 'Schwerelos-Rinderverband', 'Astro-Honig-Weltvertrieb', 'Mond-Champagner-Linie', 'Orbital-Milchpulver', 'Raketen-Werks-Kette', 'Galaxien-Konzernzentrale'],
  ['Riesen-Mond-Legekolonie', 'Krater-Hydrokultur', 'Sternen-Drohnen-Aussaat', 'Kometen-Energiepark', 'Premium-Schwereloslinie', 'Astro-Waben-Großanlage', 'Mond-Grand-Cru', 'Orbital-Heißmilchwerk', 'Fertigungs-Roboterarme', 'Interplanetares Netz'],
  ['Mond-Eier-Großsortierung', 'Krater-Tiefkühl-Logistik', 'Sternen-Getreideterminal', 'Kometen-Stärkefabrik', 'Schwebe-Käse-Reifekeller', 'Astro-Schleuderhalle', 'Mond-Sekt-Manufaktur', 'Orbital-Butter-Großwerk', 'Schwerlast-Montageband', 'Galaktischer Saatgut-Handel'],
  ['Mond-Legeleistungs-Rekord', 'Krater-Exportzentrum', 'Sternen-Ernte-Flugstaffel', 'Kometen-Stärkefabrik XL', 'Schwebe-Resort Deluxe', 'Astro-Bienenstock-Hochhaus', 'Mond-Wein-Auktionshaus', 'Orbital-Milchstraße-Vertrieb', 'Autonome Raketen-Halle', 'Galaktische Börsenplätze'],
  ['Goldenes Mond-Ei-Programm', 'Krater-Frischwaren-Drehkreuz', 'Sternen-Silo-Großstadt', 'Kometen-Kinoverträge', 'Premium-Schwerelos-Steaklinie', 'Astro-Propolis-Großlabor', 'Mond-Jahrgangs-Archiv', 'Orbital-Joghurt-Marke XL', 'Raketen-Produktionsrekord', 'Galaxien-Datenimperium'],
  ['Mond-Eier-Veredelung', 'Krater-Gewürzlinie', 'Sternen-Weltbörse', 'Kometen-Genomlinie', 'Mond-Spitzenzucht', 'Astro-Honig-Exportimperium', 'Mond-Champagner-Weltlinie', 'Orbital-Milchpulver-Weltwerk', 'Raketen-Weltrekord', 'Galaktischer Agrar-Index'],
  ['Weltmarke Mondei Plus', 'Krater-Weltimperium', 'Sternen-Weizen-Monopol', 'Kometen-Weltimperium', 'Schwerelos-Weltverband', 'Astro-Honig-Monopol', 'Mond-Wein-Legende', 'Orbital-Milch-Weltkonzern', 'Raketen-Weltimperium', 'Galaxien-Monopol']
];
function upgradeNamenVon(s) { return (s && s.welt === 'mond') ? MOND_UPGRADE_NAMEN : UPGRADE_NAMEN; }
/* Name einer Gewinn-Stufe: Stufen 1–12 haben eigene Namen,
   fortgesetzte Stufen heißen ehrlich-systematisch „Ausbaustufe N". */
function upgradeName(s, i, j) {
  const namen = upgradeNamenVon(s);
  if (j < namen.length) return namen[j][i];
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
const MOND_TEMPO_UPGRADE_NAMEN = [
  ['Schnelle Mond-Sammelrunde', 'Krater-Blitzernte', 'Sternen-Express-Aussaat', 'Kometen-Turbo-Bewässerung', 'Schwebe-Melk-Express', 'Astro-Sprintteam', 'Mond-Lese-Blitztrupp', 'Orbital-Abfüll-Turbo', 'Raketen-Fließband Plus', 'Galaxien-Expresswege'],
  ['Mond-Förderband-System', 'Krater-Kühllogistik-Blitz', 'Sternen-Dresch-Express', 'Kometen-Ernte-Rennteam', 'Schwebe-Weide-Shuttle', 'Astro-Schleuder-Turbo', 'Mond-Keller-Expresslift', 'Orbital-Tankflotte', 'Roboter-Fließband im All', 'Galaxien-Fracht-Drehkreuz'],
  ['Vollautomatische Mond-Sammellinie', 'Krater-Hochgeschwindigkeits-Logistik', 'Sternen-Ernte-Flugexpress', 'Kometen-Expresswerk', 'Schwebe-Melkroboter-Flotte', 'Astro-Bienen-Expressnetz', 'Mond-Wein-Expresskeller', 'Orbital-Milch-Expresspipeline', 'Raketen-Überholspur', 'Galaxien-Expressnetz']
];
function tempoUpgradeNamenVon(s) { return (s && s.welt === 'mond') ? MOND_TEMPO_UPGRADE_NAMEN : TEMPO_UPGRADE_NAMEN; }
function tempoUpgradeName(s, i, j) {
  const namen = tempoUpgradeNamenVon(s);
  if (j < namen.length) return namen[j][i];
  return 'Tempo-Ausbaustufe ' + (j + 1);
}

/* Globale Upgrades (Geld der jeweiligen Welt), frei bei so vielen Anlagen
   insgesamt. art 'gewinn': Ertrag aller Betriebe ×3 · art 'tempo': Tempo
   aller Betriebe ×2 · art 'engel': +bonus Gewinn je aktivem Engel der Welt.
   Die ersten 14 Einträge sind die v3-Upgrades (Reihenfolge = Migration!),
   in v4 prozedural auf 140 fortgesetzt: Schwellen geometrisch bis
   höchstens 950.000 (rechnerisch möglich: 10 Betriebe × 99.999 = 999.990),
   Arten im Wechsel Gewinn/Gewinn/Tempo/Engel. Preise je Art-Schritt:
   bis v4.5 ×60 (letzte Gewinn-Stufe ~10^104 € – „utopisch groß"),
   seit v4.6 nur noch ×3 – das entspricht dem Verdienst-Wachstum, das
   ein Gewinn-Upgrade selbst freischaltet (×3), wie bei der Vorlage
   Adventure Capitalist: Jede weitere Stufe bleibt damit in ähnlicher
   Spar-Zeit erreichbar statt exponentiell wegzulaufen.
   v5.0: Der Generator läuft für beide Welten – der Mond bekommt
   dieselbe Leiter mit eigenen Namen (Basis + die fünf v4.5-Upgrades
   als Mond-Pendant), ehrlicher Gesamtzähler je Welt: 145. */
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
const MOND_GLOBAL_UPGRADES_BASIS = [
  { name: 'Starke Mond-Gemeinschaft',  schwelle: 25,    preis: 500000,             art: 'gewinn' },
  { name: 'Krater-Genossenschaft',     schwelle: 100,   preis: 50000000,           art: 'gewinn' },
  { name: 'Mond-Holding',              schwelle: 250,   preis: 5000000000,         art: 'gewinn' },
  { name: 'Krater-Imperium',           schwelle: 500,   preis: 500000000000,       art: 'gewinn' },
  { name: 'Börsennotierter Mond-Hof',  schwelle: 1000,  preis: 50000000000000,     art: 'gewinn' },
  { name: 'Mondmarkt-Dominanz',        schwelle: 2000,  preis: 5000000000000000,   art: 'gewinn' },
  { name: 'Mond-Weltimperium',         schwelle: 3000,  preis: 500000000000000000, art: 'gewinn' },
  { name: 'Galaktische Mond-Genossenschaft', schwelle: 5000, preis: 5e19,         art: 'gewinn' },
  { name: 'Universaler Mond-Verbund',  schwelle: 10000, preis: 5e21,               art: 'gewinn' },
  { name: 'Turbo-Mondlogistik',        schwelle: 1500,  preis: 500000000000000,    art: 'tempo' },
  { name: 'Blitz-Verteilung im All',   schwelle: 6000,  preis: 5e18,               art: 'tempo' },
  { name: 'Goldene Sternen-Statue',    schwelle: 500,   preis: 5000000000000,      art: 'engel', bonus: 0.01 },
  { name: 'Sternenchor',               schwelle: 2000,  preis: 5e16,               art: 'engel', bonus: 0.01 },
  { name: 'Sternenkasse',              schwelle: 7500,  preis: 5e20,               art: 'engel', bonus: 0.02 }
];
const GLOBAL_STUFEN_GESAMT = 140;
const GLOBAL_MAX_SCHWELLE = 950000; /* ≤ 10 × MAX_ANLAGEN (999.990) */
function baueGlobaleUpgrades(basis, fortsetzungsNamen) {
  const liste = basis.slice();
  const start = Math.max(...liste.map(g => g.schwelle)); /* 10.000 */
  const schritte = GLOBAL_STUFEN_GESAMT - liste.length;
  const ratio = Math.pow(GLOBAL_MAX_SCHWELLE / start, 1 / schritte);
  const zaehler = { gewinn: 0, tempo: 0, engel: 0 };
  const basisPreis = { gewinn: 5e21, tempo: 5e18, engel: 5e20 };
  const artenMuster = ['gewinn', 'gewinn', 'tempo', 'engel'];
  for (let k = 1; k <= schritte; k++) {
    let t = Math.round(start * Math.pow(ratio, k));
    if (t <= liste[liste.length - 1].schwelle) t = liste[liste.length - 1].schwelle + 1;
    if (t > GLOBAL_MAX_SCHWELLE) t = GLOBAL_MAX_SCHWELLE;
    const art = artenMuster[(k - 1) % artenMuster.length];
    zaehler[art] += 1;
    const eintrag = {
      name: fortsetzungsNamen[art] + ' ' + (liste.length + 1),
      schwelle: t,
      preis: basisPreis[art] * Math.pow(3, zaehler[art]), /* v4.6: ×3 statt ×60 (siehe Kopf-Kommentar der globalen Upgrades) */
      art
    };
    if (art === 'engel') eintrag.bonus = (zaehler.engel % 5 === 0) ? 0.02 : 0.01;
    liste.push(eintrag);
  }
  return liste;
}
const GLOBAL_UPGRADES_KERN = baueGlobaleUpgrades(GLOBAL_UPGRADES_BASIS, { gewinn: 'Genossenschafts-Ausbau', tempo: 'Logistik-Ausbau', engel: 'Engelwerk' });
const MOND_GLOBAL_UPGRADES_KERN = baueGlobaleUpgrades(MOND_GLOBAL_UPGRADES_BASIS, { gewinn: 'Mond-Genossenschafts-Ausbau', tempo: 'Mond-Logistik-Ausbau', engel: 'Sternenwerk' });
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
const MOND_GLOBAL_UPGRADES_V45 = [
  { name: 'Mond-Marketing',      schwelle: 750,  preis: 2e19, art: 'gewinn' },
  { name: 'Kometen-Logistik',    schwelle: 1500, preis: 2e19, art: 'tempo' },
  { name: 'Sternen-Labor',       schwelle: 2000, preis: 1e20, art: 'gewinn' },
  { name: 'KI-Mondverwaltung',   schwelle: 3000, preis: 2e20, art: 'gewinn', faktor: 4 },
  { name: 'Goldene Mondzeiten',  schwelle: 4500, preis: 1e21, art: 'engel', bonus: 0.02 }
];
const GLOBAL_UPGRADES = GLOBAL_UPGRADES_KERN.concat(GLOBAL_UPGRADES_V45);
const MOND_GLOBAL_UPGRADES = MOND_GLOBAL_UPGRADES_KERN.concat(MOND_GLOBAL_UPGRADES_V45);
function globalUpgradesVon(s) { return (s && s.welt === 'mond') ? MOND_GLOBAL_UPGRADES : GLOBAL_UPGRADES; }
function globalUpgradeText(g, s) {
  if (g.art === 'tempo') return 'Tempo aller Betriebe ×2';
  if (g.art === 'engel') return '+' + Math.round(g.bonus * 100) + ' % Gewinn je aktivem ' + ((s && s.welt === 'mond') ? 'Sternen-Engel' : 'Hof-Engel');
  return 'Ertrag aller Betriebe ×' + (g.faktor || 3);
}

/* Hof-Engel: neue Engel = floor(100 × √(Runden-Verdienst / NENNER)).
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
/* Sternen-Engel (Mond, v5.0): dieselbe Formel-Form, eigener Nenner.
   KALIBRIERUNG (per Bot-Simulation, tests/test-simulation.js): Der Mond
   startet als frische Wirtschaft, der Spieler bringt aber den
   Gold-Status-Bonus der Legende (+85 %) mit – dadurch explodiert der
   Mond-Verdienst viel schneller als auf der Erde. Zwei Stellschrauben
   bringen die erste Mond-Übergabe (bei 25 Sternen-Engeln, Bot) in den
   Ziel-Korridor von 1–3 Stunden: (1) die Mond-Zyklen dauern ×4 so
   lange wie auf der Erde (siehe MOND_BETRIEBE), (2) dieser Nenner
   (9×10^24 statt 2×10^21 auf der Erde). Gemessen: 1. Sternen-Engel
   nach 1,60 Std., 1. Mond-Übergabe nach 1,65 Std. Mond-Spielzeit. */
const MOND_ENGEL_NENNER = 9e24;
function engelNennerVon(s) { return (s && s.welt === 'mond') ? MOND_ENGEL_NENNER : ENGEL_NENNER; }
const ENGEL_BONUS_PRO = 0.02; /* +2 % Ertrag je aktivem Engel (Basis-Stufe, beide Welten) */

/* Engel-Upgrades: werden mit Engeln der jeweiligen Welt bezahlt.
   Ausgegebene Engel zählen danach NICHT mehr für den Engel-Bonus.
   Einmalig kaufbar, bleiben bei Übergaben erhalten.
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
   aus v4.6 (Bestandsschutz).
   v5.0: Der Generator läuft zusätzlich für den Mond (eigene Basis-
   Namen/IDs mit „stern-"-Präfix, Fortsetzungen heißen „Sternenwerk N",
   Betriebs-Texte mit den Mond-Betriebsnamen) – ehrlicher Zähler je
   Welt: 1.500 Sternen-Engel-Upgrades auf dem Mond. */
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
const MOND_ENGEL_UPGRADES_BASIS = [
  { id: 'stern-giesskanne',  name: 'Sternen-Gießkanne',     icon: '🌟', preis: 10,   text: 'Alle Gewinne ×3', effekt: { gewinn: 3 } },
  { id: 'stern-turbo',       name: 'Turbo-Mondstaub',       icon: '⚡', preis: 25,   text: 'Alle Tempos ×2 – jeder Zyklus dauert nur halb so lang', effekt: { tempo: 2 } },
  { id: 'stern-verstaerker', name: 'Sternen-Verstärker',    icon: '✨', preis: 50,   text: 'Jeder aktive Sternen-Engel gibt +4 % statt +2 %', effekt: { engelSatz: 0.04 } },
  { id: 'stern-eier',        name: 'Sternen-Legehennen',    icon: '🥚', preis: 60,   text: 'Mond-Eierstand: Gewinne ×5', effekt: { betrieb: 0, gewinn: 5 } },
  { id: 'stern-fluegel',     name: 'Sternenstaub-Politur',  icon: '🪽', preis: 75,   text: 'Alle Gewinne ×3', effekt: { gewinn: 3 } },
  { id: 'stern-harfe',       name: 'Sternen-Harfe',         icon: '🎵', preis: 100,  text: 'Alle Tempos ×2 – jeder Zyklus dauert nur halb so lang', effekt: { tempo: 2 } },
  { id: 'stern-kartoffel',   name: 'Sternen-Kartoffelbeet', icon: '🥔', preis: 120,  text: 'Krater-Kartoffeln: Gewinne ×5', effekt: { betrieb: 1, gewinn: 5 } },
  { id: 'stern-rakete',      name: 'Goldene Mondrakete',    icon: '🚀', preis: 150,  text: 'Alle Gewinne ×3', effekt: { gewinn: 3 } },
  { id: 'stern-weizen',      name: 'Sternen-Weizenfeld',    icon: '🌟', preis: 250,  text: 'Sternen-Weizen: Gewinne ×5', effekt: { betrieb: 2, gewinn: 5 } },
  { id: 'stern-wolke',       name: 'Staubwolken-Fuhrpark',  icon: '☁️', preis: 300,  text: 'Alle Gewinne ×3', effekt: { gewinn: 3 } },
  { id: 'stern-buchhaltung', name: 'Galaktische Buchhaltung', icon: '📖', preis: 400, text: 'Jeder aktive Sternen-Engel gibt +6 % statt +2 % (ersetzt schwächere Sternen-Sätze, nicht zusätzlich)', effekt: { engelSatz: 0.06 } },
  { id: 'stern-sonnenrad',   name: 'Sternenrad',            icon: '☀️', preis: 600,  text: 'Alle Tempos ×2 – jeder Zyklus dauert nur halb so lang', effekt: { tempo: 2 } },
  { id: 'stern-aureole',     name: 'Sternenschein XL',      icon: '😇', preis: 800,  text: 'Jeder aktive Sternen-Engel gibt +8 % statt +2 % (ersetzt schwächere Sternen-Sätze, nicht zusätzlich)', effekt: { engelSatz: 0.08 } },
  { id: 'stern-regenbogen',  name: 'Sternenbogen-Brücke',   icon: '🌈', preis: 1500, text: 'Alle Gewinne ×3', effekt: { gewinn: 3 } },
  { id: 'stern-thron',       name: 'Sternenthron',          icon: '👑', preis: 2500, text: 'Jeder aktive Sternen-Engel gibt +10 % statt +2 % (ersetzt schwächere Sternen-Sätze, nicht zusätzlich)', effekt: { engelSatz: 0.10 } }
];
const ENGEL_STUFEN_GESAMT = 1500; /* v4.7: 1.500 statt 150 – Generator-Logik unverändert weitergelaufen */
function baueEngelUpgrades(basis, betriebeTabelle, werkPraefix, werkName) {
  const liste = basis.slice();
  const ikonen = ['🌟', '⚡', '✨', '🚜', '☁️', '🌈', '😇', '👑'];
  for (let m = 1; liste.length < ENGEL_STUFEN_GESAMT; m++) {
    const nr = liste.length + 1;
    /* v4.6: ×1,32 nur bis Schritt 6, danach ×1,03 (siehe Kommentar oben). */
    const preis = Math.round(2500 * Math.pow(1.32, Math.min(m, 6)) * Math.pow(1.03, Math.max(0, m - 6)));
    const icon = ikonen[(m - 1) % ikonen.length];
    const art = (m - 1) % 4;
    if (art === 0) {
      liste.push({ id: werkPraefix + m, name: werkName + ' ' + nr, icon, preis, text: 'Alle Gewinne ×3', effekt: { gewinn: 3 } });
    } else if (art === 1) {
      liste.push({ id: werkPraefix + m, name: werkName + ' ' + nr, icon, preis, text: 'Alle Tempos ×2 – jeder Zyklus dauert nur halb so lang', effekt: { tempo: 2 } });
    } else if (art === 2) {
      const b = (m - 1) % betriebeTabelle.length;
      liste.push({ id: werkPraefix + m, name: werkName + ' ' + nr, icon, preis, text: betriebeTabelle[b].name + ': Gewinne ×5', effekt: { betrieb: b, gewinn: 5 } });
    } else {
      const satz = Math.min(0.40, 0.12 + 0.02 * Math.floor((m - 1) / 4));
      liste.push({ id: werkPraefix + m, name: werkName + ' ' + nr, icon, preis, text: 'Jeder aktive Engel gibt +' + Math.round(satz * 100) + ' % statt +2 % (ersetzt schwächere Engel-Sätze, nicht zusätzlich)', effekt: { engelSatz: satz } });
    }
  }
  return liste;
}
const ENGEL_UPGRADES = baueEngelUpgrades(ENGEL_UPGRADES_BASIS, BETRIEBE, 'werk-', 'Engelwerk');
const MOND_ENGEL_UPGRADES = baueEngelUpgrades(MOND_ENGEL_UPGRADES_BASIS, MOND_BETRIEBE, 'stern-werk-', 'Sternenwerk');
function engelUpgradesVon(s) { return (s && s.welt === 'mond') ? MOND_ENGEL_UPGRADES : ENGEL_UPGRADES; }

/* Effekt-Teillisten (v4.7, reine Rechen-Optimierung): Die Faktor-Funktionen
   unten laufen bei 1.500 Engel-Upgrades sonst je Aufruf über die ganze
   Liste. Sie durchsuchen jetzt nur die Werke ihrer eigenen Effekt-Art –
   die Reihenfolge der Multiplikationen (und damit jedes Ergebnis) bleibt
   exakt gleich, es entfallen nur die von vornherein nicht passenden
   Einträge. Jetzt je Welt getrennt aufgebaut. */
function engelWerkeNachArt(liste) {
  return {
    gewinn: liste.filter(eu => eu.effekt && eu.effekt.gewinn),
    tempo: liste.filter(eu => eu.effekt && eu.effekt.tempo),
    satz: liste.filter(eu => eu.effekt && eu.effekt.engelSatz)
  };
}
const ENGEL_WERKE = { erde: engelWerkeNachArt(ENGEL_UPGRADES), mond: engelWerkeNachArt(MOND_ENGEL_UPGRADES) };
function engelWerkeVon(s) { return ENGEL_WERKE[(s && s.welt === 'mond') ? 'mond' : 'erde']; }

/* ---------- Spielstand ----------
   v5.0: Der gespeicherte Stand ist ein WURZEL-Objekt:
   { version: 5, aktivWelt, welten: { erde: WeltStand, mond: WeltStand|null },
     einstellungen, spieltage, erfolge, statistik: { spielzeitSek },
     erstelltAm, zuletztGespeichert }
   Jeder Welt-Stand trägt die bisherige Spielfeld-Struktur seiner Welt
   (Geld/Engel/Verdienste als GZ-Objekte) plus `welt` ('erde'|'mond'),
   `kaufMenge` (pro Welt gespeichert – bewusste Entscheidung in v5.0)
   und `goldBonus` (vom Wurzel-Stand synchronisierter Gold-Status-Bonus
   als gewöhnliche Zahl 0..0,85 – mehr dazu bei goldBonusSync). */

function neuerWeltStand(welt) {
  const tab = (welt === 'mond') ? MOND_BETRIEBE : BETRIEBE;
  const ltab = (welt === 'mond') ? MOND_LEITER : LEITER;
  const euTab = (welt === 'mond') ? MOND_ENGEL_UPGRADES : ENGEL_UPGRADES;
  const guTab = (welt === 'mond') ? MOND_GLOBAL_UPGRADES : GLOBAL_UPGRADES;
  return {
    welt,
    geld: GZ(tab[0].basisPreis),   /* genug für die erste Anlage */
    lebenszeitRunde: GZ(0),        /* Verdienst seit der letzten Übergabe (GZ) */
    lebenszeitGesamt: GZ(0),       /* Verdienst aller Zeiten in dieser Welt (GZ) */
    engel: GZ(0),                  /* AKTIVE Engel dieser Welt (zählen für den Bonus, bleiben für immer) */
    engelAusgegeben: GZ(0),        /* für Engel-Upgrades ausgegebene Engel (kein Bonus mehr) */
    engelGesamtVerdient: GZ(0),
    uebergaben: 0,
    betriebe: tab.map(() => ({ anlagen: 0, zyklusStart: null })),
    leiter: tab.map(() => false),
    leiterStufen: tab.map(() => 1),              /* v4.4: Stufe 1 = altes Verhalten, kein Zusatzeffekt */
    leiterUpgrades: tab.map(() => LEITER_UPGRADE_ARTEN.map(() => false)), /* v4.4/v4.7: je Leiter 66 Upgrade-Arten */
    leiterGlobalUpgrades: LEITER_GLOBAL_UPGRADES.reduce((o, g) => { o[g.id] = false; return o; }, {}), /* v4.4 */
    upgrades: tab.map(() => UPGRADE_SCHWELLEN.map(() => false)),
    tempoUpgrades: tab.map(() => TEMPO_UPGRADE_SCHWELLEN.map(() => false)),
    globalUpgrades: guTab.map(() => false),
    engelUpgrades: euTab.reduce((o, eu) => { o[eu.id] = false; return o; }, {}),
    kaufMenge: 1,                  /* v5.0: pro Welt gespeichert (1 | 10 | 100 | 1000 | 'max') */
    goldBonus: 0,                  /* v5.0: synchronisierter Gold-Status-Bonus (Zahl, 0..0,85) */
    tagesbonusDatum: null,         /* v4.5: Berliner Datum des letzten abgehobenen Tagesbonus (pro Welt) */
    statistik: { zyklen: 0, kaeufe: 0, spielzeitSek: 0 },
    erstelltAm: Date.now()
  };
}

function neuerSpielstand() {
  return {
    version: 5,
    aktivWelt: 'erde',
    welten: { erde: neuerWeltStand('erde'), mond: null },
    einstellungen: { sound: true, animationen: true },
    spieltage: [],                 /* v4.5: Berliner Daten, an denen gespielt wurde (global, für den Erfolg „Treuer Hof") */
    erfolge: {},                   /* v4.5: Erfolg-ID → 'frei' | 'abgeholt'; global, übersteht Übergaben beider Welten */
    statistik: { spielzeitSek: 0 },
    erstelltAm: Date.now(),
    zuletztGespeichert: Date.now()
  };
}

/* Eine Welt aus dem Wurzel-Stand holen (null, wenn es sie nicht gibt). */
function weltStand(root, welt) {
  if (!root || !root.welten) return null;
  return root.welten[welt] || null;
}
function erdeVon(root) { return weltStand(root, 'erde'); }
function mondVon(root) { return weltStand(root, 'mond'); }

/* ---------- 👑 Gold-Status (v4.6, in v5.0 global über beide Welten) ----------
   Rang-Leiter nach dem Lebenszeit-Verdienst. Seit v5.0 zählt der
   Verdienst BEIDER Welten zusammen (Erde in € + Mond in Mond-Talern,
   1 : 1 addiert – so steht es auch im Spiel), und der Bonus wirkt in
   beiden Welten. Jeder Rang gibt einen dauerhaften Gewinn-Bonus auf
   ALLE Erträge: +10 % je Rang, beim Gold-Rang ein größerer Schritt
   (+25 Prozentpunkte statt +10). Der Rang bleibt bei Übergaben
   erhalten (der Lebenszeit-Verdienst wird nie zurückgesetzt).
   Schwellen per Simulation plausibilisiert: Bronze (2×10^20) erreicht
   ein aktiver Spieler mit der ersten Übergabe (Runden-Verdienst
   ~1,25×10^20 €), Gold (5×10^21) nach einigen Stunden aktiven Spiels,
   Platin/Diamant sind Tages-Ziele, Meister/Legende Fernziele.
   Runde 1 bleibt unberührt: Die Bronze-Schwelle liegt ÜBER dem
   Verdienst der ersten Runde, der erste Bonus wirkt also erst ab
   Runde 2 – der bewährte Pacing-Korridor bleibt exakt erhalten. */
const GOLD_STATUS = [
  { name: 'Bronze',  icon: '🥉', schwelle: 2e20, bonus: 0.10 },
  { name: 'Silber',  icon: '🥈', schwelle: 1e21, bonus: 0.20 },
  { name: 'Gold',    icon: '👑', schwelle: 5e21, bonus: 0.45 },
  { name: 'Platin',  icon: '💠', schwelle: 5e22, bonus: 0.55 },
  { name: 'Diamant', icon: '💎', schwelle: 5e23, bonus: 0.65 },
  { name: 'Meister', icon: '🎖️', schwelle: 2e25, bonus: 0.75 },
  { name: 'Legende', icon: '🌟', schwelle: 1e27, bonus: 0.85 }
];
/* Lebenszeit-Verdienst beider Welten zusammen (GZ). */
function goldVerdienstGesamt(root) {
  let summe = GZ(0);
  const e = erdeVon(root); if (e) summe = gzPlus(summe, e.lebenszeitGesamt);
  const m = mondVon(root); if (m) summe = gzPlus(summe, m.lebenszeitGesamt);
  return summe;
}
/* Aktueller Gold-Status des WURZEL-Stands: {index (−1 = noch kein Rang),
   rang (Objekt oder null), bonus (0 ohne Rang), naechster (nächster Rang
   oder null beim höchsten), fortschritt (0..1 zum nächsten Rang),
   verdienst (GZ, kombinierter Lebenszeit-Verdienst)}. */
function goldStatus(root) {
  const verdienst = goldVerdienstGesamt(root);
  let index = -1;
  for (let r = 0; r < GOLD_STATUS.length; r++) {
    if (gzVergleich(verdienst, GZ(GOLD_STATUS[r].schwelle)) >= 0) index = r;
  }
  const rang = index >= 0 ? GOLD_STATUS[index] : null;
  const naechster = (index + 1 < GOLD_STATUS.length) ? GOLD_STATUS[index + 1] : null;
  let fortschritt = 1;
  if (naechster) {
    const von = rang ? GZ(rang.schwelle) : GZ(0);
    const anteil = gzDurch(gzMinus(verdienst, von), gzMinus(GZ(naechster.schwelle), von));
    fortschritt = Math.max(0, Math.min(1, gzZuZahl(anteil)));
  }
  return { index, rang, bonus: rang ? rang.bonus : 0, naechster, fortschritt, verdienst };
}
/* Dauerhafter Gewinn-Faktor aus dem Gold-Status des Wurzel-Stands (1 ohne Rang). */
function goldFaktor(root) { return 1 + goldStatus(root).bonus; }
/* Schreibt den aktuellen Gold-Bonus in jeden vorhandenen Welt-Stand
   (Feld `goldBonus`, gewöhnliche Zahl). Die Welt-Funktionen (Ertrag)
   lesen nur diesen Wert – so bleibt die Welt-Logik frei von
   Wurzel-Zugriffen, und der Bonus wirkt in beiden Welten gleich.
   Die App ruft das bei Start, Tick und Render; Logik-Tests, die den
   Gold-Bonus prüfen wollen, rufen es ebenfalls. Liefert den Bonus. */
function goldBonusSync(root) {
  const bonus = goldStatus(root).bonus;
  const e = erdeVon(root); if (e) e.goldBonus = bonus;
  const m = mondVon(root); if (m) m.goldBonus = bonus;
  return bonus;
}
/* Gewinn-Faktor aus dem Gold-Status für EINEN Welt-Stand (Cache-Feld). */
function goldFaktorWelt(welt) { return 1 + ((welt && typeof welt.goldBonus === 'number' && isFinite(welt.goldBonus)) ? welt.goldBonus : 0); }

/* ---------- Mond-Freischaltung (v5.0) ----------
   Der Mond-Hof schaltet sich mit dem Gold-Status LEGENDE frei
   (höchster Rang, Lebenszeit-Verdienst beider Welten ≥ 10^27). */
const MOND_FREISCHALT_RANG = 'Legende';
function mondFrei(root) {
  const gs = goldStatus(root);
  return !!(gs.rang && gs.rang.name === MOND_FREISCHALT_RANG);
}
/* Legt den Mond-Welt-Stand an, wenn er frei ist und noch fehlt.
   Liefert true, wenn der Mond danach existiert. */
function mondFreischalten(root) {
  if (!root || !root.welten) return false;
  if (root.welten.mond) return true;
  if (!mondFrei(root)) return false;
  root.welten.mond = neuerWeltStand('mond');
  goldBonusSync(root);
  return true;
}

/* ---------- Spielstand-Prüfung & Migration ----------
   weltSicher(ro, welt): ein beliebiges (altes/kaputtes) Objekt in einen
   gültigen Welt-Stand der angegebenen Welt überführen.
   Kernwerte (Geld, Engel, Verdienste) dürfen sein:
   · GZ-Objekte {m, e} (v5.0-Format) – werden validiert übernommen,
   · endliche Zahlen (alle Stände bis v4.8) – verlustfrei in GZ überführt
     (jede endliche JS-Zahl ist exakt als GZ darstellbar),
   · null bzw. nicht-endliche Zahlen (so landet Infinity nach der
     JSON-Speicherung) – dann greift die REPARATUR (v4.8-Regeln):
     Engel werden aus dem endlichen Lebenszeit-Verdienst über die
     Engel-Formel rückgerechnet (Erde: mindestens REPARATUR_MIN_ENGEL),
     Geld → REPARATUR_GELD, Verdienste → passende endliche Werte.
   Fehlende Felder (undefined), Texte oder negative Zahlen sind KEINE
   Korruption und laufen über die Standardwerte wie bisher.
   Migration ist additiv: Array-Positionen (Upgrades, Leiter …) werden
   positionsgleich übernommen, neue Felder starten leer. */
function gzAusStandWert(v, standard) {
  if (typeof v === 'number') {
    if (!isFinite(v)) return null; /* kaputt → Reparatur-Pfad des Aufrufers */
    if (v < 0) return standard;
    return GZ(v);
  }
  if (v && typeof v === 'object' && typeof v.m === 'number' && typeof v.e === 'number') {
    if (!isFinite(v.m) || !isFinite(v.e)) return null;
    const g = GZ(v);
    return g.m < 0 ? standard : g;
  }
  if (v === null) return null; /* null = JSON-Überrest eines Infinity → kaputt */
  return standard;
}
function weltSicher(ro, welt) {
  const s = neuerWeltStand(welt);
  if (!ro || typeof ro !== 'object') return s;
  const tab = betriebeVon(s);
  const zahl = (v, d) => (typeof v === 'number' && isFinite(v) && v >= 0 ? v : d);
  const nenner = engelNennerVon(s);
  const verdienstFuerEngel = e => gzMal(gzPow(gzDurchZahl(e, 100), 2), GZ(nenner));
  let repariert = false;
  let lg = gzAusStandWert(ro.lebenszeitGesamt, GZ(0));
  let eng = gzAusStandWert(ro.engel, GZ(0));
  if (eng === null) {
    repariert = true;
    const ausVerdienst = lg !== null ? gzFloor(gzMalZahl(gzSqrt(gzDurch(lg, GZ(nenner))), 100)) : GZ(0);
    eng = (welt === 'erde')
      ? (gzVergleich(ausVerdienst, REPARATUR_MIN_ENGEL) > 0 ? ausVerdienst : GZ(REPARATUR_MIN_ENGEL))
      : ausVerdienst;
    eng = gzFloor(eng);
  }
  if (lg === null) { repariert = true; lg = verdienstFuerEngel(eng); }
  const lr = gzAusStandWert(ro.lebenszeitRunde, GZ(0));
  if (lr === null) { repariert = true; s.lebenszeitRunde = gzVergleich(lg, verdienstFuerEngel(eng)) < 0 ? lg : verdienstFuerEngel(eng); }
  else s.lebenszeitRunde = lr;
  const g = gzAusStandWert(ro.geld, s.geld);
  if (g === null) { repariert = true; s.geld = GZ(REPARATUR_GELD); }
  else s.geld = g;
  s.lebenszeitGesamt = lg;
  s.engel = gzFloor(eng);
  const ea = gzAusStandWert(ro.engelAusgegeben, GZ(0));
  if (ea === null) {
    repariert = true;
    const gesamtRoh = gzAusStandWert(ro.engelGesamtVerdient, null);
    s.engelAusgegeben = (gesamtRoh !== null && gzVergleich(gesamtRoh, eng) >= 0) ? gzFloor(gzMinus(gesamtRoh, eng)) : GZ(0);
  } else s.engelAusgegeben = gzFloor(ea);
  const eg = gzAusStandWert(ro.engelGesamtVerdient, GZ(0));
  if (eg === null) { repariert = true; s.engelGesamtVerdient = gzPlus(eng, s.engelAusgegeben); }
  else s.engelGesamtVerdient = gzFloor(eg);
  if (repariert) s.repariert = true;
  s.uebergaben = Math.floor(zahl(ro.uebergaben, 0));
  if (Array.isArray(ro.betriebe)) {
    ro.betriebe.forEach((b, i) => {
      if (i >= tab.length || !b) return;
      s.betriebe[i].anlagen = Math.floor(zahl(b.anlagen, 0));
      s.betriebe[i].zyklusStart = (typeof b.zyklusStart === 'number' && isFinite(b.zyklusStart)) ? b.zyklusStart : null;
    });
  }
  if (Array.isArray(ro.leiter)) ro.leiter.forEach((v, i) => { if (i < tab.length) s.leiter[i] = !!v; });
  /* v4.4: Leiter-Ausbau additiv migrieren – alte Stände kennen die Felder nicht,
     dann startet jeder Leiter auf Stufe 1 (kein Zusatzeffekt, Faktoren gleich). */
  if (Array.isArray(ro.leiterStufen)) {
    ro.leiterStufen.forEach((v, i) => {
      if (i >= tab.length) return;
      const st = Math.floor(zahl(v, 1));
      s.leiterStufen[i] = Math.min(LEITER_MAX_STUFE, Math.max(1, st));
    });
  }
  if (Array.isArray(ro.leiterUpgrades)) {
    ro.leiterUpgrades.forEach((u, i) => {
      if (i >= tab.length || !Array.isArray(u)) return;
      u.forEach((v, a) => { if (a < LEITER_UPGRADE_ARTEN.length) s.leiterUpgrades[i][a] = !!v; });
    });
  }
  if (ro.leiterGlobalUpgrades && typeof ro.leiterGlobalUpgrades === 'object') {
    LEITER_GLOBAL_UPGRADES.forEach(g2 => { s.leiterGlobalUpgrades[g2.id] = !!ro.leiterGlobalUpgrades[g2.id]; });
  }
  if (Array.isArray(ro.upgrades)) {
    ro.upgrades.forEach((u, i) => {
      if (i >= tab.length || !Array.isArray(u)) return;
      u.forEach((v, j) => { if (j < UPGRADE_SCHWELLEN.length) s.upgrades[i][j] = !!v; });
    });
  }
  if (Array.isArray(ro.tempoUpgrades)) {
    ro.tempoUpgrades.forEach((u, i) => {
      if (i >= tab.length || !Array.isArray(u)) return;
      u.forEach((v, j) => { if (j < TEMPO_UPGRADE_SCHWELLEN.length) s.tempoUpgrades[i][j] = !!v; });
    });
  }
  const guTab = globalUpgradesVon(s);
  if (Array.isArray(ro.globalUpgrades)) ro.globalUpgrades.forEach((v, i) => { if (i < guTab.length) s.globalUpgrades[i] = !!v; });
  const euTab = engelUpgradesVon(s);
  if (ro.engelUpgrades && typeof ro.engelUpgrades === 'object') {
    euTab.forEach(eu => { s.engelUpgrades[eu.id] = !!ro.engelUpgrades[eu.id]; });
  }
  /* v5.0: Kaufmenge pro Welt – 1/10/100/1000 oder 'max' (Teil C). */
  if ([1, 10, 100, 1000].includes(ro.kaufMenge)) s.kaufMenge = ro.kaufMenge;
  else if (ro.kaufMenge === 'max') s.kaufMenge = 'max';
  /* v4.5: Tagesbonus-Datum additiv migrieren. Fehlt es (Stände vor
     v4.5), bleibt es null – der Bonus ist dann sofort abholbar. */
  s.tagesbonusDatum = (typeof ro.tagesbonusDatum === 'string' && ro.tagesbonusDatum) ? ro.tagesbonusDatum : null;
  if (ro.statistik && typeof ro.statistik === 'object') {
    s.statistik.zyklen = Math.floor(zahl(ro.statistik.zyklen, 0));
    s.statistik.kaeufe = Math.floor(zahl(ro.statistik.kaeufe, 0));
    s.statistik.spielzeitSek = zahl(ro.statistik.spielzeitSek, 0);
  }
  if (typeof ro.erstelltAm === 'number') s.erstelltAm = ro.erstelltAm;
  return s;
}

/* Beliebiges (altes/kaputtes) Objekt in einen gültigen Wurzel-Stand
   überführen. Erkennt drei Formen:
   · v5.0-Wurzel { welten: { erde, mond } } – Welten einzeln prüfen,
   · Alt-Stand bis v4.8 (flach: geld/betriebe/… auf oberster Ebene) –
     wird als ERDE-Welt übernommen (inkl. Reparatur-Regeln), dazu
     Einstellungen, Erfolge, Spieltage und Spielzeit aus dem Alt-Stand;
     der Mond entsteht, sobald die Legende-Schwelle erreicht ist,
   · alles andere → frischer Stand.
   Wurde irgendwo repariert, trägt der Wurzel-Stand `repariert`. */
function spielstandSicher(ro) {
  const s = neuerSpielstand();
  if (!ro || typeof ro !== 'object') return s;
  const zahl = (v, d) => (typeof v === 'number' && isFinite(v) && v >= 0 ? v : d);
  let repariert = false;
  let alt = null;
  if (ro.welten && typeof ro.welten === 'object' && ro.welten.erde) {
    s.welten.erde = weltSicher(ro.welten.erde, 'erde');
    if (s.welten.erde.repariert) { repariert = true; delete s.welten.erde.repariert; }
    if (ro.welten.mond) {
      s.welten.mond = weltSicher(ro.welten.mond, 'mond');
      if (s.welten.mond.repariert) { repariert = true; delete s.welten.mond.repariert; }
    }
    if (ro.aktivWelt === 'mond' && s.welten.mond) s.aktivWelt = 'mond';
  } else if (ro.geld !== undefined || ro.betriebe !== undefined || ro.engel !== undefined || ro.leiterStufen !== undefined || ro.erfolge !== undefined || ro.spieltage !== undefined || ro.lebenszeitGesamt !== undefined || ro.kaufMenge !== undefined) {
    alt = ro; /* Alt-Stand bis v4.8 → Erde */
    s.welten.erde = weltSicher(ro, 'erde');
    if (s.welten.erde.repariert) { repariert = true; delete s.welten.erde.repariert; }
  } else {
    return s;
  }
  const quelle = alt || ro;
  if (quelle.einstellungen && typeof quelle.einstellungen === 'object') {
    s.einstellungen.sound = quelle.einstellungen.sound !== false;
    s.einstellungen.animationen = quelle.einstellungen.animationen !== false;
  }
  /* Erfolge: nur bekannte IDs mit gültigen Status-Werten übernehmen. */
  s.erfolge = {};
  if (quelle.erfolge && typeof quelle.erfolge === 'object') {
    ERFOLGE.forEach(e => {
      if (quelle.erfolge[e.id] === 'frei' || quelle.erfolge[e.id] === 'abgeholt') s.erfolge[e.id] = quelle.erfolge[e.id];
    });
  }
  s.spieltage = [];
  if (Array.isArray(quelle.spieltage)) {
    const gesehen = new Set();
    quelle.spieltage.forEach(d => {
      if (typeof d === 'string' && d && !gesehen.has(d)) { gesehen.add(d); s.spieltage.push(d); }
    });
    if (s.spieltage.length > 400) s.spieltage = s.spieltage.slice(-400);
  }
  if (quelle.statistik && typeof quelle.statistik === 'object') {
    s.statistik.spielzeitSek = zahl(quelle.statistik.spielzeitSek, 0);
  }
  if (typeof quelle.erstelltAm === 'number') s.erstelltAm = quelle.erstelltAm;
  /* Mond aus einem Alt-Stand: Wer die Legende schon ist, bekommt den
     Mond sofort angelegt (freigeschaltet wird per Welt-Wechsler). */
  if (!s.welten.mond) mondFreischalten(s);
  goldBonusSync(s);
  if (repariert) s.repariert = true;
  s.version = 5;
  return s;
}

/* ---------- Ableitungen: Engel-Satz ---------- */

/* Basis-Satz je aktivem Engel aus den Engel-Upgrades der Welt
   (Stufen: höchster gilt). */
function engelSatzStufe(s) {
  let satz = ENGEL_BONUS_PRO;
  for (const eu of engelWerkeVon(s).satz) {
    if (s.engelUpgrades && s.engelUpgrades[eu.id]) {
      satz = Math.max(satz, eu.effekt.engelSatz);
    }
  }
  return satz;
}
/* Zusatz-Satz je Engel aus den globalen Geld-Upgrades der Welt
   (Engel-Wirkung, additiv). */
function engelWirkungGeld(s) {
  let z = 0;
  globalUpgradesVon(s).forEach((g, j) => { if (g.art === 'engel' && s.globalUpgrades[j]) z += g.bonus; });
  return z;
}
/* Gesamt-Satz je aktivem Engel = Stufe (Engel-Upgrades) + Wirkung (Geld-Upgrades). */
function engelBonusPro(s) { return engelSatzStufe(s) + engelWirkungGeld(s); }

/* ---------- Engel-Wirkungs-Kurve (v4.6, in v5.0 NEU kalibriert) ----------
   Bis v4.5 wuchs der Engel-Bonus LINEAR mit der Engel-Zahl
   (Faktor = 1 + Satz × Engel). Bei Extrem-Spielständen explodierte das:
   Chanti hatte ~10^20 aktive Engel bei Satz +51 % → Bonus „+1,09…e+61 %".
   v4.6 bremste mit einer reinen Logarithmus-Kurve (bis 1.000 Engel voll,
   darüber wirksam = 1.000 × (1 + ln(Engel/1.000))). Die bremste in
   Chanties neuer Größenordnung (10^141 Engel, Zusatz-Anforderung
   26.12.2026, 22:54 Uhr: „die Engel sind stehen geblieben") aber so
   stark, dass neue Engel praktisch nichts mehr brachten.
   NEU in v5.0 (auf der Großzahlen-Engine): Bis 1.000 Engel exakt wie
   bisher (Frühspiel und alle alten Tests unverändert). Darüber gilt
   mit x = Engel / 1.000:
       wirksam = 1.000 × (1 + ln x)  +  1.000 × (x^0,25 − 1)
   Der erste Term ist die alte Kurve – die neue liegt also ÜBERALL auf
   oder über der alten (Bestandsschutz: niemand verliert Bonus). Der
   zweite Term (vierte Wurzel) wächst bei riesigen Beständen stetig
   und spürbar weiter. Zahlenbeispiele (wirksame Engel-Zahl, Satz
   +51 % → Bonus in %):
       Engel      alt (v4.6)     neu (v5.0)      Bonus alt → neu
       10^6       7.908          12.531          +403.000 % → +639.000 %
       10^20      40.143         ~1,68×10^7      +2,05 Mio. % → +858 Mio. %
       10^69      152.970        ~3,16×10^19     +7,80 Mio. % → +1,61×10^19 %
       10^141     318.700        ~3,16×10^37     +1,63×10^7 % → +1,61×10^37 %
   Und der Zuwachs bleibt spürbar: Ab einem Bestand von 10^141 Engeln
   bringt jede weitere Übergabe (mit Runden-Verdienst 10^300, also
   +2,24×10^141 neuen Engeln) noch +34 %, +14 %, +9 %, +7 %, +5 %
   wirksamen Bonus (Schritte 1–5, per Test belegt) – statt wie bisher
   faktisch 0 %. Die Engel selbst, alle Käufe und der Satz je Engel
   bleiben unverändert erhalten – nur die Umrechnung in den Bonus
   wurde großzügiger. Gilt für Hof-Engel und Sternen-Engel gleich. */
const ENGEL_SOFT_CAP = 1000;
function engelWirksamAnzahl(n) {
  n = GZ(n);
  if (!gzIstPositiv(n)) return GZ(0);
  if (gzVergleich(n, GZ(ENGEL_SOFT_CAP)) <= 0) return n;
  const x = gzDurchZahl(n, ENGEL_SOFT_CAP); /* GZ ≥ 1 */
  /* ln(x) aus Mantisse und Exponent: ln(m) + e × ln(10) – als
     gewöhnliche Zahl immer handhabbar (selbst bei e = 10^6 nur ~2,3×10^6). */
  const lnX = Math.log(x.m) + x.e * Math.LN10;
  const teilLog = (1 + lnX) * ENGEL_SOFT_CAP; /* alte Kurve, als Zahl */
  const teilWurzel = gzMalZahl(gzMinus(gzPow(x, 0.25), GZ(1)), ENGEL_SOFT_CAP);
  return gzPlus(GZ(teilLog), teilWurzel);
}
/* Alte v4.6-Kurve – nur noch für Vergleiche in Tests/Dokumentation. */
function engelWirksamAnzahlAlt(n) {
  n = GZ(n);
  if (gzVergleich(n, GZ(ENGEL_SOFT_CAP)) <= 0) return n;
  const x = gzDurchZahl(n, ENGEL_SOFT_CAP);
  const lnX = Math.log(x.m) + x.e * Math.LN10;
  return GZ(ENGEL_SOFT_CAP * (1 + lnX));
}
function engelWirksam(s) { return engelWirksamAnzahl(s.engel); }
function engelFaktor(s) { return gzPlus(GZ(1), gzMalZahl(engelWirksam(s), engelBonusPro(s))); }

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
   Der Wert bleibt eine gewöhnliche Zahl (Maximum ~10^21, weit unter dem
   Überlauf) und wird erst in gewinnFaktor() in die Engine gehoben. */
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

/* ---------- Faktoren (v5.0: Log10-Summen-Technik) ----------
   Die Faktor-Produkte (mit allen 1.500 Engel-Upgrades ~750 Gewinn-Werke)
   liefen als JS-Zahlen über 1,8×10^308 hinaus (v4.7-Bug) und wurden in
   v4.8 an 10^300 gedeckelt. Seit v5.0 sammeln die Faktor-Funktionen die
   Zehnerlogarithmen der Einzelfaktoren als gewöhnliche Zahl (Summe
   bleibt klein und exakt genug: ~1.000 Summanden × Rundung 10^-16 gibt
   einen relativen Fehler von ~10^-13, weit unter der Test-Toleranz)
   und bauen daraus am Ende EINE Großzahl. Ergebnis: kein Deckel mehr,
   Faktoren jenseits von 10^308 sind ganz normale Werte. */

/* Gesamt-Tempo-Faktor eines Betriebs als GZ (größer = schneller). */
function tempoFaktor(s, i) {
  const a = s.betriebe[i].anlagen;
  let log = meilensteineNachArt(a, 'tempo') * Math.log10(2);
  log += Math.log10(spezialFaktoren(a).tempo);
  s.tempoUpgrades[i].forEach(g => { if (g) log += Math.log10(2); });
  globalUpgradesVon(s).forEach((g, j) => { if (g.art === 'tempo' && s.globalUpgrades[j]) log += Math.log10(2); });
  log += Math.log10(globalSpezialFaktoren(gesamtAnlagen(s)).tempo);
  for (const eu of engelWerkeVon(s).tempo) {
    if (s.engelUpgrades && s.engelUpgrades[eu.id]) log += Math.log10(eu.effekt.tempo);
  }
  log += Math.log10(leiterTempoFaktor(s, i)); /* v4.4: Leiter-Ausbau */
  return gzAusLog10(log);
}

/* Sekunden für einen Zyklus (alle Tempo-Faktoren eingerechnet).
   Bleibt eine gewöhnliche Zahl: Der Tempo-Faktor erreicht realistisch
   höchstens ~10^142, die Dauer also mindestens ~10^-140 s – als
   JS-Zahl immer endlich und positiv darstellbar. */
function dauerSekunden(s, i) {
  return betriebeVon(s)[i].basisDauer / gzZuZahl(tempoFaktor(s, i));
}

/* Gewinn-Faktor eines Betriebs OHNE Anlagen-Zahl, Basis-Ertrag und
   Engel-Bonus: Gewinn-Meilensteine, Spezial-Meilensteine, Betriebs-/
   Global-Upgrades, globale Spezial-Meilensteine und Engel-Upgrades –
   als GZ, ohne jede Obergrenze. */
function gewinnFaktor(s, i) {
  const a = s.betriebe[i].anlagen;
  let log = meilensteineNachArt(a, 'gewinn') * Math.log10(2);
  log += Math.log10(spezialFaktoren(a).gewinn);
  s.upgrades[i].forEach((g, j) => { if (g) log += Math.log10(UPGRADE_FAKTOREN[j]); });
  globalUpgradesVon(s).forEach((g, j) => { if (g.art === 'gewinn' && s.globalUpgrades[j]) log += Math.log10(g.faktor || 3); });
  log += Math.log10(globalSpezialFaktoren(gesamtAnlagen(s)).gewinn);
  for (const eu of engelWerkeVon(s).gewinn) {
    if (s.engelUpgrades && s.engelUpgrades[eu.id] &&
        (eu.effekt.betrieb === undefined || eu.effekt.betrieb === i)) log += Math.log10(eu.effekt.gewinn);
  }
  log += Math.log10(leiterGewinnFaktor(s, i)); /* v4.4: Leiter-Ausbau */
  return gzAusLog10(log);
}

/* Ertrag eines kompletten Zyklus (alle Anlagen, alle Multiplikatoren,
   inkl. Engel der Welt und 👑 Gold-Status-Bonus) – als GZ. */
function ertragProZyklus(s, i) {
  const b = s.betriebe[i];
  if (b.anlagen <= 0) return GZ(0);
  let erg = gzMalZahl(GZ(b.anlagen * betriebeVon(s)[i].basisErtrag), 1);
  erg = gzMal(erg, gewinnFaktor(s, i));
  erg = gzMal(erg, engelFaktor(s));
  erg = gzMalZahl(erg, goldFaktorWelt(s));
  return erg;
}
/* Ertrag pro Sekunde (für Simulation & Anzeigen) – als GZ. */
function ertragProSekunde(s, i) {
  return gzDurchZahl(ertragProZyklus(s, i), dauerSekunden(s, i));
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

/* Preis der nächsten Anlage eines Betriebs (Basis × 1,15^anlagen) als GZ.
   Über die Engine gerechnet – 1,15^99.999 ≈ 10^6068 ist jetzt ein
   ganz normaler Wert statt wie bis v4.8 ein gedeckelter Grenzbetrag. */
function preisNaechste(i, anlagen) {
  return gzMal(GZ(preisBasisFuer(i)), gzPowZahl(PREIS_FAKTOR, anlagen));
}
/* Basis-Preis eines Betriebs-Index – die Preis-Leiter ist in beiden
   Welten identisch (siehe MOND_BETRIEBE), deshalb genügt die Erde-Tabelle. */
function preisBasisFuer(i) { return BETRIEBE[i].basisPreis; }

/* Exakter Gesamtpreis für `menge` weitere Anlagen ab `anlagen` (GZ).
   Geschlossene Form der geometrischen Reihe in der Engine:
   Startpreis × (1,15^menge − 1) / 0,15 – exakt die Formel, die das
   Spiel schon immer verwendet (v4.8), jetzt ohne Überlauf. */
function kaufPreis(i, anlagen, menge) {
  if (!menge || menge < 1) return GZ(0);
  const start = preisNaechste(i, anlagen);
  const reihe = gzDurchZahl(gzMinus(gzPowZahl(PREIS_FAKTOR, menge), GZ(1)), PREIS_FAKTOR - 1);
  return gzMal(start, reihe);
}

/* Größte Menge (bis obergrenze), die mit `geld` (GZ) ab `anlagen`
   kaufbar ist. Logarithmische Schätzung + exakte Nachjustierung an
   der Grenze – O(1) statt Zählschleife, auch bei 99.999 Anlagen. */
function maxKaufbar(i, anlagen, geld, obergrenze) {
  geld = GZ(geld);
  let rest = Math.min(obergrenze, MAX_ANLAGEN - anlagen);
  if (rest <= 0) return 0;
  if (gzVergleich(kaufPreis(i, anlagen, 1), geld) > 0) return 0;
  const start = preisNaechste(i, anlagen);
  /* Aus Startpreis × (1,15^m − 1)/0,15 ≤ Geld folgt
     1,15^m ≤ 1 + Geld × 0,15 / Startpreis → m über den Logarithmus. */
  const verhaeltnis = gzDurch(gzMalZahl(geld, PREIS_FAKTOR - 1), start);
  const schaetzung = Math.floor(gzLog10(gzPlus(verhaeltnis, GZ(1))) / Math.log10(PREIS_FAKTOR));
  let m = Math.max(1, Math.min(rest, schaetzung));
  /* Rundungs-Toleranz 1e-9 relativ: Die geschlossene Reihe und die Summe
     der Einzelpreise unterscheiden sich um wenige ulp – wer exakt die
     Summe für m Anlagen besitzt, darf auch m kaufen. Der eigentliche
     Kauf (kaufen) prüft danach noch einmal exakt und tritt notfalls
     einen Schritt zurück, damit nie mehr ausgegeben wird als da ist. */
  const geldTol = gzMalZahl(geld, 1 + 1e-9);
  while (m < rest && gzVergleich(kaufPreis(i, anlagen, m + 1), geldTol) <= 0) m++;
  while (m > 0 && gzVergleich(kaufPreis(i, anlagen, m), geldTol) > 0) m--;
  return m;
}

/* Max-Tasten-Info (v5.0, Teil C): Wie viele Anlagen wären mit dem
   aktuellen Geld kaufbar (bis zum Cap) und was kosten sie zusammen? */
function maxKaufInfo(s, i) {
  const anlagen = s.betriebe[i].anlagen;
  const menge = maxKaufbar(i, anlagen, s.geld, MAX_ANLAGEN - anlagen);
  return { menge, preis: menge > 0 ? kaufPreis(i, anlagen, menge) : GZ(0) };
}

function kaufen(s, i, menge) {
  if (!betriebEntdeckt(s, i)) return false;
  /* Max-Taste (v5.0): 'max' kauft so viele Anlagen, wie das Geld hergibt. */
  if (menge === 'max') {
    menge = maxKaufbar(i, s.betriebe[i].anlagen, s.geld, MAX_ANLAGEN - s.betriebe[i].anlagen);
    /* Sicherheits-Schritt zurück, falls die (tolerante) Schätzung durch
       Rundung einen Tick zu hoch lag: nie mehr ausgeben als da ist. */
    while (menge > 0 && gzVergleich(kaufPreis(i, s.betriebe[i].anlagen, menge), s.geld) > 0) menge--;
    if (menge < 1) return false;
  }
  if (!menge || menge < 1) return false;
  /* Max-Level: höchstens MAX_ANLAGEN Anlagen je Betrieb – Menge wird gedeckelt. */
  const rest = MAX_ANLAGEN - s.betriebe[i].anlagen;
  if (rest <= 0) return false;
  menge = Math.min(menge, rest);
  const preis = kaufPreis(i, s.betriebe[i].anlagen, menge);
  if (gzVergleich(s.geld, preis) < 0) return false;
  s.geld = gzMinus(s.geld, preis);
  s.betriebe[i].anlagen += menge;
  s.statistik.kaeufe += menge;
  return true;
}

/* Einstellpreis eines Leiters – mit Personalrabatt (globales Leiter-Upgrade)
   25 % günstiger. Der Rabatt wirkt nur auf künftige Käufe. Als GZ. */
function leiterEinstellPreis(s, i) {
  return gzMalZahl(GZ(leiterVon(s)[i].preis), leiterGlobalGekauft(s, 'personalrabatt') ? 0.75 : 1);
}

function leiterKaufen(s, i) {
  if (s.leiter[i] || s.betriebe[i].anlagen < 1) return false;
  const preis = leiterEinstellPreis(s, i);
  if (gzVergleich(s.geld, preis) < 0) return false;
  s.geld = gzMinus(s.geld, preis);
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
   Einstellpreis × FAKTOR(k) (abgeflachte Leiter, siehe oben), mit
   Rabatten – als GZ. Auf der Max-Stufe gibt es keinen Preis (null). */
function leiterStufenPreis(s, i) {
  const k = leiterStufe(s, i);
  if (k >= LEITER_MAX_STUFE) return null;
  return gzMalZahl(GZ(leiterVon(s)[i].preis * leiterStufenFaktor(k)), leiterStufenRabattFaktor(s));
}
function leiterStufeKaufen(s, i) {
  if (!s.leiter[i]) return false;
  if (!Array.isArray(s.leiterStufen)) s.leiterStufen = betriebeVon(s).map(() => 1);
  if (leiterStufe(s, i) >= LEITER_MAX_STUFE) return false;
  const p = leiterStufenPreis(s, i);
  if (p === null || gzVergleich(s.geld, p) < 0) return false;
  s.geld = gzMinus(s.geld, p);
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
   bleiben die eigentliche Bremse, die Simulation hält den Korridor.
   Die Leiter-Preise sind in beiden Welten gleich (MOND_LEITER trägt
   dieselben Preise), deshalb braucht die Funktion keinen Welt-Stand. */
const LEITER_UPGRADE_PREIS_BASIS = 10000000;
function leiterUpgradePreis(i, a) { return GZ(LEITER[i].preis * LEITER_UPGRADE_ARTEN[a].preisFaktor * LEITER_UPGRADE_PREIS_BASIS); }
function leiterUpgradeVerfuegbar(s, i, a) {
  return s.leiter[i] && !leiterUpgradeGekauft(s, i, a) && leiterStufe(s, i) >= LEITER_UPGRADE_ARTEN[a].stufeMin;
}
function leiterUpgradeKaufen(s, i, a) {
  if (!leiterUpgradeVerfuegbar(s, i, a)) return false;
  const p = leiterUpgradePreis(i, a);
  if (gzVergleich(s.geld, p) < 0) return false;
  s.geld = gzMinus(s.geld, p);
  if (!Array.isArray(s.leiterUpgrades)) s.leiterUpgrades = betriebeVon(s).map(() => LEITER_UPGRADE_ARTEN.map(() => false));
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
  if (gzVergleich(s.geld, GZ(g.preis)) < 0) return false;
  s.geld = gzMinus(s.geld, GZ(g.preis));
  if (!s.leiterGlobalUpgrades || typeof s.leiterGlobalUpgrades !== 'object') {
    s.leiterGlobalUpgrades = LEITER_GLOBAL_UPGRADES.reduce((o, x) => { o[x.id] = false; return o; }, {});
  }
  s.leiterGlobalUpgrades[id] = true;
  return true;
}

/* Zähler für den Leiter-Ausbau: 660 Leiter-Upgrades (66 je Leiter, v4.7)
   + 6 globale Leiter-Upgrades (Team-Upgrades) = 666 gesamt.
   Wird getrennt vom großen Cash-Upgrade-Zähler (1.645) ausgewiesen.
   Gilt je Welt getrennt (eigene Leiter auf dem Mond). */
function leiterUpgradesZaehler(s) {
  let gekauft = 0;
  if (Array.isArray(s.leiterUpgrades)) s.leiterUpgrades.forEach(u => { if (Array.isArray(u)) u.forEach(v => { if (v) gekauft++; }); });
  LEITER_GLOBAL_UPGRADES.forEach(g => { if (leiterGlobalGekauft(s, g.id)) gekauft++; });
  return { gekauft, gesamt: betriebeVon(s).length * LEITER_UPGRADE_ARTEN.length + LEITER_GLOBAL_UPGRADES.length };
}

/* ---------- Sammel-Kauf: Leiter-Stufen (v4.4) ----------
   „⚡ Alle Leiter verbessern" wertet alle leistbaren Leiter-Stufen auf –
   günstigste nächste Stufe zuerst (wie beim Alles-kaufen der Upgrades).
   Die Zähl-Funktion simuliert mit lokalen Kopien (Geld + Stufen), ohne den
   Stand zu verändern; Stufen-Käufe verändern keine anderen Preise, deshalb
   ist die Simulation exakt. */

function kaufbareLeiterStufen(s) {
  let geld = GZ(s.geld), anzahl = 0, gesamtPreis = GZ(0);
  const stufen = betriebeVon(s).map((_, i) => leiterStufe(s, i));
  const rabatt = leiterStufenRabattFaktor(s);
  const tab = leiterVon(s);
  for (;;) {
    let bester = -1, bestPreis = null;
    tab.forEach((_, i) => {
      if (!s.leiter[i] || stufen[i] >= LEITER_MAX_STUFE) return;
      const p = gzMalZahl(GZ(tab[i].preis * leiterStufenFaktor(stufen[i])), rabatt);
      if (bestPreis === null || gzVergleich(p, bestPreis) < 0) { bestPreis = p; bester = i; }
    });
    if (bester < 0 || bestPreis === null || gzVergleich(bestPreis, geld) > 0) break;
    geld = gzMinus(geld, bestPreis); gesamtPreis = gzPlus(gesamtPreis, bestPreis); anzahl++; stufen[bester]++;
  }
  return { anzahl, gesamtPreis };
}

/* Kauft alle leistbaren Leiter-Stufen (günstigste zuerst) über die
   Einzelkauf-Funktion. Liefert {anzahl, gesamtPreis} (gesamtPreis als GZ). */
function alleLeiterStufenKaufen(s) {
  let anzahl = 0, gesamtPreis = GZ(0);
  for (;;) {
    let bester = -1, bestPreis = null;
    betriebeVon(s).forEach((_, i) => {
      if (!s.leiter[i] || leiterStufe(s, i) >= LEITER_MAX_STUFE) return;
      const p = leiterStufenPreis(s, i);
      if (p !== null && (bestPreis === null || gzVergleich(p, bestPreis) < 0)) { bestPreis = p; bester = i; }
    });
    if (bester < 0) break;
    if (!leiterStufeKaufen(s, bester)) break;
    anzahl++; gesamtPreis = gzPlus(gesamtPreis, bestPreis);
  }
  return { anzahl, gesamtPreis };
}

/* ---------- Upgrades kaufen ---------- */

/* Betriebs-Gewinn-Upgrade (j = Stufe 0..119). Die Basis-Preise sind in
   beiden Welten gleich, deshalb ohne Welt-Stand (wie bisher). */
function upgradeVerfuegbar(s, i, j) {
  return !s.upgrades[i][j] && s.betriebe[i].anlagen >= UPGRADE_SCHWELLEN[j];
}
function upgradePreis(i, j) { return GZ(BETRIEBE[i].basisPreis * upgradePreisFaktor(j)); }
function upgradeKaufen(s, i, j) {
  if (!upgradeVerfuegbar(s, i, j)) return false;
  const p = upgradePreis(i, j);
  if (gzVergleich(s.geld, p) < 0) return false;
  s.geld = gzMinus(s.geld, p);
  s.upgrades[i][j] = true;
  return true;
}

/* Betriebs-Tempo-Upgrade (j = Stufe 0..29). */
function tempoUpgradeVerfuegbar(s, i, j) {
  return !s.tempoUpgrades[i][j] && s.betriebe[i].anlagen >= TEMPO_UPGRADE_SCHWELLEN[j];
}
function tempoUpgradePreis(i, j) { return GZ(BETRIEBE[i].basisPreis * tempoUpgradePreisFaktor(j)); }
function tempoUpgradeKaufen(s, i, j) {
  if (!tempoUpgradeVerfuegbar(s, i, j)) return false;
  const p = tempoUpgradePreis(i, j);
  if (gzVergleich(s.geld, p) < 0) return false;
  s.geld = gzMinus(s.geld, p);
  s.tempoUpgrades[i][j] = true;
  return true;
}

/* Globales Upgrade (j = Listenindex der Welt-Tabelle). */
function globalUpgradeVerfuegbar(s, j) {
  const g = globalUpgradesVon(s)[j];
  return !!g && !s.globalUpgrades[j] && gesamtAnlagen(s) >= g.schwelle;
}
function globalUpgradeKaufen(s, j) {
  if (!globalUpgradeVerfuegbar(s, j)) return false;
  const g = globalUpgradesVon(s)[j];
  if (gzVergleich(s.geld, GZ(g.preis)) < 0) return false;
  s.geld = gzMinus(s.geld, GZ(g.preis));
  s.globalUpgrades[j] = true;
  return true;
}

/* ---------- Sammel-Kauf: alle Geld-Upgrades (v4.2) ----------
   „⚡ Alle Upgrades kaufen": kauft alle derzeit freigeschalteten und
   leistbaren Geld-Upgrades der Welt (Betriebs-Gewinn, Betriebs-Tempo
   und globale), günstigstes zuerst, bis das Geld nicht mehr reicht
   oder nichts mehr kaufbar ist. Leiter, Leiter-Ausbau und Engel-Upgrades
   sind NICHT enthalten (Leiter-Stufen haben ihren eigenen Sammel-Knopf,
   Leiter-Upgrades und Team-Upgrades kauft man einzeln, Engel-Upgrades
   werden mit Engeln bezahlt). Die Reihenfolge günstig→teuer ist wichtig:
   So wird das Geld gleichmäßig in kleine Faktoren gesteckt statt in
   einem einzigen teuren Upgrade zu verschwinden. */

function kaufbareGeldUpgrades(s) {
  let geld = GZ(s.geld), anzahl = 0, gesamtPreis = GZ(0);
  const anlagen = betriebeVon(s).map((_, i) => s.betriebe[i].anlagen);
  const gekauftU = s.upgrades.map(u => u.slice());
  const gekauftT = s.tempoUpgrades.map(u => u.slice());
  const gekauftG = s.globalUpgrades.slice();
  const gesamt = gesamtAnlagen(s);
  for (;;) {
    let bestPreis = null, bestTyp = null, bi = -1, bj = -1;
    betriebeVon(s).forEach((b, i) => {
      UPGRADE_SCHWELLEN.forEach((sch, j) => {
        if (gekauftU[i][j] || anlagen[i] < sch) return;
        const p = GZ(b.basisPreis * upgradePreisFaktor(j));
        if (bestPreis === null || gzVergleich(p, bestPreis) < 0) { bestPreis = p; bestTyp = 'u'; bi = i; bj = j; }
      });
      TEMPO_UPGRADE_SCHWELLEN.forEach((sch, j) => {
        if (gekauftT[i][j] || anlagen[i] < sch) return;
        const p = GZ(b.basisPreis * tempoUpgradePreisFaktor(j));
        if (bestPreis === null || gzVergleich(p, bestPreis) < 0) { bestPreis = p; bestTyp = 't'; bi = i; bj = j; }
      });
    });
    globalUpgradesVon(s).forEach((g, j) => {
      if (gekauftG[j] || gesamt < g.schwelle) return;
      const p = GZ(g.preis);
      if (bestPreis === null || gzVergleich(p, bestPreis) < 0) { bestPreis = p; bestTyp = 'g'; bi = -1; bj = j; }
    });
    if (bestPreis === null || gzVergleich(bestPreis, geld) > 0) break;
    geld = gzMinus(geld, bestPreis); gesamtPreis = gzPlus(gesamtPreis, bestPreis); anzahl++;
    if (bestTyp === 'u') gekauftU[bi][bj] = true;
    else if (bestTyp === 't') gekauftT[bi][bj] = true;
    else gekauftG[bj] = true;
  }
  return { anzahl, gesamtPreis };
}

function alleGeldUpgradesKaufen(s) {
  let anzahl = 0, gesamtPreis = GZ(0);
  for (;;) {
    let bestPreis = null, bestTyp = null, bi = -1, bj = -1;
    betriebeVon(s).forEach((_, i) => {
      s.upgrades[i].forEach((g, j) => {
        if (g || s.betriebe[i].anlagen < UPGRADE_SCHWELLEN[j]) return;
        const p = upgradePreis(i, j);
        if (bestPreis === null || gzVergleich(p, bestPreis) < 0) { bestPreis = p; bestTyp = 'u'; bi = i; bj = j; }
      });
      s.tempoUpgrades[i].forEach((g, j) => {
        if (g || s.betriebe[i].anlagen < TEMPO_UPGRADE_SCHWELLEN[j]) return;
        const p = tempoUpgradePreis(i, j);
        if (bestPreis === null || gzVergleich(p, bestPreis) < 0) { bestPreis = p; bestTyp = 't'; bi = i; bj = j; }
      });
    });
    globalUpgradesVon(s).forEach((g, j) => {
      if (s.globalUpgrades[j] || gesamtAnlagen(s) < g.schwelle) return;
      const p = GZ(g.preis);
      if (bestPreis === null || gzVergleich(p, bestPreis) < 0) { bestPreis = p; bestTyp = 'g'; bi = -1; bj = j; }
    });
    if (bestPreis === null) break;
    let okKauf = false;
    if (bestTyp === 'u') okKauf = upgradeKaufen(s, bi, bj);
    else if (bestTyp === 't') okKauf = tempoUpgradeKaufen(s, bi, bj);
    else okKauf = globalUpgradeKaufen(s, bj);
    if (!okKauf) break; /* z. B. Geld reicht nicht mehr → ehrlich aufhören */
    anzahl++; gesamtPreis = gzPlus(gesamtPreis, bestPreis);
  }
  return { anzahl, gesamtPreis };
}

/* Zähler aller Geld-Upgrades der Welt (für die Anzeige):
   10 Betriebe × 120 Gewinn + 10 × 30 Tempo + 145 global = 1.645. */
function geldUpgradesZaehler(s) {
  let gekauft = 0;
  s.upgrades.forEach(u => u.forEach(v => { if (v) gekauft++; }));
  s.tempoUpgrades.forEach(u => u.forEach(v => { if (v) gekauft++; }));
  s.globalUpgrades.forEach(v => { if (v) gekauft++; });
  return { gekauft, gesamt: betriebeVon(s).length * (UPGRADE_SCHWELLEN.length + TEMPO_UPGRADE_SCHWELLEN.length) + globalUpgradesVon(s).length };
}
/* Historischer Name (bis v4.8) für denselben Zähler. */
const upgradesZaehler = geldUpgradesZaehler;
function betriebUpgradesZaehler(s, i) {
  let gekauft = 0;
  s.upgrades[i].forEach(v => { if (v) gekauft++; });
  s.tempoUpgrades[i].forEach(v => { if (v) gekauft++; });
  return { gekauft, gesamt: UPGRADE_SCHWELLEN.length + TEMPO_UPGRADE_SCHWELLEN.length };
}

/* ---------- Engel-Upgrades kaufen (mit Engeln der Welt bezahlt) ---------- */

function engelUpgrade(id) { return ENGEL_UPGRADES.find(eu => eu.id === id) || null; }
function engelUpgradeVon(s, id) { return engelUpgradesVon(s).find(eu => eu.id === id) || null; }
function engelUpgradeGekauft(s, id) { return !!(s.engelUpgrades && s.engelUpgrades[id]); }
function engelUpgradeKaufbar(s, id) {
  const eu = engelUpgradeVon(s, id);
  return !!eu && !engelUpgradeGekauft(s, id) && gzVergleich(s.engel, GZ(eu.preis)) >= 0;
}
function engelUpgradeKaufen(s, id) {
  const eu = engelUpgradeVon(s, id);
  if (!eu || engelUpgradeGekauft(s, id)) return false;
  if (gzVergleich(s.engel, GZ(eu.preis)) < 0) return false;
  s.engel = gzMinus(s.engel, GZ(eu.preis));
  s.engelAusgegeben = gzPlus(s.engelAusgegeben, GZ(eu.preis));
  if (!s.engelUpgrades || typeof s.engelUpgrades !== 'object') s.engelUpgrades = {};
  s.engelUpgrades[id] = true;
  return true;
}

/* Zähler aller Engel-Upgrades der Welt: 1.500 je Welt (Erde/Mond). */
function engelUpgradesZaehler(s) {
  let gekauft = 0;
  engelUpgradesVon(s).forEach(eu => { if (engelUpgradeGekauft(s, eu.id)) gekauft++; });
  return { gekauft, gesamt: engelUpgradesVon(s).length };
}

/* ---------- Sammel-Kauf: alle Engel-Upgrades (v4.2) ----------
   „⚡ Alle Engel-Upgrades kaufen": kauft alle leistbaren, noch nicht
   gekauften Engel-Upgrades der Welt, günstigstes zuerst. Ausgegebene
   Engel zählen danach NICHT mehr für den Engel-Bonus – der Sammel-Knopf
   fragt deshalb vorher ehrlich nach (Dialog in der App). */

function kaufbareEngelUpgrades(s) {
  let engel = GZ(s.engel), anzahl = 0, gesamtPreis = GZ(0);
  const liste = engelUpgradesVon(s).filter(eu => !engelUpgradeGekauft(s, eu.id))
    .slice().sort((a, b) => a.preis - b.preis);
  for (const eu of liste) {
    if (gzVergleich(GZ(eu.preis), engel) > 0) break;
    engel = gzMinus(engel, GZ(eu.preis)); gesamtPreis = gzPlus(gesamtPreis, GZ(eu.preis)); anzahl++;
  }
  return { anzahl, gesamtPreis };
}

function alleEngelUpgradesKaufen(s) {
  let anzahl = 0, gesamtPreis = GZ(0);
  const liste = engelUpgradesVon(s).filter(eu => !engelUpgradeGekauft(s, eu.id))
    .slice().sort((a, b) => a.preis - b.preis);
  for (const eu of liste) {
    if (!engelUpgradeKaufen(s, eu.id)) break;
    anzahl++; gesamtPreis = gzPlus(gesamtPreis, GZ(eu.preis));
  }
  return { anzahl, gesamtPreis };
}

/* ---------- Zyklen & Abrechnung ---------- */

/* Dauerlauf: Mit Leiter läuft der Zyklus automatisch weiter.
   Ohne Leiter startet ein Klick genau einen Zyklus. */
function zyklusLaeuft(s, i) { return s.betriebe[i].zyklusStart !== null; }
function zyklusStarten(s, i, jetzt) {
  const b = s.betriebe[i];
  if (b.anlagen < 1 || b.zyklusStart !== null) return false;
  b.zyklusStart = (typeof jetzt === 'number' ? jetzt : Date.now());
  return true;
}
/* Fortschritt 0..1 des laufenden Zyklus (für Balken), null wenn keiner läuft. */
function zyklusFortschritt(s, i, jetzt) {
  const b = s.betriebe[i];
  if (b.zyklusStart === null) return null;
  const dauerMs = dauerSekunden(s, i) * 1000;
  if (!(dauerMs > 0)) return 1;
  const f = ((jetzt - b.zyklusStart) / dauerMs);
  return Math.max(0, Math.min(1, f));
}

/* Offline-Tempo-Faktor für Leiter-Betriebe: 1 = normal, 2 = „Zweite
   Schicht" (v4.4) oder „Nacht-Team" (v4.6) allein, 3 = beide zusammen. */
function leiterOfflineFaktor(s) {
  return 1 + (leiterGlobalGekauft(s, 'zweite-schicht') ? 1 : 0) + (leiterGlobalGekauft(s, 'nacht-team') ? 1 : 0);
}

/* Alle fälligen Zyklen abrechnen (Tick + Offline). Liefert
   {verdienst (GZ), zyklen, zweiteSchicht}.
   Mit Leiter: so viele volle Zyklen wie in die Zeit passen, Rest läuft weiter.
   Ohne Leiter: höchstens ein Zyklus, danach Stillstand.
   Mit `offline = true` (nur der Willkommen-zurück-Lauf beim App-Start)
   produzieren Leiter-Betriebe mit den Team-Upgrades „Zweite Schicht"
   und/oder „Nacht-Team" schneller (Faktor = leiterOfflineFaktor): Die
   virtuelle vergangene Zeit wird mit dem Faktor multipliziert, der Rest
   im laufenden Zyklus exakt durch den Faktor zurückgerechnet. Das
   Ergebnis meldet zweiteSchicht: true, sobald ein Leiter-Betrieb so
   mindestens einen Zyklus geschafft hat (Feldname aus v4.4 beibehalten –
   bedeutet jetzt allgemein „Offline-Beschleunigung war aktiv").
   v5.0: Der Verdienst ist eine Großzahl – auch astronomische
   Zyklen-Mengen bei winzigen Zyklusdauern bleiben endlich; die
   Zyklen-Zählung der Statistik sättigt ehrlich bei 10^15. */
function abrechnen(s, jetzt, offline) {
  let verdienst = GZ(0), zyklen = 0, zweiteSchichtAktiv = false;
  const offFaktor = offline ? leiterOfflineFaktor(s) : 1;
  betriebeVon(s).forEach((bDef, i) => {
    const b = s.betriebe[i];
    if (b.zyklusStart === null || b.anlagen < 1) return;
    const dauerMs = dauerSekunden(s, i) * 1000;
    if (!(dauerMs > 0)) return;
    const vergangen = jetzt - b.zyklusStart;
    const ertrag = ertragProZyklus(s, i);
    if (s.leiter[i] && offFaktor > 1) {
      /* Beschleunigte Geschwindigkeit: Zyklus ist schon nach Dauer/Faktor fertig. */
      const virtuell = vergangen * offFaktor;
      if (virtuell < dauerMs) return;
      const n = Math.floor(virtuell / dauerMs);
      if (!isFinite(n)) { verdienst = gzPlus(verdienst, ertrag); b.zyklusStart = jetzt; zweiteSchichtAktiv = true; return; }
      verdienst = gzPlus(verdienst, gzMalZahl(ertrag, n));
      zyklen += n;
      zweiteSchichtAktiv = true;
      b.zyklusStart = jetzt - (virtuell - n * dauerMs) / offFaktor;
      return;
    }
    if (vergangen < dauerMs) return;
    if (s.leiter[i]) {
      const n = Math.floor(vergangen / dauerMs);
      if (!isFinite(n)) { verdienst = gzPlus(verdienst, ertrag); b.zyklusStart = jetzt; return; }
      verdienst = gzPlus(verdienst, gzMalZahl(ertrag, n));
      zyklen += n;
      b.zyklusStart += n * dauerMs;
    } else {
      verdienst = gzPlus(verdienst, ertrag);
      zyklen += 1;
      b.zyklusStart = null;
    }
  });
  if (gzIstPositiv(verdienst)) {
    s.geld = gzPlus(s.geld, verdienst);
    s.lebenszeitRunde = gzPlus(s.lebenszeitRunde, verdienst);
    s.lebenszeitGesamt = gzPlus(s.lebenszeitGesamt, verdienst);
    s.statistik.zyklen = Math.min(1e15, (s.statistik.zyklen || 0) + zyklen);
  }
  return { verdienst, zyklen, zweiteSchicht: zweiteSchichtAktiv };
}

/* ---------- Übergabe (Prestige, je Welt) ---------- */

/* Neue Engel für den aktuellen Runden-Verdienst einer Welt (GZ):
   floor(100 × √(Runden-Verdienst / Nenner)) – jetzt auch für
   Runden-Verdienste jenseits von 10^308 exakt (Zusatz-Anforderung:
   die Engel steigen weiter, keine Decke mehr). */
function engelFuerUebergabe(s) {
  const r = gzDurch(s.lebenszeitRunde, GZ(engelNennerVon(s)));
  return gzFloor(gzMalZahl(gzSqrt(r), 100));
}

function uebergabe(s) {
  const neue = engelFuerUebergabe(s);
  if (gzVergleich(neue, GZ(1)) < 0) return GZ(0);
  const tab = betriebeVon(s);
  s.engel = gzPlus(s.engel, neue);
  s.engelGesamtVerdient = gzPlus(s.engelGesamtVerdient, neue);
  s.uebergaben += 1;
  /* Welt zurücksetzen: Geld, Betriebe, Leiter, Geld-Upgrades, Kaufmenge.
     Engel, Engel-Upgrades, Statistik und Tagesbonus-Datum bleiben
     erhalten (wie bisher); Erfolge/Einstellungen/Spieltage stehen im
     Wurzel-Stand und sind von der Übergabe ohnehin unberührt. */
  s.geld = GZ(tab[0].basisPreis);
  s.lebenszeitRunde = GZ(0);
  s.betriebe = tab.map(() => ({ anlagen: 0, zyklusStart: null }));
  s.leiter = tab.map(() => false);
  s.leiterStufen = tab.map(() => 1); /* v4.4: Stufen gehören zur Runde und werden zurückgesetzt */
  s.leiterUpgrades = tab.map(() => LEITER_UPGRADE_ARTEN.map(() => false));
  s.leiterGlobalUpgrades = LEITER_GLOBAL_UPGRADES.reduce((o, g) => { o[g.id] = false; return o; }, {});
  s.upgrades = tab.map(() => UPGRADE_SCHWELLEN.map(() => false));
  s.tempoUpgrades = tab.map(() => TEMPO_UPGRADE_SCHWELLEN.map(() => false));
  s.globalUpgrades = globalUpgradesVon(s).map(() => false);
  s.kaufMenge = 1;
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
/* Merkt den heutigen Berliner Tag als Spieltag im WURZEL-Stand (für den
   Erfolg „Treuer Hof"). Liefert true, wenn der Tag neu eingetragen wurde. */
function spieltagMerken(root, jetztMs) {
  if (!root || typeof root !== 'object') return false;
  if (!Array.isArray(root.spieltage)) root.spieltage = [];
  const d = berlinDatum(jetztMs);
  if (root.spieltage.includes(d)) return false;
  root.spieltage.push(d);
  if (root.spieltage.length > 400) root.spieltage = root.spieltage.slice(-400);
  return true;
}

/* ---------- Tagesbonus (v4.5, je Welt getrennt) ----------
   Einmal pro Berliner Kalendertag und Welt abholbar. Der Betrag ist
   eine Stunde Verdienst der LAUFENDEN Betriebe der Welt – das sind
   die Betriebe mit Leiter, denn nur sie produzieren von allein weiter.
   Gibt es noch keine laufenden Betriebe, zahlt der Bonus ehrlich
   einen Mindestbetrag: 100 × (1 + Gesamt-Anlagen/10), gerundet.
   Der Bonus zählt nur als Geld der Welt (nicht als „Verdienst" für
   Engel/Statistik), damit er die Engel-Formel nicht beschleunigt. */
function laufenderVerdienstProStunde(s) {
  let rate = GZ(0);
  betriebeVon(s).forEach((bDef, i) => {
    if (s.leiter[i] && s.betriebe[i].anlagen >= 1) {
      rate = gzPlus(rate, gzMalZahl(gzDurchZahl(ertragProZyklus(s, i), dauerSekunden(s, i)), 3600));
    }
  });
  return rate;
}
function tagesbonusMindestbetrag(s) { return Math.round(100 * (1 + gesamtAnlagen(s) / 10)); }
function tagesbonusBetrag(s) {
  const rate = laufenderVerdienstProStunde(s);
  return gzIstPositiv(rate) ? gzFloor(gzPlus(rate, GZ(0.5))) : GZ(tagesbonusMindestbetrag(s));
}
function tagesbonusVerfuegbar(s, jetztMs) {
  return s.tagesbonusDatum !== berlinDatum(jetztMs);
}
/* Holt den Bonus ab: zahlt den Betrag aufs Geld der Welt und merkt sich
   den Berliner Tag. Liefert den ausgezahlten Betrag als GZ (0, wenn
   heute schon abgeholt). */
function tagesbonusAbholen(s, jetztMs) {
  if (!tagesbonusVerfuegbar(s, jetztMs)) return GZ(0);
  const betrag = tagesbonusBetrag(s);
  s.geld = gzPlus(s.geld, betrag);
  s.tagesbonusDatum = berlinDatum(jetztMs);
  return betrag;
}

/* ---------- Erfolge (v4.5, v5.0: +5 Mond-Erfolge) ----------
   25 Erfolge mit deutscher Beschreibung und einmaliger Belohnung.
   Sie schalten sich automatisch frei, sobald ihre Bedingung erfüllt ist;
   die Belohnung gibt es erst beim Abholen (Knopf in den Freischaltungen).
   Erfolge stehen im WURZEL-Stand (root.erfolge) und bleiben bei
   Übergaben beider Welten erhalten. Jede Definition trägt ihre Welt
   (`welt`): Die ersten 20 prüfen den ERDE-Stand (ihre `aktuell`-
   Funktionen sind die bewährten aus v4.5, GZ-Felder werden über
   gzZuZahlMax als Zahl gelesen), die 5 neuen den MOND-Stand.
   Geld-Belohnungen zählen nur als Geld der jeweiligen Welt (nicht als
   „Verdienst"); Engel-Belohnungen erhöhen nur die AKTIVEN Engel der
   Welt, nicht die Statistik „Engel insgesamt geholt" – sonst würden
   sich Engel-Erfolge selbst weiterschalten (Kaskade). */
const ERFOLGE = [
  { id: 'erster-leiter',        icon: '🧑‍🌾', name: 'Teamstart',        text: 'Stelle deinen ersten Leiter ein.',                              ziel: 1,       welt: 'erde', aktuell: s => eingestellteLeiter(s),                    belohnung: { geld: 5000 } },
  { id: 'alle-leiter',          icon: '👥', name: 'Volle Mannschaft', text: 'Alle 10 Leiter gleichzeitig eingestellt.',                      ziel: 10,      welt: 'erde', aktuell: s => eingestellteLeiter(s),                    belohnung: { geld: 5e12 } },
  { id: 'anlagen-100',          icon: '🏭', name: 'Hundert voll',     text: 'Baue insgesamt 100 Anlagen in einer Runde.',                    ziel: 100,     welt: 'erde', aktuell: s => gesamtAnlagen(s),                         belohnung: { geld: 50000 } },
  { id: 'anlagen-1000',         icon: '🏘️', name: 'Tausender-Marke',  text: 'Baue insgesamt 1.000 Anlagen in einer Runde.',                  ziel: 1000,    welt: 'erde', aktuell: s => gesamtAnlagen(s),                         belohnung: { geld: 5e6 } },
  { id: 'anlagen-10000',        icon: '🏙️', name: 'Zehntausend!',     text: 'Baue insgesamt 10.000 Anlagen in einer Runde.',                 ziel: 10000,   welt: 'erde', aktuell: s => gesamtAnlagen(s),                         belohnung: { geld: 5e8 } },
  { id: 'engel-10',             icon: '👼', name: 'Engel-Anfänger',   text: 'Hole insgesamt 10 Hof-Engel bei Übergaben.',                    ziel: 10,      welt: 'erde', aktuell: s => gzZuZahlMax(s.engelGesamtVerdient),       belohnung: { engel: 2 } },
  { id: 'engel-100',            icon: '😇', name: 'Engel-Sammler',    text: 'Hole insgesamt 100 Hof-Engel bei Übergaben.',                   ziel: 100,     welt: 'erde', aktuell: s => gzZuZahlMax(s.engelGesamtVerdient),       belohnung: { engel: 10 } },
  { id: 'engel-1000',           icon: '🌟', name: 'Engel-Legende',    text: 'Hole insgesamt 1.000 Hof-Engel bei Übergaben.',                 ziel: 1000,    welt: 'erde', aktuell: s => gzZuZahlMax(s.engelGesamtVerdient),       belohnung: { engel: 50 } },
  { id: 'uebergaben-5',         icon: '🔄', name: 'Neustart-Profi',   text: 'Übergib deinen Hof 5 Mal.',                                     ziel: 5,       welt: 'erde', aktuell: s => s.uebergaben,                             belohnung: { geld: 1e9 } },
  { id: 'uebergaben-25',        icon: '♻️', name: 'Serien-Gründer',   text: 'Übergib deinen Hof 25 Mal.',                                    ziel: 25,      welt: 'erde', aktuell: s => s.uebergaben,                             belohnung: { geld: 1e11 } },
  { id: 'uebergaben-100',       icon: '🏆', name: 'Übergabe-König',   text: 'Übergib deinen Hof 100 Mal.',                                   ziel: 100,     welt: 'erde', aktuell: s => s.uebergaben,                             belohnung: { engel: 25 } },
  { id: 'erster-meisterbrief',  icon: '🎓', name: 'Meisterprüfung',   text: 'Kaufe deinen ersten Meisterbrief bei einem Leiter.',            ziel: 1,       welt: 'erde', aktuell: s => (Array.isArray(s.leiterUpgrades) ? s.leiterUpgrades.reduce((n, u) => n + (Array.isArray(u) && u[2] ? 1 : 0), 0) : 0), belohnung: { geld: 1e12 } },
  { id: 'verdienst-runde-bio',  icon: '💰', name: 'Bio.-Runde',       text: 'Verdiene 1 Bio. € in einer einzigen Runde.',                    ziel: 1e12,    welt: 'erde', aktuell: s => gzZuZahlMax(s.lebenszeitRunde),           belohnung: { geld: 1e10 } },
  { id: 'verdienst-runde-brd',  icon: '💎', name: 'Brd.-Runde',       text: 'Verdiene 1 Brd. € in einer einzigen Runde.',                    ziel: 1e15,    welt: 'erde', aktuell: s => gzZuZahlMax(s.lebenszeitRunde),           belohnung: { geld: 1e12 } },
  { id: 'verdienst-gesamt-qui', icon: '🌌', name: 'Qui.-Karriere',    text: 'Verdiene insgesamt 1 Qui. € (alle Runden zusammen).',           ziel: 1e18,    welt: 'erde', aktuell: s => gzZuZahlMax(s.lebenszeitGesamt),          belohnung: { geld: 1e14 } },
  { id: 'spieltage-7',          icon: '📅', name: 'Treuer Hof',       text: 'Spiele an 7 verschiedenen Tagen.',                              ziel: 7,       welt: 'erde', aktuell: (s, root) => (root && Array.isArray(root.spieltage) ? root.spieltage.length : 0), belohnung: { geld: 1e6 } },
  { id: 'zyklen-1000',          icon: '🔁', name: 'Tausend Zyklen',   text: 'Schließe 1.000 Produktions-Zyklen ab.',                         ziel: 1000,    welt: 'erde', aktuell: s => (s.statistik ? s.statistik.zyklen : 0),   belohnung: { geld: 100000 } },
  { id: 'zyklen-100000',        icon: '⚙️', name: 'Zyklen-Maschine',  text: 'Schließe 100.000 Produktions-Zyklen ab.',                       ziel: 100000,  welt: 'erde', aktuell: s => (s.statistik ? s.statistik.zyklen : 0),   belohnung: { geld: 5e7 } },
  { id: 'leiter-stufe-10',      icon: '📈', name: 'Aufsteiger',       text: 'Bringe einen Leiter auf Stufe 10.',                             ziel: 10,      welt: 'erde', aktuell: s => betriebeVon(s).reduce((mx, _, i) => Math.max(mx, leiterStufe(s, i)), 0), belohnung: { geld: 1e13 } },
  { id: 'erstes-engel-upgrade', icon: '✨', name: 'Himmlischer Einkauf', text: 'Kaufe dein erstes Engel-Upgrade.',                           ziel: 1,       welt: 'erde', aktuell: s => engelUpgradesZaehler(s).gekauft,          belohnung: { engel: 5 } },
  /* v5.0: 5 Mond-Erfolge (Belohnungen in Mond-Talern / Sternen-Engeln) */
  { id: 'mond-erste-anlage',    icon: '🚀', name: 'Mondlandung',      text: 'Kaufe deine erste Anlage auf dem Mond.',                        ziel: 1,       welt: 'mond', aktuell: s => gesamtAnlagen(s),                         belohnung: { geld: 5000 } },
  { id: 'mond-alle-leiter',     icon: '👨‍🚀', name: 'Mond-Mannschaft',  text: 'Alle 10 Mond-Leiter gleichzeitig eingestellt.',                 ziel: 10,      welt: 'mond', aktuell: s => eingestellteLeiter(s),                    belohnung: { geld: 5e12 } },
  { id: 'mond-anlagen-10000',   icon: '🌕', name: 'Mond-Zehntausend!', text: 'Baue insgesamt 10.000 Anlagen in einer Mond-Runde.',             ziel: 10000,   welt: 'mond', aktuell: s => gesamtAnlagen(s),                         belohnung: { geld: 5e8 } },
  { id: 'mond-engel-100',       icon: '⭐', name: 'Sternen-Sammler',  text: 'Hole insgesamt 100 Sternen-Engel bei Mond-Übergaben.',          ziel: 100,     welt: 'mond', aktuell: s => gzZuZahlMax(s.engelGesamtVerdient),       belohnung: { engel: 10 } },
  { id: 'mond-uebergaben-5',    icon: '🛸', name: 'Mond-Serien-Gründer', text: 'Übergib deinen Mond-Hof 5 Mal.',                               ziel: 5,       welt: 'mond', aktuell: s => s.uebergaben,                             belohnung: { geld: 1e9 } }
];
function erfolgDef(id) { return ERFOLGE.find(e => e.id === id) || null; }
/* Status eines Erfolgs im Wurzel-Stand: 'frei' (freigeschaltet,
   Belohnung offen), 'abgeholt' (Belohnung kassiert) oder null. */
function erfolgStatus(root, id) { return (root && root.erfolge && root.erfolge[id]) || null; }
/* Prüft alle Erfolge gegen den Wurzel-Stand (jede Definition gegen
   ihre eigene Welt) und schaltet neu erfüllte frei. Liefert die Liste
   der NEU freigeschalteten Erfolge (für Feier-Meldungen). */
function erfolgePruefen(root) {
  if (!root || typeof root !== 'object') return [];
  if (!root.erfolge || typeof root.erfolge !== 'object') root.erfolge = {};
  const neu = [];
  for (const e of ERFOLGE) {
    if (root.erfolge[e.id]) continue;
    const w = weltStand(root, e.welt === 'mond' ? 'mond' : 'erde');
    if (!w) continue;
    let ist = 0;
    try { ist = e.aktuell(w, root) || 0; } catch (err) { ist = 0; }
    if (ist >= e.ziel) { root.erfolge[e.id] = 'frei'; neu.push(e); }
  }
  return neu;
}
/* Holt die Belohnung eines freigeschalteten Erfolgs in SEINER Welt ab
   (nur einmal). Liefert die Belohnung ({geld} oder {engel}) oder null. */
function erfolgAbholen(root, id) {
  const e = erfolgDef(id);
  if (!e || erfolgStatus(root, id) !== 'frei') return null;
  const w = weltStand(root, e.welt === 'mond' ? 'mond' : 'erde');
  if (!w) return null;
  root.erfolge[id] = 'abgeholt';
  if (e.belohnung.geld) w.geld = gzPlus(w.geld, GZ(e.belohnung.geld));
  if (e.belohnung.engel) w.engel = gzPlus(w.engel, GZ(e.belohnung.engel));
  return e.belohnung;
}
function erfolgeZaehler(root) {
  let freigeschaltet = 0, abgeholt = 0;
  ERFOLGE.forEach(e => {
    const st = erfolgStatus(root, e.id);
    if (st === 'frei') freigeschaltet++;
    else if (st === 'abgeholt') { freigeschaltet++; abgeholt++; }
  });
  return { freigeschaltet, abgeholt, gesamt: ERFOLGE.length };
}
function erfolgBelohnungText(e, welt) {
  if (e.belohnung.geld) return formatGeld(e.belohnung.geld, welt === 'mond' ? { welt: 'mond' } : null);
  if (e.belohnung.engel) return '+' + e.belohnung.engel + (welt === 'mond' ? ' ⭐ Sternen-Engel' : ' 👼 Hof-Engel');
  return '';
}

/* ---------- Zahlenformat (deutsch, mit Einheiten) ---------- */

/* Einheiten-Leiter in 1.000er-Schritten, absteigend – exakt die Tabelle
   des Spiels seit v4.6 (Kurzformen: Tsd., Mio., Mrd., Bio., Brd., Qui.,
   Sex., Sep., … bis Quadragint. bei 10^123). Darüber stapelt formatZahl
   die größte Einheit (wie bisher) – es erscheint NIE eine ausgeschriebene
   Ziffernkette und NIE eine wissenschaftliche Schreibweise (e+).
   v5.0: Die Einheit wird aus dem GZ-Exponenten abgeleitet – die Leiter
   endet deshalb nie; oberhalb von 10^123 wird weiter gestapelt, auch
   bei Exponenten in den Millionen. */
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
/* Exponenten-Version derselben Leiter (für die GZ-Anzeige):
   Eintrag k (0 = Tsd.) gehört zum Exponenten 3×(k+1). */
const EINHEIT_NAMEN_NACH_EXPONENT = EINHEITEN.slice().reverse().map(e => e.name);

function deutsch(x, stellen) {
  return x.toLocaleString('de-DE', { minimumFractionDigits: stellen, maximumFractionDigits: stellen });
}

/* Formatiert einen Wert (GZ, Zahl oder altes {m, e}) auf Deutsch –
   exakt im Stil des Spiels: unter 1.000 ganze Zahlen (abgerundet),
   darüber Mantisse mit 0/1/2 Nachkommastellen + Einheiten-Kurzform,
   oberhalb der größten Einheit gestapelt. Nie „∞", nie „e+".
   Die Stapelung läuft als Schleife (nicht rekursiv), damit auch
   Exponenten in den Millionen sicher formatiert werden; ab 11
   Stapelungen wird die Wiederholung ehrlich als „× N" abgekürzt. */
function formatZahl(x) {
  const g = GZ(x);
  if (g.m === 0) return '0';
  if (g.m < 0) return '-' + formatZahl(gzNeg(g));
  let rest = g, stapel = 0;
  while (Math.floor(rest.e / 3) > EINHEIT_NAMEN_NACH_EXPONENT.length) {
    rest = gzAusLog10(gzLog10(rest) - 123);
    stapel++;
  }
  let basis;
  if (rest.e < 3) {
    basis = deutsch(Math.floor(gzZuZahl(rest)), 0);
  } else {
    const k = Math.floor(rest.e / 3); /* 1 = Tsd., 2 = Mio., …, 41 = Quadragint. */
    const v = rest.m * Math.pow(10, rest.e - 3 * k); /* Anzeigewert in der Einheit, [1, 1000) */
    const stellen = v >= 100 ? 0 : (v >= 10 ? 1 : 2);
    basis = deutsch(v, stellen) + ' ' + EINHEIT_NAMEN_NACH_EXPONENT[k - 1];
  }
  if (stapel === 0) return basis;
  const topName = EINHEIT_NAMEN_NACH_EXPONENT[EINHEIT_NAMEN_NACH_EXPONENT.length - 1];
  if (stapel <= 10) return basis + (' ' + topName).repeat(stapel);
  return basis + ' ' + topName + ' × ' + stapel;
}

/* Prozent-Anzeige ohne wissenschaftliche Schreibweise: große Prozent-
   Werte (z. B. Engel-Bonus bei Extrem-Spielständen) laufen über
   formatZahl, kleine bleiben ganze Zahlen wie bisher. */
function formatProzent(x) { return formatZahl(x) + ' %'; }

function formatGeld(x, s) {
  const suffix = (s && s.welt === 'mond') ? WELTEN.mond.geldSuffix : WELTEN.erde.geldSuffix;
  return formatZahl(x) + suffix;
}

/* Dauer hübsch: 1 Sek., 3 Sek., 2 Min., 1 Std. 5 Min. */
function formatDauer(sek) {
  if (typeof sek !== 'number' || !isFinite(sek) || sek < 0) sek = 0;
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
  /* Großzahlen-Engine (v5.0) */
  GZ, GZ_NULL, GZ_EINS, gzNorm, gzIstNull, gzIstPositiv, gzIstGueltig, gzAbs, gzNeg,
  gzVergleich, gzGleich, gzKleiner, gzGroesser,
  gzPlus, gzMinus, gzMal, gzDurch, gzMalZahl, gzDurchZahl,
  gzPow, gzPowZahl, gzSqrt, gzLog10, gzAusLog10, gzFloor, gzZuZahl, gzZuZahlMax,
  /* Welten & Tabellen */
  WELTEN, BETRIEBE, MOND_BETRIEBE, LEITER, MOND_LEITER,
  betriebeVon, leiterVon, weltInfo, engelNennerVon, globalUpgradesVon, engelUpgradesVon,
  leiterUpgradeNamenVon, upgradeNamenVon, tempoUpgradeNamenVon, leiterGlobalName,
  /* Konstanten & Leiter-Ausbau */
  PREIS_FAKTOR, MAX_ANLAGEN, REPARATUR_GELD, REPARATUR_MIN_ENGEL,
  LEITER_MAX_STUFE, LEITER_GEWINN_SCHRITT, LEITER_TEMPO_SCHRITT, LEITER_STUFEN_KOSTEN_BASIS, LEITER_STUFEN_KOSTEN_WACHSTUM, LEITER_UPGRADE_PREIS_BASIS,
  leiterStufenFaktor, leiterStufenWachstum, LEITER_UPGRADE_ARTEN, LEITER_UPGRADE_NAMEN, MOND_LEITER_UPGRADE_NAMEN,
  leiterUpgradeName, leiterUpgradeText, LEITER_GLOBAL_UPGRADES,
  MEILENSTEINE, MEILENSTEIN_ARTEN, meilensteinArt,
  SPEZIAL_MEILENSTEINE, GLOBAL_SPEZIAL,
  UPGRADE_SCHWELLEN, UPGRADE_FAKTOREN, upgradePreisFaktor, upgradeName, UPGRADE_NAMEN, MOND_UPGRADE_NAMEN,
  TEMPO_UPGRADE_SCHWELLEN, tempoUpgradePreisFaktor, tempoUpgradeName, TEMPO_UPGRADE_NAMEN, MOND_TEMPO_UPGRADE_NAMEN,
  GLOBAL_UPGRADES, MOND_GLOBAL_UPGRADES, GLOBAL_UPGRADES_V45, MOND_GLOBAL_UPGRADES_V45, globalUpgradeText,
  ENGEL_NENNER, MOND_ENGEL_NENNER, ENGEL_BONUS_PRO, ENGEL_UPGRADES, MOND_ENGEL_UPGRADES, ENGEL_STUFEN_GESAMT,
  /* Spielstand */
  neuerSpielstand, neuerWeltStand, spielstandSicher, weltSicher,
  weltStand, erdeVon, mondVon,
  /* Gold-Status & Mond */
  GOLD_STATUS, goldStatus, goldFaktor, goldVerdienstGesamt, goldBonusSync, goldFaktorWelt,
  MOND_FREISCHALT_RANG, mondFrei, mondFreischalten,
  /* Ableitungen */
  engelSatzStufe, engelWirkungGeld, engelBonusPro, ENGEL_SOFT_CAP, engelWirksamAnzahl, engelWirksamAnzahlAlt, engelWirksam, engelFaktor,
  meilensteineErreicht, meilensteineNachArt, naechsterMeilenstein,
  spezialFaktoren, naechsterSpezialMeilenstein, globalSpezialFaktoren, naechsterGlobalSpezial,
  leiterStufe, leiterGlobalGekauft, eingestellteLeiter, leiterSchrittVerstaerkung, leiterGewinnSchritt, leiterTempoSchritt,
  leiterUpgradeGekauft, leiterGewinnFaktor, leiterTempoFaktor, leiterOfflineFaktor,
  tempoFaktor, gewinnFaktor,
  dauerSekunden, ertragProZyklus, ertragProSekunde, gesamtAnlagen, betriebSichtbar, betriebEntdeckt,
  /* Kaufen */
  preisNaechste, kaufPreis, maxKaufbar, maxKaufInfo, kaufen,
  leiterEinstellPreis, leiterKaufen, leiterStufenRabattFaktor, leiterStufenPreis, leiterStufeKaufen,
  leiterUpgradePreis, leiterUpgradeVerfuegbar, leiterUpgradeKaufen,
  leiterGlobalUpgrade, leiterGlobalVerfuegbar, leiterGlobalKaufen, leiterUpgradesZaehler,
  kaufbareLeiterStufen, alleLeiterStufenKaufen,
  upgradeVerfuegbar, upgradePreis, upgradeKaufen,
  tempoUpgradeVerfuegbar, tempoUpgradePreis, tempoUpgradeKaufen,
  globalUpgradeVerfuegbar, globalUpgradeKaufen,
  engelUpgrade, engelUpgradeVon, engelUpgradeGekauft, engelUpgradeKaufbar, engelUpgradeKaufen,
  kaufbareGeldUpgrades, alleGeldUpgradesKaufen, kaufbareEngelUpgrades, alleEngelUpgradesKaufen,
  upgradesZaehler, geldUpgradesZaehler, betriebUpgradesZaehler, engelUpgradesZaehler,
  /* Zyklen, Übergabe, Tagesbonus */
  zyklusLaeuft, zyklusStarten, zyklusFortschritt, abrechnen,
  engelFuerUebergabe, uebergabe,
  berlinDatum, msBisBerlinerMitternacht, spieltagMerken,
  laufenderVerdienstProStunde, tagesbonusMindestbetrag, tagesbonusBetrag, tagesbonusVerfuegbar, tagesbonusAbholen,
  /* Erfolge */
  ERFOLGE, erfolgDef, erfolgStatus, erfolgePruefen, erfolgAbholen, erfolgeZaehler, erfolgBelohnungText,
  /* Anzeige */
  EINHEITEN, deutsch, formatZahl, formatProzent, formatGeld, formatDauer
};

if (typeof module !== 'undefined' && module.exports) module.exports = API;
if (typeof window !== 'undefined') window.HK = API;
