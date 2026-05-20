import Portfolio from "../models/Portfolio.js";
import Stock from "../models/Stock.js";

export const getPortfolio = async (req, res) => {
  const items = await Portfolio.find({ user: req.user._id })
    .populate("stock")
    .sort({ createdAt: -1 });

  const enriched = items.map((item) => {
    const investment = item.quantity * item.buyPrice;
    const currentValue = item.quantity * item.stock.currentPrice;
    const pnl = currentValue - investment;

    return {
      ...item.toObject(),
      investment,
      currentValue,
      pnl,
      pnlPercent: investment ? +((pnl / investment) * 100).toFixed(2) : 0,
    };
  });

  res.json(enriched);
};

export const addPortfolioItem = async (req, res) => {
  const { stock, quantity, buyPrice } = req.body;

  if (!stock || !quantity || !buyPrice) {
    return res.status(400).json({
      message: "Stock, quantity, and buy price are required",
    });
  }

  const existsStock = await Stock.findById(stock);

  if (!existsStock) {
    return res.status(404).json({ message: "Stock not found" });
  }

  const alreadyExists = await Portfolio.findOne({
    user: req.user._id,
    stock,
  });

  if (alreadyExists) {
    return res.status(409).json({
      message: "Stock already exists in portfolio",
    });
  }

  const item = await Portfolio.create({
    user: req.user._id,
    stock,
    quantity,
    buyPrice,
  });

  const populated = await item.populate("stock");

  res.status(201).json(populated);
};

export const updatePortfolioItem = async (req, res) => {
  const item = await Portfolio.findOneAndUpdate(
    {
      _id: req.params.id,
      user: req.user._id,
    },
    req.body,
    {
      new: true,
      runValidators: true,
    }
  ).populate("stock");

  if (!item) {
    return res.status(404).json({ message: "Portfolio item not found" });
  }

  res.json(item);
};

export const deletePortfolioItem = async (req, res) => {
  const item = await Portfolio.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!item) {
    return res.status(404).json({ message: "Portfolio item not found" });
  }

  res.json({ message: "Portfolio item removed" });
};