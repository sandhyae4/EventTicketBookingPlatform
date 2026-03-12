import express from 'express';
import { createBooking, getMyBookings, getBooking, cancelBooking, getMyTickets } from '../controllers/bookingController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, createBooking);
router.get('/my-bookings', protect, getMyBookings);
router.get('/my-tickets', protect, getMyTickets);
router.get('/:id', protect, getBooking);
router.post('/:id/cancel', protect, cancelBooking);

export default router;
