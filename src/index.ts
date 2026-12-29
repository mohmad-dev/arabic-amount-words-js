/**
 * arabic-amount-words-js — Arabic number words (tafqeet / تفقيط).
 * Zero dependencies. Synthetic examples only; no real financial data.
 */

export type ArabicGender = "masculine" | "feminine";
export type TafqeetCurrency = "EGP" | "SAR" | "QAR" | "AED" | "USD";

export interface NumberWordsOptions {
  /** Grammatical gender of the counted noun. Default "masculine". */
  gender?: ArabicGender;
}

export interface AmountWordsOptions {
  /** Wrap as "فقط … لا غير" (cheques/invoices). Default false. */
  only?: boolean;
}

const ONES_M = ["", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة"];
const ONES_F = ["", "واحدة", "اثنتان", "ثلاث", "أربع", "خمس", "ست", "سبع", "ثماني", "تسع"];
const TEENS_M = ["عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"];
const TEENS_F = ["عشر", "إحدى عشرة", "اثنتا عشرة", "ثلاث عشرة", "أربع عشرة", "خمس عشرة", "ست عشرة", "سبع عشرة", "ثماني عشرة", "تسع عشرة"];
const TENS = ["", "", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"];
const HUNDREDS = ["", "مائة", "مائتان", "ثلاثمائة", "أربعمائة", "خمسمائة", "ستمائة", "سبعمائة", "ثمانمائة", "تسعمائة"];

// [singular, dual, few (3-10), many (11+)] for each scale group.
const SCALES: Array<[string, string, string, string]> = [
  ["", "", "", ""],
  ["ألف", "ألفان", "آلاف", "ألفًا"],
  ["مليون", "مليونان", "ملايين", "مليونًا"],
  ["مليار", "ملياران", "مليارات", "مليارًا"],
  ["تريليون", "تريليونان", "تريليونات", "تريليونًا"],
];

function under1000(n: number, gender: ArabicGender): string {
  const ones = gender === "feminine" ? ONES_F : ONES_M;
  const teens = gender === "feminine" ? TEENS_F : TEENS_M;
  const parts: string[] = [];
  const h = Math.floor(n / 100);
  const rest = n % 100;
  if (h) parts.push(HUNDREDS[h]);
  if (rest) {
    if (rest < 10) parts.push(ones[rest]);
    else if (rest < 20) parts.push(teens[rest - 10]);
    else {
      const t = Math.floor(rest / 10);
      const o = rest % 10;
      parts.push(o ? `${ones[o]} و${TENS[t]}` : TENS[t]);
    }
  }
  return parts.join(" و");
}

function groupWords(n: number, scale: number, gender: ArabicGender): string {
  if (scale === 0) return under1000(n, gender);
  const [one, two, few, many] = SCALES[scale];
  if (n === 1) return one;
  if (n === 2) return two;
  // Scale nouns are masculine; the multiplier follows masculine rules.
  if (n <= 10) return `${under1000(n, "masculine")} ${few}`;
  return `${under1000(n, "masculine")} ${many}`;
}

/**
 * Convert a non-negative integer (number, bigint, or digit string,
 * Arabic-Indic digits accepted) to Arabic cardinal words.
 * Supports up to just under one quadrillion.
 */
export function numberToArabicWords(
  value: number | bigint | string,
  options: NumberWordsOptions = {},
): string {
  const gender = options.gender ?? "masculine";
  let digits: string;
  if (typeof value === "bigint") digits = value.toString();
  else if (typeof value === "number") {
    if (!Number.isSafeInteger(value)) throw new TypeError("number must be a safe integer; pass a string or bigint for large values");
    digits = String(value);
  } else {
    digits = value.trim().replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
    if (!/^\d+$/.test(digits)) throw new TypeError("value must be a non-negative integer");
  }
  if (digits.startsWith("-")) throw new RangeError("negative numbers are not supported");
  digits = digits.replace(/^0+(?=\d)/, "");
  if (digits === "0") return "صفر";
  if (digits.length > 15) throw new RangeError("value too large (max 999,999,999,999,999)");

  const groups: number[] = [];
  for (let i = digits.length; i > 0; i -= 3) groups.push(Number(digits.slice(Math.max(0, i - 3), i)));
  const parts: string[] = [];
  for (let s = groups.length - 1; s >= 0; s--) {
    if (groups[s]) parts.push(groupWords(groups[s], s, gender));
  }
  return parts.join(" و");
}

interface CurrencyForms {
  major: [string, string, string, string];
  minor: [string, string, string, string];
  majorGender: ArabicGender;
  minorGender: ArabicGender;
}

const CURRENCIES: Record<TafqeetCurrency, CurrencyForms> = {
  EGP: { major: ["جنيه مصري", "جنيهان مصريان", "جنيهات مصرية", "جنيهًا مصريًا"], minor: ["قرش", "قرشان", "قروش", "قرشًا"], majorGender: "masculine", minorGender: "masculine" },
  SAR: { major: ["ريال سعودي", "ريالان سعوديان", "ريالات سعودية", "ريالًا سعوديًا"], minor: ["هللة", "هللتان", "هللات", "هللة"], majorGender: "masculine", minorGender: "feminine" },
  QAR: { major: ["ريال قطري", "ريالان قطريان", "ريالات قطرية", "ريالًا قطريًا"], minor: ["درهم", "درهمان", "دراهم", "درهمًا"], majorGender: "masculine", minorGender: "masculine" },
  AED: { major: ["درهم إماراتي", "درهمان إماراتيان", "دراهم إماراتية", "درهمًا إماراتيًا"], minor: ["فلس", "فلسان", "فلوس", "فلسًا"], majorGender: "masculine", minorGender: "masculine" },
  USD: { major: ["دولار أمريكي", "دولاران أمريكيان", "دولارات أمريكية", "دولارًا أمريكيًا"], minor: ["سنت", "سنتان", "سنتات", "سنتًا"], majorGender: "masculine", minorGender: "masculine" },
};

function unitPhrase(n: number, forms: [string, string, string, string], gender: ArabicGender): string {
  if (n === 1) return forms[0];
  if (n === 2) return forms[1];
  const words = numberToArabicWords(n, { gender });
  return `${words} ${n <= 10 ? forms[2] : n < 100 ? forms[3] : forms[0]}`;
}

/**
 * Tafqeet: write a money amount in Arabic words for invoices/cheques.
 * Amount is a decimal string/number with at most 2 fraction digits
 * (Arabic-Indic digits and ٫ accepted). Exact string parsing, no floats.
 */
export function amountToArabicWords(
  amount: string | number,
  currency: TafqeetCurrency = "EGP",
  options: AmountWordsOptions = {},
): string {
  // Own-property check only: a plain `CURRENCIES[currency]` lookup would
  // resolve inherited Object.prototype members ("constructor", "toString",
  // "__proto__", ...) as truthy "forms" and then crash downstream.
  const forms = Object.hasOwn(CURRENCIES, currency)
    ? CURRENCIES[currency]
    : undefined;
  if (!forms) throw new TypeError(`unsupported currency: ${currency}`);
  let text = String(amount).trim()
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace("٫", ".").replace(/[,٬\s]/g, "");
  if (!/^\d+(\.\d{1,2})?$/.test(text)) throw new TypeError("amount must be a non-negative decimal with at most 2 fraction digits");
  const [majorText, minorText = ""] = text.split(".");
  const major = Number(majorText);
  const minor = Number(minorText.padEnd(2, "0") || "0");
  if (!Number.isSafeInteger(major)) throw new RangeError("amount too large");
  const parts: string[] = [];
  if (major) parts.push(unitPhrase(major, forms.major, forms.majorGender));
  if (minor) parts.push(unitPhrase(minor, forms.minor, forms.minorGender));
  if (!parts.length) parts.push(`صفر ${forms.major[2]}`);
  const result = parts.join(" و");
  return options.only ? `فقط ${result} لا غير` : result;
}
