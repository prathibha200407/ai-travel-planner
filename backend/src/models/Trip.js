const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema(
  {
    destination: {
      type: String,
      required: true,
    },

    days: {
      type: Number,
      required: true,
    },

    budgetType: {
      type: String,
      enum: ["Low", "Medium", "High"],
      required: true,
    },

    interests: {
      type: [String],
      required: true,
    },

    itinerary: {
      type: Array,
      default: [],
    },

    estimatedBudget: {
      type: Object,
      default: {},
    },

    hotels: {
      type: Array,
      default: [],
    },

    userId: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Trip", tripSchema);