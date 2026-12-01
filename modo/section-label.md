# SectionLabel

**File:** `src/modo/SectionLabel.tsx`

Uppercase 13px label used as section headings in the home feed (Tus Cuentas, Tus Promociones, Tu Actividad).

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `React.ReactNode` | required | Label text |

## Design tokens used

- Font size: 13px, weight 500
- Color: `#717171`
- Text transform: uppercase
- Font: `FONT.body` (Red Hat Display)

## Usage

```tsx
import { SectionLabel } from '../modo'

<SectionLabel>Tus Cuentas</SectionLabel>
<SectionLabel>Tu Actividad</SectionLabel>
```

## Gotchas

- Renders as `<span>`, not a block element — wrap in a `<div>` for block layout.
- Color is intentionally muted gray, not `COLOR.textDark`.
