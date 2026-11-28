/* Tierfreunde – Dinosaurier: T-Rex, Triceratops, Stegosaurus, Brachiosaurus, Ankylosaurus, Parasaurolophus, Diplodocus (alle freundlich) */
(function (root) {
  'use strict';
  var JZ = root.JZ, AK = JZ.animalKit, f1 = JZ.art.f1, lin = AK.lin, STK = AK.STK, STT = AK.STT;
  var H = {};
  function sw(p, id, c1, c2, c3) { return lin(p + id, [[0, c1], [.6, c2], [1, c3 || c2]]); }
  function defs(p) {
    return AK.defs(p) +
      sw(p, 'trx', '#ffb592', '#f58c5e', '#dc6a3c') + sw(p, 'tri', '#ffc27a', '#f59f52', '#dc7e3a') + sw(p, 'stg', '#c4a6f0', '#9d80dc', '#7c62c0') +
      sw(p, 'bra', '#8fd8ee', '#5cb8de', '#3f98c6') + sw(p, 'ank', '#f0d36a', '#d9b24a', '#b98f30') + sw(p, 'par', '#ff9ab0', '#f46f90', '#d9507a') +
      sw(p, 'dip', '#a8ecec', '#62cdd4', '#3ca8b8') + sw(p, 'trx1', '#d8c0fa', '#b290ec', '#8c6ad0') + sw(p, 'tri1', '#a8e0f5', '#6cc0e8', '#4a9ccc') + sw(p, 'stg1', '#b4efd2', '#74d2a8', '#4cb088') +
      sw(p, 'bra1', '#fff0a0', '#ffd650', '#eab024') + sw(p, 'ank1', '#e0ccfa', '#bc9aee', '#9876d4') + sw(p, 'par1', '#a8d8ff', '#62aef2', '#4088dc') + sw(p, 'dip1', '#f4c8e8', '#e69ad0', '#c870b0') +
      sw(p, 'belly', '#fff6d6', '#fbe7b0') + sw(p, 'plate', '#ffb26a', '#f58a3e', '#e0682a') + sw(p, 'horn', '#fffaf0', '#f2e4c4');
  }
  function spots(c, list) { return list.map(function (s) { return '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="' + s[2] + '" fill="' + c + '" opacity=".35"/>'; }).join(''); }
  function leg(x, y, w, h, fill, p) { return '<path d="M' + (x - w) + ' ' + y + ' L' + (x - w + 2) + ' ' + (-4) + ' Q' + x + ' 4 ' + (x + w - 2) + ' ' + (-4) + ' L' + (x + w) + ' ' + y + 'Z" fill="url(#' + p + fill + ')"' + STK + '/><path d="M' + (x - w * .4) + ' -2 v3 M' + (x + w * .4) + ' -2 v3" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>'; }

  H.trex = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [1.5, .4];
    g += '<path d="M-60 -50 C-100 -60 -128 -44 -140 -20 C-110 -22 -84 -10 -52 -14Z" fill="url(#' + p + 'trx' + (o.v || '') + ')"' + STK + '/>';
    g += leg(-24, -44, 18, 0, 'trx' + (o.v || ''), p) + leg(30, -44, 18, 0, 'trx' + (o.v || ''), p);
    var body = 'M-66 -44 C-76 -110 -30 -132 14 -126 C56 -120 74 -86 62 -44 C40 -14 -40 -14 -66 -44Z';
    g += K.fur(body, 'url(#' + p + 'trx' + (o.v || '') + ')', { tex: false });
    g += '<path d="M-40 -34 C-20 -22 30 -22 52 -40 C46 -22 20 -10 -6 -10 C-26 -10 -38 -22 -40 -34Z" fill="url(#' + p + 'belly)"/>';
    g += spots('#b84a2a', [[-30, -98, 7], [-10, -112, 5], [-46, -70, 6]]);
    g += '<path d="M44 -76 C60 -70 68 -60 64 -52 C56 -54 50 -56 44 -62Z" fill="url(#' + p + 'trx' + (o.v || '') + ')"' + STK + '/>';
    g += '<g transform="translate(20 -120) rotate(' + ((o.tilt || 0) * 1.2) + ') scale(1.26) translate(-20 120)">';
    var head = 'M-4 -192 C46 -196 86 -176 96 -148 C102 -128 84 -112 54 -108 C20 -102 -30 -104 -44 -126 C-56 -150 -40 -190 -4 -192Z';
    g += K.fur(head, 'url(#' + p + 'trx' + (o.v || '') + ')', { tex: false });
    g += '<path d="M30 -112 C56 -112 86 -118 94 -132 C98 -118 82 -102 54 -100Z" fill="url(#' + p + 'belly)" opacity=".9"/>';
    g += '<path d="M-20 -190 l6 -12 l8 12 M2 -194 l8 -12 l8 12 M24 -190 l8 -10 l6 12" fill="#e8744a"' + STT + '/>';
    g += K.eye(30, -150, 14, look, { lash: 1 }) + K.blush(46, -126, 11, 7) + '<ellipse cx="86" cy="-148" rx="3.4" ry="2.4" fill="#3a6a4a"/><path d="M52 -118 Q70 -104 92 -120" fill="none" stroke="#3a2420" stroke-width="2.6" stroke-linecap="round"/>';
    g += '<path d="M60 -80 q10 8 6 18 M46 -80 q8 8 2 18" stroke="#c0522a" stroke-width="3" stroke-linecap="round" fill="none"/>';
    g += '</g>';
    return { svg: g };
  };
  H.triceratops = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [1.5, .4];
    g += '<path d="M-72 -50 C-100 -52 -116 -40 -122 -26 C-98 -28 -84 -22 -64 -24Z" fill="url(#' + p + 'tri' + (o.v || '') + ')"' + STK + '/>';
    g += leg(-44, -42, 18, 0, 'tri' + (o.v || ''), p) + leg(48, -42, 18, 0, 'tri' + (o.v || ''), p) + leg(-16, -38, 15, 0, 'tri' + (o.v || ''), p) + leg(24, -38, 15, 0, 'tri' + (o.v || ''), p);
    var body = 'M-80 -42 C-92 -100 -36 -122 10 -116 C60 -110 88 -82 78 -42 C54 -12 -50 -10 -80 -42Z';
    g += K.fur(body, 'url(#' + p + 'tri' + (o.v || '') + ')', { tex: false });
    g += '<path d="M-56 -32 C-30 -18 40 -18 70 -34 C62 -16 30 -8 -6 -8 C-34 -8 -52 -18 -56 -32Z" fill="url(#' + p + 'belly)"/>' + spots('#c86a2a', [[-40, -88, 7], [-14, -100, 5], [-60, -64, 5]]);
    g += '<g transform="translate(70 -110) rotate(' + ((o.tilt || 0) * 1.2) + ') scale(1.26) translate(-70 110)">';
    // Halskrause
    g += '<path d="M40 -196 C72 -214 110 -196 114 -150 C118 -112 90 -84 60 -92 C38 -100 30 -150 40 -196Z" fill="url(#' + p + 'stg' + (o.v || '') + ')"' + STK + '/>';
    [[56, -184], [76, -194], [96, -176], [104, -146]].forEach(function (d) { g += '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="6" fill="#ffe27a"' + STT + '/>'; });
    var head = 'M20 -170 C56 -176 98 -160 112 -134 C120 -116 104 -100 80 -98 C50 -92 20 -100 6 -120 C-4 -140 0 -166 20 -170Z';
    g += K.fur(head, 'url(#' + p + 'tri' + (o.v || '') + ')', { tex: false });
    g += '<path d="M104 -116 C110 -130 130 -132 134 -122 C128 -114 120 -108 104 -106Z" fill="url(#' + p + 'horn)"' + STK + '/>';
    g += '<path d="M34 -168 L26 -204 L56 -176Z M62 -170 L62 -208 L82 -170Z" fill="url(#' + p + 'horn)"' + STK + '/>';
    g += K.eye(50, -140, 13, look, { lash: 1 }) + K.blush(70, -116, 10, 6.5) + '<path d="M70 -106 Q90 -94 106 -108" fill="none" stroke="#3a2420" stroke-width="2.4" stroke-linecap="round"/>';
    g += '</g>';
    return { svg: g };
  };
  H.stego = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [1.5, .4];
    g += '<path d="M-84 -56 C-120 -60 -140 -44 -146 -22 C-110 -26 -96 -16 -66 -22Z" fill="url(#' + p + 'stg' + (o.v || '') + ')"' + STK + '/><path d="M-108 -48 l-6 -16 M-124 -46 l-8 -14" stroke="#ffe27a" stroke-width="4" stroke-linecap="round"/>';
    g += leg(-46, -44, 18, 0, 'stg' + (o.v || ''), p) + leg(52, -40, 16, 0, 'stg' + (o.v || ''), p);
    // Platten
    [[-54, -122, 22], [-26, -140, 28], [6, -146, 30], [36, -134, 26], [58, -112, 20]].forEach(function (d) { g += '<path d="M' + (d[0] - d[2] * .6) + ' ' + (d[1] + 20) + ' C' + (d[0] - d[2] * .8) + ' ' + (d[1] - d[2]) + ' ' + (d[0] + d[2] * .8) + ' ' + (d[1] - d[2]) + ' ' + (d[0] + d[2] * .6) + ' ' + (d[1] + 20) + 'Z" fill="url(#' + p + 'plate)"' + STK + '/><path d="M' + d[0] + ' ' + (d[1] - d[2] * .5) + ' v' + d[2] * .8 + '" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/>'; });
    var body = 'M-86 -48 C-96 -110 -30 -126 20 -118 C66 -110 88 -86 84 -52 C60 -16 -56 -14 -86 -48Z';
    g += K.fur(body, 'url(#' + p + 'stg' + (o.v || '') + ')', { tex: false });
    g += '<path d="M-60 -34 C-30 -20 40 -20 76 -38 C66 -18 30 -10 -6 -10 C-36 -10 -56 -20 -60 -34Z" fill="url(#' + p + 'belly)"/>' + spots('#5a42a0', [[-40, -96, 7], [-10, -104, 5], [20, -94, 6]]);
    g += '<g transform="translate(62 -80) rotate(' + ((o.tilt || 0) * 1.2) + ') scale(1.26) translate(-62 80)">';
    var head = 'M60 -114 C90 -122 122 -108 128 -86 C130 -66 108 -56 84 -58 C58 -60 44 -76 46 -96 C48 -106 52 -112 60 -114Z';
    g += K.fur(head, 'url(#' + p + 'stg' + (o.v || '') + ')', { tex: false });
    g += K.eye(82, -92, 13, look, { lash: 1 }) + K.blush(100, -72, 10, 6.5) + '<path d="M92 -68 Q108 -58 122 -70" fill="none" stroke="#3a2420" stroke-width="2.4" stroke-linecap="round"/>';
    g += '</g>';
    return { svg: g };
  };
  H.brachio = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [1.4, .4];
    g += '<path d="M-60 -60 C-100 -50 -130 -30 -140 -6 C-110 -14 -84 -4 -56 -22Z" fill="url(#' + p + 'bra' + (o.v || '') + ')"' + STK + '/>';
    g += leg(-38, -52, 18, 0, 'bra' + (o.v || ''), p) + leg(34, -52, 18, 0, 'bra' + (o.v || ''), p);
    var neck = 'M20 -90 C40 -140 36 -200 38 -250 L78 -250 C82 -190 84 -130 74 -80Z';
    g += '<path d="' + neck + '" fill="url(#' + p + 'bra' + (o.v || '') + ')"' + STK + '/>';
    var body = 'M-70 -52 C-82 -106 -30 -122 10 -116 C60 -110 86 -86 78 -52 C54 -20 -50 -18 -70 -52Z';
    g += K.fur(body, 'url(#' + p + 'bra' + (o.v || '') + ')', { tex: false });
    g += '<path d="M-50 -38 C-26 -26 36 -26 66 -40 C58 -22 28 -14 -6 -14 C-30 -14 -46 -24 -50 -38Z" fill="url(#' + p + 'belly)"/>' + spots('#2f78a8', [[-36, -92, 7], [-10, -104, 5], [-52, -70, 5]]);
    g += '<path d="M44 -230 C46 -190 48 -150 40 -110" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".35"/>';
    g += '<g transform="translate(62 -236) rotate(' + ((o.tilt || 0) * 1.2) + ') scale(1.26) translate(-62 236)">';
    var head = 'M36 -256 C40 -288 82 -292 100 -276 C116 -262 110 -240 88 -236 C66 -232 38 -236 36 -256Z';
    g += K.fur(head, 'url(#' + p + 'bra' + (o.v || '') + ')', { tex: false });
    g += K.eye(68, -266, 11, look, { lash: 1 }) + K.blush(84, -250, 8, 5.5) + '<path d="M78 -244 Q92 -236 104 -246" fill="none" stroke="#3a2420" stroke-width="2.2" stroke-linecap="round"/><circle cx="100" cy="-270" r="2.6" fill="#2a5a7a"/>';
    g += '</g>';
    return { svg: g };
  };
  H.anky = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [1.5, .5];
    g += '<path d="M-90 -40 C-120 -42 -136 -28 -142 -12 C-116 -16 -100 -8 -80 -14Z" fill="url(#' + p + 'ank' + (o.v || '') + ')"' + STK + '/><circle cx="-142" cy="-12" r="12" fill="url(#' + p + 'horn)"' + STK + '/>';
    g += leg(-52, -36, 18, 0, 'ank' + (o.v || ''), p) + leg(54, -34, 18, 0, 'ank' + (o.v || ''), p);
    var body = 'M-96 -36 C-104 -102 -30 -124 24 -116 C76 -108 102 -86 94 -40 C70 -8 -70 -6 -96 -36Z';
    g += K.fur(body, 'url(#' + p + 'ank' + (o.v || '') + ')', { tex: false });
    g += '<clipPath id="' + p + 'ak"><path d="' + body + '"/></clipPath><g clip-path="url(#' + p + 'ak)">';
    [-72, -42, -12, 18, 48].forEach(function (x, i) { g += '<ellipse cx="' + x + '" cy="' + (-96 + (i % 2) * 6) + '" rx="17" ry="13" fill="url(#' + p + 'plate)"' + STT + '/><ellipse cx="' + (x - 3) + '" cy="' + (-100 + (i % 2) * 6) + '" rx="6" ry="3.5" fill="#fff" opacity=".5"/>'; });
    [-58, -28, 2, 32, 62].forEach(function (x, i) { g += '<ellipse cx="' + x + '" cy="' + (-68 + (i % 2) * 5) + '" rx="16" ry="12" fill="url(#' + p + 'plate)"' + STT + ' opacity=".95"/>'; });
    g += '</g><path d="' + body + '" fill="none"' + STK + '/>';
    [-60, -22, 16, 54].forEach(function (x) { g += '<path d="M' + x + ' -118 l5 -16 l5 16Z" fill="url(#' + p + 'horn)"' + STT + '/>'; });
    g += '<g transform="translate(82 -60) rotate(' + ((o.tilt || 0) * 1.2) + ') scale(1.26) translate(-82 60)">';
    var head = 'M70 -102 C100 -112 130 -98 134 -76 C136 -56 112 -48 90 -50 C66 -52 56 -66 58 -84 C60 -94 64 -100 70 -102Z';
    g += K.fur(head, 'url(#' + p + 'ank' + (o.v || '') + ')', { tex: false });
    g += K.eye(94, -82, 13, look, { lash: 1 }) + K.blush(112, -64, 10, 6.5) + '<path d="M102 -58 Q118 -48 130 -60" fill="none" stroke="#3a2420" stroke-width="2.4" stroke-linecap="round"/>';
    g += '</g>';
    return { svg: g };
  };
  H.para = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [1.5, .4];
    g += '<path d="M-60 -60 C-100 -62 -126 -44 -136 -20 C-108 -26 -84 -14 -52 -18Z" fill="url(#' + p + 'par' + (o.v || '') + ')"' + STK + '/>';
    g += leg(-26, -50, 17, 0, 'par' + (o.v || ''), p) + leg(30, -50, 17, 0, 'par' + (o.v || ''), p);
    var body = 'M-64 -50 C-72 -112 -28 -132 12 -126 C54 -120 72 -90 62 -50 C40 -16 -42 -14 -64 -50Z';
    g += K.fur(body, 'url(#' + p + 'par' + (o.v || '') + ')', { tex: false });
    g += '<path d="M-40 -36 C-20 -24 30 -24 52 -42 C46 -24 22 -12 -6 -12 C-26 -12 -38 -24 -40 -36Z" fill="url(#' + p + 'belly)"/>' + spots('#c0406a', [[-30, -100, 7], [-8, -112, 5], [-44, -74, 5]]);
    g += '<path d="M40 -110 C50 -150 52 -180 52 -200 L84 -200 C86 -170 84 -140 68 -100Z" fill="url(#' + p + 'par' + (o.v || '') + ')"' + STK + '/>';
    // Kamm
    g += '<path d="M60 -226 C40 -250 -8 -246 -40 -212 C-18 -216 6 -204 22 -196 C40 -196 56 -204 70 -214Z" fill="url(#' + p + 'plate)"' + STK + '/><path d="M40 -232 C16 -236 -6 -226 -20 -214" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/>';
    g += '<g transform="translate(70 -192) rotate(' + ((o.tilt || 0) * 1.2) + ') scale(1.26) translate(-70 192)">';
    var head = 'M48 -228 C64 -244 104 -240 114 -222 C122 -208 108 -192 84 -190 C56 -188 40 -202 40 -214 C40 -220 44 -224 48 -228Z';
    g += K.fur(head, 'url(#' + p + 'par' + (o.v || '') + ')', { tex: false });
    g += K.eye(78, -218, 12, look, { lash: 1 }) + K.blush(94, -202, 9, 6) + '<path d="M84 -198 Q98 -190 108 -200" fill="none" stroke="#3a2420" stroke-width="2.3" stroke-linecap="round"/>';
    g += '</g>';
    return { svg: g };
  };
  H.diplo = function (p, o) {
    o = o || {}; var K = AK.Kit(p, o), g = '', look = o.look || [1.4, .4];
    g += '<path d="M-60 -64 C-110 -56 -150 -44 -164 -8 C-120 -22 -90 -8 -54 -26Z" fill="url(#' + p + 'dip' + (o.v || '') + ')"' + STK + '/>';
    g += leg(-36, -52, 17, 0, 'dip' + (o.v || ''), p) + leg(34, -52, 17, 0, 'dip' + (o.v || ''), p);
    g += '<path d="M24 -90 C30 -140 40 -170 56 -190 L90 -176 C80 -150 82 -120 72 -80Z" fill="url(#' + p + 'dip' + (o.v || '') + ')"' + STK + '/>';
    var body = 'M-68 -54 C-78 -108 -30 -124 8 -118 C56 -112 82 -88 74 -54 C50 -22 -50 -20 -68 -54Z';
    g += K.fur(body, 'url(#' + p + 'dip' + (o.v || '') + ')', { tex: false });
    g += '<path d="M-48 -38 C-24 -26 34 -26 62 -40 C54 -22 26 -14 -6 -14 C-30 -14 -44 -26 -48 -38Z" fill="url(#' + p + 'belly)"/>' + spots('#2a8a9a', [[-34, -94, 7], [-8, -104, 5], [-50, -72, 5]]);
    var head = 'M44 -228 C60 -252 108 -250 122 -228 C130 -212 112 -196 90 -194 C62 -192 40 -206 44 -228Z';
    g += '<g transform="translate(80 -200) rotate(' + ((o.tilt || 0) * 1.2) + ') scale(1.26) translate(-80 200)">';
    g += '<path d="M56 -194 C52 -210 54 -216 56 -222 L96 -214 C92 -200 90 -196 90 -190Z" fill="url(#' + p + 'dip' + (o.v || '') + ')"' + STK + '/>';
    g += K.fur(head, 'url(#' + p + 'dip' + (o.v || '') + ')', { tex: false });
    g += K.eye(82, -226, 12, look, { lash: 1 }) + K.blush(98, -210, 9, 6) + '<path d="M90 -204 Q104 -196 116 -208" fill="none" stroke="#3a2420" stroke-width="2.3" stroke-linecap="round"/>';
    g += '</g>';
    return { svg: g };
  };
  JZ.dinoKit = { H: H, defs: defs };
})(window);
