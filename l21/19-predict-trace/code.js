function makeCounter(start) {
  let count = start;
  return {
    next: () => ++count,
    reset: () => {
      count = start;
      return count;
    },
  };
}

const a = makeCounter(10);
const b = makeCounter(0);
console.log(a.next(), a.next(), b.next());
console.log(a.reset(), b.next());
const totals = [3, 4, 5].reduce((acc, n, i) => ({ ...acc, [`p${i}`]: n * acc.k }), { k: 2 });
console.log(JSON.stringify(totals));
