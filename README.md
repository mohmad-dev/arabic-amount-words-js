# arabic-amount-words-js

[![npm version](https://img.shields.io/npm/v/%40mohmad-dev%2Farabic-amount-words-js)](https://www.npmjs.com/package/@mohmad-dev/arabic-amount-words-js) [![npm downloads](https://img.shields.io/npm/dm/%40mohmad-dev%2Farabic-amount-words-js)](https://www.npmjs.com/package/@mohmad-dev/arabic-amount-words-js) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Zero-dependency TypeScript library for **Arabic number words and tafqeet
(تفقيط)** — writing invoice/cheque amounts in Arabic words, the way Egyptian
and Gulf accounting systems print them.

```bash
npm install @mohmad-dev/arabic-amount-words-js
```

```ts
import { amountToArabicWords, numberToArabicWords } from "@mohmad-dev/arabic-amount-words-js";

amountToArabicWords("1234.56", "EGP");
// "ألف ومائتان وأربعة وثلاثون جنيه مصري وستة وخمسون قرشًا"

amountToArabicWords("100.50", "EGP", { only: true });
// "فقط مائة جنيه مصري وخمسون قرشًا لا غير"

amountToArabicWords("3.03", "SAR");
// "ثلاثة ريالات سعودية وثلاث هللات"

amountToArabicWords("3.03", "QAR");
// "ثلاثة ريالات قطرية وثلاثة دراهم"

numberToArabicWords(215);                    // "مائتان وخمسة عشر"
numberToArabicWords("١٢٣٤");                  // Arabic-Indic digits accepted
numberToArabicWords(3, { gender: "feminine" }); // "ثلاث"
```

Currencies: EGP (جنيه/قرش), SAR (ريال/هللة), QAR (ريال/درهم),
AED (درهم/فلس), USD (دولار/سنت). Amounts are parsed exactly from decimal strings (no float
rounding), at most 2 fraction digits. Node ≥ 18 and browsers, ESM +
CommonJS, full TypeScript types, no runtime dependencies.

## API

| Function | Description |
| --- | --- |
| `numberToArabicWords(value, options?)` | Non-negative integer (`number` \| `bigint` \| digit string, Arabic-Indic digits accepted) to Arabic cardinal words, up to 999,999,999,999,999. `options.gender`: `"masculine"` (default) or `"feminine"`. |
| `amountToArabicWords(amount, currency?, options?)` | Tafqeet for an exact decimal string (at most 2 fraction digits). `currency`: `"EGP"` (default), `"SAR"`, `"QAR"`, `"AED"`, `"USD"`. `options.only: true` wraps the result as `فقط … لا غير`. |

```js
const { amountToArabicWords } = require("@mohmad-dev/arabic-amount-words-js");
amountToArabicWords("2500", "EGP", { only: true });
// "فقط ألفان وخمسمائة جنيه مصري لا غير"
```

## Limitations

- Non-negative amounts only; no ordinals (الأول، الثاني) and no fractions
  beyond 2 decimal places.
- Currencies: EGP, SAR, QAR, AED, USD. For formatting/parsing amounts as digits,
  see `@mohmad-dev/arabic-money-js`.

## Development

```bash
npm install
npm test        # builds ESM + CJS, runs node:test suite
npm run typecheck
```

No runtime dependencies; the only dev dependency is TypeScript.

## Real-world integration: printed invoice / cheque

```ts
import { amountToArabicWords } from "@mohmad-dev/arabic-amount-words-js";

// The tafqeet line Egyptian/Gulf accounting systems print on invoices:
amountToArabicWords("1234.56", "EGP", { only: true });
// "فقط ألف ومائتان وأربعة وثلاثون جنيه مصري وستة وخمسون قرشًا لا غير"
```

Pair with `@mohmad-dev/arabic-money-js` for the numeric amount and this
package for the words — the standard invoice layout.

## Related packages

Part of a small stack of zero-dependency libraries for Arabic/Egyptian apps:

- [`@mohmad-dev/egypt-id-js`](https://www.npmjs.com/package/@mohmad-dev/egypt-id-js) — Egyptian national ID parsing and validation
- [`@mohmad-dev/eg-phone-js`](https://www.npmjs.com/package/@mohmad-dev/eg-phone-js) — Egyptian mobile validation, formatting and operator detection
- [`@mohmad-dev/arabic-money-js`](https://www.npmjs.com/package/@mohmad-dev/arabic-money-js) — Arabic money formatting/parsing with exact minor units
- [`@mohmad-dev/arabic-slug-js`](https://www.npmjs.com/package/@mohmad-dev/arabic-slug-js) — Arabic text to URL-safe slugs
- [`@mohmad-dev/arabic-amount-words-js`](https://www.npmjs.com/package/@mohmad-dev/arabic-amount-words-js) — Arabic number words and tafqeet (تفقيط) for invoices/cheques
- [`@mohmad-dev/arabic-kit`](https://www.npmjs.com/package/@mohmad-dev/arabic-kit) — one install for the whole stack (subpath imports)
- [`@mohmad-dev/arabic-helpers-js`](https://www.npmjs.com/package/@mohmad-dev/arabic-helpers-js) — Arabic dates, digits, text and phone helpers

## License

MIT © Mohamed Ahmed Marai Omar
