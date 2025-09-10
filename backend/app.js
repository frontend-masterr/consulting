// const express = require('express');
// const app = express();
// const mongoose = require('mongoose');
// const authRoutes = require('./routes/authRoutes');

// mongoose.connect('mongodb://127.0.0.1:27017/mydb')
//   .then(() => console.log('Connected to MongoDB'))
//   .catch((err) => console.error('MongoDB Error:', err));

// app.use(express.urlencoded({ extended: true }));
// app.use(express.json());
// app.use(express.static('public'));
// app.use('/uploads', express.static('uploads')); // برای نمایش عکس‌ها

// app.use('/auth', authRoutes);

// module.exports = app;

// server.js (یا app.js)
// const express = require('express');
// const mongoose = require('mongoose');
// require('dotenv').config();

// const authRoutes = require('./routes/auth');

// const app = express();
// app.use(express.json());
// app.use('/uploads', express.static('uploads')); // برای دسترسی به فایل‌های آپلود شده

// app.use('/api/auth', authRoutes);

// mongoose.connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log('✅ Connected to MongoDB');
//     app.listen(process.env.PORT, () => console.log(`🚀 Server on http://localhost:${process.env.PORT}`));
//   })
//   .catch(err => console.error(err));


// require('dotenv').config();
// const express    = require('express');
// const mongoose   = require('mongoose');
// const cors       = require('cors');
// const bodyParser = require('body-parser');
// const path       = require('path');

// const userRoutes = require('./routes/user');

// const app = express();

// // Middlewareها
// app.use(cors());
// app.use(bodyParser.json());
// app.use(bodyParser.urlencoded({ extended: false }));

// // فایل‌های استاتیک فرانت و آپلودها
// app.use(express.static(path.join(__dirname, 'public')));
// app.use(express.static(path.join(__dirname, 'public', 'uploads')));

// // APIها
// app.use('/api/user', userRoutes);

// // اتصال به MongoDB و استارت سرور
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => {
//     const PORT = process.env.PORT || 5000;
//     app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`));
//   })
//   .catch(err => console.error(err));


require('dotenv').config();
const express    = require('express');
const mongoose   = require('mongoose');
const cors       = require('cors');
const bodyParser = require('body-parser');
const path       = require('path');

const userRoutes = require('./routes/user');

const app = express();

// Middlewareها
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// فایل‌های استاتیک فرانت و آپلودها
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads'))); // ✅ اصلاح شد

// APIها
app.use('/api/user', userRoutes);

// اتصال به MongoDB و استارت سرور
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => {
//     const PORT = process.env.PORT || 5000;
//     app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`));
//   })
//   .catch(err => console.error(err));

mongoose.connect(process.env.MONGO_URI)
  // .then(() => {
  //   const PORT = process.env.PORT || 5000;
  //   app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`));
  // })

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server is running on port ${PORT}`);
})
  .catch(err => console.error(err));


