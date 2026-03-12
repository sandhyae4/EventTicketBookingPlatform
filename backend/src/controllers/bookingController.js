import mongoose from 'mongoose';
import Booking from '../models/Booking.js';
import Event from '../models/Event.js';
import Ticket from '../models/Ticket.js';
import { processBooking } from '../services/bookingService.js';

export const createBooking = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { eventId, seats, idempotencyKey } = req.body;

    // Check idempotency
    if (idempotencyKey) {
      const existingBooking = await Booking.findOne({ idempotencyKey });
      if (existingBooking) {
        return res.json(existingBooking);
      }
    }

    const event = await Event.findById(eventId).session(session);
    if (!event) {
      await session.abortTransaction();
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check seat availability
    const requestedSeats = event.seats.filter(s => seats.includes(s.seatNumber));
    const unavailableSeats = requestedSeats.filter(s => s.status !== 'available');

    if (unavailableSeats.length > 0) {
      await session.abortTransaction();
      return res.status(400).json({ message: 'Some seats are not available', unavailableSeats: unavailableSeats.map(s => s.seatNumber) });
    }

    // Lock seats
    requestedSeats.forEach(seat => {
      seat.status = 'locked';
      seat.lockedBy = req.user.id;
      seat.lockedAt = new Date();
    });

    event.availableSeats -= seats.length;
    await event.save({ session });

    const totalAmount = event.price * seats.length;

    const booking = await Booking.create([{
      event: eventId,
      user: req.user.id,
      seats,
      totalAmount,
      status: 'pending',
      idempotencyKey
    }], { session });

    await session.commitTransaction();

    // Process booking asynchronously
    processBooking(booking[0]._id);

    res.status(201).json(booking[0]);
  } catch (error) {
    await session.abortTransaction();
    res.status(500).json({ message: error.message });
  } finally {
    session.endSession();
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate('event', 'title date venue image')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('event', 'title date venue image price')
      .populate('user', 'name email');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.user._id.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const cancelBooking = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const booking = await Booking.findById(req.params.id).session(session);

    if (!booking) {
      await session.abortTransaction();
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.user.toString() !== req.user.id) {
      await session.abortTransaction();
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (booking.status === 'cancelled') {
      await session.abortTransaction();
      return res.status(400).json({ message: 'Booking already cancelled' });
    }

    const event = await Event.findById(booking.event).session(session);
    
    // Release seats
    booking.seats.forEach(seatNumber => {
      const seat = event.seats.find(s => s.seatNumber === seatNumber);
      if (seat) {
        seat.status = 'available';
        seat.lockedBy = undefined;
        seat.lockedAt = undefined;
      }
    });

    event.availableSeats += booking.seats.length;
    await event.save({ session });

    booking.status = 'cancelled';
    await booking.save({ session });

    // Cancel tickets
    await Ticket.updateMany({ booking: booking._id }, { status: 'cancelled' }, { session });

    await session.commitTransaction();

    res.json({ message: 'Booking cancelled successfully', booking });
  } catch (error) {
    await session.abortTransaction();
    res.status(500).json({ message: error.message });
  } finally {
    session.endSession();
  }
};

export const getMyTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find({ user: req.user.id })
      .populate('event', 'title date venue')
      .populate('booking', 'bookingReference status')
      .sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
