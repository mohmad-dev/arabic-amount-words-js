# Contributing to arabic-amount-words-js

Thanks for your interest! This is a small, zero-dependency library for Arabic
number words and tafqeet (تفقيط), and contributions of all sizes are welcome —
especially grammar fixes from native speakers and accountants who print
invoices/cheques in Arabic.

## Getting started

```bash
git clone https://github.com/mohmad-dev/arabic-amount-words-js.git
cd arabic-amount-words-js
npm install
npm test
```

`npm test` builds the ESM and CommonJS outputs and runs the
[`node:test`](https://nodejs.org/api/test.html) suite in `test/`.
`npm run typecheck` type-checks the source without emitting files.

## Guidelines

- **No runtime dependencies.** The published package must stay
  zero-dependency; TypeScript is a dev dependency only.
- **Add a test for every change.** Show the numeric input, the currency, and
  the exact expected Arabic wording in a test.
- **Exact parsing only.** Amounts are parsed from decimal strings; never
  route money through floating point.
- **Match the existing style**: strict TypeScript, JSDoc on public functions.

## Reporting issues

Open an issue with the exact input (amount + currency), the wording you got,
and the wording you expected.

## Pull requests

1. Fork the repo and create a branch from `main`.
2. Make your change with tests.
3. Run `npm test` and make sure everything passes.
4. Open the pull request describing what changed and why.

By contributing, you agree that your contributions will be licensed under the
[MIT License](LICENSE).
