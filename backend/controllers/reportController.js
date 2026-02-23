const { Parser } = require("json2csv");
const PDFDocument = require("pdfkit");
const Transaction = require("../models/Transaction");

const getMonthRange = (month) => {
  const start = new Date(`${month}-01T00:00:00.000Z`);
  const end = new Date(start);
  end.setMonth(end.getMonth() + 1);
  return { start, end };
};

const getMonthlyReportData = async (userId, month) => {
  const { start, end } = getMonthRange(month);

  const transactions = await Transaction.find({
    user: userId,
    date: { $gte: start, $lt: end },
  })
    .populate("category", "name type")
    .sort({ date: -1 });

  const totals = transactions.reduce(
    (acc, item) => {
      if (item.type === "income") acc.income += item.amount;
      if (item.type === "expense") acc.expense += item.amount;
      return acc;
    },
    { income: 0, expense: 0 }
  );

  return {
    month,
    totalIncome: totals.income,
    totalExpense: totals.expense,
    savings: totals.income - totals.expense,
    transactions,
  };
};

const getMonthlyReport = async (req, res) => {
  const report = await getMonthlyReportData(req.user._id, req.params.month);
  res.json(report);
};

const exportReportCSV = async (req, res) => {
  const report = await getMonthlyReportData(req.user._id, req.params.month);

  const rows = report.transactions.map((item) => ({
    date: item.date.toISOString().slice(0, 10),
    type: item.type,
    category: item.category?.name || "N/A",
    description: item.description || "",
    amount: item.amount,
  }));

  const parser = new Parser({ fields: ["date", "type", "category", "description", "amount"] });
  const csv = parser.parse(rows);

  res.header("Content-Type", "text/csv");
  res.attachment(`report-${req.params.month}.csv`);
  return res.send(csv);
};

const exportReportPDF = async (req, res) => {
  const report = await getMonthlyReportData(req.user._id, req.params.month);

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename=report-${req.params.month}.pdf`);

  const doc = new PDFDocument({ margin: 40 });
  doc.pipe(res);

  doc.fontSize(18).text(`Monthly Report - ${report.month}`);
  doc.moveDown(0.5);
  doc.fontSize(12).text(`Total Income: ${report.totalIncome.toFixed(2)}`);
  doc.text(`Total Expense: ${report.totalExpense.toFixed(2)}`);
  doc.text(`Savings: ${report.savings.toFixed(2)}`);
  doc.moveDown();

  doc.fontSize(12).text("Transactions:");
  doc.moveDown(0.5);

  report.transactions.forEach((item) => {
    const line = `${item.date.toISOString().slice(0, 10)} | ${item.type.toUpperCase()} | ${item.category?.name || "N/A"} | ${item.amount.toFixed(2)} | ${item.description || ""}`;
    doc.fontSize(10).text(line);
  });

  doc.end();
};

module.exports = { getMonthlyReport, exportReportCSV, exportReportPDF };
