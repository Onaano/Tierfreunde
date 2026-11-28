/* MEERESTIERE – Unterwasserwelt */
(function (root) {
  'use strict';
  var JZ = root.JZ, A = JZ.art, R = A.R, f1 = A.f1, AK = JZ.animalKit, MK = JZ.meerKit;

  function coral(x, y, k, c1, c2, kind) {
    var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">';
    if (kind === 1) { // Fächerkoralle
      g += '<path d="M0 0 C-10 -40 -50 -60 -60 -110 C-30 -100 -10 -90 0 -60 C10 -90 30 -100 60 -110 C50 -60 10 -40 0 0Z" fill="' + c1 + '" stroke="' + c2 + '" stroke-width="3"/><path d="M0 0 C0 -40 -10 -70 -30 -96 M0 0 C0 -40 10 -70 30 -96 M0 -10 L0 -80" stroke="' + c2 + '" stroke-width="2.4" fill="none" opacity=".6"/>';
    } else if (kind === 2) { // Röhrenkoralle
      [[-26, 70], [0, 100], [26, 62]].forEach(function (t) { g += '<path d="M' + (t[0] - 12) + ' 0 L' + (t[0] - 10) + ' -' + t[1] + ' L' + (t[0] + 10) + ' -' + t[1] + ' L' + (t[0] + 12) + ' 0Z" fill="' + c1 + '" stroke="' + c2 + '" stroke-width="3"/><ellipse cx="' + t[0] + '" cy="-' + t[1] + '" rx="10" ry="4" fill="' + c2 + '"/>'; });
    } else { // Geweihkoralle
      g += '<path d="M0 0 L0 -70 M0 -40 L-30 -80 M0 -50 L30 -96 M-30 -80 L-40 -110 M30 -96 L44 -120" stroke="' + c2 + '" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M0 0 L0 -70 M0 -40 L-30 -80 M0 -50 L30 -96 M-30 -80 L-40 -110 M30 -96 L44 -120" stroke="' + c1 + '" stroke-width="15" stroke-linecap="round" fill="none"/>';
    }
    return g + '</g>';
  }
  function weed(x, y, k, c) {
    var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">';
    [[-14, 110], [0, 140], [14, 100]].forEach(function (b) { g += '<path d="M' + b[0] + ' 0 C' + (b[0] - 26) + ' -40 ' + (b[0] + 26) + ' -80 ' + b[0] + ' -' + b[1] + '" stroke="' + c + '" stroke-width="12" fill="none" stroke-linecap="round"/>'; });
    return g + '</g>';
  }
  function shell(x, y, k, c) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><path d="M-24 0 C-30 -30 -10 -48 0 -48 C10 -48 30 -30 24 0Z" fill="' + c + '" stroke="#c98a6a" stroke-width="2.4"/><path d="M0 0 L0 -44 M-12 0 L-10 -40 M12 0 L10 -40" stroke="#c98a6a" stroke-width="2" fill="none" opacity=".6"/></g>';
  }
  function star(x, y, k, c) {
    var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><path d="M0 -40 L11 -14 L40 -12 L18 6 L25 34 L0 20 L-25 34 L-18 6 L-40 -12 L-11 -14Z" fill="' + c + '" stroke="#e0703a" stroke-width="3" stroke-linejoin="round"/>';
    return g + '<circle cx="0" cy="-4" r="4" fill="#fff" opacity=".6"/></g>';
  }
  function rockS(x, y, k) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><path d="M-50 0 C-56 -26 -30 -46 0 -46 C34 -46 56 -24 50 0Z" fill="#b6b2c4" stroke="#8f8aa6" stroke-width="2.4"/><path d="M-30 -30 C-18 -40 0 -42 12 -38" stroke="#fff" stroke-width="5" fill="none" opacity=".4" stroke-linecap="round"/></g>';
  }
  function bubbles(r) {
    var g = '';
    for (var i = 0; i < 16; i++) { var x = 60 + r() * 1480, y = 80 + r() * 700, s = 5 + r() * 14; g += '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(s) + '" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-width="2" stroke-opacity=".7"/><circle cx="' + f1(x - s * .3) + '" cy="' + f1(y - s * .3) + '" r="' + f1(s * .25) + '" fill="#fff" opacity=".8"/>'; }
    return g;
  }

  JZ.defWorld({
    key: 'meer', name: 'Meerestiere', short: 'Unterwasserwelt', seed: 31, sky: '#2fb5c9',
    alt: 'Unterwasserwelt mit kleinen Meerestieren', title: 'Die Meerestiere kommen heraus', idle: 'Die Meerestiere ruhen', quiet: 'Die Meerestiere verstecken sich',
    rows: [{ y: 330, s: .74, n: 6, x0: 240, x1: 1360, jx: 30, jy: 20 }, { y: 612, s: .88, n: 7, x0: 160, x1: 1440, jx: 24, jy: 18 }, { y: 872, s: 1.0, n: 7, x0: 120, x1: 1480, jx: 24, jy: 8 }],
    defs: function (p) {
      return MK.defs(p) +
        '<linearGradient id="' + p + 'water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fe6ee"/><stop offset=".45" stop-color="#4cc6d6"/><stop offset="1" stop-color="#2796c2"/></linearGradient>' +
        '<linearGradient id="' + p + 'sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe7b6"/><stop offset="1" stop-color="#f1cf8e"/></linearGradient>' +
        '<linearGradient id="' + p + 'ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>';
    },
    bg: function (p) {
      var g = '<rect width="1600" height="900" fill="url(#' + p + 'water)"/>';
      g += [0, 1, 2, 3, 4, 5].map(function (i) { return '<path d="M' + (180 + i * 260) + ' 0 L' + (60 + i * 260) + ' 800 L' + (180 + i * 260) + ' 800 L' + (330 + i * 260) + ' 0Z" fill="url(#' + p + 'ray)" opacity="' + (.2 + (i % 2) * .1) + '"/>'; }).join('');
      g += '<path d="M0 40 C200 10 400 60 640 30 C900 0 1200 60 1600 20 L1600 0 L0 0Z" fill="#d6fbff" opacity=".55"/>';
      // ferne Felsen/Korallenhügel
      g += '<path d="M0 640 C160 560 300 580 420 620 C560 540 700 560 820 620 C960 540 1140 560 1260 610 C1380 560 1500 580 1600 620 L1600 900 L0 900Z" fill="#3aa6c4" opacity=".7"/>';
      g += coral(30, 700, 1.0, '#ff9bb8', '#e06a92', 1) + coral(1580, 700, 1.0, '#c9a6ff', '#9a74e0', 2);
      g += '<path d="M0 780 C260 740 560 770 840 780 C1140 790 1400 750 1600 770 L1600 900 L0 900Z" fill="url(#' + p + 'sand)"/>';
      g += '<path d="M0 840 C300 820 700 850 1000 840 C1300 830 1450 820 1600 830 L1600 900 L0 900Z" fill="#f5d9a0"/>';
      return g;
    },
    ambient: function (p) {
      var r = R(5), g = '';
      g += weed(60, 800, 1.1, '#3fae6a') + weed(1540, 800, 1.1, '#3fae6a') + weed(310, 790, .8, '#52c47a') + weed(1250, 790, .8, '#52c47a');
      g += coral(120, 820, 1.2, '#ff8fb0', '#d9608a', 2) + coral(1470, 826, 1.2, '#ffa060', '#e07030', 1);
      g += shell(520, 850, 1, '#ffd9e8') + shell(1110, 856, .8, '#fff0c8') + star(900, 840, .6, '#ffa06a') + rockS(330, 850, .8) + rockS(1330, 846, .9);
      g += bubbles(r);
      return g;
    },
    fg: function (p) { return weed(-10, 920, 1.3, '#2f9a5a') + weed(1610, 920, 1.3, '#2f9a5a') + shell(760, 900, 1.1, '#ffd9e8'); },
    fig: AK.makeFig({
      kit: MK, kinds: ['delfin', 'schildkroete', 'oktopus', 'seepferdchen', 'wal', 'krabbe', 'fisch'],
      sc: { delfin: .8, schildkroete: .82, oktopus: .74, seepferdchen: .78, wal: .8, krabbe: .86, fisch: .98 },
      extra: function (k, i) { return k === 'fisch' ? { c: ['fY', 'fP', 'fB', 'fO'][i % 4] } : {}; },
      pre: function (k, sc, p) { return (k === 'krabbe' || k === 'oktopus') ? '<ellipse cx="0" cy="6" rx="' + f1(80 * sc + 20) + '" ry="12" fill="#e9c88a" opacity=".75"/>' : ''; }
    })
  });
})(window);
