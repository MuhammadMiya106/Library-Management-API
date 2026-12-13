const express = require('express');
const { body, param, query } = require('express-validator');
const controller = require('../controllers/bookController');
const validateRequest = require('../middleware/validate');

const router = express.Router();

const createRules = [
  body('title').isString().trim().notEmpty().withMessage('Title is required').isLength({ max: 100 }),
  body('author').isString().trim().notEmpty().withMessage('Author is required').isLength({ max: 100 }),
  body('isbn').isString().trim().notEmpty().withMessage('ISBN is required').isLength({ max: 20 }),
  body('category').optional().isString().trim().isLength({ max: 60 }),
  body('description').optional().isString().isLength({ max: 2000 }),
  body('publishedYear').optional({ nullable: true }).isInt({ min: 1000, max: 2100 }).toInt(),
  body('totalCopies').optional().isInt({ min: 0 }).toInt(),
  body('availableCopies').optional().isInt({ min: 0 }).toInt()
];

const updateRules = [
  body().isObject().withMessage('Request body must be a JSON object'),
  body('title').optional().isString().trim().notEmpty().isLength({ max: 100 }),
  body('author').optional().isString().trim().notEmpty().isLength({ max: 100 }),
  body('isbn').optional().isString().trim().notEmpty().isLength({ max: 20 }),
  body('category').optional().isString().trim().isLength({ max: 60 }),
  body('description').optional().isString().isLength({ max: 2000 }),
  body('publishedYear').optional({ nullable: true }).isInt({ min: 1000, max: 2100 }).toInt(),
  body('totalCopies').optional().isInt({ min: 0 }).toInt(),
  body('availableCopies').optional().isInt({ min: 0 }).toInt()
];

router.post('/', createRules, validateRequest, controller.createBook);
router.get('/', [
  query('available').optional().isIn(['true', 'false']),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 })
], validateRequest, controller.getBooks);
router.get('/:id', param('id').notEmpty(), validateRequest, controller.getBook);
router.put('/:id', param('id').notEmpty(), updateRules, validateRequest, controller.updateBook);
router.patch('/:id', param('id').notEmpty(), updateRules, validateRequest, controller.updateBook);
router.delete('/:id', param('id').notEmpty(), validateRequest, controller.deleteBook);

module.exports = router;
