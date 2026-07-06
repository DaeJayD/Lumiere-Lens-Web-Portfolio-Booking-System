import { createWriteStream, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateSync } from 'node:zlib';

const outDir = new URL('../public/photos/', import.meta.url);
mkdirSync(outDir, { recursive: true });

const palettes = [
  ['#e9e2d6', '#1d1b1b', '#b66a4e', '#f7f0e8'],
  ['#e1d0aa', '#283618', '#c76f42', '#f4eee1'],
  ['#efe7d8', '#151515', '#a3a3a3', '#d7b98d'],
  ['#d7dde5', '#111827', '#8796a8', '#f2f4f7'],
  ['#161616', '#a42f24', '#f1bc56', '#f4ede3'],
  ['#e7e3da', '#645143', '#9ca7a8', '#f8f6ef'],
  ['#dfe7eb', '#264653', '#e76f51', '#f2f0e6'],
  ['#f2ece1', '#2f3140', '#c9a227', '#f7f7f7']
];

const width = 900;
const height = 620;

function hexToRgb(hex) {
  const value = hex.replace('#', '');
  return [
    Number.parseInt(value.slice(0, 2), 16),
    Number.parseInt(value.slice(2, 4), 16),
    Number.parseInt(value.slice(4, 6), 16)
  ];
}

function crc32(bytes) {
  let crc = -1;
  for (const byte of bytes) {
    crc ^= byte;
    for (let i = 0; i < 8; i += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return (crc ^ -1) >>> 0;
}

function chunk(type, data) {
  const typeBytes = Buffer.from(type);
  const length = Buffer.alloc(4);
  const crc = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBytes, data])));
  return Buffer.concat([length, typeBytes, data, crc]);
}

function makePng(pixels, file) {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 2;
  header[10] = 0;
  header[11] = 0;
  header[12] = 0;
  const raw = Buffer.alloc((width * 3 + 1) * height);
  for (let y = 0; y < height; y += 1) {
    const row = y * (width * 3 + 1);
    raw[row] = 0;
    for (let x = 0; x < width; x += 1) {
      const source = (y * width + x) * 3;
      const target = row + 1 + x * 3;
      raw[target] = pixels[source];
      raw[target + 1] = pixels[source + 1];
      raw[target + 2] = pixels[source + 2];
    }
  }
  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(raw, { level: 7 })),
    chunk('IEND', Buffer.alloc(0))
  ]);
  const filePath = fileURLToPath(file);
  mkdirSync(dirname(filePath), { recursive: true });
  createWriteStream(filePath).end(png);
}

function noise(x, y, seed) {
  const n = Math.sin(x * 12.9898 + y * 78.233 + seed * 37.719) * 43758.5453;
  return n - Math.floor(n);
}

function blend(a, b, t) {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t
  ];
}

function setPixel(pixels, x, y, color) {
  if (x < 0 || y < 0 || x >= width || y >= height) return;
  const index = (Math.floor(y) * width + Math.floor(x)) * 3;
  pixels[index] = Math.max(0, Math.min(255, color[0]));
  pixels[index + 1] = Math.max(0, Math.min(255, color[1]));
  pixels[index + 2] = Math.max(0, Math.min(255, color[2]));
}

function circle(pixels, cx, cy, radius, color) {
  const r2 = radius * radius;
  for (let y = cy - radius; y <= cy + radius; y += 1) {
    for (let x = cx - radius; x <= cx + radius; x += 1) {
      const dx = x - cx;
      const dy = y - cy;
      if (dx * dx + dy * dy <= r2) setPixel(pixels, x, y, color);
    }
  }
}

function rect(pixels, x0, y0, w, h, color) {
  for (let y = y0; y < y0 + h; y += 1) {
    for (let x = x0; x < x0 + w; x += 1) setPixel(pixels, x, y, color);
  }
}

function line(pixels, x0, y0, x1, y1, color, thickness = 4) {
  const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
  for (let i = 0; i <= steps; i += 1) {
    const x = x0 + (x1 - x0) * (i / steps);
    const y = y0 + (y1 - y0) * (i / steps);
    circle(pixels, x, y, thickness, color);
  }
}

function makeImage(project, shot) {
  const [aHex, bHex, cHex, dHex] = palettes[project];
  const a = hexToRgb(aHex);
  const b = hexToRgb(bHex);
  const c = hexToRgb(cHex);
  const d = hexToRgb(dHex);
  const pixels = Buffer.alloc(width * height * 3);
  const seed = project * 13 + shot * 7;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const nx = x / width;
      const ny = y / height;
      const radial = Math.hypot(nx - 0.52, ny - 0.42);
      const mix = Math.min(1, Math.max(0, ny * 0.62 + radial * 0.38));
      const grain = (noise(x, y, seed) - 0.5) * 16;
      const base = blend(a, d, mix);
      setPixel(pixels, x, y, [base[0] + grain, base[1] + grain, base[2] + grain]);
    }
  }

  if (shot % 5 === 0) {
    circle(pixels, 470, 205, 72, c);
    rect(pixels, 405, 280, 130, 210, b);
    line(pixels, 410, 330, 250, 445, b, 12);
    line(pixels, 532, 330, 705, 250, b, 12);
  } else if (shot % 5 === 1) {
    rect(pixels, 0, 400, width, 170, b);
    rect(pixels, 535, 110, 230, 330, c);
    circle(pixels, 650, 105, 62, b);
    line(pixels, 560, 270, 350, 120, b, 10);
  } else if (shot % 5 === 2) {
    rect(pixels, 125, 95, 650, 420, d);
    rect(pixels, 170, 140, 560, 330, a);
    line(pixels, 190, 200, 700, 160, c, 7);
    line(pixels, 210, 300, 640, 415, b, 8);
  } else if (shot % 5 === 3) {
    for (let i = 0; i < 12; i += 1) {
      line(pixels, 60 + i * 74, 0, 10 + i * 78, height, i % 2 ? c : b, 7);
    }
    circle(pixels, 430, 280, 105, d);
    circle(pixels, 430, 280, 74, a);
  } else {
    rect(pixels, 160, 118, 580, 350, b);
    rect(pixels, 198, 150, 504, 286, a);
    circle(pixels, 302, 300, 70, c);
    rect(pixels, 430, 230, 210, 115, c);
  }

  const veil = shot % 2 === 0 ? [255, 255, 255] : [0, 0, 0];
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const vignette = Math.min(0.32, Math.hypot(x / width - 0.5, y / height - 0.5) * 0.38);
      const index = (y * width + x) * 3;
      pixels[index] = pixels[index] * (1 - vignette) + veil[0] * vignette;
      pixels[index + 1] = pixels[index + 1] * (1 - vignette) + veil[1] * vignette;
      pixels[index + 2] = pixels[index + 2] * (1 - vignette) + veil[2] * vignette;
    }
  }

  return pixels;
}

for (let project = 0; project < palettes.length; project += 1) {
  for (let shot = 0; shot < 5; shot += 1) {
    const path = new URL(`project-${project + 1}-shot-${shot + 1}.png`, outDir);
    makePng(makeImage(project, shot), path);
  }
}
