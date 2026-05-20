const pool = require('../services/database');

const getProfile = async (req, res) => {
  try {
    const { id } = req.user;

    if (!id) {
      return res.status(401).json({
        status: 'failed',
        message: 'Unauthorized',
      });
    }

    const result = await pool.query(
      `
      SELECT id, name, email, role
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

    return res.json({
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

const getProfileApplications = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `
      SELECT
        applications.*,
        jobs.title AS job_title
      FROM applications
      JOIN jobs ON applications.job_id = jobs.id
      WHERE applications.user_id = $1
      `,
      [userId]
    );

    return res.json({
      status: 'success',
      data: {
        applications: result.rows,
      },
    });

  } catch (error) {
    return res.status(500).json({
      status: 'failed',
      message: error.message,
    });
  }
};

const getProfileBookmarks = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `
      SELECT
        bookmarks.id,
        jobs.id AS job_id,
        jobs.title,
        jobs.description
      FROM bookmarks
      JOIN jobs ON bookmarks.job_id = jobs.id
      WHERE bookmarks.user_id = $1
      `,
      [userId]
    );

    return res.json({
      status: 'success',
      data: {
        bookmarks: result.rows,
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
  getProfile,
  getProfileApplications,
  getProfileBookmarks,
};