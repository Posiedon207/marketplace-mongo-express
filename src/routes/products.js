const express = require('express');
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const controller = require('../controllers/productController');

const router = express.Router();

router.options('/', controller.options);
router.head('/', controller.head);
router.get('/', controller.list);
router.get('/:id', controller.get);

router.post(
  '/',
  auth,
  body('title').isString().notEmpty(),
  body('price').isFloat({ gt: 0 }),
  controller.create
);

router.put('/:id', auth, controller.put);
router.patch('/:id', auth, controller.patch);
router.delete('/:id', auth, controller.remove);

module.exports = router;
