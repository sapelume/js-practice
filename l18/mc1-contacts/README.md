# Mini code 1: phone book-এ error

**কী করবে:** `ValidationError`, `NotFoundError` (দুটোই `constructor(message)`) আর `ContactBook` (private `#contacts`, একটা `Map`)। `add(name, phone)` (`this` ফেরত): নাম খালি → `নাম খালি রাখা যাবে না`

- phone `01` দিয়ে শুরু 11 অঙ্ক নয় → `phone হতে হবে 01 দিয়ে শুরু 11 অঙ্ক, পেলাম <phone>`
- আগে থেকেই আছে → `<নাম> আগে থেকেই আছে` (তিনটাই ValidationError)। `find(name)`: না থাকলে `NotFoundError("<নাম> নামে কেউ নেই")`। `remove(name)` (না থাকলে একই NotFoundError), `count()`।

**কোথায়:** VS Code, `js-practice/l18/mc1-contacts/` folder, file `contacts.js`।

**কীভাবে:**
1. তিনটা class, এক file-এ।
2. phone যাচাই: `/^01\d{9}$/.test(phone)`।
3. `remove`-এ `find` আবার ব্যবহার করো।
4. `npm run test:l18`।

**ঠিক হলে:**
test নিচের সবগুলো মেলাবে:

| পরীক্ষা | ফল |
|---|---|
| `new ContactBook().add("মা", "01711000000").find("মা")` | `"error হয়নি: \"01711000000\""` |
| `new ContactBook().add("", "01711000000")` | `"ValidationError: নাম খালি রাখা যাবে না"` |
| `new ContactBook().add("বাবা", "1711000000")` | `"ValidationError: phone হতে হবে 01 দিয়ে শুরু 11 অঙ্ক, পেলাম 1711000000"` |
| `new ContactBook().add("মা", "01711000000").add("মা", "01811000000")` | `"ValidationError: মা আগে থেকেই আছে"` |
| `new ContactBook().find("মামা")` | `"NotFoundError: মামা নামে কেউ নেই"` |
| `(() => { const b = new ContactBook().add("ক", "01700000001").add("খ", "01700000002"); b.remove("ক"); return b.count(); })()` | `"error হয়নি: 1"` |
| `new ContactBook().remove("কেউ")` | `"NotFoundError: কেউ নামে কেউ নেই"` |
| NotFoundError আর ValidationError আলাদা চিহ্ন | `true` |

**যাচাই:** মূল `js-practice` folder থেকে শুধু এই কাজের test: `node --test l18/mc1-contacts/mc1-contacts.test.js` (সব test একসাথে: `npm run test:l18`)। সবুজ ✔ এলে হয়ে গেছে।

> `*.test.js` file বদলাবে না। ওটাই তোমার কাজ যাচাই করে।
