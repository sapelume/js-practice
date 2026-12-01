function parseQty(text) {
  const t = String(text).trim();
  if (t === "") throw new Error("পরিমাণ লেখা হয়নি");
  const n = Number(t);
  if (Number.isNaN(n)) throw new Error(`"${t}" সংখ্যা নয়`);
  if (!Number.isInteger(n)) throw new Error(`পরিমাণ পূর্ণ সংখ্যা হতে হবে, পেলাম ${t}`);
  if (n <= 0) throw new Error(`পরিমাণ 0-এর বেশি হতে হবে, পেলাম ${t}`);
  return n;
}

module.exports = { parseQty };
