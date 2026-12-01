# TopAppBar

**File:** `src/modo/TopAppBar.tsx`

The home screen app bar: avatar, greeting ("Hola [name]! 👋"), and notification bell button positioned absolutely at bottom-right.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `name` | `string` | `'Cristobal'` | First name shown in greeting |
| `avatarSrc` | `string` | — | URL for user avatar image |
| `onBell` | `() => void` | — | Click handler for bell button |

## Design tokens used

- Greeting: 22px/700, `COLOR.textDark`, `lineHeight: 28px`
- Avatar: 48×48, `borderRadius: 24`, bg `#c4d4de`
- Bell button: 48×48, `borderRadius: 18`, bg `#f8f8f8`
- Font: `FONT.body`

## Usage

```tsx
import { TopAppBar } from '../modo'

// Basic
<TopAppBar avatarSrc="/loyalty-nav/avatar-cris.jpg" />

// Custom name + bell handler
<TopAppBar
  name="María"
  avatarSrc="/avatars/maria.jpg"
  onBell={() => setShowNotifications(true)}
/>
```

## Gotchas

- The bell button is `position: absolute, bottom: 12, right: 20` — the bar must have `position: relative`.
- The avatar container has `overflow: hidden` — `avatarSrc` renders with `objectFit: cover`.
- If `avatarSrc` is not provided, the avatar area shows the `#c4d4de` background color only.
- Height of the bar is roughly 68px (8px top padding + 48px avatar + 12px bottom padding).
