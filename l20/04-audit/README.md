# চ্যালেঞ্জ: ছোট accessibility পরীক্ষক

**কী করবে:** `#summary`-এ লেখো: `<n>টা section, <n>টা link, <n>টা ছবিতে alt নেই`। alt একেবারে না থাকলেই "নেই" (`alt=""` মানে ইচ্ছে করে খালি, সেটা চলে)। alt নেই এমন প্রতিটা ছবিতে `missing-alt` class বসাও।

**কোথায়:** VS Code, `js-practice/l20/04-audit/` folder, file `main.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| `#summary` | `"3টা section, 3টা link, 1টা ছবিতে alt নেই"` |
| `missing-alt` পেল কোন ছবি | `["p2.png"]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/04-audit/04-audit.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
