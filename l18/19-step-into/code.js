function subtotal(items) {
  let sum = 0;
  for (const i of items) sum += i.price * i.qty;
  return sum;
}

function vat(amount) {
  return Math.round(amount * 0.05);
}

function total(items) {
  const sub = subtotal(items);
  return sub + vat(sub);
}

function format(amount) {
  return `মোট ${amount} টাকা`;
}

console.log(format(total([{ price: 100, qty: 2 }])));
