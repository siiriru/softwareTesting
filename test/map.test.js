import map from '../assignment/src/map.js';

describe('map', () => {

  test('maps array values', () => {
    const result = map([1, 2, 3], n => n * 2);
    expect(result).toEqual([2, 4, 6]);
  });

  test('maps strings to uppercase', () => {
    const result = map(['a', 'b', 'c'], str => str.toUpperCase());
    expect(result).toEqual(['A', 'B', 'C']);
  });

  test('returns empty array for empty input array', () => {
    const result = map([], n => n * 2);
    expect(result).toEqual([]);
  });

  test('provides value and index to iteratee', () => {
    const result = map(['a', 'b', 'c'], (value, index) => `${index}-${value}`);
    expect(result).toEqual([
      '0-a',
      '1-b',
      '2-c'
    ]);
  });

  test('maps object values', () => {
    const result = map(
      { a: 1, b: 2, c: 3 },
      value => value * 2
    );

    expect(result).toEqual([2, 4, 6]);
  });

  test('returns array of same length as input', () => {
    const input = [1, 2, 3, 4];
    const result = map(input, n => n + 1);

    expect(result).toHaveLength(input.length);
  });

  test('handles null values in array', () => {
    const result = map([null, null], value => value);
    expect(result).toEqual([null, null]);
  });

  test('maps to booleans', () => {
    const result = map([1, 2, 3], n => n > 1);
    expect(result).toEqual([false, true, true]);
  });

});
