import { Router } from "express";
import {
  createBooking,
  getBookings,
  cancelBooking,
} from "../controllers/bookingController.js";

const router = Router();

router.post("/", createBooking);        // Book ticket
router.get("/", getBookings);           // All bookings
router.delete("/:id", cancelBooking);   // Cancel

export default router;
