# চ্যালেঞ্জ: একটা না হলে আরেকটা

**কী করবে:** `firstWorking(tries)`: `tries` হলো function-এর array। একটা একটা করে ডাকো; যেটা প্রথম error ছাড়া ফেরে, তার value দাও। সব ব্যর্থ হলে `throw new Error("সব চেষ্টা ব্যর্থ: <message১>, <message২>, …")`। খালি array হলে `throw new Error("চেষ্টা করার কিছু নেই")`।

**কোথায়:** VS Code, `js-practice/l18/12-first-working/` folder, file `fallback.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `firstWorking([() => 5])` | `"error হয়নি: 5"` |
| `firstWorking([() => { throw new Error("নেট নেই"); }, () => "cache থেকে"])` | `"error হয়নি: \"cache থেকে\""` |
| `firstWorking([() => { throw new Error("ক"); }, () => { throw new Error("খ"); }])` | `"Error: সব চেষ্টা ব্যর্থ: ক, খ"` |
| `firstWorking([])` | `"Error: চেষ্টা করার কিছু নেই"` |
| প্রথমটা সফল হলে দ্বিতীয়টা ডাকা হয়? | `1` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/12-first-working/12-first-working.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
