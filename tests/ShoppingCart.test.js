const ShoppingCart = require('../src/ShoppingCart');

describe('ShoppingCart', () => {
  let cart;

  beforeEach(() => {
    // Arrange
    cart = new ShoppingCart();
  });

  describe('addItem', () => {
    test('should add an item when valid item is given', () => {
      // Arrange
      const item = { name: 'Book', price: 50000 };

      // Act
      cart.addItem(item);

      // Assert
      expect(cart.items).toEqual([{ name: 'Book', price: 50000, quantity: 1 }]);
    });

    test('should increase quantity when the same item is added twice', () => {
      // Arrange
      const item = { name: 'Book', price: 50000 };

      // Act
      cart.addItem(item);
      cart.addItem(item);

      // Assert
      expect(cart.items[0].quantity).toBe(2);
    });

    test('should use given quantity when adding an item', () => {
      // Arrange
      const item = { name: 'Book', price: 50000, quantity: 3 };

      // Act
      cart.addItem(item);

      // Assert
      expect(cart.items[0].quantity).toBe(3);
    });

    test('should reject an item without a name', () => {
      // Arrange, Act, Assert
      expect(() => cart.addItem({ price: 1000 })).toThrow('Invalid item');
    });

    test('should reject an empty item name', () => {
      // Arrange, Act, Assert
      expect(() => cart.addItem({ name: ' ', price: 1000 })).toThrow(
        'Invalid item'
      );
    });

    test('should reject a missing price', () => {
      // Arrange, Act, Assert
      expect(() => cart.addItem({ name: 'Book' })).toThrow('Invalid item');
    });

    test('should reject a negative price', () => {
      // Arrange, Act, Assert
      expect(() => cart.addItem({ name: 'Book', price: -1 })).toThrow(
        'Price cannot be negative'
      );
    });

    test('should reject a non-positive quantity', () => {
      // Arrange, Act, Assert
      expect(() =>
        cart.addItem({ name: 'Book', price: 50000, quantity: 0 })
      ).toThrow('Invalid quantity');
    });
  });

  describe('removeItem', () => {
    test('should remove an item when its name exists', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000 });

      // Act
      cart.removeItem('Book');

      // Assert
      expect(cart.items).toHaveLength(0);
    });

    test('should throw when removing an item that does not exist', () => {
      // Arrange, Act, Assert
      expect(() => cart.removeItem('Ghost')).toThrow('Item not found');
    });
  });

  describe('calculateSubtotal', () => {
    test('should return zero when the cart is empty', () => {
      // Arrange

      // Act
      const subtotal = cart.calculateSubtotal();

      // Assert
      expect(subtotal).toBe(0);
    });

    test('should sum item prices multiplied by quantities', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000, quantity: 2 });
      cart.addItem({ name: 'Pen', price: 10000 });

      // Act
      const subtotal = cart.calculateSubtotal();

      // Assert
      expect(subtotal).toBe(110000);
    });
  });

  describe('calculateTotal', () => {
    test('should return subtotal when no discount or tax is given', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });

      // Act
      const total = cart.calculateTotal();

      // Assert
      expect(total).toBe(100000);
    });

    test('should apply a discount when a discount rate is given', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });

      // Act
      const total = cart.calculateTotal(0.1);

      // Assert
      expect(total).toBe(90000);
    });

    test('should apply tax after discount when both rates are given', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });

      // Act
      const total = cart.calculateTotal(0.1, 0.11);

      // Assert
      expect(total).toBe(99900);
    });

    test('should reject a discount rate above one', () => {
      // Arrange, Act, Assert
      expect(() => cart.calculateTotal(1.1)).toThrow('Invalid discount rate');
    });

    test('should reject a negative tax rate', () => {
      // Arrange, Act, Assert
      expect(() => cart.calculateTotal(0, -0.1)).toThrow('Invalid tax rate');
    });
  });

  describe('getItemCount', () => {
    test('should return zero when the cart is empty', () => {
      // Arrange, Act
      const count = cart.getItemCount();

      // Assert
      expect(count).toBe(0);
    });

    test('should sum item quantities when the cart has multiple items', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000, quantity: 3 });
      cart.addItem({ name: 'Pen', price: 10000, quantity: 2 });

      // Act
      const count = cart.getItemCount();

      // Assert
      expect(count).toBe(5);
    });
  });

  describe('clear', () => {
    test('should empty the cart when clear is called', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000 });

      // Act
      cart.clear();

      // Assert
      expect(cart.items).toHaveLength(0);
    });
  });
});
