# Architecture & Design

## Product
A lightweight, responsive React portfolio and development archive for Megiddo-Cmd. The site is a static single-page experience with no backend, database, authentication, or third-party runtime dependency. Vite builds the app into `dist/` for static hosting.

## Design
- **Design movement:** Aurora glassmorphism with restrained neo-brutalist labels and editorial portfolio typography.
- **Core principles:** (1) readable first—blur never reduces contrast; (2) personal archive over résumé template; (3) one clear featured build, with honest scope; (4) graceful mobile behavior and reduced-motion support.
- **Color philosophy:** near-black ink (`#080b12`) establishes a quiet technical canvas; electric cyan is the ownable signal color for curiosity and making, balanced with soft violet aurora light.
- **Layout paradigm:** asymmetric editorial composition: slim vertical identity rail on wide screens, staggered hero and archive bands, and a compact stacked flow on mobile. Content is left-aligned rather than centered in a generic card grid.
- **Signature elements:** translucent glass panels with fine luminous edges; blurred cyan/lilac aurora fields; small mono-spaced archive indices and status markers.
- **Interaction philosophy:** language selector changes the intro in place; navigation scrolls to named sections; project and repository links open their destinations; hover/focus states are explicit and keyboard reachable.
- **Animation:** slow ambient aurora drift and subtle card lift/edge glow. Respect `prefers-reduced-motion`; no essential content depends on animation.
- **Typography system:** Manrope for display and interface, system Korean sans stack (`Pretendard`, Apple SD Gothic Neo, Noto Sans KR) for Korean text, and a system monospace for labels.
- **Brand essence:** a practical-minded Korean developer's evolving archive, for people curious about systems, tools, and experiments. Personality: curious, candid, resourceful.
- **Brand voice:** direct, warm, lightly playful. Examples: “안녕, 메기도야. 복잡한 건 덜고 쓸모 있는 걸 만듭니다.” / “시스템을 만지고, 작은 도구로 불편함을 줄입니다.”
- **Wordmark & logo:** custom text wordmark `MEGIDDO` paired with a cyan four-point spark / terminal-cursor glyph, built as an inline SVG mark.
- **Signature brand color:** electric cyan `#71e7ff`.

## Structure
- `src/App.tsx`: page composition, navigation, and language state.
- `src/components/GlassCard.tsx`: reusable accessible glass surface.
- `src/data/content.ts`: localized interface copy and profile content.
- `src/styles.css`: tokens, responsive layout, and motion.
- `public/manus-routes.json`: source route manifest for Preview.
- Vite / React / TypeScript; static build only.
