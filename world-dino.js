/* DINOSAURIER – Dinoland */
(function (root) {
  'use strict';
  var JZ = root.JZ, A = JZ.art, R = A.R, f1 = A.f1, AK = JZ.animalKit, DK = JZ.dinoKit;
  function fern(x, y, k, flip, c) {
    var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -k : k) + ' ' + k + ')">';
    for (var i = -3; i <= 3; i++) g += '<path d="M0 0 C' + (i * 14) + ' -30 ' + (i * 26) + ' -50 ' + (i * 32) + ' -' + (80 - Math.abs(i) * 9) + ' C' + (i * 20) + ' -48 ' + (i * 8) + ' -30 0 0Z" fill="' + (Math.abs(i) % 2 ? (c || '#4f9a4a') : '#62b05a') + '"/>';
    return g + '</g>';
  }
  function palm(x, y, k) {
    var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><path d="M-10 0 C-4 -100 8 -180 20 -260 L36 -258 C30 -170 22 -90 14 0Z" fill="#9a6a44" stroke="#6e4a30" stroke-width="3"/>';
    [-60, -20, 20, 60].forEach(function (a) { g += '<path d="M28 -262 C' + (28 + a * 1.8) + ' -330 ' + (28 + a * 3.2) + ' -300 ' + (28 + a * 3.6) + ' -250 C' + (28 + a * 2.2) + ' -290 ' + (28 + a * 1.2) + ' -280 28 -262Z" fill="#58b85a" stroke="#3f8a44" stroke-width="2.4"/>'; });
    return g + '<circle cx="28" cy="-258" r="9" fill="#7a5034"/></g>';
  }
  function rockD(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><ellipse cx="0" cy="2" rx="52" ry="8" fill="#5a3a20" opacity=".2"/><path d="M-48 0 C-56 -28 -26 -48 4 -46 C36 -44 56 -24 48 0Z" fill="#c8b8a2" stroke="#9a8a74" stroke-width="2.4"/><path d="M-30 -30 C-18 -40 0 -42 14 -38" stroke="#fff" stroke-width="5" fill="none" opacity=".4" stroke-linecap="round"/></g>'; }
  function egg(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><ellipse cx="0" cy="-22" rx="18" ry="24" fill="#fff6dc" stroke="#d4b888" stroke-width="2.4"/><circle cx="-5" cy="-28" r="4" fill="#9ad088"/><circle cx="6" cy="-16" r="3.4" fill="#ffb58a"/></g>'; }
  JZ.defWorld({
    key: 'dino', name: 'Dinosaurier', short: 'Dinoland', seed: 51, sky: '#ffe2b0',
    alt: 'Dinoland mit kleinen Dinosauriern', title: 'Die Dinos kommen heraus', idle: 'Die Dinos ruhen', quiet: 'Die Dinos verstecken sich',
    rows: [{ y: 482, s: .7, n: 6, x0: 240, x1: 1360, jx: 8, jy: 8 }, { y: 676, s: .86, n: 7, x0: 160, x1: 1440, jx: 8, jy: 8 }, { y: 868, s: 1.0, n: 7, x0: 120, x1: 1480, jx: 8, jy: 6 }],
    defs: function (p) {
      return DK.defs(p) +
        '<linearGradient id="' + p + 'sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd7a0"/><stop offset=".5" stop-color="#ffe9c0"/><stop offset="1" stop-color="#fff6dc"/></linearGradient>' +
        '<linearGradient id="' + p + 'h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b6d98a"/><stop offset="1" stop-color="#98c474"/></linearGradient>' +
        '<linearGradient id="' + p + 'h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ccf6e"/><stop offset="1" stop-color="#7ab85a"/></linearGradient>' +
        '<linearGradient id="' + p + 'h3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86c25a"/><stop offset="1" stop-color="#64a44a"/></linearGradient>' +
        '<linearGradient id="' + p + 'vol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98a6a"/><stop offset="1" stop-color="#a86a50"/></linearGradient>' +
        '<radialGradient id="' + p + 'sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe0"/><stop offset=".3" stop-color="#fff0a0" stop-opacity=".9"/><stop offset="1" stop-color="#fff0a0" stop-opacity="0"/></radialGradient>';
    },
    bg: function (p) {
      var g = '<rect width="1600" height="900" fill="url(#' + p + 'sky)"/><circle cx="260" cy="120" r="230" fill="url(#' + p + 'sun)"/>';
      g += '<g opacity=".7"><ellipse cx="900" cy="130" rx="90" ry="24" fill="#fff"/><ellipse cx="1000" cy="116" rx="60" ry="22" fill="#fff"/><ellipse cx="520" cy="210" rx="80" ry="20" fill="#fff"/></g>';
      // Vulkan
      g += '<path d="M1010 470 C1060 360 1130 260 1190 232 C1250 260 1320 360 1380 470Z" fill="url(#' + p + 'vol)" stroke="#8a5a40" stroke-width="3"/><path d="M1150 236 C1170 250 1210 250 1232 236 C1226 262 1206 276 1190 276 C1176 276 1156 262 1150 236Z" fill="#ff9a5a"/>';
      g += '<path d="M1190 244 C1180 210 1200 190 1190 160" stroke="#ffb87a" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/>';
      g += '<g fill="#d8cfc4" opacity=".85"><circle cx="1180" cy="120" r="34"/><circle cx="1220" cy="90" r="42"/><circle cx="1270" cy="70" r="34"/><circle cx="1160" cy="150" r="26"/></g>';
      g += '<path d="M0 470 C200 420 420 440 640 460 C900 480 1150 420 1400 450 C1500 460 1560 450 1600 440 L1600 900 L0 900Z" fill="url(#' + p + 'h1)"/>';
      g += '<path d="M0 560 C260 510 520 540 800 560 C1060 580 1340 520 1600 550 L1600 900 L0 900Z" fill="url(#' + p + 'h2)"/>';
      g += '<ellipse cx="760" cy="596" rx="190" ry="26" fill="#8fd8e8" stroke="#6ab8cc" stroke-width="3"/><ellipse cx="720" cy="592" rx="90" ry="10" fill="#fff" opacity=".35"/>';
      g += '<path d="M0 680 C300 640 620 670 900 690 C1180 710 1400 660 1600 680 L1600 900 L0 900Z" fill="url(#' + p + 'h3)"/>';
      g += '<path d="M0 780 C300 760 700 790 1000 780 C1300 770 1450 760 1600 770 L1600 900 L0 900Z" fill="#5fa046"/>';
      g += palm(90, 640, .9) + palm(1500, 620, .85) + palm(330, 540, .5) + palm(1290, 530, .5);
      return g;
    },
    ambient: function (p) {
      return fern(40, 780, 1.1) + fern(1560, 770, 1.1, 1) + fern(560, 560, .6) + fern(1040, 566, .6, 1) + rockD(1450, 790, 1.1) + rockD(150, 820, .9) + rockD(800, 640, .6) + egg(1360, 706, 1) + egg(1388, 714, .7);
    },
    fg: function (p) { return fern(-10, 920, 1.5) + fern(1610, 920, 1.5, 1) + fern(80, 900, .9, 1); },
    fig: AK.makeFig({
      scale: 0.92, kit: DK, kinds: ['trex', 'triceratops', 'stego', 'brachio', 'anky', 'para', 'diplo'],
      sc: { trex: .86, triceratops: .9, stego: .86, brachio: .62, anky: .86, para: .7, diplo: .7 },
      extra: function (k, i) { return { v: (i % 3 === 1) ? '1' : '' }; },
      pre: function (k, sc, p) { return '<ellipse cx="0" cy="3" rx="' + f1(90 * sc) + '" ry="' + f1(11 * sc) + '" fill="url(#' + p + 'gsh)"/>'; }
    })
  });
})(window);
