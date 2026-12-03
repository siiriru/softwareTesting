import capitalize from '../assignment/src/capitalize.js';

describe('capitalize', () => {
  test('capitalizes all caps word', () => {
    expect(capitalize('FRED')).toBe('Fred');
  });

  test('capitalizes all lowercase word', () => {
    expect(capitalize('fred')).toBe('Fred');
  });

  test('empty string remains as such', () => {
    expect(capitalize('')).toBe('');
  });

  test('handles single letter', () => {
    expect(capitalize('f')).toBe('F');
  });

  test('handles string with numbers', () => {
    expect(capitalize('fred123')).toBe('Fred123');
  });

  test('handles string with mixed capitalization', () => {
    expect(capitalize('fREd')).toBe('Fred');
  });

});