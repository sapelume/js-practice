# Mini code (extra): অনুরোধের সীমা

**কী করবে:** Server-এর একটা আসল কৌশল, closure দিয়ে: `makeLimiter(max)` একটা function `allow()` return করে; প্রথম `max` বার `true`, তারপর সবসময় `false`। দুটো limiter আলাদা। (M4-এ "এক মিনিটে 5বারের বেশি login চেষ্টা নয়" ঠিক এভাবেই শুরু।)

**কোথায়:** VS Code, `js-practice/l13/mc3-limiter/` folder, file `limiter.js`।

**কীভাবে:**
1. বাইরে `let used = 0;`
2. ভেতরে: `used < max` হলে বাড়াও আর `true`।
3. Test।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `makeLimiter(3)` পাঁচবার | `"true,true,true,false,false"` |
| দুটো আলাদা limiter | `"false,true"` |
| `makeLimiter(0)` | `"false"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/mc3-limiter/mc3-limiter.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
