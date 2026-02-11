function canUserBook(capacity, currentBookings, userAlreadyBooked) {
    
    if (currentBookings >= capacity) {
        return {allowed: false, "reason": "Workshop is full"}
    }

    if (userAlreadyBooked) {
        return { allowed: false, reason: "Already booked" };
    }

    return { allowed: true };

}


module.exports = { canUserBook };