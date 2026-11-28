// Gera as texturas NEUTRAS usadas enquanto não houver fotos reais da Parogi.
// São ilustrações procedurais (ruído SVG), não fotografias e não representam
// nenhuma pedra comercial. Saída: public/images/placeholders/{tone}.webp
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const out = new URL("../public/images/placeholders/", import.meta.url);
await mkdir(out, { recursive: true });

const W = 1600;
const H = 1200;

const tones = {
  light: { base: "#ECE9E3", vein: "#7E7B75", soft: "#CFCBC3", seed: 7 },
  dark: { base: "#1F2120", vein: "#A9A69F", soft: "#343634", seed: 19 },
  warm: { base: "#D9CFC0", vein: "#8A7C68", soft: "#C4B7A4", seed: 31 },
};

function band(n, peaks) {
  // tabela com picos estreitos -> veios finos
  const v = Array.from({ length: n }, () => 0);
  for (const [i, a] of peaks) v[i] = a;
  return v.join(" ");
}

function svg({ base, vein, soft, seed }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <filter id="cloud" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.0012 0.003" numOctaves="4" seed="${seed}" result="n"/>
      <feColorMatrix in="n" type="luminanceToAlpha" result="a"/>
      <feComponentTransfer in="a" result="a2"><feFuncA type="linear" slope="1.6" intercept="-0.35"/></feComponentTransfer>
      <feFlood flood-color="${soft}"/>
      <feComposite in2="a2" operator="in"/>
    </filter>
    <filter id="veins" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.0018 0.0055" numOctaves="7" seed="${seed + 3}" result="n"/>
      <feColorMatrix in="n" type="luminanceToAlpha" result="l"/>
      <feComponentTransfer in="l" result="m"><feFuncA type="table" tableValues="${band(48, [[17, 0.35], [18, 0.85], [19, 0.35], [27, 0.25], [28, 0.5], [29, 0.2]])}"/></feComponentTransfer>
      <feGaussianBlur in="m" stdDeviation="0.6" result="mb"/>
      <feFlood flood-color="${vein}"/>
      <feComposite in2="mb" operator="in"/>
    </filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="${seed + 9}"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.07 0"/>
    </filter>
  </defs>
  <rect width="100%" height="100%" fill="${base}"/>
  <rect width="100%" height="100%" filter="url(#cloud)"/>
  <g transform="rotate(-22 ${W / 2} ${H / 2})"><rect x="-400" y="-400" width="${W + 800}" height="${H + 800}" filter="url(#veins)"/></g>
  <rect width="100%" height="100%" filter="url(#grain)"/>
</svg>`;
}

for (const [name, t] of Object.entries(tones)) {
  const file = new URL(`${name}.webp`, out);
  await sharp(Buffer.from(svg(t))).webp({ quality: 78 }).toFile(file.pathname);
  console.log("placeholder", name, "->", file.pathname);
}
