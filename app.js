/* Chantis Hof-Kapitalist – Oberfläche. Spiellogik liegt in logik.js (window.HK). */
'use strict';
const HK = window.HK;

const STAND_KEY = 'chantis-hofkapitalist-v1';
const BACKUP_KEY = 'chantis-hofkapitalist-backups-v1';
const BACKUP_ABSTAND_MS = 5 * 60 * 1000;
/* App-Version: EIN zentraler Ort – wird in Kopf, Einstellungen und Fußzeile angezeigt.
   RELEASE-REGEL: Bei jeder neuen Version alle drei Werte gemeinsam heben:
   (1) diese VERSION-Konstante, (2) die Datei version.json, (3) den Cache-Namen in sw.js.
   Die Tests gleichen die drei Werte gegeneinander ab. */
const VERSION = '5.1';

let root = null;  /* v5.0: Wurzel-Spielstand mit beiden Welten */
let stand = null; /* v5.0: immer der Welt-Stand der AKTIVEN Welt (Erde oder Mond) */
let ansicht = 'betriebe';
let letztesBackup = 0;
let letzterTon = 0;
let audioCtx = null;
let uebergabeBestaetigt = false;

/* ---------- Sound (Web-Audio, ohne Dateien) ---------- */
function ton(freq, dauer, typ, laut) {
  if (!root || !root.einstellungen.sound) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = typ || 'sine'; o.frequency.value = freq;
    g.gain.value = laut || 0.06;
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dauer);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + dauer);
  } catch (e) { /* kein Ton möglich – still weiter */ }
}
function tonKauf() { ton(520, 0.09, 'triangle', 0.07); setTimeout(() => ton(780, 0.1, 'triangle', 0.06), 60); }
function tonMuenze() { ton(990, 0.08, 'square', 0.03); setTimeout(() => ton(1320, 0.12, 'square', 0.03), 70); }
function tonEngel() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => ton(f, 0.22, 'sine', 0.07), i * 110)); }

/* ---------- Speichern / Laden / Backups ---------- */
function sichern() {
  if (!root) return;
  root.zuletztGespeichert = Date.now();
  try { localStorage.setItem(STAND_KEY, JSON.stringify(root)); } catch (e) { /* voll/blockiert */ }
  const jetzt = Date.now();
  if (jetzt - letztesBackup > BACKUP_ABSTAND_MS) backupAnlegen();
}
function backupAnlegen() {
  try {
    const roh = localStorage.getItem(STAND_KEY);
    if (!roh) return;
    let liste = [];
    try { liste = JSON.parse(localStorage.getItem(BACKUP_KEY) || '[]'); } catch (e) { liste = []; }
    if (!Array.isArray(liste)) liste = [];
    liste.push({ zeit: Date.now(), daten: roh });
    while (liste.length > 3) liste.shift();
    localStorage.setItem(BACKUP_KEY, JSON.stringify(liste));
    letztesBackup = Date.now();
  } catch (e) { /* still */ }
}
function backupsLesen() {
  try {
    const l = JSON.parse(localStorage.getItem(BACKUP_KEY) || '[]');
    return Array.isArray(l) ? l : [];
  } catch (e) { return []; }
}
function laden() {
  let roh = null;
  try { roh = localStorage.getItem(STAND_KEY); } catch (e) { roh = null; }
  if (roh) {
    try {
      const parsed = JSON.parse(roh);
      const s = HK.spielstandSicher(parsed);
      s.zuletztGespeichert = (parsed && typeof parsed.zuletztGespeichert === 'number') ? parsed.zuletztGespeichert : Date.now();
      return { stand: s, wiederhergestellt: false };
    } catch (e) { /* kaputt → Backups versuchen */ }
  }
  const liste = backupsLesen();
  for (let i = liste.length - 1; i >= 0; i--) {
    try {
      const parsed = JSON.parse(liste[i].daten);
      const s = HK.spielstandSicher(parsed);
      s.zuletztGespeichert = liste[i].zeit;
      return { stand: s, wiederhergestellt: true };
    } catch (e) { /* nächstes Backup */ }
  }
  return { stand: HK.neuerSpielstand(), wiederhergestellt: false };
}

/* ---------- Helfer ---------- */
const $ = id => document.getElementById(id);
function toast(text, feier) {
  const t = $('toast');
  t.textContent = text;
  t.classList.toggle('feier', !!feier);
  t.classList.add('sichtbar');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('sichtbar'), 2600);
}
function FG(x) { return HK.formatGeld(x, stand); }
function bonusText(w) { return HK.formatProzent(HK.gzMalZahl(HK.gzMinus(HK.engelFaktor(w), HK.GZ(1)), 100)); }
function esc(t) { return String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

/* ---------- Spezial- & normale Meilensteine: Feier-Meldung beim Erreichen ---------- */
let bekannteSpezial = null;
let bekannteMeilensteine = null;
function spezialInit() {
  bekannteSpezial = new Set();
  bekannteMeilensteine = new Set();
  if (!stand) return;
  HK.betriebeVon(stand).forEach((_, i) => {
    const a = stand.betriebe[i].anlagen;
    HK.SPEZIAL_MEILENSTEINE.forEach(sm => { if (a >= sm.schwelle) bekannteSpezial.add('b' + i + ':' + sm.schwelle); });
    HK.MEILENSTEINE.forEach(m => { if (a >= m) bekannteMeilensteine.add('m' + i + ':' + m); });
  });
  const g = HK.gesamtAnlagen(stand);
  HK.GLOBAL_SPEZIAL.forEach(sm => { if (g >= sm.schwelle) bekannteSpezial.add('g:' + sm.schwelle); });
}
function belohnungText(sm) {
  const teile = [];
  if (sm.gewinn > 1) teile.push('Gewinn ×' + sm.gewinn);
  if (sm.tempo > 1) teile.push('Tempo ×' + sm.tempo);
  return teile.join(' & ');
}
function spezialPruefen() {
  if (!stand) return;
  if (!bekannteSpezial) spezialInit();
  HK.betriebeVon(stand).forEach((b, i) => {
    const a = stand.betriebe[i].anlagen;
    HK.MEILENSTEINE.forEach(m => {
      const key = 'm' + i + ':' + m;
      if (a >= m && !bekannteMeilensteine.has(key)) {
        bekannteMeilensteine.add(key);
        tonEngel();
        toast('🏆 Meilenstein: ' + m + '× ' + b.name + ' – ' + (HK.meilensteinArt(m) === 'gewinn' ? '💰 Gewinn' : '⚡ Tempo') + ' ×2!', true);
      }
    });
    HK.SPEZIAL_MEILENSTEINE.forEach(sm => {
      const key = 'b' + i + ':' + sm.schwelle;
      if (a >= sm.schwelle && !bekannteSpezial.has(key)) {
        bekannteSpezial.add(key);
        tonEngel();
        toast('🍀 ' + sm.name + ' ' + HK.formatZahl(sm.schwelle) + '× ' + b.name + ' – ' + belohnungText(sm) + '!', true);
      }
    });
  });
  const g = HK.gesamtAnlagen(stand);
  HK.GLOBAL_SPEZIAL.forEach(sm => {
    const key = 'g:' + sm.schwelle;
    if (g >= sm.schwelle && !bekannteSpezial.has(key)) {
      bekannteSpezial.add(key);
      tonEngel();
      toast('🍀 ' + sm.name + ' ' + HK.formatZahl(sm.schwelle) + ' Anlagen insgesamt – ' +
        (sm.tempo > 1 ? 'alle Gewinne ×' + sm.gewinn + ' & alle Tempos ×' + sm.tempo : 'alle Gewinne ×' + sm.gewinn) + '!', true);
    }
  });
}

/* ---------- Rendern: Betriebe ---------- */
/* Eigene Farbwelt je Betrieb (v4.5, Grafikupdate): dezenter Farbton pro Karte,
   wird als CSS-Variable gesetzt und tönt Karten-Verlauf und Icon-Kachel. */
const BETRIEB_FARBEN = ['#f2b84b', '#e2725b', '#e8c832', '#f08c1e', '#c49a6c', '#ffc93c', '#9b5de5', '#7fc8bc', '#8fa6b8', '#5e7ce2'];
let kartenRefs = [];
function renderBetriebe() {
  renderTagesbonus();
  const liste = $('betriebeListe');
  liste.innerHTML = '';
  kartenRefs = [];
  HK.betriebeVon(stand).forEach((b, i) => {
    const anlagen = stand.betriebe[i].anlagen;
    const entdeckt = HK.betriebEntdeckt(stand, i);
    if (!entdeckt && anlagen < 1) {
      /* Nur der jeweils nächste Betrieb erscheint als ausgegraute Vorschau. */
      const istVorschau = i >= 1 && HK.betriebEntdeckt(stand, i - 1);
      if (!istVorschau) return;
      const karte = document.createElement('div');
      karte.className = 'betrieb-karte vorschau';
      karte.style.setProperty('--karte-farbe', BETRIEB_FARBEN[i]);
      karte.innerHTML =
        '<div class="betrieb-kopf"><div class="betrieb-icon">' + b.icon + '</div>' +
        '<div class="betrieb-titel"><div class="betrieb-name">' + esc(b.name) + '</div>' +
        '<div class="betrieb-unter">🔒 Nächster Betrieb – kaufe zuerst eine Anlage beim ' + esc(HK.betriebeVon(stand)[i - 1].name) + ', um ihn zu entdecken.</div></div>' +
        '<div><div class="anlagen-zahl">–</div><div class="anlagen-label">ab ' + FG(b.basisPreis) + '</div></div></div>';
      liste.appendChild(karte);
      return;
    }
    const ms = HK.naechsterMeilenstein(anlagen);
    const spezial = HK.naechsterSpezialMeilenstein(anlagen);
    let msHinweis;
    if (!ms && !spezial) {
      msHinweis = '🏆 Alle Meilensteine erreicht!';
    } else {
      const kandidaten = [];
      if (ms) kandidaten.push({ rest: ms - anlagen, text: '🔓 Noch ' + (ms - anlagen) + ' Anlagen bis ' + (HK.meilensteinArt(ms) === 'gewinn' ? 'Gewinn' : 'Tempo') + ' ×2 (bei ' + ms + ')' });
      if (spezial) {
        const belohnung = [];
        if (spezial.gewinn > 1) belohnung.push('Gewinn ×' + spezial.gewinn);
        if (spezial.tempo > 1) belohnung.push('Tempo ×' + spezial.tempo);
        kandidaten.push({ rest: spezial.schwelle - anlagen, text: '🍀 Spezial: noch ' + (spezial.schwelle - anlagen) + ' bis ' + HK.formatZahl(spezial.schwelle) + ' → ' + belohnung.join(' & ') + ' 🍀' });
      }
      kandidaten.sort((a, b) => a.rest - b.rest);
      msHinweis = kandidaten[0].text;
    }
    const karte = document.createElement('div');
    karte.className = 'betrieb-karte';
    karte.style.setProperty('--karte-farbe', BETRIEB_FARBEN[i]);
    karte.innerHTML =
      '<div class="start-flaeche" data-start="' + i + '">' +
        '<div class="betrieb-kopf"><div class="betrieb-icon">' + b.icon + '</div>' +
        '<div class="betrieb-titel"><div class="betrieb-name">' + esc(b.name) + '</div>' +
        '<div class="betrieb-unter">' + FG(HK.ertragProZyklus(stand, i)) + ' pro Zyklus · ' + HK.formatDauer(HK.dauerSekunden(stand, i)) +
        (stand.leiter[i] ? '<br><span class="leiter-badge">🧑‍🌾 Leiter ' + esc(HK.leiterVon(stand)[i].name) + ' · Stufe ' + HK.leiterStufe(stand, i) + ' – läuft automatisch</span>' : '') +
        '</div></div>' +
        '<div><div class="anlagen-zahl" data-anlagen>' + anlagen + '</div><div class="anlagen-label">Anlagen · max. ' + HK.formatZahl(HK.MAX_ANLAGEN) + '</div></div></div>' +
        '<div class="balken"><div class="balken-fuellung" data-balken></div><div class="balken-text" data-balkentext>' +
          (anlagen < 1 ? 'Kaufe deine erste Anlage 👇' : 'Tippen zum Starten') + '</div></div>' +
      '</div>' +
      '<div class="betrieb-fuss">' +
        '<div class="meilenstein-hinweis">' + msHinweis + '</div>' +
        '<button class="knopf primaer kauf-knopf" data-kauf="' + i + '">' + (stand.kaufMenge === 'max' ? 'Kaufen <span data-menge>Max</span>' : 'Kaufen ×<span data-menge>' + stand.kaufMenge + '</span>') + '<span class="kauf-preis" data-preis></span></button>' +
      '</div>';
    liste.appendChild(karte);
    kartenRefs[i] = {
      karte,
      balken: karte.querySelector('[data-balken]'),
      balkentext: karte.querySelector('[data-balkentext]'),
      anlagenEl: karte.querySelector('[data-anlagen]'),
      kaufKnopf: karte.querySelector('[data-kauf]'),
      preisEl: karte.querySelector('[data-preis]'),
      mengeEl: karte.querySelector('[data-menge]')
    };
  });
  liste.querySelectorAll('[data-start]').forEach(el => {
    el.addEventListener('click', () => {
      const i = Number(el.getAttribute('data-start'));
      if (HK.zyklusStarten(stand, i)) { ton(440, 0.06, 'sine', 0.04); sichern(); tick(true); }
    });
  });
  liste.querySelectorAll('[data-kauf]').forEach(el => {
    el.addEventListener('click', ev => {
      ev.stopPropagation();
      const i = Number(el.getAttribute('data-kauf'));
      if (HK.kaufen(stand, i, stand.kaufMenge)) {
        tonKauf(); sichern(); renderAlle(); tick(true); spezialPruefen();
      }
    });
  });
  tick(true);
}

/* ---------- Rendern: Tagesbonus (v4.5) ----------
   Karte oben in der Betriebs-Ansicht: abholbar → goldener Knopf mit Betrag;
   schon abgeholt → ruhige Karte mit Countdown bis zur nächsten Berliner
   Mitternacht. Der Countdown und der Betrag werden im Tick nur als Text
   nachgeführt (kein Neuaufbau der Liste). */
let letzteBonusVerfuegbar = null;
function countdownText(ms) {
  const sek = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(sek / 3600), m = Math.floor((sek % 3600) / 60), s = sek % 60;
  const zweistellig = n => String(n).padStart(2, '0');
  return zweistellig(h) + ':' + zweistellig(m) + ':' + zweistellig(s);
}
function renderTagesbonus() {
  const box = $('tagesbonusKarte');
  if (!box || !stand) return;
  const jetzt = Date.now();
  const verf = HK.tagesbonusVerfuegbar(stand, jetzt);
  letzteBonusVerfuegbar = verf;
  if (verf) {
    const hatLaufende = HK.gzIstPositiv(HK.laufenderVerdienstProStunde(stand));
    box.innerHTML = '<div class="karte bonus-karte"><div class="karte-zeile"><div class="portraet">🎁</div>' +
      '<div class="karte-haupt"><div class="karte-name">Tagesbonus bereit!</div>' +
      '<div class="karte-unter">' + (hatLaufende
        ? 'Dein tägliches Geschenk: eine Stunde Verdienst deiner laufenden Betriebe (mit Leiter).'
        : 'Dein tägliches Geschenk: Noch hast du keine laufenden Betriebe (mit Leiter) – du bekommst den Mindestbetrag.') + '</div></div></div>' +
      '<div class="preis-zeile"><button class="knopf gold" id="bonusKnopf">🎁 Tagesbonus abholen: <span id="bonusBetrag">' + FG(HK.tagesbonusBetrag(stand)) + '</span></button></div></div>';
    const k = box.querySelector('#bonusKnopf');
    if (k) k.addEventListener('click', () => {
      const geholt = HK.tagesbonusAbholen(stand, Date.now());
      if (HK.gzIstPositiv(geholt)) {
        tonEngel();
        toast('🎁 Tagesbonus: ' + FG(geholt) + ' eingesammelt!', true);
        sichern(); renderAlle();
      }
    });
  } else {
    box.innerHTML = '<div class="karte bonus-karte abgeholt"><div class="karte-zeile"><div class="portraet">🎁</div>' +
      '<div class="karte-haupt"><div class="karte-name">Tagesbonus abgeholt ✅</div>' +
      '<div class="karte-unter">Nächster Tagesbonus in <b id="bonusCountdown">' + countdownText(HK.msBisBerlinerMitternacht(jetzt)) + '</b> (um 0 Uhr Berliner Zeit).</div></div></div></div>';
  }
}
/* Tick-Nachführung für die Tagesbonus-Karte: Countdown-Text, aktueller
   Betrag und der Mitternachts-Wechsel der Verfügbarkeit. */
function tagesbonusTick() {
  const cd = $('bonusCountdown');
  if (cd) cd.textContent = countdownText(HK.msBisBerlinerMitternacht(Date.now()));
  const bb = $('bonusBetrag');
  if (bb) bb.textContent = FG(HK.tagesbonusBetrag(stand));
  const verf = HK.tagesbonusVerfuegbar(stand, Date.now());
  if (letzteBonusVerfuegbar !== null && verf !== letzteBonusVerfuegbar && ansicht === 'betriebe') renderTagesbonus();
  letzteBonusVerfuegbar = verf;
}

/* ---------- Rendern: Leiter ---------- */
function prozentAnzeige(x) { return (Math.round(x * 10) / 10).toLocaleString('de-DE') + ' %'; }
function renderLeiter() {
  const liste = $('leiterListe');
  liste.innerHTML = '';
  /* Sammel-Knopf (v4.4): alle leistbaren Leiter-Stufen auf einmal aufwerten,
     günstigste Stufe zuerst. Anzahl steht mit auf dem Knopf. */
  const kaufbarStufen = HK.kaufbareLeiterStufen(stand);
  const lz = HK.leiterUpgradesZaehler(stand);
  const sk = document.createElement('div');
  sk.className = 'karte';
  sk.innerHTML = '<button id="alleLeiterKnopf" class="knopf gold gross"' + (kaufbarStufen.anzahl < 1 ? ' disabled' : '') + '>⚡ Alle Leiter verbessern' + (kaufbarStufen.anzahl > 0 ? ' (' + kaufbarStufen.anzahl + ')' : '') + '</button>' +
    '<p class="erklaerung klein" style="margin:8px 0 0">Wertet alle deine Leiter auf einmal auf – günstigste Stufe zuerst. Jede Stufe gibt ihrem Betrieb <b>+' + prozentAnzeige(HK.leiterGewinnSchritt(stand) * 100) + ' Gewinn</b>, jede 5. Stufe zusätzlich <b>+' + prozentAnzeige(HK.leiterTempoSchritt(stand) * 100) + ' Tempo</b>. Max-Stufe: ' + HK.LEITER_MAX_STUFE + '.</p>' +
    '<p class="erklaerung klein" style="margin:6px 0 0">🧑‍🌾 Leiter-Upgrades: <b style="color:var(--gold)">' + lz.gekauft + ' von ' + lz.gesamt + '</b> gekauft (' + (HK.LEITER_UPGRADE_ARTEN.length * HK.betriebeVon(stand).length) + ' Leiter-Upgrades + ' + HK.LEITER_GLOBAL_UPGRADES.length + ' Team-Upgrades unten).</p>';
  liste.appendChild(sk);
  const alleLeiterEl = sk.querySelector('#alleLeiterKnopf');
  if (alleLeiterEl) alleLeiterEl.addEventListener('click', () => {
    const erg = HK.alleLeiterStufenKaufen(stand);
    if (erg.anzahl > 0) {
      tonKauf();
      toast('⚡ ' + erg.anzahl + ' Leiter-Stufen gekauft für ' + FG(erg.gesamtPreis) + '!', true);
      sichern(); renderAlle();
    }
  });
  /* Globale Leiter-Upgrades (eigene Karte) */
  const eingestellt = HK.eingestellteLeiter(stand);
  const gk = document.createElement('div');
  gk.className = 'karte';
  let gh = '<h3>🎓 Team-Upgrades für alle Leiter <small style="color:var(--gedaempft)">(' + eingestellt + ' von ' + HK.betriebeVon(stand).length + ' Leitern eingestellt)</small></h3>';
  HK.LEITER_GLOBAL_UPGRADES.forEach(g => {
    const gekauft = HK.leiterGlobalGekauft(stand, g.id);
    const frei = HK.leiterGlobalVerfuegbar(stand, g.id);
    gh += '<div class="preis-zeile"><div class="karte-haupt"><div class="karte-name" style="font-size:15px">' + esc(HK.leiterGlobalName(stand, g.id)) + '</div>' +
      '<div class="karte-unter">' + esc(g.text) + ' · braucht ' + g.minLeiter + ' eingestellte Leiter' + (eingestellt < g.minLeiter ? ' (du hast ' + eingestellt + ')' : '') + '</div></div>' +
      (gekauft ? '<div class="status-ok">✅ Gekauft</div>' :
        '<button class="knopf gold" data-lgupgrade="' + g.id + '"' + (!frei || HK.gzVergleich(stand.geld, HK.GZ(g.preis)) < 0 ? ' disabled' : '') + '>' + FG(g.preis) + '</button>') + '</div>';
  });
  gk.innerHTML = gh;
  liste.appendChild(gk);
  /* Einzelne Leiter */
  HK.betriebeVon(stand).forEach((b, i) => {
    const hat = stand.leiter[i];
    const anlagen = stand.betriebe[i].anlagen;
    const karte = document.createElement('div');
    karte.className = 'karte leiter-karte' + (!hat && anlagen < 1 ? ' ausgegraut' : '');
    let html =
      '<div class="karte-zeile"><div class="portraet">' + HK.leiterVon(stand)[i].icon + '</div>' +
      '<div class="karte-haupt"><div class="karte-name">' + esc(HK.leiterVon(stand)[i].name) + '</div>' +
      '<div class="karte-unter">Leiter für: ' + b.icon + ' ' + esc(b.name) + '<br>Startet den Betrieb nach jedem Zyklus automatisch neu – auch offline.</div></div>' +
      (hat ? '<div class="status-ok">✅ Eingestellt</div>' : '') + '</div>';
    if (!hat) {
      const preis = HK.leiterEinstellPreis(stand, i);
      html += '<div class="preis-zeile"><button class="knopf gold" data-leiter="' + i + '"' +
        (anlagen < 1 || HK.gzVergleich(stand.geld, preis) < 0 ? ' disabled' : '') + '>Einstellen für ' + FG(preis) + '</button></div>';
      if (HK.leiterGlobalGekauft(stand, 'personalrabatt')) html += '<div class="karte-unter" style="padding-top:4px">🎓 Personalrabatt aktiv: −25 % auf den Einstellpreis</div>';
      if (anlagen < 1) html += '<div class="sperr-hinweis">🔒 Braucht mindestens 1 Anlage beim ' + esc(b.name) + '</div>';
    } else {
      const stufe = HK.leiterStufe(stand, i);
      const gPlus = (HK.leiterGewinnFaktor(stand, i) - 1) * 100;
      const tPlus = (HK.leiterTempoFaktor(stand, i) - 1) * 100;
      html += '<div class="karte-unter" style="padding-top:6px">📈 <b>Stufe ' + stufe + ' von ' + HK.LEITER_MAX_STUFE + '</b>' +
        (gPlus > 0 || tPlus > 0
          ? ' · Aktuell: <b style="color:var(--gold)">Gewinn +' + prozentAnzeige(gPlus) + '</b> · <b style="color:var(--gold)">Tempo +' + prozentAnzeige(tPlus) + '</b> für ' + esc(b.name)
          : ' · Stufe 1 gibt noch keinen Zusatz-Bonus – aufwerten lohnt sich!') + '</div>';
      if (stufe < HK.LEITER_MAX_STUFE) {
        const preis = HK.leiterStufenPreis(stand, i);
        const naechste = stufe + 1;
        let effekt = 'Gewinn +' + prozentAnzeige(HK.leiterGewinnSchritt(stand) * 100);
        if (naechste % 5 === 0) effekt += ' und Tempo +' + prozentAnzeige(HK.leiterTempoSchritt(stand) * 100);
        html += '<div class="preis-zeile"><div class="karte-haupt"><div class="karte-name" style="font-size:15px">⬆️ Stufe ' + naechste + '</div>' +
          '<div class="karte-unter">' + effekt + ' für ' + esc(b.name) + '</div></div>' +
          '<button class="knopf primaer" data-lstufe="' + i + '"' + (HK.gzVergleich(stand.geld, preis) < 0 ? ' disabled' : '') + '>' + FG(preis) + '</button></div>';
      } else {
        html += '<div class="karte-unter" style="padding-top:6px">⭐ <b>Max-Stufe ' + HK.LEITER_MAX_STUFE + ' erreicht!</b></div>';
      }
      /* Die eigenen Upgrades dieses Leiters (v4.7: 66 je Leiter – wie bei den
         anderen Leitern nur Summen-Zeile + die nächsten 6 offenen rendern,
         sonst würde die Ansicht mit 660 Zeilen unbrauchbar langsam). */
      const luGesamt = HK.LEITER_UPGRADE_ARTEN.length;
      let luGekauft = 0;
      HK.LEITER_UPGRADE_ARTEN.forEach((art, a) => { if (HK.leiterUpgradeGekauft(stand, i, a)) luGekauft++; });
      if (luGekauft > 0) html += '<div class="karte-unter" style="padding-top:6px">✅ <b>' + luGekauft + ' von ' + luGesamt + ' Leiter-Upgrades</b> für ' + esc(HK.leiterVon(stand)[i].name) + ' bereits gekauft</div>';
      let luGezeigt = 0;
      HK.LEITER_UPGRADE_ARTEN.forEach((art, a) => {
        if (luGezeigt >= 6 || HK.leiterUpgradeGekauft(stand, i, a)) return;
        luGezeigt++;
        const frei = HK.leiterUpgradeVerfuegbar(stand, i, a);
        const preis = HK.leiterUpgradePreis(i, a);
        html += '<div class="preis-zeile"><div class="karte-haupt"><div class="karte-name" style="font-size:15px">' + esc(HK.leiterUpgradeName(stand, i, a)) + '</div>' +
          '<div class="karte-unter">' + esc(HK.leiterUpgradeText(a)) + '</div></div>' +
          '<button class="knopf primaer" data-lupgrade="' + i + ':' + a + '"' + (!frei || HK.gzVergleich(stand.geld, preis) < 0 ? ' disabled' : '') + '>' + FG(preis) + '</button></div>';
        if (!frei && stufe < art.stufeMin) {
          html += '<div class="sperr-hinweis">🔒 Braucht Leiter-Stufe ' + art.stufeMin + ' (aktuell: ' + stufe + ')</div>';
        }
      });
      const luOffen = luGesamt - luGekauft;
      if (luOffen > luGezeigt) html += '<div class="karte-unter" style="padding-top:4px">… und ' + (luOffen - luGezeigt) + ' weitere Leiter-Upgrades folgen danach.</div>';
    }
    karte.innerHTML = html;
    liste.appendChild(karte);
  });
  liste.querySelectorAll('[data-leiter]').forEach(el => {
    el.addEventListener('click', () => {
      const i = Number(el.getAttribute('data-leiter'));
      if (HK.leiterKaufen(stand, i)) { tonKauf(); toast('🧑‍🌾 ' + HK.leiterVon(stand)[i].name + ' eingestellt!'); sichern(); renderAlle(); }
    });
  });
  liste.querySelectorAll('[data-lstufe]').forEach(el => {
    el.addEventListener('click', () => {
      const i = Number(el.getAttribute('data-lstufe'));
      if (HK.leiterStufeKaufen(stand, i)) { tonKauf(); toast('📈 ' + HK.leiterVon(stand)[i].name + ' ist jetzt Stufe ' + HK.leiterStufe(stand, i) + '!'); sichern(); renderAlle(); }
    });
  });
  liste.querySelectorAll('[data-lupgrade]').forEach(el => {
    el.addEventListener('click', () => {
      const [i, a] = el.getAttribute('data-lupgrade').split(':').map(Number);
      if (HK.leiterUpgradeKaufen(stand, i, a)) { tonKauf(); toast('🎓 Leiter-Upgrade gekauft: ' + HK.leiterUpgradeName(stand, i, a) + '!'); sichern(); renderAlle(); }
    });
  });
  liste.querySelectorAll('[data-lgupgrade]').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-lgupgrade');
      const g = HK.leiterGlobalUpgrade(id);
      if (HK.leiterGlobalKaufen(stand, id)) { tonKauf(); toast('🎓 Team-Upgrade gekauft: ' + HK.leiterGlobalName(stand, g.id) + '!', true); sichern(); renderAlle(); }
    });
  });
}

/* ---------- Rendern: Upgrades ----------
   v4: Die Leitern sind riesig (120 + 30 Stufen je Betrieb, 140 global).
   Gerendert werden deshalb nur gekaufte Stufen als Sammel-Zeile und die
   nächsten offenen Stufen als volle Zeilen – das hält die Listen schnell. */
function naechsteOffene(gekauftArr, anzahl) {
  const offen = [];
  for (let j = 0; j < gekauftArr.length && offen.length < anzahl; j++) {
    if (!gekauftArr[j]) offen.push(j);
  }
  return offen;
}
function renderUpgrades() {
  const liste = $('upgradesListe');
  liste.innerHTML = '';
  /* Alles-kaufen-Knopf (v4.2, Chanties Wunsch „ein Knopf, alles updaten“):
     kauft alle freigeschalteten, leistbaren Geld-Upgrades auf einmal,
     günstigste zuerst. Anzahl steht mit auf dem Knopf. */
  const kaufbarGeld = HK.kaufbareGeldUpgrades(stand);
  const ak = document.createElement('div');
  ak.className = 'karte';
  ak.innerHTML = '<button id="alleUpgradesKnopf" class="knopf gold gross"' + (kaufbarGeld.anzahl < 1 ? ' disabled' : '') + '>⚡ Alle Upgrades kaufen' + (kaufbarGeld.anzahl > 0 ? ' (' + kaufbarGeld.anzahl + ')' : '') + '</button>' +
    '<p class="erklaerung klein" style="margin:8px 0 0">Kauft alle freigeschalteten Geld-Upgrades, die du dir gerade leisten kannst – günstigste zuerst, damit dein Geld optimal verteilt wird.</p>';
  liste.appendChild(ak);
  const alleKnopfEl = ak.querySelector('#alleUpgradesKnopf');
  if (alleKnopfEl) alleKnopfEl.addEventListener('click', () => {
    const erg = HK.alleGeldUpgradesKaufen(stand);
    if (erg.anzahl > 0) {
      tonKauf();
      toast('⚡ ' + erg.anzahl + ' Upgrades gekauft für ' + FG(erg.gesamtPreis) + '!', true);
      sichern(); renderAlle();
    }
  });
  /* Fortschritts-Zähler (nur kaufbare Cash-Upgrades; Spezial-Meilensteine zählen nicht mit) */
  const z = HK.upgradesZaehler(stand);
  const ez = HK.engelUpgradesZaehler(stand);
  const lz2 = HK.leiterUpgradesZaehler(stand);
  const zk = document.createElement('div');
  zk.className = 'karte';
  zk.innerHTML = '<h3>🎯 Dein Sammel-Fortschritt</h3>' +
    '<p class="erklaerung" style="margin:0">Geld-Upgrades: <b style="color:var(--gold)">' + z.gekauft + ' von ' + z.gesamt + '</b> gekauft' +
    ' (je Betrieb 120 Gewinn- + 30 Tempo-Stufen, dazu ' + HK.globalUpgradesVon(stand).length + ' globale)' +
    ' · ✨ Engel-Upgrades: <b style="color:var(--gold)">' + ez.gekauft + ' von ' + ez.gesamt + '</b> (bei den Engeln 👼)' +
    ' · 🧑‍🌾 Leiter-Upgrades: <b style="color:var(--gold)">' + lz2.gekauft + ' von ' + lz2.gesamt + '</b> (bei den Leitern, dort gibt es auch die Leiter-Stufen bis ' + HK.LEITER_MAX_STUFE + ')' +
    ' · 🍀 Spezial-Meilensteine sind keine Upgrades – die findest du bei den Freischaltungen.</p>';
  liste.appendChild(zk);
  /* Globale Upgrades: Sammel-Zeile + nächste 5 offene.
     v4.5: Die offenen werden nach Schwelle sortiert gezeigt – so tauchen
     auch die neuen Upgrades mit eigenen Namen (Positionen 140–144, kleine
     Schwellen wie 750) rechtzeitig auf, statt hinter der langen
     prozeduralen Leiter zu verschwinden. */
  const gk = document.createElement('div');
  gk.className = 'karte';
  const gGekauft = stand.globalUpgrades.filter(Boolean).length;
  let gh = '<h3>🌍 Alle Betriebe <small style="color:var(--gedaempft)">(' + gGekauft + ' von ' + HK.globalUpgradesVon(stand).length + ' gekauft)</small></h3>';
  if (gGekauft > 0) gh += '<div class="karte-unter" style="padding:3px 0">✅ ' + gGekauft + ' globale Upgrades bereits gekauft</div>';
  const gOffen = naechsteOffene(stand.globalUpgrades, HK.globalUpgradesVon(stand).length)
    .sort((a, b) => HK.globalUpgradesVon(stand)[a].schwelle - HK.globalUpgradesVon(stand)[b].schwelle)
    .slice(0, 5);
  gk.innerHTML = gh;
  gOffen.forEach(j => {
    const g = HK.globalUpgradesVon(stand)[j];
    const frei = HK.globalUpgradeVerfuegbar(stand, j);
    const zeile = document.createElement('div');
    zeile.className = 'preis-zeile';
    zeile.innerHTML = '<div class="karte-haupt"><div class="karte-name" style="font-size:15px">' + esc(g.name) + '</div>' +
      '<div class="karte-unter">' + esc(HK.globalUpgradeText(g, stand)) + ' · frei bei ' + HK.formatZahl(g.schwelle) + ' Anlagen insgesamt (du hast ' + HK.formatZahl(HK.gesamtAnlagen(stand)) + ')</div></div>' +
      '<button class="knopf primaer" data-gupgrade="' + j + '"' + (!frei || HK.gzVergleich(stand.geld, HK.GZ(g.preis)) < 0 ? ' disabled' : '') + '>' + FG(g.preis) + '</button>';
    gk.appendChild(zeile);
  });
  const gRest = HK.globalUpgradesVon(stand).length - gGekauft - gOffen.length;
  if (gRest > 0) {
    const hint = document.createElement('div');
    hint.className = 'karte-unter';
    hint.style.padding = '6px 0 0';
    hint.textContent = '… und ' + gRest + ' weitere globale Upgrades folgen danach.';
    gk.appendChild(hint);
  }
  liste.appendChild(gk);
  /* Betriebs-Upgrades: je Leiter Sammel-Zeile + nächste 3 offene Stufen */
  HK.betriebeVon(stand).forEach((b, i) => {
    if (stand.betriebe[i].anlagen < 1) return;
    const karte = document.createElement('div');
    karte.className = 'karte';
    const bz = HK.betriebUpgradesZaehler(stand, i);
    let html = '<h3>' + b.icon + ' ' + esc(b.name) + ' <small style="color:var(--gedaempft)">(' + stand.betriebe[i].anlagen + ' Anlagen · ' + bz.gekauft + ' von ' + bz.gesamt + ' Upgrades)</small></h3>';
    const gGek = stand.upgrades[i].filter(Boolean).length;
    html += '<div class="karte-unter" style="font-weight:700;color:var(--text)">💰 Gewinn-Upgrades <span style="color:var(--gedaempft);font-weight:600">(✅ ' + gGek + ' von ' + HK.UPGRADE_SCHWELLEN.length + ')</span></div>';
    const gOffenB = naechsteOffene(stand.upgrades[i], 3);
    gOffenB.forEach(j => {
      const gekauft = false;
      const frei = HK.upgradeVerfuegbar(stand, i, j);
      const preis = HK.upgradePreis(i, j);
      html += '<div class="preis-zeile"><div class="karte-haupt"><div class="karte-name" style="font-size:15px">' + esc(HK.upgradeName(stand, i, j)) + '</div>' +
        '<div class="karte-unter">Ertrag ×' + HK.UPGRADE_FAKTOREN[j] + ' · frei bei ' + HK.formatZahl(HK.UPGRADE_SCHWELLEN[j]) + ' Anlagen</div></div>' +
        '<button class="knopf primaer" data-upgrade="' + i + ':' + j + '"' + (!frei || HK.gzVergleich(stand.geld, preis) < 0 ? ' disabled' : '') + '>' + FG(preis) + '</button></div>';
    });
    const gRestB = HK.UPGRADE_SCHWELLEN.length - gGek - gOffenB.length;
    if (gRestB > 0) html += '<div class="karte-unter" style="padding-top:4px">… und ' + gRestB + ' weitere Gewinn-Stufen folgen danach.</div>';
    const tGek = stand.tempoUpgrades[i].filter(Boolean).length;
    html += '<div class="karte-unter" style="font-weight:700;color:var(--text);margin-top:10px">⚡ Tempo-Upgrades <span style="color:var(--gedaempft);font-weight:600">(✅ ' + tGek + ' von ' + HK.TEMPO_UPGRADE_SCHWELLEN.length + ')</span></div>';
    const tOffenB = naechsteOffene(stand.tempoUpgrades[i], 3);
    tOffenB.forEach(j => {
      const frei = HK.tempoUpgradeVerfuegbar(stand, i, j);
      const preis = HK.tempoUpgradePreis(i, j);
      html += '<div class="preis-zeile"><div class="karte-haupt"><div class="karte-name" style="font-size:15px">' + esc(HK.tempoUpgradeName(stand, i, j)) + '</div>' +
        '<div class="karte-unter">Tempo ×2 · frei bei ' + HK.formatZahl(HK.TEMPO_UPGRADE_SCHWELLEN[j]) + ' Anlagen</div></div>' +
        '<button class="knopf primaer" data-tupgrade="' + i + ':' + j + '"' + (!frei || HK.gzVergleich(stand.geld, preis) < 0 ? ' disabled' : '') + '>' + FG(preis) + '</button></div>';
    });
    const tRestB = HK.TEMPO_UPGRADE_SCHWELLEN.length - tGek - tOffenB.length;
    if (tRestB > 0) html += '<div class="karte-unter" style="padding-top:4px">… und ' + tRestB + ' weitere Tempo-Stufen folgen danach.</div>';
    karte.innerHTML = html;
    liste.appendChild(karte);
  });
  liste.querySelectorAll('[data-upgrade]').forEach(el => {
    el.addEventListener('click', () => {
      const [i, j] = el.getAttribute('data-upgrade').split(':').map(Number);
      if (HK.upgradeKaufen(stand, i, j)) { tonKauf(); toast('⬆️ Upgrade gekauft: Ertrag ×' + HK.UPGRADE_FAKTOREN[j] + '!'); sichern(); renderAlle(); }
    });
  });
  liste.querySelectorAll('[data-tupgrade]').forEach(el => {
    el.addEventListener('click', () => {
      const [i, j] = el.getAttribute('data-tupgrade').split(':').map(Number);
      if (HK.tempoUpgradeKaufen(stand, i, j)) { tonKauf(); toast('⚡ Tempo-Upgrade gekauft: doppelt so schnell!'); sichern(); renderAlle(); }
    });
  });
  liste.querySelectorAll('[data-gupgrade]').forEach(el => {
    el.addEventListener('click', () => {
      const j = Number(el.getAttribute('data-gupgrade'));
      if (HK.globalUpgradeKaufen(stand, j)) { tonKauf(); toast('🌍 Globales Upgrade: ' + HK.globalUpgradeText(HK.globalUpgradesVon(stand)[j], stand) + '!'); sichern(); renderAlle(); }
    });
  });
}

/* ---------- Rendern: 👑 Gold-Status (v4.6) ----------
   Karte oben in der Freischaltungen-Ansicht: aktueller Rang, dauerhafter
   Bonus, Fortschrittsbalken zum nächsten Rang und die ganze Rang-Leiter.
   Der Rang folgt aus dem Lebenszeit-Verdienst und bleibt bei Hof-
   Übergaben erhalten; der Gold-Rang ist golden hervorgehoben. */
function renderGoldStatus() {
  const box = $('goldStatusListe');
  if (!box || !stand) return;
  const gs = HK.goldStatus(root);
  let html = '<div class="karte gold-status-karte' + (gs.rang && gs.rang.name === 'Gold' ? ' ist-gold' : '') + '"><h3>👑 Gold-Status <small style="color:var(--gedaempft)">(dauerhafter Gewinn-Bonus – bleibt bei Übergaben erhalten)</small></h3>';
  if (gs.rang) {
    html += '<div class="gold-status-aktuell"><span class="gold-status-icon">' + gs.rang.icon + '</span><div><div class="gold-status-name">' + esc(gs.rang.name) + '</div>' +
      '<div class="karte-unter">Dauerhaft <b style="color:var(--gold)">+' + Math.round(gs.bonus * 100) + ' % Gewinn</b> auf alle Erträge · Verdienst aller Zeiten (Erde + Mond zusammen): ' + FG(HK.goldVerdienstGesamt(root)) + '</div></div></div>';
  } else {
    html += '<p class="erklaerung" style="margin-bottom:4px">Du hast noch keinen Rang. Dein Verdienst aller Zeiten zählt: aktuell ' + FG(HK.goldVerdienstGesamt(root)) + ' – bei ' + FG(HK.GOLD_STATUS[0].schwelle) + ' gibt es 🥉 <b>Bronze</b> und dauerhaft +10 % Gewinn auf alles.</p>';
  }
  if (gs.naechster) {
    html += '<div class="karte-unter" style="margin-top:6px">Nächster Rang: ' + gs.naechster.icon + ' <b>' + esc(gs.naechster.name) + '</b> (dauerhaft +' + Math.round(gs.naechster.bonus * 100) + ' %) bei ' + FG(gs.naechster.schwelle) + ' – noch ' + FG(HK.gzMinus(HK.GZ(gs.naechster.schwelle), HK.goldVerdienstGesamt(root))) + ' fehlen</div>' +
      '<div class="fortschritt-mini gold-balken"><div style="width:' + Math.round(gs.fortschritt * 100) + '%"></div></div>';
  } else {
    html += '<div class="karte-unter" style="margin-top:6px">🌟 Höchster Rang erreicht – du bist eine <b>Legende</b>!</div>';
  }
  html += '<div class="gold-status-leiter">';
  HK.GOLD_STATUS.forEach((r, ri) => {
    const erreicht = gs.index >= ri;
    html += '<div class="gold-status-stufe' + (erreicht ? ' erreicht' : '') + (r.name === 'Gold' ? ' stufe-gold' : '') + '">' + r.icon + ' <b>' + esc(r.name) + '</b><br><small>+' + Math.round(r.bonus * 100) + ' % · ab ' + FG(r.schwelle) + '</small></div>';
  });
  html += '</div></div>';
  box.innerHTML = html;
}

/* ---------- Rendern: Freischaltungen ---------- */
function renderFreischaltungen() {
  renderGoldStatus();
  const liste = $('freischaltungenListe');
  liste.innerHTML = '';
  HK.betriebeVon(stand).forEach((b, i) => {
    if (stand.betriebe[i].anlagen < 1 && !HK.betriebSichtbar(stand, i)) return;
    const anlagen = stand.betriebe[i].anlagen;
    const karte = document.createElement('div');
    karte.className = 'karte';
    let html = '<h3>' + b.icon + ' ' + esc(b.name) + ' <small style="color:var(--gedaempft)">(' + anlagen + ' Anlagen · Tempo ×' + HK.formatZahl(HK.tempoFaktor(stand, i)) + ' · Gewinn ×' + HK.formatZahl(HK.gewinnFaktor(stand, i)) + ')</small></h3>';
    HK.MEILENSTEINE.forEach(m => {
      const erreicht = anlagen >= m;
      const art = HK.meilensteinArt(m);
      html += '<div class="karte-unter" style="padding:3px 0">' + (erreicht ? '✅' : '🔒') + ' <b>' + m + ' Anlagen</b> – ' + (art === 'gewinn' ? '💰 Gewinn ×2' : '⚡ Tempo ×2') +
        (erreicht ? '' : ' <span style="color:var(--gold)">(noch ' + (m - anlagen) + ' Anlagen)</span>') + '</div>';
    });
    karte.innerHTML = html;
    liste.appendChild(karte);
  });
  /* ---------- Spezial-Meilensteine ---------- */
  const gesamt = HK.gesamtAnlagen(stand);
  const sk = document.createElement('div');
  sk.className = 'karte';
  let sh = '<h3>🍀 Spezial-Meilensteine</h3>' +
    '<p class="erklaerung">Schräge Zahlen, fette Belohnungen! Diese Ziele gelten zusätzlich zu den normalen Meilensteinen – pro Betrieb und für deinen ganzen Hof.</p>' +
    '<h3 style="font-size:15px;margin-top:10px">🌍 Für alle Betriebe (du hast ' + HK.formatZahl(gesamt) + ' Anlagen insgesamt)</h3>';
  HK.GLOBAL_SPEZIAL.forEach(sm => {
    const erreicht = gesamt >= sm.schwelle;
    sh += '<div class="karte-unter" style="padding:3px 0">' + (erreicht ? '✅' : '🍀') + ' <b>' + HK.formatZahl(sm.schwelle) + ' Anlagen insgesamt</b> – ' +
      (sm.tempo > 1 ? 'alle Gewinne ×' + sm.gewinn + ' & alle Tempos ×' + sm.tempo : 'alle Gewinne ×' + sm.gewinn) +
      (erreicht ? '' : ' <span style="color:var(--gold)">(' + HK.formatZahl(gesamt) + ' / ' + HK.formatZahl(sm.schwelle) + ')</span>') + '</div>';
  });
  HK.betriebeVon(stand).forEach((b, i) => {
    const anlagen = stand.betriebe[i].anlagen;
    if (anlagen < 1 && !HK.betriebSichtbar(stand, i)) return;
    sh += '<h3 style="font-size:15px;margin-top:10px">' + b.icon + ' ' + esc(b.name) + ' <small style="color:var(--gedaempft)">(' + anlagen + ' Anlagen)</small></h3>';
    HK.SPEZIAL_MEILENSTEINE.forEach(sm => {
      const erreicht = anlagen >= sm.schwelle;
      sh += '<div class="karte-unter" style="padding:3px 0">' + (erreicht ? '✅' : '🍀') + ' <b>' + HK.formatZahl(sm.schwelle) + ' Anlagen</b> – ' + sm.name.replace(/!$/, '') + ': ' + belohnungText(sm) +
        (erreicht ? '' : ' <span style="color:var(--gold)">(' + anlagen + ' / ' + HK.formatZahl(sm.schwelle) + ')</span>') + '</div>';
    });
  });
  sk.innerHTML = sh;
  liste.appendChild(sk);
  renderErfolge();
}

/* ---------- Rendern: Erfolge (v4.5) ----------
   Eigener Bereich oben in der Freischaltungen-Ansicht: Fortschritts-Zähler
   und alle 20 Erfolge mit Beschreibung, Belohnung und Fortschritt.
   Freigeschaltete Erfolge haben einen Abhol-Knopf – die Belohnung gibt es
   erst beim Abholen. Erfolge bleiben bei Hof-Übergaben erhalten. */
function renderErfolge() {
  const box = $('erfolgeListe');
  if (!box || !stand) return;
  const z = HK.erfolgeZaehler(root);
  let html = '<div class="karte erfolge-karte"><h3>🏅 Erfolge <small style="color:var(--gedaempft)">(' + z.freigeschaltet + ' von ' + z.gesamt + ' freigeschaltet · ' + z.abgeholt + ' Belohnungen abgeholt)</small></h3>' +
    '<p class="erklaerung" style="margin-bottom:4px">Erfolge schalten sich von allein frei, wenn du ihre Bedingung erfüllst. Die Belohnung holst du dir mit dem goldenen Knopf ab – sie bleibt dir auch nach einer Hof-Übergabe erhalten.</p>';
  HK.ERFOLGE.forEach(e => {
    const st = HK.erfolgStatus(root, e.id);
    const ew = HK.weltStand(root, e.welt === 'mond' ? 'mond' : 'erde');
    let ist = 0;
    try { ist = ew ? Math.min(e.aktuell(ew, root) || 0, e.ziel) : 0; } catch (err) { ist = 0; }
    html += '<div class="preis-zeile"><div class="karte-haupt"><div class="karte-name" style="font-size:15px">' + e.icon + ' ' + esc(e.name) + '</div>' +
      '<div class="karte-unter">' + esc(e.text) + ' · Belohnung: <b style="color:var(--gold)">' + esc(HK.erfolgBelohnungText(e, e.welt)) + '</b>' +
      (st ? '' : ' · Fortschritt: ' + HK.formatZahl(ist) + ' / ' + HK.formatZahl(e.ziel)) + '</div></div>' +
      (st === 'abgeholt'
        ? '<div class="status-ok">✅ Abgeholt</div>'
        : st === 'frei'
          ? '<button class="knopf gold" data-erfolg="' + e.id + '">🎁 Abholen</button>'
          : '<div class="status-gesperrt">🔒</div>') + '</div>';
  });
  html += '</div>';
  box.innerHTML = html;
  box.querySelectorAll('[data-erfolg]').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-erfolg');
      const def = HK.erfolgDef(id);
      const b = HK.erfolgAbholen(root, id);
      if (b) {
        tonEngel();
        toast('🏅 Erfolg „' + (def ? def.name : id) + '": Belohnung ' + (b.geld ? HK.formatGeld(b.geld, def && def.welt === 'mond' ? { welt: 'mond' } : stand) : '+' + b.engel + (def && def.welt === 'mond' ? ' ⭐' : ' 👼')) + ' abgeholt!', true);
        sichern(); renderAlle();
      }
    });
  });
}

/* ---------- Rendern: Engel (je Welt: Hof-Engel 👼 / Sternen-Engel ⭐) ---------- */
function renderEngel() {
  const el = $('engelInhalt');
  const info = HK.weltInfo(stand);
  const titel = $('engelTitel');
  if (titel) titel.textContent = info.engelIcon + ' ' + info.engelName;
  const neue = HK.engelFuerUebergabe(stand);
  const satzJetzt = Math.round(HK.engelBonusPro(stand) * 100);
  const stufeJetzt = Math.round(HK.engelSatzStufe(stand) * 100);
  const wirkungJetzt = Math.round(HK.engelWirkungGeld(stand) * 100);
  /* Bonus-Anzeige immer über formatProzent – nie e+-Schreibweise. */
  const bonusJetztText = bonusText(stand);
  const bonusDanachText = HK.formatProzent(HK.gzMalZahl(HK.gzMalZahl(HK.engelWirksamAnzahl(HK.gzPlus(stand.engel, neue)), HK.engelBonusPro(stand)), 100));
  /* Nächster Engel bei Runden-Verdienst ((neue+1)/100)² × Nenner (GZ-Rechnung). */
  const naechsterBei = HK.gzMal(HK.gzPow(HK.gzDurchZahl(HK.gzPlus(neue, HK.GZ(1)), 100), 2), HK.GZ(HK.engelNennerVon(stand)));
  const fortschritt = Math.min(1, HK.gzZuZahl(HK.gzDurch(stand.lebenszeitRunde, naechsterBei)));
  const keineNeuen = HK.gzVergleich(neue, HK.GZ(1)) < 0;
  el.innerHTML =
    '<div class="karte"><div class="engel-gross"><div class="zahl">' + HK.formatZahl(stand.engel) + '</div>' +
    '<div class="label">Aktive ' + info.engelName + ' · Bonus: <b style="color:var(--gold)">+' + bonusJetztText + '</b> auf alle Erträge</div></div>' +
    '<p class="erklaerung">Jeder aktive ' + info.engelNameSingular + ' gibt für immer +' + satzJetzt + ' % auf alle Erträge' +
    ' (Engel-Satz +' + stufeJetzt + ' %' + (wirkungJetzt > 0 ? ' plus +' + wirkungJetzt + ' % Engel-Wirkung aus Geld-Upgrades' : '') + '). ' +
    info.engelName + ' bekommst du, wenn du ' + (stand.welt === 'mond' ? 'deinen Mond-Hof' : 'deinen Hof') + ' übergibst und neu anfängst – die Engel bleiben dir dabei erhalten.</p>' +
    (HK.gzVergleich(stand.engel, HK.GZ(HK.ENGEL_SOFT_CAP)) > 0 ? '<p class="erklaerung">⚖️ <b>Balance-Regel:</b> Bis 1.000 Engel zählt jeder Engel voll. Darüber wächst der Bonus langsamer, damit die Zahlen nicht explodieren – aktuell wirken <b>' + HK.formatZahl(HK.engelWirksam(stand)) + ' Engel</b> voll auf deinen Bonus. <b>Neu in Version 5.0:</b> Die Kurve ist oben deutlich großzügiger als früher – deine Engel bringen auch bei riesigen Beständen wieder spürbar mehr, und sie steigen bei jeder Übergabe weiter. <b>Alle deine Engel und Käufe bleiben erhalten</b>, es geht nichts verloren.</p>' : '') +
    (HK.gzIstPositiv(stand.engelAusgegeben) ? '<p class="erklaerung">Ausgegeben für Engel-Upgrades: <b>' + HK.formatZahl(stand.engelAusgegeben) + ' Engel</b> (diese geben keinen Bonus mehr).</p>' : '') +
    '<h3>' + (stand.welt === 'mond' ? '🛸 Mond-Hof übergeben' : '🏠 Hof übergeben') + '</h3>' +
    '<p class="erklaerung">Eine Übergabe brächte dir jetzt: <b style="color:var(--gold)">' + HK.formatZahl(neue) + ' neue Engel</b> (danach Bonus +' + bonusDanachText + ').</p>' +
    '<div class="fortschritt-mini"><div style="width:' + Math.round(fortschritt * 100) + '%"></div></div>' +
    '<p class="erklaerung klein">Verdienst in dieser Runde: ' + FG(stand.lebenszeitRunde) + ' · nächster Engel bei ' + FG(naechsterBei) + '</p>' +
    '<button id="uebergabeKnopf" class="knopf gold gross"' + (keineNeuen ? ' disabled' : '') + '>' +
      (keineNeuen ? 'Noch kein neuer Engel möglich' : (uebergabeBestaetigt ? '⚠️ Wirklich übergeben? Erneut tippen!' : info.engelIcon + ' ' + (stand.welt === 'mond' ? 'Mond-Hof' : 'Hof') + ' übergeben & ' + HK.formatZahl(neue) + ' Engel holen')) + '</button>' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px">' +
    '<div><h3 style="font-size:14px">Wird zurückgesetzt</h3><ul class="liste-plain"><li>Geld</li><li>Betriebe &amp; Anlagen</li><li>Leiter (inkl. Stufen &amp; Leiter-Upgrades)</li><li>Upgrades (Betrieb &amp; global)</li></ul></div>' +
    '<div><h3 style="font-size:14px">Bleibt für immer</h3><ul class="liste-plain"><li>Alle ' + info.engelName + ' ' + info.engelIcon + '</li><li>Engel-Upgrades ✨</li><li>Dein Gold-Status 👑</li><li>Deine Erfolge 🏅</li><li>Deine Statistik</li><li>Deine Einstellungen</li></ul></div></div></div>';
  /* ---------- Engel-Upgrades (Sammel-Zeile + nächste 8 offene) ---------- */
  const ez = HK.engelUpgradesZaehler(stand);
  const ek = document.createElement('div');
  ek.className = 'karte';
  let eh = '<h3>✨ Engel-Upgrades <small style="color:var(--gedaempft)">(' + ez.gekauft + ' von ' + ez.gesamt + ')</small></h3>' +
    '<p class="erklaerung">Diese Upgrades bezahlst du mit ' + info.engelName + ' statt mit Geld. Sie bleiben bei jeder Übergabe erhalten. ' +
    '<b>Achtung:</b> Ausgegebene Engel geben keinen Bonus mehr – überlege dir gut, wofür du sie einsetzt!</p>' +
    '<p class="erklaerung">Aktive Engel: <b style="color:var(--gold)">' + HK.formatZahl(stand.engel) + ' (+' + bonusJetztText + ')</b> · Ausgegeben: <b>' + HK.formatZahl(stand.engelAusgegeben) + '</b></p>';
  const kaufbarEngel = HK.kaufbareEngelUpgrades(stand);
  eh += '<button id="alleEngelUpgradesKnopf" class="knopf gold gross"' + (kaufbarEngel.anzahl < 1 ? ' disabled' : '') + '>⚡ Alle Engel-Upgrades kaufen' + (kaufbarEngel.anzahl > 0 ? ' (' + kaufbarEngel.anzahl + ')' : '') + '</button>' +
    '<p class="erklaerung klein" style="margin:8px 0 4px">Kauft alle Engel-Upgrades, die du dir gerade leisten kannst – günstigste zuerst. Vorher siehst du noch die Gesamtkosten und kannst abbrechen.</p>';
  if (ez.gekauft > 0) eh += '<div class="karte-unter" style="padding:3px 0">✅ ' + ez.gekauft + ' Engel-Upgrades bereits gekauft</div>';
  const offeneEngel = HK.engelUpgradesVon(stand).filter(eu => !HK.engelUpgradeGekauft(stand, eu.id));
  offeneEngel.slice(0, 8).forEach(eu => {
    const kaufbar = HK.engelUpgradeKaufbar(stand, eu.id);
    eh += '<div class="preis-zeile"><div class="karte-haupt"><div class="karte-name" style="font-size:15px">' + eu.icon + ' ' + esc(eu.name) + '</div>' +
      '<div class="karte-unter">' + esc(eu.text) + '</div></div>' +
      '<button class="knopf gold" data-engelupgrade="' + eu.id + '"' + (!kaufbar ? ' disabled' : '') + '>' + HK.formatZahl(eu.preis) + ' ' + info.engelIcon + '</button></div>';
  });
  if (offeneEngel.length > 8) eh += '<div class="karte-unter" style="padding-top:4px">… und ' + (offeneEngel.length - 8) + ' weitere Engel-Upgrades folgen danach.</div>';
  ek.innerHTML = eh;
  el.appendChild(ek);
  const alleEngelKnopfEl = ek.querySelector('#alleEngelUpgradesKnopf');
  if (alleEngelKnopfEl) alleEngelKnopfEl.addEventListener('click', () => {
    const info2 = HK.kaufbareEngelUpgrades(stand);
    if (info2.anzahl < 1) return;
    $('engelAlleText').innerHTML = 'Du kaufst <b>' + info2.anzahl + ' Engel-Upgrades</b> für insgesamt <b>' + HK.formatZahl(info2.gesamtPreis) + ' ' + info.engelIcon + '</b> (günstigste zuerst).' +
      '<br><br><b>Achtung:</b> Ausgegebene Engel geben keinen Bonus mehr – dein Engel-Bonus sinkt entsprechend.';
    $('engelAlleDialog').classList.remove('versteckt');
  });
  ek.querySelectorAll('[data-engelupgrade]').forEach(knopfEl => {
    knopfEl.addEventListener('click', () => {
      const id = knopfEl.getAttribute('data-engelupgrade');
      const eu = HK.engelUpgradeVon(stand, id);
      if (HK.engelUpgradeKaufen(stand, id)) {
        tonEngel(); toast('✨ Engel-Upgrade gekauft: ' + eu.name + '!');
        sichern(); renderAlle();
      }
    });
  });
  const knopf = $('uebergabeKnopf');
  if (knopf) knopf.addEventListener('click', () => {
    if (!uebergabeBestaetigt) { uebergabeBestaetigt = true; renderEngel(); return; }
    uebergabeBestaetigt = false;
    backupAnlegen();
    const n = HK.uebergabe(stand);
    if (HK.gzIstPositiv(n)) { tonEngel(); toast(info.engelIcon + ' ' + HK.formatZahl(n) + ' ' + info.engelName + ' geholt! Bonus jetzt +' + bonusText(stand)); }
    spezialInit();
    sichern(); renderAlle();
  });
}

/* ---------- Rendern: Statistik ---------- */
function renderStatistik() {
  const s = stand.statistik;
  const stunden = Math.floor(s.spielzeitSek / 3600), minuten = Math.floor((s.spielzeitSek % 3600) / 60);
  $('statistikInhalt').innerHTML =
    '<div class="karte"><div class="stat-gitter">' +
    '<div class="stat-punkt"><div class="wert">' + FG(HK.goldVerdienstGesamt(root)) + '</div><div class="name">Verdienst aller Zeiten</div></div>' +
    '<div class="stat-punkt"><div class="wert">' + HK.formatZahl(HK.gesamtAnlagen(stand)) + '</div><div class="name">Anlagen insgesamt</div></div>' +
    '<div class="stat-punkt"><div class="wert">' + HK.formatZahl(s.zyklen) + '</div><div class="name">Zyklen abgeschlossen</div></div>' +
    '<div class="stat-punkt"><div class="wert">' + HK.formatZahl(s.kaeufe) + '</div><div class="name">Anlagen gekauft</div></div>' +
    '<div class="stat-punkt"><div class="wert">' + HK.formatZahl(stand.engelGesamtVerdient) + '</div><div class="name">Engel insgesamt geholt</div></div>' +
    '<div class="stat-punkt"><div class="wert">' + stand.uebergaben + '</div><div class="name">' + (stand.welt === 'mond' ? 'Mond-Übergaben' : 'Hof-Übergaben') + '</div></div>' +
    (function () { const andere = stand.welt === 'erde' ? HK.mondVon(root) : HK.erdeVon(root); return andere ? '<div class="stat-punkt"><div class="wert">' + HK.formatGeld(andere.lebenszeitGesamt, andere) + '</div><div class="name">Verdienst ' + (andere.welt === 'mond' ? 'auf dem Mond 🌕' : 'auf der Erde 🌍') + '</div></div>' : ''; })() +
    '<div class="stat-punkt"><div class="wert">' + stunden + ' Std. ' + minuten + ' Min.</div><div class="name">Spielzeit</div></div>' +
    '<div class="stat-punkt"><div class="wert">' + FG(stand.lebenszeitRunde) + '</div><div class="name">Verdienst dieser Runde</div></div>' +
    '<div class="stat-punkt"><div class="wert">' + (HK.goldStatus(root).rang ? HK.goldStatus(root).rang.icon + ' ' + esc(HK.goldStatus(root).rang.name) : '–') + '</div><div class="name">👑 Gold-Status' + (HK.goldStatus(root).rang ? ' (+' + Math.round(HK.goldStatus(root).bonus * 100) + ' % Gewinn)' : '') + '</div></div>' +
    '</div></div>';
  $('soundSchalter').checked = root.einstellungen.sound;
  const as = $('animationenSchalter');
  if (as) as.checked = root.einstellungen.animationen !== false;
}

/* ---------- Gesamt-Render ---------- */
function renderAlle() {
  renderKopf(true);
  if (ansicht === 'betriebe') renderBetriebe();
  else if (ansicht === 'leiter') renderLeiter();
  else if (ansicht === 'upgrades') renderUpgrades();
  else if (ansicht === 'freischaltungen') renderFreischaltungen();
  else if (ansicht === 'engel') renderEngel();
  else if (ansicht === 'statistik') renderStatistik();
}
/* Animierter Geldzähler: läuft dem echten Stand weich hinterher,
   bei Struktur-Rendern (renderAlle) wird sofort exakt gesetzt. */
let geldAnzeigeWert = null;
function renderKopf(sofort) {
  if (sofort || geldAnzeigeWert === null) {
    geldAnzeigeWert = stand.geld;
  } else {
    const diff = HK.gzMinus(stand.geld, geldAnzeigeWert);
    const schwelleRel = HK.gzMalZahl(HK.gzAbs(stand.geld), 0.002);
    const schwelle = HK.gzVergleich(schwelleRel, HK.GZ(1)) < 0 ? HK.GZ(1) : schwelleRel; /* wie v4.8: mindestens 1 (kleine Sprünge sofort anzeigen) */
    geldAnzeigeWert = HK.gzVergleich(HK.gzAbs(diff), schwelle) <= 0 ? stand.geld : HK.gzPlus(geldAnzeigeWert, HK.gzMalZahl(diff, 0.3));
  }
  $('geldAnzeige').textContent = FG(geldAnzeigeWert);
  const info = HK.weltInfo(stand);
  const gl = $('geldLabel');
  if (gl) gl.textContent = info.geldLabel;
  const ei = $('engelChipIcon');
  if (ei) ei.textContent = info.engelIcon;
  const en = $('engelChipName');
  if (en) en.textContent = info.engelName;
  $('engelAnzahl').textContent = HK.formatZahl(stand.engel);
  $('engelBonus').textContent = '+' + bonusText(stand) + ' Ertrag';
  /* 👑 Gold-Status-Zeile im Kopf (v4.6): aktueller Rang + Bonus,
     der Gold-Rang wird golden hervorgehoben. */
  const gz = $('goldStatusZeile');
  if (gz) {
    const gs = HK.goldStatus(root);
    gz.classList.toggle('gold-rang', !!(gs.rang && gs.rang.name === 'Gold'));
    gz.innerHTML = gs.rang
      ? gs.rang.icon + ' <b>Gold-Status: ' + esc(gs.rang.name) + '</b> · dauerhaft <b>+' + Math.round(gs.bonus * 100) + ' % Gewinn</b> auf alles'
      : '👑 Gold-Status: noch kein Rang – <b>Bronze</b> ab ' + FG(HK.GOLD_STATUS[0].schwelle) + ' Verdienst aller Zeiten';
  }
}

/* Schwebende „+€“-Partikel an der Geld-Box, wenn ein Zyklus Geld bringt. */
let letzterPartikel = 0;
function geldPartikel(betrag) {
  if (!root || root.einstellungen.animationen === false) return;
  const jetzt = Date.now();
  if (jetzt - letzterPartikel < 900) return;
  letzterPartikel = jetzt;
  const box = document.querySelector('.geld-box');
  if (!box) return;
  const p = document.createElement('span');
  p.className = 'geld-partikel';
  p.textContent = '+' + FG(betrag);
  p.style.left = (30 + Math.random() * 40) + '%';
  box.appendChild(p);
  setTimeout(() => p.remove(), 1200);
}

/* ---------- Tick ---------- */
let letzterTick = Date.now();
let speicherTimer = 0;
let hausTimer = 0;
/* Hausaufgaben im Tick (v4.5): Erfolge prüfen (billige Rechenbedingungen,
   läuft jeden Tick) und – gedrosselt alle ~5 Sek. – den Berliner Spieltag
   merken. Neu freigeschaltete Erfolge werden mit Feier-Toast gemeldet. */
function erfolgeTick() {
  const neu = HK.erfolgePruefen(root);
  if (neu.length) {
    neu.forEach(e => {
      tonEngel();
      toast('🏅 Erfolg freigeschaltet: ' + e.name + '! Belohnung bei „Frei“ abholen 🎁', true);
    });
    if (ansicht === 'freischaltungen') renderFreischaltungen();
    sichern();
  }
}
/* 👑 Gold-Status im Tick (v4.6): Rang-Aufstieg mit Feier-Toast melden.
   letzterGoldIndex wird beim Start auf den aktuellen Rang gesetzt (kein
   Toast für längst erreichte Ränge); sinkt der Index (z. B. nach einem
   kompletten Neustart), wird er still neu gesetzt. */
let letzterGoldIndex = null;
function goldStatusTick() {
  const gs = HK.goldStatus(root);
  if (letzterGoldIndex === null) { letzterGoldIndex = gs.index; return; }
  if (gs.index < letzterGoldIndex) { letzterGoldIndex = gs.index; return; }
  if (gs.index > letzterGoldIndex && gs.rang) {
    letzterGoldIndex = gs.index;
    tonEngel();
    toast('👑 Gold-Status aufgestiegen: Du bist jetzt ' + gs.rang.icon + ' ' + gs.rang.name + '! Dauerhaft +' + Math.round(gs.bonus * 100) + ' % Gewinn auf alles 🎉', true);
    if (ansicht === 'freischaltungen') renderFreischaltungen();
    sichern();
  }
  /* v5.0: Mond-Hof wird mit der Legende frei – einmalig melden. */
  if (!HK.mondVon(root) && HK.mondFrei(root) && HK.mondFreischalten(root)) {
    weltWechslerAktualisieren();
    tonEngel();
    toast('🚀 Der Mond-Hof ist freigeschaltet! Tippe oben auf 🌕 Mond, um deine zweite Welt zu starten.', true);
    sichern();
  }
}
function tick(sofort) {
  const jetzt = Date.now();
  /* Fällige Zyklen ohne Leiter vorher merken (für den Münz-Ton). */
  let muenzFaellig = false;
  HK.betriebeVon(stand).forEach((_, i) => {
    const b = stand.betriebe[i];
    if (!stand.leiter[i] && b.zyklusStart !== null && jetzt - b.zyklusStart >= HK.dauerSekunden(stand, i) * 1000) muenzFaellig = true;
  });
  const erg = HK.abrechnen(stand, jetzt, false);
  const andereWelt = stand.welt === 'erde' ? HK.mondVon(root) : HK.erdeVon(root);
  if (andereWelt) HK.abrechnen(andereWelt, jetzt, false); /* Hintergrund-Produktion der anderen Welt */
  if (HK.gzIstPositiv(erg.verdienst)) {
    const g = $('geldAnzeige');
    g.classList.remove('puls'); void g.offsetWidth; g.classList.add('puls');
    geldPartikel(erg.verdienst);
    if (muenzFaellig && jetzt - letzterTon > 1500) { tonMuenze(); letzterTon = jetzt; }
    if (ansicht === 'betriebe') renderBetriebeStrukturPruefen();
  }
  stand.statistik.spielzeitSek += (jetzt - letzterTick) / 1000;
  letzterTick = jetzt;
  renderKopf(false);
  if (ansicht === 'betriebe') { balkenAktualisieren(jetzt); tagesbonusTick(); }
  erfolgeTick();
  goldStatusTick();
  hausTimer += 1;
  if (hausTimer >= 50) { hausTimer = 0; HK.spieltagMerken(root, jetzt); }
  speicherTimer += 1;
  if (speicherTimer >= 50 || sofort) { speicherTimer = 0; sichern(); }
}

/* Wenn ein Betrieb neu entdeckt wurde oder Anlagen-Zahl sich änderte: Karten neu aufbauen. */
let letzteStruktur = '';
function renderBetriebeStrukturPruefen() {
  const sig = stand.betriebe.map(b => b.anlagen).join(',') + '|' + stand.leiter.join(',');
  if (sig !== letzteStruktur) { letzteStruktur = sig; renderBetriebe(); spezialPruefen(); }
}
function balkenAktualisieren(jetzt) {
  HK.betriebeVon(stand).forEach((_, i) => {
    const ref = kartenRefs[i];
    if (!ref) return;
    const anlagen = stand.betriebe[i].anlagen;
    const f = anlagen >= 1 ? HK.zyklusFortschritt(stand, i, jetzt) : null;
    if (anlagen < 1) {
      ref.balken.style.width = '0%';
      /* Kein return: Preis- und Max-Beschriftung unten laufen auch bei 0 Anlagen. */
    } else if (f === null) {
      ref.balken.style.width = '0%';
      ref.balkentext.textContent = stand.leiter[i] ? 'Läuft …' : 'Tippen zum Starten';
    } else {
      ref.balken.style.width = Math.round(f * 1000) / 10 + '%';
      const restSek = HK.dauerSekunden(stand, i) * (1 - f);
      ref.balkentext.textContent = Math.round(f * 100) + ' % · ' + FG(HK.ertragProZyklus(stand, i)) + ' · noch ' + HK.formatDauer(Math.max(0, restSek));
    }
    if (anlagen >= HK.MAX_ANLAGEN) {
      ref.preisEl.textContent = 'Max. erreicht';
      ref.kaufKnopf.disabled = true;
    } else if (stand.kaufMenge === 'max') {
      const info = HK.maxKaufInfo(stand, i);
      if (ref.mengeEl) ref.mengeEl.textContent = 'Max (' + info.menge + ')';
      ref.preisEl.textContent = info.menge > 0 ? ' · ' + FG(info.preis) : '';
      ref.kaufKnopf.disabled = info.menge < 1;
    } else {
      const preis = HK.kaufPreis(i, anlagen, stand.kaufMenge);
      ref.preisEl.textContent = FG(preis);
      ref.kaufKnopf.disabled = HK.gzVergleich(stand.geld, preis) < 0;
    }
    if (ref.anlagenEl.textContent !== String(anlagen)) ref.anlagenEl.textContent = anlagen;
  });
}

/* ---------- Navigation ---------- */
document.querySelectorAll('.nav-knopf').forEach(k => {
  k.addEventListener('click', () => {
    ansicht = k.getAttribute('data-ansicht');
    document.querySelectorAll('.nav-knopf').forEach(x => x.classList.toggle('aktiv', x === k));
    document.querySelectorAll('.ansicht').forEach(x => x.classList.toggle('aktiv', x.id === 'ansicht-' + ansicht));
    uebergabeBestaetigt = false;
    const engelDialog = $('engelAlleDialog');
    if (engelDialog) engelDialog.classList.add('versteckt');
    renderAlle();
  });
});
document.querySelectorAll('.menge-knopf').forEach(k => {
  k.addEventListener('click', () => {
    const mv = k.getAttribute('data-menge');
    stand.kaufMenge = mv === 'max' ? 'max' : Number(mv);
    document.querySelectorAll('.menge-knopf').forEach(x => x.classList.toggle('aktiv', x === k));
    sichern(); renderBetriebe(); balkenAktualisieren(Date.now());
  });
});

/* ---------- Statistik-Knöpfe ---------- */
$('soundSchalter').addEventListener('change', e => { root.einstellungen.sound = e.target.checked; sichern(); if (e.target.checked) tonKauf(); });
const animationenSchalterEl = $('animationenSchalter');
if (animationenSchalterEl) animationenSchalterEl.addEventListener('change', e => {
  root.einstellungen.animationen = e.target.checked;
  document.body.classList.toggle('ohne-animationen', !e.target.checked);
  sichern();
});
$('exportKnopf').addEventListener('click', () => {
  sichern();
  $('exportFeld').value = JSON.stringify(root);
  $('exportFeld').select();
  toast('📤 Spielstand exportiert – Text kopieren & aufbewahren');
});
$('importKnopf').addEventListener('click', () => {
  const text = $('exportFeld').value.trim();
  if (!text) { toast('Bitte zuerst einen Spielstand einfügen'); return; }
  try {
    const parsed = JSON.parse(text);
    backupAnlegen();
    root = HK.spielstandSicher(parsed);
    aktiveWeltSetzen();
    const importRepariert = !!root.repariert;
    if (root.repariert) delete root.repariert; /* v4.8: Kennzeichen verbrauchen */
    spezialInit();
    sichern(); renderAlle();
    toast(importRepariert ? '🛠️ Ein Anzeigefehler mit unendlichen Zahlen wurde repariert – deine Werte sind wieder gültig.' : '📥 Spielstand importiert');
  } catch (e) { toast('⚠️ Das war kein gültiger Spielstand'); }
});
$('backupKnopf').addEventListener('click', () => {
  const liste = backupsLesen();
  if (!liste.length) { toast('Noch keine Sicherung vorhanden'); return; }
  try {
    root = HK.spielstandSicher(JSON.parse(liste[liste.length - 1].daten));
    aktiveWeltSetzen();
    const backupRepariert = !!root.repariert;
    if (root.repariert) delete root.repariert; /* v4.8: Kennzeichen verbrauchen */
    spezialInit();
    sichern(); renderAlle();
    toast(backupRepariert ? '🛠️ Ein Anzeigefehler mit unendlichen Zahlen wurde repariert – deine Werte sind wieder gültig.' : '🛟 Sicherung wiederhergestellt');
  } catch (e) { toast('⚠️ Sicherung war nicht lesbar'); }
});
let resetBestaetigt = false;
$('resetKnopf').addEventListener('click', () => {
  const k = $('resetKnopf');
  if (!resetBestaetigt) { resetBestaetigt = true; k.textContent = '⚠️ Wirklich ALLES löschen? Erneut tippen!'; setTimeout(() => { resetBestaetigt = false; k.textContent = 'Spielstand komplett löschen'; }, 4000); return; }
  backupAnlegen();
  try { localStorage.removeItem(STAND_KEY); } catch (e) {}
  root = HK.neuerSpielstand();
  aktiveWeltSetzen();
  spezialInit();
  resetBestaetigt = false; k.textContent = 'Spielstand komplett löschen';
  sichern(); renderAlle();
  toast('Neuer Hof, neues Glück! 🌾');
});
$('willkommenKnopf').addEventListener('click', () => { $('willkommenKarte').classList.add('versteckt'); tonEngel(); });

/* ---------- Engel-Alles-kaufen: Bestätigungs-Dialog (v4.2) ---------- */
const engelAlleJaEl = $('engelAlleJaKnopf');
if (engelAlleJaEl) engelAlleJaEl.addEventListener('click', () => {
  $('engelAlleDialog').classList.add('versteckt');
  const erg = HK.alleEngelUpgradesKaufen(stand);
  if (erg.anzahl > 0) {
    tonEngel();
    toast('⚡ ' + erg.anzahl + ' Engel-Upgrades gekauft für ' + HK.formatZahl(erg.gesamtPreis) + ' 👼!', true);
    sichern(); renderAlle();
  }
});
const engelAlleNeinEl = $('engelAlleNeinKnopf');
if (engelAlleNeinEl) engelAlleNeinEl.addEventListener('click', () => {
  $('engelAlleDialog').classList.add('versteckt');
});

/* ---------- Welt-Wechsler (v5.0): 🌍 Erde | 🌕 Mond ---------- */
/* Setzt `stand` auf die aktive Welt des Wurzel-Stands und gleicht die
   Welt-Oberfläche an (Farbwelt, Wechsler-Knöpfe, Kaufmengen-Knöpfe). */
function aktiveWeltSetzen() {
  stand = HK.weltStand(root, root.aktivWelt) || HK.erdeVon(root);
  if (stand) root.aktivWelt = stand.welt;
  weltUiSync();
}
function weltUiSync() {
  if (!stand) return;
  document.body.classList.toggle('welt-mond', stand.welt === 'mond');
  const we = $('weltErdeKnopf'), wm = $('weltMondKnopf');
  if (we) we.classList.toggle('aktiv', stand.welt === 'erde');
  if (wm) {
    wm.classList.toggle('aktiv', stand.welt === 'mond');
    const mondDa = !!HK.mondVon(root);
    wm.classList.toggle('gesperrt', !mondDa);
    wm.innerHTML = mondDa ? '🌕 Mond' : '🔒 🌕 Mond';
  }
  document.querySelectorAll('.menge-knopf').forEach(x => x.classList.toggle('aktiv', x.getAttribute('data-menge') === String(stand.kaufMenge)));
  const lt = $('leiterTitel');
  if (lt) lt.textContent = stand.welt === 'mond' ? '👨‍🚀 Deine Mond-Leiter' : '🧑‍🌾 Deine Leiter';
}
function weltWechslerAktualisieren() { weltUiSync(); }
function weltWechseln(w) {
  if (!root || w === root.aktivWelt) return;
  if (w === 'mond' && !HK.mondVon(root)) {
    if (!HK.mondFreischalten(root)) {
      toast('🔒 Der Mond-Hof schaltet sich mit dem Gold-Status 🌟 Legende frei (Verdienst aller Zeiten: Erde + Mond zusammen). Bleib dran!', true);
      return;
    }
    tonEngel();
    toast('🚀 Mond-Hof freigeschaltet! Willkommen auf dem Mond, Chanti!', true);
  }
  root.aktivWelt = w;
  aktiveWeltSetzen();
  uebergabeBestaetigt = false;
  spezialInit();
  letzteStruktur = '';
  sichern(); renderAlle(); tick(true);
}
const weltErdeEl = $('weltErdeKnopf');
if (weltErdeEl) weltErdeEl.addEventListener('click', () => weltWechseln('erde'));
const weltMondEl = $('weltMondKnopf');
if (weltMondEl) weltMondEl.addEventListener('click', () => weltWechseln('mond'));

/* ---------- Start ---------- */
function start() {
  document.querySelectorAll('.app-version').forEach(el => { el.textContent = VERSION; });
  const geladen = laden();
  root = geladen.stand;
  aktiveWeltSetzen();
  /* v4.8-Hotfix: Wurde der Spielstand in spielstandSicher() repariert
     (unendliche Zahlen aus v4.7), Kennzeichen hier verbrauchen und
     einmalig ehrlich Bescheid sagen – keine stille Änderung. */
  const wurdeRepariert = !!root.repariert;
  if (root.repariert) delete root.repariert;
  document.body.classList.toggle('ohne-animationen', root.einstellungen.animationen === false);
  spezialInit();
  /* v4.5: Heutigen Berliner Spieltag merken und Erfolge einmalig prüfen.
     Wer durch die neue Version rückwirkend Erfolge erfüllt, bekommt eine
     Sammel-Meldung (keine 20 Einzel-Toasts). */
  HK.spieltagMerken(root, Date.now());
  letzterGoldIndex = HK.goldStatus(root).index; /* v4.6: kein Aufstiegs-Toast für längst erreichte Ränge */
  const neueErfolgeStart = HK.erfolgePruefen(root);
  if (neueErfolgeStart.length) {
    setTimeout(() => toast('🏅 ' + neueErfolgeStart.length + (neueErfolgeStart.length === 1 ? ' Erfolg' : ' Erfolge') + ' freigeschaltet! Belohnungen warten bei „Frei“ 🎁', true), 900);
  }
  if (geladen.wiederhergestellt) setTimeout(() => toast('🛟 Spielstand war beschädigt – Sicherung wiederhergestellt'), 600);
  if (wurdeRepariert) setTimeout(() => toast('🛠️ Ein Anzeigefehler mit unendlichen Zahlen wurde repariert – deine Werte sind wieder gültig.', true), 1500);
  /* v4.6 Nachtrag: Einmaliger ehrlicher Hinweis für Bestandsspieler mit
     mehr als 1.000 Engeln – der Engel-Bonus wächst ab 1.000 Engeln jetzt
     langsamer (Soft-Cap), damit die Zahlen nicht mehr explodieren.
     Kein stiller Eingriff: Engel, Käufe und Satz bleiben alle erhalten.
     Die Erklärung steht dauerhaft in der Engel-Ansicht. */
  try {
    const erdeStand = HK.erdeVon(root);
    if (erdeStand && HK.gzVergleich(erdeStand.engel, HK.GZ(HK.ENGEL_SOFT_CAP)) > 0 && !localStorage.getItem('hk-v50-engel-hinweis')) {
      localStorage.setItem('hk-v50-engel-hinweis', '1');
      setTimeout(() => toast('⚖️ Version 5.0: Deine ' + HK.formatZahl(erdeStand.engel) + ' Engel bleiben alle da – und sie bringen wieder spürbar mehr! Die Engel-Kurve ist oben großzügiger, und deine Engel steigen bei jeder Übergabe weiter. Details bei den Engeln 👼', true), 1800);
    }
  } catch (e) { /* Hinweis ist optional */ }
  weltUiSync();
  /* Offline-Verdienst BEIDER Welten getrennt (offline=true: Team-Upgrades „Zweite Schicht"/„Nacht-Team" beschleunigen je Welt) */
  const abwesendMs = Date.now() - (root.zuletztGespeichert || Date.now());
  const ergE = HK.abrechnen(HK.erdeVon(root), Date.now(), true);
  const mondStandStart = HK.mondVon(root);
  const ergM = mondStandStart ? HK.abrechnen(mondStandStart, Date.now(), true) : null;
  renderAlle();
  letzteStruktur = stand.betriebe.map(b => b.anlagen).join(',') + '|' + stand.leiter.join(',');
  const teile = [];
  if (HK.gzIstPositiv(ergE.verdienst)) teile.push('🌍 Erde: <b>' + HK.formatGeld(ergE.verdienst, HK.erdeVon(root)) + '</b> (' + HK.formatZahl(ergE.zyklen) + ' Zyklen)');
  if (ergM && HK.gzIstPositiv(ergM.verdienst)) teile.push('🌕 Mond: <b>' + HK.formatGeld(ergM.verdienst, mondStandStart) + '</b> (' + HK.formatZahl(ergM.zyklen) + ' Zyklen)');
  if (teile.length && abwesendMs > 60 * 1000) {
    const min = Math.floor(abwesendMs / 60000);
    const dauerText = min >= 60 ? Math.floor(min / 60) + ' Std. ' + (min % 60) + ' Min.' : min + ' Min.';
    $('willkommenText').innerHTML = 'Du warst <b>' + dauerText + '</b> weg. Deine Leiter haben weitergearbeitet:<br>' + teile.join('<br>');
    $('willkommenKarte').classList.remove('versteckt');
  }
  sichern();
  letzterTick = Date.now();
  setInterval(() => tick(false), 100);
  setTimeout(() => $('ladebildschirm').classList.add('weg'), 350);
  setTimeout(() => { const l = $('ladebildschirm'); if (l) l.remove(); }, 1200);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) sichern(); else { letzterTick = Date.now(); tick(true); } });
window.addEventListener('beforeunload', () => sichern());
/* ---------- Service Worker & Updates ---------- */
let swRegistrierung = null;
let wartenderWorker = null;
let serverVersion = null; /* zuletzt per version.json gesehene Server-Version (v4.3) */
let updateNeugeladen = false;
function updateStatusSetzen(text) {
  const el = $('updateStatus');
  if (el) el.textContent = text;
}
function updateBannerZeigen() {
  const b = $('updateBanner');
  if (!b) return;
  if (serverVersion) {
    const t = $('updateBannerText');
    if (t) t.innerHTML = '🎉 <b>Neue Version ' + serverVersion + ' verfügbar!</b> Tippe auf „Jetzt aktualisieren“, um sie zu laden. Dein Spielstand bleibt erhalten.';
  }
  b.classList.remove('versteckt');
}
function wartendenWorkerMerken(worker) {
  if (!worker) return;
  wartenderWorker = worker;
  /* Nur als „Update“ anzeigen, wenn die App schon von einem Worker läuft –
     beim allerersten Besuch ist der erste Worker kein Update, sondern der Start. */
  if (navigator.serviceWorker.controller) updateBannerZeigen();
}
/* Genau EIN automatischer Reload pro Sitzung (Schleifen-Schutz per sessionStorage). */
function updateNeuLaden() {
  if (updateNeugeladen) return;
  try {
    if (sessionStorage.getItem('hk-update-reload')) return;
    sessionStorage.setItem('hk-update-reload', '1');
  } catch (e) { /* ohne sessionStorage zählt die Variable oben */ }
  updateNeugeladen = true;
  window.location.reload();
}
/* Versions-Vergleich je Zahlen-Segment: „4.10“ ist neuer als „4.9“. */
function versionVergleich(a, b) {
  const pa = String(a).split('.').map(x => parseInt(x, 10) || 0);
  const pb = String(b).split('.').map(x => parseInt(x, 10) || 0);
  const n = Math.max(pa.length, pb.length);
  for (let i = 0; i < n; i++) {
    if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) > (pb[i] || 0) ? 1 : -1;
  }
  return 0;
}
/* Server-Version aus version.json holen – IMMER frisch aus dem Netz
   (Zeitstempel-Parameter + no-store), damit der HTTP-Zwischenspeicher von
   GitHub Pages (max-age=600) eine neue Version nicht versteckt – genau das
   war der Fehler, als v4.2 online war, die App aber „neueste Version (4.1)“
   meldete. */
function serverVersionPruefen() {
  if (typeof fetch !== 'function') return Promise.reject(new Error('fetch fehlt'));
  return fetch('version.json?ts=' + Date.now(), { cache: 'no-store' })
    .then(res => {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(daten => {
      if (!daten || typeof daten.version !== 'string' || !daten.version) throw new Error('version.json ohne Version');
      return daten.version;
    });
}
function updateSuchen() {
  if (!('serviceWorker' in navigator) || !swRegistrierung) {
    updateStatusSetzen('Updates hier nicht verfügbar – Seite neu laden');
    return;
  }
  updateStatusSetzen('🔍 Suche läuft …');
  serverVersionPruefen().then(gefunden => {
    serverVersion = gefunden;
    if (versionVergleich(gefunden, VERSION) > 0) {
      updateBannerZeigen();
      updateStatusSetzen('🎉 Neue Version ' + gefunden + ' verfügbar!');
      /* Worker-Prüfung anstoßen, damit die neue Version gleich bereitsteht. */
      swRegistrierung.update().catch(() => {});
    } else if (wartenderWorker && navigator.serviceWorker.controller) {
      updateBannerZeigen();
      updateStatusSetzen('🎉 Neue Version verfügbar!');
    } else {
      updateStatusSetzen('✅ Du hast die neueste Version (' + VERSION + ').');
    }
  }).catch(() => updateStatusSetzen('⚠️ Prüfung gerade nicht möglich – bist du offline?'));
}
/* „Jetzt aktualisieren“: (a) Worker-Prüfung anstoßen, (b) wartenden Worker per
   SKIP_WAITING übernehmen lassen (danach lädt controllerchange neu), (c) steht
   nach ca. 3 Sekunden noch kein Worker bereit, hart neu laden – der Browser
   holt dann die neue sw.js frisch. Höchstens ein Reload: updateNeuLaden. */
function jetztAktualisieren() {
  updateStatusSetzen('⏳ Aktualisiere … die App lädt gleich neu.');
  if (swRegistrierung) swRegistrierung.update().catch(() => {});
  if (wartenderWorker) {
    wartenderWorker.postMessage({ type: 'SKIP_WAITING' });
    return;
  }
  setTimeout(() => {
    if (swRegistrierung && swRegistrierung.waiting) {
      wartenderWorker = swRegistrierung.waiting;
      wartenderWorker.postMessage({ type: 'SKIP_WAITING' });
    } else {
      updateNeuLaden();
    }
  }, 3000);
}
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').then(reg => {
    swRegistrierung = reg;
    if (reg.waiting) wartendenWorkerMerken(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const neu = reg.installing;
      if (!neu) return;
      neu.addEventListener('statechange', () => {
        if (neu.state === 'installed') wartendenWorkerMerken(neu);
      });
    });
    /* Beim Start einmal automatisch suchen, damit wartende Versionen auffallen. */
    reg.update().catch(() => {});
    /* Dazu die cache-unabhängige Versions-Prüfung (v4.3): Findet sie eine
       neuere Server-Version, erscheint der Hinweis auch ohne wartenden Worker. */
    serverVersionPruefen().then(gefunden => {
      serverVersion = gefunden;
      if (versionVergleich(gefunden, VERSION) > 0) {
        updateBannerZeigen();
        updateStatusSetzen('🎉 Neue Version ' + gefunden + ' verfügbar!');
      }
    }).catch(() => { /* beim Start still bleiben – keine falsche Meldung */ });
  }).catch(() => {});
  /* Nach dem Worker-Wechsel genau EINMAL neu laden (Schleifen-Schutz). */
  navigator.serviceWorker.addEventListener('controllerchange', updateNeuLaden);
}
const updateKnopfEl = $('updateKnopf');
if (updateKnopfEl) updateKnopfEl.addEventListener('click', updateSuchen);
const updateJetztEl = $('updateJetztKnopf');
if (updateJetztEl) updateJetztEl.addEventListener('click', jetztAktualisieren);
start();
