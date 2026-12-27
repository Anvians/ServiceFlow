import mongoose from 'mongoose';
import { Notification } from '../models/Notification.js';
import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';

// A booking is already saved by now, so a failed notification must not fail the request.
const send = async (recipients, booking, message) => {
  try {
    const ids = await recipients();
    await Notification.insertMany(
      ids.map((recipient) => ({ recipient, booking: booking._id, message })),
    );
  } catch (error) {
    console.error(`Notification not saved: ${error.message}`);
  }
};

const adminIds = async () => {
  const admins = await User.find({ role: 'admin' }).select('_id').lean();
  return admins.map((a) => a._id);
};

const when = (b) => `${b.serviceName} on ${b.preferredDate} at ${b.preferredTime}`;

export const bookingRequested = (booking, customer) =>
  send(adminIds, booking, `New request from ${customer.name}: ${when(booking)}`);

export const bookingCancelledByCustomer = (booking, customer) =>
  send(adminIds, booking, `${customer.name} cancelled ${when(booking)}`);

export const statusChanged = (booking) =>
  send(
    async () => [booking.customer],
    booking,
    `Your booking for ${when(booking)} is now ${booking.status}`,
  );

// Every query is limited to the logged-in user.
export const listFor = async (user) => {
  const [items, unread] = await Promise.all([
    Notification.find({ recipient: user._id }).sort({ createdAt: -1 }).limit(30).lean(),
    Notification.countDocuments({ recipient: user._id, read: false }),
  ]);
  return { items, unread };
};

export const markRead = async (user, id) => {
  const found =
    mongoose.isObjectIdOrHexString(id) &&
    (await Notification.findOneAndUpdate(
      { _id: id, recipient: user._id },
      { read: true },
    ).lean());
  if (!found) throw new ApiError(404, 'Notification not found');
};

export const markAllRead = (user) =>
  Notification.updateMany({ recipient: user._id, read: false }, { read: true });
