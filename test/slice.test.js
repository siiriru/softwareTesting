import slice from '../assignment/src/slice.js';

describe('slice', () => {

    test('end of array is used when end value omitted', () => {
        expect(slice([1, 2, 3, 4], 2)).toEqual([3, 4]);
    });
    test('returns slice of array form start value to end value', () => {
        expect(slice([1, 2, 3, 4], 2, 4)).toEqual([3, 4]);
    }); 
    test('returns entire array with no start and end values', () => {
        expect(slice([1, 2, 3, 4])).toEqual([1, 2, 3, 4]);
    });
    test('handles negative start indexing', () => {
        expect(slice([1, 2, 3, 4], -2)).toEqual([3, 4]);
    }); 
    test('handles negative end index', () => {
        expect(slice([1, 2, 3, 4], 0, -2)).toEqual([1, 2]);
    }); 
    test('returns empty array when given one', () => {
        expect(slice([], 0, 1)).toEqual([]);
    }); 

});