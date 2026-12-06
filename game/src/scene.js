// MIRA AND THE LAST LIGHT — a self-contained painting in 1280 × 720 logical pixels.
// t is seconds. Interaction centres: lamp (654, 430), mat (514, 496),
// flask (458, 412), boathouse door (1118, 470), telescope (873, 426).
const WIDTH = 1280;
const HEIGHT = 720;
const HORIZON = 304;
const TAU = Math.PI * 2;

function seeded(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// Generate the brush marks once; animation never consumes or changes the seed.
const random = seeded(0x4d495241);
const clouds = Array.from({ length: 19 }, () => ({
  x: random() * 1400 - 90, y: 65 + random() * 215,
  width: 90 + random() * 220, height: 3 + random() * 10,
  alpha: 0.035 + random() * 0.065,
}));
const waves = Array.from({ length: 145 }, () => ({
  x: random() * WIDTH, y: HORIZON + 7 + random() ** 1.65 * 248,
  width: 9 + random() * 65, phase: random() * TAU,
}));
const grain = Array.from({ length: 170 }, () => ({
  x: random() * WIDTH, y: 445 + random() * 275,
  width: 2 + random() * 16, alpha: 0.025 + random() * 0.085,
}));
const grass = Array.from({ length: 100 }, () => ({
  x: random() * WIDTH, y: 542 + random() * 141,
  height: 5 + random() * 14, phase: random() * TAU,
}));
const gulls = [
  { x: 559, y: 174, size: 10, phase: 0.4 },
  { x: 596, y: 194, size: 7, phase: 2.1 },
  { x: 785, y: 228, size: 6, phase: 1.2 },
  { x: 1000, y: 134, size: 9, phase: 3.3 },
  { x: 1031, y: 150, size: 6, phase: 4.8 },
];
const coastline = [
  [0, 432], [86, 421], [174, 430], [254, 419], [346, 441],
  [439, 447], [516, 458], [600, 453], [684, 471], [756, 468],
  [837, 483], [913, 482], [989, 504], [1075, 514], [1172, 542], [1280, 540],
];

function polygon(ctx, points, fill, stroke, width = 1) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
}

function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
  ctx.fill();
}

function line(ctx, x1, y1, x2, y2, color, width = 1) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function glow(ctx, x, y, radius, stops) {
  const paint = ctx.createRadialGradient(x, y, 0, x, y, radius);
  for (const [offset, color] of stops) paint.addColorStop(offset, color);
  ellipse(ctx, x, y, radius, radius, paint);
}

function drawSky(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, 350);
  sky.addColorStop(0, '#19243f');
  sky.addColorStop(0.39, '#44425f');
  sky.addColorStop(0.72, '#9b7982');
  sky.addColorStop(1, '#efbd89');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  for (const cloud of clouds) {
    ctx.fillStyle = `rgba(230, 195, 180, ${cloud.alpha})`;
    ctx.beginPath();
    ctx.moveTo(cloud.x, cloud.y);
    ctx.bezierCurveTo(cloud.x + cloud.width * 0.3, cloud.y - cloud.height,
      cloud.x + cloud.width * 0.7, cloud.y - cloud.height * 0.8,
      cloud.x + cloud.width, cloud.y);
    ctx.bezierCurveTo(cloud.x + cloud.width * 0.6, cloud.y + cloud.height * 0.4,
      cloud.x + cloud.width * 0.2, cloud.y + cloud.height * 0.7, cloud.x, cloud.y);
    ctx.fill();
  }
  ellipse(ctx, 766, 68, 1.3, 1.3, 'rgba(255, 235, 209, 0.52)');
  ellipse(ctx, 1138, 92, 0.9, 0.9, 'rgba(255, 235, 209, 0.3)');
  glow(ctx, 879, 291, 188, [
    [0, 'rgba(255, 217, 157, 0.58)'], [0.35, 'rgba(246, 171, 126, 0.25)'],
    [1, 'rgba(246, 171, 126, 0)'],
  ]);
  ellipse(ctx, 879, 294, 30, 30, '#f8d6a2');
  ellipse(ctx, 879, 294, 25, 25, 'rgba(255, 228, 180, 0.36)');
}

function drawSea(ctx, t) {
  const sea = ctx.createLinearGradient(0, HORIZON, 0, 585);
  sea.addColorStop(0, '#ad9b9b');
  sea.addColorStop(0.14, '#788b98');
  sea.addColorStop(0.5, '#4c6d80');
  sea.addColorStop(1, '#293e54');
  ctx.fillStyle = sea;
  ctx.fillRect(0, HORIZON, WIDTH, 290);
  line(ctx, 0, HORIZON + 0.5, WIDTH, HORIZON + 0.5, 'rgba(244, 212, 177, 0.5)');
  polygon(ctx, [[0, 326], [54, 319], [112, 321], [183, 312], [247, 317],
    [313, 315], [392, 329]], 'rgba(80, 92, 111, 0.43)');

  for (let i = 0; i < 24; i += 1) {
    const y = 310 + i * 6;
    const width = 32 + i * 2.8;
    const shift = Math.sin(t * 0.65 + i * 1.8) * (3 + i * 0.3);
    line(ctx, 879 - width + shift, y, 879 + width * 0.75 + shift, y,
      `rgba(248, 201, 148, ${0.19 * (1 - i / 27)})`, 1.4 + i * 0.035);
  }
  for (const wave of waves) {
    const depth = (wave.y - HORIZON) / 250;
    const x = wave.x + Math.sin(t * 0.42 + wave.phase) * 3;
    const y = wave.y + Math.sin(t * 0.65 + wave.phase) * (0.25 + depth);
    ctx.strokeStyle = `rgba(217, 219, 211, ${0.07 + depth * 0.1})`;
    ctx.lineWidth = 0.7 + depth * 0.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + wave.width * 0.45, y - 1.5, x + wave.width, y);
    ctx.stroke();
  }

  // The ship gives three short flashes, then waits for an answer.
  ctx.save();
  ctx.translate(1048, 328 + Math.sin(t * 0.45) * 0.65);
  polygon(ctx, [[-47, 2], [43, 2], [31, 10], [-32, 10]], '#394552');
  ctx.fillStyle = '#424c58';
  ctx.fillRect(-25, -6, 51, 8);
  ctx.fillRect(-2, -13, 20, 8);
  ctx.fillRect(10, -19, 5, 7);
  line(ctx, -17, -24, -17, 2, '#3a4856', 1.5);
  line(ctx, -17, -20, -39, 0, 'rgba(52, 66, 80, 0.65)');
  line(ctx, -17, -20, 19, 0, 'rgba(52, 66, 80, 0.65)');
  line(ctx, -31, 13, 32, 13, 'rgba(209, 196, 181, 0.23)');
  const beat = ((t % 4.8) + 4.8) % 4.8;
  const signal = beat < 0.16 || (beat > 0.33 && beat < 0.49) || (beat > 0.67 && beat < 0.83);
  if (signal) glow(ctx, -5, -10, 12, [
    [0, 'rgba(255, 239, 180, 0.95)'], [0.18, 'rgba(255, 211, 139, 0.55)'],
    [1, 'rgba(255, 211, 139, 0)'],
  ]);
  ellipse(ctx, -5, -10, signal ? 1.7 : 0.8, signal ? 1.7 : 0.8,
    signal ? '#fff0bc' : '#a69d88');
  ctx.restore();
}

function drawSeaBeam(ctx, strength) {
  if (strength <= 0) return;
  // Paint the distant light before the land, so buildings naturally occlude it.
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, HORIZON, WIDTH, 290);
  ctx.clip();
  const beam = ctx.createLinearGradient(654, 430, 1280, 353);
  beam.addColorStop(0, `rgba(255, 221, 152, ${strength * 0.27})`);
  beam.addColorStop(0.6, `rgba(255, 228, 176, ${strength * 0.13})`);
  beam.addColorStop(1, 'rgba(255, 226, 167, 0)');
  polygon(ctx, [[654, 420], [1280, 272], [1280, 442], [654, 444]], beam);
  polygon(ctx, [[654, 424], [1280, 304], [1280, 410], [654, 439]], beam);
  polygon(ctx, [[654, 428], [1280, 331], [1280, 385], [654, 435]], beam);
  ctx.restore();
}

function drawPoint(ctx) {
  const cliff = ctx.createLinearGradient(0, 426, 0, HEIGHT);
  cliff.addColorStop(0, '#586265');
  cliff.addColorStop(0.55, '#3c464e');
  cliff.addColorStop(1, '#222e3c');
  polygon(ctx, [...coastline, [1280, 720], [0, 720]], cliff);
  polygon(ctx, [[0, 487], [74, 460], [151, 501], [188, 602], [101, 676], [0, 646]], '#424e56');
  polygon(ctx, [[0, 597], [100, 555], [126, 633], [79, 720], [0, 720]], '#303c49');
  polygon(ctx, [[107, 660], [211, 589], [316, 621], [351, 720], [167, 720]], '#35434f');
  polygon(ctx, [[759, 617], [872, 584], [960, 644], [925, 720], [798, 720]], '#303e49');
  polygon(ctx, [[1001, 616], [1144, 585], [1280, 629], [1280, 720], [1060, 720]], '#3c4750');
  line(ctx, 103, 676, 188, 602, 'rgba(164, 161, 140, 0.16)', 2);
  line(ctx, 960, 644, 925, 720, 'rgba(13, 27, 39, 0.4)', 3);

  const turf = ctx.createLinearGradient(0, 442, 0, 653);
  turf.addColorStop(0, '#7e8064');
  turf.addColorStop(0.5, '#626c56');
  turf.addColorStop(1, '#414e47');
  polygon(ctx, [...coastline, [1280, 620], [1196, 603], [1096, 623], [1001, 611],
    [893, 631], [780, 608], [664, 626], [544, 613], [437, 635], [316, 612],
    [209, 642], [104, 614], [0, 635]], turf);

  ctx.fillStyle = '#8a826b';
  ctx.beginPath();
  ctx.moveTo(-30, 596);
  ctx.bezierCurveTo(206, 599, 340, 523, 514, 508);
  ctx.bezierCurveTo(680, 500, 908, 521, 1113, 502);
  ctx.lineTo(1151, 527);
  ctx.bezierCurveTo(898, 556, 704, 534, 526, 548);
  ctx.bezierCurveTo(306, 560, 198, 650, -30, 657);
  ctx.closePath();
  ctx.fill();
  for (const mark of grain) {
    line(ctx, mark.x, mark.y, mark.x + mark.width, mark.y - 2,
      `rgba(226, 212, 174, ${mark.alpha})`);
  }
  polygon(ctx, [[36, 476], [60, 458], [95, 462], [112, 482], [80, 492], [43, 488]], '#666e67');
  polygon(ctx, [[938, 500], [950, 478], [979, 482], [993, 507], [967, 516]], '#4f5d5d');
  line(ctx, 950, 478, 979, 482, '#9b9b7b', 1.5);
}

function drawLighthouse(ctx) {
  ellipse(ctx, 228, 477, 100, 18, 'rgba(23, 34, 43, 0.3)');
  polygon(ctx, [[162, 456], [283, 456], [294, 475], [150, 475]], '#858b83');
  const wall = ctx.createLinearGradient(164, 0, 281, 0);
  wall.addColorStop(0, '#a6a69a');
  wall.addColorStop(0.27, '#e0d7bb');
  wall.addColorStop(0.6, '#c7c5b4');
  wall.addColorStop(1, '#737f87');
  const tower = [[199, 176], [252, 176], [281, 464], [164, 464]];
  polygon(ctx, tower, wall);
  ctx.save();
  polygon(ctx, tower);
  ctx.clip();
  polygon(ctx, [[180, 237], [266, 247], [270, 286], [175, 275]], '#a45850');
  polygon(ctx, [[168, 352], [277, 361], [282, 404], [162, 394]], '#9d514b');
  const shade = ctx.createLinearGradient(204, 0, 282, 0);
  shade.addColorStop(0, 'rgba(29, 45, 57, 0)');
  shade.addColorStop(1, 'rgba(29, 45, 57, 0.3)');
  ctx.fillStyle = shade;
  ctx.fillRect(200, 176, 90, 288);
  for (let i = 0; i < 32; i += 1) {
    const y = 185 + i * 8.7;
    line(ctx, 170, y, 279, y + 1.4, 'rgba(74, 83, 83, 0.065)');
  }
  ctx.restore();
  for (const y of [210, 317]) {
    ctx.fillStyle = '#45535d';
    ctx.beginPath();
    ctx.moveTo(216, y + 24);
    ctx.lineTo(216, y + 7);
    ctx.bezierCurveTo(216, y - 3, 231, y - 3, 231, y + 7);
    ctx.lineTo(231, y + 24);
    ctx.closePath();
    ctx.fill();
    line(ctx, 218, y + 23, 218, y + 5, '#eee1bc', 2);
    line(ctx, 214, y + 25, 234, y + 25, '#a5a99c', 3);
  }
  ctx.fillStyle = '#35434c';
  ctx.beginPath();
  ctx.moveTo(205, 462);
  ctx.lineTo(205, 429);
  ctx.bezierCurveTo(205, 406, 240, 406, 240, 429);
  ctx.lineTo(240, 462);
  ctx.closePath();
  ctx.fill();
  line(ctx, 223, 419, 223, 461, '#56616a');
  ellipse(ctx, 232, 444, 2, 2, '#cfb473');
  line(ctx, 157, 474, 288, 474, '#b5b39a', 2);
  ctx.fillStyle = '#606a72';
  ctx.fillRect(179, 176, 95, 7);
  const glass = ctx.createLinearGradient(194, 125, 255, 173);
  glass.addColorStop(0, '#8b9b9e');
  glass.addColorStop(0.5, '#475c68');
  glass.addColorStop(1, '#c4b48d');
  ctx.fillStyle = glass;
  ctx.fillRect(194, 125, 63, 50);
  ellipse(ctx, 226, 150, 10, 15, 'rgba(222, 197, 133, 0.42)');
  line(ctx, 226, 135, 226, 166, '#bbaa7b', 3);
  for (const x of [194, 215, 237, 257]) line(ctx, x, 123, x, 176, '#3a4954', 3);
  line(ctx, 194, 145, 257, 145, 'rgba(226, 219, 191, 0.5)');
  polygon(ctx, [[184, 124], [226, 91], [268, 124]], '#354958');
  polygon(ctx, [[186, 123], [226, 92], [226, 123]], '#52616a');
  line(ctx, 184, 124, 268, 124, '#a5a79b', 2);
  line(ctx, 226, 91, 226, 72, '#394c5c', 3);
  line(ctx, 216, 78, 244, 78, '#465668', 1.5);
  polygon(ctx, [[242, 74], [250, 78], [242, 82]], '#465668');
  line(ctx, 178, 161, 275, 161, '#3e505c', 2);
  line(ctx, 178, 177, 275, 177, '#34434f', 2);
  for (let x = 179; x <= 274; x += 12) line(ctx, x, 161, x, 177, '#3c4c58', 2);
}

function windowPane(ctx, x, y, width, height) {
  ctx.fillStyle = '#6b645c';
  ctx.fillRect(x - 4, y - 4, width + 8, height + 8);
  const glass = ctx.createLinearGradient(x, y, x + width, y + height);
  glass.addColorStop(0, '#7e817c');
  glass.addColorStop(0.5, '#b8a27d');
  glass.addColorStop(1, '#ddba84');
  ctx.fillStyle = glass;
  ctx.fillRect(x, y, width, height);
  line(ctx, x + width / 2, y, x + width / 2, y + height, '#d6c7a8', 3);
  line(ctx, x, y + height / 2, x + width, y + height / 2, '#d6c7a8', 3);
  line(ctx, x - 5, y + height + 4, x + width + 6, y + height + 4, '#e0cfac', 4);
}

function drawCottage(ctx) {
  ellipse(ctx, 586, 490, 210, 24, 'rgba(23, 35, 42, 0.24)');
  const plaster = ctx.createLinearGradient(0, 350, 0, 483);
  plaster.addColorStop(0, '#d3bfa1');
  plaster.addColorStop(1, '#a69c88');
  ctx.fillStyle = plaster;
  ctx.fillRect(408, 349, 340, 129);
  polygon(ctx, [[748, 350], [774, 358], [774, 474], [748, 478]], '#7a837b');
  for (let y = 365; y < 470; y += 18) line(ctx, 413, y, 746, y, 'rgba(88, 83, 73, 0.1)');
  ctx.fillStyle = '#978f83';
  ctx.fillRect(674, 275, 23, 53);
  ctx.fillStyle = '#666b69';
  ctx.fillRect(670, 272, 31, 8);
  line(ctx, 676, 294, 697, 294, '#b7aa90');
  polygon(ctx, [[386, 359], [461, 292], [690, 292], [773, 359]], '#4b535e');
  polygon(ctx, [[386, 359], [461, 292], [575, 292], [549, 359]], '#59616a');
  for (let i = 1; i < 6; i += 1) {
    const y = 292 + i * 11;
    line(ctx, 461 - i * 12, y, 690 + i * 13.2, y, 'rgba(188, 177, 153, 0.18)');
  }
  line(ctx, 460, 292, 691, 292, '#9d9a88', 3);
  line(ctx, 385, 359, 774, 359, '#d7c6a4', 5);
  windowPane(ctx, 575, 386, 59, 52);
  windowPane(ctx, 682, 379, 37, 42);
  ctx.fillStyle = '#6a6c62';
  ctx.fillRect(489, 385, 59, 92);
  ctx.fillStyle = '#45565b';
  ctx.fillRect(495, 391, 47, 85);
  ctx.fillStyle = '#858b7d';
  ctx.fillRect(502, 399, 32, 30);
  line(ctx, 518, 399, 518, 429, '#c2b89c', 2);
  ellipse(ctx, 534, 446, 2.5, 2.5, '#d8b86d');

  polygon(ctx, [[410, 369], [759, 369], [783, 396], [397, 396]], '#76695f');
  line(ctx, 410, 369, 759, 369, '#b4a38a', 2);
  ctx.fillStyle = '#444f50';
  ctx.fillRect(398, 393, 385, 7);
  ctx.fillStyle = '#b3a58a';
  ctx.fillRect(412, 400, 8, 87);
  ctx.fillRect(748, 400, 8, 87);
  line(ctx, 414, 400, 414, 486, '#e3cc9f', 2);
  line(ctx, 750, 400, 750, 486, '#e3cc9f', 2);
  ctx.fillStyle = '#7a7767';
  ctx.fillRect(408, 476, 355, 16);
  line(ctx, 408, 476, 763, 476, '#c4b592', 2);
  for (let x = 424; x < 761; x += 26) line(ctx, x, 479, x - 3, 490, '#656b61');
  ctx.fillStyle = '#9a957d';
  ctx.fillRect(420, 492, 339, 10);
  line(ctx, 420, 493, 759, 493, '#c9ba96');
  line(ctx, 423, 451, 469, 451, '#9d9a80', 5);
  for (const x of [430, 447, 464]) line(ctx, x, 453, x, 475, '#7c8372', 3);

  polygon(ctx, [[483, 489], [544, 489], [554, 501], [475, 501]], '#4a4140');
  polygon(ctx, [[485, 489], [542, 489], [549, 498], [480, 498]], '#a78659');
  for (let x = 486; x < 543; x += 5) line(ctx, x, 491, x - 2, 497, '#786444');
  line(ctx, 480, 500, 550, 500, '#c1a16a');
}

function drawBoathouse(ctx, open) {
  ellipse(ctx, 1110, 525, 139, 20, 'rgba(20, 33, 42, 0.3)');
  ctx.fillStyle = '#5d7170';
  ctx.fillRect(1001, 393, 227, 126);
  polygon(ctx, [[1001, 394], [1108, 350], [1228, 394]], '#617673');
  for (let x = 1008; x < 1228; x += 17) {
    line(ctx, x, 395, x, 516, '#3d5659', 2);
    line(ctx, x + 3, 398, x + 3, 513, 'rgba(191, 192, 160, 0.19)');
  }
  polygon(ctx, [[982, 398], [1106, 332], [1245, 398], [1227, 400],
    [1106, 349], [1001, 400]], '#394b57');
  line(ctx, 985, 397, 1106, 333, '#8b9388', 2);
  line(ctx, 1106, 333, 1244, 398, '#727f7c', 2);
  ctx.fillStyle = '#b2aa8b';
  ctx.fillRect(998, 397, 7, 120);
  ctx.fillRect(1224, 399, 6, 120);
  windowPane(ctx, 1024, 421, 32, 30);
  ctx.fillStyle = '#374e52';
  ctx.fillRect(1076, 397, 91, 17);
  ctx.fillStyle = '#c2bea2';
  ctx.font = '10px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BOATHOUSE', 1121, 406);
  ctx.fillStyle = '#bab294';
  ctx.fillRect(1073, 418, 88, 103);
  ctx.fillStyle = '#263f45';
  ctx.fillRect(1079, 423, 77, 94);

  if (open) {
    const room = ctx.createLinearGradient(1080, 423, 1156, 517);
    room.addColorStop(0, '#493b31');
    room.addColorStop(0.58, '#8c6743');
    room.addColorStop(1, '#d3a263');
    ctx.fillStyle = room;
    ctx.fillRect(1080, 424, 75, 93);
    line(ctx, 1082, 493, 1155, 493, '#514433', 4);
    for (let x = 1088; x < 1154; x += 15) line(ctx, x, 426, x, 490, 'rgba(35, 33, 28, 0.2)');
    ellipse(ctx, 1133, 454, 12, 13, '#c7a77b');
    ellipse(ctx, 1133, 454, 6, 7, '#6e5740');
    line(ctx, 1124, 447, 1129, 451, '#9e5e46', 4);
    line(ctx, 1137, 458, 1143, 463, '#9e5e46', 4);
    ctx.fillStyle = '#b08c53';
    ctx.fillRect(1110, 486, 19, 27);
    ctx.fillStyle = '#dbbd7a';
    ctx.fillRect(1114, 482, 9, 5);
    line(ctx, 1113, 489, 1113, 509, '#d5b774', 2);
    polygon(ctx, [[1080, 423], [1043, 438], [1043, 533], [1080, 517]], '#614b39', '#352f2b', 2);
    for (let i = 1; i < 5; i += 1) {
      const x = 1080 - i * 7.4;
      line(ctx, x, 423 + i * 3, x, 517 + i * 3.2, '#3c342d');
    }
    line(ctx, 1048, 447, 1075, 509, '#98734d', 4);
    ellipse(ctx, 1050, 480, 2.8, 3.2, '#d5b36d');
    polygon(ctx, [[1080, 518], [1156, 518], [1185, 542], [1091, 540]], 'rgba(232, 175, 91, 0.15)');
  } else {
    const wood = ctx.createLinearGradient(1080, 424, 1155, 517);
    wood.addColorStop(0, '#654b3b');
    wood.addColorStop(1, '#322d2d');
    ctx.fillStyle = wood;
    ctx.fillRect(1080, 424, 75, 93);
    for (let x = 1093; x < 1155; x += 15) line(ctx, x, 425, x, 516, '#302d2a');
    line(ctx, 1085, 435, 1150, 435, '#896b4a', 5);
    line(ctx, 1085, 507, 1150, 507, '#775c40', 5);
    line(ctx, 1086, 503, 1149, 438, '#7c6042', 6);
    ellipse(ctx, 1146, 470, 5, 6, '#3e352c');
    ellipse(ctx, 1147, 468, 3.2, 3.2, '#dab66d');
    ellipse(ctx, 1146, 467, 1.1, 1.1, '#fae0a0');
    line(ctx, 1147, 474, 1147, 478, '#c09a56', 2);
  }
  line(ctx, 1079, 437, 1086, 437, '#2b3231', 3);
  line(ctx, 1079, 500, 1086, 500, '#2b3231', 3);
  line(ctx, 1076, 520, 1159, 520, '#d1bd93', 3);
  ellipse(ctx, 1202, 500, 13, 17, '#737360');
  ellipse(ctx, 1202, 500, 8, 11, '#4c605e');
  line(ctx, 1197, 484, 1205, 484, '#a49c78', 2);
}

function drawTelescope(ctx) {
  ellipse(ctx, 872, 514, 46, 7, 'rgba(20, 34, 41, 0.25)');
  line(ctx, 872, 440, 864, 497, '#374b51', 5);
  line(ctx, 872, 443, 838, 512, '#33474e', 6);
  line(ctx, 872, 443, 900, 513, '#435555', 6);
  line(ctx, 873, 445, 900, 511, '#ada27c', 1.5);
  line(ctx, 850, 487, 889, 487, '#596357', 2);
  line(ctx, 872, 419, 872, 450, '#9a8457', 6);
  ellipse(ctx, 872, 431, 7, 7, '#b99b5e');
  ellipse(ctx, 872, 431, 2.5, 2.5, '#435256');
  ctx.save();
  ctx.translate(877, 414);
  ctx.rotate(-0.34);
  const brass = ctx.createLinearGradient(0, -9, 0, 9);
  brass.addColorStop(0, '#e6cb8c');
  brass.addColorStop(0.4, '#b89b60');
  brass.addColorStop(1, '#6e6045');
  ctx.fillStyle = '#465353';
  ctx.fillRect(-43, -4, 17, 8);
  ctx.fillStyle = brass;
  ctx.fillRect(-29, -8, 64, 16);
  ellipse(ctx, 35, 0, 4, 10, '#6d684f');
  ellipse(ctx, 37, 0, 3, 8, '#243e4b');
  ellipse(ctx, 38, -2, 1.2, 4, '#9bbbbb');
  for (const x of [-27, -17, 28]) line(ctx, x, -8, x, 8, '#e1c17f', 2);
  line(ctx, -43, -5, -43, 5, '#b0ab8c', 3);
  ctx.restore();
}

function drawLampTable(ctx, lit, strength, t) {
  ellipse(ctx, 655, 510, 62, 9, 'rgba(25, 35, 40, 0.23)');
  for (const x of [619, 691]) {
    line(ctx, x, 467, x - 2, 509, '#4b4740', 7);
    line(ctx, x - 2, 473, x - 3, 508, '#998362', 2);
  }
  line(ctx, 618, 497, 692, 497, '#5a5041', 5);
  ctx.fillStyle = '#665642';
  ctx.fillRect(605, 460, 101, 9);
  ellipse(ctx, 655, 460, 51, 7, '#ae9267');
  line(ctx, 615, 459, 694, 459, 'rgba(228, 196, 139, 0.3)');

  if (lit && strength > 0) {
    const flicker = strength * (0.97 + Math.sin(t * 7.1) * 0.03);
    glow(ctx, 654, 430, 151, [
      [0, `rgba(255, 225, 147, ${0.66 * flicker})`],
      [0.2, `rgba(255, 193, 105, ${0.29 * flicker})`],
      [0.65, `rgba(247, 172, 81, ${0.075 * flicker})`],
      [1, 'rgba(247, 172, 81, 0)'],
    ]);
    ellipse(ctx, 654, 460, 36, 5, `rgba(255, 210, 128, ${strength * 0.25})`);
  }

  ctx.strokeStyle = '#b2985f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(640, 408);
  ctx.bezierCurveTo(632, 382, 676, 382, 668, 408);
  ctx.stroke();
  ellipse(ctx, 654, 452, 19, 5, '#65543a');
  ellipse(ctx, 654, 450, 17, 4, '#c7a66b');
  polygon(ctx, [[642, 445], [644, 413], [664, 413], [666, 445]], '#524d3b');
  const glass = ctx.createLinearGradient(642, 415, 665, 444);
  glass.addColorStop(0, lit ? '#ffe7aa' : '#435b60');
  glass.addColorStop(0.48, lit ? '#fff5ce' : '#1d343e');
  glass.addColorStop(1, lit ? '#f1b756' : '#314751');
  polygon(ctx, [[645, 416], [663, 416], [664, 443], [644, 443]], glass);
  if (lit) {
    glow(ctx, 654, 430, 34, [
      [0, 'rgba(255, 247, 199, 0.9)'], [0.3, 'rgba(255, 214, 126, 0.35)'],
      [1, 'rgba(255, 214, 126, 0)'],
    ]);
    ellipse(ctx, 654, 431, 4, 10 + Math.sin(t * 8) * 0.7, '#fff6cd');
  } else {
    line(ctx, 654, 435, 654, 442, '#9e926d', 2);
    line(ctx, 648, 418, 647, 438, 'rgba(198, 211, 192, 0.32)', 2);
  }
  line(ctx, 642, 414, 642, 444, '#b99d64', 2.5);
  line(ctx, 666, 414, 666, 444, '#a88a51', 2.5);
  ellipse(ctx, 654, 445, 13, 3, '#bd9958');
  polygon(ctx, [[638, 414], [643, 406], [665, 406], [670, 414]], '#b3955c');
  ellipse(ctx, 654, 405, 8, 2.5, '#dfbd78');
  ellipse(ctx, 654, 402, 3, 3, '#b29258');
  line(ctx, 641, 414, 667, 414, '#e4c58b', 1.5);
}

function drawOilFlask(ctx) {
  ctx.fillStyle = '#5d5847';
  ctx.fillRect(434, 426, 46, 6);
  line(ctx, 435, 426, 481, 426, '#b8a77c', 2);
  line(ctx, 441, 433, 445, 443, '#766e54', 3);
  line(ctx, 474, 433, 470, 443, '#766e54', 3);
  const bottle = ctx.createLinearGradient(449, 0, 468, 0);
  bottle.addColorStop(0, '#52706b');
  bottle.addColorStop(0.4, '#9caa81');
  bottle.addColorStop(1, '#344f50');
  polygon(ctx, [[449, 425], [449, 411], [454, 406], [454, 398],
    [462, 398], [462, 406], [467, 411], [467, 425]], bottle, '#354b49');
  ctx.fillStyle = '#b7a676';
  ctx.fillRect(450, 415, 16, 7);
  polygon(ctx, [[458, 415], [455, 419], [458, 421], [461, 419]], '#6b714e');
  ctx.fillStyle = '#a58b5b';
  ctx.fillRect(453, 395, 10, 5);
  line(ctx, 452, 412, 452, 423, 'rgba(231, 222, 170, 0.65)', 1.5);
}

function drawGrassAndStones(ctx, t) {
  ctx.lineCap = 'round';
  for (const tuft of grass) {
    // Keep the worn path legible while allowing a little grass through its edges.
    const pathY = tuft.x < 500 ? 630 - tuft.x * 0.2 : 531;
    if (Math.abs(tuft.y - pathY) < 19) continue;
    const sway = Math.sin(t * 0.8 + tuft.phase) * 1.3;
    ctx.strokeStyle = tuft.y > 620 ? '#63715a' : '#88906b';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let blade = -1; blade <= 1; blade += 1) {
      ctx.moveTo(tuft.x, tuft.y);
      ctx.quadraticCurveTo(tuft.x + blade * 3, tuft.y - tuft.height * 0.55,
        tuft.x + blade * 5 + sway, tuft.y - tuft.height + Math.abs(blade) * 3);
    }
    ctx.stroke();
  }
  for (const [x, y] of [[92, 443], [315, 455], [365, 466], [789, 486], [924, 496], [1255, 553]]) {
    for (let i = -2; i <= 2; i += 1) {
      line(ctx, x, y, x + i * 4 + Math.sin(t + x) * 0.7,
        y - 10 + Math.abs(i) * 2, '#929570', 1.5);
    }
  }
  const stones = [[81, 625], [163, 607], [244, 584], [325, 560], [404, 546],
    [483, 531], [565, 525], [655, 525], [747, 529], [841, 532], [940, 534], [1039, 529]];
  for (let i = 0; i < stones.length; i += 1) {
    const [x, y] = stones[i];
    const width = 17 + (i % 3) * 4;
    ellipse(ctx, x + 1, y + 3, width + 2, 5, 'rgba(38, 46, 44, 0.19)');
    polygon(ctx, [[x - width, y], [x - width * 0.55, y - 5], [x + width * 0.6, y - 6],
      [x + width, y - 1], [x + width * 0.5, y + 4], [x - width * 0.7, y + 4]],
    i % 2 ? '#999582' : '#aaa18a');
    line(ctx, x - width * 0.55, y - 5, x + width * 0.6, y - 6, '#c2b79b');
  }
}

function drawGulls(ctx, t) {
  ctx.strokeStyle = 'rgba(245, 228, 201, 0.76)';
  ctx.lineWidth = 1.5;
  ctx.lineCap = 'round';
  for (const gull of gulls) {
    const x = gull.x + Math.sin(t * 0.15 + gull.phase) * 9;
    const y = gull.y + Math.sin(t * 0.35 + gull.phase) * 3;
    const wing = 3 + Math.sin(t * 1.6 + gull.phase) * 2.4;
    ctx.beginPath();
    ctx.moveTo(x - gull.size, y - wing);
    ctx.quadraticCurveTo(x - gull.size * 0.45, y - wing - 2, x, y);
    ctx.quadraticCurveTo(x + gull.size * 0.45, y - wing - 2, x + gull.size, y - wing);
    ctx.stroke();
  }
}

/** Paint the complete scene without changing state or the caller's canvas settings. */
export function drawScene(ctx, state = {}, t = 0) {
  const time = Number.isFinite(t) ? t : 0;
  const lit = Boolean(state.lampLit);
  const requestedGlow = Number.isFinite(state.lampGlow) ? state.lampGlow : 1;
  const strength = lit ? Math.max(0, Math.min(1, requestedGlow)) : 0;
  ctx.save();
  try {
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.lineCap = 'butt';
    ctx.lineJoin = 'round';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    ctx.shadowColor = 'rgba(0, 0, 0, 0)';
    ctx.beginPath();
    ctx.rect(0, 0, WIDTH, HEIGHT);
    ctx.clip();
    drawSky(ctx);
    drawSea(ctx, time);
    drawSeaBeam(ctx, strength);
    drawPoint(ctx);
    drawLighthouse(ctx);
    drawCottage(ctx);
    drawBoathouse(ctx, Boolean(state.doorOpen));
    drawTelescope(ctx);
    drawLampTable(ctx, lit, strength, time);
    drawOilFlask(ctx);
    drawGrassAndStones(ctx, time);
    drawGulls(ctx, time);
  } finally {
    ctx.restore();
    ctx.beginPath();
  }
}
