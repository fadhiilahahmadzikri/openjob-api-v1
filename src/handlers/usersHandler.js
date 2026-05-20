const bcrypt = require('bcrypt');
const { nanoid } = require('nanoid');
const pool = require('../services/database');

// POST /users
const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Validasi payload
    if (!name || !email || !password || password.length < 6) {
      return res.status(400).json({
        status: 'failed',
        message: 'Invalid payload',
      });
    }

    // Validasi format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        status: 'failed',
        message: 'Invalid email format',
      });
    }

    // Cek email duplikat
    const checkEmail = await pool.query(
      `
      SELECT email
      FROM users
      WHERE email = $1
      `,
      [email]
    );

    if (checkEmail.rows.length > 0) {
      return res.status(400).json({
        status: 'failed',
        message: 'Email already exists',
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate ID user
    const id = `user-${nanoid(16)}`;

    // Simpan ke database
    await pool.query(
      `
      INSERT INTO users (
        id,
        name,
        email,
        password,
        role
      )
      VALUES ($1, $2, $3, $4, $5)
      `,
      [
        id,
        name,
        email,
        hashedPassword,
        role || 'user',
      ]
    );

    return res.status(201).json({
      status: 'success',
      data: {
        id,
      },
    });
  } catch (error) {
    return res.status(500).json({
      status: 'failed',
      message: error.message,
    });
  }
};

// GET /users/:id
const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      SELECT
        id,
        name,
        email,
        role,
        created_at
      FROM users
      WHERE id = $1
      `,
      [id]
    );


    if (!result.rows.length) {
      return res.status(404).json({
        status: 'failed',
        message: 'User not found',
      });
    }

    const user = result.rows[0];

    return res.status(200).json({
      status: 'success',
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        created_at: user.created_at,
      },
    });
  } catch (error) {
    return res.status(500).json({
      status: 'failed',
      message: error.message,
    });
  }
};

module.exports = {
  registerUser,
  getUserById,
};