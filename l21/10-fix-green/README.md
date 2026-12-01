# চারটার দুটো সবুজ

**কী করবে:** `initials.js` চারটা test-এর দুটো পাস করে। `node --test initials-tests.js` চালিয়ে কোনগুলো লাল দেখো, code ঠিক করো (test নয়!) যতক্ষণ না চারটাই সবুজ।

**কোথায়:** VS Code, `js-practice/l21/10-fix-green/` folder, file `initials.js`।

**কীভাবে:**
1. লাল test-এর expected আর actual পড়ো।
2. বাড়তি space-এ split কী দেয়?
3. ছোট হাতের অক্ষর?
4. `npm run test:l21`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `initials("Rina Akter")` | `"RA"` |
| `initials("md delowar hossain")` | `"MDH"` |
| `initials("  Nila   Roy ")` | `"NR"` |
| `initials("Karim")` | `"K"` |
| `initials("a b c d")` | `"ABCD"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/10-fix-green/10-fix-green.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
