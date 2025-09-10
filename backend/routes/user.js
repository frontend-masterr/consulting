// مسیر: project-root/routes/user.js
// const express = require('express');
// const router = express.Router();
// const upload = require('../middlewares/uploadMiddleware'); // مِدل آپلود
// const userController = require('../controllers/authController'); // کنترلر

// router.post('/upload-profile', upload.single('profileImage'), userController.uploadProfile);

// module.exports = router;


// const express = require('express');
// const router  = express.Router();
// const upload  = require('../middlewares/uploadMiddleware');
// const userController = require('../controllers/authController');

// // ثبت‌نام با آپلود دو فایل: avatar و melliImage
// router.post(
//   '/register',
//   upload.fields([
//     { name: 'avatar', maxCount: 1 },
//     { name: 'melliImage', maxCount: 1 }
//   ]),
//   userController.register
// );

// // لاگینِ ساده
// router.post('/login', userController.login);

// module.exports = router;


// const express = require('express');
// const router = express.Router();
// const multer = require('multer');
// const path = require('path');
// const User = require('../models/userModel');
// const authMiddleware = require('../middlewares/auth'); // اگر نیاز به احراز هویت داری

// // const userController = require('../controllers/authController');


// // تنظیمات multer برای آپلود عکس‌ها
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, 'public/uploads/');
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname));
//   }
// });

// const upload = multer({ storage });

// // 📌 Route آپلود عکس پروفایل
// router.post('/upload-profile', upload.single('avatar'), authMiddleware, async (req, res) => {
//   try {
//     const userId = req.user.id; // از JWT میاد
//     const avatarPath = req.file ? `/uploads/${req.file.filename}` : null;

//     await User.findByIdAndUpdate(userId, { avatar: avatarPath });

//     res.json({ success: true, avatar: avatarPath });
//   } catch (err) {
//     console.error('خطا در آپلود پروفایل:', err);
//     res.status(500).json({ error: 'خطا در سرور' });
//   }
// });

// module.exports = router;


// const express = require('express');
// const router = express.Router();
// const multer = require('multer');
// const path = require('path');
// const fs = require('fs');
// const authMiddleware = require('../middlewares/auth');
// const User = require('../models/userModel');

// // ساخت پوشه اگر نبود
// const uploadPath = path.join(__dirname, '../public/uploads');
// if (!fs.existsSync(uploadPath)) {
//   fs.mkdirSync(uploadPath, { recursive: true });
// }

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, uploadPath);
//   },
//   filename: function (req, file, cb) {
//     const ext = path.extname(file.originalname);
//     cb(null, Date.now() + ext);
//   }
// });

// const upload = multer({ storage });

// router.post('/upload-profile', upload.single('avatar'), (req, res) => {
//   if (!req.file) {
//     return res.status(400).json({ success: false, message: 'No file uploaded' });
//   }

//   const filePath = `/uploads/${req.file.filename}`;
//   res.json({ success: true, avatar: filePath });
// });

// router.get('/', authMiddleware, async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id);
//     if (!user) return res.status(404).json({ message: 'User not found' });
//     res.json({
//       name: user.name,
//       email: user.email,
//       photoUrl: user.avatar  // یا user.photoUrl بسته به مدل شما
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Server error' });
//   }
// });



// module.exports = router;


// const express = require('express');
// const router  = express.Router();
// const multer  = require('multer');
// const path    = require('path');
// const fs      = require('fs');
// const authMiddleware = require('../middlewares/auth');
// const User    = require('../models/userModel');

// // ۱. اطمینان از وجود پوشه‌ی آپلود
// const uploadPath = path.join(__dirname, '../public/uploads');
// if (!fs.existsSync(uploadPath)) {
//   fs.mkdirSync(uploadPath, { recursive: true });
// }

// // ۲. تنظیمات multer
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, uploadPath),
//   filename:    (req, file, cb) => {
//     const ext = path.extname(file.originalname);
//     cb(null, Date.now() + ext);
//   }
// });
// const upload = multer({ storage });

// // ۳. POST /api/user/upload-profile
// router.post(
//   '/upload-profile',
//   authMiddleware,              // احراز هویت
//   upload.single('avatar'),     // دریافت فایل با فیلد avatar
//   async (req, res) => {
//     if (!req.file) {
//       return res.status(400).json({ success: false, message: 'No file uploaded' });
//     }

//     // مسیر عمومی عکس
//     const filePath = `/uploads/${req.file.filename}`;
//     try {
//       // ۴. ذخیره‌ی مسیر عکس در دیتابیس
//       await User.findByIdAndUpdate(req.user.id, { avatar: filePath });

//       // ۵. ارسال پاسخ شامل آدرس جدید
//       return res.json({ success: true, avatar: filePath });
//     } catch (err) {
//       console.error('خطا در ذخیره عکس در کاربر:', err);
//       return res.status(500).json({ success: false, message: 'Server error' });
//     }
//   }
// );

// const resumeStorage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, resumePath); // مسیر ذخیره رزومه‌ها
//   },
//   filename: function (req, file, cb) {
//     const ext = path.extname(file.originalname);
//     cb(null, Date.now() + '_resume' + ext);
//   }
// });
// const uploadResume = multer({ storage: resumeStorage });




// router.post(
//   '/upload-resume',
//   authMiddleware,
//   uploadResume.single('resume'), // فیلدی که در فرانت باید match باشه
//   async (req, res) => {
//     if (!req.file) {
//       return res.status(400).json({ success: false, message: 'رزومه‌ای انتخاب نشده' });
//     }

//     const resumeUrl = `/resumes/${req.file.filename}`;

//     try {
//       await User.findByIdAndUpdate(req.user.id, { resumeFile: resumeUrl });
//       res.json({ success: true, resumeFile: resumeUrl });
//     } catch (err) {
//       console.error('❌ خطا در ذخیره رزومه:', err);
//       res.status(500).json({ success: false, message: 'خطا در سرور' });
//     }
//   }
// );


// // ۶. GET /api/user (دریافت اطلاعات کاربر)
// router.get('/', authMiddleware, async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id);
//     if (!user) return res.status(404).json({ message: 'User not found' });
//     res.json({
//       name:     user.name,
//       email:    user.email,
//       photoUrl: user.avatar  // حتماً همان فیلد avatar را در مدل تعریف کرده باش
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// module.exports = router;


// const express = require('express');
// const router  = express.Router();
// const multer  = require('multer');
// const path    = require('path');
// const fs      = require('fs');
// const authMiddleware = require('../middlewares/auth');
// const User    = require('../models/userModel');

// // مسیر آپلود عکس پروفایل
// const uploadPath = path.join(__dirname, '../public/uploads');
// if (!fs.existsSync(uploadPath)) {
//   fs.mkdirSync(uploadPath, { recursive: true });
// }

// const profileStorage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, uploadPath),
//   filename: (req, file, cb) => {
//     const ext = path.extname(file.originalname);
//     cb(null, Date.now() + ext);
//   }
// });
// const uploadProfile = multer({ storage: profileStorage });

// // مسیر آپلود رزومه
// const resumePath = path.join(__dirname, '../public/resumes');
// if (!fs.existsSync(resumePath)) {
//   fs.mkdirSync(resumePath, { recursive: true });
// }
// const resumeStorage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, resumePath),
//   filename: (req, file, cb) => {
//     const ext = path.extname(file.originalname);
//     cb(null, Date.now() + '_resume' + ext);
//   }
// });
// const uploadResume = multer({ storage: resumeStorage });

// // POST /api/user/upload-profile
// router.post(
//   '/upload-profile',
//   authMiddleware,
//   uploadProfile.single('avatar'),
//   async (req, res) => {
//     if (!req.file) {
//       return res.status(400).json({ success: false, message: 'No file uploaded' });
//     }
//     const filePath = `/uploads/${req.file.filename}`;
//     try {
//       await User.findByIdAndUpdate(req.user.id, { avatar: filePath });
//       return res.json({ success: true, avatar: filePath });
//     } catch (err) {
//       console.error('خطا در ذخیره عکس در کاربر:', err);
//       return res.status(500).json({ success: false, message: 'Server error' });
//     }
//   }
// );

// // POST /api/user/upload-resume
// router.post(
//   '/upload-resume',
//   authMiddleware,
//   uploadResume.single('resume'),
//   async (req, res) => {
//     if (!req.file) {
//       return res.status(400).json({ success: false, message: 'رزومه‌ای انتخاب نشده' });
//     }
//     const resumeUrl = `/resumes/${req.file.filename}`;
//     try {
//       await User.findByIdAndUpdate(req.user.id, { resumeFile: resumeUrl });
//       res.json({ success: true, resumeFile: resumeUrl });
//     } catch (err) {
//       console.error('❌ خطا در ذخیره رزومه:', err);
//       res.status(500).json({ success: false, message: 'خطا در سرور' });
//     }
//   }
// );



// // GET /api/user
// router.get('/', authMiddleware, async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id);
//     if (!user) return res.status(404).json({ message: 'User not found' });
//     res.json({
//       name: user.name,
//       email: user.email,
//       photoUrl: user.avatar,
//       resumeFile: user.resumeFile,
//       aboutYourself: user.aboutYourself,
//       aboutEducation: user.aboutEducation
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// module.exports = router;


// const express = require('express');
// const router  = express.Router();
// const multer  = require('multer');
// const path    = require('path');
// const fs      = require('fs');
// const authMiddleware = require('../middlewares/auth');
// const User    = require('../models/userModel');


// const profileStorage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, uploadPath),
//   filename: (req, file, cb) => {
//     const ext = path.extname(file.originalname);
//     cb(null, Date.now() + ext);
//   }
// });
// const uploadProfile = multer({ storage: profileStorage });

// // ─── ایجاد پوشه برای رزومه ───
// const resumePath = path.join(__dirname, '../public/resumes');
// if (!fs.existsSync(resumePath)) {
//   fs.mkdirSync(resumePath, { recursive: true });
// }

// const uploadPath = path.join(__dirname, '../public/uploads');
// if (!fs.existsSync(uploadPath)) {
//   fs.mkdirSync(uploadPath, { recursive: true });
// }

// const resumeStorage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, resumePath),
//   filename: (req, file, cb) => {
//     const ext = path.extname(file.originalname);
//     cb(null, Date.now() + '_resume' + ext);
//   }
// });
// const uploadResume = multer({ storage: resumeStorage });

// // ─── دریافت اطلاعات کاربر ───
// router.get('/', authMiddleware, async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id);
//     if (!user) return res.status(404).json({ message: 'User not found' });

//     res.json({
//       name: user.name,
//       email: user.email,
//       photoUrl: user.avatar || null,
//       resumeFile: user.resumeFile || null,
//       aboutYourself: user.aboutYourself || '',
//       aboutEducation: user.aboutEducation || ''
//     });
//   } catch (err) {
//     console.error('❌ خطا در دریافت کاربر:', err);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// router.get('/consultant/:id', authMiddleware, async (req, res) => {
//   const { id } = req.params;
//   const c = await User.findById(id).select('name email avatar resumeFile aboutYourself aboutEducation');
//   if (!c) return res.status(404).json({ error: 'مشاور یافت نشد' });
//   res.json({ consultant: c });
// });



// // ─── آپلود تصویر پروفایل ───
// router.post(
//   '/upload-profile',
//   authMiddleware,
//   uploadProfile.single('avatar'),
//   async (req, res) => {
//     if (!req.file) {
//       return res.status(400).json({ success: false, message: 'No file uploaded' });
//     }
//     const filePath = `/uploads/${req.file.filename}`;
//     try {
//       await User.findByIdAndUpdate(req.user.id, { avatar: filePath });
//       return res.json({ success: true, avatar: filePath });
//     } catch (err) {
//       console.error('❌ خطا در ذخیره عکس:', err);
//       return res.status(500).json({ success: false, message: 'Server error' });
//     }
//   }
// );

// // ─── آپلود رزومه به تنهایی ───
// router.post(
//   '/upload-resume',
//   authMiddleware,
//   uploadResume.single('resume'),
//   async (req, res) => {
//     if (!req.file) {
//       return res.status(400).json({ success: false, message: 'رزومه‌ای انتخاب نشده' });
//     }
//     const resumeUrl = `/resumes/${req.file.filename}`;
//     try {
//       await User.findByIdAndUpdate(req.user.id, { resumeFile: resumeUrl });
//       res.json({ success: true, resumeFile: resumeUrl });
//     } catch (err) {
//       console.error('❌ خطا در ذخیره رزومه:', err);
//       res.status(500).json({ success: false, message: 'Server error' });
//     }
//   }
// );

// // ─── ذخیره درباره خود و تحصیلات + رزومه ───
// router.post(
//   '/consultant',
//   authMiddleware,
//   uploadResume.single('resume'),
//   async (req, res) => {
//     try {
//       const { aboutYourself = '', aboutEducation = '' } = req.body;
//       const update = { aboutYourself, aboutEducation };

//       if (req.file) {
//         update.resumeFile = `/resumes/${req.file.filename}`;
//       }

//       await User.findByIdAndUpdate(req.user.id, update);
//       res.json({ success: true, resumeFile: update.resumeFile || null });
//     } catch (err) {
//       console.error('❌ خطا در ذخیره اطلاعات مشاور:', err);
//       res.status(500).json({ success: false, message: 'Server error' });
//     }
//   }
// );

// // GET /api/user/stats => تعداد بازدیدها و رزروها
// router.get('/stats', authMiddleware, async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id);
//     if (!user) return res.status(404).json({ message: 'کاربر پیدا نشد' });

//     res.json({
//       views: user.views || 0,
//       bookings: user.bookings || 0
//     });
//   } catch (err) {
//     console.error('❌ خطا در گرفتن آمار:', err);
//     res.status(500).json({ message: 'خطای سرور' });
//   }
// });

// // GET /api/user/stats
// router.get('/stats', authMiddleware, async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id);
//     // فرض بر اینه که در مدل‌ User فیلدهایی مثل views و bookings داریم
//     res.json({
//       views: user.profileViews || 0,
//       bookings: user.bookingCount || 0
//     });
//   } catch(err) {
//     console.error(err);
//     res.status(500).json({ error: 'Server error' });
//   }
// });



// module.exports = router;


// const express = require('express');
// const router  = express.Router();
// const multer  = require('multer');
// const path    = require('path');
// const fs      = require('fs');
// const authMiddleware = require('../middlewares/auth');
// const User    = require('../models/userModel');


// const profileStorage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, uploadPath),
//   filename: (req, file, cb) => {
//     const ext = path.extname(file.originalname);
//     cb(null, Date.now() + ext);
//   }
// });
// const uploadProfile = multer({ storage: profileStorage });

// // ─── ایجاد پوشه برای رزومه ───
// const resumePath = path.join(__dirname, '../public/resumes');
// if (!fs.existsSync(resumePath)) {
//   fs.mkdirSync(resumePath, { recursive: true });
// }

// const uploadPath = path.join(__dirname, '../public/uploads');
// if (!fs.existsSync(uploadPath)) {
//   fs.mkdirSync(uploadPath, { recursive: true });
// }

// const resumeStorage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, resumePath),
//   filename: (req, file, cb) => {
//     const ext = path.extname(file.originalname);
//     cb(null, Date.now() + '_resume' + ext);
//   }
// });
// const uploadResume = multer({ storage: resumeStorage });

// // ─── دریافت اطلاعات کاربر ───
// router.get('/', authMiddleware, async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id);
//     if (!user) return res.status(404).json({ message: 'User not found' });

//     res.json({
//       name: user.name,
//       email: user.email,
//       photoUrl: user.avatar || null,
//       resumeFile: user.resumeFile || null,
//       aboutYourself: user.aboutYourself || '',
//       aboutEducation: user.aboutEducation || ''
//     });
//   } catch (err) {
//     console.error('❌ خطا در دریافت کاربر:', err);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// router.get('/consultant/:id', authMiddleware, async (req, res) => {
//   const { id } = req.params;
//   const c = await User.findById(id).select('name email avatar resumeFile aboutYourself aboutEducation');
//   if (!c) return res.status(404).json({ error: 'مشاور یافت نشد' });
//   res.json({ consultant: c });
// });



// // ─── آپلود تصویر پروفایل ───
// router.post(
//   '/upload-profile',
//   authMiddleware,
//   uploadProfile.single('avatar'),
//   async (req, res) => {
//     if (!req.file) {
//       return res.status(400).json({ success: false, message: 'No file uploaded' });
//     }
//     const filePath = `/uploads/${req.file.filename}`;
//     try {
//       await User.findByIdAndUpdate(req.user.id, { avatar: filePath });
//       return res.json({ success: true, avatar: filePath });
//     } catch (err) {
//       console.error('❌ خطا در ذخیره عکس:', err);
//       return res.status(500).json({ success: false, message: 'Server error' });
//     }
//   }
// );

// // ─── آپلود رزومه به تنهایی ───
// router.post(
//   '/upload-resume',
//   authMiddleware,
//   uploadResume.single('resume'),
//   async (req, res) => {
//     if (!req.file) {
//       return res.status(400).json({ success: false, message: 'رزومه‌ای انتخاب نشده' });
//     }
//     const resumeUrl = `/resumes/${req.file.filename}`;
//     try {
//       await User.findByIdAndUpdate(req.user.id, { resumeFile: resumeUrl });
//       res.json({ success: true, resumeFile: resumeUrl });
//     } catch (err) {
//       console.error('❌ خطا در ذخیره رزومه:', err);
//       res.status(500).json({ success: false, message: 'Server error' });
//     }
//   }
// );

// // ─── ذخیره درباره خود و تحصیلات + رزومه ───
// router.post(
//   '/consultant',
//   authMiddleware,
//   uploadResume.single('resume'),
//   async (req, res) => {
//     try {
//       const { aboutYourself = '', aboutEducation = '' } = req.body;
//       const update = { aboutYourself, aboutEducation };

//       if (req.file) {
//         update.resumeFile = `/resumes/${req.file.filename}`;
//       }

//       await User.findByIdAndUpdate(req.user.id, update);
//       res.json({ success: true, resumeFile: update.resumeFile || null });
//     } catch (err) {
//       console.error('❌ خطا در ذخیره اطلاعات مشاور:', err);
//       res.status(500).json({ success: false, message: 'Server error' });
//     }
//   }
// );

// // GET /api/user/stats => تعداد بازدیدها و رزروها
// router.get('/stats', authMiddleware, async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id);
//     if (!user) return res.status(404).json({ message: 'کاربر پیدا نشد' });

//     res.json({
//       views: user.views || 0,
//       bookings: user.bookings || 0
//     });
//   } catch (err) {
//     console.error('❌ خطا در گرفتن آمار:', err);
//     res.status(500).json({ message: 'خطای سرور' });
//   }
// });

// // GET /api/user/stats
// router.get('/stats', authMiddleware, async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id);
//     // فرض بر اینه که در مدل‌ User فیلدهایی مثل views و bookings داریم
//     res.json({
//       views: user.profileViews || 0,
//       bookings: user.bookingCount || 0
//     });
//   } catch(err) {
//     console.error(err);
//     res.status(500).json({ error: 'Server error' });
//   }
// });

// // تمام کاربران را برمی‌گرداند (مخصوص جستجو)
// router.get('/all', authMiddleware, async (req, res) => {
//   try {
//     const users = await User.find().select('name email role avatar aboutYourself aboutEducation resumeFile');
//     res.json(users);
//   } catch (err) {
//     console.error('❌ خطا در دریافت لیست کاربران:', err);
//     res.status(500).json({ message: 'خطای سرور' });
//   }
// });


// // GET /api/user/consultant-by-name?name=رضایی
// router.get('/consultant-by-name', async (req, res) => {
//   const { name } = req.query;
//   if (!name) return res.status(400).json({ error: 'نام مشاور لازم است' });

//   const consultant = await User.findOne({ name, role: 'مشاور' }).select('name email avatar resumeFile aboutYourself aboutEducation');
//   if (!consultant) return res.status(404).json({ error: 'مشاور پیدا نشد' });

//   res.json({ consultant });
// });

// module.exports = router;


// ✅ user.js (route backend)
const express = require('express');
const router = express.Router();
const User = require('../models/userModel');
const multer = require('multer');
const path = require('path');
const authMiddleware = require('../middlewares/auth');
const fs = require('fs');

// رزومه
const resumePath = path.join(__dirname, '../public/resumes');
if (!fs.existsSync(resumePath)) fs.mkdirSync(resumePath);
const resumeStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, resumePath),
  filename: (req, file, cb) => cb(null, Date.now() + '_resume' + path.extname(file.originalname))
});
const uploadResume = multer({ storage: resumeStorage });

// آواتار
const uploadPath = path.join(__dirname, '../public/uploads');
if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath);
const profileStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadPath),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const uploadProfile = multer({ storage: profileStorage });

// دریافت اطلاعات خود کاربر
router.get('/', authMiddleware, async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({
    name: user.name,
    email: user.email,
    photoUrl: user.avatar || null,
    resumeFile: user.resumeFile || null,
    aboutYourself: user.aboutYourself || '',
    aboutEducation: user.aboutEducation || ''
  });
});

// دریافت اطلاعات مشاور با آیدی
router.get('/consultant/:id', authMiddleware, async (req, res) => {
  const c = await User.findById(req.params.id).select('name email avatar resumeFile aboutYourself aboutEducation');
  if (!c) return res.status(404).json({ error: 'مشاور یافت نشد' });
  res.json({ consultant: c });
});

// آپلود آواتار
router.post('/upload-profile', authMiddleware, uploadProfile.single('avatar'), async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
  const avatarPath = `/uploads/${req.file.filename}`;
  await User.findByIdAndUpdate(req.user.id, { avatar: avatarPath });
  res.json({ success: true, avatar: avatarPath });
});

// ذخیره اطلاعات مشاور
router.post('/consultant', authMiddleware, uploadResume.single('resume'), async (req, res) => {
  const update = {
    aboutYourself: req.body.aboutYourself || '',
    aboutEducation: req.body.aboutEducation || ''
  };
  if (req.file) update.resumeFile = `/resumes/${req.file.filename}`;
  await User.findByIdAndUpdate(req.user.id, update);
  res.json({ success: true, resumeFile: update.resumeFile || null });
});

module.exports = router;
