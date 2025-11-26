import express from "express";
import passport from "../utils/passportConfig.js";

const router = express.Router();
// Step 1: Initiate Google OAuth
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Step 2: Google callback
router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/auth/failure",
    successRedirect: "/auth/success",
  })
);

router.get("/failure", (req, res) => res.send("Failed to authenticate"));
router.get("/success", (req, res) => res.send("Successfully authenticated"));

export default router;
