# Icons

**File:** `src/modo/icons/index.tsx`

All icon components as named exports. SVG paths are extracted directly from Figma — do not modify.

## Action icons

| Component | Size | Color | Usage |
|-----------|------|-------|-------|
| `BellIcon` | 20×23 | `currentColor` | Notification bell in TopAppBar |
| `ArrowUpIcon` | 12×18 | white | Enviar button |
| `QRIcon` | 21×21 | white | Pagar button |
| `StarIcon` | 24×24 | `#008859` (green) | Favourite account indicator |
| `LinkIcon` | 20×9 | `#121212` | Pedir button |
| `RechargeIcon` | 17×17 | `#121212` | Recargas button |
| `InviteIcon` | 20×18 | `#121212` | Invitar button |

## Nav icons

All nav icons accept `selected?: boolean` (default `false`).

| Component | Size | Selected color | Unselected color |
|-----------|------|----------------|-----------------|
| `HomeNavIcon` | 25×25 | `#008859` | `#121212` |
| `PromosNavIcon` | 24×25 | `#008859` | `#121212` |
| `WalletNavIcon` | 24×22 | `#008859` | `#121212` |
| `MenuNavIcon` | 24×24 | `#008859` | `#121212` |

## Usage

```tsx
import { BellIcon, HomeNavIcon, QRIcon } from '../modo'

// Action icon
<BellIcon />

// Nav icon (controlled)
<HomeNavIcon selected={activeTab === 0} />

// Nav icon (always active)
<HomeNavIcon selected />
```

## Gotchas

- `BellIcon` uses `fill="currentColor"` — set `color` on the parent to control it.
- Arrow and QR icons have white fills hardcoded (designed for green/dark button backgrounds).
- Link, Recharge, Invite icons have `#121212` fills hardcoded (designed for white ghost buttons).
- Do not change viewBox or path data — these are exact Figma extractions.
