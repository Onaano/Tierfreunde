/* Tierfreunde – Meerestiere: Delfin, Meeresschildkröte, Oktopus, Seepferdchen, Wal, Krabbe, bunte Fische */
(function (root) {
  'use strict';
  var JZ = root.JZ, AK = JZ.animalKit, A = JZ.art, f1 = A.f1, R = A.R, lin = AK.lin, rad = AK.rad, STK = AK.STK, STT = AK.STT;
  var H = {};
  function sw(p, id, c1, c2, c3) { return lin(p + id, [[0, c1], [.6, c2], [1, c3 || c2]]); }

  function defs(p) {
    return AK.defs(p) +
      sw(p, 'dol', '#9fd6ee', '#6ab6dc', '#4a94c6') + sw(p, 'dolB', '#f4fbff', '#dff1fa') +
      sw(p, 'tur', '#b9e08a', '#8cc66a', '#6aa955') + sw(p, 'shell', '#d9a063', '#b9783f', '#9a5f30') + sw(p, 'shellL', '#efc48a', '#dca468') +
      sw(p, 'oct', '#ffb4c8', '#f58aab', '#e0678f') + sw(p, 'octB', '#ffd9e4', '#ffc2d3') +
      sw(p, 'sea', '#ffe27a', '#ffc24a', '#f59f2e') + sw(p, 'seaB', '#fff3c4', '#ffe29a') +
      sw(p, 'whl', '#8fb8f0', '#6a95dc', '#4f78c4') + sw(p, 'whlB', '#f2f7ff', '#dbe8fb') +
      sw(p, 'crab', '#ff9a85', '#f06f5c', '#d9503f') + sw(p, 'crabB', '#ffd2c6', '#ffb7a6') +
      sw(p, 'fY', '#ffe680', '#ffbe3a', '#f59a22') + sw(p, 'fP', '#e8b6ff', '#c08aee', '#9a68d4') + sw(p, 'fB', '#9fe8e2', '#5fcfc8', '#3aaeb0') + sw(p, 'fO', '#ffc09a', '#ff8f5a', '#ee6a3a') +
      rad(p + 'bub', [[0, '#fff', .15], [.7, '#d8f6ff', .35], [1, '#fff', .8]]);
  }
  function eyes(K, xs, y, r, look, o) { return xs.map(function (x) { return K.eye(x, y, r, look, o); }).join(''); }

  H.delfin = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [1.5, .5];
    // Schwanzflosse (nach oben geschwungen)
    g += '<path d="M-92 -52 C-118 -60 -134 -84 -130 -112 C-118 -102 -106 -100 -96 -104 C-92 -92 -90 -78 -84 -70Z" fill="url(#' + p + 'dol)"' + STK + '/>';
    g += '<path d="M-130 -112 C-142 -118 -150 -112 -152 -100 C-142 -102 -134 -100 -130 -92Z" fill="url(#' + p + 'dol)"' + STK + '/>';
    var body = 'M-100 -62 C-100 -122 -34 -150 28 -142 C80 -136 104 -112 104 -88 C104 -50 70 -24 14 -22 C-40 -20 -100 -26 -100 -62Z';
    g += K.fur(body, 'url(#' + p + 'dol)', { tex: false });
    g += '<clipPath id="' + p + 'dc"><path d="' + body + '"/></clipPath><path d="M-110 -46 C-60 -64 20 -66 120 -54 L120 10 L-110 10Z" fill="url(#' + p + 'dolB)" clip-path="url(#' + p + 'dc)"/>';
    g += '<path d="' + body + '" fill="none"' + STK + '/>';
    // kurze Schnauze
    var beak = 'M92 -92 C112 -96 134 -92 138 -78 C140 -66 124 -58 100 -58 C88 -62 86 -80 92 -92Z';
    g += '<path d="' + beak + '" fill="url(#' + p + 'dol)"' + STK + '/><path d="M96 -72 C112 -66 128 -66 136 -74" fill="none" stroke="#3a2420" stroke-width="2.6" stroke-linecap="round"/>';
    g += '<path d="M-6 -140 C-10 -170 10 -186 30 -182 C22 -168 24 -150 34 -138Z" fill="url(#' + p + 'dol)"' + STK + '/>';
    g += '<path d="M6 -48 C-12 -26 -6 -6 12 0 C22 -14 32 -30 38 -44Z" fill="url(#' + p + 'dol)"' + STK + '/>';
    g += '<path d="M-50 -128 C-34 -138 -10 -140 8 -134" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".5"/>';
    g += K.eye(60, -98, 15, look, { lash: 1 }) + K.blush(70, -72, 12, 8);
    return { svg: g };
  };

  H.schildkroete = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [1.5, .4];
    [[-60, -18, 28], [60, -18, 28]].forEach(function (f) { g += '<ellipse cx="' + f[0] + '" cy="' + f[1] + '" rx="' + f[2] + '" ry="14" fill="url(#' + p + 'tur)"' + STK + '/>'; });
    g += '<path d="M-92 -6 C-92 -90 -40 -122 8 -122 C60 -122 94 -90 92 -6 C60 6 -60 6 -92 -6Z" fill="url(#' + p + 'shell)"' + STK + '/>';
    g += '<path d="M-92 -6 C-92 -90 -40 -122 8 -122 C60 -122 94 -90 92 -6 C60 6 -60 6 -92 -6Z" fill="url(#' + p + 'shade)"/>';
    var hexes = [[0, -80, 24], [-42, -64, 20], [42, -64, 20], [-22, -36, 18], [26, -36, 18], [-64, -34, 14], [66, -34, 14]];
    hexes.forEach(function (h) { g += '<ellipse cx="' + h[0] + '" cy="' + h[1] + '" rx="' + h[2] + '" ry="' + f1(h[2] * .78) + '" fill="url(#' + p + 'shellL)" stroke="#8a5a30" stroke-width="2" opacity=".95"/>'; });
    g += '<path d="M-50 -104 C-34 -116 -10 -120 10 -118" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".45"/>';
    g += '<path d="M30 -22 C20 -4 36 10 56 6 C70 0 72 -18 62 -26Z" fill="url(#' + p + 'tur)"' + STK + '/>';
    g += '<path d="M-96 -16 C-110 -20 -116 -10 -108 -4 C-102 0 -94 -2 -90 -8Z" fill="url(#' + p + 'tur)"' + STK + '/>';
    g += '<circle cx="92" cy="-58" r="38" fill="url(#' + p + 'tur)"' + STK + '/><circle cx="92" cy="-58" r="38" fill="url(#' + p + 'shade)"/>';
    g += K.eye(84, -64, 12, look, { lash: 1 }) + K.eye(112, -62, 10, look) + K.blush(80, -42, 9, 6) + K.blush(118, -42, 8, 5);
    g += '<path d="M92 -44 Q102 -36 112 -44" fill="none" stroke="#3a2420" stroke-width="2.2" stroke-linecap="round"/>';
    return { svg: g };
  };

  H.oktopus = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [0, .5];
    var tents = [[-50, -44, -92, -8, -104, 14, -78, 20], [-26, -40, -46, 0, -52, 18, -30, 22], [0, -38, 6, 6, 20, 16, 16, 4], [26, -40, 46, 0, 52, 18, 30, 22], [50, -44, 92, -8, 104, 14, 78, 20]];
    tents.forEach(function (t) {
      var d = 'M' + t[0] + ' ' + t[1] + ' C' + t[2] + ' ' + t[3] + ' ' + t[4] + ' ' + t[5] + ' ' + t[6] + ' ' + t[7];
      g += '<path d="' + d + '" fill="none" stroke="#5a4234" stroke-width="27" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="url(#' + p + 'oct)" stroke-width="21" stroke-linecap="round"/>';
      g += '<path d="' + d + '" fill="none" stroke="#ffd9e4" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 15" opacity=".8"/>';
    });
    var head = 'M0 -176 C52 -176 76 -142 72 -100 C70 -70 52 -40 0 -36 C-52 -40 -70 -70 -72 -100 C-76 -142 -52 -176 0 -176Z';
    g += K.fur(head, 'url(#' + p + 'oct)', { tex: false });
    [[-26, -150, 5], [8, -156, 4], [34, -138, 6], [-44, -128, 4], [20, -172, 3]].forEach(function (d) { g += '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="' + d[2] + '" fill="#ffd9e4" opacity=".7"/>'; });
    g += '<path d="M-40 -158 C-26 -170 -6 -172 8 -170" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".5"/>';
    g += eyes(K, [-26, 26], -96, 14, look, { lash: 1 }) + K.blush(-46, -72, 11, 7) + K.blush(46, -72, 11, 7);
    g += K.mouth(0, -72, 11, { open: o.mood !== 'closed' });
    return { svg: g };
  };

  H.seepferdchen = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [1.5, .5];
    g += '<path d="M-8 -20 C-40 -20 -44 -52 -20 -56 C-6 -58 -4 -46 -14 -44" fill="none" stroke="#f59f2e" stroke-width="16" stroke-linecap="round"/><path d="M-8 -20 C-40 -20 -44 -52 -20 -56 C-6 -58 -4 -46 -14 -44" fill="none" stroke="url(#' + p + 'sea)" stroke-width="11" stroke-linecap="round"/>';
    var body = 'M-26 -48 C-34 -80 -18 -100 -22 -128 C-26 -150 -6 -160 14 -150 C22 -146 28 -150 54 -146 C66 -144 66 -128 54 -126 C40 -124 38 -118 34 -108 C40 -84 36 -60 24 -44 C10 -22 -20 -26 -26 -48Z';
    g += K.fur(body, 'url(#' + p + 'sea)', { tex: false });
    g += '<path d="M-14 -50 C-20 -76 -6 -96 -10 -124 C-12 -138 4 -146 14 -138 C20 -146 36 -134 30 -120" fill="none" stroke="#fff3c4" stroke-width="0" />';
    for (var i = 0; i < 6; i++) g += '<path d="M' + (-20 + i * 1.5) + ' ' + (-52 - i * 12) + ' q16 -4 40 ' + (i % 2 ? 2 : -2) + '" fill="none" stroke="#f59f2e" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>';
    g += '<path d="M-24 -100 C-52 -112 -56 -80 -36 -76 C-26 -74 -24 -84 -24 -92Z" fill="url(#' + p + 'fP)"' + STT + ' opacity=".95"/>';
    g += '<path d="M16 -128 C-8 -150 -30 -130 -12 -112" fill="none" stroke="#f59f2e" stroke-width="3" stroke-linecap="round" opacity="0"/>';
    g += '<path d="M-14 -152 C-22 -172 -2 -178 6 -164 C-2 -172 -12 -164 -8 -152Z" fill="#f59f2e"' + STT + '/>';
    g += K.eye(10, -136, 11, look, { lash: 1 }) + K.blush(20, -118, 9, 6) + '<path d="M44 -132 Q54 -130 56 -138" fill="none" stroke="#3a2420" stroke-width="2" stroke-linecap="round"/>';
    return { svg: '<g transform="scale(1.5) translate(-4 0)">' + g + '</g>' };
  };

  H.wal = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [1.4, .5];
    // Fontäne
    g += '<g fill="none" stroke="#bfe9ff" stroke-width="5" stroke-linecap="round" opacity=".9"><path d="M60 -128 C60 -158 40 -168 28 -160"/><path d="M60 -128 C60 -158 80 -168 92 -160"/><path d="M60 -128 L60 -166"/></g>';
    g += '<path d="M-96 -52 C-124 -64 -136 -96 -126 -118 C-112 -104 -100 -108 -92 -114 C-92 -100 -88 -86 -84 -76Z" fill="url(#' + p + 'whl)"' + STK + '/>';
    var body = 'M-96 -48 C-96 -130 -30 -146 28 -134 C84 -122 118 -86 108 -50 C98 -14 40 6 -26 4 C-66 2 -96 -12 -96 -48Z';
    g += K.fur(body, 'url(#' + p + 'whl)', { tex: false });
    g += '<clipPath id="' + p + 'wc"><path d="' + body + '"/></clipPath><path d="M-100 -30 C-40 -20 40 -34 110 -62 L120 20 L-100 20Z" fill="url(#' + p + 'whlB)" clip-path="url(#' + p + 'wc)"/>';
    for (var i = 0; i < 5; i++) g += '<path d="M' + (-20 + i * 16) + ' ' + (-24 + i * -3) + ' q8 10 22 4" fill="none" stroke="#9db8e6" stroke-width="2" stroke-linecap="round" opacity=".6" clip-path="url(#' + p + 'wc)"/>';
    g += '<path d="' + body + '" fill="none"' + STK + '/>';
    g += '<path d="M20 -24 C4 -10 8 8 22 10 C34 -2 40 -16 46 -26Z" fill="url(#' + p + 'whl)"' + STK + '/>';
    g += '<path d="M-30 -122 C-24 -128 -4 -132 10 -128" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".45"/>';
    g += K.eye(62, -78, 14, look, { lash: 1 }) + K.blush(76, -50, 13, 8) + '<path d="M70 -44 Q92 -28 108 -48" fill="none" stroke="#3a2420" stroke-width="2.6" stroke-linecap="round"/>';
    return { svg: g };
  };

  H.krabbe = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [0, .6];
    [-1, 1].forEach(function (s) {
      for (var i = 0; i < 3; i++) g += '<path d="M' + (s * 40) + ' ' + (-30 + i * 4) + ' C' + (s * 66) + ' ' + (-34 + i * 8) + ' ' + (s * 78) + ' ' + (-14 + i * 6) + ' ' + (s * (84 + i * 4)) + ' ' + (2) + '" fill="none" stroke="#d9503f" stroke-width="9" stroke-linecap="round"/><path d="M' + (s * 40) + ' ' + (-30 + i * 4) + ' C' + (s * 66) + ' ' + (-34 + i * 8) + ' ' + (s * 78) + ' ' + (-14 + i * 6) + ' ' + (s * (84 + i * 4)) + ' ' + (2) + '" fill="none" stroke="url(#' + p + 'crab)" stroke-width="5" stroke-linecap="round"/>';
      // Arm + Schere
      g += '<path d="M' + (s * 44) + ' -58 C' + (s * 76) + ' -70 ' + (s * 84) + ' -92 ' + (s * 78) + ' -104" fill="none" stroke="#d9503f" stroke-width="13" stroke-linecap="round"/><path d="M' + (s * 44) + ' -58 C' + (s * 76) + ' -70 ' + (s * 84) + ' -92 ' + (s * 78) + ' -104" fill="none" stroke="url(#' + p + 'crab)" stroke-width="8" stroke-linecap="round"/>';
      g += '<path d="M' + (s * 78) + ' -104 C' + (s * 52) + ' -128 ' + (s * 62) + ' -160 ' + (s * 80) + ' -150 C' + (s * 86) + ' -146 ' + (s * 80) + ' -134 ' + (s * 90) + ' -134 C' + (s * 104) + ' -148 ' + (s * 108) + ' -120 ' + (s * 98) + ' -106 C' + (s * 92) + ' -98 ' + (s * 84) + ' -98 ' + (s * 78) + ' -104Z" fill="url(#' + p + 'crab)"' + STK + '/>';
      g += '<path d="M' + (s * 70) + ' -138 q' + (s * 4) + ' -6 ' + (s * 10) + ' -4" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".55"/>';
    });
    var body = 'M-58 -32 C-66 -78 -30 -102 0 -102 C30 -102 66 -78 58 -32 C40 -4 -40 -4 -58 -32Z';
    g += K.fur(body, 'url(#' + p + 'crab)', { tex: false });
    g += '<path d="M-40 -90 C-24 -98 -4 -100 12 -98" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".5"/>';
    g += '<path d="M-20 -98 v-14 M20 -98 v-14" stroke="#d9503f" stroke-width="6" stroke-linecap="round"/><circle cx="-20" cy="-116" r="14" fill="#fff"' + STK + '/><circle cx="20" cy="-116" r="14" fill="#fff"' + STK + '/>';
    g += eyes(K, [-20, 20], -114, 10, look, {}) + K.blush(-40, -52, 10, 6.5) + K.blush(40, -52, 10, 6.5) + K.mouth(0, -56, 12, { open: true });
    return { svg: g };
  };

  H.fisch = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [1.4, .4], c = o.c || 'fY', fin = { fY: '#f59a22', fP: '#9a68d4', fB: '#3aaeb0', fO: '#ee6a3a' }[c];
    g += '<path d="M-64 -70 C-96 -100 -108 -98 -112 -90 C-102 -78 -102 -62 -112 -50 C-108 -42 -96 -40 -64 -70Z" fill="' + fin + '"' + STK + '/>';
    var body = 'M-70 -70 C-70 -122 -16 -136 30 -124 C70 -114 94 -92 90 -66 C86 -38 52 -8 8 -10 C-40 -12 -70 -34 -70 -70Z';
    g += K.fur(body, 'url(#' + p + c + ')', { tex: false });
    g += '<clipPath id="' + p + 'fc' + c + '"><path d="' + body + '"/></clipPath><g clip-path="url(#' + p + 'fc' + c + ')" opacity=".5"><path d="M-30 -130 C-10 -100 -10 -40 -30 -6" stroke="#fff" stroke-width="12" fill="none"/><path d="M10 -130 C30 -100 30 -40 10 -6" stroke="#fff" stroke-width="12" fill="none"/></g>';
    g += '<path d="' + body + '" fill="none"' + STK + '/>';
    g += '<path d="M-14 -122 C-8 -150 20 -150 34 -122Z" fill="' + fin + '"' + STT + '/><path d="M-4 -26 C-14 -6 6 6 20 -12Z" fill="' + fin + '"' + STT + '/>';
    g += '<path d="M-40 -110 C-24 -122 -2 -124 14 -120" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".55"/>';
    g += K.eye(46, -80, 13, look, { lash: 1 }) + K.blush(56, -56, 10, 6.5) + '<path d="M66 -56 Q78 -48 86 -58" fill="none" stroke="#3a2420" stroke-width="2.3" stroke-linecap="round"/>';
    return { svg: g };
  };

  JZ.meerKit = { H: H, defs: defs };
})(window);
