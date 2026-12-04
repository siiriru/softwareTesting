
import get from '../assignment/src/get.js';

describe('get', () => {

    test('gets a property from an object', () => {
        expect(get({ a: 5 }, 'a')).toBe(5);
    });

    test('gets a nested property', () => {
        expect(get({ a: { b: 10 } }, 'a.b')).toBe(10);
    });

    test('gets a property using bracket notation', () => {
        const object = { a: [{ b: 3 }] };
        expect(get(object, 'a[0].b')).toBe(3);
    });

    test('gets a property using an array path', () => {
        const object = { a: [{ b: 3 }] };
        expect(get(object, ['a', '0', 'b'])).toBe(3);
    });

    test('returns default value for a missing property', () => {
        expect(get({ a: 5 }, 'b', 'default')).toBe('default');
    });

    test('returns undefined for a missing property without default', () => {
        expect(get({ a: 5 }, 'b')).toBeUndefined();
    });

    test('returns null when the property value is null', () => {
        expect(get({ a: null }, 'a', 'default')).toBeNull();
    });

    test('returns default value when object is null', () => {
        expect(get(null, 'a', 'default')).toBe('default');
    });

});
