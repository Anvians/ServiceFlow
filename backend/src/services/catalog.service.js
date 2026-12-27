import mongoose from 'mongoose';
import { Booking } from '../models/Booking.js';
import { Service } from '../models/Service.js';
import { ApiError } from '../utils/ApiError.js';
import { contains } from '../utils/regex.js';

export const listServices = async ({ page, limit, category, q }) => {
  const filter = { isActive: true };
  if (category) filter.category = category;
  if (q) filter.name = contains(q);

  const [items, total] = await Promise.all([
    Service.find(filter)
      .sort({ name: 1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Service.countDocuments(filter),
  ]);
  return { items, page, limit, total, pages: Math.ceil(total / limit) };
};

export const getService = async (idOrSlug) => {
  const key = mongoose.isObjectIdOrHexString(idOrSlug) ? '_id' : 'slug';
  const service = await Service.findOne({ [key]: idOrSlug, isActive: true }).lean();
  if (!service) throw new ApiError(404, 'Service not found');
  return service;
};

const slugify = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const findForAdmin = async (id) => {
  const service = mongoose.isObjectIdOrHexString(id) && (await Service.findById(id));
  if (!service) throw new ApiError(404, 'Service not found');
  return service;
};

export const listAllServices = () => Service.find().sort({ name: 1 }).limit(200).lean();

export const getAnyService = async (id) => findForAdmin(id);

export const createService = (input) =>
  Service.create({ ...input, slug: slugify(input.name) });

// The slug stays the same on edit, so existing links keep working.
export const updateService = async (id, input) => {
  const service = await findForAdmin(id);
  service.set(input);
  return service.save();
};

// Services with history are hidden rather than erased.
export const removeService = async (id) => {
  const service = await findForAdmin(id);
  if (await Booking.exists({ service: service._id })) {
    service.isActive = false;
    await service.save();
    return { deleted: false };
  }
  await service.deleteOne();
  return { deleted: true };
};
