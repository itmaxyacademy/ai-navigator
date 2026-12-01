# AI Navigator UI Direction

**Design read:** A practical learning workspace for Indonesian learners and working adults. Prioritize clear progress, readable lessons, and calm controls. Keep Maxy Academy's existing amber as the product accent and use slate neutrals to keep content in focus. These tokens govern the AI Navigator shell and its learning controls. Embedded product simulators retain their own recognizable brand palettes, surfaces, and visual patterns (for example Claude's warm orange/brown tones and Gemini's blue/violet tones); simulator-specific styling must not be globally flattened or recolored.

**Dials:** ENERGY 2 / RHYTHM 2 / MOTION 1.

## Tokens

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| Primary | `#A94F00` | `#FFC15C` | Links, selected controls |
| Primary action | `#FFB034` | `#FFB034` | Main action with dark text |
| Secondary | `#334155` | `#CBD5E1` | Supporting action |
| Background | `#F5F6F7` | `#111722` | Page canvas |
| Surface | `#FFFFFF` | `#1A2230` | Cards and menus |
| Raised surface | `#F8FAFC` | `#222D3D` | Nested panels |
| Border | `#D7DEE7` | `#344154` | Separation and controls |
| Text | `#17212F` | `#F1F5F9` | Main copy |
| Muted text | `#475569` | `#C0CAD8` | Secondary copy |
| Success | `#13734D` | `#64D6A1` | Completion and positive state |
| Warning | `#8A4B00` | `#FFC15C` | Attention and limits |
| Error | `#B42335` | `#FDA4AF` | Errors and destructive actions |

Typography uses Plus Jakarta Sans with the system sans-serif fallback. The scale is 12, 14, 16, 20, 24, and 32 px; lesson copy should use 16 px or larger on phones. Use a 4 px spacing base, with 8, 12, 16, 24, 32, and 48 px steps. Radii are 8 px for controls, 12 px for compact panels, 18 px for cards, and 24 px for major dialogs.

Use solid color, restrained borders, and elevation only for the AI Navigator shell. Product simulators may use their native brand color treatments and gradients when those are part of the demonstrated interface. Interaction motion should last 150–220 ms and stop under `prefers-reduced-motion`. Keep focus rings visible in both themes. Mobile controls keep a 44 px minimum touch area; content should reflow instead of creating page-level horizontal scroll.

## Localization

Shared navigation and theme labels are catalogued in `src/i18n/translations.ts`. Course copy and simulator interfaces remain authored in Indonesian until each module's content has an approved English translation; do not machine-rewrite learning material without review.
