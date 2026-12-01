// js-practice-এর সাহায্যকারী: test বিভিন্ন মান দিয়ে তোমার file চালাতে পারে।
// তোমার code-এ:  const boxes = input("boxes", 6);
// নিজে চালালে 6 পাবে (চাইলে বদলে দেখো); test চালালে test-এর দেওয়া মান পাবে।
// এই file বদলাবে না।
function input(name, fallback) {
  const raw = process.env["IN_" + name.toUpperCase()];
  if (raw === undefined) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}
module.exports = { input };
