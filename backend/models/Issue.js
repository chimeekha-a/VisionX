const mongoose = require('mongoose');

const IssueSchema = new mongoose.Schema({
  description: {
    type: String,
    required: [true, 'Please provide a description'],
    trim: true
  },
  type: {
    type: String,
    required: [true, 'Please specify the issue type'],
    enum: ['Pothole', 'Streetlight Outage', 'Water Leakage', 'Garbage Collection', 'Other'],
    default: 'Pothole'
  },
  address: {
    type: String,
    required: [true, 'Address is required'],
    trim: true
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Completed', 'Rejected'],
    default: 'Pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Issue', IssueSchema);