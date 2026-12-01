# Mini code 3: ধাপে ধাপে কাজ

**কী করবে:** `runSteps(steps, log)`: `steps` হলো `{ name, run }`-এর array। প্রতিটা ধাপের আগে `log`-এ `শুরু <name>`, পরে (সফল হোক বা না) `শেষ <name>`। প্রথম ব্যর্থ ধাপে থামো। ফেরত: `{ done: [সফল ধাপের নাম], failed: null }` বা `failed: { name, message }`।

**কোথায়:** VS Code, `js-practice/l18/mc3-steps/` folder, file `steps.js`।

**কীভাবে:**
1. `for … of` দিয়ে প্রতিটা ধাপ।
2. ভেতরে try/catch/**finally**: `শেষ …` finally-তে।
3. catch-এ `return`: finally তারপরও চলে।
4. `npm run test:l18`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| তিন ধাপ, দ্বিতীয়টা ভাঙা: ফল | log | `"{\"done\":[\"ক\"],\"failed\":{\"name\":\"খ\",\"message\":\"খ ভাঙা\"}} | শুরু ক, শেষ ক, শুরু খ, শেষ খ"` |
| সব ধাপ সফল | `"{\"done\":[\"ক\",\"খ\"],\"failed\":null} | শুরু ক, শেষ ক, শুরু খ, শেষ খ"` |
| খালি তালিকা | `"{\"done\":[],\"failed\":null} | 0"` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/mc3-steps/mc3-steps.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
