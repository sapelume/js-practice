# নাম ধরে স্বাগতম

**কী করবে:** `welcome(name)` বানাও: দেখায় `স্বাগতম, <name>!`। তারপর `"সুমি"` আর `"রাকিব"` দিয়ে ডাকো।

**কোথায়:** VS Code, `js-practice/l13/05-welcome/` folder, file `welcome.js`।

**কীভাবে:**
1. `function welcome(name) { … }`
2. ভেতরে template literal।
3. দুবার ডাকো, `node l13/05-welcome/welcome.js` চালাও, তারপর `npm run test:l13`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| ডাক | screen-এ যা আসবে |
|---|---|
| `welcome("নীলা")` | `স্বাগতম, নীলা!` |
| `welcome("Rina")` | `স্বাগতম, Rina!` |

`node l13/05-welcome/welcome.js` চালালে:

| value | যা দেখাবে |
|---|---|
| (কিছু বদলাতে হবে না) | `স্বাগতম, সুমি!` / `স্বাগতম, রাকিব!` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l13/05-welcome/05-welcome.test.js` (সব test একসাথে: `npm run test:l13`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
