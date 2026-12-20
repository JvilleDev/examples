#!/bin/sh
# Compila las cinco demos en out/<demo>/ (Cloudflare Pages: comando `sh build.sh`, salida `out`).
set -e
rm -rf out
for d in parrilla escalada odontologia bicicletas cabanas; do
  (cd "$d" && bun install && bun run build)
  mkdir -p "out/$d"
  cp -r "$d/dist/." "out/$d/"
done
# La raíz no tiene página propia: envía al portafolio.
echo "/ https://jville.dev 302" > out/_redirects
