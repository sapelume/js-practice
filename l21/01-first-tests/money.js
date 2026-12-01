// ঠিক code (বদলাবে না): ভ্যাট 5%, গোল করে
function vat(amount) {
  return Math.round(amount * 0.05);
}

function withVat(amount) {
  return amount + vat(amount);
}

module.exports = { vat, withVat };
