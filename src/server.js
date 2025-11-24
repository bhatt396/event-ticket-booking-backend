import express from "express";
import userRoutes from "./routes/userRoutes.js";
// import eventRoutes from "./routes/eventRoutes.js";
// import bookingRoutes from "./routes/bookingRoutes.js";

const app = express();
app.use(express.json());

// Routes
app.use("/users", userRoutes);
// app.use("/events", eventRoutes);
// app.use("/bookings", bookingRoutes);





app.listen(3000, () => console.log("Server running on port 3000"));
