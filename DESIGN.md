# Design

## Tema

Luminoso editorial. Porcelana neutra + verde salvia profundo + miel. El opuesto deliberado de ÁMBAR (oscuro/fuego).

## Color

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#fbfbf9` | Fondo base (porcelana, croma ~0 — evita la banda crema-IA) |
| `--surface` | `#f1f3ee` | Secciones alternas, tinte salvia mínimo |
| `--ink` | `#1c2420` | Texto principal (verde-negro) |
| `--muted` | `#57615b` | Texto secundario (≥5:1 sobre bg) |
| `--sage` | `#2f5244` | Color de marca: botones, links, énfasis |
| `--sage-deep` | `#254237` | Sección CTA drenched |
| `--honey` | `#b07f42` | Acento pequeño: eyebrows, la tilde del logo |

Estrategia: **Restrained** en el cuerpo, con una sección **Drenched** (CTA final verde profundo). El acento miel nunca supera el ~5% de superficie.

## Tipografía

- Display: **Marcellus** (romana lapidaria; serenidad de spa sin ser Cormorant/Playfair)
- Cuerpo: **Figtree** 300–600
- H1 ≤ 78px · escala ≥1.25 · `text-wrap:balance` en títulos

## Layout

Editorial multi-página (Astro): filas alternadas imagen/texto para tratamientos (no grids de tarjetas idénticas), splits asimétricos (1.05/.95, 1.15/.85), aire generoso (`--section: clamp(80px,12vh,150px)`).

## Motion

- **Lenis** (lerp 0.12) para scroll con inercia
- **GSAP ScrollTrigger**: `gsap.from` en `[data-reveal]` (contenido visible por defecto), parallax interno ±6% en imágenes
- **View Transitions** de Astro entre páginas (`transition:name="hero-img"`)
- Todo desactivado con `prefers-reduced-motion`

## Componentes clave

- `.btn` (sage sólido) / `.btn.ghost` / `.btn.on-dark` · `.link-arrow` con flecha que se separa al hover
- Quiz de 3 pasos (`#quiz`) → deriva a `/reservar?t=slug` con tratamiento preseleccionado
- Reserva 3 pasos (`#booking`) con progreso numerado, slots simulados deterministas y éxito con check SVG dibujado

## Imágenes

Locales en `public/img/` (verificadas una a una, sin repeticiones): hero (procedimiento), clinica (recepción con butacas verdes — eco de paleta), doctora, facial, mascarilla, ritual, masaje.
