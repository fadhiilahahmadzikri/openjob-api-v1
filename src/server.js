require('dotenv').config();

const express = require('express');

const userRoutes = require('./routes/users');
const authRoutes = require('./routes/authentications');
const profileRoutes = require('./routes/profile');
const errorHandler = require('./middlewares/errorHandler');
const companyRoutes = require('./routes/companies');
const categoryRoutes = require('./routes/categories');
const jobRoutes = require('./routes/jobs');
const applicationRoutes = require('./routes/applications');
const bookmarksRoutes = require('./routes/bookmarks');

const app = express();

app.use(express.json());

app.use('/users', userRoutes);

app.use('/authentications', authRoutes);

app.use('/profile', profileRoutes);

app.use('/companies', companyRoutes);

app.use('/categories', categoryRoutes);

app.use('/jobs', jobRoutes);

app.use('/applications', applicationRoutes);

app.use(bookmarksRoutes);

app.get('/', (req, res) => {
  res.json({
    status: 'success',
    message: 'OpenJob API Running',
  });
});

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});