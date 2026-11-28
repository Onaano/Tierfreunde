/* FLUGTIERE – Himmelswelt */
(function (root) {
  'use strict';
  var JZ = root.JZ, A = JZ.art, R = A.R, f1 = A.f1, AK = JZ.animalKit, HK = JZ.himmelKit;
  function cloudP(x, y, k, o) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')" opacity="' + (o || 1) + '"><ellipse cx="0" cy="14" rx="96" ry="10" fill="#9ac8ee" opacity=".25"/><circle cx="-52" cy="-4" r="30" fill="#fff"/><circle cx="-14" cy="-24" r="40" fill="#fff"/><circle cx="34" cy="-10" r="34" fill="#fff"/><circle cx="66" cy="2" r="24" fill="#fff"/><rect x="-82" y="-4" width="170" height="26" rx="13" fill="#fff"/><path d="M-60 12 C-20 22 30 22 74 12" stroke="#dcecfb" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/></g>';
  }
  function crown(x, y, k, c1, c2) {
    var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">';
    [[-70, 0, 70], [60, -6, 76], [0, -50, 90], [-110, 40, 58], [112, 36, 60], [-30, 30, 70], [40, 34, 70]].forEach(function (b, i) { g += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="' + (i % 2 ? c1 : c2) + '"/>'; });
    [[-70, 0, 70], [0, -50, 90], [60, -6, 76]].forEach(function (b) { g += '<circle cx="' + f1(b[0] - b[2] * .2) + '" cy="' + f1(b[1] - b[2] * .22) + '" r="' + f1(b[2] * .6) + '" fill="#9ae07e" opacity=".35"/>'; });
    return g + '</g>';
  }
  function flowerB(x, y, k, col) {
    var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><path d="M0 0 q-4 -30 0 -60" stroke="#4f9a46" stroke-width="4" fill="none" stroke-linecap="round"/>';
    for (var i = 0; i < 6; i++) g += '<ellipse cx="0" cy="-76" rx="9" ry="14" fill="' + col + '" transform="rotate(' + (i * 60) + ' 0 -62)"/>';
    return g + '<circle cx="0" cy="-62" r="8" fill="#ffd24a"/></g>';
  }
  JZ.defWorld({
    key: 'himmel', name: 'Flugtiere', short: 'Himmelswelt', seed: 41, sky: '#7fc8f2',
    alt: 'Himmelswelt mit kleinen Flugtieren', title: 'Die Flugtiere kommen heraus', idle: 'Die Flugtiere ruhen', quiet: 'Die Flugtiere warten hinter den Wolken',
    rows: [{ y: 330, s: .74, n: 6, x0: 240, x1: 1360, jx: 8, jy: 20 }, { y: 612, s: .88, n: 7, x0: 160, x1: 1440, jx: 8, jy: 18 }, { y: 846, s: 1.0, n: 7, x0: 120, x1: 1480, jx: 8, jy: 8 }],
    defs: function (p) {
      return HK.defs(p) +
        '<linearGradient id="' + p + 'sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6cc0f2"/><stop offset=".6" stop-color="#a8dcf8"/><stop offset="1" stop-color="#e4f6ff"/></linearGradient>' +
        '<radialGradient id="' + p + 'sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe0"/><stop offset=".3" stop-color="#fff2a8" stop-opacity=".9"/><stop offset="1" stop-color="#fff2a8" stop-opacity="0"/></radialGradient>';
    },
    bg: function (p) {
      var g = '<rect width="1600" height="900" fill="url(#' + p + 'sky)"/><circle cx="1330" cy="130" r="250" fill="url(#' + p + 'sun)"/>';
      var cols = ['#ff9a9a', '#ffc98a', '#fff09a', '#a8e8a8', '#9ad0ff', '#c8a8f0'];
      cols.forEach(function (c, i) { g += '<path d="M-100 760 C300 ' + (200 - i * 12) + ' 1200 ' + (200 - i * 12) + ' 1700 700" stroke="' + c + '" stroke-width="22" fill="none" opacity=".22" transform="translate(0 ' + (i * 20) + ')"/>'; });
      g += cloudP(220, 190, 1.2, .95) + cloudP(840, 110, 1, .9) + cloudP(1450, 330, 1.1, .95) + cloudP(420, 480, 1.0, .8) + cloudP(1150, 540, 1.2, .85);
      g += '<path d="M0 820 C300 780 700 800 1000 810 C1300 820 1450 790 1600 800 L1600 900 L0 900Z" fill="#fff"/><path d="M0 850 C400 830 900 860 1600 840 L1600 900 L0 900Z" fill="#eaf6ff"/>';
      return g;
    },
    ambient: function (p) {
      var g = crown(-20, 820, 1.3, '#58b85a', '#46a04e') + crown(1630, 830, 1.3, '#62c05e', '#4ca852');
      g += flowerB(380, 880, 1, '#ffb6cc') + flowerB(1240, 884, 1, '#ffe36a') + flowerB(790, 890, .8, '#c9b5ff');
      return g;
    },
    fg: function (p) { return crown(-60, 960, 1.2, '#58b85a', '#46a04e') + crown(1660, 960, 1.2, '#62c05e', '#4ca852'); },
    fig: AK.makeFig({
      scale: 0.92, kit: HK, kinds: ['eule', 'papagei', 'schmetterling', 'libelle', 'biene', 'fledermaus', 'kolibri'],
      sc: { eule: .8, papagei: .78, schmetterling: .9, libelle: 1.0, biene: .9, fledermaus: 1.0, kolibri: 1.05 },
      pre: function (k, sc, p) { return '<g opacity=".85" transform="translate(0 -4)"><ellipse cx="0" cy="8" rx="64" ry="12" fill="#fff"/><circle cx="-28" cy="2" r="14" fill="#fff"/><circle cx="2" cy="-4" r="18" fill="#fff"/><circle cx="30" cy="2" r="14" fill="#fff"/></g>'; }
    })
  });
})(window);
