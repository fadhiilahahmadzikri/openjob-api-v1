const Joi = require('joi');

const userSchema = Joi.object({
  name: Joi.string()
    .min(1)
    .required(),

  email: Joi.string()
    .email()
    .required(),

  password: Joi.string()
    .min(6)
    .required(),

  role: Joi.string().optional(),
}).unknown(true);

module.exports = userSchema;