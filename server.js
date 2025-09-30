const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db');
const rsvpRoutes = require('./routes/rsvp');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send('RSVP API running 🚀'));
app.use('/api/rsvp', rsvpRoutes);

const PORT = process.env.PORT || 7000;

sequelize.sync().then(() => {
  console.log('DB connected & synced');
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
