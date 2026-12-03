import words from '../assignment/src/words.js';

describe('words', () => {
    test('splits string into array of its words', () => {
        expect(words('fred, barney, & pebbles')).toBe(['fred', 'barney', 'pebbles']);
    });
    test('handles special characters', () => {
        expect(words('fred, barney, & pebbles', /[^, ]+/g)).toBe(['fred', 'barney', '&', 'pebbles']);
    }); 
    test('handles empty string', () => {
        expect(words('')).toBe([]);
    }); 
    test('handles one letter', () => {
        expect(words('F')).toBe(['F']);
    }); 
});