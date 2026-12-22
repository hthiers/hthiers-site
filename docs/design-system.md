# Design system — thiers.cl

Referencia visual del sitio. La implementación de referencia es la home,
[public/index.html](../public/index.html): todo lo que se describe aquí está en su `<style>`.

**Estado:** la home, [privacidad/](../public/privacidad/index.html) y la
[landing](../public/automatizacion-ia/index.html) usan este sistema.

---

## 1. Principios

1. **Calma antes que impacto.** Fondo claro y cálido, mucho espacio en blanco, poco texto por bloque.
   El sitio debe transmitir criterio, no entusiasmo.
2. **La tipografía hace el trabajo.** Los titulares con serifa dan el carácter. No se usan degradados,
   brillos, sombras ni efectos para "decorar". El movimiento se permite solo cuando explica el proceso
   (ver §7).
3. **Un solo acento, usado con moderación.** El verde pizarra marca lo importante (etiquetas,
   confirmaciones en ilustraciones, hover del botón principal). Nunca como fondo de grandes áreas.
4. **Ilustraciones de línea propias, no íconos genéricos.** Trazos de 1.5 px, formas geométricas
   simples, sin sets de íconos de terceros (Heroicons, etc.).
5. **Sin dependencias.** HTML y CSS embebidos, sin frameworks ni build. La única dependencia externa
   son las fuentes (ver §3).

### Lo que evitamos (el "look IA")

- Fondos azul pizarra oscuros con resplandores radiales.
- Degradados celeste → violeta, avatares circulares con iniciales.
- Inter como única fuente, etiquetas tipo "píldora" en serie.
- Grillas de tarjetas idénticas con un ícono de contorno arriba.

---

## 2. Color

Definidos como variables en `:root`. No usar valores sueltos fuera de esta tabla.

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#faf8f3` | Fondo de página (marfil cálido) |
| `--surface` | `#f0ede4` | Tarjeta destacada; hover: `#e9e5da` |
| `--ink` | `#1b1a17` | Texto principal, botón oscuro, bloque de cierre |
| `--ink-2` | `#57544c` | Texto secundario, párrafos |
| `--ink-3` | `#8c887d` | Metadatos, numeración, títulos de columnas del pie |
| `--line` | `#e2ded3` | Bordes y separadores |
| `--accent` | `#2f5d50` | Acento verde pizarra (ver principio 3) |
| `--tint-1` | `#e4e9e1` | Salvia — tarjetas e ilustraciones |
| `--tint-2` | `#ece4d6` | Arena |
| `--tint-3` | `#e2e6ea` | Gris azulado |
| `--tint-4` | `#ebe2e0` | Rosa viejo |

Sobre el bloque oscuro (`--ink`) el texto secundario es `#bdb9ae` y los bordes `#4a4842`.

Los tintes se usan en orden (1 → 4) para las tarjetas de servicios; no se mezclan dentro de una misma
tarjeta. Las tarjetas de logos de clientes son blancas (`#fff`) para que los PNG con fondo blanco no
se noten.

---

## 3. Tipografía

| Rol | Familia | Variable |
|---|---|---|
| Titulares, marca, números destacados | **Newsreader** 400/500 (serifa) | `--serif` |
| Texto, botones, navegación | **Instrument Sans** 400/500/600 | `--sans` |

Se cargan desde Google Fonts. Pendiente: alojarlas en `public/fonts/` para eliminar la dependencia
externa.

### Escala

| Elemento | Fuente | Tamaño | Interlineado | Tracking |
|---|---|---|---|---|
| H1 hero | serif 400 | `clamp(44px, 6.2vw, 82px)` | 1.04 | -0.025em |
| H2 de sección | serif 400 | `clamp(32px, 4vw, 52px)` | 1.08 | -0.02em |
| H2 de tarjeta destacada | serif 400 | `clamp(30px, 3.4vw, 44px)` | 1.1 | -0.02em |
| H3 de tarjeta | serif 400 | 24–25px | 1.15 | -0.01em |
| Párrafo de hero | sans 400 | 19px | 1.6 | — |
| Cuerpo | sans 400 | 17px | 1.6 | — |
| Texto de tarjeta | sans 400 | 15px | 1.6 | — |
| Etiqueta (*eyebrow*) | sans 600 | 13px | — | 0.02em, color `--accent` |

Reglas:
- Los titulares van siempre en serifa **peso 400**; el 500 solo para la marca.
- Nada en mayúsculas sostenidas. Mayúscula inicial solo en la primera palabra
  ("Integración de agentes IA", no "Integración De Agentes IA").
- Párrafos con ancho máximo de ~40–46 caracteres (`max-width: 40ch`–`46ch`).

---

## 4. Espaciado, radios y grilla

- **Contenedor:** `max-width: 1200px`, margen lateral 40px (16px en móvil).
- **Ritmo vertical:** 128px entre secciones (88px en móvil). Hero: 120px arriba, 112px abajo.
- **Espacio entre tarjetas:** 16px.
- **Radios:**

| Elemento | Radio |
|---|---|
| Botones | `999px` (píldora) |
| Tarjetas de logos | 14px |
| Tarjetas de servicios | 16px |
| Tarjeta destacada | 20px |
| Bloque de cierre | 24px (18px en móvil) |

- **Encabezado de sección:** grilla de 2 columnas — título a la izquierda, bajada a la derecha,
  alineados abajo.

---

## 5. Componentes

### Botones

| Clase | Aspecto | Uso |
|---|---|---|
| `.btn.btn-dark` | Fondo `--ink`, texto `--bg`; hover → `--accent` | Acción principal (WhatsApp) |
| `.btn.btn-ghost` | Borde `--line`; hover → borde `--ink` | Acción secundaria |
| `.btn.btn-light` | Fondo `--bg` | Acción principal sobre el bloque oscuro |

Padding `11px 20px`, 15px, peso 500. Máximo una acción principal y una secundaria por bloque.

### Enlace con flecha (`.link`)

Texto 15px peso 500 seguido de `→`; la flecha se desplaza 4px en hover. Para "leer más" dentro de
tarjetas.

### Tarjeta destacada (`.feature`)

Todo el bloque es un `<a>`. Dos columnas: texto (padding 56px) e ilustración sobre `--tint-1`.
Contiene etiqueta, H2, párrafo y `.link` al pie. Una por página.

### Tarjetas de servicio (`.service`)

Cuatro columnas (2 en tablet, 1 en móvil), altura mínima 340px, fondo con tinte, ilustración de
56×56 arriba, título y texto empujados abajo. Sin bordes ni sombras.

### Método (`.method`)

Cuatro columnas sobre un borde superior `--line`. Número en `--ink-3` (`01`, `02`…), H3 en serifa,
párrafo corto.

### Grilla de clientes (`.clients`)

Cuatro columnas (4 en tablet, 2 en móvil), para que 8 logos llenen dos filas. Tarjeta blanca con borde `--line`; logo en escala de grises
al 60 % que recupera el color en hover. Logos claros: clase `.invert`.

### Bloque de cierre (`.closing`)

Fondo `--ink`, texto `--bg`. H2 a la izquierda; a la derecha una frase y los botones (`.btn-light` +
`.btn-ghost`). Uno por página, justo antes del pie.

### Pie (`footer` + `.legal`)

Tres columnas: marca y cargo, servicios, contacto. Debajo, una franja con © y enlace a privacidad.

---

## 6. Ilustraciones

- SVG en línea, `stroke-width="1.5"`, `stroke-linecap` y `stroke-linejoin` redondeados.
- Trazo en `--ink`; rellenos solo con `--bg` (para tapar) o `--accent` (para el punto de atención).
- Formas geométricas simples (rectángulos, círculos, curvas). Sin personas, robots ni "cerebros".
- Cada ilustración cuenta una idea concreta (p. ej. documento → datos validados), no decora.
- Ilustraciones decorativas llevan `aria-hidden="true"`.
- Las piezas que se animan llevan una clase propia (`fa-check`, `ic-draw`…) para que el CSS las ubique;
  los trazos que se "dibujan" usan `pathLength="1"`.

---

## 7. Interacción y responsive

- Transiciones de 0.2s sobre `background`, `color`, `border-color` y `transform`.
- Los enlaces de texto de la navegación se subrayan con una línea de 1 px que crece de izquierda a
  derecha en hover.

### Movimiento

El sitio puede moverse, pero el movimiento tiene que **explicar algo**, no adornar. Reglas:

1. **Cuenta el proceso.** Solo se anima lo que muestra una idea del servicio: información que viaja
   entre fuentes y agentes, un agente que vigila, una alerta que llega, los pasos de un flujo. Nada de
   movimiento sin significado (flotar, brillar, rebotar).
2. **Dos tipos de movimiento.**
   - **De entrada:** corre una vez cuando el elemento aparece en pantalla y queda en su estado final
     (secciones que aparecen, una línea de tiempo que se dibuja). Cada paso dura entre 0.3 y 0.6 s
     con `ease-out` (la línea de tiempo, a propósito, tarda más: muestra lo que *demora* enterarse);
     desplazamientos de 8 px como máximo.
   - **Continuo (desde 2026-12-21):** solo en **ilustraciones de agentes**, donde el bucle significa
     que el agente trabaja todo el tiempo. Ciclos lentos (1.6–7.5 s), desfasados con
     `animation-delay` negativo para que no laten al unísono. Repertorio cerrado:
     - **Pulsos:** un trazo punteado en `--accent` (`stroke-dasharray: 0.1 16`, punta redonda,
       3.5 px) que avanza sobre una línea `--ink-3` animando `stroke-dashoffset`.
     - **Anillos que respiran:** un círculo de 1.5 px en `--accent` que crece y se desvanece (2.8 s)
       alrededor de un agente o un aviso.
     - **Parpadeo** suave (opacidad 1 → 0.3), solo para un punto de alerta.
     - **Secuencias:** un borde interior de 1.5 px en `--accent` que recorre los pasos de un flujo.
3. **Nunca sobre el texto.** Titulares, párrafos y botones no se animan: se leen apenas carga la
   página. La ilustración del hero sí puede moverse (es una ilustración de agentes). Siguen prohibidos
   los carruseles, *marquees*, contadores, efectos de máquina de escribir, parallax y degradados
   animados.
4. **Hover solo en el gesto.** Las tarjetas que no son enlace (servicios) no cambian de fondo en hover,
   para no parecer clicables: solo su ilustración hace un gesto mínimo (un trazo que se dibuja, una
   forma que crece).
5. **Accesible y a prueba de fallas.** Sin JS, sin `IntersectionObserver` o con
   `prefers-reduced-motion: reduce`, todo se ve en su estado final: sin entradas, sin bucles y sin
   gestos de hover. Solo CSS (`@keyframes`), sin SMIL ni librerías.

Implementación: [public/js/th-motion.js](../public/js/th-motion.js) se carga en el `<head>` sin
`defer`, agrega `<html class="motion">` y marca con `.is-visible` cada elemento con `data-reveal`
cuando asoma en pantalla. El CSS esconde el estado inicial solo bajo `.motion` y anima bajo
`.is-visible`; los gestos de hover van dentro de `@media (prefers-reduced-motion: no-preference)`.
Las ilustraciones SVG usan `transform-box: fill-box` para escalar cada pieza desde su centro.

| Dónde | Qué se mueve |
|---|---|
| Home, tarjeta destacada | Red de agentes: pulsos entre agentes (en ambos sentidos) y hacia documentos y sistemas; anillos que respiran; aviso que parpadea en el mensaje |
| Home, tarjetas de servicio (hover) | Agentes: el núcleo crece. Capacitación, procesos y arquitectura: el trazo se dibuja |
| Landing, hero | Fuentes → agente → salidas: pulsos, anillo del agente y alerta que parpadea |
| Landing, problema | Línea de tiempo "sin agente / con agente" que se dibuja al entrar |
| Landing, cuatro verbos | Lee: una línea recorre el documento. Discierne: un pulso toma una rama. Anticipa: la proyección avanza. Informa: el aviso parpadea |
| Landing, solución | Los pasos del flujo se iluminan en secuencia |
| Landing, todas las secciones | Aparecen al entrar en pantalla (opacidad y 8 px) |
- **Breakpoints:** `960px` (servicios a 2 columnas; clientes siguen en 4) y `760px` (todo a una columna;
  la navegación queda solo con el botón "Conversemos").
- Sin scroll horizontal a ningún ancho; margen lateral mínimo 16px.

---

## 8. Contenido y tracking

- Trato de **usted** al lector; primera persona singular para el consultor ("Modernizo…",
  "Cuénteme…").
- Cada enlace a `wa.me` lleva texto prellenado con el sufijo `(ref: <sección>)` — ver
  [CLAUDE.md](../CLAUDE.md#conversion-tracking-landing-page). En la home: `home-nav`, `home-hero`,
  `home-cierre`.
