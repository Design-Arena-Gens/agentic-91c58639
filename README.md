# Monkey Chauffeur Showdown 🐒🚗

A playful Next.js scene where a confident cartoon monkey driver screeches to a halt, leans out of the window, and theatrically scolds a wobbly night-wanderer under neon street lights. Expressive facial animations, luminous lighting, and browser-generated comedic sound effects bring the short gag to life.

## Getting Started

### Requirements

- Node.js ≥ 18
- npm (bundled with Node) or pnpm/yarn

### Install & Run

```bash
npm install
npm run dev
```

Open http://localhost:3000 to enjoy the animated vignette. Tap or press a key once to unlock audio if your browser blocks auto-play.

### Production Build

```bash
npm run build
npm start
```

## Project Notes

- Built with Next.js 14 app router and plain CSS artistry—no external animation libraries required.
- Cartoon visuals are handcrafted with CSS gradients, keyframes, and layered divs to simulate a lively nighttime street.
- Sound effects (engine hum, brake squeal, horn, monkey chatter) are synthesized on the fly via the Web Audio API, keeping the bundle asset-light.
- Honors `prefers-reduced-motion` to avoid overwhelming motion-sensitive viewers.

## Scripts

- `npm run dev` – Development server
- `npm run build` – Production bundle
- `npm run start` – Serve the built app
- `npm run lint` – Next.js ESLint checks

Have fun remixing the scene—drop in new characters, adjust the timeline, or hook up additional audio gags to extend the comedy sketch.
