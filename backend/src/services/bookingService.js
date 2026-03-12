import Booking from '../models/Booking.js';
import Event from '../models/Event.js';
import Ticket from '../models/Ticket.js';
import User from '../models/User.js';
import { sendBookingConfirmation } from './emailService.js';

export const processBooking = async (bookingId) => {
  try {
    const booking = await Booking.findById(bookingId).populate('event user');
    
    if (!booking) {
      console.error('Booking not found:', bookingId);
      return;
    }

    // Simulate payment processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // In real scenario, this would be triggered by payment webhook
    console.log('Processing booking:', booking.bookingReference);
  } catch (error) {
    console.error('Booking processing error:', error);
  }
};

export const confirmBooking = async (bookingId, paymentId) => {
  try {
    const booking = await Booking.findById(bookingId).populate('event user');
    
    if (!booking) {
      throw new Error('Booking not found');
    }

    booking.status = 'confirmed';
    booking.paymentId = paymentId;
    await booking.save();

    // Update seats to booked
    const event = await Event.findById(booking.event._id);
    booking.seats.forEach(seatNumber => {
      const seat = event.seats.find(s => s.seatNumber === seatNumber);
      if (seat) {
        seat.status = 'booked';
        seat.lockedBy = undefined;
        seat.lockedAt = undefined;
      }
    });
    await event.save();

    // Create tickets
    const tickets = booking.seats.map(seatNumber => ({
      booking: booking._id,
      event: booking.event._id,
      user: booking.user._id,
      seatNumber
    }));

    await Ticket.insertMany(tickets);

    // Send confirmation email
    await sendBookingConfirmation(booking.user.email, booking);

    return booking;
  } catch (error) {
    console.error('Booking confirmation error:', error);
    throw error;
  }
};
