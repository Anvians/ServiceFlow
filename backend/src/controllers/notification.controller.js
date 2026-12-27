import * as notifications from '../services/notification.service.js';

export const list = async (req, res) => {
  res.json(await notifications.listFor(req.user));
};

export const read = async (req, res) => {
  await notifications.markRead(req.user, req.params.id);
  res.status(204).end();
};

export const readAll = async (req, res) => {
  await notifications.markAllRead(req.user);
  res.status(204).end();
};
