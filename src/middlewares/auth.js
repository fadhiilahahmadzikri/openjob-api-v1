const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        status: 'failed',
        message: 'Authentication required',
      });
    }

    const parts = authHeader.split(' ');

    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      return res.status(401).json({
        status: 'failed',
        message: 'Invalid authorization format',
      });
    }

    const token = parts[1];

    const decoded = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_KEY
    );

    req.user = decoded;
    next();

  } catch (error) {
    return res.status(401).json({
      status: 'failed',
      message: 'Invalid or expired token',
    });
  }
};

module.exports = auth;