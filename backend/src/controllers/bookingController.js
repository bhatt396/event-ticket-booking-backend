let bookings = [];
let bookingId = 1;

export const createBooking = (req, res) => {
  const { eventId, userId } = req.body;

  const newBooking = {
    id: bookingId++,
    eventId,
    userId,
    status: "confirmed",
  };

  bookings.push(newBooking);

  res.status(201).json({ message: "Booking successful", booking: newBooking });
};

export const getBookings = (req, res) => {
  res.json(bookings);
};

export const cancelBooking = (req, res) => {
  bookings = bookings.filter((b) => b.id != req.params.id);
  res.json({ message: "Booking cancelled" });
};
