export const MIRA_H = 132;
export const MIRA_W = 64;

// walkPhase is radians; advance it slowly while idle for the breathing animation.
export function drawMira(ctx, x, y, dir = 1, walkPhase = 0, moving = false) {
  const phase = Number.isFinite(walkPhase) ? walkPhase : 0;
  const swing = moving ? Math.sin(phase) * 0.32 : 0;
  const bob = moving ? -Math.abs(Math.cos(phase)) * 1.3 : Math.sin(phase * 0.7) * 1.1;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir === -1 ? -1 : 1, 1);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  function shape(color, points) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i][0], points[i][1]);
    }
    ctx.closePath();
    ctx.fill();
  }

  function oval(color, cx, cy, rx, ry) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function leg(hip, angle, trouser, boot) {
    ctx.save();
    ctx.translate(hip, -37);
    ctx.rotate(angle);
    ctx.fillStyle = trouser;
    ctx.fillRect(-5, 0, 10, 29);
    shape(boot, [[-6, 23], [5, 23], [6, 29], [13, 32],
      [14, 36], [-6, 36]]);
    ctx.fillStyle = '#352822';
    ctx.fillRect(-6, 34, 20, 3);
    ctx.restore();
  }

  // Feet stay grounded while the coat and shoulders breathe above them.
  oval('rgba(15, 26, 35, 0.24)', 1, 2, 25, 5);
  leg(-7, -swing, '#303b3e', '#67452f');
  leg(6, swing, '#3e4c4e', '#805638');
  ctx.save();
  ctx.translate(0, bob);

  // The far arm sits behind the coat.
  ctx.strokeStyle = '#a77a27';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(-9, -88);
  ctx.lineTo(-19, -60);
  ctx.stroke();
  oval('#d59c73', -18, -55, 5, 7);

  // A broad hem and sloping shoulders give the raincoat its silhouette.
  shape('#d7a52f', [[-10, -99], [9, -99], [18, -88],
    [23, -37], [-23, -37], [-17, -84]]);
  shape('#bd8a24', [[-10, -97], [-5, -91], [-10, -42],
    [-23, -37], [-17, -84]]);
  ctx.strokeStyle = '#aa7922';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(9, -86);
  ctx.lineTo(13, -42);
  ctx.moveTo(-5, -58);
  ctx.lineTo(4, -58);
  ctx.lineTo(4, -49);
  ctx.lineTo(-5, -49);
  ctx.stroke();
  oval('#785323', 11, -75, 1.7, 1.7);
  oval('#785323', 12, -62, 1.7, 1.7);

  // Dark hair, bun, and a right-facing profile.
  oval('#302b2d', -5, -115, 15, 17);
  oval('#302b2d', -19, -121, 8, 8);
  oval('#494046', -21, -124, 3, 3);
  ctx.fillStyle = '#dba57d';
  ctx.fillRect(-3, -105, 11, 12);
  shape('#edba91', [[-5, -125], [9, -125], [13, -119],
    [13, -114], [19, -110], [14, -108], [14, -102],
    [9, -98], [-1, -101], [-7, -111]]);
  shape('#302b2d', [[-12, -124], [-6, -130], [5, -130],
    [12, -125], [13, -120], [3, -122], [-3, -117],
    [-4, -106], [-10, -110]]);
  oval('#dba57d', -2, -110, 4, 5);
  oval('#2e2b2d', 10, -115, 1.4, 1.5);
  ctx.strokeStyle = '#a66451';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(10, -104);
  ctx.lineTo(13, -104);
  ctx.stroke();

  // The scarf wraps the neck and trails down the coat.
  shape('#246d70', [[-10, -100], [9, -101], [14, -95],
    [7, -90], [-12, -93]]);
  shape('#31898a', [[-8, -95], [1, -93], [-3, -72],
    [-12, -75]]);
  ctx.strokeStyle = '#62aaa4';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-7, -97);
  ctx.lineTo(8, -96);
  ctx.stroke();

  // Her near arm holds the lantern steadily beside her hip.
  ctx.strokeStyle = '#e0ad38';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(10, -87);
  ctx.lineTo(20, -69);
  ctx.lineTo(25, -62);
  ctx.stroke();
  oval('#edba91', 25, -59, 4.5, 5.5);

  ctx.save();
  const glow = ctx.createRadialGradient(25, -37, 2, 25, -37, 34);
  glow.addColorStop(0, 'rgba(255, 209, 109, 0.42)');
  glow.addColorStop(0.5, 'rgba(255, 190, 75, 0.16)');
  glow.addColorStop(1, 'rgba(255, 190, 75, 0)');
  oval(glow, 25, -37, 34, 34);
  ctx.restore();

  ctx.strokeStyle = '#514638';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(25, -52, 5, Math.PI, 0);
  ctx.lineTo(30, -48);
  ctx.moveTo(20, -52);
  ctx.lineTo(20, -48);
  ctx.stroke();
  shape('#514638', [[18, -49], [32, -49], [34, -44], [16, -44]]);
  ctx.fillStyle = '#ffd47d';
  ctx.fillRect(18, -44, 14, 17);
  oval('#fff1b5', 25, -35, 3, 6);
  ctx.strokeStyle = '#66513b';
  ctx.lineWidth = 2;
  ctx.strokeRect(18, -44, 14, 17);
  ctx.beginPath();
  ctx.moveTo(25, -44);
  ctx.lineTo(25, -27);
  ctx.stroke();
  ctx.fillStyle = '#514638';
  ctx.fillRect(16, -28, 18, 4);

  ctx.restore();
  ctx.restore();
}
