# Changelog

## 0.1.0

- Initial release: `numberToArabicWords` (masculine/feminine, up to
  trillions, Arabic-Indic digit input) and `amountToArabicWords` tafqeet
  for EGP/SAR/AED/USD with exact decimal-string parsing.
- Currency lookup uses an own-property check (`Object.hasOwn`), so
  inherited `Object.prototype` keys (`"constructor"`, `"toString"`,
  `"__proto__"`, ...) throw the documented `unsupported currency`
  TypeError instead of crashing downstream. Regression test included.
