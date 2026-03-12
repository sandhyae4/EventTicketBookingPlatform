import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema({
  booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  seatNumber: { type: String, required: true },
  ticketCode: { type: String, unique: true },
  status: { type: String, enum: ['valid', 'used', 'cancelled'], default: 'valid' }
}, { timestamps: true });

ticketSchema.pre('save', function(next) {
  if (this.isNew && !this.ticketCode) {
    this.ticketCode = `TK${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  }
  next();
});

export default mongoose.model('Ticket', ticketSchema);
