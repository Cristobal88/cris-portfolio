# PhoneShell

**File:** `src/modo/PhoneShell.tsx`

A 390×844 iPhone 14 frame with rounded corners, drop shadow, and clipped overflow. All demo screens are rendered inside this shell.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `React.ReactNode` | required | Screen content |
| `background` | `string` | `'#ffffff'` | CSS background of the frame body |

## Design tokens used

- Size: 390×844px (MODO DS "Medium" breakpoint)
- Border radius: 50px
- Shadow: `0 48px 100px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08)`

## Usage

```tsx
import { PhoneShell } from '../modo'

<PhoneShell background="#031061">
  <StatusBar onLight={false} transparent />
  <MyScreen />
</PhoneShell>
```

## Gotchas

- `overflow: hidden` is set — anything that overflows the 390×844 box is clipped.
- `transform: translateZ(0)` enables GPU compositing layer for smooth animations inside.
- `flexShrink: 0` prevents the shell from shrinking in flex containers.
