import reduce from '../assignment/src/reduce.js';

describe('reduce — AI-assisted unit tests', () => {
  test('adds the values using an initial accumulator', () => {
    const result = reduce(
      [1, 2, 3],
      (total, value) => total + value,
      0
    );

    expect(result).toBe(6);
  });

  test('calculates the total cost of a shopping cart', () => {
    const cart = [
      { price: 10, quantity: 2 },
      { price: 5, quantity: 3 }
    ];

    const result = reduce(
      cart,
      (total, item) => total + item.price * item.quantity,
      0
    );

    expect(result).toBe(35);
  });

  test('returns the initial accumulator for an empty array', () => {
    const result = reduce(
      [],
      (total, value) => total + value,
      10
    );

    expect(result).toBe(10);
  });

  test('handles an array containing one item', () => {
    const result = reduce(
      [5],
      (total, value) => total + value,
      0
    );

    expect(result).toBe(5);
  });

  test('includes a non-zero initial accumulator', () => {
    const result = reduce(
      [1, 2, 3],
      (total, value) => total + value,
      10
    );

    expect(result).toBe(16);
  });

  test('handles negative numbers and zero', () => {
    const result = reduce(
      [-5, 0, 2],
      (total, value) => total + value,
      0
    );

    expect(result).toBe(-3);
  });

  test('combines strings in their original order', () => {
    const result = reduce(
      ['a', 'b', 'c'],
      (text, value) => text + value,
      ''
    );

    expect(result).toBe('abc');
  });

  test('uses the first item when no accumulator is supplied', () => {
    const result = reduce(
      [1, 2, 3],
      (total, value) => total + value
    );

    expect(result).toBe(6);
  });
});
