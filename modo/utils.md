# formatARS

**File:** `src/modo/utils.ts`

Formats a number string to Argentine peso display format: dots as thousands separators, comma as decimal separator.

## Props / signature

```ts
formatARS(raw: string): string
```

| Param | Type | Description |
|-------|------|-------------|
| `raw` | `string` | Input number, optionally with comma decimal (`"1500"`, `"1500,50"`) |

## Examples

```ts
formatARS("1500")      // → "1.500"
formatARS("1500,50")   // → "1.500,50"
formatARS("93500,50")  // → "93.500,50"
formatARS("")          // → ""
```

## Usage

```tsx
import { formatARS } from '../modo'

<span>${formatARS("93500,50")}</span>
// renders: $93.500,50
```

## Gotchas

- Input must use comma as decimal separator (Argentine convention), not period.
- Returns empty string if `raw` is falsy.
