// exports.register = (req, res) => {
//     res.send('Register controller working!');
//   };


  // const User = require('../models/userModel');

  // exports.register = async (req, res) => {
  //   try {
  //     const { name, number, email, password } = req.body;
  //     const shaba = req.body.password;  // چون توی فرم، input شماره شبا رو class "password" گذاشتی!
  //     const melliImage = req.file.filename;
  
  //     const newUser = new User({
  //       name,
  //       email,
  //       password: number,
  //       shaba,
  //       melliImage
  //     });
  
  //     await newUser.save();
  //     res.send('ثبت‌نام با موفقیت انجام شد!');
  //   } catch (err) {
  //     console.error(err);
  //     res.status(500).send('خطا در ثبت‌نام');
  //   }
  // };
  

// const fs = require('fs');
// const path = require('path');

// exports.register = (req, res) => {
//   try {
//     const { name, email, password, role } = req.body;
//     const melliImage = req.files?.melliImage?.[0];
//     const avatar = req.files?.avatar?.[0];

//     // اعتبارسنجی اولیه
//     if (!name || !email || !password || !role) {
//       return res.status(400).json({ message: 'لطفا تمام فیلدها را پر کنید' });
//     }

//     // بررسی وجود فایل کارت ملی
//     if (!melliImage) {
//       return res.status(400).json({ message: 'آپلود کارت ملی الزامی است' });
//     }

//     // اگر لازم بود ذخیره اطلاعات در دیتابیس انجام میشه (فعلاً فقط نمایش)
//     const userData = {
//       name,
//       email,
//       password, // ⚠️ رمز عبور را در حالت واقعی هش کن
//       role,
//       melliImagePath: melliImage.path,
//       avatarPath: avatar ? avatar.path : null
//     };

//     console.log('ثبت نام موفق:', userData);

//     res.status(201).json({
//       message: 'ثبت نام با موفقیت انجام شد',
//       user: userData
//     });

//   } catch (err) {
//     console.error('خطا در ثبت نام:', err);
//     res.status(500).json({ message: 'خطای سرور در ثبت نام' });
//   }
// };

// const User = require('../models/user'); // آدرس دقیق مدل‌ات رو بذار
// const path = require('path');

// const register = async (req, res) => {
//   try {
//     const { name, email, number, password, role } = req.body;
//     const avatarFile = req.files?.avatar?.[0];
//     const melliFile = req.files?.melliImage?.[0];

//     // نمایش اطلاعات در کنسول برای تست
//     console.log('اطلاعات ورودی:', { name, email, number, password, role });
//     console.log('فایل آواتار:', avatarFile);
//     console.log('فایل کارت ملی:', melliFile);

//     const avatarPath = avatarFile ? `uploads/${avatarFile.filename}` : null;
//     const melliPath = melliFile ? `uploads/${melliFile.filename}` : null;

//     // ساخت و ذخیره کاربر
//     const newUser = new User({
//       name,
//       email,
//       number,
//       password, // در نسخه واقعی حتماً رمز رو هش کن
//       role,
//       avatar: avatarPath,
//       melliImage: melliPath
//     });

//     await newUser.save();

//     res.status(201).json({ message: 'ثبت‌نام با موفقیت انجام شد.' });
//   } catch (err) {
//     console.error('خطا در ثبت‌نام:', err);
//     res.status(500).json({ error: 'خطایی در ثبت‌نام رخ داد.' });
//   }
// };

// module.exports = { register };

// const fs = require('fs');
// const path = require('path');
// const User = require('../models/userModel');
// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');


// const register = async (req, res) => {
//   try {
//     const { name, email, number, password, role } = req.body;
//     const avatarFile = req.files?.avatar?.[0];
//     const melliFile = req.files?.melliImage?.[0];

//     const avatarPath = avatarFile ? `uploads/${avatarFile.filename}` : null;
//     const melliPath = melliFile ? `uploads/${melliFile.filename}` : null;

//     ساخت شیء کاربر
//     const userData = {
//       name,
//       email,
//       number,
//       password,
//       role,
//       avatar: avatarPath,
//       melliImage: melliPath
//     };

//     ذخیره در MongoDB
//     const newUser = new User(userData);
//     await newUser.save();

//     ذخیره در فایل JSON
//     const filePath = path.join(__dirname, '../data/users.json');
//     let users = [];

//     if (fs.existsSync(filePath)) {
//       const data = fs.readFileSync(filePath, 'utf-8');
//       users = JSON.parse(data);
//     }

//     users.push(userData);

//     fs.writeFileSync(filePath, JSON.stringify(users, null, 2), 'utf-8');

//     res.status(201).json({ message: 'ثبت‌نام با موفقیت انجام شد.' });

//   } catch (err) {
//     console.error('خطا در ثبت‌نام:', err);
//     res.status(500).json({ error: 'خطایی در ثبت‌نام رخ داد.' });
//   }
// };

// module.exports = { register };


// const fs = require('fs');
// const path = require('path');
// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');
// const User = require('../models/userModel');

// // ثبت‌نام کاربر
// const register = async (req, res) => {
//   try {
//     const { name, email, number, password, role } = req.body;
//     const avatarFile = req.files?.avatar?.[0];
//     const melliFile = req.files?.melliImage?.[0];

//     const avatarPath = avatarFile ? `uploads/${avatarFile.filename}` : null;
//     const melliPath = melliFile ? `uploads/${melliFile.filename}` : null;

//     // هش کردن رمز عبور
//     const hashedPassword = await bcrypt.hash(password, 10);

//     const userData = {
//       name,
//       email,
//       number,
//       password: hashedPassword,
//       role,
//       avatar: avatarPath,
//       melliImage: melliPath
//     };

//     // ذخیره در پایگاه‌داده MongoDB
//     const newUser = new User(userData);
//     await newUser.save();

//     // ذخیره در فایل 
//     const filePath = path.join(__dirname, '../data/users.json');
//     let users = [];

//     if (fs.existsSync(filePath)) {
//       const data = fs.readFileSync(filePath, 'utf-8');
//       users = JSON.parse(data);
//     }

//     users.push(userData);
//     fs.writeFileSync(filePath, JSON.stringify(users, null, 2), 'utf-8');

//     res.status(201).json({ message: 'ثبت‌نام با موفقیت انجام شد.' });
//   } catch (err) {
//     console.error('خطا در ثبت‌نام:', err);
//     res.status(500).json({ error: 'خطایی در ثبت‌نام رخ داد.' });
//   }
// };

// // ورود کاربر
// const login = async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     const user = await User.findOne({ email });
//     if (!user) return res.status(404).json({ error: 'کاربری با این ایمیل وجود ندارد.' });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(401).json({ error: 'رمز عبور اشتباه است.' });

//     const token = jwt.sign(
//       { userId: user._id, role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: '7d' }
//     );

//     res.status(200).json({ token, message: 'ورود موفقیت‌آمیز بود.' });
//   } catch (err) {
//     console.error('خطای ورود:', err);
//     res.status(500).json({ error: 'خطای سرور' });
//   }
// };

// module.exports = {
//   register,
//   login
// };


// const bcrypt = require('bcrypt');
// const jwt    = require('jsonwebtoken');
// const User   = require('../models/userModel');

// exports.register = async (req, res) => {
//   try {
//     // فیلدها از body و فایل‌ها از multer
//     const { name, email, password, shaba, role } = req.body;
//     const avatarFile = req.files?.avatar?.[0];
//     const melliFile  = req.files?.melliImage?.[0];

//     // هش کردن پسورد
//     const hashed = await bcrypt.hash(password, 10);

//     // ساخت مسیر فایل‌ها
//     const avatarPath = avatarFile ? avatarFile.path : null;
//     const melliPath  = melliFile  ? melliFile.path  : null;

//     // ساخت و ذخیره‌ی کاربر
//     const user = new User({
//       name, email, password: hashed, shaba, role,
//       avatar: avatarPath,
//       melliImage: melliPath
//     });
//     await user.save();

//     res.status(201).json({ message: 'ثبت‌نام با موفقیت انجام شد.' });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: 'خطا در ثبت‌نام' });
//   }
// };

// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email });
//     if (!user) return res.status(404).json({ error: 'کاربر یافت نشد' });

//     const ok = await bcrypt.compare(password, user.password);
//     if (!ok) return res.status(400).json({ error: 'رمز عبور اشتباه است' });

//     // ساخت توکن JWT
//     const token = jwt.sign(
//       { id: user._id, role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: '7d' }
//     );
//     res.json({ message: 'ورود موفق', token });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: 'خطای سرور' });
//   }
// };


// const bcrypt = require('bcrypt');
// const jwt    = require('jsonwebtoken');
// const User   = require('../models/userModel');
// const saveUserToFile = require("../utils/saveToFile")

// exports.register = async (req, res) => {
//   try {
//     const { name, email, password, shaba, role } = req.body;
//     // فایل‌های آپلودشده
//     const avatarFile = req.files?.avatar?.[0];
//     const melliFile  = req.files?.melliImage?.[0];

//     // اعتبارسنجی ورودی
//     if (![ 'کاربر','مشاور' ].includes(role)) {
//       return res.status(400).json({ error: 'نقش معتبر نیست' });
//     }

//     // هش کردن پسورد
//     const hashed = await bcrypt.hash(password, 10);

//     // مسیر ذخیره‌شده در فیلد
//     const avatarPath = avatarFile?.path  || null;
//     const melliPath  = melliFile?.path   || null;

//     // ذخیره در MongoDB
//     const user = new User({ name, email, password: hashed, shaba, role, avatar: avatarPath, melliImage: melliPath });
//     await user.save();

//     saveUserToFile({
//     name: user.name,
//     email: user.email,
//     role: user.role,
//     shaba: user.shaba,
//   });

//     res.status(201).json({ message: 'ثبت‌نام با موفقیت انجام شد.' });
//   } catch (err) {
//     console.error('خطا در ثبت‌نام:', err);
//     // اگر ایمیل تکراری باشه
//     if (err.code === 11000) {
//       return res.status(409).json({ error: 'این ایمیل قبلاً ثبت شده است.' });
//     }
//     res.status(500).json({ error: 'خطای سرور در ثبت‌نام' });
//   }
// };

// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email });
//     if (!user) return res.status(404).json({ error: 'کاربری با این ایمیل یافت نشد.' });

//     const ok = await bcrypt.compare(password, user.password);
//     if (!ok) return res.status(401).json({ error: 'رمز عبور اشتباه است.' });

//     // تولید JWT
//     const token = jwt.sign(
//       { id: user._id, role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: '7d' }
//     );

//     // برگرداندن نقش برای فرانت‌اند
//     res.json({ message: 'ورود موفق', token, role: user.role });
//   } catch (err) {
//     console.error('خطا در ورود:', err);
//     res.status(500).json({ error: 'خطای سرور در ورود' });
//   }
// };


const bcrypt = require('bcrypt');
const jwt    = require('jsonwebtoken');
const User   = require('../models/userModel');
const saveUserToFile = require("../utils/saveToFile");

exports.register = async (req, res) => {
  try {
    const { name, email, password, shaba, role } = req.body;
    const avatarFile = req.files?.avatar?.[0];
    const melliFile  = req.files?.melliImage?.[0];

    if (![ 'کاربر','مشاور' ].includes(role)) {
      return res.status(400).json({ error: 'نقش معتبر نیست' });
    }

    const hashed   = await bcrypt.hash(password, 10);
    const avatarPath = avatarFile?.path  || null;
    const melliPath  = melliFile?.path   || null;

    const user = new User({ 
      name, email, password: hashed, shaba, role, 
      avatar: avatarPath, melliImage: melliPath 
    });
    await user.save();

    saveUserToFile({ name: user.name, email: user.email, role: user.role, shaba: user.shaba });

    res.status(201).json({ message: 'ثبت‌نام با موفقیت انجام شد.' });
  } catch (err) {
    console.error('خطا در ثبت‌نام:', err);
    if (err.code === 11000) {
      return res.status(409).json({ error: 'این ایمیل قبلاً ثبت شده است.' });
    }
    res.status(500).json({ error: 'خطای سرور در ثبت‌نام' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: 'کاربری یافت نشد.' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ error: 'رمز عبور اشتباه است.' });

    const token = jwt.sign(
      { id: user._id, role: user.role }, 
      process.env.JWT_SECRET, 
      { expiresIn: '7d' }
    );

    res.json({ message: 'ورود موفق', token, role: user.role });
  } catch (err) {
    console.error('خطا در ورود:', err);
    res.status(500).json({ error: 'خطای سرور در ورود' });
  }
};
