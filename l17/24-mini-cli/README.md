# চ্যালেঞ্জ: ছোট হিসাবের command

**কী করবে:** `calc.js`: `node calc.js add 2 3` → `5`; `sub 10 4` → `6`; `mul 3 4` → `12`; অন্য কিছু বা কিছু না দিলে দুটো লাইন: `ব্যবহার: node calc.js <add|sub|mul> <a> <b>` আর `যেমন: node calc.js add 2 3`।

**কোথায়:** VS Code, `js-practice/l17/24-mini-cli/` folder, file `calc.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | যা দেখাবে |
|---|---|
| `node l17/24-mini-cli/calc.js add 2 3` | `5` |
| `node l17/24-mini-cli/calc.js sub 10 4` | `6` |
| `node l17/24-mini-cli/calc.js mul 3 4` | `12` |
| `node l17/24-mini-cli/calc.js div 8 2` | `ব্যবহার: node calc.js <add|sub|mul> <a> <b>` / `যেমন: node calc.js add 2 3` |
| `node l17/24-mini-cli/calc.js` | `ব্যবহার: node calc.js <add|sub|mul> <a> <b>` / `যেমন: node calc.js add 2 3` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/24-mini-cli/24-mini-cli.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
