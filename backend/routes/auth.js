// const express = require('express');
// const router = express.Router();
// const multer = require('multer');
// const authController = require('../controllers/authController');

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, 'uploads/'),
//   filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
// });

// const upload = multer({ storage });

// // اینجا هر فیلدی که قراره فایل دریافت کنه تعریف میشه
// router.post('/', upload.fields([
//   { name: 'melliImage', maxCount: 1 },
//   { name: 'avatar', maxCount: 1 }
// ]), authController.register);

// router.get('/', (req, res) => {
//   res.send('Auth route working!');
// });

// module.exports = router;

// const express = require('express');
// const router = express.Router();
// const multer = require('multer');
// const path = require('path');
// const authController = require('../controllers/authController');
// // const upload = require('../middleware/uploads');

// // تنظیمات ذخیره فایل
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, 'uploads/');
//   },
//   filename: (req, file, cb) => {
//     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
//     const ext = path.extname(file.originalname);
//     cb(null, file.fieldname + '-' + uniqueSuffix + ext);
//   }
// });

// // فیلتر کردن فقط فایل‌های تصویر
// const fileFilter = (req, file, cb) => {
//   if (file.mimetype.startsWith('image/')) {
//     cb(null, true);
//   } else {
//     cb(new Error('فقط فایل‌های تصویری مجاز هستند!'), false);
//   }
// };

// const upload = multer({ storage, fileFilter });

// // دریافت دو فایل همزمان
// router.post(
//   '/',
//   upload.fields([
//     { name: 'melliImage', maxCount: 1 },
//     { name: 'avatar', maxCount: 1 }
//   ]),
//   authController.register
// );

// // تست
// router.get('/', (req, res) => {
//   res.send('Auth route working!');
// });

// // router.post('/login', loginUser);

// module.exports = router;

// const express  = require('express');
// const multer   = require('multer');
// const path     = require('path');
// const { register, login } = require('../controllers/authController');

// const router = express.Router();

// // تنظیمات ذخیره فایل
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, 'uploads/'),
//   filename:    (req, file, cb) => {
//     const ext = path.extname(file.originalname);
//     cb(null, file.fieldname + '-' + Date.now() + ext);
//   }
// });
// const fileFilter = (req, file, cb) => {
//   if (file.mimetype.startsWith('image/')) cb(null, true);
//   else cb(new Error('فقط تصویر مجاز است'), false);
// };
// const upload = multer({ storage, fileFilter });

// // R E G I S T E R
// // دریافت دو فایل: melliImage و avatar
// router.post(
//   '/register',
//   upload.fields([
//     { name: 'melliImage', maxCount: 1 },
//     { name: 'avatar',     maxCount: 1 }
//   ]),
//   register
// );

// // L O G I N
// router.post('/login', login);

// module.exports = router;


const express = require('express');
const router  = express.Router();
const multer  = require('multer');
const path    = require('path');
const authCtrl = require('../controllers/authController');

// تنظیمات multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename:    (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + Date.now() + ext);
  }
});
const upload = multer({ storage });

// ثبت‌نام
router.post(
  '/register',
  upload.fields([
    { name: 'avatar', maxCount: 1 },
    { name: 'melliImage', maxCount: 1 }
  ]),
  authCtrl.register
);

// ورود
router.post('/login', authCtrl.login);

module.exports = router;
