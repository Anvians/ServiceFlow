import * as catalog from '../services/catalog.service.js';
import { serviceSchema } from '../validators/admin.validator.js';
import { listServicesSchema } from '../validators/service.validator.js';

// Express 5 forwards rejected promises to the error handler.
export const list = async (req, res) => {
  res.json(await catalog.listServices(listServicesSchema.parse(req.query)));
};

export const getOne = async (req, res) => {
  res.json({ service: await catalog.getService(req.params.id) });
};

export const create = async (req, res) => {
  const service = await catalog.createService(serviceSchema.parse(req.body));
  res.status(201).json({ service });
};

export const update = async (req, res) => {
  const input = serviceSchema.parse(req.body);
  res.json({ service: await catalog.updateService(req.params.id, input) });
};

export const remove = async (req, res) => {
  res.json(await catalog.removeService(req.params.id));
};
