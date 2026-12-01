# GitHub থেকে তালিকা

**কী করবে:** `https://api.github.com/users/rina/repos?sort=updated&per_page=6` থেকে repo এনে `#repo-list`-এ প্রতিটার `li`: `a` (নাম, `href` = `html_url`) আর `p` (description, না থাকলে `বিবরণ নেই`)। `#repo-status`: শুরুতে `GitHub থেকে আনছি…`, পরে `<n>টা repo`

- খালি তালিকায় `এখনো কোনো public repo নেই`
- ভুলে `আনা গেল না (<message>)`।

**কোথায়:** VS Code, `js-practice/l20/21-repo-list/` folder, file `main.js`।

**কীভাবে:**
1. `async function loadRepos() { … }` তারপর `loadRepos();`
2. `res.ok` না হলে `throw new Error("HTTP " + res.status)`
3. createElement আর textContent (description-এ HTML থাকতে পারে!)
4. পুরোটা try/catch-এ। message হুবহু brief-এর মতো (guide-এর লম্বা message নয়)।
5. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| ঠিক শুরুতে (উত্তর আসার আগে) | `"GitHub থেকে আনছি…"` |
| উত্তর এলে [status, li-এর লেখা, img কয়টা] | `["3টা repo", ["task-managerterminal-এর task manager", "js-practiceবিবরণ নেই", "my-portfolio<img src=x onerror=alert(1)>"], 0]` |
| খালি তালিকা | `["এখনো কোনো public repo নেই", [], 0]` |
| GitHub 403 দিলে | `["আনা গেল না (HTTP 403)", [], 0]` |
| net নেই | `["আনা গেল না (fetch failed)", [], 0]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/21-repo-list/21-repo-list.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
