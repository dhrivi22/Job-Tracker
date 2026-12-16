import { Router } from 'express';
import Application, { STATUSES } from '../models/Application.js';

const router = Router();
const FIELDS = ['company', 'role', 'status', 'deadline', 'notes'];

// Copy only known fields so clients cannot set _id, createdAt, etc.
const pickFields = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

const notFound = (res) => res.status(404).json({ error: 'Application not found' });

router.get('/', async (req, res) => {
  const { status } = req.query;
  if (status && !STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Unknown status' });
  }
  const filter = status ? { status } : {};
  res.json(await Application.find(filter).sort({ createdAt: -1 }));
});

router.post('/', async (req, res) => {
  res.status(201).json(await Application.create(pickFields(req.body)));
});

router.put('/:id', async (req, res) => {
  const updated = await Application.findByIdAndUpdate(req.params.id, pickFields(req.body), {
    new: true,
    runValidators: true,
  });
  if (!updated) return notFound(res);
  res.json(updated);
});

router.delete('/:id', async (req, res) => {
  const deleted = await Application.findByIdAndDelete(req.params.id);
  if (!deleted) return notFound(res);
  res.status(204).end();
});

export default router;
