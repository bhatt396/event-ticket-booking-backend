import express from "express";

const router = express.Router();

// GET /feature-flags
// Returns feature flags enabled in this deployment
router.get("/", (req, res) => {
  const flags = {
    CLAUDE_HAIKU_4_5: (process.env.FEATURE_CLAUDE_HAIKU_4_5 === "true") || false,
  };
  res.json(flags);
});

export default router;
