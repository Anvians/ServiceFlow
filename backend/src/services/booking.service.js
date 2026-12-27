import mongoose from 'mongoose';
import { businessToday, canCancel, rules, slotStart } from '../config/booking.js';
import { Booking } from '../models/Booking.js';
import { Service } from '../models/Service.js';
import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { contains } from '../utils/regex.js';
import * as notify from './notification.service.js';

const view = (booking, now) => ({ ...booking, canCancel: canCancel(booking, now) });

const assertBookable = (date, time, now) => {
  const start = slotStart(date, time);
  if (start <= now) throw new ApiError(400, 'Choose a time in the future');
  if (start - now > rules.maxDaysAhead * 86_400_000)
    throw new ApiError(400, `Choose a date within ${rules.maxDaysAhead} days`);
  if (rules.closedWeekdays.includes(new Date(`${date}T00:00:00Z`).getUTCDay()))
    throw new ApiError(400, 'We are closed on Sundays');
};

export const createBooking = async (user, input, now = new Date()) => {
  const { serviceId, ...details } = input;
  assertBookable(details.preferredDate, details.preferredTime, now);
  const service = await Service.findOne({ _id: serviceId, isActive: true }).lean();
  if (!service) throw new ApiError(404, 'This service is not available');

  // Stops one account filling the calendar with requests.
  const open = await Booking.countDocuments({
    customer: user._id,
    status: { $in: ['pending', 'confirmed'] },
    preferredDate: { $gte: businessToday(now) },
  });
  if (open >= rules.maxOpenPerCustomer)
    throw new ApiError(429, 'You have too many open bookings. Cancel one first');

  try {
    const booking = await Booking.create({
      ...details,
      customer: user._id,
      service: service._id,
      serviceName: service.name,
      price: service.price,
    });
    await notify.bookingRequested(booking.toObject(), user);
    return view(booking.toObject(), now);
  } catch (error) {
    if (error.code === 11000)
      throw new ApiError(409, 'You already have a request for this service and time');
    throw error;
  }
};

export const listMine = async (user, { page, limit }, now = new Date()) => {
  const filter = { customer: user._id };
  const [items, total] = await Promise.all([
    Booking.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Booking.countDocuments(filter),
  ]);
  return {
    items: items.map((b) => view(b, now)),
    page,
    total,
    pages: Math.ceil(total / limit),
  };
};

// Customers are limited to their own records. Others get 404, not a hint that it exists.
const findVisible = async (user, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) throw new ApiError(404, 'Booking not found');
  const filter = { _id: id };
  if (user.role !== 'admin') filter.customer = user._id;
  const booking = await Booking.findOne(filter).lean();
  if (!booking) throw new ApiError(404, 'Booking not found');
  return booking;
};

export const getBooking = async (user, id, now = new Date()) => {
  const booking = await findVisible(user, id);
  if (user.role !== 'admin') return view(booking, now);
  const customer = await User.findById(booking.customer);
  return view({ ...booking, customer: customer?.toJSON?.() ?? null }, now);
};

export const cancelBooking = async (user, id, now = new Date()) => {
  const booking = await findVisible(user, id);
  if (!canCancel(booking, now))
    throw new ApiError(409, 'This booking can no longer be cancelled');

  // Matching on the old status stops this overwriting a simultaneous change.
  const updated = await Booking.findOneAndUpdate(
    { _id: booking._id, status: booking.status },
    { status: 'cancelled' },
    { returnDocument: 'after' },
  ).lean();
  if (!updated) throw new ApiError(409, 'This booking changed. Refresh and try again');
  await notify.bookingCancelledByCustomer(updated, user);
  return view(updated, now);
};

// Which status an admin may move each booking to. Other states are final.
export const transitions = {
  pending: ['confirmed', 'rejected'],
  confirmed: ['completed', 'cancelled'],
};

export const listAll = async ({ page, limit, status, q }) => {
  const filter = {};
  if (status) filter.status = status;
  if (q) {
    const text = contains(q);
    const people = await User.find({ $or: [{ name: text }, { email: text }] })
      .select('_id')
      .limit(100)
      .lean();
    filter.$or = [
      { serviceName: text },
      { address: text },
      { phone: text },
      { customer: { $in: people.map((p) => p._id) } },
    ];
  }
  const [items, total] = await Promise.all([
    Booking.find(filter)
      .populate('customer', 'name email')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Booking.countDocuments(filter),
  ]);
  return { items, page, total, pages: Math.ceil(total / limit) };
};

export const updateStatus = async (admin, id, status) => {
  const booking = await findVisible(admin, id);
  if (!transitions[booking.status]?.includes(status))
    throw new ApiError(409, `A ${booking.status} booking cannot be marked ${status}`);
  const updated = await Booking.findOneAndUpdate(
    { _id: booking._id, status: booking.status },
    { status },
    { returnDocument: 'after' },
  ).lean();
  if (!updated) throw new ApiError(409, 'This booking changed. Refresh and try again');
  await notify.statusChanged(updated);
  return updated;
};
