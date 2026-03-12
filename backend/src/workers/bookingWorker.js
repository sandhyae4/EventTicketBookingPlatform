import Booking from '../models/Booking.js';
import Event from '../models/Event.js';

// Release locked seats after timeout
export const releaseStaleLocks = async () => {
  try {
    const lockTimeout = 10 * 60 * 1000; // 10 minutes
    const cutoffTime = new Date(Date.now() - lockTimeout);

    const events = await Event.find({
      'seats.status': 'locked',
      'seats.lockedAt': { $lt: cutoffTime }
    });

    for (const event of events) {
      let updated = false;
      
      event.seats.forEach(seat => {
        if (seat.status === 'locked' && seat.lockedAt < cutoffTime) {
          seat.status = 'available';
          seat.lockedBy = undefined;
          seat.lockedAt = undefined;
          event.availableSeats++;
          updated = true;
        }
      });

      if (updated) {
        await event.save();
        console.log(`Released stale locks for event: ${event.title}`);
      }
    }
  } catch (error) {
    console.error('Error releasing stale locks:', error);
  }
};

// Cancel pending bookings after timeout
export const cancelPendingBookings = async () => {
  try {
    const bookingTimeout = 15 * 60 * 1000; // 15 minutes
    const cutoffTime = new Date(Date.now() - bookingTimeout);

    const pendingBookings = await Booking.find({
      status: 'pending',
      createdAt: { $lt: cutoffTime }
    });

    for (const booking of pendingBookings) {
      booking.status = 'cancelled';
      await booking.save();
      console.log(`Cancelled pending booking: ${booking.bookingReference}`);
    }
  } catch (error) {
    console.error('Error cancelling pending bookings:', error);
  }
};

// Run workers periodically
export const startWorkers = () => {
  setInterval(releaseStaleLocks, 5 * 60 * 1000); // Every 5 minutes
  setInterval(cancelPendingBookings, 5 * 60 * 1000); // Every 5 minutes
  console.log('Background workers started');
};
