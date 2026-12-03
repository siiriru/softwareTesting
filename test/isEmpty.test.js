import isEmpty from '../assignment/src/isEmpty.js';

describe('isEmpty', () => {
    test('null returns true', () => {
        expect(isEmpty(null)).toBe(true);
    });
    test('boolean value returns true', () => {
        expect(isEmpty(true)).toBe(true);
    });
    test('array returns false', () => {
        expect(isEmpty([1, 2, 3])).toBe(false);
    });
    test('non-empty string returns false', () => {
        expect(isEmpty('abc')).toBe(false);
    });
    test('non-empty object returns false', () => {
        expect(isEmpty({ 'a': 1 })).toBe(false);
    });
    test('object with multiple properties returns false', () => {
        expect(isEmpty({ a: 1, b: 2 })).toBe(false);
    });
    test('empty string returns true', () => {
        expect(isEmpty('')).toBe(true);
    });
    test('empty array returns true', () => {
        expect(isEmpty([])).toBe(true);
    });
    test('empty object returns true', () => {
        expect(isEmpty({})).toBe(true);
    });
    test('string containing only one space returns false', () => {
        expect(isEmpty(' ')).toBe(false);
    });
    test('number returns true', () => {
        expect(isEmpty(123)).toBe(true);
    });
    test('undefined returns true', () => {
        expect(isEmpty(undefined)).toBe(true);
    });
    test('prototype object returns true when empty', () => {
        expect(isEmpty(Object.prototype)).toBe(true);
    });
    test('empty Map returns true', () => {
        expect(isEmpty(new Map())).toBe(true);
    });
    test('non-empty Map returns false', () => {
        expect(isEmpty(new Map([['a', 1]]) )).toBe(false);
    });
    test('empty Set returns true', () => {
        expect(isEmpty(new Set())).toBe(true);
    });
    test('non-empty Set returns false', () => {
        expect(isEmpty(new Set([1]))).toBe(false);
    });
});