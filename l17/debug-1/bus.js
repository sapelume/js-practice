/* ── Sapelume · l17/debug-1 ──────────────────────────────
   কাজ: Debug 1: বাসের সিট
   কী করবে: বাসের সিট বুকিং চালালে error, ঠিক করলে ভুল সংখ্যা। Output হবে
   নিচের মতো।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - চালাও, error পড়ো।
     - প্রতিটা ঠিক করার পর আবার চালাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l17
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
class Bus {
  #booked = 0;

  constructor(seats) {
    this.seats = seats;
  }

  book(n) {
    if (this.#booked + n > seats) return false;
    this.#booked + n;
    return true;
  }

  left() {
    return this.seats - this.#booked;
  }
}

const bus = Bus(40);
console.log(bus.book(30));
console.log(bus.book(15));
console.log(bus.left());
