
import get from '../assignment/src/get.js';

describe('get', () => {

    test('gets a simple property from an object', () => {
        const object = { a: 5 };
        expect(get(object, 'a')).toBe(5);
    });

    test('gets a nested property using dot notation', () => {
        const object = { a: { b: { c: 10 } } };
        expect(get(object, 'a.b.c')).toBe(10);
    });

    test('gets a nested property using bracket notation', () => {
        const object = { a: [{ b: { c: 3 } }] };
        expect(get(object, 'a[0].b.c')).toBe(3);
    });

    test('gets a nested property using an array path', () => {
        const object = { a: [{ b: { c: 3 } }] };
        expect(get(object, ['a', '0', 'b', 'c'])).toBe(3);
    });

    test('returns undefined when the property does not exist', () => {
        const object = { a: 5 };
        expect(get(object, 'b')).toBeUndefined();
    });

    test('returns default value when the property does not exist', () => {
        const object = { a: 5 };
        expect(get(object, 'b', 'default')).toBe('default');
    });

    test('returns the actual value when the property exists', () => {
        const object = { a: 0 };
        expect(get(object, 'a', 10)).toBe(0);
    });

    test('returns null when the property value is null', () => {
        const object = { a: null };
        expect(get(object, 'a', 'default')).toBeNull();
    });

    test('returns default value when the object is null', () => {
        expect(get(null, 'a', 'default')).toBe('default');
    });

    test('returns default value when the object is undefined', () => {
        expect(get(undefined, 'a', 'default')).toBe('default');
    });

});
