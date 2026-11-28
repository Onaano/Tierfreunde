/* WALDTIERE – Zauberwald (Phase 1: Kulisse + Fuchs, Reh, Igel, Hase) */
(function (root) {
  'use strict';
  var JZ = root.JZ, A = JZ.art, R = A.R, f1 = A.f1, AK = JZ.animalKit;
  var LN = '#5f6b3a';

  function tree(x, y, s, v, p) {
    var c1 = v ? '#4f9a5a' : '#58a85a', c2 = v ? '#3f8450' : '#468f4c', c3 = '#7cc46a';
    var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
    g += '<ellipse cx="0" cy="4" rx="120" ry="14" fill="#2d4a22" opacity=".22"/>';
    g += '<path d="M-26 6 C-20 -80 -22 -180 -14 -300 L18 -300 C24 -180 22 -80 30 6 C14 12 -12 12 -26 6Z" fill="#8a5e44"/>' +
      '<path d="M4 6 C10 -80 8 -180 8 -300 L18 -300 C24 -180 22 -80 30 6 C22 10 12 10 4 6Z" fill="#6d4632" opacity=".55"/>' +
      '<path d="M-14 -110 q-6 -10 0 -22 M-6 -210 q-4 -8 0 -18" fill="none" stroke="#5a3a2a" stroke-width="3" stroke-linecap="round" opacity=".5"/>';
    g += '<path d="M-22 6 C-50 4 -64 12 -80 20 C-50 20 -30 14 -22 6Z M26 6 C54 6 70 12 86 20 C56 22 36 14 26 6Z" fill="#7a5238"/>';
    var blobs = [[-100, -330, 92], [96, -340, 96], [0, -400, 112], [-150, -270, 70], [150, -280, 72], [-40, -300, 100], [50, -290, 96]];
    blobs.forEach(function (b, i) { g += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="' + (i % 2 ? c1 : c2) + '"/>'; });
    blobs.forEach(function (b, i) { g += '<circle cx="' + f1(b[0] - b[2] * .22) + '" cy="' + f1(b[1] - b[2] * .24) + '" r="' + f1(b[2] * .62) + '" fill="' + c3 + '" opacity="' + (i % 2 ? .35 : .5) + '"/>'; });
    g += '<path d="M-120 -330 q6 -20 30 -22 M70 -380 q16 -18 38 -12 M-30 -420 q20 -10 40 2" stroke="#e8f8c8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>';
    return g + '</g>';
  }
  function bush(x, y, k, c1, c2) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><ellipse cx="0" cy="2" rx="70" ry="8" fill="#2d4a22" opacity=".18"/>' +
      '<circle cx="-34" cy="-22" r="26" fill="' + c2 + '"/><circle cx="32" cy="-20" r="28" fill="' + c2 + '"/><circle cx="0" cy="-34" r="34" fill="' + c1 + '"/>' +
      '<circle cx="-8" cy="-44" r="18" fill="#a6dc84" opacity=".55"/><circle cx="-38" cy="-28" r="9" fill="#a6dc84" opacity=".5"/></g>';
  }
  function farTrees(p) {
    var g = '', r = R(4), i;
    for (i = 0; i < 12; i++) {
      var x = -20 + i * 140 + r() * 50, h = 120 + r() * 70, cy = 410 - h * .5, c = i % 2 ? '#86bb86' : '#7cb27e';
      g += '<g><rect x="' + f1(x - 6) + '" y="395" width="12" height="40" fill="#7a9a6e"/>' +
        '<circle cx="' + f1(x) + '" cy="' + f1(cy) + '" r="' + f1(h * .42) + '" fill="' + c + '"/><circle cx="' + f1(x - h * .24) + '" cy="' + f1(cy + h * .12) + '" r="' + f1(h * .3) + '" fill="' + c + '"/><circle cx="' + f1(x + h * .24) + '" cy="' + f1(cy + h * .1) + '" r="' + f1(h * .32) + '" fill="' + c + '"/>' +
        '<circle cx="' + f1(x - h * .1) + '" cy="' + f1(cy - h * .12) + '" r="' + f1(h * .22) + '" fill="#a9d6a0" opacity=".45"/></g>';
    }
    return g;
  }
  function flower(x, y, k, col, mid) {
    var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><path d="M0 0 q-3 -16 0 -30" stroke="#4f8f46" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M0 -12 q-10 -4 -14 -12 q10 -2 14 12Z" fill="#6fb35a"/>';
    for (var i = 0; i < 5; i++) g += '<ellipse cx="0" cy="-40" rx="6" ry="9" fill="' + col + '" transform="rotate(' + (i * 72) + ' 0 -30)"/>';
    return g + '<circle cx="0" cy="-30" r="5" fill="' + (mid || '#ffd24a') + '"/></g>';
  }
  function mushroom(x, y, k, col) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><ellipse cx="0" cy="2" rx="20" ry="4" fill="#2d4a22" opacity=".2"/>' +
      '<path d="M-7 0 C-8 -14 -6 -22 -5 -26 L5 -26 C6 -22 8 -14 7 0Z" fill="#fff1dc" stroke="#d9bf9a" stroke-width="1.5"/>' +
      '<path d="M-26 -24 C-26 -48 26 -48 26 -24 C14 -18 -14 -18 -26 -24Z" fill="' + col + '" stroke="#a3452f" stroke-width="1.5" stroke-opacity=".5"/>' +
      '<circle cx="-10" cy="-34" r="4" fill="#fff" opacity=".9"/><circle cx="8" cy="-38" r="3.2" fill="#fff" opacity=".9"/><circle cx="14" cy="-28" r="2.6" fill="#fff" opacity=".85"/></g>';
  }
  function fern(x, y, k, flip) {
    var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -k : k) + ' ' + k + ')">';
    for (var i = -3; i <= 3; i++) g += '<path d="M0 0 C' + (i * 14) + ' -30 ' + (i * 26) + ' -50 ' + (i * 32) + ' -' + (70 - Math.abs(i) * 8) + ' C' + (i * 20) + ' -48 ' + (i * 8) + ' -30 0 0Z" fill="' + (Math.abs(i) % 2 ? '#5aa353' : '#6cb85e') + '" opacity=".95"/>';
    return g + '</g>';
  }
  function rock(x, y, k, c) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><ellipse cx="0" cy="2" rx="46" ry="7" fill="#2d4a22" opacity=".2"/>' +
      '<path d="M-42 0 C-48 -22 -26 -38 0 -38 C28 -38 48 -22 42 0 C20 6 -20 6 -42 0Z" fill="' + (c || '#b8b2a6') + '" stroke="#8f8a7d" stroke-width="1.5"/>' +
      '<path d="M-28 -24 C-18 -32 -4 -33 8 -32" stroke="#fff" stroke-width="4" fill="none" opacity=".4" stroke-linecap="round"/><path d="M-20 -4 q10 -6 22 -2" stroke="#7aa05a" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/></g>';
  }

  /* 20 Slots: Arten wechseln sich ab (i mod 7), Blick/Neigung/Spiegelung/Stimmung variieren */
  var KINDS = ['fuchs', 'eich', 'reh', 'wasch', 'igel', 'wild', 'hase'];
  var SC = { fuchs: .95, eich: .9, reh: 1.05, wasch: .9, igel: 1.25, wild: 1.08, hase: .88 };
  var LOOKS = [[1.6, .6], [-1.4, .5], [.4, -.4], [-.8, .3], [1.2, -.5], [0, .6], [-1.6, -.2]];

  JZ.defWorld({
    key: 'wald', name: 'Waldtiere', short: 'Zauberwald', seed: 21, sky: '#fff0c2',
    alt: 'Zauberwald mit kleinen Waldtieren', title: 'Die Waldtiere kommen heraus', idle: 'Die Waldtiere ruhen', quiet: 'Die Waldtiere verstecken sich',
    rows: [{ y: 468, s: .66, n: 6, x0: 240, x1: 1360, jx: 8, jy: 8 }, { y: 668, s: .82, n: 7, x0: 160, x1: 1440, jx: 8, jy: 8 }, { y: 866, s: .98, n: 7, x0: 120, x1: 1480, jx: 8, jy: 6 }],
    defs: function (p) {
      return AK.defs(p) +
        '<linearGradient id="' + p + 'sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6e6"/><stop offset=".55" stop-color="#e8f4d0"/><stop offset="1" stop-color="#fff0c2"/></linearGradient>' +
        '<linearGradient id="' + p + 'h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a6d38a"/><stop offset="1" stop-color="#8cc274"/></linearGradient>' +
        '<linearGradient id="' + p + 'h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fca6e"/><stop offset="1" stop-color="#74b45c"/></linearGradient>' +
        '<linearGradient id="' + p + 'h3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fbf5e"/><stop offset="1" stop-color="#5fa04b"/></linearGradient>' +
        '<linearGradient id="' + p + 'ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c8" stop-opacity=".75"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></linearGradient>' +
        '<radialGradient id="' + p + 'sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe0"/><stop offset=".3" stop-color="#fff2a8" stop-opacity=".9"/><stop offset="1" stop-color="#fff2a8" stop-opacity="0"/></radialGradient>';
    },
    bg: function (p) {
      var g = '<rect width="1600" height="900" fill="url(#' + p + 'sky)"/>';
      g += '<circle cx="1180" cy="90" r="260" fill="url(#' + p + 'sun)"/>';
      [[760, 70], [900, 130], [1040, 220], [1180, 330], [1320, 420]].forEach(function (r, i) { /* placeholder */ });
      g += '<g opacity=".7">' + [0, 1, 2, 3, 4].map(function (i) { return '<path d="M' + (1100 + i * 20) + ' 0 L' + (500 + i * 210) + ' 640 L' + (640 + i * 210) + ' 640 L' + (1150 + i * 20) + ' 0Z" fill="url(#' + p + 'ray)" opacity="' + (.16 + (i % 2) * .08) + '"/>'; }).join('') + '</g>';
      g += '<g opacity=".95">' + farTrees(p) + '</g>';
      g += '<path d="M0 430 C200 380 420 400 640 420 C900 440 1150 380 1400 410 C1500 420 1560 410 1600 400 L1600 900 L0 900Z" fill="url(#' + p + 'h1)"/>';
      g += '<path d="M0 520 C260 470 520 500 800 520 C1060 540 1340 480 1600 510 L1600 900 L0 900Z" fill="url(#' + p + 'h2)"/>';
      g += '<path d="M0 640 C300 600 620 630 900 650 C1180 670 1400 620 1600 640 L1600 900 L0 900Z" fill="url(#' + p + 'h3)"/>';
      g += '<path d="M0 760 C300 740 700 770 1000 760 C1300 750 1450 740 1600 750 L1600 900 L0 900Z" fill="#6aae52"/>';
      g += tree(110, 600, .95, 0) + tree(1500, 580, .9, 1) + tree(330, 470, .5, 1) + tree(1290, 470, .52, 0);
      return g;
    },
    ambient: function (p) {
      var g = '', r = R(9);
      g += bush(230, 610, 1.0, '#5fae58', '#4f9a4e') + bush(1340, 600, 1.0, '#62b25c', '#52a050') + bush(60, 540, .8, '#68b85e', '#58a652') + bush(1560, 530, .8, '#68b85e', '#58a652');
      g += fern(40, 760, 1.1) + fern(1560, 740, 1.1, 1) + fern(520, 520, .6) + fern(1100, 524, .6, 1);
      g += mushroom(250, 716, 1, '#f08a6a') + mushroom(1380, 700, 1.1, '#f0a05a') + mushroom(278, 728, .6, '#f08a6a');
      g += rock(1450, 780, 1.1) + rock(150, 810, .9) + rock(800, 592, .6);
      for (var i = 0; i < 26; i++) {
        var x = 60 + r() * 1480, y = 540 + r() * 340, c = ['#ffffff', '#ffb6cc', '#ffe36a', '#c9b5ff'][i % 4];
        g += flower(f1(x), f1(y), f1(.5 + (y - 540) / 340 * .6), c, i % 3 ? '#ffd24a' : '#fff');
      }
      return g;
    },
    fg: function (p) {
      var g = '';
      g += fern(-10, 920, 1.5) + fern(1610, 920, 1.5, 1) + fern(80, 900, .9, 1);
      g += flower(700, 900, 1.2, '#fff', '#ffd24a') + flower(730, 905, .9, '#ffb6cc') + flower(1000, 900, 1.1, '#ffe36a', '#fff');
      return g;
    },
    fig: function (i, p, rnd, slot) {
      var k = KINDS[(i * 3 + (i < 6 ? 0 : i < 13 ? 2 : 4)) % 7], sc = SC[k] * 0.96, look = LOOKS[(i * 3 + 1) % LOOKS.length];
      var a = AK.H[k](p, { look: look, tilt: ((i * 5) % 7 - 3) * 1.6, mood: (i % 6 === 2 ? 'closed' : '') });
      var flip = (i % 2) ? ' scale(-1 1)' : '';
      return { pre: '<ellipse cx="0" cy="3" rx="' + f1(70 * sc) + '" ry="' + f1(9 * sc) + '" fill="url(#' + p + 'gsh)"/>', fx: '<g transform="scale(' + sc + ')' + flip + '">' + a.svg + '</g>', front: '', cls: 'animal' };
    }
  });
})(window);
