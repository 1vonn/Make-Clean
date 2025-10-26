import express from "express";
import { createBooking } from "../controllers/bookingController.js";
import { getAllBookings } from "../controllers/bookingController.js";
import { getBookingById } from "../controllers/bookingController.js";
// import { getOrdersForProvider } from "../controllers/bookingController.js";
const router = express.Router();

router.post("/bookings", createBooking);
router.get("/",getAllBookings);
router.get("/:id", getBookingById)

// router.get("/:serviceProvider", getOrdersForProvider);

export default router;
