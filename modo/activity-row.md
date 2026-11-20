# ActivityRow

**File:** `src/modo/ActivityRow.tsx`

A single transaction feed row. Shows avatar, name, subject/time, amount, and optional cashback bubble.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'reintegro' \| 'payment' \| 'transfer'` | required | Controls sign color |
| `avatar` | `React.ReactNode` | required | Avatar element (LevisAvatar, McDonaldsAvatar, img, etc.) |
| `name` | `string` | required | Primary line — merchant or person name |
| `subject` | `string` | required | Verb — "Pagaste", "Recibiste", "Enviaste" |
| `time` | `string` | required | Relative time — "1 min", "10:30", "Ayer", "Lun" |
| `amount` | `string` | required | Amount with sign: `'+$2.500'` or `'-$10.000'` |
| `cashbackTag` | `string` | — | Yellow bubble text, e.g. `"$2.500 de REINTEGRO"` |

## Variants

| Variant | Sign color | Use case |
|---------|-----------|----------|
| `reintegro` | Dark green `#00471b` | Received cashback / reward |
| `payment` | Red `#e2034d` | Paid to merchant |
| `transfer` | Red `#e2034d` | P2P sent or received |

## Design tokens used

- Name: 15px/500, `COLOR.textDark`
- Subject/time: 14px, `#717171`
- Amount: 20px/400
- Cashback tag: 10px/700, `#FFC738` background, `'Quicksand', sans-serif`

## Usage

```tsx
import { ActivityRow, LevisAvatar, McDonaldsAvatar } from '../modo'

<ActivityRow
  variant="payment"
  avatar={<LevisAvatar size={48} />}
  name="Levis store"
  subject="Pagaste"
  time="1 min"
  amount="-$10.000"
  cashbackTag="$2.500 de REINTEGRO"
/>

<ActivityRow
  variant="transfer"
  avatar={<img src="/avatar.jpg" style={{ width: 48, height: 48, borderRadius: '50%' }} />}
  name="Santiago Duran"
  subject="Enviaste"
  time="10:00"
  amount="-$3.400"
/>
```

## Gotchas

- The sign (`+` or `-`) is parsed from `amount[0]` — always include the sign character.
- `cashbackTag` is only visually appropriate for `payment` variant, but is not enforced.
- Avatar sizing is the caller's responsibility — 48px is the standard.
