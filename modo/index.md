# MODO Component Library — Index

All components live in `src/modo/`. Import everything from `../modo` (or `src/modo`).

```ts
import { PhoneShell, StatusBar, BellIcon, ... } from '../modo'
```

---

## Components

| Component | File | Description |
|-----------|------|-------------|
| `formatARS` | `utils.ts` | Argentine peso number formatter |
| `PhoneShell` | `PhoneShell.tsx` | 390×844 iPhone frame |
| `StatusBar` | `StatusBar.tsx` | iOS status bar with Dynamic Island |
| `BellIcon` | `icons/index.tsx` | Notification bell |
| `ArrowUpIcon` | `icons/index.tsx` | Up arrow (Enviar) |
| `QRIcon` | `icons/index.tsx` | QR code (Pagar) |
| `StarIcon` | `icons/index.tsx` | Star / favourite |
| `LinkIcon` | `icons/index.tsx` | Chain link (Pedir) |
| `RechargeIcon` | `icons/index.tsx` | Circular arrows (Recargas) |
| `InviteIcon` | `icons/index.tsx` | Person + plus (Invitar) |
| `HomeNavIcon` | `icons/index.tsx` | Nav: Home |
| `PromosNavIcon` | `icons/index.tsx` | Nav: Promos (badge shape) |
| `WalletNavIcon` | `icons/index.tsx` | Nav: Billetera |
| `MenuNavIcon` | `icons/index.tsx` | Nav: Más (3-row blob+line) |
| `LevisAvatar` | `avatars/index.tsx` | Levi's red circle + logo |
| `McDonaldsAvatar` | `avatars/index.tsx` | McDonald's red circle + arches SVG |
| `UserCircleAvatar` | `avatars/index.tsx` | Generic initials or image avatar |
| `BnaBankCircle` | `avatars/index.tsx` | BNA teal isotipo inline SVG |
| `SectionLabel` | `SectionLabel.tsx` | Uppercase 13px section heading |
| `ActivityRow` | `ActivityRow.tsx` | Transaction feed row |
| `AccountCard` | `AccountCard.tsx` | Bank account card (250×124) |
| `TopAppBar` | `TopAppBar.tsx` | Home screen app bar |
| `BottomNav` | `BottomNav.tsx` | Frosted glass floating pill nav |

---

## Figma source

MODO DS file: `https://www.figma.com/design/YJRNxzC6gM1qDPXGyFUIyF/Slider%20-%20MODO%20DS`

All icon SVG paths were extracted directly from Figma via `get_design_context`.

---

## Design tokens

See `/Users/cris/Documents/MODO DS/CLAUDE.md` for full token reference.
Tokens re-exported from `src/modo-ds/tokens.ts`: `COLOR`, `FONT`, `RADIUS`, `SPACE`.
