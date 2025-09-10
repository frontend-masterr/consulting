// const fs = require('fs');
// const { v4: uuidv4 } = require('uuid');

// // آدرس دقیق فایل users.json
// const filePath = path.join(__dirname, 'users.json');

// const users = JSON.parse(fs.readFileSync(filePath, 'utf8'));

// const updatedUsers = users.map(u => ({
//   ...u,
//   id: u.id || uuidv4()  // فقط اگر id نداشت اضافه میشه
// }));

// fs.writeFileSync(filePath, JSON.stringify(updatedUsers, null, 2), 'utf8');

// console.log('✅ ID به همه کاربران اضافه شد.');


// const fs = require('fs');
// const path = require('path');
// const { v4: uuidv4 } = require('uuid');

// const filePath = path.join(__dirname, 'data', 'users.json');

// const users = JSON.parse(fs.readFileSync(filePath, 'utf8'));

// users.forEach(user => {
//   if (!user.id) {
//     user.id = uuidv4(); // اگر آیدی نداشت، بساز
//   }
// });

// fs.writeFileSync(filePath, JSON.stringify(users, null, 2), 'utf8');

// console.log('✅ آیدی‌ها با موفقیت به users.json اضافه شدند.');


const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

// مسیر فایل users.json در فولدر data
const filePath = path.join(__dirname, 'data', 'users.json');

try {
  const rawData = fs.readFileSync(filePath, 'utf-8');
  const users = JSON.parse(rawData);

  let modified = false;

  const updatedUsers = users.map(user => {
    if (!user.id) {
      user.id = uuidv4(); // ساخت شناسه یکتا
      modified = true;
    }
    return user;
  });

  if (modified) {
    fs.writeFileSync(filePath, JSON.stringify(updatedUsers, null, 2), 'utf-8');
    console.log('✅ شناسه‌ها با موفقیت اضافه شدند.');
  } else {
    console.log('ℹ️ همه کاربران قبلاً شناسه داشته‌اند. نیازی به تغییر نبود.');
  }

} catch (err) {
  console.error('❌ خطا در خواندن یا نوشتن فایل:', err.message);
}