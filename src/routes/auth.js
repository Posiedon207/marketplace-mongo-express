const express = require('express');
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const controller = require('../controllers/authController');

const router = express.Router();

router.post(
  '/register',
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  controller.register
);

router.post(
  '/login',
  body('email').isEmail(),
  body('password').notEmpty(),
  controller.login
);

router.get('/me', auth, controller.me);

module.exports = router;
