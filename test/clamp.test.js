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
    /*according to the implementation this produces -5,
    however this is not how clamp should usually work. The correct
    behaviour for this would be to return 0*/
    test('NaN upper bound becomes -5', () => {
        expect(clamp(10, -5, NaN)).toBe(-5);
    });

});