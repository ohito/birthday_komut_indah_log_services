const express = require('express');
const router = express.Router();
const Rsvp = require('../models/rsvp');

// POST /api/rsvp
router.post('/', async (req, res) => {
  try {
    const { name, phone, attendance, guests, message, to_param, event } = req.body;
    if (!name || !attendance) {
      return res.status(400).json({ error: 'Name & attendance are required' });
    }
    const rsvp = await Rsvp.create({ name, phone, attendance, guests, message, to_param, event });
    res.json({ success: true, data: rsvp });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /api/rsvp
router.get('/', async (req, res) => {
  try {
    const list = await Rsvp.findAll({ order: [['created_at','DESC']] });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /api/rsvp/:id
router.get('/:id', async (req, res) => {
  try {
    const rsvp = await Rsvp.findByPk(req.params.id);
    if (!rsvp) return res.status(404).json({ error: 'Not Found' });
    res.json(rsvp);
  } catch (err) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
