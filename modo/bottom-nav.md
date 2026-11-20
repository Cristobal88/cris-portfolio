# BottomNav

**File:** `src/modo/BottomNav.tsx`

Frosted glass floating pill navigation bar. Four tabs: Inicio, Promos (with red dot badge), Billetera, Más. Active tab gets a white pill background.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `activeTab` | `number` | `0` | Index of active tab (0=Inicio, 1=Promos, 2=Billetera, 3=Más) |
| `onTabChange` | `(index: number) => void` | — | Called when a tab is tapped. If omitted, component manages its own state. |

## Variants

The component works in two modes:
- **Uncontrolled** (no `onTabChange`): manages active state internally
- **Controlled** (with `onTabChange`): caller owns the active tab index

## Design tokens used

- Position: `absolute, bottom: 0`, height 108px
- Pill: `bottom: 30`, side inset 16px, `borderRadius: 22`, `backdropFilter: blur(7px)`
- Active tab: white `#fff` background, color `#008859`
- Inactive tab: transparent, color `#121212`
- Badge: 8px red dot `#E42C2C` with `#f5f5f5` border
- Font: `FONT.body`, 10px/500

## Usage

```tsx
import { BottomNav } from '../modo'

// Uncontrolled (default tab = Inicio)
<BottomNav />

// Controlled
const [tab, setTab] = useState(0)
<BottomNav activeTab={tab} onTabChange={setTab} />
```

## Gotchas

- **Must be inside a `position: relative` parent** (PhoneShell) for the `position: absolute` to work.
- The scroll area must extend to `bottom: 0` for `backdropFilter` blur to work correctly — the container beneath the pill must not have a background that blocks the blur.
- The home indicator (black pill, 134×5px) is rendered inside the component below the glass pill.
- Nav tabs are hardcoded: Home, Promos, Billetera, Más.
