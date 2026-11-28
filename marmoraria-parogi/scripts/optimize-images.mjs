// Otimiza as fotos REAIS e autorizadas da Parogi.
//
// Entrada:  assets-src/images/<categoria>/<arquivo>.(jpg|jpeg|png|webp|heic|tif)
// Saída:    public/images/<categoria>/<arquivo>.webp  (master até 2400 px, q 84)
//           public/images/<categoria>/<arquivo>.avif  (mesma resolução, q 60)
//           public/images/<categoria>/<arquivo>-lqip.txt (blur base64 para placeholder)
//
// - Preserva cor (perfil sRGB embutido, sem saturação artificial).
// - Correção de luz moderada opcional: `--normalize` aplica um ajuste leve de níveis.
// - Mantém os originais intocados em assets-src/.
// - Imprime largura/altura para copiar para o image-audit.md e para `ratio`.
import sharp from "sharp";
import { readdir, mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const src = path.join(root, "assets-src/images");
const dst = path.join(root, "public/images");
const normalize = process.argv.includes("--normalize");
const exts = new Set([".jpg", ".jpeg", ".png", ".webp", ".heic", ".tif", ".tiff"]);

const cats = (await readdir(src, { withFileTypes: true })).filter((d) => d.isDirectory());
let count = 0;

for (const cat of cats) {
  const inDir = path.join(src, cat.name);
  const outDir = path.join(dst, cat.name);
  await mkdir(outDir, { recursive: true });
  for (const f of await readdir(inDir)) {
    const ext = path.extname(f).toLowerCase();
    if (!exts.has(ext)) continue;
    const name = path.basename(f, ext).toLowerCase().replace(/[^a-z0-9-]+/g, "-");
    const input = path.join(inDir, f);
    const base = sharp(input, { failOn: "none" }).rotate().withMetadata({ icc: "srgb" });
    let pipe = base.clone().resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true });
    if (normalize) pipe = pipe.linear(1.04, -4).modulate({ brightness: 1.02 });

    const webp = path.join(outDir, `${name}.webp`);
    const info = await pipe.clone().webp({ quality: 84, smartSubsample: true }).toFile(webp);
    await pipe.clone().avif({ quality: 60, effort: 5 }).toFile(path.join(outDir, `${name}.avif`));
    const lqip = await base.clone().resize(24).webp({ quality: 40 }).toBuffer();
    await writeFile(path.join(outDir, `${name}-lqip.txt`), `data:image/webp;base64,${lqip.toString("base64")}`);

    const kb = Math.round((await stat(webp)).size / 1024);
    console.log(`${cat.name}/${name}.webp  ${info.width}x${info.height}  ratio ${(info.width / info.height).toFixed(3)}  ${kb} KB`);
    count++;
  }
}
console.log(count ? `\n${count} imagem(ns) otimizada(s).` : "Nenhuma imagem em assets-src/images/<categoria>/.");
