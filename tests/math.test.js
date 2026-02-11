
const { calculatePrice } = require('../src/math');

test('arvutab hinna koos allahindlusega õigesti', () => {
    expect(calculatePrice(100, 3, 10)).toBe(270);
});

test('viskab vea, kui kogus on alla ühe', () => {
    expect(() => calculatePrice(100, 0, 10)).toThrow("Quantity cannot be less than 1");
});

test('viskab vea, kui allahindlus on vahemikust väljas', () => {
    expect(() => calculatePrice(100, 1, 110)).toThrow("Invalid discount percentage");
});