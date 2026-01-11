const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  name: String,
  phone: String,
  email: String,
  subject: String,
  message: String
}, { timestamps: true });

module.exports = mongoose.model('contact', contactSchema);
