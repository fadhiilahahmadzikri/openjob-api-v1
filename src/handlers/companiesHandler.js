const { nanoid } = require('nanoid');
const pool = require('../services/database');

const createCompany = async (req, res) => {
  try {
    const { name, location, description } = req.body;
    const id = `company-${nanoid(16)}`;

    await pool.query(
      `INSERT INTO companies (id, name, location, description) VALUES ($1, $2, $3, $4)`,
      [id, name, location, description || null]
    );

    return res.status(201).json({
      status: 'success',
      message: 'Company created successfully',
      data: { id },
    });
  } catch (error) {
    return res.status(500).json({
      status: 'failed',
      message: error.message,
    });
  }
};

const getCompanies = async (req, res) => {
  try {
    const result = await pool.query(`SELECT * FROM companies ORDER BY created_at DESC`);

    return res.status(200).json({
      status: 'success',
      data: { companies: result.rows },
    });
  } catch (error) {
    return res.status(500).json({
      status: 'failed',
      message: error.message,
    });
  }
};

const getCompanyById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`SELECT * FROM companies WHERE id = $1`, [id]);

    if (!result.rows.length) {
      return res.status(404).json({
        status: 'failed',
        message: 'Company not found',
      });
    }

    return res.status(200).json({
      status: 'success',
      data: result.rows[0],
    });
  } catch (error) {
    return res.status(500).json({
      status: 'failed',
      message: error.message,
    });
  }
};

const updateCompany = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, location, description } = req.body;

    const result = await pool.query(
      `UPDATE companies SET name = $1, location = $2, description = $3 WHERE id = $4 RETURNING id`,
      [name, location, description || null, id]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        status: 'failed',
        message: 'Company not found',
      });
    }

    return res.status(200).json({
      status: 'success',
      message: 'Company updated successfully',
    });
  } catch (error) {
    return res.status(500).json({
      status: 'failed',
      message: error.message,
    });
  }
};

const deleteCompany = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `DELETE FROM companies WHERE id = $1 RETURNING id`,
      [id]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        status: 'failed',
        message: 'Company not found',
      });
    }

    return res.status(200).json({
      status: 'success',
      message: 'Company deleted successfully',
    });
  } catch (error) {
    return res.status(500).json({
      status: 'failed',
      message: error.message,
    });
  }
};

module.exports = {
  createCompany,
  getCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany,
};
