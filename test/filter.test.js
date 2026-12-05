describe('filter — additional AI-assisted cases', () => {

  // BUG-01: the observed implementation returns [[]], not [].
  // Keep the expected correct result and track the known failure.
  test.failing(
    'BUG-01: returns an empty array when no products match',
    () => {
      const result = filter(
        products,
        product => product.category === 'food'
      );

      expect(result).toEqual([]);
    }
  );

  test.failing(
    'BUG-01: returns an empty array for an empty input array',
    () => {
      expect(filter([], () => true)).toEqual([]);
    }
  );

  test('returns all products when every product matches', () => {
    expect(filter(products, () => true)).toEqual(products);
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
