const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  time:        { type: String },
  activity:    { type: String, required: true },
  location:    { type: String },
  description: { type: String },
  tips:        { type: String },
}, { _id: false });

const daySchema = new mongoose.Schema({
  day:        { type: Number, required: true },
  title:      { type: String },
  activities: [activitySchema],
}, { _id: false });

const itinerarySchema = new mongoose.Schema(
  {
    tripId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Trip',
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    destination: { type: String, required: true },
    budget:      { type: String },
    travelStyle: { type: String },
    interests:   [String],
    days:        [daySchema],
    summary:     { type: String },
    tips:        [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Itinerary', itinerarySchema);