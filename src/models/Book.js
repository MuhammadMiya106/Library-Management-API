const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String, required: [true, 'Book title is required'],
    trim: true, maxlength: [100, 'Title cannot exceed 100 characters']
  },
  author: {
    type: String, required: [true, 'Author is required'],
    trim: true, maxlength: [100, 'Author cannot exceed 100 characters']
  },
  isbn: {
    type: String, required: [true, 'ISBN is required'],
    trim: true, uppercase: true, unique: true, maxlength: 20
  },
  category: { type: String, trim: true, default: 'General', maxlength: 60 },
  description: { type: String, trim: true, default: '', maxlength: 2000 },
  publishedYear: { type: Number, min: 1000, max: 2100 },
  totalCopies: { type: Number, required: true, min: 0, default: 1 },
  availableCopies: { type: Number, required: true, min: 0, default: 1 }
}, { timestamps: true, versionKey: false });

bookSchema.index({ title: 'text', author: 'text', isbn: 'text' });

module.exports = mongoose.model('Book', bookSchema);
