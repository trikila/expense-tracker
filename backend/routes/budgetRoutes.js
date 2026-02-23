const express = require("express");
const { setBudget, getBudgetByMonth } = require("../controllers/budgetController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, setBudget);
router.get("/:month", protect, getBudgetByMonth);

module.exports = router;
