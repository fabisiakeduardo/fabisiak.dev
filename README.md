# fabisiak.dev

Personal site of Eduardo Fabisiak, backend-focused software engineer.
Live at [fabisiak.dev](https://fabisiak.dev).

## Stack

- **Next.js 15** (App Router, static export-friendly)
- **Tailwind CSS 4**
- **Three.js** for the hero planet (lazy, client only)
- CSS animations (no animation library)
- Canvas star field and SVG schematics (no image dependencies)

## Commands

```bash
npm install
npm run dev     # local development
npm run build   # production build
npm start       # serve production build
npm test        # content tests
```

## Structure

```
src/
├── app/               # layout, metadata, global styles, 404
├── content/           # bilingual content (PT/EN)
└── components/        # Nav, Hero, Terminal, PlanetScene, Starfield, About, Projects,
                       # Security, Experience, StackSection, Blog, Footer, case study, post
```

Content lives in `src/content/content.js` in both Portuguese and English;
the toggle in the nav switches language and persists the choice. A first visit
follows the browser language.

The terminal in the hero is real: `help` lists the commands. They navigate the
site, print the stack (`neofetch`), switch language and poke the planet
(`impact`, `shield`).
