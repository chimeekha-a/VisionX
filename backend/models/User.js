const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    required: true, 
    enum: ['citizen', 'worker', 'admin'] // Make sure these are lowercase
  }
});

module.exports = mongoose.model('User', UserSchema);