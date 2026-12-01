# চ্যালেঞ্জ: লম্বা function ভাঙো

**কী করবে:** `handle(args)`-এ done আর delete একই যাচাই দুবার লেখে। refactor করো: `parseId(text)` (ভুলে throw), `validateTitle(words)` (ভুলে throw), দুটোই export। `handle`-এর output **হুবহু একই** থাকবে।

**কোথায়:** VS Code, `js-practice/l21/16-extract/` folder, file `handle.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `handle(["done", "2"])` | `"শেষ: রান্না"` |
| `handle(["done", "abc"])` | `"ভুল: id হতে হবে 1 বা তার বেশি পূর্ণ সংখ্যা"` |
| `handle(["done", "9"])` | `"ভুল: 9 নম্বর task নেই"` |
| `handle(["delete", "1"])` | `"মুছলাম: বাজার"` |
| `handle(["delete", "0"])` | `"ভুল: id হতে হবে 1 বা তার বেশি পূর্ণ সংখ্যা"` |
| `handle(["add", "বাজার", "করা"])` | `"যোগ হলো: বাজার করা"` |
| `handle(["add", "ক"])` | `"ভুল: title অন্তত 3 অক্ষর"` |
| `handle(["list"])` | `"চেনা command: add, done, delete"` |

| পরীক্ষা | ফল |
|---|---|
| `parseId("3")` | `3` |
| parseId("x")-এর message | `"id হতে হবে 1 বা তার বেশি পূর্ণ সংখ্যা"` |
| `validateTitle(["  চা ", "খাওয়া"])` | `"চা  খাওয়া"` |
| validateTitle(["ক"])-এর message | `"title অন্তত 3 অক্ষর"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l21/16-extract/16-extract.test.js` (সব test একসাথে: `npm run test:l21`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
