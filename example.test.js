const { greet } = require('./example');

describe('Greet function', () => {
    test('should return greeting in Spanish', () => {
        expect(greet('Juan')).toBe('Hola, Juan!');
    });
});
