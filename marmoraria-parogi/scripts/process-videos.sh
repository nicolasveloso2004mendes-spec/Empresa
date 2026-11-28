#!/usr/bin/env bash
# Prepara os vídeos REAIS e autorizados da Parogi para a web.
#
# Entrada:  assets-src/videos/*.mp4|mov  (originais ficam intocados)
# Saída:    public/videos/portfolio/<nome>-1080.mp4  (H.264, sem áudio, faststart)
#           public/videos/portfolio/<nome>-720.mp4   (versão leve para celular)
#           public/posters/<nome>.webp               (quadro do segundo 1)
#
# Sequência da hero (opcional): crie assets-src/videos/hero-sequence.txt com
# uma linha por trecho:  arquivo.mp4 inicio_em_segundos duracao_em_segundos
#   ex.:  veios.mp4 2.0 2.5
# A ordem sugerida é: close dos veios, bancada, acabamento, ambiente, instalação,
# projeto final. Use só trechos que existem. O script corta, une com fade
# curto entre cortes e gera public/videos/hero/hero-{1080,720,mobile}.mp4.
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=assets-src/videos
OUT=public/videos/portfolio
mkdir -p "$OUT" public/posters public/videos/hero

command -v ffmpeg >/dev/null || { echo "FFmpeg não encontrado."; exit 1; }

shopt -s nullglob nocaseglob
for f in "$SRC"/*.mp4 "$SRC"/*.mov; do
  name=$(basename "${f%.*}" | tr '[:upper:]' '[:lower:]' | tr -c 'a-z0-9-\n' '-')
  echo "→ $name"
  ffmpeg -loglevel error -y -i "$f" -an -vf "scale='min(1920,iw)':-2,fps=30" \
    -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -movflags +faststart "$OUT/$name-1080.mp4"
  ffmpeg -loglevel error -y -i "$f" -an -vf "scale='min(1280,iw)':-2,fps=30" \
    -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart "$OUT/$name-720.mp4"
  ffmpeg -loglevel error -y -ss 1 -i "$f" -frames:v 1 -vf "scale='min(1920,iw)':-2" -c:v libwebp -quality 82 "public/posters/$name.webp"
done

SEQ="$SRC/hero-sequence.txt"
if [[ -f "$SEQ" ]]; then
  echo "→ sequência da hero"
  tmp=$(mktemp -d)
  i=0
  while read -r file start dur; do
    [[ -z "${file:-}" || "$file" == \#* ]] && continue
    ffmpeg -loglevel error -y -ss "$start" -t "$dur" -i "$SRC/$file" -an \
      -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30,fade=t=in:st=0:d=0.35,fade=t=out:st=$(echo "$dur - 0.35" | bc):d=0.35" \
      -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p "$tmp/$(printf %02d $i).mp4"
    echo "file '$tmp/$(printf %02d $i).mp4'" >> "$tmp/list.txt"
    i=$((i+1))
  done < "$SEQ"
  ffmpeg -loglevel error -y -f concat -safe 0 -i "$tmp/list.txt" -c copy "$tmp/seq.mp4"
  ffmpeg -loglevel error -y -i "$tmp/seq.mp4" -c:v libx264 -crf 23 -preset slow -movflags +faststart public/videos/hero/hero-1080.mp4
  ffmpeg -loglevel error -y -i "$tmp/seq.mp4" -vf scale=1280:-2 -c:v libx264 -crf 26 -preset slow -movflags +faststart public/videos/hero/hero-720.mp4
  # Recorte vertical 9:16 para celular, centrado (ajuste o x= se o foco estiver deslocado)
  ffmpeg -loglevel error -y -i "$tmp/seq.mp4" -vf "crop=ih*9/16:ih,scale=720:-2" -c:v libx264 -crf 26 -preset slow -movflags +faststart public/videos/hero/hero-mobile.mp4
  ffmpeg -loglevel error -y -i "$tmp/seq.mp4" -frames:v 1 -c:v libwebp -quality 82 public/posters/hero.webp
  rm -rf "$tmp"
fi
echo "Concluído. Registre cada vídeo em src/data/image-audit.md."
