
const ShoppingCart = require('../src/ShoppingCart');

describe('ShoppingCart', () => {
  let cart;

  beforeEach(() => {
    cart = new ShoppingCart();
  });

  test('should create an empty cart', () => {
    // Arrange
    // Act
    const count = cart.getItemCount();

    // Assert
    expect(count).toBe(0);
  });

  test('should add an item when valid data is provided', () => {
    // Arrange
    const item = { name: 'Buku', price: 10000 };

    // Act
    cart.addItem(item);

    // Assert
    expect(cart.getItemCount()).toBe(1);
  });

  test('should use quantity one when quantity is not provided', () => {
    // Arrange
    const item = { name: 'Pensil', price: 2000 };

    // Act
    cart.addItem(item);

    // Assert
    expect(cart.items[0].quantity).toBe(1);
  });

  test('should use the given quantity when adding an item', () => {
    // Arrange
    const item = { name: 'Buku', price: 10000, quantity: 3 };

    // Act
    cart.addItem(item);

    // Assert
    expect(cart.getItemCount()).toBe(3);
  });

  test('should combine quantities when adding the same item', () => {
    // Arrange
    cart.addItem({ name: 'Buku', price: 10000 });
    
    // Act
    cart.addItem({ name: 'Buku', price: 10000, quantity: 2 });

    // Assert
    expect(cart.getItemCount()).toBe(3);
  });

  test('should reject an invalid item when item is empty', () => {
    // Arrange
    const item = null;

    // Act & Assert
    expect(() => cart.addItem(item)).toThrow('Invalid item');
  });

  test('should reject an item when name is missing', () => {
    // Arrange
    const item = { price: 10000 };

    // Act & Assert
    expect(() => cart.addItem(item)).toThrow('Invalid item');
  });

  test('should reject an item when price is missing', () => {
    // Arrange
    const item = { name: 'Buku' };

    // Act & Assert
    expect(() => cart.addItem(item)).toThrow('Invalid item');
  });

  test('should reject an item when price is negative', () => {
    // Arrange
    const item = { name: 'Buku', price: -1000 };

    // Act & Assert
    expect(() => cart.addItem(item)).toThrow('Price cannot be negative');
  });

  test('should remove an item when its name exists', () => {
    // Arrange
    cart.addItem({ name: 'Buku', price: 10000 });

    // Act
    cart.removeItem('Buku');

    // Assert
    expect(cart.getItemCount()).toBe(0);
  });

  test('should throw an error when removing an item that does not exist', () => {
    // Arrange
    // Act & Assert
    expect(() => cart.removeItem('Buku')).toThrow('Item not found');
  });

  test('should calculate subtotal when cart has multiple items', () => {
    // Arrange
    cart.addItem({ name: 'Buku', price: 10000, quantity: 2 });
    cart.addItem({ name: 'Pensil', price: 2000, quantity: 3 });

    // Act
    const subtotal = cart.calculateSubtotal();

    // Assert
    expect(subtotal).toBe(26000);
  });

  test('should calculate total when discount and tax are not applied', () => {
    // Arrange
    cart.addItem({ name: 'Buku', price: 10000 });

    // Act
    const total = cart.calculateTotal();

    // Assert
    expect(total).toBe(10000);
  });

  test('should apply discount when discount rate is valid', () => {
    // Arrange
    cart.addItem({ name: 'Buku', price: 10000 });

    // Act
    const total = cart.calculateTotal(0.1, 0);

    // Assert
    expect(total).toBe(9000);
  });

  test('should apply tax when tax rate is valid', () => {
    // Arrange
    cart.addItem({ name: 'Buku', price: 10000 });

    // Act
    const total = cart.calculateTotal(0, 0.1);

    // Assert
    expect(total).toBe(11000);
  });

  test('should reject discount rate when it is invalid', () => {
    // Arrange
    // Act & Assert
    expect(() => cart.calculateTotal(1.5, 0)).toThrow('Invalid discount rate');
  });

  test('should reject tax rate when it is invalid', () => {
    // Arrange
    // Act & Assert
    expect(() => cart.calculateTotal(0, 1.5)).toThrow('Invalid tax rate');
  });

  test('should clear all items when clear is called', () => {
    // Arrange
    cart.addItem({ name: 'Buku', price: 10000 });

    // Act
    cart.clear();

    // Assert
    expect(cart.getItemCount()).toBe(0);
  });
});
