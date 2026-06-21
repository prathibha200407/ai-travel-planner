const express = require("express");

const {
  createTrip,
  getTrips,
  deleteTrip,
  updateTrip,
} = require("../controllers/tripController");
const verifyToken = require("../middleware/authMiddleware");
const router = express.Router();

router.post(
  "/create",
  verifyToken,
  createTrip
);

router.get(
  "/",
  verifyToken,
  getTrips
);


router.delete(
  "/:id",
  verifyToken,
  deleteTrip
);

router.put(
  "/:id",
  verifyToken,
  updateTrip
);

module.exports = router;