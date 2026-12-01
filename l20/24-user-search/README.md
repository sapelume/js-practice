# চ্যালেঞ্জ: GitHub-এ মানুষ খোঁজা

**কী করবে:** form submit-এ `https://api.github.com/users/<username>` থেকে আনো। খালি লেখায় fetch নয়, `#result`-এ `username লেখো`। খোঁজার সময় `খুঁজছি…` আর button `disabled`

- পেলে `<name বা login>: <public_repos>টা repo`
- 404-এ `<username> নামে কেউ নেই`
- অন্য ভুলে `এখন খোঁজা গেল না`। শেষে button আবার চালু (`finally`)।

**কোথায়:** VS Code, `js-practice/l20/24-user-search/` folder, file `main.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| খালি লেখা | `"username লেখো"` |
| octocat: [খোঁজার সময়, disabled, শেষে, disabled] | `["খুঁজছি…", true, "The Octocat: 8টা repo", false]` |
| নেই এমন username | `"nobody-x নামে কেউ নেই"` |
| GitHub 500 দিলে | `["এখন খোঁজা গেল না", false]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/24-user-search/24-user-search.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
