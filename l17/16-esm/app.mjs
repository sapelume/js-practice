import format, { toPaisa } from "./money.mjs";

const items = [12.5, 80, 0.1 + 0.2];
const total = items.map(toPaisa).reduce((s, p) => s + p, 0);
console.log(toPaisa(12.5));
console.log(format(total));
