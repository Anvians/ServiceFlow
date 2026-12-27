import { Booking, BOOKING_STATUSES } from '../models/Booking.js';
import { User } from '../models/User.js';
import { contains } from '../utils/regex.js';

export const dashboard = async () => {
  const [grouped, customers, recent] = await Promise.all([
    Booking.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    User.countDocuments({ role: 'customer' }),
    Booking.find().populate('customer', 'name').sort({ createdAt: -1 }).limit(5).lean(),
  ]);
  const byStatus = Object.fromEntries(BOOKING_STATUSES.map((s) => [s, 0]));
  grouped.forEach(({ _id, count }) => (byStatus[_id] = count));
  const total = grouped.reduce((sum, g) => sum + g.count, 0);
  return { total, byStatus, customers, recent };
};

export const listCustomers = async ({ page, limit, q }) => {
  const filter = { role: 'customer' };
  if (q) filter.$or = [{ name: contains(q) }, { email: contains(q) }];
  const [users, total] = await Promise.all([
    User.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    User.countDocuments(filter),
  ]);
  const counts = await Booking.aggregate([
    { $match: { customer: { $in: users.map((u) => u._id) } } },
    { $group: { _id: '$customer', count: { $sum: 1 } } },
  ]);
  const countFor = new Map(counts.map((c) => [String(c._id), c.count]));
  // Pick fields explicitly, so nothing sensitive can leak from the user record.
  const items = users.map(({ _id, name, email, phone, createdAt }) => ({
    _id,
    name,
    email,
    phone,
    createdAt,
    bookings: countFor.get(String(_id)) ?? 0,
  }));
  return { items, page, total, pages: Math.ceil(total / limit) };
};
