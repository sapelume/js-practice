# new ছাড়া ছাঁচ

**কী করবে:** চালালেই TypeError। ঠিক করো, যাতে তিনটা কাজের title আর done দেখায়।

**কোথায়:** VS Code, `js-practice/l17/02-fix-new/` folder, file `tasks.js`।

**কীভাবে:**
1. `node l17/02-fix-new/tasks.js` চালিয়ে error-এর প্রথম লাইন পড়ো।
2. যেখানে ছাঁচ থেকে object বানানো হচ্ছে, সেখানে কী নেই?
3. ঠিক করে আবার চালাও।
4. `npm run test:l17`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

`node l17/02-fix-new/tasks.js` চালালে:

| কখন | যা দেখাবে |
|---|---|
| ঠিক করার পর | `বাজার করা false` / `রান্না false` / `হিসাব মেলানো true` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/02-fix-new/02-fix-new.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
