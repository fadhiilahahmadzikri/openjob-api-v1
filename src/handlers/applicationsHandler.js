const { nanoid } = require('nanoid');
const pool = require('../services/database');

const createApplication = async (req, res) => {
  try {

    const { job_id } = req.body;
    const user_id = req.user.id;

    if (!job_id) {
      return res.status(400).json({
        status: 'failed',
        message: 'Job ID is required',
      });
    }

    const id = `application-${nanoid(16)}`;

    const result = await pool.query(
      `
      INSERT INTO applications (
        id,
        user_id,
        job_id
      )
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      [id, user_id, job_id]
    );

    return res.status(201).json({
      status: 'success',
      message: 'Application submitted successfully',
      data: {
        id: result.rows[0].id,
      },
    });

  } catch (error) {
    return res.status(500).json({
      status: 'failed',
      message: error.message,
    });
  }
};

const getApplications = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        applications.*,
        users.name AS user_name,
        jobs.title AS job_title
      FROM applications
      JOIN users ON applications.user_id = users.id
      JOIN jobs ON applications.job_id = jobs.id
      ORDER BY applications.created_at DESC
    `);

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

const getApplicationById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      SELECT *
      FROM applications
      WHERE id = $1
      `,
      [id]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        status: 'failed',
        message: 'Application not found',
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

const getApplicationsByUser = async (req, res) => {
  try {

    const { userId } = req.params;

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

const getApplicationsByJob = async (req, res) => {
  try {

    const { jobId } = req.params;

    const result = await pool.query(
      `
      SELECT
        applications.*,
        users.name AS user_name
      FROM applications
      JOIN users ON applications.user_id = users.id
      WHERE applications.job_id = $1
      `,
      [jobId]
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

const updateApplication = async (req, res) => {
  try {

    const { id } = req.params;
    const { status } = req.body;

    const result = await pool.query(
      `
      UPDATE applications
      SET status = $1
      WHERE id = $2
      RETURNING *
      `,
      [status, id]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        status: 'failed',
        message: 'Application not found',
      });
    }

    return res.json({
      status: 'success',
      message: 'Application updated successfully',
      data: {
        application: result.rows[0],
      },
    });

  } catch (error) {

    return res.status(500).json({
      status: 'failed',
      message: error.message,
    });

  }
};

const deleteApplication = async (req, res) => {
  try {

    const { id } = req.params;

    const result = await pool.query(
      `
      DELETE FROM applications
      WHERE id = $1
      RETURNING *
      `,
      [id]
    );

    if (!result.rows.length) {
      return res.status(404).json({
        status: 'failed',
        message: 'Application not found',
      });
    }

    return res.json({
      status: 'success',
      message: 'Application deleted successfully',
    });

  } catch (error) {

    return res.status(500).json({
      status: 'failed',
      message: error.message,
    });

  }
};

module.exports = {
  createApplication,
  getApplications,
  getApplicationById,
  getApplicationsByUser,
  getApplicationsByJob,
  updateApplication,
  deleteApplication,
};