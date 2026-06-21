const Trip = require("../models/Trip");
const { generateItinerary } = require("../services/aiService");

const createTrip = async (req, res) => {
  try {
    console.log("Trip API Called");
    console.log(req.body);

    const { destination, days, budgetType, interests } = req.body;

    console.log("Calling Gemini...");

    const aiResult = await generateItinerary(
      destination,
      days,
      budgetType,
      interests
    );

    console.log("Gemini Response:");
    console.log(JSON.stringify(aiResult, null, 2));

    const trip = await Trip.create({
      destination,
      days,
      budgetType,
      interests,
      itinerary: aiResult.itinerary || [],
      estimatedBudget:
        aiResult.estimated_budget ||
        aiResult.estimated_budget_per_person ||
        aiResult.estimated_budget_jpy ||
        {},
      hotels:
        aiResult.hotel_recommendations ||
        aiResult.hotels ||
        [],
      userId: req.user.userId,
    });

    res.status(201).json({
      success: true,
      message: "Trip generated successfully",
      result: aiResult,
      savedTripId: trip._id,
    });
  } catch (error) {
    console.error("Trip Generation Error:");
    console.error(error);

res.status(500).json({
  success: false,
  message:
    error.status === 429
      ? "Gemini API quota exceeded. Please try again later."
      : error.message,
});
  }
};

const getTrips = async (req, res) => {
  try {
    const trips = await Trip.find({
  userId: req.user.userId,
}).sort({
  createdAt: -1,
});

    res.status(200).json({
      success: true,
      trips,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.userId,
    });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Trip deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};




const updateTrip = async (req, res) => {
  try {
    const trip = await Trip.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.userId,
      },
      req.body,
      {
        new: true,
      }
    );

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    res.status(200).json({
      success: true,
      trip,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createTrip,
  getTrips,
  deleteTrip,
  updateTrip,
};