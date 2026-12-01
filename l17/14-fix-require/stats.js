function average(list) {
  return list.reduce((s, n) => s + n, 0) / list.length;
}

function highest(list) {
  return Math.max(...list);
}

module.exports = { average, highest };
