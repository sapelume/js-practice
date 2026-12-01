# মোট কেন NaN?

**কী করবে:** তিনটা বক্সের দাম যোগ করছে, কিন্তু মোট আসছে `NaN`। সারাও।

**কোথায়:** VS Code, `js-practice/l10/19-fix-nan/` folder, file `total.js`।

**কীভাবে:**
1. `node l10/19-fix-nan/total.js` চালাও। `NaN` কোথা থেকে আসছে? `total`-এর শুরুর value কী?
2. শুরুর value ঠিক করো।
3. Test।

**ঠিক হলে:**
```text
মোট: 360
```

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l10/19-fix-nan/19-fix-nan.test.js` (সব test একসাথে: `npm run test:l10`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
