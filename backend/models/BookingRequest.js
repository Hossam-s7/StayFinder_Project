// SECOND COLLECTION: requests sent by visitors from booking.html.

const mongoose = require("mongoose");

const bookingRequestSchema = new mongoose.Schema(
  {
    guestName: {
      type: String,
      required: [true, "Name is required."],
      trim: true,
      minlength: [3, "Name must be at least 3 characters."],
      maxlength: [60, "Name must be 60 characters or less."]
    },
    email: {
      type: String,
      required: [true, "Email is required."],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Email must look like name@example.com."]
    },
    // the relationship: every request belongs to one stay
    stayId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Stay",
      required: [true, "Please choose a stay."]
    },
    // copied by the server, so the request is still readable if the stay is deleted later
    stayName: { type: String, required: true },
    checkIn: { type: Date, required: [true, "Check-in date is required."] },
    checkOut: {
      type: Date,
      required: [true, "Check-out date is required."],
      validate: {
        validator: function (value) {
          return !this.checkIn || value > this.checkIn;
        },
        message: "Check-out must be after check-in."
      }
    },
    guests: {
      type: Number,
      required: [true, "Number of guests is required."],
      min: [1, "At least 1 guest."],
      max: [10, "10 guests at most."],
      validate: { validator: Number.isInteger, message: "Guests must be a whole number." }
    },
    message: { type: String, trim: true, default: "", maxlength: [500, "Message must be 500 characters or less."] },
    status: { type: String, enum: ["pending", "confirmed", "declined"], default: "pending" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("BookingRequest", bookingRequestSchema);
