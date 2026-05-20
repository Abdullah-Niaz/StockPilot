import Watchlist from "../models/Watchlist.js";
import Stock from "../models/Stock.js";

export const getWatchlist = async (req, res) => {
  const items = await Watchlist.find({ user: req.user._id })
    .populate("stock")
    .sort({ createdAt: -1 });

  res.json(items);
};

export const addToWatchlist = async (req, res) => {
  const { stock } = req.body;

  if (!stock) {
    return res.status(400).json({ message: "Stock ID is required" });
  }

  const existsStock = await Stock.findById(stock);

  if (!existsStock) {
    return res.status(404).json({ message: "Stock not found" });
  }

  const alreadyExists = await Watchlist.findOne({
    user: req.user._id,
    stock,
  });

  if (alreadyExists) {
    return res.status(409).json({ message: "Stock already in watchlist" });
  }

  const item = await Watchlist.create({
    user: req.user._id,
    stock,
  });

  res.status(201).json(await item.populate("stock"));
};

export const removeFromWatchlist = async (req, res) => {
  const item = await Watchlist.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!item) {
    return res.status(404).json({ message: "Watchlist item not found" });
  }

  res.json({ message: "Removed from watchlist" });
};