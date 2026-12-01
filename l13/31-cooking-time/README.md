# চ্যালেঞ্জ: রান্নায় কত সময়

**কী করবে:** রিনার রান্নার সময়: শুরুতে 20 মিনিট প্রস্তুতি, প্রতি বক্সে 3 মিনিট, আর প্রতি পুরো 10 বক্সে 10 মিনিট বিরতি। `cookingTime(boxes)` → `"1 ঘণ্টা 5 মিনিট"` ধরনের লেখা

- ঘণ্টা 0 হলে শুধু `"35 মিনিট"`
- মিনিট 0 হলে শুধু `"2 ঘণ্টা"`। আগে বাংলায় ধাপ, তারপর ছোট function (যেমন `totalMinutes`, `formatDuration`)।

**কোথায়:** VS Code, `js-practice/l13/31-cooking-time/` folder, file `cooking.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | ফেরত আসবে |
|---|---|
| `cookingTime(5)` | `"35 মিনিট"` |
| `cookingTime(10)` | `"1 ঘণ্টা"` |
| `cookingTime(15)` | `"1 ঘণ্টা 15 মিনিট"` |
| `cookingTime(30)` | `"2 ঘণ্টা 20 মিনিট"` |
| `cookingTime(0)` | `"20 মিনিট"` |
| `cookingTime(40)` | `"3 ঘণ্টা"` |

(function-এর ভেতরে `console.log` থাকবে না: শুধু `return`।)

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/31-cooking-time/31-cooking-time.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
