# div নয়, button

**কী করবে:** এই কাজে বদলাবে **`index.html`**: like-এর `div`-কে `<button type="button">` বানাও (`aria-pressed="false"` সহ), আর `#likes`-এ `role="status"` আর `aria-live="polite"`। `main.js` ঠিক আছে, বদলাবে না।

**কোথায়:** VS Code, `js-practice/l20/29-fix-div-button/` folder, file `index.html`।

**কীভাবে:**
1. Live Server-এ খুলে mouse সরিয়ে Tab চাপো: div-এ পৌঁছায়?
2. id আর class একই রাখো।
3. `npm run test:l20`।

**ঠিক হলে:**
test তোমার page একটা নকল browser-এ (jsdom) খোলে, click করে, লেখে, তারপর দেখে। নিচের সবগুলো মিলতে হবে:

| পরীক্ষা | ফল |
|---|---|
| `#like`-এর tag | `"BUTTON"` |
| type আর aria-pressed | `["button", "false"]` |
| `#likes`-এর role আর aria-live | `["status", "polite"]` |
| click করলে | `["♥ ভালো লেগেছে", "1 জন"]` |
| Tab-এ পৌঁছায় (tabIndex 0) | `0` |

নিজের চোখে দেখতে: VS Code-এ `index.html`-এ right click → **Open with Live Server**।

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l20/29-fix-div-button/29-fix-div-button.test.js` (সব test একসাথে: `npm run test:l20`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
