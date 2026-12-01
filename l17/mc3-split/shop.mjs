import { Item, cartTotal } from "./items.mjs";

const cart = [new Item("ডিম", 12, 12), new Item("রুটি", 40), new Item("দুধ", 90, 2)];
for (const i of cart) console.log(`${i.name}: ${i.subtotal()}`);
console.log("মোট:", cartTotal(cart));
