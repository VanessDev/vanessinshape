const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const weightRoutes = require('./routes/weightMeasurement.routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/monapi/auth', authRoutes);
app.use('/monapi/users', userRoutes);
app.use('/monapi/weights', weightRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Vaness in Shape API is running' });
});

module.exports = app;
