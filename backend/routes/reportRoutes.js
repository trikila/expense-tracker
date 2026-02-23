const express = require("express");
const { getMonthlyReport, exportReportCSV, exportReportPDF } = require("../controllers/reportController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/:month", protect, getMonthlyReport);
router.get("/:month/export/csv", protect, exportReportCSV);
router.get("/:month/export/pdf", protect, exportReportPDF);

module.exports = router;
