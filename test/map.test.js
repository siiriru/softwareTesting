import map from '../assignment/src/map.js';

describe('map — AI-assisted unit tests', () => {
  test('transforms each number in an array', () => {
    expect(map([1, 2, 3], value => value * 2))
      .toEqual([2, 4, 6]);
  });

  test('extracts product prices', () => {
    const products = [
      { id: 1, price: 10 },
      { id: 2, price: 20 }
    ];

    expect(map(products, product => product.price))
      .toEqual([10, 20]);
  });

  test('returns an empty array for an empty input', () => {
    expect(map([], value => value * 2)).toEqual([]);
  });

  test('handles an array containing one item', () => {
    expect(map([5], value => value + 1)).toEqual([6]);
  });

  test('provides the array index to the callback', () => {
    const result = map(
      ['a', 'b', 'c'],
      (value, index) => `${index}:${value}`
    );

    expect(result).toEqual(['0:a', '1:b', '2:c']);
  });

  test('preserves the order of the transformed items', () => {
    expect(map([3, 1, 2], value => value * 10))
      .toEqual([30, 10, 20]);
  });

  test('does not modify the input array with this callback', () => {
    const input = [1, 2, 3];

    map(input, value => value * 2);

    expect(input).toEqual([1, 2, 3]);
  });
});
