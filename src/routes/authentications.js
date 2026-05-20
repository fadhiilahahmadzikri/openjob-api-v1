const express = require('express');

const router = express.Router();

const {
  loginUser,
  refreshAuthentication,
  logoutUser,
} = require('../handlers/authenticationsHandler');

const validate = require('../middlewares/validate');

const authSchema = require('../validations/authentications');

router.post(
  '/',
  validate(authSchema),
  loginUser
);

router.put(
  '/',
  refreshAuthentication
);

router.delete(
  '/',
  logoutUser
);

module.exports = router;