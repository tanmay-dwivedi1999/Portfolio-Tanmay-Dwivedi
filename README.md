# Tanmay Dwivedi — Portfolio

Personal portfolio and resume site. Built with React, TypeScript, GSAP, and Three.js.

## Tech stack

- **React 18** + **TypeScript**
- **Vite**
- **GSAP** (ScrollTrigger, ScrollSmoother, SplitText via `lib/gsap`)
- **Three.js** (React Three Fiber, Drei)
- **CSS** (custom, no UI framework)

## Getting started

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## GSAP Club plugins

ScrollSmoother and SplitText are included from **`lib/gsap`** (ESM). They are loaded via the `gsap-club` Vite alias. For production use, ensure you have a valid [Club GreenSock](https://gsap.com/pricing/) license and replace the files in `lib/gsap` if needed.

## Project structure

```
src/
  constants/     # Site identity, social links, config
  components/    # React components and styles
  context/      # React context (e.g. loading state)
  data/         # Static data (e.g. 3D bone names)
lib/
  gsap/         # GSAP Club ESM plugins (ScrollSmoother, SplitText)
public/
  images/       # Static assets
```

## License

MIT
