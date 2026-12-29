import { test } from "node:test";
import assert from "node:assert/strict";
import { numberToArabicWords, amountToArabicWords } from "../dist/esm/index.js";

test("cardinals", () => {
  assert.equal(numberToArabicWords(0), "صفر");
  assert.equal(numberToArabicWords(1), "واحد");
  assert.equal(numberToArabicWords(2), "اثنان");
  assert.equal(numberToArabicWords(11), "أحد عشر");
  assert.equal(numberToArabicWords(21), "واحد وعشرون");
  assert.equal(numberToArabicWords(99), "تسعة وتسعون");
  assert.equal(numberToArabicWords(100), "مائة");
  assert.equal(numberToArabicWords(215), "مائتان وخمسة عشر");
  assert.equal(numberToArabicWords(1000), "ألف");
  assert.equal(numberToArabicWords(2000), "ألفان");
  assert.equal(numberToArabicWords(3000), "ثلاثة آلاف");
  assert.equal(numberToArabicWords(11000), "أحد عشر ألفًا");
  assert.equal(numberToArabicWords(1000000), "مليون");
  assert.equal(numberToArabicWords("١٢٣٤٥٦٧"), "مليون ومائتان وأربعة وثلاثون ألفًا وخمسمائة وسبعة وستون");
  assert.equal(numberToArabicWords(3n, { gender: "feminine" }), "ثلاث");
});

test("tafqeet EGP", () => {
  assert.equal(amountToArabicWords("1", "EGP"), "جنيه مصري");
  assert.equal(amountToArabicWords("2", "EGP"), "جنيهان مصريان");
  assert.equal(amountToArabicWords("5", "EGP"), "خمسة جنيهات مصرية");
  assert.equal(amountToArabicWords("11", "EGP"), "أحد عشر جنيهًا مصريًا");
  assert.equal(amountToArabicWords("1234.56", "EGP"), "ألف ومائتان وأربعة وثلاثون جنيه مصري وستة وخمسون قرشًا");
  assert.equal(amountToArabicWords("0.50", "EGP"), "خمسون قرشًا");
  assert.equal(amountToArabicWords("١٠٠٫٥", "EGP", { only: true }), "فقط مائة جنيه مصري وخمسون قرشًا لا غير");
});

test("tafqeet SAR/AED/USD", () => {
  assert.equal(amountToArabicWords("3.03", "SAR"), "ثلاثة ريالات سعودية وثلاث هللات");
  assert.equal(amountToArabicWords("10", "AED"), "عشرة دراهم إماراتية");
  assert.equal(amountToArabicWords("2.02", "USD"), "دولاران أمريكيان وسنتان");
});

test("tafqeet QAR uses masculine riyals and dirhams", () => {
  assert.equal(amountToArabicWords("1", "QAR"), "ريال قطري");
  assert.equal(amountToArabicWords("2", "QAR"), "ريالان قطريان");
  assert.equal(amountToArabicWords("3", "QAR"), "ثلاثة ريالات قطرية");
  assert.equal(amountToArabicWords("10", "QAR"), "عشرة ريالات قطرية");
  assert.equal(amountToArabicWords("11", "QAR"), "أحد عشر ريالًا قطريًا");
  assert.equal(amountToArabicWords("0.01", "QAR"), "درهم");
  assert.equal(amountToArabicWords("0.02", "QAR"), "درهمان");
  assert.equal(amountToArabicWords("٣٫٠٣", "QAR"), "ثلاثة ريالات قطرية وثلاثة دراهم");
  assert.equal(amountToArabicWords("1.50", "QAR"), "ريال قطري وخمسون درهمًا");
});

test("rejects bad input", () => {
  assert.throws(() => numberToArabicWords(-1), /safe integer|negative/);
  assert.throws(() => numberToArabicWords("12.5"), TypeError);
  assert.throws(() => amountToArabicWords("1.234"), TypeError);
  assert.throws(() => amountToArabicWords("-5"), TypeError);
});

test("prototype-lookup regression — inherited keys are not currencies", () => {
  // Regression: `CURRENCIES[currency]` resolved Object.prototype members as
  // truthy "forms", so amountToArabicWords("5", "constructor") crashed with
  // "Cannot read properties of undefined" instead of the documented error.
  const inheritedKeys = [
    "constructor",
    "toString",
    "toLocaleString",
    "hasOwnProperty",
    "isPrototypeOf",
    "propertyIsEnumerable",
    "valueOf",
    "__proto__",
    "__defineGetter__",
    "__defineSetter__",
    "__lookupGetter__",
    "__lookupSetter__",
  ];
  for (const key of inheritedKeys) {
    assert.throws(
      () => amountToArabicWords("5", key),
      { name: "TypeError", message: `unsupported currency: ${key}` },
      key,
    );
  }
  // Real currencies still work and Object.prototype is untouched.
  assert.equal(amountToArabicWords("5", "EGP"), "خمسة جنيهات مصرية");
  assert.equal({}.polluted, undefined);
});
