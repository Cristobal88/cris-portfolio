# StatusBar

**File:** `src/modo/StatusBar.tsx`

iOS status bar with Dynamic Island. The icon color (time, signal, battery) animates between black and white using Framer Motion when `onLight` changes.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onLight` | `boolean` | required | `true` = dark icons (for light bg), `false` = white icons (for dark bg) |
| `transparent` | `boolean` | `false` | If true, background behind icons is transparent |
| `background` | `string` | `'#ffffff'` | Solid color behind icons to occlude scrolling content |

## Variants

- **Default** (`transparent={false}`): solid background + animated icon color
- **Transparent** (`transparent={true}`): no background fill — use over full-bleed hero images

## Design tokens used

- Height: 62px (iOS safe area + island padding)
- zIndex layers: bg=199, island=201, icons=200
- Icon color transition: 0.4s easeInOut via Framer Motion

## Usage

```tsx
import { StatusBar } from '../modo'

// Light screen (green header)
<StatusBar onLight={false} background="#008859" />

// Dark/image screen
<StatusBar onLight={false} transparent />

// White screen
<StatusBar onLight={true} />
```

## Gotchas

- The island `div.ios-island` requires the CSS class `.ios-island` to be defined (see `ios/index.md`).
- Always place `StatusBar` inside `PhoneShell`, positioned absolutely at the top.
- `pointerEvents: none` — the bar never intercepts clicks.
- Uses `motion.div` from framer-motion for the color animation.
