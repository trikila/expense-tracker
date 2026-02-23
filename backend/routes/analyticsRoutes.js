const express = require("express");
const { getDashboard, getCharts, getInsights } = require("../controllers/analyticsController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/dashboard", protect, getDashboard);
router.get("/charts", protect, getCharts);
router.get("/insights", protect, getInsights);

module.exports = router;
