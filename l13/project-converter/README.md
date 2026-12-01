# Bonus project (ঐচ্ছিক): একক বদলানোর tool

**কী করবে:** রিনার ভাই বিদেশে থাকে

- দাম ডলারে, ওজন পাউন্ডে, তাপমাত্রা ফারেনহাইটে বোঝে। একটা converter বানাও (দর অনুশীলনের জন্য ধরা, আজকের বাজারদর নয়)। **Function:** `takaToDollar(taka, rate = 120)`, `dollarToTaka(usd, rate = 120)` (দুই ঘর দশমিকে round)
- `cToF(c)`, `fToC(f)` (এক ঘর দশমিকে)
- `kgToPound(kg)` (1 কেজি = 2.20462 পাউন্ড, দুই ঘর)
- আর `convert(value, from, to)`, যা ঠিক function ডাকে (`"taka"→"dollar"`, `"dollar"→"taka"`, `"c"→"f"`, `"f"→"c"`, `"kg"→"pound"`), অচেনা জোড়ায় `null`। নিচে loop দিয়ে 1 থেকে `value` কেজির টেবিল: `1 কেজি = 2.2 পাউন্ড`।

**কোথায়:** VS Code, `js-practice/l13/project-converter/` folder, file `converter.js`।

**কীভাবে:**
1. আগে বাংলায় ধাপ।
2. দুই ঘর round-এর জন্য একটা ছোট helper: `const round2 = (n) => Math.round(n * 100) / 100;`
3. প্রতিটা function আলাদা test করো (watch mode)।
4. শেষে টেবিল। Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `takaToDollar(1200)` | `10` |
| `takaToDollar(100)` | `0.83` |
| `takaToDollar(1000, 125)` | `8` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

| ডাক | ফেরত আসবে |
|---|---|
| `dollarToTaka(10)` | `1200` |
| `dollarToTaka(2.5, 118)` | `295` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

| ডাক | ফেরত আসবে |
|---|---|
| `cToF(0)` | `32` |
| `cToF(100)` | `212` |
| `cToF(37)` | `98.6` |
| `cToF(-40)` | `-40` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

| ডাক | ফেরত আসবে |
|---|---|
| `fToC(212)` | `100` |
| `fToC(98.6)` | `37` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

| ডাক | ফেরত আসবে |
|---|---|
| `kgToPound(1)` | `2.2` |
| `kgToPound(5)` | `11.02` |
| `kgToPound(0.5)` | `1.1` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

| ডাক | ফেরত আসবে |
|---|---|
| `convert(1200, "taka", "dollar")` | `10` |
| `convert(37, "c", "f")` | `98.6` |
| `convert(2, "kg", "pound")` | `4.41` |
| `convert(5, "kg", "ton")` | `null` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

`node converter.js` চালালে:

| value | যা দেখাবে |
|---|---|
| `value = 3` | `1 কেজি = 2.2 পাউন্ড` / `2 কেজি = 4.41 পাউন্ড` / `3 কেজি = 6.61 পাউন্ড` |
| `value = 1` | `1 কেজি = 2.2 পাউন্ড` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/project-converter/project-converter.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
