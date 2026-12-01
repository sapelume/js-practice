class Item {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  label() {
    return `${this.name} ${this.price} টাকা`;
  }
}

class SaleItem extends Item {
  constructor(name, price, off) {
    super(name, price);
    this.off = off;
  }

  label() {
    return super.label() + ` (${this.off}% ছাড়)`;
  }
}

const items = [new Item("চাল", 80), new SaleItem("তেল", 190, 10)];
for (const i of items) console.log(i.label());
console.log(items[1] instanceof Item, items[0] instanceof SaleItem);
