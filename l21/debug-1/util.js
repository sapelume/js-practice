async function fetchTitle(id) {
  if (!Number.isInteger(id)) throw new TypeError("id সংখ্যা হবে");
  return `task ${id}`;
}

function evens(list) {
  return list.filter((n) => n % 2 === 0);
}

module.exports = { fetchTitle, evens };
