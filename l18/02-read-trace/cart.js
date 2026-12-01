const prices = { ডিম: 12, চাল: 80 };

function priceOf(item) {
  return prices[item.name].toFixed(2) * item.qty;
}

function cartTotal(cart) {
  return cart.reduce((sum, item) => sum + priceOf(item), 0);
}

module.exports = { cartTotal };
