# PALETA.md — Los Amigos de Rubén (LADR)

Paleta extraída del logo de referencia (`brand/logo-ladr-ref.jpg`): estética negra, cromo metálico, dorado brillante y acentos de fuego (amarillo → naranja → rojo).

## Colores base

| Rol | Token CSS sugerido | Hex | Uso |
| :--- | :--- | :--- | :--- |
| Fondo principal | `--bg-primary` | `#0B0B0C` | Fondo general (dark mode nativo) |
| Superficie / tarjetas | `--bg-surface` | `#161618` | Cards de proyectos, directores, modales |
| Borde sutil | `--border-subtle` | `#2A2A2E` | Divisores y contornos |
| Texto principal (cromo claro) | `--text-primary` | `#F5F5F7` | Títulos y cuerpo principal |
| Texto secundario (cromo medio) | `--text-secondary` | `#B0B3B8` | Subtítulos, metadatos, roles |

## Acentos de marca (Logo LADR)

| Rol | Token CSS sugerido | Hex | Uso |
| :--- | :--- | :--- | :--- |
| Oro brillante | `--accent-gold-light` | `#FDE047` | Highlights, brillos, hover |
| Oro principal | `--accent-gold` | `#F59E0B` | CTAs principales, estrellas, badges |
| Bronce / oro profundo | `--accent-gold-dark` | `#B45309` | Sombras, estados activos, degradados |
| Naranja fuego | `--accent-orange` | `#F97316` | Acentos de energía, etiquetas |
| Rojo fuego | `--accent-red` | `#DC2626` | Acentos fuertes, alertas, hover secundario |

## Degradados clave

- **Dorado LADR:** `linear-gradient(135deg, #FDE047 0%, #F59E0B 50%, #B45309 100%)`
- **Cromo:** `linear-gradient(180deg, #FFFFFF 0%, #D4D4D8 55%, #71717A 100%)`
- **Fuego (alas/rayos):** `linear-gradient(135deg, #FDE047 0%, #F97316 55%, #DC2626 100%)`

> **Nota sobre el archivo del logo:** `brand/logo-ladr-ref.jpg` trae fondo de cuadrícula de transparencia horneado (es `.jpg`, no `.png` transparente). Conviene exportar o recortar la versión `.png` / `.webp` con fondo transparente real antes de usarla en el header o como íconos PWA.
