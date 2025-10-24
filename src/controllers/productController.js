const Product = require('../models/Product');
const { validationResult } = require('express-validator');

exports.create = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const product = await Product.create({ ...req.body, seller: req.user.id });
    res.status(201).json(product);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.list = async (req, res) => {
  try {
    const items = await Product.find().populate('seller', 'email name');
    res.json(items);
  } catch (e) { res.status(500).json({ message: 'Server error' }); }
};

exports.get = async (req, res) => {
  try {
    const item = await Product.findById(req.params.id).populate('seller', 'email name');
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(item);
  } catch (e) { res.status(500).json({ message: 'Server error' }); }
};

exports.put = async (req, res) => {
  try {
    const item = await Product.findByIdAndUpdate(
      req.params.id,
      { ...req.body, seller: req.user.id },
      { new: true, runValidators: true, overwrite: true }
    );
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(item);
  } catch (e) { res.status(500).json({ message: 'Server error' }); }
};

exports.patch = async (req, res) => {
  try {
    const item = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.json(item);
  } catch (e) { res.status(500).json({ message: 'Server error' }); }
};

exports.remove = async (req, res) => {
  try {
    const item = await Product.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    res.status(204).send();
  } catch (e) { res.status(500).json({ message: 'Server error' }); }
};

exports.head = async (req, res) => {
  try {
    const count = await Product.countDocuments();
    res.set('x-total-count', String(count));
    res.status(200).end();
  } catch (e) { res.status(500).end(); }
};

exports.options = (req, res) => {
  res.set('Allow', 'GET,POST,PUT,PATCH,DELETE,HEAD,OPTIONS');
  res.status(204).end();
};
