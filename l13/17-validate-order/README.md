# চ্যালেঞ্জ: পুরো অর্ডারের যাচাই

**কী করবে:** `validateOrder(name, boxes)`: early return দিয়ে, এই ক্রমে: নাম trim করে খালি হলে `"নাম লাগবে"`

- `boxes` পূর্ণসংখ্যা না হলে `"বক্সের সংখ্যা পূর্ণসংখ্যা হবে"` (`Number.isInteger`)
- 1-এর কম হলে `"অন্তত 1টা বক্স"`
- 50-এর বেশি হলে `"একবারে 50 বক্সের বেশি নয়"`
- সব ঠিক হলে `null`।

**কোথায়:** VS Code, `js-practice/l13/17-validate-order/` folder, file `order.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `validateOrder("নীলা", 3)` | `null` |
| `validateOrder("  ", 3)` | `"নাম লাগবে"` |
| `validateOrder("নীলা", 2.5)` | `"বক্সের সংখ্যা পূর্ণসংখ্যা হবে"` |
| `validateOrder("নীলা", 0)` | `"অন্তত 1টা বক্স"` |
| `validateOrder("নীলা", 51)` | `"একবারে 50 বক্সের বেশি নয়"` |
| `validateOrder("নীলা", 50)` | `null` |
| `validateOrder("", 0)` | `"নাম লাগবে"` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/17-validate-order/17-validate-order.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
