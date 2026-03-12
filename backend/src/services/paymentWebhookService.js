import mongoose from 'mongoose';
import Payment from '../models/Payment.js';
import Booking from '../models/Booking.js';
import { confirmBooking } from './bookingService.js';

export const handlePaymentWebhook = async (webhookData) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { bookingId, status, transactionId, amount } = webhookData;

    const booking = await Booking.findById(bookingId).session(session);
    if (!booking) {
      throw new Error('Booking not found');
    }

    const payment = await Payment.create([{
      booking: bookingId,
      amount: amount || booking.totalAmount,
      status: status === 'completed' ? 'completed' : 'failed',
      transactionId,
      webhookData
    }], { session });

    if (status === 'completed') {
      await confirmBooking(bookingId, payment[0]._id);
    } else {
      booking.status = 'cancelled';
      await booking.save({ session });
    }

    await session.commitTransaction();
    console.log('Payment webhook processed:', transactionId);
  } catch (error) {
    await session.abortTransaction();
    console.error('Webhook processing error:', error);
    throw error;
  } finally {
    session.endSession();
  }
};
