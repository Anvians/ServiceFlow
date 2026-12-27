import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
    message: { type: String, required: true, maxlength: 300 },
    read: { type: Boolean, default: false },
  },
  { timestamps: true },
);

notificationSchema.index({ recipient: 1, createdAt: -1 });
notificationSchema.index({ recipient: 1, read: 1 });
// MongoDB deletes notifications after 90 days, which suits a free database tier.
notificationSchema.index({ createdAt: 1 }, { expireAfterSeconds: 90 * 86_400 });

export const Notification = mongoose.model('Notification', notificationSchema);
