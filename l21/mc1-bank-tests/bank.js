// কেন: টাকার নিয়ম (ধনাত্মক, ব্যালান্সের বেশি নয়) এক জায়গায় রাখতে class; ব্যালান্স বাইরে থেকে বদলানো যাবে না।
class Account {
  #balance = 0;
  #history = [];

  constructor(owner) {
    this.owner = owner;
  }

  #record(type, amount) {
    this.#balance += type === "তোলা" ? -amount : amount;
    this.#history.push({ type, amount });
  }

  deposit(amount, type = "জমা") {
    if (type !== "জমা" && type !== "সুদ") return false;
    if (typeof amount !== "number" || !(amount > 0)) return false;
    this.#record(type, amount);
    return true;
  }

  withdraw(amount) {
    if (typeof amount !== "number" || !(amount > 0)) return false;
    if (amount > this.#balance) return false;
    this.#record("তোলা", amount);
    return true;
  }

  balance() {
    return this.#balance;
  }

  history() {
    return [...this.#history];
  }
}

class Savings extends Account {
  constructor(owner, rate) {
    super(owner);
    this.rate = rate;
  }

  withdraw(amount) {
    if (amount > 10000) return false;
    return super.withdraw(amount);
  }

  addInterest() {
    const interest = Math.round((this.balance() * this.rate) / 100);
    if (interest > 0) this.deposit(interest, "সুদ");
    return interest;
  }
}

module.exports = { Account, Savings };
