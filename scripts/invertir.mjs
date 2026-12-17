// Genera versiones invertidas de las imágenes marcadas con `invertir: true`
// (planimetrías sobre fondo oscuro): invierte, gira el tono 180° y lleva el fondo a blanco.
// Salida: src/generated/inv/<proyecto>/<archivo>.jpg (no se versiona; se regenera en cada build).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { parse } from 'yaml';

const BASE = 'src/content/proyectos';
const OUT = 'src/generated/inv';
let hechas = 0, existentes = 0;

for (const slug of fs.readdirSync(BASE)) {
  const md = path.join(BASE, slug, 'index.md');
  if (!fs.existsSync(md)) continue;
  const fm = fs.readFileSync(md, 'utf8').match(/^---\n([\s\S]*?)\n---/);
  if (!fm) continue;
  const data = parse(fm[1]) || {};
  for (const it of data.imagenes || []) {
    if (!it || !it.invertir || !it.imagen) continue;
    const src = path.join(BASE, slug, it.imagen);
    if (/\.gif$/i.test(src) || !fs.existsSync(src)) continue;
    const dst = path.join(OUT, slug, path.basename(src).replace(/\.[^.]+$/, '.jpg'));
    if (fs.existsSync(dst) && fs.statSync(dst).mtimeMs >= fs.statSync(src).mtimeMs) { existentes++; continue; }
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    const { data: px, info } = await sharp(src).rotate().removeAlpha()
      .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
      .raw().toBuffer({ resolveWithObject: true });
    const { width: w, height: h } = info;
    // invertir + girar tono 180° (HSL): c' = c + 255 - max - min
    for (let i = 0; i < px.length; i += 3) {
      const r = px[i], g = px[i + 1], b = px[i + 2];
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      px[i] = r + 255 - mx - mn; px[i + 1] = g + 255 - mx - mn; px[i + 2] = b + 255 - mx - mn;
    }
    // color de fondo = mediana del borde; se escala para que quede blanco
    const borde = [[], [], []];
    const push = (x, y) => { const k = (y * w + x) * 3; for (let c = 0; c < 3; c++) borde[c].push(px[k + c]); };
    for (let x = 0; x < w; x += 2) for (const y of [0, 2, 4, h - 5, h - 3, h - 1]) push(x, y);
    for (let y = 0; y < h; y += 2) for (const x of [0, 2, 4, w - 5, w - 3, w - 1]) push(x, y);
    const fondo = borde.map((v) => { v.sort((a, b) => a - b); return Math.max(v[v.length >> 1], 1); });
    for (let i = 0; i < px.length; i += 3) for (let c = 0; c < 3; c++) px[i + c] = Math.min(255, Math.round(px[i + c] * 255 / fondo[c]));
    await sharp(px, { raw: { width: w, height: h, channels: 3 } }).jpeg({ quality: 86 }).toFile(dst);
    hechas++;
  }
}
console.log(`invertir: ${hechas} generadas, ${existentes} ya estaban`);
