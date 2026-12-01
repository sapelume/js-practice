# ভাঙা JSON-এ জাল

**কী করবে:** `parseOr(text, fallback)`: `JSON.parse(text)` সফল হলে ফল; ভাঙা JSON হলে (SyntaxError) `fallback`। অন্য কোনো error হলে আবার throw।

**কোথায়:** VS Code, `js-practice/l18/09-parse-or/` folder, file `settings.js`।

**কীভাবে:**
1. `try { return JSON.parse(text); }`
2. `catch (error) { if (error instanceof SyntaxError) return fallback; throw error; }`
3. খালি catch নয়!
4. `npm run test:l18`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `parseOr('{"theme":"dark","size":14}', {})` | `{"theme":"dark","size":14}` |
| `parseOr("{theme: dark}", { theme: "light" })` | `{"theme":"light"}` |
| `parseOr("", null)` | `null` |
| `parseOr("[1, 2, 3]", [])` | `[1,2,3]` |
| `parseOr("[1, 2,]", [])` | `[]` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/09-parse-or/09-parse-or.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
