import Stock from '../models/Stock.js';

export const getStocks = async (req, res) => {
  const { search = '', sector = '' } = req.query;
  const query = {
    ...(sector && { sector }),
    ...(search && { $or: [
      { symbol: new RegExp(search, 'i') },
      { companyName: new RegExp(search, 'i') }
    ] })
  };
  const stocks = await Stock.find(query).sort({ symbol: 1 });
  res.json(stocks);
};

export const getStock = async (req, res) => {
  const stock = await Stock.findById(req.params.id);
  if (!stock) return res.status(404).json({ message: 'Stock not found' });
  res.json(stock);
};

export const createStock = async (req, res) => {
  const stock = await Stock.create(req.body);
  res.status(201).json(stock);
};

export const updateStock = async (req, res) => {
  const stock = await Stock.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!stock) return res.status(404).json({ message: 'Stock not found' });
  res.json(stock);
};

export const deleteStock = async (req, res) => {
  const stock = await Stock.findByIdAndDelete(req.params.id);
  if (!stock) return res.status(404).json({ message: 'Stock not found' });
  res.json({ message: 'Stock deleted' });
};
