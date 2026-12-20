# Ejemplos de JvilleDev

Sitios de demostración para [jville.dev](https://jville.dev). Todos los negocios son ficticios.

| Carpeta | Negocio | Qué se puede hacer |
| --- | --- | --- |
| `parrilla/` | Humo Alto, parrilla a leña | Elegir el término de la carne y pedir mesa |
| `escalada/` | Monolito, gimnasio de boulder | Encender una ruta en el muro y ver el horario |
| `odontologia/` | Marfil, odontología | Comparar antes y después de cada tratamiento |
| `bicicletas/` | Piñón Fijo, taller | Tocar la bici y armar la cotización |
| `cabanas/` | Niebla Alta, hospedaje | Elegir cabaña y fechas, con total |
| `salon/` | GlowUp Studio, salón de belleza | Armar la cita |

## Las cinco nuevas (Vite, sin framework)

```bash
cd parrilla      # o cualquier otra
bun install
bun run dev      # desarrollo
bun run build    # sitio estático en dist/
```

Las rutas son relativas: `dist/` funciona en la raíz de un dominio o en una subruta.

Publicación (Cloudflare Pages, las cinco juntas): comando `sh build.sh`, directorio de salida `out`.

Teléfonos (`573000000000`), direcciones y precios son de ejemplo. Las páginas llevan `noindex`.
Los créditos de las fotos están en el pie de cada sitio.
