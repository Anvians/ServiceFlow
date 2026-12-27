import mongoose from 'mongoose';
import { PHONE_PATTERN } from './User.js';

export const BOOKING_STATUSES = [
  'pending',
  'confirmed',
  'rejected',
  'completed',
  'cancelled',
];

// Rejects impossible dates such as 2027-02-30.
const isCalendarDate = (value) => {
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

const bookingSchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    service: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
    // Snapshot, so later edits to a service do not rewrite history.
    serviceName: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    // Local wall-clock values stored as text, so time zones cannot shift the day.
    preferredDate: {
      type: String,
      required: true,
      match: /^\d{4}-\d{2}-\d{2}$/,
      validate: { validator: isCalendarDate, message: 'Invalid date' },
    },
    preferredTime: { type: String, required: true, match: /^([01]\d|2[0-3]):[0-5]\d$/ },
    address: { type: String, required: true, trim: true, minlength: 10, maxlength: 300 },
    phone: { type: String, required: true, trim: true, match: PHONE_PATTERN },
    notes: { type: String, trim: true, maxlength: 500, default: '' },
    status: { type: String, enum: BOOKING_STATUSES, default: 'pending' },
  },
  { timestamps: true },
);

bookingSchema.index({ customer: 1, createdAt: -1 });
bookingSchema.index({ status: 1, createdAt: -1 });
// One open request per customer, service and slot. Cancelled ones do not block.
bookingSchema.index(
  { customer: 1, service: 1, preferredDate: 1, preferredTime: 1 },
  {
    unique: true,
    partialFilterExpression: { status: { $in: ['pending', 'confirmed'] } },
  },
);

export const Booking = mongoose.model('Booking', bookingSchema);
