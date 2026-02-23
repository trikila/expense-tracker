const Category = require("../models/Category");

const getCategories = async (req, res) => {
  const { type } = req.query;
  const query = { user: req.user._id };
  if (type) query.type = type;

  const categories = await Category.find(query).sort({ name: 1 });
  res.json(categories);
};

const createCategory = async (req, res) => {
  const { name, type } = req.body;

  if (!name || !type) {
    return res.status(400).json({ message: "Name and type are required" });
  }

  const category = await Category.create({
    user: req.user._id,
    name,
    type,
    isDefault: false,
  });

  res.status(201).json(category);
};

module.exports = { getCategories, createCategory };
