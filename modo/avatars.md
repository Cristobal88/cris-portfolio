# Avatars

**File:** `src/modo/avatars/index.tsx`

## LevisAvatar

Red circle (`#C51230`) with Levi's logo image.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `number` | `48` | Diameter in px |

```tsx
<LevisAvatar size={48} />
```

**Requires:** `/loyalty-nav/levis-logo.png` in `public/`.

---

## McDonaldsAvatar

Fully inline SVG — red circle + golden arches. No external file dependency.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `number` | `48` | Diameter in px |

```tsx
<McDonaldsAvatar size={48} />
```

---

## UserCircleAvatar

Generic user avatar. Renders initials on a slate-blue circle, or an `<img>` if `src` is provided.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `number` | `48` | Diameter in px |
| `initials` | `string` | `'SD'` | 1–2 letter initials (shown when no `src`) |
| `src` | `string` | — | Image URL; if provided, renders `<img>` instead of initials |

```tsx
// Initials
<UserCircleAvatar initials="CL" />

// Image
<UserCircleAvatar src="/loyalty-nav/avatar-cris.jpg" initials="CL" />
```

---

## BnaBankCircle

BNA (Banco de la Nación Argentina) isotipo. Fully inline SVG, teal `#007894` circle with building mark.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `number` | `40` | Diameter in px (note: default is 40, not 48) |

```tsx
<BnaBankCircle size={40} />
```

**Note:** Default size is 40px to match the AccountCard layout spec.

---

## Design tokens used

- Levi's brand: `#C51230`
- McDonald's brand: `#D52B1E`
- BNA brand: `#007894`
- UserCircle bg: `#c4d4de`, text: `#5a7a8f`
- Font: `FONT.body` (Red Hat Display)
