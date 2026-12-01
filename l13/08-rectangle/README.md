# চ্যালেঞ্জ: যেকোনো আয়তক্ষেত্র

**কী করবে:** `box(width, height, char)` বানাও: `char` দিয়ে `width` চওড়া, `height` উঁচু আয়তক্ষেত্র দেখায়। Loop দিয়ে (`repeat` নয়)।

**কোথায়:** VS Code, `js-practice/l13/08-rectangle/` folder, file `rect.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | screen-এ যা আসবে |
|---|---|
| `box(4, 2, "#")` | `####` / `####` |
| `box(1, 3, "*")` | `*` / `*` / `*` |
| `box(5, 1, "=")` | `=====` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/08-rectangle/08-rectangle.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
