const pool = require('../services/database');
const { nanoid } = require('nanoid');

const addBookmark = async (req, res) => {
  try {
    const { jobId } = req.params;
    const userId = req.user.id;

    if (!jobId) {
      return res.status(400).json({
        status: 'failed',
        message: 'Job ID is required',
      });
    }

    const id = `bookmark-${nanoid(16)}`;

    const result = await pool.query(
      `
      INSERT INTO bookmarks(id, user_id, job_id)
      VALUES($1, $2, $3)
      RETURNING id
      `,
      [id, userId, jobId]
    );

    return res.status(201).json({
      status: 'success',
      message: 'Bookmark added successfully',
      data: {
        id: result.rows[0].id,
      },
    });

  } catch (error) {
    if (error.code === '23505') {
      return res.status(400).json({
        status: 'failed',
        message: 'Job already bookmarked',
      });
    }

    if (error.code === '23503') {
      return res.status(404).json({
        status: 'failed',
        message: 'Job not found',
      });
    }

    return res.status(500).json({
      status: 'failed',
      message: error.message,
    });
  }
};

const getBookmarks = async (req, res) => {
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

const getBookmarkById = async (req, res) => {
  try {
    const { jobId, id } = req.params;
    const userId = req.user.id;

    const result = await pool.query(
      `
      SELECT *
      FROM bookmarks
      WHERE id = $1 AND job_id = $2 AND user_id = $3
      `,
      [id, jobId, userId]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        status: 'failed',
        message: 'Bookmark not found',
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

const deleteBookmark = async (req, res) => {
  try {
    const { jobId } = req.params;
    const userId = req.user.id;

    if (!jobId) {
      return res.status(400).json({
        status: 'failed',
        message: 'Job ID is required',
      });
    }

    const result = await pool.query(
      `
      DELETE FROM bookmarks
      WHERE user_id = $1
      AND job_id = $2
      RETURNING id
      `,
      [userId, jobId]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        status: 'failed',
        message: 'Bookmark not found',
      });
    }

    return res.json({
      status: 'success',
      message: 'Bookmark deleted successfully',
    });

  } catch (error) {
    return res.status(500).json({
      status: 'failed',
      message: error.message,
    });
  }
};

module.exports = {
  addBookmark,
  getBookmarks,
  getBookmarkById,
  deleteBookmark,
};