// ঠিক code (বদলাবে না)
function total(items) {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0);
}

function names(items) {
  return items.map((i) => i.name);
}

module.exports = { total, names };
