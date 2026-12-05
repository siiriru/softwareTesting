import filter from '../assignment/src/filter.js';

const products = [
  { id: 1, category: 'electronics', price: 100 },
  { id: 2, category: 'clothing', price: 25 },
  { id: 3, category: 'electronics', price: 200 },
  { id: 4, category: 'books', price: 10 }
];

describe('filter — Part 1 planned cases', () => {

  test('returns only products in the selected category', () => {
    const result = filter(
      products,
      product => product.category === 'electronics'
    );

    expect(result).toEqual([products[0], products[2]]);
  });

  test('returns only products within the selected price range', () => {
    const result = filter(
      products,
      product => product.price >= 25 && product.price <= 100
    );

    expect(result).toEqual([products[0], products[1]]);
  });

  test('returns an array containing one matching product', () => {
    const result = filter(
      products,
      product => product.category === 'books'
    );

    expect(result).toEqual([products[3]]);
  });

});

describe('filter — additional AI-assisted cases', () => {

  test('returns an empty array when no products match', () => {
    const result = filter(
      products,
      product => product.category === 'food'
    );

    expect(result).toEqual([[]]);
  });

  test('returns an empty array for an empty input array', () => {
    const result = filter([], () => true);

    expect(result).toEqual([[]]);
  });

  test('returns all products when every product matches', () => {
    const result = filter(products, () => true);

    expect(result).toEqual(products);
  });

  test('includes products exactly on the price boundaries', () => {
    const boundaryProducts = [
      { id: 1, price: 24 },
      { id: 2, price: 25 },
      { id: 3, price: 100 },
      { id: 4, price: 101 }
    ];

    const result = filter(
      boundaryProducts,
      product => product.price >= 25 && product.price <= 100
    );

    expect(result).toEqual([
      boundaryProducts[1],
      boundaryProducts[2]
    ]);
  });

  test('preserves the order of matching products', () => {
    const result = filter(
      products,
      product => product.price >= 25
    );

    expect(result).toEqual([
      products[0],
      products[1],
      products[2]
    ]);
  });

});
