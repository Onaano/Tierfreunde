/* Tierfreunde – Flugtiere: Eule, Papagei, Schmetterling, Libelle, Biene, Fledermaus, Kolibri */
(function (root) {
  'use strict';
  var JZ = root.JZ, AK = JZ.animalKit, f1 = JZ.art.f1, lin = AK.lin, rad = AK.rad, STK = AK.STK, STT = AK.STT;
  var H = {};
  function sw(p, id, c1, c2, c3) { return lin(p + id, [[0, c1], [.6, c2], [1, c3 || c2]]); }
  function defs(p) {
    return AK.defs(p) +
      sw(p, 'owl', '#c9a27c', '#a97d58', '#8a603f') + sw(p, 'owlB', '#fff0d6', '#f2d8ae') + sw(p, 'owlW', '#b48a62', '#8f6643') +
      sw(p, 'par', '#ff7a6a', '#ee4f4a', '#cf3a3e') + sw(p, 'parB', '#7fd6ff', '#46b0ee', '#2f8ed0') + sw(p, 'parY', '#fff08a', '#ffd23e') +
      sw(p, 'bf', '#ffb6dc', '#f58acb', '#d765b4') + sw(p, 'bfB', '#d8c4ff', '#b394f0') +
      sw(p, 'dfl', '#a9d0ff', '#6aa6f2', '#4580d8') + sw(p, 'bee', '#ffe46a', '#ffcc2e', '#f5aa18') +
      sw(p, 'bat', '#b9a4dc', '#9580c4', '#7660a8') + sw(p, 'batW', '#c9b8ea', '#a692d4') +
      sw(p, 'hum', '#ffc08a', '#ff9150', '#ec6a38') + sw(p, 'humB', '#ff9ec4', '#f2689f') +
      lin(p + 'wing', [[0, '#fff', .75], [1, '#e8f8ff', .45]]);
  }
  function branch(p) {
    return '<path d="M-90 4 C-40 -2 40 0 96 -6 C104 -8 108 -2 100 4 C50 12 -40 14 -92 12 C-98 10 -98 6 -90 4Z" fill="#8a5e44"' + STK + '/><path d="M-60 6 q20 -3 50 0" stroke="#b58660" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M50 -2 C60 -22 80 -22 90 -14 C80 -8 66 -4 50 -2Z" fill="#6cc05a"' + STT + '/><path d="M-70 4 C-70 -14 -50 -20 -40 -14 C-48 -8 -58 0 -70 4Z" fill="#7acb62"' + STT + '/>';
  }
  H.eule = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [0, .4];
    var body = 'M-52 -22 C-70 -70 -52 -128 0 -132 C52 -128 70 -70 52 -22 C30 -6 -30 -6 -52 -22Z';
    g += K.fur(body, 'url(#' + p + 'owl)');
    g += '<path d="M-34 -74 C-34 -40 -20 -14 0 -12 C20 -14 34 -40 34 -74 C20 -84 -20 -84 -34 -74Z" fill="url(#' + p + 'owlB)"' + STT + '/>';
    for (var r = 0; r < 3; r++) for (var c = 0; c < 3 - (r === 2 ? 1 : 0); c++) { var x = -16 + c * 16 + (r === 2 ? 8 : 0), y = -62 + r * 17; g += '<path d="M' + (x - 8) + ' ' + y + ' q8 10 16 0" fill="none" stroke="#c9a27c" stroke-width="2.2" stroke-linecap="round"/>'; }
    [-1, 1].forEach(function (s) {
      g += '<path d="M' + (s * 46) + ' -100 C' + (s * 96) + ' -150 ' + (s * 142) + ' -132 ' + (s * 150) + ' -84 C' + (s * 134) + ' -92 ' + (s * 124) + ' -84 ' + (s * 120) + ' -68 C' + (s * 108) + ' -76 ' + (s * 96) + ' -64 ' + (s * 90) + ' -50 C' + (s * 78) + ' -56 ' + (s * 64) + ' -44 ' + (s * 54) + ' -30Z" fill="url(#' + p + 'owlW)"' + STK + '/>';
      g += '<path d="M' + (s * 70) + ' -108 C' + (s * 100) + ' -124 ' + (s * 130) + ' -114 ' + (s * 140) + ' -92 M' + (s * 66) + ' -88 C' + (s * 94) + ' -98 ' + (s * 114) + ' -92 ' + (s * 124) + ' -78" stroke="#6e4a30" stroke-width="2.2" fill="none" opacity=".4" stroke-linecap="round"/>';
    });
    [-1, 1].forEach(function (s) { g += '<path d="M' + (s * 14) + ' -8 l' + (s * 3) + ' 12 M' + (s * 24) + ' -8 l' + (s * 3) + ' 12" stroke="#f2a830" stroke-width="5" stroke-linecap="round"/><path d="M' + (s * 14) + ' -8 l' + (s * 3) + ' 12 M' + (s * 24) + ' -8 l' + (s * 3) + ' 12" stroke="#3a2420" stroke-width="0"/>'; });
    var head = 'M0 -172 C40 -172 62 -152 62 -124 C62 -100 40 -84 0 -84 C-40 -84 -62 -100 -62 -124 C-62 -152 -40 -172 0 -172Z';
    g += '<path d="M-52 -154 L-60 -184 L-30 -166Z M52 -154 L60 -184 L30 -166Z" fill="url(#' + p + 'owl)"' + STK + '/>';
    g += K.fur(head, 'url(#' + p + 'owl)', { texO: .3 });
    g += '<ellipse cx="-24" cy="-124" rx="25" ry="26" fill="url(#' + p + 'owlB)"' + STT + '/><ellipse cx="24" cy="-124" rx="25" ry="26" fill="url(#' + p + 'owlB)"' + STT + '/>';
    g += K.eye(-24, -122, 15, look, { lash: 1 }) + K.eye(24, -122, 15, look);
    g += '<path d="M-7 -110 L7 -110 L0 -92Z" fill="#f2a830"' + STT + '/><path d="M-2 -108 l-1 -4" stroke="#fff" stroke-width="2" opacity=".6"/>';
    g += K.blush(-44, -102, 9, 6) + K.blush(44, -102, 9, 6);
    return { svg: g };
  };
  H.papagei = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [1.5, .4];
    g += '<path d="M-14 -22 C-26 8 -32 30 -28 56 C-20 60 -10 54 -8 46 C-4 30 2 14 12 -18Z" fill="url(#' + p + 'parB)"' + STK + '/>';
    var body = 'M-40 -22 C-60 -66 -44 -120 0 -126 C44 -120 60 -66 40 -22 C20 -6 -20 -6 -40 -22Z';
    g += K.fur(body, 'url(#' + p + 'par)', { tex: false });
    g += '<path d="M-28 -70 C-28 -40 -16 -16 0 -14 C16 -16 28 -40 28 -70 C14 -78 -14 -78 -28 -70Z" fill="url(#' + p + 'parY)" opacity=".9"/>';
    [-1, 1].forEach(function (s) {
      g += '<path d="M' + (s * 34) + ' -92 C' + (s * 84) + ' -130 ' + (s * 130) + ' -112 ' + (s * 140) + ' -68 C' + (s * 124) + ' -74 ' + (s * 114) + ' -66 ' + (s * 108) + ' -52 C' + (s * 96) + ' -58 ' + (s * 84) + ' -46 ' + (s * 76) + ' -34 C' + (s * 62) + ' -42 ' + (s * 50) + ' -34 ' + (s * 42) + ' -24Z" fill="url(#' + p + 'parB)"' + STK + '/>';
      g += '<path d="M' + (s * 60) + ' -96 C' + (s * 90) + ' -110 ' + (s * 118) + ' -100 ' + (s * 128) + ' -78 M' + (s * 56) + ' -72 C' + (s * 82) + ' -82 ' + (s * 100) + ' -76 ' + (s * 110) + ' -62" stroke="#fff" stroke-width="2.4" fill="none" opacity=".5" stroke-linecap="round"/>';
    });
    var head = 'M0 -176 C38 -176 58 -156 58 -130 C58 -106 38 -90 0 -90 C-38 -90 -58 -106 -58 -130 C-58 -156 -38 -176 0 -176Z';
    g += '<path d="M-6 -176 C-10 -194 6 -200 10 -190 C4 -188 6 -182 4 -176Z" fill="#ee4f4a"' + STT + '/>';
    g += K.fur(head, 'url(#' + p + 'par)', { tex: false });
    g += '<ellipse cx="-22" cy="-128" rx="24" ry="22" fill="#fff"' + STT + '/><ellipse cx="22" cy="-128" rx="24" ry="22" fill="#fff"' + STT + '/>';
    g += K.eye(-22, -128, 13, look, { lash: 1 }) + K.eye(22, -128, 13, look);
    g += '<path d="M-14 -112 C-20 -90 14 -84 18 -100 C20 -112 8 -118 -14 -112Z" fill="#ffd23e"' + STK + '/><path d="M-6 -108 q8 -4 14 0" stroke="#fff" stroke-width="2.6" fill="none" opacity=".7" stroke-linecap="round"/>';
    g += K.blush(-44, -108, 9, 6) + K.blush(44, -108, 9, 6);
    return { svg: g };
  };
  H.schmetterling = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [0, .5];
    g += '<g transform="translate(0 -96)">';
    [-1, 1].forEach(function (s) {
      g += '<path d="M' + (s * 8) + ' -4 C' + (s * 40) + ' -70 ' + (s * 110) + ' -80 ' + (s * 112) + ' -34 C' + (s * 112) + ' -6 ' + (s * 50) + ' 2 ' + (s * 8) + ' 2Z" fill="url(#' + p + 'bf)"' + STK + '/>';
      g += '<path d="M' + (s * 8) + ' 4 C' + (s * 54) + ' 2 ' + (s * 96) + ' 12 ' + (s * 84) + ' 54 C' + (s * 74) + ' 80 ' + (s * 30) + ' 60 ' + (s * 8) + ' 12Z" fill="url(#' + p + 'bfB)"' + STK + '/>';
      g += '<circle cx="' + (s * 70) + '" cy="-36" r="15" fill="#fff6c8"' + STT + '/><circle cx="' + (s * 70) + '" cy="-36" r="7" fill="#ffb347"/><circle cx="' + (s * 54) + '" cy="32" r="9" fill="#fff"' + STT + ' opacity=".9"/><circle cx="' + (s * 76) + '" cy="-70" r="5" fill="#fff" opacity=".8"/>';
      g += '<path d="M' + (s * 20) + ' -48 C' + (s * 40) + ' -62 ' + (s * 70) + ' -68 ' + (s * 90) + ' -56" stroke="#fff" stroke-width="4" fill="none" opacity=".45" stroke-linecap="round"/>';
    });
    g += '<ellipse cx="0" cy="-8" rx="12" ry="40" fill="#6a4a58"' + STK + '/><path d="M-4 -34 C-20 -64 -30 -68 -34 -62 M4 -34 C20 -64 30 -68 34 -62" stroke="#5a4234" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="-34" cy="-62" r="4" fill="#ffd23e"/><circle cx="34" cy="-62" r="4" fill="#ffd23e"/>';
    g += '<circle cx="0" cy="-36" r="18" fill="#7a5a68"' + STK + '/>' + K.eye(-7, -37, 7, look) + K.eye(7, -37, 7, look) + '<path d="M-4 -26 Q0 -22 4 -26" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>';
    g += '</g>';
    return { svg: g };
  };
  H.libelle = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [1.4, .4];
    g += '<g transform="translate(0 -90)">';
    [[-6, -4, -56, -46, -112, -38], [8, -4, 52, -50, 108, -40], [-4, 4, -60, 14, -104, 34], [10, 4, 54, 16, 100, 36]].forEach(function (w) {
      g += '<path d="M' + w[0] + ' ' + w[1] + ' C' + w[2] + ' ' + (w[3] - 14) + ' ' + w[4] + ' ' + (w[5] - 10) + ' ' + w[4] + ' ' + w[5] + ' C' + (w[4] * .6) + ' ' + (w[5] + 14) + ' ' + w[2] + ' ' + (w[3] + 6) + ' ' + w[0] + ' ' + w[1] + 'Z" fill="url(#' + p + 'wing)" stroke="#7aa6d8" stroke-width="2.2" stroke-linejoin="round"/>';
    });
    g += '<path d="M-10 0 C-50 -6 -80 4 -108 18 C-82 28 -50 14 -10 12Z" fill="url(#' + p + 'dfl)"' + STK + '/>';
    [-84, -66, -48, -30].forEach(function (x) { g += '<path d="M' + x + ' ' + (x < -70 ? 12 : 8) + ' v8" stroke="#4580d8" stroke-width="3" stroke-linecap="round" opacity=".6"/>'; });
    g += '<ellipse cx="4" cy="4" rx="26" ry="22" fill="url(#' + p + 'dfl)"' + STK + '/>';
    g += '<circle cx="42" cy="2" r="30" fill="url(#' + p + 'dfl)"' + STK + '/>' + K.eye(48, -2, 15, look, { lash: 1 }) + K.eye(30, 0, 8, look) + K.blush(56, 16, 9, 6) + '<path d="M54 22 Q62 28 70 20" stroke="#3a2420" stroke-width="2.3" fill="none" stroke-linecap="round"/>';
    g += '</g>';
    return { svg: g };
  };
  H.biene = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [1.4, .4];
    g += '<g transform="translate(0 -128)">';
    [-1, 1].forEach(function (s) { g += '<ellipse cx="' + (s * 30) + '" cy="-52" rx="22" ry="34" fill="url(#' + p + 'wing)" stroke="#8ab8d8" stroke-width="2.2" transform="rotate(' + (s * 24) + ' ' + (s * 30) + ' -52)"/>'; });
    var body = 'M-58 -4 C-58 -52 -26 -70 8 -66 C50 -62 66 -36 62 -4 C58 36 22 56 -6 54 C-40 52 -58 30 -58 -4Z';
    g += K.fur(body, 'url(#' + p + 'bee)', { tex: false });
    g += '<clipPath id="' + p + 'bc"><path d="' + body + '"/></clipPath><g clip-path="url(#' + p + 'bc)"><path d="M-24 -70 C-34 -20 -34 20 -24 56" stroke="#5a3a2a" stroke-width="16" fill="none"/><path d="M12 -70 C2 -20 2 20 12 56" stroke="#5a3a2a" stroke-width="16" fill="none"/></g><path d="' + body + '" fill="none"' + STK + '/>';
    g += '<path d="M-52 -34 C-40 -52 -20 -60 -4 -58" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".5"/>';
    g += '<path d="M24 -64 C26 -80 38 -88 46 -84 M36 -60 C46 -76 58 -78 62 -72" stroke="#5a3a2a" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="46" cy="-84" r="4" fill="#5a3a2a"/><circle cx="62" cy="-72" r="4" fill="#5a3a2a"/>';
    g += K.eye(34, -22, 14, look, { lash: 1 }) + K.eye(8, -22, 10, look) + K.blush(40, 4, 10, 6.5) + '<path d="M26 10 Q38 22 50 8" stroke="#3a2420" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
    g += '</g>';
    return { svg: g };
  };
  H.fledermaus = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [0, .5];
    g += '<g transform="translate(0 -80)">';
    [-1, 1].forEach(function (s) {
      g += '<path d="M' + (s * 20) + ' -10 C' + (s * 60) + ' -60 ' + (s * 110) + ' -50 ' + (s * 128) + ' -24 C' + (s * 112) + ' -30 ' + (s * 100) + ' -16 ' + (s * 92) + ' -2 C' + (s * 86) + ' -20 ' + (s * 70) + ' -14 ' + (s * 64) + ' 6 C' + (s * 54) + ' -8 ' + (s * 40) + ' -2 ' + (s * 24) + ' 20Z" fill="url(#' + p + 'batW)"' + STK + '/>';
      g += '<path d="M' + (s * 28) + ' -12 C' + (s * 60) + ' -34 ' + (s * 90) + ' -36 ' + (s * 112) + ' -28 M' + (s * 28) + ' -4 C' + (s * 54) + ' -10 ' + (s * 76) + ' -6 ' + (s * 90) + ' 0" stroke="#7660a8" stroke-width="2" fill="none" opacity=".5"/>';
    });
    g += '<ellipse cx="0" cy="22" rx="32" ry="40" fill="url(#' + p + 'bat)"' + STK + '/><ellipse cx="0" cy="30" rx="20" ry="26" fill="#e3d6f6" opacity=".85"/>';
    [-1, 1].forEach(function (s) { g += '<path d="M' + (s * 18) + ' 68 l' + (s * 3) + ' 12 M' + (s * 10) + ' 70 l' + (s * 2) + ' 12" stroke="#6a4a8a" stroke-width="4" stroke-linecap="round"/>'; });
    g += '<path d="M-34 -22 L-44 -64 L-12 -40Z M34 -22 L44 -64 L12 -40Z" fill="url(#' + p + 'bat)"' + STK + '/><path d="M-34 -32 L-40 -54 L-22 -42Z M34 -32 L40 -54 L22 -42Z" fill="url(#' + p + 'pinkIn)"/>';
    var head = 'M0 -62 C34 -62 50 -42 50 -16 C50 8 30 22 0 22 C-30 22 -50 8 -50 -16 C-50 -42 -34 -62 0 -62Z';
    g += K.fur(head, 'url(#' + p + 'bat)', { tex: false });
    g += K.eye(-20, -22, 13, look, { lash: 1 }) + K.eye(20, -22, 13, look) + K.blush(-36, -2, 9, 6) + K.blush(36, -2, 9, 6) + K.nose(0, -10, 8, 6, '#5a3a5a') + K.mouth(0, 4, 9);
    g += '</g>';
    return { svg: g };
  };
  H.kolibri = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [1.4, .3];
    g += '<g transform="translate(0 -80)">';
    g += '<path d="M-30 30 C-60 50 -70 70 -56 84 C-40 76 -22 56 -10 40Z" fill="url(#' + p + 'hum)"' + STK + '/><path d="M-44 56 l10 -6 M-52 70 l12 -8" stroke="#c0522a" stroke-width="2.4" stroke-linecap="round"/>';
    [[-1, -40], [1, -50]].forEach(function (w) { var s = w[0]; g += '<path d="M' + (s * -4) + ' -2 C' + (-s * 50) + ' ' + (w[1] - 20) + ' ' + (-s * 100) + ' ' + (w[1] - 10) + ' ' + (-s * 90) + ' ' + (w[1] + 24) + ' C' + (-s * 60) + ' ' + (w[1] + 16) + ' ' + (-s * 30) + ' 6 ' + (s * -4) + ' 12Z" fill="url(#' + p + 'wing)" stroke="#d8a888" stroke-width="2.2" stroke-linejoin="round" transform="scale(-1 1)"/>'; });
    var body = 'M-34 8 C-40 -36 -10 -60 20 -56 C50 -52 56 -22 44 4 C34 34 -6 52 -26 36 C-32 30 -34 20 -34 8Z';
    g += K.fur(body, 'url(#' + p + 'hum)', { tex: false });
    g += '<path d="M10 4 C16 20 6 36 -10 38 C-24 32 -30 18 -30 8 C-14 14 0 12 10 4Z" fill="#fff6e0" opacity=".9"/><path d="M18 -4 C30 -2 40 6 36 18 C28 24 20 16 18 -4Z" fill="url(#' + p + 'humB)"/>';
    g += '<path d="M-24 -34 C-16 -50 0 -56 14 -52" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".5"/>';
    g += '<path d="M46 -30 L122 -20 L48 -14Z" fill="#5a4a50"' + STK + '/>';
    g += K.eye(30, -34, 12, look, { lash: 1 }) + K.blush(40, -10, 8, 5.5);
    g += '</g>';
    return { svg: g };
  };
  JZ.himmelKit = { H: H, defs: defs };
})(window);
