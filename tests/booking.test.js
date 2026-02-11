const { canUserBook } = require("../src/booking");

describe("canUserBook", () => {
    test("tagastab false kui workshop on täis", () => {
        expect(canUserBook(10, 10, false)).toEqual({ allowed: false, reason: "Workshop is full" });
    });

    test("tagastab false kui kasutaja on juba broneeringu teinud", () => {
        expect(canUserBook(10, 5, true)).toEqual({ allowed: false, reason: "Already booked" });
    });

    test("tagastab true kui kohti on ja kasutaja pole broneeringut teinud", () => {
        expect(canUserBook(10, 5, false)).toEqual({ allowed: true });
    });
    
});