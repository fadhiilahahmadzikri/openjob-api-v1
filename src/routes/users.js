const express = require('express');
const router = express.Router();

const validate = require('../middlewares/validate');
const userSchema = require('../validations/user');

const {
  registerUser,
  getUserById,
} = require('../handlers/usersHandler');

router.post(
  '/',
  validate(userSchema),
  registerUser
);

router.get('/:id', getUserById);

module.exports = router;