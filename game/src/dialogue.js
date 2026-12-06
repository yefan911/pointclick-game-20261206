export class DialogueBox {
  constructor() {
    this.lines = [];
    this.index = 0;
    this.lineStart = null;
    this.time = 0;
  }

  say(lines) {
    this.lines = Array.isArray(lines) ? lines.slice() : [];
    this.index = 0;
    this.lineStart = null;
  }

  isActive() {
    return this.index < this.lines.length;
  }

  advance() {
    if (this.isActive()) this.index += 1;
    this.lineStart = null;
    return this.isActive();
  }

  current() {
    return this.isActive() ? this.lines[this.index] : null;
  }

  setLineTime(t) {
    if (!Number.isFinite(t)) return;
    this.time = t;
    if (this.isActive() && (this.lineStart === null || t < this.lineStart)) {
      this.lineStart = t;
    }
  }

  draw(ctx, W, H, t) {
    const line = this.current();
    if (!line) return;
    this.setLineTime(t);
    const text = String(line.text ?? '');
    const elapsed = Math.max(0, this.time - this.lineStart);
    const chars = Math.floor(elapsed * 45);
    const width = Math.min(1160, Math.max(0, W - 32));
    const x = (W - width) / 2;
    const bottom = Math.min(638, H - 16);
    const y = bottom - 118;
    const textX = x + 28;
    const maxWidth = Math.min(1080, Math.max(1, width - 56));
    ctx.save();
    ctx.fillStyle = 'rgba(18, 22, 27, 0.96)';
    ctx.strokeStyle = '#785b35';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, width, 118, 14);
    ctx.fill();
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = 'bold 22px Georgia';
    ctx.fillStyle = '#e6b65c';
    ctx.fillText(String(line.who ?? 'Narrator'), textX, y + 12);
    ctx.font = '26px Georgia';
    ctx.fillStyle = '#f1e8d7';
    const rows = [''];
    for (const character of text.slice(0, chars)) {
      const last = rows.length - 1;
      if (character === '\n') {
        rows.push('');
      } else if (rows[last] && ctx.measureText(rows[last] + character).width > maxWidth) {
        const space = rows[last].lastIndexOf(' ');
        if (space > 0 && character !== ' ') {
          const word = rows[last].slice(space + 1) + character;
          rows[last] = rows[last].slice(0, space);
          rows.push(word);
        } else {
          rows.push(character === ' ' ? '' : character);
        }
      } else {
        rows[last] += character;
      }
    }
    ctx.save();
    ctx.beginPath();
    ctx.rect(textX, y + 42, maxWidth, 68);
    ctx.clip();
    const first = Math.max(0, rows.length - 3);
    rows.slice(first).forEach((row, i) => ctx.fillText(row, textX, y + 44 + i * 32));
    ctx.restore();
    if (chars >= text.length && Math.floor(elapsed * 2) % 2 === 0) {
      ctx.fillStyle = '#e6b65c';
      ctx.beginPath();
      ctx.moveTo(x + width - 35, bottom - 25);
      ctx.lineTo(x + width - 19, bottom - 25);
      ctx.lineTo(x + width - 27, bottom - 15);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
}
