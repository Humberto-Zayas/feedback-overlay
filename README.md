# feedback-overlay

A visual annotation overlay for React + Vite apps. Drop it into any staging environment so clients can draw, arrow, box, and type directly on the page, then save a merged screenshot.

## Preview

| Step 1 | Step 2 | Step 3 |
|---|---|---|
| ![Step 1](./1.png) | ![Step 2](./2.png) | ![Step 3](./3.png) |

## Install

```bash
npm install github:Humberto-Zayas/feedback-overlay
```

## Usage

Mount `FeedbackOverlay` near the root of your app. The simplest setup — works immediately in any environment:

```tsx
// main.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { FeedbackOverlay } from 'feedback-overlay'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <FeedbackOverlay />
  </StrictMode>,
)
```

`enabled` defaults to `true`, so `<FeedbackOverlay />` with no props renders the toolbar right away. Press `Cmd+K` / `Ctrl+K` to open it.

### Environment gating

If you only want the overlay in dev/staging and not in production, pass `enabled` explicitly:

```tsx
<FeedbackOverlay enabled={import.meta.env.DEV || import.meta.env.VITE_FEEDBACK_ENABLED === 'true'} />
```

| Environment | How to activate | Result |
|---|---|---|
| Local dev (`npm run dev`) | No setup needed — `import.meta.env.DEV` is `true` | Overlay shows |
| Local dev with env var | Create `.env.development` with `VITE_FEEDBACK_ENABLED=true` | Overlay shows |
| Staging (`vite build`) | Set `VITE_FEEDBACK_ENABLED=true` in your CI/hosting env vars before build | Overlay shows |
| Staging (local preview) | Create `.env.staging`, run `vite --mode staging` | Overlay shows |
| Production | Leave `VITE_FEEDBACK_ENABLED` unset | Overlay hidden |

> **Important:** Vite bakes env vars into the bundle at build time. The `VITE_FEEDBACK_ENABLED` value must be set *before* running `vite build` — it cannot be changed at runtime after the build.

## Tools

| Tool | Description |
|---|---|
| Select | Click and move existing annotations |
| Draw | Freehand pen |
| Arrow | Click and drag to draw an arrow |
| Box | Click and drag to draw a rectangle |
| Circle | Click and drag to draw an ellipse |
| Text | Click anywhere to add editable text |
| Undo / Redo | Step through annotation history |
| Clear | Remove all annotations |
| Save | Merges your annotations onto a screenshot and downloads a PNG |

## Keyboard shortcuts

- `Cmd+K` / `Ctrl+K` — open feedback mode
- `Esc` — close feedback mode

## Peer dependencies

Your project must have `react` and `react-dom` installed (v17 or later).

## Try the demo

A working demo app is included in the `demo/` directory. It's a plain React + Vite app with the overlay already wired up — good for trying out the tools before integrating into your own project.

```bash
# 1. Install root deps (feedback-overlay itself)
npm install

# 2. Install and run the demo
cd demo
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser. Press `Cmd+K` to open the feedback overlay and try the tools.

## Development (this repo)

```bash
# Install root deps
npm install

# Build the package
npm run build

# Run the demo against local source (no build needed — demo aliases src directly)
cd demo
npm install
npm run dev
```
