// Logiktests der Messung mit simulierten Pegeln (ohne Browser). Start: node tests/engine.test.js
require('../engine.js'); const E = globalThis.JZ.Engine;
let pass = 0, fail = 0;
function ok(c, m) { if (c) { pass++; console.log('  OK  ' + m); } else { fail++; console.log('  FAIL ' + m); } }
function run(e, sec, fn, dt = 0.05) { const ev = []; for (let t = 0; t < sec; t += dt) ev.push(...e.update(dt, typeof fn === 'function' ? fn(t) : fn)); return ev; }
const cnt = (a, k) => a.filter(x => x === k).length;
const noise = (m, s = 1.2) => () => m + (Math.random() - .5) * 2 * s;

console.log('1 Start & Grenzen');
let e = new E({ mode: 'partner', tempo: 'normal' });
ok(e.count === 2, 'Start mit 2 Figuren');
ok(E.MAX === 20, 'Maximum 20');

console.log('2 Ruhe lässt Figuren wachsen (normal: ~30 s je Figur)');
let ev = run(e, 95, noise(-62));
ok(cnt(ev, 'grow') === 3 && e.count === 5, 'nach 95 s Ruhe: 3 neue Figuren (' + cnt(ev, 'grow') + ')');
ok(cnt(ev, 'shrink') === 0, 'keine Verluste in Ruhe');

console.log('3 Anhaltende Lautstärke lässt Figuren gehen (normal: ~20 s je Figur)');
ev = run(e, 65, noise(-30));
ok(cnt(ev, 'shrink') >= 2 && cnt(ev, 'shrink') <= 4, 'nach 65 s Lärm: 3 Figuren weniger (' + cnt(ev, 'shrink') + ')');
ok(cnt(ev, 'grow') === 0, 'in Lärm kein Wachstum');

console.log('4 Spitzenschutz: kurze Spitzen (Husten, Stift) zählen nicht');
e = new E({ mode: 'partner', tempo: 'schnell' }); e.count = 10;
ev = run(e, 120, t => (Math.floor(t * 20) % 80 === 0 ? -15 : -62));   // alle 4 s ein 50-ms-Knall
ok(cnt(ev, 'shrink') === 0 && e.count >= 10, 'wiederholte kurze Spitzen verursachen keinen Verlust (' + e.count + ')');
e = new E({ mode: 'partner', tempo: 'schnell' }); e.count = 10;
ev = run(e, 60, t => ((t % 6) < 1.0 ? -25 : -62));                      // 1 s Lärm alle 6 s
ok(cnt(ev, 'shrink') === 0, 'kurze Lärmphasen (1 s) führen nicht zum Verlust');

console.log('5 Zählbereich 0..20');
e = new E({ mode: 'gruppe', tempo: 'schnell' }); run(e, 600, -70); ok(e.count === 20, 'nie mehr als 20 (' + e.count + ')');
run(e, 600, -20); ok(e.count === 0, 'nie weniger als 0 (' + e.count + ')');
let minC = 99, maxC = -1; e = new E({ mode: 'partner', tempo: 'schnell' });
for (let i = 0; i < 4000; i++) { e.update(.5, Math.random() < .5 ? -70 : -25); minC = Math.min(minC, e.count); maxC = Math.max(maxC, e.count); }
ok(minC >= 0 && maxC <= 20, 'Zufallsbetrieb bleibt in 0..20 (' + minC + '..' + maxC + ')');

console.log('6 Arbeitsformen haben echte Unterschiede');
const res = {};
// Gesprächsähnlich: 3 s um -47 dBFS, 1 s Pause (-62)
['still', 'partner', 'gruppe'].forEach(m => { const x = new E({ mode: m, tempo: 'schnell' }); x.count = 10; run(x, 150, t => ((t % 4) < 3 ? -47 : -62) + (Math.random() - .5)); res[m] = x.count; });
ok(res.still < 10, 'Stillarbeit: Pegel -47 dBFS ist zu laut → Figuren gehen (' + res.still + ')');
ok(res.partner >= 10 && res.gruppe > 10, 'Partner/Gruppe: derselbe Pegel passt (' + res.partner + ',' + res.gruppe + ')');
ok(E.MODES.still.upper < E.MODES.partner.upper && E.MODES.partner.upper < E.MODES.gruppe.upper, 'Schwellen aufsteigend');

console.log('7 Kalibrierung verschiebt die Schwellen');
e = new E({ mode: 'partner', tempo: 'schnell' }); const u0 = e.upper(); e.calibrate(-36);
ok(e.upper() > u0 && Math.abs(e.upper() - (-31)) < .01, 'Obergrenze = gemessen + 5 dB (' + e.upper().toFixed(1) + ')');
ok(e.upperFor('still') < e.upperFor('partner') && e.upperFor('partner') < e.upperFor('gruppe'), 'Modi bleiben nach Kalibrierung unterschieden');
e.count = 10; run(e, 100, noise(-40, .5)); ok(e.count > 10, 'kalibriert: -40 dBFS gilt jetzt als ruhig (' + e.count + ')');
e.clearCalibration(); e.noiseFloor = null; ok(e.upper() === u0, 'Zurücksetzen stellt Standardwerte her');

console.log('8 Empfindlichkeit');
e = new E({ mode: 'partner' }); const a = e.upper(); e.setSens(9); const b = e.upper(); e.setSens(1); const c = e.upper();
ok(b < a && a < c, 'höhere Empfindlichkeit senkt die Obergrenze (' + b + ' < ' + a + ' < ' + c + ')');

console.log('9 Tempo');
const t = {}; ['langsam', 'normal', 'schnell'].forEach(k => { const x = new E({ mode: 'partner', tempo: k }); const ev = run(x, 62, -65); t[k] = cnt(ev, 'grow'); });
ok(t.langsam === 1 && t.normal === 2 && t.schnell === 4, 'Wachstum in 62 s: langsam 1, normal 2, schnell 4 (' + JSON.stringify(t) + ')');

console.log('10 Hysterese: Pegel nahe der Grenze flackert nicht');
e = new E({ mode: 'partner', tempo: 'schnell' }); e.count = 10; let flips = 0, last = null;
for (let i = 0; i < 2400; i++) { e.update(.05, -44 + Math.sin(i / 7) * 1.4); if (last !== null && e.zone !== last) flips++; last = e.zone; }
ok(flips <= 4, 'Zonenwechsel bei Grenzpegel selten (' + flips + ')');

console.log('11 Reset');
e = new E({}); run(e, 100, -65); e.reset(); ok(e.count === 2 && e.calmT === 0, 'Neustart setzt auf 2 Figuren');

console.log('12 Grundrauschen-Schutz');
e = new E({ mode: 'still', tempo: 'schnell' }); e.count = 10; run(e, 150, noise(-50, .3));
ok(e.upper() >= Math.min(e.noiseFloor + 6, E.MODES.still.upper + 8) - 1e-6 && e.upper() <= E.MODES.still.upper + 8 + 1e-6, 'Grundrauschen hebt die Grenze an, aber höchstens um 8 dB (' + e.upper().toFixed(1) + ' / Rauschen ' + e.noiseFloor.toFixed(1) + ')');
console.log('13 Dauerlärm wird nicht zum Grundrauschen');
e = new E({ mode: 'gruppe', tempo: 'schnell' }); e.count = 20; run(e, 400, noise(-22, .5)); ok(e.count === 0, 'anhaltend lauter Raum führt trotz Grundrauschen-Anpassung zu 0 Figuren (' + e.count + ')');
console.log(`\n${pass} bestanden, ${fail} fehlgeschlagen`); process.exit(fail ? 1 : 0);
