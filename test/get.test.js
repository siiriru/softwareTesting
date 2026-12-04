import get from '../assignment/src/get.js';

describe('get — AI-assisted unit tests', () => {
    test('returns the value of an existing property', () => {
        const product = { name: 'Laptop', price: 500 };

        expect(get(product, 'name')).toBe('Laptop');
    });

    test('returns a nested value using a string path', () => {
        const product = {
            details: {
                category: 'electronics'
            }
        };

        expect(get(product, 'details.category'))
            .toBe('electronics');
    });

    test('returns a nested value using an array path', () => {
        const product = {
            details: {
                category: 'electronics'
            }
        };

        expect(get(product, ['details', 'category']))
            .toBe('electronics');
    });

    test('returns a value from an item in a nested array', () => {
        const cart = {
            items: [
                { name: 'Book', price: 15 }
            ]
        };

        expect(get(cart, 'items[0].price')).toBe(15);
    });

    test('returns undefined when the property is missing', () => {
        const product = { name: 'Laptop' };

        expect(get(product, 'price')).toBeUndefined();
    });

    test('returns the default value when the property is missing', () => {
        const product = { name: 'Laptop' };

        expect(get(product, 'price', 0)).toBe(0);
    });

    test('returns the default value for an undefined property', () => {
        const product = { price: undefined };

        expect(get(product, 'price', 25)).toBe(25);
    });

    test('preserves zero instead of returning the default value', () => {
        const product = { price: 0 };

        expect(get(product, 'price', 25)).toBe(0);
    });

    test('preserves false instead of returning the default value', () => {
        const product = { available: false };

        expect(get(product, 'available', true)).toBe(false);
    });

    test('preserves null instead of returning the default value', () => {
        const product = { description: null };

        expect(get(product, 'description', 'Not available'))
            .toBeNull();
    });
});
