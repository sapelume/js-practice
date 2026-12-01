# একটাও লাইন চলে না কেন?

**কী করবে:** File চালালে একটা লাইনও আসে না। লেখার দুটো ভুল আছে; একটা একটা করে ধরো।

**কোথায়:** VS Code, `js-practice/l09/18-syntax/` folder, file `menu.js`।

**কীভাবে:**
1. চালাও। কয়টা লাইন print হলো? Error-এর ধরন কী?
2. Caret-এর আশেপাশে quote আর bracket মেলাও; VS Code-এর লাল দাগ আর Problems panel দেখো।
3. একটা ঠিক করে আবার চালাও, তারপর পরেরটা।
4. Test।

**ঠিক হলে:**
```text
মুরগি ভাত
ডিম খিচুড়ি
সবজি রুটি
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l09/18-syntax/18-syntax.test.js` (সব test একসাথে: `npm run test:l09`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
