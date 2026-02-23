const Transaction = require("../models/Transaction");

const toMonthLabel = (date) => date.toISOString().slice(0, 7);

const getDashboard = async (req, res) => {
  const transactions = await Transaction.find({ user: req.user._id })
    .populate("category", "name type")
    .sort({ date: -1, createdAt: -1 });

  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach((item) => {
    if (item.type === "income") totalIncome += item.amount;
    if (item.type === "expense") totalExpense += item.amount;
  });

  res.json({
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
    recentTransactions: transactions.slice(0, 5),
  });
};

const getCharts = async (req, res) => {
  const { month } = req.query;

  const now = new Date();
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

  const monthlyAgg = await Transaction.aggregate([
    { $match: { user: req.user._id, date: { $gte: sixMonthsAgo } } },
    {
      $group: {
        _id: {
          month: { $dateToString: { format: "%Y-%m", date: "$date" } },
          type: "$type",
        },
        total: { $sum: "$amount" },
      },
    },
    { $sort: { "_id.month": 1 } },
  ]);

  const monthlyMap = {};
  monthlyAgg.forEach((entry) => {
    if (!monthlyMap[entry._id.month]) monthlyMap[entry._id.month] = { month: entry._id.month, income: 0, expense: 0 };
    monthlyMap[entry._id.month][entry._id.type] = entry.total;
  });

  const selectedMonth = month || toMonthLabel(now);
  const start = new Date(`${selectedMonth}-01T00:00:00.000Z`);
  const end = new Date(start);
  end.setMonth(end.getMonth() + 1);

  const categoryWise = await Transaction.aggregate([
    { $match: { user: req.user._id, type: "expense", date: { $gte: start, $lt: end } } },
    {
      $lookup: {
        from: "categories",
        localField: "category",
        foreignField: "_id",
        as: "categoryData",
      },
    },
    { $unwind: "$categoryData" },
    {
      $group: {
        _id: "$categoryData.name",
        value: { $sum: "$amount" },
      },
    },
    { $sort: { value: -1 } },
  ]);

  const trend = await Transaction.aggregate([
    { $match: { user: req.user._id, date: { $gte: start, $lt: end } } },
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
        income: {
          $sum: {
            $cond: [{ $eq: ["$type", "income"] }, "$amount", 0],
          },
        },
        expense: {
          $sum: {
            $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0],
          },
        },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  res.json({
    monthlyIncomeExpense: Object.values(monthlyMap),
    categoryWiseExpense: categoryWise,
    trendAnalysis: trend.map((item) => ({ ...item, net: item.income - item.expense })),
  });
};

const getInsights = async (req, res) => {
  const transactions = await Transaction.find({ user: req.user._id }).populate("category", "name");

  let totalIncome = 0;
  let totalExpense = 0;
  const categorySpend = {};

  transactions.forEach((item) => {
    if (item.type === "income") totalIncome += item.amount;
    if (item.type === "expense") {
      totalExpense += item.amount;
      const key = item.category?.name || "Uncategorized";
      categorySpend[key] = (categorySpend[key] || 0) + item.amount;
    }
  });

  const highestSpendingCategory = Object.entries(categorySpend)
    .sort((a, b) => b[1] - a[1])[0] || ["N/A", 0];

  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

  const spendingTrends = transactions
    .filter((item) => item.type === "expense")
    .reduce((acc, item) => {
      const month = item.date.toISOString().slice(0, 7);
      acc[month] = (acc[month] || 0) + item.amount;
      return acc;
    }, {});

  res.json({
    spendingTrends,
    highestSpendingCategory: {
      category: highestSpendingCategory[0],
      amount: highestSpendingCategory[1],
    },
    savingsRate,
  });
};

module.exports = { getDashboard, getCharts, getInsights };
