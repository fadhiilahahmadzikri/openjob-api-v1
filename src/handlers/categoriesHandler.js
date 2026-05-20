const { nanoid } = require('nanoid');
const pool = require('../services/database');

const createCategory = async (req, res) => {
  try {
    const { name } = req.body;

    const id = `category-${nanoid(16)}`;

    await pool.query(
      `
      INSERT INTO categories (
        id,
        name
      )
      VALUES ($1, $2)
      `,
      [id, name]
    );

    return res.status(201).json({
      status: 'success',
      message: 'Category created successfully',
      data: {
        id,
      },
    });

  } catch (error) {
    return res.status(500).json({
      status: 'error',
      message: error.message,
    });
  }
};

const getCategories = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT *
      FROM categories
      ORDER BY created_at DESC
    `);

    return res.status(200).json({
      status: 'success',
      data: {
        categories: result.rows,
      },
    });

  } catch (error) {
    return res.status(500).json({
      status: 'error',
      message: error.message,
    });
  }
};

const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      SELECT *
      FROM categories
      WHERE id = $1
      `,
      [id]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        status: 'failed',
        message: 'Category not found',
      });
    }

    return res.status(200).json({
      status: 'success',
      data: result.rows[0],
    });

  } catch (error) {
    return res.status(500).json({
      status: 'error',
      message: error.message,
    });
  }
};

const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const result = await pool.query(
      `
      UPDATE categories
      SET name = $1
      WHERE id = $2
      RETURNING id
      `,
      [name, id]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        status: 'failed',
        message: 'Category not found',
      });
    }

    return res.status(200).json({
      status: 'success',
      message: 'Category updated successfully',
    });

  } catch (error) {
    return res.status(500).json({
      status: 'error',
      message: error.message,
    });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      DELETE FROM categories
      WHERE id = $1
      RETURNING id
      `,
      [id]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        status: 'failed',
        message: 'Category not found',
      });
    }

    return res.status(200).json({
      status: 'success',
      message: 'Category deleted successfully',
    });

  } catch (error) {
    return res.status(500).json({
      status: 'error',
      message: error.message,
    });
  }
};

module.exports = {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
};