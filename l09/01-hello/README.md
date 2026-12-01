# নিজের প্রথম program

**কী করবে:** নিজের নাম আর আজকের তিনটা কাজ terminal-এ দেখাও।

**কোথায়:** VS Code, `js-practice/l09/01-hello/` folder, file `app.js`।

**কীভাবে:**
1. `js-practice` এখনো আনোনি? আগে Guide-এর ⚠️ বাক্সের তিন ধাপ করো (fork, তারপর clone)। তারপর VS Code-এ `js-practice` folder খোলা রেখে `l09/01-hello/app.js` খোলো।
2. প্রথম লাইনে `console.log` দিয়ে নিজের নাম দেখাও, যেমন `আমার নাম রিনা`।
3. তার নিচে আরও তিনটা `console.log`: আজকের তিনটা কাজ, প্রতিটা আলাদা লাইনে।
4. Save করো। VS Code-এর terminal মূল `js-practice` folder-এ খুলে `node l09/01-hello/app.js` চালাও। (শুধু `node app.js` দিলে `Cannot find module`: file অন্য folder-এ। পরের কাজগুলোও এভাবে: `node l09/<কাজের folder>/<file>`।)
5. `npm run test:l09` চালাও। লম্বা লাল ✖ তালিকা আসবে, ঠিক আছে: বাকি কাজ এখনো বাকি। শুধু `[l09/01-hello]` লাইন সবুজ ✔ হলেই হলো।

**ঠিক হলে:**
অন্তত চারটা লাইন: প্রথমটায় তোমার নাম, তারপর তিনটা কাজ।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l09/01-hello/01-hello.test.js` (সব test একসাথে: `npm run test:l09`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
