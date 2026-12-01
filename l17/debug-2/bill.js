function makeBill(prices) {
  const subtotal = prices.reduce((s, p) => s + p, 0);
  return { subtotal, vat: Math.round(subtotal * 0.05) };
}

function formatBill(bill) {
  return `মোট ${bill.subtotal + bill.vat} টাকা (VAT ${bill.vat})`;
}

module.exports = { makeBill, formatBill };
