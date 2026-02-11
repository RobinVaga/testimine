const { validateEmail } = require("../src/validation");

describe("validateEmail", () => {
  test("kehtiv email tagastab true", () => {
    expect(validateEmail("test@example.com")).toBe(true);
  });

  test("email ilma @-märgita tagastab false", () => {
    expect(validateEmail("testexample.com")).toBe(false);
  });

  test("tühi string tagastab false", () => {
    expect(validateEmail("")).toBe(false);
  });

  test("null tagastab false", () => {
    expect(validateEmail(null)).toBe(false);
  });
});

const { parseBookingInput, canUserBook } = require('../src/validation');

describe('Validation Logic Tests', () => {

    describe('parseBookingInput', () => {
        test('aktsepteerib korrektset sisendit', () => {
            const input = { workshopId: 10, userId: 5, capacity: 20 };
            expect(parseBookingInput(input)).toEqual(input);
        });

        test('viskab vea mittesobilike tüüpide puhul (null, string, undefined)', () => {
            expect(() => parseBookingInput({ workshopId: "1", userId: 5, capacity: 20 })).toThrow();
            expect(() => parseBookingInput({ workshopId: 1, userId: null, capacity: 20 })).toThrow();
            expect(() => parseBookingInput({ workshopId: 1, userId: 5, capacity: undefined })).toThrow();
        });

        test('ei luba negatiivseid arve', () => {
            expect(() => parseBookingInput({ workshopId: -1, userId: 5, capacity: 20 })).toThrow();
        });
    });

    describe('canUserBook', () => {
        test('tagastab allowed: true, kui kohti on ja kasutaja pole broneerinud', () => {
            expect(canUserBook(10, 5, false)).toEqual({ allowed: true });
        });

        test('keelab broneeringu, kui töökoda on täis', () => {
            expect(canUserBook(10, 10, false)).toEqual({ allowed: false, reason: "Workshop is full" });
        });

        test('keelab broneeringu, kui kasutaja on juba nimekirjas', () => {
            expect(canUserBook(10, 5, true)).toEqual({ allowed: false, reason: "Already booked" });
        });
    });

});