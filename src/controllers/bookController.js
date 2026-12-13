const mongoose = require('mongoose');
const Book = require('../models/Book');

exports.createBook = async (req, res, next) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).location(`/api/books/${book._id}`).json({
      success: true, message: 'Book created successfully', data: book
    });
  } catch (err) { next(err); }
};

exports.getBooks = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.available === 'true') filter.availableCopies = { $gt: 0 };
    if (req.query.available === 'false') filter.availableCopies = 0;
    if (req.query.category) filter.category = new RegExp(`^${escapeRegex(req.query.category)}$`, 'i');
    if (req.query.search) filter.$text = { $search: req.query.search };

    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100);
    const [books, total] = await Promise.all([
      Book.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Book.countDocuments(filter)
    ]);
    res.status(200).json({
      success: true, count: books.length, total, page, pages: Math.ceil(total / limit), data: books
    });
  } catch (err) { next(err); }
};

exports.getBook = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid book ID format' });
    }
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    res.status(200).json({ success: true, data: book });
  } catch (err) { next(err); }
};

exports.updateBook = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid book ID format' });
    }
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true, context: 'query'
    });
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    res.status(200).json({ success: true, message: 'Book updated successfully', data: book });
  } catch (err) { next(err); }
};

exports.deleteBook = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid book ID format' });
    }
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    res.status(200).json({ success: true, message: 'Book deleted successfully', data: { id: book._id } });
  } catch (err) { next(err); }
};

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
