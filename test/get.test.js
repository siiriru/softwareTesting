import get from '../assignment/src/get.js';

describe('get — AI-assisted unit tests', () => {
  test('retrieves a direct property', () => {
    expect(get({ price: 25 }, 'price')).toBe(25);
  });

  test('retrieves a nested property using a string path', () => {
    const product = {
      details: { category: 'books' }
    };

    expect(get(product, 'details.category')).toBe('books');
  });

  test('retrieves a nested property using an array path', () => {
    const product = {
      details: { category: 'books' }
    };

    expect(get(product, ['details', 'category']))
      .toBe('books');
  });

  test('retrieves a property from an item in a nested array', () => {
    const cart = {
      items: [{ price: 15 }]
    };

    expect(get(cart, 'items[0].price')).toBe(15);
  });

  test('returns undefined when a property is missing', () => {
    expect(get({}, 'price')).toBeUndefined();
  });

  test('returns the default value when a property is missing', () => {
    expect(get({}, 'price', 0)).toBe(0);
  });

  test('preserves zero instead of using the default value', () => {
    expect(get({ price: 0 }, 'price', 99)).toBe(0);
  });

  test('preserves false instead of using the default value', () => {
    expect(get({ available: false }, 'available', true))
      .toBe(false);
  });

  test('preserves null instead of using the default value', () => {
    expect(get({ value: null }, 'value', 'fallback'))
      .toBeNull();
  });
});
