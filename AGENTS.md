# fabisiak.dev

Personal site of Eduardo Fabisiak. Next.js 15 (App Router) + Tailwind 4, bilingual PT/EN.
All motion is CSS. The only runtime dependencies beyond Next/React are `three` (hero planet)
and the Markdown tooling for the blog.

## Commands

- `npm install` - install deps
- `npm run build` - production build (the main verification step)
- `npm start` - serve the production build locally
- `npm test` - content tests (`node --test`)

## Conventions

- All visible copy lives in `src/content/content.js` in both `pt` and `en`. Never hardcode strings in components.
- Use the author's copy as written. Do not rewrite, shorten or add claims, metrics, clients, technologies or employment. Project cards show the project `description`.
- No em-dashes or en-dashes in visible copy. Use a comma, colon or period.
- Blog posts are Markdown in `content/blog/` with frontmatter (title, date, excerpt, tags).
- Design tokens in `@theme` inside `src/app/globals.css`. Single dark theme on `space`.
  Accents are semantic: `ember` for actions and highlights, `ion` for links, `mint` only for "ok" lines in the terminal.
- Type: Inter for display and body, JetBrains Mono for the terminal and UI labels, Doto for dot-matrix accents.
- Motion: CSS only, `transform` and `opacity` only, UI under 300ms, presses `scale(0.97)`, hover gated behind `(hover: hover)`, reduced motion keeps opacity and drops movement. Use the easing tokens (`--ease-out`, `--ease-in-out`, `--ease-drawer`); never `ease-in` on UI and never `transition: all`.
- Terminal flavor: an interactive Arch/Ghostty-style shell (`Terminal.jsx`, `❯` prompts, `/` global modal and `fastfetch` in Stack).
- Commits: authored by Eduardo, no AI co-author trailers.

## Structure

- `src/components/PlanetScene.jsx`: the hero. Real-time relativistic Schwarzschild black hole (Gargantua) in Three.js/GLSL with gravitational lensing, accretion flares, and 3D-projected orbiting core tech satellites. Pauses off-screen and under reduced motion.
- `src/components/Starfield.jsx`: quiet canvas starfield backdrop with subtle parallax.
- `src/components/Terminal.jsx`: the interactive shell (`help`, `whoami`, `ls`, `cat`, `open`, `cd`, `shield`, `impact`, `spin`, `neofetch`, `contact`, `lang`, `history`, `clear`, `sudo`) and global `/` command modal. Output is derived from `(key, args)` at render time, so it translates when the language changes.
- `src/lib/ship.js`: event bus from the terminal/nav to the hero scene and command modal.
- `src/components/ProjectsReel.jsx` + `src/components/ProjectVisual.jsx`: scroll-driven featured projects reel with floating 3D monochrome point-cloud canvases and open-source ledger.
- `src/components/TechIcon.jsx`: curated inline SVG icons for the author's stack technologies.
- `Layout.jsx` sets `data-js` on `<html>`; entrance states in CSS only exist under that mark, so the server HTML, no-JS and reduced motion all show the full page.
