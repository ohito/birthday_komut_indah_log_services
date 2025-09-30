const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Rsvp = sequelize.define('Rsvp', {
  name: { type: DataTypes.STRING, allowNull: false },
  phone: { type: DataTypes.STRING },
  attendance: { type: DataTypes.ENUM('yes', 'no'), allowNull: false },
  guests: { type: DataTypes.INTEGER, defaultValue: 1 },
  message: { type: DataTypes.TEXT },
  to_param: { type: DataTypes.STRING },
  event: { type: DataTypes.STRING, defaultValue: 'birthday' }
}, {
  tableName: 'rsvps',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

module.exports = Rsvp;
