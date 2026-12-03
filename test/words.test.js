import words from '../assignment/src/words.js';

describe('words', () => {
    test('splits string into array of its words', () => {
        expect(words('fred, barney, & pebbles')).toEqual(['fred', 'barney', 'pebbles']);
    });
    test('handles special characters', () => {
        expect(words('fred, barney, & pebbles', /[^, ]+/g)).toEqual(['fred', 'barney', '&', 'pebbles']);
    }); 
    test('handles empty string', () => {
        expect(words('')).toEqual([]);
    }); 
    test('handles one letter', () => {
        expect(words('F')).toEqual(['F']);
    }); 
});