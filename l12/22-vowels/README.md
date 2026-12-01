# কয়টা vowel

**কী করবে:** `word`-এ কয়টা vowel (`a e i o u`, বড়-ছোট হাত দুটোই): `vowel: <সংখ্যা>`।

**কোথায়:** VS Code, `js-practice/l12/22-vowels/` folder, file `vowels.js`।

**কীভাবে:**
1. আগে `toLowerCase()`।
2. প্রতিটা অক্ষরে `"aeiou".includes(ch)`।
3. Test।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `word = "Sapelume"` | `vowel: 4` |
| `word = "RINA"` | `vowel: 2` |
| `word = "rhythm"` | `vowel: 0` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l12/22-vowels/22-vowels.test.js` (সব test একসাথে: `npm run test:l12`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
