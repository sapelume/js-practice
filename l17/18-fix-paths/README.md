# File সরালে পথ বদলায়

**কী করবে:** Code `src/`-এ সরানো হয়েছে, কিন্তু `src/app.js`-এর require-এর পথ পুরোনো রয়ে গেছে। ঠিক করো, যাতে `node src/app.js` চলে।

**কোথায়:** VS Code, `js-practice/l17/18-fix-paths/` folder, file `src/app.js`।

**কীভাবে:**
1. `node l17/18-fix-paths/src/app.js` চালাও (মূল `js-practice` folder থেকে); Cannot find module কোন file-এর জন্য?
2. `app.js` আর `task.js` এখন একই folder-এ; `package.json` এক ধাপ উপরে।
3. দুটো পথ ঠিক করো।
4. `npm run test:l17`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| চালাও | যা দেখাবে |
|---|---|
| `node src/app.js` | `task-manager v0.3.0` / `বাজার করা` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l17/18-fix-paths/18-fix-paths.test.js` (সব test একসাথে: `npm run test:l17`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
