/* Tierfreunde – Waldtiere: Fuchs, Reh, Igel, Hase (Kawaii-Kinderbuchstil, selbst gezeichnetes SVG) */
(function (root) {
  'use strict';
  var JZ = root.JZ = root.JZ || {};
  var A = JZ.art, R = A.R, f1 = A.f1;
  var LN = '#6a4636';                       // feine, warme Kontur
  var STK = ' stroke="' + LN + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
  var STT = ' stroke="' + LN + '" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';

  /* ---------- gemeinsame Definitionen (Verläufe, Fell-Textur, Augen, Wangen) ---------- */
  function lin(id, stops, x1, y1, x2, y2) {
    return '<linearGradient id="' + id + '" x1="' + (x1 || 0) + '" y1="' + (y1 || 0) + '" x2="' + (x2 == null ? 0 : x2) + '" y2="' + (y2 == null ? 1 : y2) + '">' +
      stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : '') + '/>'; }).join('') + '</linearGradient>';
  }
  function rad(id, stops, cx, cy, r) {
    return '<radialGradient id="' + id + '" cx="' + (cx == null ? .5 : cx) + '" cy="' + (cy == null ? .5 : cy) + '" r="' + (r == null ? .5 : r) + '">' +
      stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : '') + '/>'; }).join('') + '</radialGradient>';
  }
  function animalDefs(p) {
    return '' +
      lin(p + 'fox', [[0, '#fbbf6a'], [.55, '#f4a04a'], [1, '#e2742c']]) +
      lin(p + 'foxT', [[0, '#fbbf6a'], [.5, '#f1923f'], [.78, '#e2742c'], [.79, '#fff6e4'], [1, '#ffeccc']], 0, 1, 1, 0) +
      lin(p + 'foxEar', [[0, '#8a5240'], [.2, '#8a5240'], [.21, '#f4a04a'], [1, '#e8802e']]) +
      lin(p + 'cream', [[0, '#fffaf0'], [1, '#fbe9cd']]) +
      lin(p + 'sock', [[0, '#8a5a48'], [1, '#5e3a30']]) +
      lin(p + 'deer', [[0, '#e9b783'], [.6, '#d99c62'], [1, '#c5834a']]) +
      lin(p + 'deerB', [[0, '#f8e6c8'], [1, '#f1d3a4']]) +
      lin(p + 'hog', [[0, '#a87c5c'], [.6, '#7e5740'], [1, '#5d3f2e']]) +
      lin(p + 'hogF', [[0, '#fbe3c6'], [1, '#f1c99c']]) +
      lin(p + 'bun', [[0, '#f9ecd8'], [.6, '#efd3b0'], [1, '#e0b98f']]) +
      lin(p + 'bunEar', [[0, '#e9c9a3'], [1, '#d9ad82']]) +
      lin(p + 'pinkIn', [[0, '#fbc9cf'], [1, '#f4a6b4']]) +
      lin(p + 'sq', [[0, '#e8a060'], [.6, '#d4823f'], [1, '#b86530']]) +
      lin(p + 'sqT', [[0, '#e8a060'], [1, '#c4703a']], 0, 1, 1, 0) +
      lin(p + 'rac', [[0, '#cfcac4'], [.6, '#b4aea8'], [1, '#948e8a']]) +
      lin(p + 'racD', [[0, '#5a5250'], [1, '#3a3433']]) +
      lin(p + 'boar', [[0, '#b88a68'], [.6, '#946a4c'], [1, '#76523a']]) +
      lin(p + 'snout', [[0, '#f7c6c0'], [1, '#eea29e']]) +
      rad(p + 'eye', [[0, '#8a5a4a'], [.55, '#4a2f2b'], [1, '#2a1b1a']], .5, .38, .62) +
      rad(p + 'blush', [[0, '#ff8fa3', .85], [.6, '#ff9fb0', .45], [1, '#ffb0bd', 0]]) +
      rad(p + 'glow', [[0, '#fff', .55], [1, '#fff', 0]], .35, .3, .7) +
      '<pattern id="' + p + 'fur" width="26" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">' +
      '<path d="M3 6 q2 -5 4 0 M16 4 q2 -5 4 0 M9 17 q2 -5 4 0 M22 15 q2 -5 4 0" fill="none" stroke="#8a4a22" stroke-width="1.3" stroke-linecap="round" opacity=".42"/></pattern>' +
      '<pattern id="' + p + 'spk" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M2 12 L5 2 M9 13 L11 3" stroke="#3a261c" stroke-width="1.2" opacity=".35"/></pattern>';
  }

  /* ---------- Zeichen-Bausteine ---------- */
  function Kit(p, o0) {
    var K = { mood: o0 && o0.mood };
    /* Fläche mit Kontur, weicher Schattierung, Fell-Textur und Glanzlicht */
    K.fur = function (d, fill, o) {
      o = o || {}; var s = '<path d="' + d + '" fill="' + fill + '"' + STK + '/>';
      s += '<path d="' + d + '" fill="url(#' + p + 'shade)"/>';
      if (o.tex !== false) s += '<path d="' + d + '" fill="url(#' + p + 'fur)" opacity="' + (o.texO || .55) + '"/>';
      if (o.glow !== false) s += '<path d="' + d + '" fill="url(#' + p + 'glow)" opacity="' + (o.glowO || .7) + '"/>';
      return s;
    };
    K.plain = function (d, fill, o) { o = o || {}; return '<path d="' + d + '" fill="' + fill + '"' + (o.line === false ? '' : STK) + (o.op ? ' opacity="' + o.op + '"' : '') + '/>'; };
    /* Große Kulleraugen mit zwei Lichtreflexen. look: [dx,dy] Blickrichtung */
    K.eye = function (x, y, r, look, o) {
      o = o || {}; look = look || [0, 0]; if (K.mood === 'closed') o.closed = true;
      var g = '<g class="eye">';
      if (o.closed) return g + '<path d="M' + f1(x - r * .95) + ' ' + f1(y + r * .1) + ' Q' + x + ' ' + f1(y - r * 1.25) + ' ' + f1(x + r * .95) + ' ' + f1(y + r * .1) + '" fill="none" stroke="#3a2420" stroke-width="2.6" stroke-linecap="round"/></g>';
      g += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + f1(r * .86) + '" ry="' + f1(r * 1.04) + '" fill="url(#' + p + 'eye)"/>';
      g += '<ellipse cx="' + f1(x + look[0]) + '" cy="' + f1(y + look[1] + r * .46) + '" rx="' + f1(r * .55) + '" ry="' + f1(r * .3) + '" fill="#c98a6a" opacity=".55"/>';
      g += '<circle cx="' + f1(x + look[0] + r * .3) + '" cy="' + f1(y + look[1] - r * .36) + '" r="' + f1(r * .36) + '" fill="#fff"/>';
      g += '<circle cx="' + f1(x + look[0] - r * .3) + '" cy="' + f1(y + look[1] + r * .34) + '" r="' + f1(r * .17) + '" fill="#fff" opacity=".92"/>';
      if (o.lid) g += '<path d="M' + f1(x - r * .95) + ' ' + f1(y - r * .1) + ' Q' + x + ' ' + f1(y - r * 1.5) + ' ' + f1(x + r * .95) + ' ' + f1(y - r * .1) + ' Z" fill="' + o.lid + '" stroke="' + LN + '" stroke-width="1.6"/>';
      if (o.lash) g += '<path d="M' + f1(x - r * .9) + ' ' + f1(y - r * .5) + ' q' + f1(-r * .3) + ' ' + f1(-r * .1) + ' ' + f1(-r * .4) + ' ' + f1(-r * .35) + '" fill="none" stroke="#3a2420" stroke-width="2" stroke-linecap="round"/>';
      return g + '</g>';
    };
    K.blush = function (x, y, rx, ry) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="url(#' + p + 'blush)"/>'; };
    K.nose = function (x, y, w, h, col) {
      col = col || '#4a2c2a';
      return '<path d="M' + f1(x - w / 2) + ' ' + y + ' Q' + x + ' ' + f1(y - h * .5) + ' ' + f1(x + w / 2) + ' ' + y + ' Q' + f1(x + w * .35) + ' ' + f1(y + h) + ' ' + x + ' ' + f1(y + h) + ' Q' + f1(x - w * .35) + ' ' + f1(y + h) + ' ' + f1(x - w / 2) + ' ' + y + 'Z" fill="' + col + '"/>' +
        '<ellipse cx="' + f1(x - w * .15) + '" cy="' + f1(y + h * .08) + '" rx="' + f1(w * .17) + '" ry="' + f1(h * .12) + '" fill="#fff" opacity=".6"/>';
    };
    K.mouth = function (x, y, w, o) {
      o = o || {};
      if (o.open) return '<path d="M' + f1(x - w * .55) + ' ' + y + ' Q' + x + ' ' + f1(y + w * 1.1) + ' ' + f1(x + w * .55) + ' ' + y + ' Z" fill="#a8475a" stroke="#3a2420" stroke-width="1.8" stroke-linejoin="round"/><ellipse cx="' + x + '" cy="' + f1(y + w * .55) + '" rx="' + f1(w * .25) + '" ry="' + f1(w * .16) + '" fill="#f58a98"/>';
      return '<path d="M' + x + ' ' + f1(y - w * .55) + ' L' + x + ' ' + f1(y - w * .15) + ' M' + f1(x - w * .6) + ' ' + f1(y - w * .1) + ' Q' + f1(x - w * .3) + ' ' + f1(y + w * .5) + ' ' + x + ' ' + f1(y - w * .15) + ' Q' + f1(x + w * .3) + ' ' + f1(y + w * .5) + ' ' + f1(x + w * .6) + ' ' + f1(y - w * .1) + '" fill="none" stroke="#3a2420" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
    };
    K.shadow = function (rx) { return '<ellipse cx="0" cy="3" rx="' + rx + '" ry="' + f1(rx * .16) + '" fill="url(#' + p + 'gsh)"/>'; };
    /* kleine Fell-Zotteln als Zierlinien */
    K.tufts = function (list, col) { return '<g fill="none" stroke="' + (col || '#c76a22') + '" stroke-width="1.8" stroke-linecap="round" opacity=".55">' + list.map(function (t) { return '<path d="M' + t[0] + ' ' + t[1] + ' q' + t[2] + ' ' + t[3] + ' ' + t[4] + ' ' + t[5] + '"/>'; }).join('') + '</g>'; };
    return K;
  }

  var H = {};   // Tier-Funktionen: (p, o) -> SVG

  /* ============================== FUCHS ============================== */
  H.fuchs = function (p, o) {
    o = o || {}; var K = Kit(p, o), g = '', look = o.look || [1.6, 0.6], tilt = o.tilt == null ? -5 : o.tilt;
    var tail = 'M26 -10 C74 12 130 -6 124 -62 C121 -90 104 -108 84 -108 C94 -84 80 -52 44 -42 Z';
    g += K.plain(tail, 'url(#' + p + 'foxT)') + K.plain(tail, 'url(#' + p + 'fur)', { line: false, op: .5 }) + '<path d="' + tail + '" fill="url(#' + p + 'shade)"/>';
    g += K.tufts([[96, -96, 8, 8, 6, 18], [112, -80, 4, 10, 2, 20], [90, -30, 10, 4, 22, 2]], '#d46a24');
    // Körper
    var body = 'M-42 -6 C-56 -38 -46 -84 -18 -94 L18 -94 C46 -84 56 -38 42 -6 C20 6 -20 6 -42 -6 Z';
    g += K.fur(body, 'url(#' + p + 'fox)');
    // Vorderpfoten
    [-1, 1].forEach(function (s) {
      var x = s * 17;
      g += '<path d="M' + (x - 9) + ' -46 C' + (x - 11) + ' -28 ' + (x - 11) + ' -12 ' + (x - 11) + ' -4 C' + (x - 11) + ' 4 ' + (x + 11) + ' 4 ' + (x + 11) + ' -4 C' + (x + 11) + ' -14 ' + (x + 10) + ' -30 ' + (x + 8) + ' -46Z" fill="url(#' + p + 'fox)"' + STK + '/>';
      g += '<path d="M' + (x - 10.5) + ' -14 C' + (x - 11) + ' 6 ' + (x + 11) + ' 6 ' + (x + 10.5) + ' -14 C' + (x + 4) + ' -10 ' + (x - 4) + ' -17 ' + (x - 10.5) + ' -14Z" fill="url(#' + p + 'sock)"' + STT + '/>';
      g += '<path d="M' + (x - 3) + ' 2 v-5 M' + (x + 3) + ' 2 v-5" stroke="#2a1812" stroke-width="1.4" stroke-linecap="round" opacity=".5"/>';
    });
    // Brustlatz
    g += '<path d="M-22 -92 L-14 -82 L-8 -92 L0 -80 L8 -92 L14 -82 L22 -92 C30 -66 24 -30 0 -22 C-24 -30 -30 -66 -22 -92Z" fill="url(#' + p + 'cream)"' + STT + '/>';
    g += '<path d="M-22 -92 L-14 -82 L-8 -92 L0 -80 L8 -92 L14 -82 L22 -92 C30 -66 24 -30 0 -22 C-24 -30 -30 -66 -22 -92Z" fill="url(#' + p + 'shade)" opacity=".6"/>';
    // Hinterpfoten (Sitzhaltung)
    [-1, 1].forEach(function (s) {
      g += K.fur('M' + (s * 30) + ' -2 C' + (s * 52) + ' -4 ' + (s * 58) + ' -34 ' + (s * 42) + ' -42 C' + (s * 30) + ' -46 ' + (s * 22) + ' -30 ' + (s * 24) + ' -12 Z', 'url(#' + p + 'fox)');
      g += '<path d="M' + (s * 26) + ' -4 C' + (s * 38) + ' -12 ' + (s * 54) + ' -10 ' + (s * 56) + ' -4 C' + (s * 54) + ' 3 ' + (s * 30) + ' 4 ' + (s * 26) + ' -4Z" fill="url(#' + p + 'sock)"' + STT + '/>';
      g += '<path d="M' + (s * 40) + ' -2 v-4 M' + (s * 47) + ' -2 v-4" stroke="#3a2420" stroke-width="1.5" stroke-linecap="round" opacity=".6"/>';
    });
    // Kopf
    var head = 'M0 -168 C32 -168 54 -148 58 -124 C61 -114 65 -106 72 -100 L60 -96 L68 -86 L50 -86 C40 -74 20 -70 0 -70 C-20 -70 -40 -74 -50 -86 L-68 -86 L-60 -96 L-72 -100 C-65 -106 -61 -114 -58 -124 C-54 -148 -32 -168 0 -168 Z';
    var cheeks = 'M-72 -100 L-58 -101 C-44 -94 -30 -100 -16 -104 C-8 -107 -4 -103 0 -103 C4 -103 8 -107 16 -104 C30 -100 44 -94 58 -101 L72 -100 L60 -96 L68 -86 L50 -86 C40 -74 20 -70 0 -70 C-20 -70 -40 -74 -50 -86 L-68 -86 L-60 -96 Z';
    var earL = 'M-50 -146 C-62 -176 -54 -200 -44 -208 C-30 -196 -16 -182 -8 -164 Z';
    var earR = 'M50 -146 C62 -176 54 -200 44 -208 C30 -196 16 -182 8 -164 Z';
    var innL = 'M-44 -152 C-50 -172 -46 -190 -42 -194 C-34 -186 -24 -176 -18 -164 Z';
    var innR = 'M44 -152 C50 -172 46 -190 42 -194 C34 -186 24 -176 18 -164 Z';
    var hd = '<g transform="rotate(' + tilt + ' 0 -90)">';
    hd += '<path d="' + earL + '" fill="url(#' + p + 'foxEar)"' + STK + '/><path d="' + innL + '" fill="url(#' + p + 'pinkIn)" opacity=".95"/>';
    hd += '<path d="' + earR + '" fill="url(#' + p + 'foxEar)"' + STK + '/><path d="' + innR + '" fill="url(#' + p + 'pinkIn)" opacity=".95"/>';
    hd += '<path d="M-44 -166 q-3 8 -1 14 M-38 -168 q-3 8 0 14 M44 -166 q3 8 1 14 M38 -168 q3 8 0 14" fill="none" stroke="#fff6e4" stroke-width="1.6" stroke-linecap="round" opacity=".75"/>';
    hd += K.fur(head, 'url(#' + p + 'fox)', { texO: .45 });
    hd += '<g><clipPath id="' + p + 'fxh"><path d="' + head + '"/></clipPath><path d="' + cheeks + '" fill="url(#' + p + 'cream)" clip-path="url(#' + p + 'fxh)"/>' +
      '<path d="' + cheeks + '" fill="url(#' + p + 'shade)" opacity=".5" clip-path="url(#' + p + 'fxh)"/></g>';
    hd += '<path d="' + head + '" fill="none"' + STK + '/>';
    hd += K.tufts([[-62, -94, -2, 4, 6, 6], [62, -94, 2, 4, -6, 6]], '#e0a070');
    hd += K.eye(-25, -118, 11.5, look, { lash: 1 }) + K.eye(25, -118, 11.5, look);
    hd += K.blush(-42, -100, 11, 7) + K.blush(42, -100, 11, 7);
    hd += K.nose(0, -100, 12, 8.5) + K.mouth(0, -88, 9);
    hd += '<path d="M-18 -98 l-9 2 M-18 -94 l-10 5 M18 -98 l9 2 M18 -94 l10 5" stroke="#8a6a5a" stroke-width="1" stroke-linecap="round" opacity=".45"/>';
    hd += '</g>';
    g += hd;
    return { svg: g, w: 150, h: 210 };
  };

  /* ============================== REH ============================== */
  H.reh = function (p, o) {
    o = o || {}; var K = Kit(p, o), g = '', look = o.look || [-1.2, 0.6], tilt = o.tilt == null ? 4 : o.tilt;
    // Beine
    var legs = [[-34, 1], [-18, 0], [20, 0], [36, 1]];
    legs.forEach(function (l, k) {
      var x = l[0], back = l[1];
      g += '<path d="M' + (x - 7) + ' -44 L' + (x - 6) + ' -6 L' + (x + 6) + ' -6 L' + (x + 7) + ' -44 Z" fill="url(#' + p + 'deer)"' + STK + (back ? ' opacity="1"' : '') + '/>';
      g += '<path d="M' + (x - 7.5) + ' -10 L' + (x - 7) + ' 0 Q' + x + ' 5 ' + (x + 7) + ' 0 L' + (x + 7.5) + ' -10 Z" fill="#6e4a3a"' + STT + '/>';
      g += '<path d="M' + x + ' -4 v4" stroke="#3a2420" stroke-width="1.2" opacity=".5"/>';
    });
    // kleiner Wedel
    g += '<path d="M44 -64 C58 -70 62 -60 56 -50 C52 -46 46 -48 42 -52 Z" fill="url(#' + p + 'cream)"' + STK + '/>';
    // Körper
    var body = 'M-54 -46 C-68 -74 -44 -100 -4 -100 C38 -100 66 -82 60 -54 C56 -34 30 -28 0 -28 C-28 -28 -48 -32 -54 -46 Z';
    g += K.fur(body, 'url(#' + p + 'deer)', { texO: .35 });
    g += '<path d="M-46 -46 C-34 -30 34 -30 54 -48 C50 -34 26 -26 0 -26 C-24 -26 -40 -30 -46 -46Z" fill="url(#' + p + 'deerB)" opacity=".9"/>';
    // Tupfen
    var rr = R(5), sp = '';
    [[-26, -76, 5], [-8, -80, 4.4], [12, -78, 5.4], [30, -70, 4.6], [-34, -62, 4], [-14, -66, 5], [6, -62, 4.2], [24, -56, 5], [40, -60, 3.6]].forEach(function (t) {
      sp += '<ellipse cx="' + t[0] + '" cy="' + t[1] + '" rx="' + t[2] + '" ry="' + f1(t[2] * .8) + '" fill="#fff8ea" opacity=".95" transform="rotate(' + f1(rr() * 40 - 20) + ' ' + t[0] + ' ' + t[1] + ')"/>';
    });
    g += sp;
    // Hals + Kopf
    g += '<path d="M-30 -84 C-26 -100 -22 -112 -20 -120 L22 -120 C24 -108 30 -96 34 -84 Z" fill="url(#' + p + 'deer)"/>';
    var hd = '<g transform="translate(0 8) rotate(' + tilt + ' 0 -100) translate(0 -100) scale(1.2) translate(0 100)">';
    [-1, 1].forEach(function (sd) {
      var tr = 'translate(' + (sd * 42) + ' -146) rotate(' + (sd * 52) + ')';
      hd += '<g transform="' + tr + '"><ellipse cx="0" cy="-12" rx="20" ry="28" fill="url(#' + p + 'deer)"' + STK + '/>' +
        '<ellipse cx="0" cy="-10" rx="12" ry="20" fill="url(#' + p + 'pinkIn)"/><ellipse cx="-3" cy="-20" rx="3.5" ry="9" fill="#fff" opacity=".35"/>' +
        '</g>';
    });
    var head = 'M0 -158 C30 -158 46 -142 46 -122 C46 -102 32 -80 0 -80 C-32 -80 -46 -102 -46 -122 C-46 -142 -30 -158 0 -158 Z';
    hd += K.fur(head, 'url(#' + p + 'deer)', { texO: .3 });
    hd += '<clipPath id="' + p + 'dh"><path d="' + head + '"/></clipPath>';
    hd += '<ellipse cx="0" cy="-92" rx="27" ry="19" fill="url(#' + p + 'deerB)" clip-path="url(#' + p + 'dh)"/>';
    hd += '<path d="M0 -158 C-8 -144 -6 -134 0 -128 C6 -134 8 -144 0 -158Z" fill="#c98a56" opacity=".35" clip-path="url(#' + p + 'dh)"/>';
    hd += '<path d="' + head + '" fill="none"' + STK + '/>';
    hd += K.eye(-22, -120, 11.5, look, { lash: 1 }) + K.eye(22, -120, 11.5, look);
    hd += K.blush(-35, -100, 10, 6.4) + K.blush(35, -100, 10, 6.4);
    hd += '<ellipse cx="0" cy="-95" rx="9.5" ry="7" fill="#5a3a3a"' + '/><ellipse cx="-3" cy="-97" rx="3" ry="1.8" fill="#fff" opacity=".65"/>';
    hd += '<path d="M0 -88 v4 M-7 -83 Q-3.5 -78 0 -84 Q3.5 -78 7 -83" fill="none" stroke="#3a2420" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
    hd += '<path d="M-34 -140 q4 -4 9 -2 M34 -140 q-4 -4 -9 -2" fill="none" stroke="#a8683a" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>';
    hd += '</g>';
    g += hd;
    return { svg: g, w: 190, h: 170 };
  };

  /* ============================== IGEL ============================== */
  H.igel = function (p, o) {
    o = o || {}; var K = Kit(p, o), g = '', look = o.look || [0.4, -0.3], rr = R(33);
    // Stacheln (zwei Lagen), Kuppel
    var cx = 0, cy = -58, rx = 70, ry = 62, i, a, spikes = '';
    function ring(n, push, col, lenA, lenB, sw) {
      var s = '';
      for (i = 0; i < n; i++) {
        a = Math.PI * (1.02 + 0.96 * i / (n - 1)) + (rr() - .5) * .04;
        var a2 = a + Math.PI * .96 / (n - 1) * .55, len = lenA + rr() * lenB;
        var bx = cx + Math.cos(a) * (rx - push), by = cy + Math.sin(a) * (ry - push);
        var b2x = cx + Math.cos(a2) * (rx - push), b2y = cy + Math.sin(a2) * (ry - push);
        var mx = (bx + b2x) / 2 + Math.cos((a + a2) / 2) * len, my = (by + b2y) / 2 + Math.sin((a + a2) / 2) * len;
        s += '<path d="M' + f1(bx) + ' ' + f1(by) + ' L' + f1(mx) + ' ' + f1(my) + ' L' + f1(b2x) + ' ' + f1(b2y) + 'Z" fill="' + col + '"' + STT + '/>';
      }
      return s;
    }
    var dome = 'M' + (cx - rx) + ' ' + (cy + 6) + ' C' + (cx - rx - 2) + ' ' + (cy - ry * .9) + ' ' + (cx - rx * .5) + ' ' + (cy - ry) + ' ' + cx + ' ' + (cy - ry) + ' C' + (cx + rx * .5) + ' ' + (cy - ry) + ' ' + (cx + rx + 2) + ' ' + (cy - ry * .9) + ' ' + (cx + rx) + ' ' + (cy + 6) + ' C' + (cx + rx - 8) + ' ' + (cy + 44) + ' ' + (cx - rx + 8) + ' ' + (cy + 44) + ' ' + (cx - rx) + ' ' + (cy + 6) + 'Z';
    g += ring(30, 2, '#6a4636', 16, 8) + ring(26, 9, '#8a6248', 14, 7) ;
    g += K.fur(dome, 'url(#' + p + 'hog)', { tex: false, glow: false });
    g += '<path d="' + dome + '" fill="url(#' + p + 'spk)"/>';
    g += ring(22, 24, '#a07858', 12, 6) + ring(14, 40, '#c19a73', 10, 5);
    // Füßchen
    [-1, 1].forEach(function (s) {
      g += K.fur('M' + (s * 14) + ' -6 C' + (s * 14) + ' -18 ' + (s * 34) + ' -18 ' + (s * 36) + ' -6 C' + (s * 38) + ' 4 ' + (s * 16) + ' 6 ' + (s * 14) + ' -6Z', 'url(#' + p + 'hogF)', { tex: false });
      g += '<path d="M' + (s * 22) + ' 0 v-4 M' + (s * 29) + ' 0 v-4" stroke="#6a4636" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>';
    });
    // Gesicht (Vorderansicht, rundes Gesichtchen)
    var face = 'M0 -92 C30 -92 50 -72 50 -48 C50 -26 30 -14 0 -14 C-30 -14 -50 -26 -50 -48 C-50 -72 -30 -92 0 -92Z';
    g += K.fur(face, 'url(#' + p + 'hogF)', { tex: false, glowO: .6 });
    g += '<path d="M0 -92 C-30 -92 -50 -72 -50 -48 C-34 -66 -16 -74 0 -74 C16 -74 34 -66 50 -48 C50 -72 30 -92 0 -92Z" fill="#a07858" opacity=".0"/>';
    // Öhrchen
    [-1, 1].forEach(function (s) {
      g += '<ellipse cx="' + (s * 40) + '" cy="-74" rx="11" ry="12" fill="url(#' + p + 'hogF)"' + STK + '/><ellipse cx="' + (s * 40) + '" cy="-73" rx="6" ry="7" fill="url(#' + p + 'pinkIn)"/>';
    });
    g += K.fur(face, 'url(#' + p + 'hogF)', { tex: false, glowO: .6 });
    // Fell-Stirn
    g += '<path d="M-46 -56 C-44 -80 -26 -92 0 -92 C26 -92 44 -80 46 -56 C34 -70 22 -66 14 -76 C6 -66 -6 -66 -14 -76 C-22 -66 -34 -70 -46 -56Z" fill="#b08868"' + STT + '/>';
    g += K.eye(-20, -52, 10.5, look, { lash: 1 }) + K.eye(20, -52, 10.5, look);
    g += K.blush(-34, -36, 9.5, 6) + K.blush(34, -36, 9.5, 6);
    g += K.nose(0, -42, 13, 10, '#3e2826') + K.mouth(0, -28, 9);
    g += '<path d="M-26 -46 l-8 -1 M-27 -41 l-9 3 M26 -46 l8 -1 M27 -41 l9 3" stroke="#8a6a5a" stroke-width="1" stroke-linecap="round" opacity=".4"/>';
    // Pilzchen im Arm
    var apple = '<g transform="translate(' + (o.item === 'mush' ? 0 : 0) + ' 0)"></g>';
    return { svg: g, w: 150, h: 130 };
  };

  /* ============================== HASE ============================== */
  H.hase = function (p, o) {
    o = o || {}; var K = Kit(p, o), g = '', look = o.look || [0.8, -0.6], tilt = o.tilt == null ? -4 : o.tilt;
    // Wollschwänzchen
    g += '<circle cx="46" cy="-18" r="15" fill="#fffaf0"' + STK + '/><circle cx="46" cy="-18" r="15" fill="url(#' + p + 'shade)"/><path d="M40 -22 q4 -4 8 0 M42 -14 q4 -3 8 0" fill="none" stroke="#e0c7a6" stroke-width="1.6" stroke-linecap="round"/>';
    var body = 'M-44 -6 C-60 -40 -44 -84 -16 -92 L16 -92 C44 -84 60 -40 44 -6 C22 8 -22 8 -44 -6Z';
    g += K.fur(body, 'url(#' + p + 'bun)', { texO: .35 });
    // Vorderpfötchen
    [-1, 1].forEach(function (s) {
      var x = s * 15;
      g += '<path d="M' + (x - 8) + ' -50 C' + (x - 10) + ' -30 ' + (x - 11) + ' -14 ' + (x - 11) + ' -6 C' + (x - 11) + ' 3 ' + (x + 11) + ' 3 ' + (x + 11) + ' -6 C' + (x + 11) + ' -16 ' + (x + 9) + ' -34 ' + (x + 8) + ' -50Z" fill="url(#' + p + 'bun)"' + STK + '/>';
      g += '<path d="M' + (x - 3) + ' 0 v-5 M' + (x + 3) + ' 0 v-5" stroke="#6a4636" stroke-width="1.3" stroke-linecap="round" opacity=".5"/>';
    });
    g += '<path d="M-24 -88 C-34 -60 -26 -26 0 -18 C26 -26 34 -60 24 -88 C12 -80 -12 -80 -24 -88Z" fill="#fffaf0"' + STT + ' opacity=".95"/>';
    // Hinterfüße
    [-1, 1].forEach(function (s) {
      g += K.fur('M' + (s * 24) + ' 2 C' + (s * 28) + ' -16 ' + (s * 52) + ' -16 ' + (s * 58) + ' -6 C' + (s * 62) + ' 4 ' + (s * 38) + ' 6 ' + (s * 24) + ' 2Z', 'url(#' + p + 'bun)', { tex: false });
      g += '<ellipse cx="' + (s * 46) + '" cy="-2" rx="5.5" ry="3.4" fill="url(#' + p + 'pinkIn)" opacity=".8"/>';
    });
    // Kopf mit Ohren
    var hd = '<g transform="rotate(' + tilt + ' 0 -90)">';
    var earL = 'M-24 -140 C-44 -190 -42 -232 -26 -234 C-12 -234 -8 -190 -6 -146 Z';
    var earR = 'M24 -140 C44 -170 66 -190 76 -170 C82 -154 58 -140 36 -128 Z';
    hd += '<path d="' + earL + '" fill="url(#' + p + 'bunEar)"' + STK + '/><path d="M-22 -148 C-36 -188 -34 -222 -26 -224 C-18 -224 -16 -190 -14 -152Z" fill="url(#' + p + 'pinkIn)"/>';
    hd += '<path d="' + earR + '" fill="url(#' + p + 'bunEar)"' + STK + '/><path d="M28 -140 C44 -158 60 -172 68 -166 C70 -158 54 -146 34 -134Z" fill="url(#' + p + 'pinkIn)"/>';
    var head = 'M0 -158 C36 -158 60 -138 60 -112 C60 -90 38 -72 0 -72 C-38 -72 -60 -90 -60 -112 C-60 -138 -36 -158 0 -158Z';
    hd += K.fur(head, 'url(#' + p + 'bun)', { texO: .3 });
    hd += '<clipPath id="' + p + 'bh"><path d="' + head + '"/></clipPath>';
    hd += '<ellipse cx="0" cy="-92" rx="30" ry="20" fill="#fffaf0" clip-path="url(#' + p + 'bh)"/>';
    hd += '<path d="' + head + '" fill="none"' + STK + '/>';
    hd += '<path d="M-6 -158 q-4 8 0 14 M2 -159 q-3 8 1 14 M10 -158 q-2 8 1 12" fill="none" stroke="#c9a37a" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>';
    hd += K.eye(-26, -116, 12, look, { lash: 1 }) + K.eye(26, -116, 12, look);
    hd += K.blush(-44, -96, 11, 7) + K.blush(44, -96, 11, 7);
    hd += K.nose(0, -100, 10, 7, '#e48a9a') + K.mouth(0, -90, 9);
    hd += '<path d="M-4 -86 v6 h8 v-6" fill="#fff" stroke="#3a2420" stroke-width="1.3" stroke-linejoin="round" opacity=".0"/>';
    hd += '</g>';
    g += hd;
    return { svg: g, w: 150, h: 240 };
  };

  /* ============================== EICHHÖRNCHEN ============================== */
  H.eich = function (p, o) {
    o = o || {}; var K = Kit(p, o), g = '', look = o.look || [-1.4, .5], tilt = o.tilt == null ? 5 : o.tilt;
    var tail = 'M30 -6 C84 4 112 -40 98 -92 C90 -122 62 -146 38 -132 C28 -126 34 -112 46 -108 C64 -102 72 -80 62 -56 C54 -40 40 -34 24 -34 Z';
    g += K.plain(tail, 'url(#' + p + 'sqT)') + '<path d="' + tail + '" fill="url(#' + p + 'fur)" opacity=".6"/><path d="' + tail + '" fill="url(#' + p + 'shade)"/>';
    g += '<path d="M44 -120 C66 -114 84 -88 86 -60 M52 -128 C78 -118 96 -84 92 -44" fill="none" stroke="#fff1d6" stroke-width="3" stroke-linecap="round" opacity=".55"/>';
    var body = 'M-40 -6 C-54 -34 -44 -78 -16 -88 L16 -88 C44 -78 54 -34 40 -6 C20 6 -20 6 -40 -6 Z';
    g += K.fur(body, 'url(#' + p + 'sq)');
    g += '<path d="M-22 -84 C-30 -58 -22 -26 0 -18 C22 -26 30 -58 22 -84 C10 -78 -10 -78 -22 -84Z" fill="url(#' + p + 'cream)"' + STT + '/>';
    [-1, 1].forEach(function (s) {
      g += K.fur('M' + (s * 24) + ' 2 C' + (s * 28) + ' -16 ' + (s * 52) + ' -16 ' + (s * 56) + ' -6 C' + (s * 60) + ' 4 ' + (s * 36) + ' 6 ' + (s * 24) + ' 2Z', 'url(#' + p + 'sq)', { tex: false });
      g += '<path d="M' + (s * 44) + ' 0 v-4 M' + (s * 50) + ' 0 v-4" stroke="#4a2c1e" stroke-width="1.3" stroke-linecap="round" opacity=".5"/>';
    });
    // Eichel in den Pfötchen
    g += '<g transform="translate(0 -40)"><path d="M-14 -4 C-16 14 -8 22 0 24 C8 22 16 14 14 -4 Z" fill="#c98a4a"' + STK + '/>' +
      '<path d="M-17 -4 C-17 -18 17 -18 17 -4 C10 0 -10 0 -17 -4Z" fill="#8a5a38"' + STK + '/><path d="M0 -16 v-6" stroke="#6a4636" stroke-width="3" stroke-linecap="round"/><path d="M-6 -8 q5 -3 10 0" stroke="#e8c48a" stroke-width="2" fill="none" opacity=".7"/></g>';
    [-1, 1].forEach(function (s) {
      g += '<path d="M' + (s * 20) + ' -62 C' + (s * 22) + ' -48 ' + (s * 18) + ' -36 ' + (s * 8) + ' -32 C' + (s * 2) + ' -32 ' + (s * 2) + ' -44 ' + (s * 6) + ' -50 Z" fill="url(#' + p + 'sq)"' + STK + '/>';
    });
    var hd = '<g transform="rotate(' + tilt + ' 0 -90)">';
    [-1, 1].forEach(function (s) {
      hd += '<path d="M' + (s * 36) + ' -140 C' + (s * 46) + ' -164 ' + (s * 44) + ' -184 ' + (s * 36) + ' -190 C' + (s * 24) + ' -178 ' + (s * 12) + ' -164 ' + (s * 8) + ' -150Z" fill="url(#' + p + 'sq)"' + STK + '/>' +
        '<path d="M' + (s * 34) + ' -150 C' + (s * 40) + ' -164 ' + (s * 38) + ' -176 ' + (s * 34) + ' -180 C' + (s * 26) + ' -172 ' + (s * 20) + ' -164 ' + (s * 17) + ' -154Z" fill="url(#' + p + 'pinkIn)"/>' +
        '<path d="M' + (s * 36) + ' -190 q' + (s * 3) + ' -12 ' + (s * 8) + ' -16 M' + (s * 34) + ' -190 q' + (s * -1) + ' -12 ' + (s * 2) + ' -18" fill="none" stroke="#7a4426" stroke-width="2.4" stroke-linecap="round"/>';
    });
    var head = 'M0 -158 C34 -158 56 -138 56 -114 C56 -92 36 -72 0 -72 C-36 -72 -56 -92 -56 -114 C-56 -138 -34 -158 0 -158Z';
    hd += K.fur(head, 'url(#' + p + 'sq)', { texO: .35 });
    hd += '<clipPath id="' + p + 'sh"><path d="' + head + '"/></clipPath><ellipse cx="0" cy="-90" rx="30" ry="21" fill="url(#' + p + 'cream)" clip-path="url(#' + p + 'sh)"/><path d="' + head + '" fill="none"' + STK + '/>';
    hd += K.eye(-24, -114, 11.5, look, { lash: 1 }) + K.eye(24, -114, 11.5, look);
    hd += K.blush(-40, -94, 10, 6.5) + K.blush(40, -94, 10, 6.5);
    hd += K.nose(0, -98, 11, 8, '#5a3030') + K.mouth(0, -88, 8);
    hd += '<path d="M-5 -86 v7 h10 v-7" fill="#fff" stroke="#3a2420" stroke-width="1.4" stroke-linejoin="round"/><path d="M0 -86 v7" stroke="#d8c8b0" stroke-width="1"/>';
    hd += '</g>';
    return { svg: g + hd, w: 190, h: 200 };
  };

  /* ============================== WASCHBÄR ============================== */
  H.wasch = function (p, o) {
    o = o || {}; var K = Kit(p, o), g = '', look = o.look || [1.2, .4], tilt = o.tilt == null ? -4 : o.tilt;
    var tail = 'M28 -10 C70 6 118 -4 124 -34 C128 -52 112 -62 96 -54 C84 -66 62 -50 40 -40 Z';
    g += K.plain(tail, 'url(#' + p + 'rac)');
    [[56, -26, 14], [82, -28, 18], [108, -34, 22]].forEach(function (b) { g += '<path d="M' + b[0] + ' -62 C' + (b[0] + 14) + ' -50 ' + (b[0] + 14) + ' 0 ' + b[0] + ' 10 C' + (b[0] - 8) + ' 0 ' + (b[0] - 8) + ' -50 ' + b[0] + ' -62Z" fill="#4a4240" opacity="0"/>'; });
    g += '<clipPath id="' + p + 'wt"><path d="' + tail + '"/></clipPath><g clip-path="url(#' + p + 'wt)"><rect x="52" y="-70" width="14" height="80" fill="#4a4240" opacity=".85" transform="rotate(14 60 -30)"/><rect x="80" y="-70" width="14" height="80" fill="#4a4240" opacity=".85" transform="rotate(14 88 -30)"/><rect x="108" y="-70" width="14" height="80" fill="#4a4240" opacity=".85" transform="rotate(14 116 -30)"/></g>';
    g += '<path d="' + tail + '" fill="url(#' + p + 'fur)" opacity=".4"/><path d="' + tail + '" fill="url(#' + p + 'shade)"/><path d="' + tail + '" fill="none"' + STK + '/>';
    var body = 'M-44 -6 C-60 -36 -48 -82 -18 -92 L18 -92 C48 -82 60 -36 44 -6 C22 8 -22 8 -44 -6 Z';
    g += K.fur(body, 'url(#' + p + 'rac)');
    g += '<path d="M-22 -88 C-30 -60 -22 -28 0 -20 C22 -28 30 -60 22 -88 C10 -80 -10 -80 -22 -88Z" fill="#ece8e2"' + STT + '/>';
    [-1, 1].forEach(function (s) {
      g += K.fur('M' + (s * 26) + ' 2 C' + (s * 30) + ' -16 ' + (s * 54) + ' -16 ' + (s * 58) + ' -6 C' + (s * 62) + ' 4 ' + (s * 38) + ' 6 ' + (s * 26) + ' 2Z', 'url(#' + p + 'rac)', { tex: false });
      g += '<path d="M' + (s * 46) + ' 0 v-4 M' + (s * 52) + ' 0 v-4" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".35"/>';
    });
    [-1, 1].forEach(function (s) {
      g += '<path d="M' + (s * 20) + ' -62 C' + (s * 22) + ' -46 ' + (s * 20) + ' -34 ' + (s * 12) + ' -30 C' + (s * 4) + ' -30 ' + (s * 4) + ' -42 ' + (s * 6) + ' -50 Z" fill="url(#' + p + 'rac)"' + STK + '/><ellipse cx="' + (s * 12) + '" cy="-31" rx="9" ry="6" fill="url(#' + p + 'racD)"' + STT + '/>';
    });
    var hd = '<g transform="rotate(' + tilt + ' 0 -90)">';
    [-1, 1].forEach(function (s) {
      hd += '<circle cx="' + (s * 40) + '" cy="-146" r="19" fill="url(#' + p + 'rac)"' + STK + '/><circle cx="' + (s * 40) + '" cy="-145" r="11" fill="url(#' + p + 'racD)"/><circle cx="' + (s * 40) + '" cy="-146" r="19" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="14 80" opacity=".0"/>';
    });
    var head = 'M0 -158 C34 -158 62 -140 62 -112 C62 -88 38 -72 0 -72 C-38 -72 -62 -88 -62 -112 C-62 -140 -34 -158 0 -158Z';
    hd += K.fur(head, 'url(#' + p + 'rac)', { texO: .3 });
    hd += '<clipPath id="' + p + 'wh"><path d="' + head + '"/></clipPath>';
    hd += '<path d="M-6 -158 L6 -158 L10 -126 L0 -118 L-10 -126Z" fill="#ece8e2" clip-path="url(#' + p + 'wh)" opacity=".95"/>';
    hd += '<ellipse cx="0" cy="-90" rx="28" ry="19" fill="#f4f1ec" clip-path="url(#' + p + 'wh)"/>';
    hd += '<path d="M-58 -122 C-44 -140 -16 -126 -6 -118 C-14 -98 -48 -98 -58 -122Z M58 -122 C44 -140 16 -126 6 -118 C14 -98 48 -98 58 -122Z" fill="url(#' + p + 'racD)" opacity=".92"/>';
    hd += '<path d="' + head + '" fill="none"' + STK + '/>';
    hd += K.eye(-27, -116, 11.5, look) + K.eye(27, -116, 11.5, look);
    hd += K.blush(-44, -94, 9, 6) + K.blush(44, -94, 9, 6);
    hd += K.nose(0, -100, 13, 9, '#2f2625') + K.mouth(0, -88, 9);
    hd += '<path d="M-20 -96 l-9 2 M-20 -92 l-10 4 M20 -96 l9 2 M20 -92 l10 4" stroke="#6a5a52" stroke-width="1" stroke-linecap="round" opacity=".5"/>';
    hd += '</g>';
    return { svg: g + hd, w: 190, h: 200 };
  };

  /* ============================== WILDSCHWEIN (Frischling) ============================== */
  H.wild = function (p, o) {
    o = o || {}; var K = Kit(p, o), g = '', look = o.look || [-1.2, .5], tilt = o.tilt == null ? 3 : o.tilt;
    [[-36, 1], [-18, 0], [20, 0], [38, 1]].forEach(function (l) {
      var x = l[0];
      g += '<path d="M' + (x - 8) + ' -36 L' + (x - 7) + ' -6 Q' + x + ' 0 ' + (x + 7) + ' -6 L' + (x + 8) + ' -36 Z" fill="url(#' + p + 'boar)"' + STK + '/>';
      g += '<path d="M' + (x - 7.5) + ' -8 Q' + x + ' 4 ' + (x + 7.5) + ' -8 L' + (x + 7) + ' -2 Q' + x + ' 5 ' + (x - 7) + ' -2Z" fill="#5a3a2c"/>';
    });
    g += '<path d="M52 -62 C66 -72 72 -58 64 -50 C60 -46 54 -50 50 -54 Z" fill="url(#' + p + 'boar)"' + STK + '/>';
    var body = 'M-56 -42 C-70 -76 -46 -100 -4 -100 C40 -100 68 -82 62 -52 C58 -32 32 -26 0 -26 C-28 -26 -50 -30 -56 -42 Z';
    g += K.fur(body, 'url(#' + p + 'boar)', { texO: .3 });
    g += '<clipPath id="' + p + 'wb"><path d="' + body + '"/></clipPath><g clip-path="url(#' + p + 'wb)" opacity=".92">' +
      '<path d="M-60 -78 C-30 -92 20 -94 66 -76" stroke="#f3dcb8" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<path d="M-62 -62 C-30 -76 22 -78 68 -60" stroke="#f3dcb8" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<path d="M-58 -46 C-30 -58 20 -60 66 -44" stroke="#f3dcb8" stroke-width="6" fill="none" stroke-linecap="round"/></g>';
    g += '<path d="M-48 -42 C-34 -28 34 -28 54 -46 C50 -32 26 -22 0 -22 C-24 -22 -40 -28 -48 -42Z" fill="#e8c9a0" opacity=".85"/>';
    var hd = '<g transform="translate(0 6) rotate(' + tilt + ' 0 -100)">';
    [-1, 1].forEach(function (s) {
      hd += '<path d="M' + (s * 34) + ' -142 C' + (s * 50) + ' -168 ' + (s * 64) + ' -168 ' + (s * 66) + ' -148 C' + (s * 66) + ' -132 ' + (s * 54) + ' -124 ' + (s * 40) + ' -122Z" fill="url(#' + p + 'boar)"' + STK + '/>' +
        '<path d="M' + (s * 40) + ' -140 C' + (s * 50) + ' -156 ' + (s * 58) + ' -156 ' + (s * 58) + ' -146 C' + (s * 58) + ' -136 ' + (s * 50) + ' -130 ' + (s * 44) + ' -130Z" fill="url(#' + p + 'pinkIn)"/>';
    });
    var head = 'M0 -158 C34 -158 54 -140 54 -118 C54 -96 36 -78 0 -78 C-36 -78 -54 -96 -54 -118 C-54 -140 -34 -158 0 -158Z';
    hd += K.fur(head, 'url(#' + p + 'boar)', { texO: .3 });
    hd += '<clipPath id="' + p + 'wh2"><path d="' + head + '"/></clipPath><path d="M-60 -150 C-20 -138 20 -138 60 -150 L60 -140 C20 -128 -20 -128 -60 -140Z" fill="#f3dcb8" clip-path="url(#' + p + 'wh2)" opacity=".9"/>';
    hd += '<path d="' + head + '" fill="none"' + STK + '/>';
    hd += K.eye(-24, -122, 11, look, { lash: 1 }) + K.eye(24, -122, 11, look);
    hd += K.blush(-40, -100, 9.5, 6) + K.blush(40, -100, 9.5, 6);
    hd += '<ellipse cx="0" cy="-94" rx="23" ry="16" fill="url(#' + p + 'snout)"' + STK + '/><ellipse cx="-4" cy="-99" rx="7" ry="3" fill="#fff" opacity=".5"/>';
    hd += '<ellipse cx="-8" cy="-93" rx="3.6" ry="5" fill="#a9505c"/><ellipse cx="8" cy="-93" rx="3.6" ry="5" fill="#a9505c"/>';
    hd += '<path d="M-7 -80 Q0 -75 7 -80" fill="none" stroke="#3a2420" stroke-width="1.8" stroke-linecap="round"/>';
    hd += '</g>';
    return { svg: g + hd, w: 190, h: 170 };
  };

  JZ.animalKit = { Kit: Kit, defs: animalDefs, H: H, lin: lin, rad: rad, STK: STK, STT: STT, LN: LN };
})(window);

/* gemeinsamer Figuren-Baukasten für alle Tierwelten */
(function (root) {
  var JZ = root.JZ, f1 = JZ.art.f1;
  JZ.animalKit.makeFig = function (cfg) {
    // cfg: { kit, kinds[7], sc{}, pre(k,sc,p)->svg, scale, extra(k,i)->opts }
    var LOOKS = [[1.6, .6], [-1.4, .5], [.4, -.4], [-.8, .3], [1.2, -.5], [0, .6], [-1.6, -.2]];
    var FL = [1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1];
    return function (i, p, rnd, slot) {
      var k = cfg.kinds[(i * 3 + (i < 6 ? 0 : i < 13 ? 2 : 4)) % 7], sc = cfg.sc[k] * (cfg.scale || 1);
      var opt = { look: LOOKS[(i * 3 + 1) % LOOKS.length], tilt: ((i * 5) % 7 - 3) * 1.6, mood: (i % 6 === 2 ? 'closed' : '') };
      if (cfg.extra) { var e = cfg.extra(k, i); for (var q in e) opt[q] = e[q]; }
      var a = cfg.kit.H[k](p, opt), flip = (FL[(i * 7 + 3) % 20] && !(cfg.noFlip && cfg.noFlip[k])) ? ' scale(-1 1)' : '';
      return { pre: cfg.pre ? cfg.pre(k, sc, p) : '', fx: '<g transform="scale(' + f1(sc) + ')' + flip + '">' + a.svg + '</g>', front: '', cls: 'animal' };
    };
  };
})(window);
