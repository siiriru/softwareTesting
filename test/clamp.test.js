import clamp from '../assignment/src/clamp.js';

describe('clamp', () => {
    test('number below lower bound returns lower bound', () => {
        expect(clamp(-10, -5, 5)).toBe(-5);
    });
    test('number above upped bound returns lower bound', () => {
        expect(clamp(10, -5, 5)).toBe(-5);
    });
    test('number between returns upper bound', () => {
        expect(clamp(10, -5, 5)).toBe(-5);
    });
    test('NaN lower bound becomes 0', () => {
        expect(clamp(10, NaN, 5)).toBe(0);
    });
    test('NaN upper bound becomes 0', () => {
        expect(clamp(10, -5, NaN)).toBe(0);
    });

});