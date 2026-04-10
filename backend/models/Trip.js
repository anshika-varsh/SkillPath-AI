const mongoose = require("mongoose");


const tripSchema = new mongoose.Schema({
  budget: Number,
  days: Number,
  interests: [String],   // ✅ array
  travelType: String,
  season: String,
  name: String,
  email: String,
}, { timestamps: true });

module.exports = mongoose.model("Trip", tripSchema);