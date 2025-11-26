import express from "express";
import userRoutes from "./routes/userRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import featureFlagsRoutes from "./routes/featureFlagsRoutes.js";

import session from "express-session";
import passport from "passport";
import prisma from "./generated/prisma/index.js";

const app = express();
app.use(express.json());

// Routes
app.use("/users", userRoutes);
app.use("/events", eventRoutes);
app.use("/bookings", bookingRoutes);
app.use("/feature-flags", featureFlagsRoutes);


// Sessions
app.use(
  session({
    secret: "your_secret_key",
    resave: false,
    saveUninitialized: false,
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use("/auth", authRoutes);

app.listen(3000, () => console.log("Server running on port 3000"));
