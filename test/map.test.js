import map from '../assignment/src/map.js';

describe('map — AI-assisted array tests', () => {

  test('maps array values', () => {
    const result = map([1, 2, 3], n => n * 2);

    expect(result).toEqual([2, 4, 6]);
  });

  test('maps strings to uppercase', () => {
    const result = map(
      ['a', 'b', 'c'],
      str => str.toUpperCase()
    );

    expect(result).toEqual(['A', 'B', 'C']);
  });

  test('returns an empty array for an empty input array', () => {
    const result = map([], n => n * 2);

    expect(result).toEqual([]);
  });

  test('provides value and index to the iteratee', () => {
    const result = map(
      ['a', 'b', 'c'],
      (value, index) => `${index}-${value}`
    );

    expect(result).toEqual(['0-a', '1-b', '2-c']);
  });

  test('maps an array containing one item', () => {
    const result = map([5], n => n * 2);

    expect(result).toEqual([10]);
  });

  test('returns an array of the same length as the input', () => {
    const input = [1, 2, 3, 4];
    const result = map(input, n => n + 1);

    expect(result).toHaveLength(input.length);
    expect(result).toEqual([2, 3, 4, 5]);
  });

  test('preserves null values when using an identity callback', () => {
    const result = map([null, null], value => value);

    expect(result).toEqual([null, null]);
  });

  test('maps values to booleans', () => {
    const result = map([1, 2, 3], n => n > 1);

    expect(result).toEqual([false, true, true]);
  });

});
