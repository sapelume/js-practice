# একা করো: দোকানের মজুদ

**কী করবে:** রিনার দোকানের মজুদ। `Item(name, price, qty)`

- `Perishable extends Item` সাথে `expires` (তারিখ, `"YYYY-MM-DD"`)
- `Inventory` (private `#items`): `add(item)` (`this`), `value()` (মোট দাম × qty), `lowStock(limit = 5)` (qty limit-এর কম এমন নামের array, নামের ক্রমে), `expiringBefore(date)` (শুধু Perishable, যার `expires` date-এর আগে
- নামের array)।

**কোথায়:** VS Code, `js-practice/l17/independent/` folder, file `inventory.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| চারটা জিনিস: value(), lowStock(), lowStock(25), expiringBefore("2026-12-10") | `"2310 ; দুধ|লবণ ; চাল|দুধ|লবণ ; দুধ"` |
| খালি মজুদের value() | `0` |
| `new Perishable("দই", 60, 1, "2026-12-02") instanceof Item` | `true` |
| private | `0` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/independent/independent.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
