# বাদ আর থামা: continue, break

**কী করবে:** 1 থেকে `n` বক্স ডেলিভারি। `skip` নম্বর বাদ (`continue`), `stop` নম্বরে পৌঁছালে পুরো কাজ শেষ (`break`), ওই বক্সও যাবে না। বাকিগুলো `বক্স <নম্বর>`।

**কোথায়:** VS Code, `js-practice/l12/09-delivery/` folder, file `delivery.js`।

**কীভাবে:**
1. `for` loop।
2. ভেতরে আগে `if (i === skip) continue;`
3. তারপর `if (i === stop) break;`
4. তারপর দেখাও। Test।

**ঠিক হলে:**
test নিচের সব value দিয়ে চালাবে:

| value | যা আসবে |
|---|---|
| `n = 10`, `skip = 4`, `stop = 7` | `বক্স 1` / `বক্স 2` / `বক্স 3` / `বক্স 5` / `বক্স 6` |
| `n = 5`, `skip = 1`, `stop = 99` | `বক্স 2` / `বক্স 3` / `বক্স 4` / `বক্স 5` |
| `n = 8`, `skip = 0`, `stop = 3` | `বক্স 1` / `বক্স 2` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l12/09-delivery/09-delivery.test.js` (সব test একসাথে: `npm run test:l12`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
