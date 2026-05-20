const express = require('express');
const router = express.Router();

const auth = require('../middlewares/auth');

const {
  createCompany,
  getCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany,
} = require('../handlers/companiesHandler');

const validate = require('../middlewares/validate');
const companySchema = require('../validations/companies');

router.post(
  '/',
  auth,
  validate(companySchema),
  createCompany
);

router.get('/', getCompanies);

router.get('/:id', getCompanyById);

router.put(
  '/:id',
  auth,
  validate(companySchema),
  updateCompany
);

router.delete(
  '/:id',
  auth,
  deleteCompany
);

module.exports = router;