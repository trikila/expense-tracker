const Transaction = require("../models/Transaction");
const Category = require("../models/Category");

const getTransactions = async (req, res) => {
  const { month, year, type, category } = req.query;
  const query = { user: req.user._id };

  if (type) query.type = type;
  if (category) query.category = category;

  if (month && year) {
    const start = new Date(`${year}-${month}-01T00:00:00.000Z`);
    const end = new Date(start);
    end.setMonth(end.getMonth() + 1);
    query.date = { $gte: start, $lt: end };
  }

  const transactions = await Transaction.find(query)
    .populate("category", "name type")
    .sort({ date: -1, createdAt: -1 });

  res.json(transactions);
};

const createTransaction = async (req, res) => {
  const { amount, type, category, date, description } = req.body;

  if (!amount || !type || !category || !date) {
    return res.status(400).json({ message: "amount, type, category and date are required" });
  }

  const categoryDoc = await Category.findOne({ _id: category, user: req.user._id, type });
  if (!categoryDoc) {
    return res.status(400).json({ message: "Invalid category for this transaction type" });
  }

  const transaction = await Transaction.create({
    user: req.user._id,
    amount,
    type,
    category,
    date,
    description,
  });

  const populated = await transaction.populate("category", "name type");
  res.status(201).json(populated);
};

const updateTransaction = async (req, res) => {
  const transaction = await Transaction.findOne({ _id: req.params.id, user: req.user._id });
  if (!transaction) {
    return res.status(404).json({ message: "Transaction not found" });
  }

  const payload = req.body;
  if (payload.type || payload.category) {
    const type = payload.type || transaction.type;
    const category = payload.category || transaction.category;
    const categoryDoc = await Category.findOne({ _id: category, user: req.user._id, type });
    if (!categoryDoc) {
      return res.status(400).json({ message: "Invalid category for this transaction type" });
    }
  }

  Object.assign(transaction, payload);
  await transaction.save();

  const populated = await transaction.populate("category", "name type");
  res.json(populated);
};

const deleteTransaction = async (req, res) => {
  const transaction = await Transaction.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!transaction) {
    return res.status(404).json({ message: "Transaction not found" });
  }

  res.json({ message: "Transaction deleted" });
};

module.exports = {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
};
