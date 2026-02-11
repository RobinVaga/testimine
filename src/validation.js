function validateEmail(email) {
  if (!email) return false;
  return email.includes("@");
}

function parseBookingInput(input) {
    const { workshopId, userId, capacity } = input;

    if (!Number.isInteger(workshopId) || workshopId <= 0) {
        throw new Error("Invalid workshopId: must be a positive integer");
    }

    if (!Number.isInteger(userId) || userId <= 0) {
        throw new Error("Invalid userId: must be a positive integer");
    }

    if (typeof capacity !== 'number' || capacity <= 0) {
        throw new Error("Invalid capacity: must be greater than 0");
    }

    return { workshopId, userId, capacity };
}

function canUserBook(capacity, currentBookings, userAlreadyBooked) {
    if (userAlreadyBooked) {
        return { allowed: false, reason: "Already booked" };
    }

    if (currentBookings >= capacity) {
        return { allowed: false, reason: "Workshop is full" };
    }

    return { allowed: true };
}
module.exports = { parseBookingInput, canUserBook, validateEmail };