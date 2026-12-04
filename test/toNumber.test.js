import toNumber from '../assignment/src/toNumber.js';

describe('toNumber — Part 1 planned cases', () => {
  test('returns an integer unchanged', () => {
    expect(toNumber(5)).toBe(5);
  });

  test('converts a numeric string to a number', () => {
    expect(toNumber('5')).toBe(5);
  });

  test('returns zero unchanged', () => {
    expect(toNumber(0)).toBe(0);
  });

  test('returns NaN for a non-numeric string', () => {
    expect(toNumber('abc')).toBeNaN();
  });

  test('converts a binary string to a number', () => {
    expect(toNumber('0b101')).toBe(5);
  });

  test('converts true to 1', () => {
    expect(toNumber(true)).toBe(1);
  });

  test('converts false to 0', () => {
    expect(toNumber(false)).toBe(0);
  });
});

describe('toNumber — additional AI-assisted cases', () => {
  test('converts a negative numeric string', () => {
    expect(toNumber('-5')).toBe(-5);
  });

  test('converts a decimal string', () => {
    expect(toNumber('5.25')).toBe(5.25);
  });

  test('handles whitespace around a numeric string', () => {
    expect(toNumber('  5  ')).toBe(5);
  });

  test('converts null to zero', () => {
    expect(toNumber(null)).toBe(0);
  });

  test('returns NaN for undefined', () => {
    expect(toNumber(undefined)).toBeNaN();
  });
});
