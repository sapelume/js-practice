# চ্যালেঞ্জ: অর্ডার গোনার object

**কী করবে:** `counter` object: `count` (শুরু 0), `next()` count এক বাড়িয়ে নতুন সংখ্যা return করে, `reset()` 0 করে আর 0 return করে, `report()` দেয় `"আজ 3টা অর্ডার"`।

**কোথায়:** VS Code, `js-practice/l15/16-counter/` folder, file `counter.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `reset()`, তারপর তিনবার `next()` | `3` |
| দুবার `next()`, তারপর `report()` | `"আজ 2টা অর্ডার"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l15/16-counter/16-counter.test.js` (সব test একসাথে: `npm run test:l15`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
