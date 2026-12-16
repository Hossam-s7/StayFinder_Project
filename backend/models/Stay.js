// MAIN COLLECTION: the accommodation the website shows.

const mongoose = require("mongoose");

const CATEGORIES = ["Hotel", "Resort", "Villa", "Apartment", "Guesthouse"];

const staySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required."],
      trim: true,
      minlength: [3, "Name must be at least 3 characters."],
      maxlength: [60, "Name must be 60 characters or less."]
    },
    location: {
      type: String,
      required: [true, "Location is required."],
      trim: true,
      maxlength: [60, "Location must be 60 characters or less."]
    },
    category: {
      type: String,
      required: [true, "Category is required."],
      enum: { values: CATEGORIES, message: "Category must be one of: " + CATEGORIES.join(", ") + "." }
    },
    pricePerNight: {
      type: Number,
      required: [true, "Price per night is required."],
      min: [1, "Price per night must be at least 1."],
      max: [100000, "Price per night must be 100000 or less."]
    },
    rating: {
      type: Number,
      default: 0, // 0 = not rated yet
      min: [0, "Rating must be between 0 and 5."],
      max: [5, "Rating must be between 0 and 5."]
    },
    description: {
      type: String,
      required: [true, "Description is required."],
      trim: true,
      minlength: [20, "Description must be at least 20 characters."],
      maxlength: [800, "Description must be 800 characters or less."]
    },
    // a file inside frontend/assets, or a full https:// link
    imageUrl: { type: String, trim: true, default: "assets/images/no-photo.svg" },
    amenities: { type: [String], default: [] },
    // featured stays appear on the landing page
    featured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Stay", staySchema);
