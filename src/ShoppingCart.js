class ShoppingCart {
  constructor() {
    this.items = [];
  }

  addItem(item) {
    if (
      !item ||
      typeof item.name !== 'string' ||
      item.name.trim() === '' ||
      !Number.isFinite(item.price)
    ) {
      throw new Error('Invalid item');
    }
    if (item.price < 0) {
      throw new Error('Price cannot be negative');
    }
    if (
      item.quantity !== undefined &&
      (!Number.isInteger(item.quantity) || item.quantity <= 0)
    ) {
      throw new Error('Invalid quantity');
    }

    const quantity = item.quantity || 1;
    const existing = this.items.find((cartItem) => cartItem.name === item.name);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({ ...item, quantity });
    }
  }

  removeItem(name) {
    const index = this.items.findIndex((item) => item.name === name);
    if (index === -1) {
      throw new Error('Item not found');
    }
    this.items.splice(index, 1);
  }

  calculateSubtotal() {
    return this.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  calculateTotal(discountRate = 0, taxRate = 0) {
    if (discountRate < 0 || discountRate > 1) {
      throw new Error('Invalid discount rate');
    }
    if (taxRate < 0 || taxRate > 1) {
      throw new Error('Invalid tax rate');
    }
    const afterDiscount = this.calculateSubtotal() * (1 - discountRate);
    return Math.round(afterDiscount * (1 + taxRate));
  }

  getItemCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  clear() {
    this.items = [];
  }
}

module.exports = ShoppingCart;
