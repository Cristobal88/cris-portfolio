# AccountCard

**File:** `src/modo/AccountCard.tsx`

A 250×124 card showing a bank account: logo, name, balance, account type/last4, and optional star.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `logo` | `React.ReactNode` | required | Bank logo element (BnaBankCircle, BankLogo, etc.) |
| `bankName` | `string` | required | Bank name displayed next to logo |
| `amount` | `string` | required | Balance string without `$`, formatted (e.g. `"239.500,50"`) |
| `accountType` | `string` | required | Account type code (e.g. `"CA"`, `"CC"`) |
| `last4` | `string` | required | Last 4 digits of account |
| `starred` | `boolean` | — | Shows `StarIcon` (green star) when true |

## Design tokens used

- Size: 250×124px, `borderRadius: 18px`
- Background: `#f8f8f8`, border: `rgba(18,18,18,0.05)`
- Bank name: 15px/500, `COLOR.textDark`
- Amount: 22px/700, `COLOR.textDark`, letter-spacing `-0.5px`
- Type/last4: 13px, `COLOR.placeholder` (`#929292`)
- Font: `FONT.body`

## Usage

```tsx
import { AccountCard, BnaBankCircle } from '../modo'
import { BankLogo } from '../modo-ds'

<AccountCard
  logo={<BankLogo bank="galicia" size={40} />}
  bankName="Galicia"
  amount="239.500,50"
  accountType="CA"
  last4="1234"
  starred
/>

<AccountCard
  logo={<BnaBankCircle size={40} />}
  bankName="Banco Nacional"
  amount="93.500,50"
  accountType="CA"
  last4="1234"
/>
```

## Gotchas

- Amount is rendered with a `$` prefix added by the component — do not include `$` in the `amount` prop.
- Cards are designed for horizontal scroll containers with `gap: 8`.
- `minWidth: 250` prevents cards from collapsing in flex layouts.
