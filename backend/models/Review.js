// Small extra collection: the guest reviews of the landing page slider.
// It exists so that no review is hard-coded in the front-end.

const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  guestName: { type: String, required: true, trim: true },
  photo: { type: String, required: true },
  reviewsCount: { type: Number, required: true, min: 1 },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true, maxlength: 110 }, // two lines in the design
  monthsAgo: { type: Number, required: true, min: 1 },
  order: { type: Number, required: true }
});

module.exports = mongoose.model("Review", reviewSchema);
