const mongoose = require("mongoose");

// History Schema
const historySchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  filename: {
    type: String,
    required: true
  },
  predictions: {
    type: Object,
    required: true
  },
  duration: {
    type: Number,
    required: true
  },
  recordingUri: {
    type: String,
    required: false
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false // Make it optional for now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("History", historySchema);

