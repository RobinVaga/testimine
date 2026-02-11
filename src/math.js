

function calculatePrice(basePrice, quantity, discountPercent) {
    if (quantity < 1) {
        throw new Error("Quantity cannot be less than 1");
    }
    if (discountPercent > 100 || discountPercent < 0) {
        throw new Error("Invalid discount percentage");
    }
    const totalPrice = basePrice * quantity;
    const discountAmount = totalPrice * (discountPercent / 100);

    return totalPrice - discountAmount;
}

module.exports = { calculatePrice };