# চ্যালেঞ্জ: phone-এর menu

**কী করবে:** `#menu-toggle` click করলে `#menu` খোলে/বন্ধ হয় (`hidden`), আর `aria-expanded` `"true"`/`"false"`। খুললে প্রথম link-এ `focus()`। menu খোলা অবস্থায় `Escape` চাপলে বন্ধ হয়, আর focus ফিরে আসে button-এ।

**কোথায়:** VS Code, `js-practice/l20/32-menu/` folder, file `main.js`।

**কীভাবে:** ধাপ দেওয়া নেই। লক্ষ্য দেখে নিজে ঠিক করো। আটকালে Live AI Mentor-কে জিজ্ঞেস করো।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| খোলার পরে [aria-expanded, hidden, focus] | `["false", true, "\n  \n    ☰ Menu\n    \n      আমার কথা\n      Project\n      যোগাযোগ\n    \n  \n  \n\n\n"]` |
| click করলে | `["true", false, "আমার কথা"]` |
| খুলে Escape | `["false", true, "menu-toggle"]` |
| দুবার click | `["false", true, "আমার কথা"]` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/32-menu/32-menu.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
