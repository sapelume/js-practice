# চ্যালেঞ্জ: যেকোনো প্রশ্নে গোনা

**কী করবে:** `countIf(list, test)`: list-এর যতগুলো জিনিসের জন্য `test(x)` true দেয়, তার সংখ্যা। loop দিয়ে লেখো; `test` callback।

**কোথায়:** VS Code, `js-practice/l16/04-count-if/` folder, file `countif.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `countIf([5, 12, 30, 7], (x) => x > 10)` | `2` |
| `countIf(["নীলা", "সুমি", "নাসির"], (s) => s.startsWith("ন"))` | `2` |
| `countIf([], (x) => true)` | `0` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l16/04-count-if/04-count-if.test.js` (সব test একসাথে: `npm run test:l16`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
