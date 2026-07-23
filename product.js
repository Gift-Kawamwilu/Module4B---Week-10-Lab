
// product.js — TASK 03: A Product Class / TASK 04: Split into Modules
export class Product {
  // The constructor runs whenever we do `new Product(name, price)`.
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  // withTax() is a normal method (no "function" keyword needed
  withTax() {
    const TAX_RATE = 0.16; // 16%
    return this.price + this.price * TAX_RATE;
  }
}

// `export class Product` above already makes Product importable,
// e.g. `import { Product } from './product.js';` in main.js.
