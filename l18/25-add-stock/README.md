# আগে যাচাই, তারপর বদল

**কী করবে:** `addStock(stock, name, qty)`: সব যাচাই আগে, তারপর `stock[name] += qty`, নতুন পরিমাণ ফেরত। ভুলে `ValidationError` (class দেওয়া আছে), message:

- নাম খালি: `পণ্যের নাম লেখা হয়নি`
- তালিকায় নেই: `<নাম> মজুদের তালিকায় নেই`
- qty 0-এর বেশি পূর্ণ সংখ্যা নয়: `পরিমাণ হতে হবে 0-এর বেশি পূর্ণ সংখ্যা, পেলাম <qty>`

ভুল হলে `stock` একটুও বদলাবে না।

**কোথায়:** VS Code, `js-practice/l18/25-add-stock/` folder, file `stock.js`।

**কীভাবে:**
1. তিনটা `if`, প্রতিটায় `throw new ValidationError(...)`, function-এর শুরুতে।
2. শেষে বদল আর `return`।
3. `npm run test:l18`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `addStock({ চাল: 20 }, "চাল", 5)` | `"error হয়নি: 25"` |
| `addStock({ চাল: 20 }, "", 5)` | `"ValidationError: পণ্যের নাম লেখা হয়নি"` |
| `addStock({ চাল: 20 }, "তেল", 5)` | `"ValidationError: তেল মজুদের তালিকায় নেই"` |
| `addStock({ চাল: 20 }, "চাল", 2.5)` | `"ValidationError: পরিমাণ হতে হবে 0-এর বেশি পূর্ণ সংখ্যা, পেলাম 2.5"` |
| `addStock({ চাল: 20 }, "চাল", -1)` | `"ValidationError: পরিমাণ হতে হবে 0-এর বেশি পূর্ণ সংখ্যা, পেলাম -1"` |
| ভুল qty ("5", লেখা): stock বদলায়নি, আর কোন error | `"{\"চাল\":20} ValidationError"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/25-add-stock/25-add-stock.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
