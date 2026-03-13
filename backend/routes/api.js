import express from 'express';
import { readDB, writeDB } from '../utils/db.js';
import crypto from 'crypto';

const router = express.Router();

const generateId = (prefix) => `${prefix}_${crypto.randomBytes(4).toString('hex')}`;

const getEntity = async (entityName, req, res) => {
  const db = await readDB();
  res.json(db[entityName] || []);
};

const createEntity = async (entityName, prefix, req, res) => {
  const db = await readDB();
  const newItem = { id: generateId(prefix), createdAt: new Date().toISOString(), ...req.body };
  if (!db[entityName]) db[entityName] = [];
  db[entityName].push(newItem);
  await writeDB(db);
  res.status(201).json(newItem);
};

const updateEntity = async (entityName, req, res) => {
  const db = await readDB();
  const { id } = req.params;
  const index = db[entityName].findIndex(item => item.id === id);
  if (index === -1) return res.status(404).json({ error: 'Not found' });
  
  db[entityName][index] = { ...db[entityName][index], ...req.body, updatedAt: new Date().toISOString() };
  await writeDB(db);
  res.json(db[entityName][index]);
};

const deleteEntity = async (entityName, req, res) => {
  const db = await readDB();
  const { id } = req.params;
  const index = db[entityName].findIndex(item => item.id === id);
  if (index === -1) return res.status(404).json({ error: 'Not found' });

  db[entityName].splice(index, 1);
  await writeDB(db);
  res.status(204).send();
};

// Customers
router.get('/customers', (req, res) => getEntity('customers', req, res));
router.post('/customers', (req, res) => createEntity('customers', 'cust', req, res));
router.put('/customers/:id', (req, res) => updateEntity('customers', req, res));
router.delete('/customers/:id', (req, res) => deleteEntity('customers', req, res));

// Tasks
router.get('/tasks', (req, res) => getEntity('tasks', req, res));
router.post('/tasks', (req, res) => createEntity('tasks', 'task', req, res));
router.put('/tasks/:id', (req, res) => updateEntity('tasks', req, res));
router.delete('/tasks/:id', (req, res) => deleteEntity('tasks', req, res));

// Deals
router.get('/deals', (req, res) => getEntity('deals', req, res));
router.post('/deals', (req, res) => createEntity('deals', 'deal', req, res));
router.put('/deals/:id', (req, res) => updateEntity('deals', req, res));
router.delete('/deals/:id', (req, res) => deleteEntity('deals', req, res));

// Payments
router.get('/payments', (req, res) => getEntity('payments', req, res));
router.post('/payments', (req, res) => createEntity('payments', 'pay', req, res));
router.put('/payments/:id', (req, res) => updateEntity('payments', req, res));
router.delete('/payments/:id', (req, res) => deleteEntity('payments', req, res));

// Events
router.get('/events', (req, res) => getEntity('events', req, res));
router.post('/events', (req, res) => createEntity('events', 'evt', req, res));
router.put('/events/:id', (req, res) => updateEntity('events', req, res));
router.delete('/events/:id', (req, res) => deleteEntity('events', req, res));

// Services
router.get('/services', (req, res) => getEntity('services', req, res));
router.post('/services', (req, res) => createEntity('services', 'srv', req, res));
router.put('/services/:id', (req, res) => updateEntity('services', req, res));
router.delete('/services/:id', (req, res) => deleteEntity('services', req, res));

export default router;
