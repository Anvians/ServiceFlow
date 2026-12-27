import * as bookings from '../services/booking.service.js';
import { bookingQuerySchema, statusSchema } from '../validators/admin.validator.js';
import { createBookingSchema, pageSchema } from '../validators/booking.validator.js';

export const create = async (req, res) => {
  const input = createBookingSchema.parse(req.body);
  res.status(201).json({ booking: await bookings.createBooking(req.user, input) });
};

export const mine = async (req, res) => {
  res.json(await bookings.listMine(req.user, pageSchema.parse(req.query)));
};

export const getOne = async (req, res) => {
  res.json({ booking: await bookings.getBooking(req.user, req.params.id) });
};

export const cancel = async (req, res) => {
  res.json({ booking: await bookings.cancelBooking(req.user, req.params.id) });
};

export const all = async (req, res) => {
  res.json(await bookings.listAll(bookingQuerySchema.parse(req.query)));
};

export const setStatus = async (req, res) => {
  const { status } = statusSchema.parse(req.body);
  res.json({ booking: await bookings.updateStatus(req.user, req.params.id, status) });
};
