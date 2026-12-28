// Original UAE Golden Visa architectural arch & emblem icon.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

mkdirSync('icons', { recursive: true });

for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const cx = n / 2;
  const cy = n / 2;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      const dx = (px - cx) / n;
      const dy = (py - cy) / n;
      // Architectural pointed arch frame + inner golden key-bar & star diamond
      const inOuterArch =
        (dy >= -0.05 && dy <= 0.28 && Math.abs(dx) <= 0.22 && (Math.abs(dx) >= 0.165 || dy >= 0.225)) ||
        (dy < -0.05 && dy >= -0.29 && Math.hypot(Math.abs(dx) + 0.05, dy + 0.05) <= 0.27 &&
          Math.hypot(Math.abs(dx) + 0.05, dy + 0.05) >= 0.215);
      const inGoldCrest =
        (Math.abs(dx) + Math.abs(dy + 0.03) <= 0.105) ||
        (dy >= 0.105 && dy <= 0.155 && Math.abs(dx) <= 0.10);

      let color = 0x1f4e3d; // Deep UAE palm-emerald
      if (inGoldCrest) color = 0xd6ad53; // Muted desert gold
      else if (inOuterArch) color = 0xf6f4ee; // Warm ivory arch
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
