import capitalize from '../assignment/src/capitalize.js';

test('all caps should return capitalized first letter only', () => {
  expect(capitalize('FRED')).toBe('Fred');
});