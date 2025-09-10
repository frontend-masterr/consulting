// const jwt = require('jsonwebtoken');

// const auth = (req, res, next) => {
//   const authHeader = req.headers.authorization;

//   if (!authHeader || !authHeader.startsWith('Bearer ')) {
//     return res.status(401).json({ error: 'توکن ارسال نشده است.' });
//   }

//   const token = authHeader.split(' ')[1];

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = decoded; // مثلا { id: '...', role: 'مشاور' }
//     next();
//   } catch (err) {
//     return res.status(403).json({ error: 'توکن نامعتبر است.' });
//   }
// };

// // ذخیره اطلاعات درباره خود، تحصیلات و رزومه
// router.post('/consultant-profile', authMiddleware, upload.single('resume'), async (req, res) => {
//   try {
//     const { aboutYourself, aboutEducation } = req.body;

//     const updateData = {
//       aboutYourself,
//       aboutEducation
//     };

//     if (req.file) {
//       updateData.resumeFile = `/uploads/${req.file.filename}`;
//     }

//     await User.findByIdAndUpdate(req.user.id, updateData);

//     res.json({ success: true, ...updateData });
//   } catch (err) {
//     console.error('❌ خطا در ذخیره اطلاعات مشاور:', err);
//     res.status(500).json({ success: false, message: 'Server error' });
//   }
// });


// module.exports = auth;



const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'توکن ارسال نشده است.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id: '...', role: '...' }
    next();
  } catch (err) {
    return res.status(403).json({ error: 'توکن نامعتبر است.' });
  }
};

module.exports = auth;
