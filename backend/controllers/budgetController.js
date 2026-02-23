const Budget = require("../models/Budget");
const Transaction = require("../models/Transaction");

const getMonthRange = (month) => {
  const start = new Date(`${month}-01T00:00:00.000Z`);
  const end = new Date(start);
  end.setMonth(end.getMonth() + 1);
  return { start, end };
};

const setBudget = async (req, res) => {
  const { month, amount } = req.body;
  if (!month || amount == null) {
    return res.status(400).json({ message: "month and amount are required" });
  }

  const budget = await Budget.findOneAndUpdate(
    { user: req.user._id, month },
    { amount },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );

  res.json(budget);
};

const getBudgetByMonth = async (req, res) => {
  const month = req.params.month;
  const budget = await Budget.findOne({ user: req.user._id, month });

  const { start, end } = getMonthRange(month);
  const expenseAgg = await Transaction.aggregate([
    { $match: { user: req.user._id, type: "expense", date: { $gte: start, $lt: end } } },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);

  const used = expenseAgg[0]?.total || 0;
  const amount = budget?.amount || 0;
  const remaining = Math.max(0, amount - used);

  res.json({
    month,
    amount,
    used,
    remaining,
    exceeded: used > amount && amount > 0,
  });
};

module.exports = { setBudget, getBudgetByMonth };
