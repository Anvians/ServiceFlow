import * as adminService from '../services/admin.service.js';
import * as catalog from '../services/catalog.service.js';
import { customerQuerySchema } from '../validators/admin.validator.js';

export const dashboard = async (req, res) => {
  res.json(await adminService.dashboard());
};

export const customers = async (req, res) => {
  res.json(await adminService.listCustomers(customerQuerySchema.parse(req.query)));
};

export const services = async (req, res) => {
  res.json({ items: await catalog.listAllServices() });
};

export const service = async (req, res) => {
  res.json({ service: await catalog.getAnyService(req.params.id) });
};
