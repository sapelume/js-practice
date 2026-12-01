# js-practice · Sapelume M1 (JavaScript)

M1-এর সব practice এখানে। প্রতিটা lesson-এর আলাদা folder (`l09/`, `l10/` …), প্রতিটা কাজের আলাদা folder।

## শুরু (একবার)
1. GitHub-এ এই repo **Fork** করো (উপরে ডানে)।
2. নিজের fork clone করো: `git clone git@github.com:<তোমার-username>/js-practice.git`
3. `cd js-practice` আর `code .`

## প্রতিটা কাজ
1. কাজের folder-এর `README.md` পড়ো।
2. File-এ লেখো, save করো। এই মূল folder থেকেই পুরো path দিয়ে চালাও, যেমন `node l09/01-hello/app.js`। শুধু function আছে এমন file চালালে কিছু দেখায় না: তখন test দিয়ে দেখো।
3. যাচাই: শুধু এই কাজের test, যেমন `node --test l09/01-hello/01-hello.test.js` (প্রতিটা কাজের README-তে ঠিক command দেওয়া আছে)। পুরো lesson একসাথে: `npm run test:l09`, তখন যে কাজ এখনো করোনি সেগুলো লাল দেখাবে, ওটা স্বাভাবিক। সবুজ ✔ = হয়ে গেছে, লাল ✖ = নিচে লেখা থাকে কী মেলেনি।
4. `*.test.js` আর `tools/` বদলাবে না।

## `input(...)` লাইনটা কী (Lesson 11 থেকে)
অনেক কাজের শুরুতে এমন লাইন দেওয়া থাকে:
```js
const { input } = require("../../tools/input.js");
const boxes = input("boxes", 6);
```
- নিজে চালালে `boxes` হয় 6 (দ্বিতীয় মানটা বদলে নিজে নানা মান দিয়ে দেখো)।
- Test চালালে test নিজেই নানা মান পাঠায় (0, 1, 4, 9…), যাতে কিনারের মানসহ সব পরিস্থিতি যাচাই হয়।
- প্রথম লাইনটা বদলাবে না। `require` কী, Lesson 17-এ শিখবে।

## প্রতিদিনের চক্র (প্রতিটা lesson-এ)
```bash
git pull                     # শুরুতে
# … কাজ …
npm run test:l09             # শেষে: সবুজ?
git status
git add .
git commit -m "feat: l09 …"
git push
```

## Lesson 13 থেকে: function-এর test আর watch mode
- Lesson 13 থেকে test অনেক সময় তোমার **function সরাসরি ডেকে** ফল মেলায় (যেমন `validateTitle("  ")` → `"title খালি রাখা যাবে না"`)। তাই function-এর **নাম হুবহু** README-র মতো রাখো।
- কিছু কাজে test দেখে, function-এর ভেতরে `console.log` আছে কি না। হিসাবের function শুধু `return` করবে; দেখানো বাইরে।
- `npm run watch:l13`: file save করলেই test আবার চলে। থামাতে `Ctrl + C`।

## Lesson 17 থেকে: `npm install`
L17-এ `picocolors`, L20-এ `jsdom` (test-এর নকল browser) লাগে। `git pull`-এর পরে মূল folder-এ একবার `npm install`।

## Lesson 19–20: net লাগে না
- `fetch`-এর কাজের test একটা **নকল fetch** দেয় (ঠিক করা উত্তর), তাই internet ছাড়াও চলে; file-এর কাজ temp folder-এ।
- L20-এর প্রতিটা কাজে `index.html` দেওয়া আছে, তুমি লেখো `main.js`। test page-টা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিজের চোখে দেখতে VS Code-এ `index.html`-এ right click → **Open with Live Server**।

## নতুন কাজ বা সংশোধন এলে
তোমার `js-practice` হলো Sapelume-এর repo-র একটা fork। আমরা পরে কোনো কাজ যোগ বা ঠিক করলে সেটা তোমার fork-এ নিজে থেকে আসে না। GitHub-এ নিজের `js-practice` খুলে **Sync fork** → **Update branch** চাপো, তারপর এই folder-এ `git pull`।
