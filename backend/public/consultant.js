// document.addEventListener('DOMContentLoaded', () => {
//   const token = localStorage.getItem('token');
//   if (!token) return console.warn('⚠️ No token found. کاربر لاگین نیست');

//   const urlParams = new URLSearchParams(window.location.search);
//   const consultantId = urlParams.get('id');
//   if (!consultantId) return console.warn('❌ شناسه مشاور مشخص نیست');

//   const profileImg     = document.getElementById('profileImage');
//   const nameSpan       = document.getElementById('userName');
//   const emailSpan      = document.getElementById('userEmail');
//   const aboutInput     = document.getElementById('aboutText');
//   const educationInput = document.getElementById('educationText');
//   const resumeLink     = document.getElementById('resumeLink');
//   const resumePreview  = document.getElementById('resumePreview');

//   // دریافت اطلاعات مشاور بر اساس ID
//   fetch(`/api/search/consultants/${consultantId}`, {
//     headers: { Authorization: `Bearer ${token}` }
//   })
//     .then(res => res.json())
//     .then(data => {
//       const user = data.consultant || data; // گاهی API مستقیم مشاور رو برمی‌گردونه، گاهی داخل consultant
//       nameSpan.textContent  = user.name || 'نام نامشخص';
//       emailSpan.textContent = user.email || '';
//       if (user.avatar)       profileImg.src = user.avatar;
//       if (user.aboutYourself)  aboutInput.value = user.aboutYourself;
//       if (user.aboutEducation) educationInput.value = user.aboutEducation;

//       if (user.resumeFile) {
//         resumeLink.href = user.resumeFile;
//         resumeLink.textContent = '📎 مشاهده رزومه';
//         resumeLink.target = '_blank';
//         resumeLink.style.display = 'inline-block';
//       } else {
//         resumeLink.style.display = 'none';
//       }
//     })
//     .catch(err => console.error('❌ خطا در گرفتن اطلاعات مشاور:', err));

//   // چون این صفحه برای مشاهده است، بخش‌های آپلود و ذخیره حذف شده‌اند

//   // منوی اکانت
//   const nameContainer = document.querySelector('.full_name_user');
//   const dropdown = document.querySelector('.list_account_user');
//   if (nameContainer && dropdown) {
//     nameContainer.addEventListener('click', () => {
//       dropdown.classList.toggle('active_account');
//     });
//   }
// });



// document.addEventListener('DOMContentLoaded', () => {
//   const token = localStorage.getItem('token');
//   if (!token) return alert('⚠️ لطفاً وارد شوید');

//   const urlParams = new URLSearchParams(window.location.search);
//   const consultantId = urlParams.get('id');
// //   if (!consultantId) return alert('❌ شناسه مشاور مشخص نیست');

//   // عناصر DOM
//   const profileImg     = document.getElementById('profileImage');
//   const nameSpan       = document.getElementById('userName');
//   const emailSpan      = document.getElementById('userEmail');
//   const aboutInput     = document.getElementById('aboutText');
//   const educationInput = document.getElementById('educationText');
//   const resumeLink     = document.getElementById('resumeLink');
//   const resumePreview  = document.getElementById('resumePreview');

//   // دریافت اطلاعات مشاور
//   fetch(`/api/search/consultants/${consultantId}`, {
//   headers: { Authorization: `Bearer ${token}` }
// })

//     .then(res => {
//       if (!res.ok) throw new Error('مشاور یافت نشد');
//       return res.json();
//     })
//     .then(data => {
//       const user = data.consultant || data;

//       nameSpan.textContent  = user.name || 'نام مشخص نیست';
//       emailSpan.textContent = user.email || '';
//       if (user.avatar)       profileImg.src = user.avatar;
//       if (user.aboutYourself)  aboutInput.value = user.aboutYourself;
//       if (user.aboutEducation) educationInput.value = user.aboutEducation;

//       // رزومه
//       if (user.resumeFile) {
//         resumeLink.href = user.resumeFile;
//         resumeLink.textContent = '📎 مشاهده رزومه';
//         resumeLink.target = '_blank';
//         resumeLink.style.display = 'inline-block';

//         // اگر فایل تصویری بود، پیش‌نمایش
//         const ext = user.resumeFile.split('.').pop().toLowerCase();
//         if (['png', 'jpg', 'jpeg'].includes(ext)) {
//           resumePreview.innerHTML = `<img src="${user.resumeFile}" alt="Resume" style="max-width: 150px; border-radius: 6px;" />`;
//         } else {
//           resumePreview.innerHTML = `<p class="fs_12 text_color_53575A">📄 رزومه پیوست شده است.</p>`;
//         }
//       } else {
//         resumeLink.style.display = 'none';
//         resumePreview.innerHTML = '';
//       }
//     })
//     // .catch(err => {
//     //   console.error('❌ خطا در گرفتن اطلاعات مشاور:', err);
//     //   alert('خطا در دریافت اطلاعات مشاور');
//     // });

//   // باز/بسته کردن منوی کاربر
//   const dropdownTrigger = document.querySelector('.full_name_user');
//   const dropdownMenu = document.querySelector('.list_account_user');
//   dropdownTrigger?.addEventListener('click', () => {
//     dropdownMenu?.classList.toggle('active_account');
//   });
// });


// fetch('/users.json')
//   .then(res => res.json())
//   .then(users => {
//     const consultant = users.find(u => u.id === consultantId && u.role === 'مشاور');
//     if (!consultant) return alert('مشاور پیدا نشد');

//     nameSpan.textContent = consultant.name;
//     emailSpan.textContent = consultant.email;
//     profileImg.src = consultant.avatar || '/default-avatar.png';
//     aboutInput.value = consultant.aboutYourself || '';
//     educationInput.value = consultant.aboutEducation || '';

//     if (consultant.resumeFile) {
//       resumeLink.href = consultant.resumeFile;
//       resumeLink.textContent = '📎 مشاهده رزومه';
//       resumeLink.target = '_blank';
//       resumeLink.style.display = 'inline-block';

//       const ext = consultant.resumeFile.split('.').pop().toLowerCase();
//       if (['png', 'jpg', 'jpeg'].includes(ext)) {
//         resumePreview.innerHTML = `<img src="${consultant.resumeFile}" style="max-width: 150px;" />`;
//       } else {
//         resumePreview.innerHTML = `<p>📄 رزومه پیوست شده است</p>`;
//       }
//     }
//   });


// document.addEventListener('DOMContentLoaded', () => {
//   const urlParams = new URLSearchParams(window.location.search);
//   const nameParam = decodeURIComponent(urlParams.get('name'));

//   fetch(`/api/search/consultants/${consultantId}`, {
//   headers: { Authorization: `Bearer ${token}` }
// })

//     .then(res => res.json())
//     .then(users => {
//       const user = users.find(u => u.role === 'مشاور' && u.name === nameParam);
//       if (!user) return alert('مشاور پیدا نشد');

//       // نمایش اطلاعات
//       document.getElementById('userName').textContent = user.name;
//       document.getElementById('userEmail').textContent = user.email;
//       document.getElementById('profileImage').src = user.avatar || '/default-avatar.png';
//       document.getElementById('aboutText').value = user.aboutYourself || '';
//       document.getElementById('educationText').value = user.aboutEducation || '';

//       const resumeLink = document.getElementById('resumeLink');
//       if (user.resumeFile) {
//         resumeLink.href = user.resumeFile;
//         resumeLink.textContent = '📎 مشاهده رزومه';
//         resumeLink.style.display = 'inline-block';
//       } else {
//         resumeLink.style.display = 'none';
//       }
//     })
//     .catch(err => {
//       console.error('❌ خطا در گرفتن اطلاعات مشاور:', err);
//     });
// });

// document.addEventListener('DOMContentLoaded', () => {
//   const token = localStorage.getItem('token');
//   if (!token) return alert('⚠️ لطفاً ابتدا وارد شوید');

//   const urlParams = new URLSearchParams(window.location.search);
//   const nameParam = decodeURIComponent(urlParams.get('name'));

//   // اگر name خالی بود
//   if (!nameParam) return alert('شناسه مشاور مشخص نیست');

//   // دریافت همه مشاورها و پیدا کردن کسی که name === nameParam
//   fetch('/users.json' + encodeURIComponent(nameParam), {
//     headers: { Authorization: `Bearer ${token}` }
//   })
//     .then(res => res.json())
//     .then(data => {
//       if (!data.results || data.results.length === 0) {
//         return alert('مشاور یافت نشد');
//       }

//       const user = data.results.find(u => u.name === nameParam);
//       if (!user) return alert('مشاور با این نام وجود ندارد');

//       // دریافت اطلاعات کامل مشاور با ID
//       return fetch(`/api/user/consultant/${user._id}`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//     })
//     .then(res => {
//       if (!res) return;
//       return res.json();
//     })
//     .then(data => {
//       const user = data.consultant || data;

//       document.getElementById('userName').textContent = user.name || 'نام نامشخص';
//       document.getElementById('userEmail').textContent = user.email || '';
//       document.getElementById('profileImage').src = user.avatar || '/default-avatar.png';
//       document.getElementById('aboutText').value = user.aboutYourself || '';
//       document.getElementById('educationText').value = user.aboutEducation || '';

//       const resumeLink = document.getElementById('resumeLink');
//       if (user.resumeFile) {
//         resumeLink.href = user.resumeFile;
//         resumeLink.textContent = '📎 مشاهده رزومه';
//         resumeLink.style.display = 'inline-block';
//       } else {
//         resumeLink.style.display = 'none';
//       }
//     })
//     .catch(err => {
//       console.error('❌ خطا در گرفتن اطلاعات مشاور:', err);
//       alert('خطا در دریافت اطلاعات');
//     });
// });


// document.addEventListener('DOMContentLoaded', () => {
//   const name = new URLSearchParams(window.location.search).get('name');
//   const token = localStorage.getItem('token');
//   if (!token || !name) return alert('ورود نامعتبر است');

//   fetch('/api/user/all', {
//     headers: { Authorization: `Bearer ${token}` }
//   })
//     .then(res => res.json())
//     .then(users => {
//       const consultant = users.find(u => u.role === 'مشاور' && u.name === name);
//       if (!consultant) return alert('مشاور یافت نشد');

//       document.getElementById('userName').textContent = consultant.name;
//       document.getElementById('userEmail').textContent = consultant.email;
//       document.getElementById('profileImage').src = consultant.avatar || '/default-avatar.png';
//       document.getElementById('aboutText').value = consultant.aboutYourself || '';
//       document.getElementById('educationText').value = consultant.aboutEducation || '';

//       if (consultant.resumeFile) {
//         const resumeLink = document.getElementById('resumeLink');
//         resumeLink.href = consultant.resumeFile;
//         resumeLink.textContent = '📎 مشاهده رزومه';
//         resumeLink.style.display = 'inline-block';
//         resumeLink.target = '_blank';
//       }
//     })
//     .catch(err => {
//       console.error('❌ خطا در دریافت اطلاعات مشاور:', err);
//       alert('خطای سرور');
//     });
// });



// document.addEventListener('DOMContentLoaded', () => {
//   const urlParams = new URLSearchParams(window.location.search);
//   const nameParam = decodeURIComponent(urlParams.get('name'));

//   if (!nameParam) {
//     alert('❌ نام مشاور مشخص نیست');
//     return;
//   }

//   // عناصر DOM
//   const profileImg     = document.getElementById('profileImage');
//   const nameSpan       = document.getElementById('userName');
//   const emailSpan      = document.getElementById('userEmail');
//   const aboutInput     = document.getElementById('aboutText');
//   const educationInput = document.getElementById('educationText');
//   const resumeLink     = document.getElementById('resumeLink');
//   const resumePreview  = document.getElementById('resumePreview');

//   fetch('/users.json')
//     .then(res => res.json())
//     .then(users => {
//       const user = users.find(u => u.name === nameParam && u.role === 'مشاور');

//       if (!user) {
//         alert('مشاور پیدا نشد');
//         return;
//       }

//       nameSpan.textContent  = user.name || 'نام نامشخص';
//       emailSpan.textContent = user.email || '';
//       profileImg.src        = user.avatar || '/default-avatar.png';
//       aboutInput.value      = user.aboutYourself || '';
//       educationInput.value  = user.aboutEducation || '';

//       if (user.resumeFile) {
//         resumeLink.href        = user.resumeFile;
//         resumeLink.textContent = '📎 مشاهده رزومه';
//         resumeLink.target      = '_blank';
//         resumeLink.style.display = 'inline-block';

//         const ext = user.resumeFile.split('.').pop().toLowerCase();
//         if (['jpg', 'jpeg', 'png'].includes(ext)) {
//           resumePreview.innerHTML = `<img src="${user.resumeFile}" style="max-width:150px;border-radius:8px;margin-top:10px;">`;
//         } else {
//           resumePreview.innerHTML = `<p class="fs_12 text_color_53575A">📄 رزومه پیوست شده است</p>`;
//         }
//       } else {
//         resumeLink.style.display = 'none';
//         resumePreview.innerHTML = '';
//       }
//     })
//     .catch(err => {
//       console.error('❌ خطا در دریافت مشاور:', err);
//       alert('خطا در دریافت اطلاعات مشاور');
//     });

//   // باز و بسته شدن منوی کاربر
//   const nameContainer = document.querySelector('.full_name_user');
//   const dropdown      = document.querySelector('.list_account_user');
//   if (nameContainer && dropdown) {
//     nameContainer.addEventListener('click', () => {
//       dropdown.classList.toggle('active_account');
//     });
//   }
// });


// public/js/consultant.js
// document.addEventListener('DOMContentLoaded', () => {
//   const token = localStorage.getItem('token');
//   const consultantId = new URLSearchParams(window.location.search).get('id');

//   if (!token || !consultantId) return;

//   const nameSpan = document.getElementById('userName');
//   const emailSpan = document.getElementById('userEmail');
//   const profileImg = document.getElementById('profileImage');
//   const aboutInput = document.getElementById('aboutText');
//   const educationInput = document.getElementById('educationText');
//   const resumeLink = document.getElementById('resumeLink');
//   const resumePreview = document.getElementById('resumePreview');

//   fetch(`/api/user/consultant/${consultantId}`, {
//     headers: { Authorization: `Bearer ${token}` }
//   })
//     .then(res => res.json())
//     .then(data => {
//       const c = data.consultant;
//       nameSpan.textContent = c.name;
//       emailSpan.textContent = c.email;
//       profileImg.src = c.avatar || '/default-avatar.png';
//       aboutInput.value = c.aboutYourself || '';
//       educationInput.value = c.aboutEducation || '';

//       if (c.resumeFile) {
//         resumeLink.href = c.resumeFile;
//         resumeLink.textContent = '📎 مشاهده رزومه';
//         resumeLink.style.display = 'inline-block';
//         resumePreview.innerHTML = `<p>فایل رزومه: ${c.resumeFile}</p>`;
//       }
//     })
//     .catch(err => console.error('❌ خطا در دریافت اطلاعات مشاور:', err));
// });





document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('token');
  if (!token) return alert('❌ لطفاً ابتدا وارد شوید');

  const urlParams = new URLSearchParams(window.location.search);
  const consultantId = urlParams.get('id');
  // if (!consultantId) return alert('❌ شناسه مشاور مشخص نیست');

  // عناصر DOM
  const profileImg     = document.getElementById('profileImage');
  const nameSpan       = document.getElementById('userName');
  const emailSpan      = document.getElementById('userEmail');
  const aboutInput     = document.getElementById('aboutText');
  const educationInput = document.getElementById('educationText');
  const resumeLink     = document.getElementById('resumeLink');
  const resumePreview  = document.getElementById('resumePreview');
  const saveBtn        = document.getElementById('saveProfile');
  const uploadInput    = document.getElementById('profileUpload');
  const resumeInput    = document.getElementById('resumeUpload');

  // دریافت اطلاعات مشاور از API
  fetch(`/api/user/consultant/${consultantId}`, {
    headers: { Authorization: `Bearer ${token}` }
  })
    .then(res => res.json())
    .then(data => {
      const user = data.consultant;
      if (!user) {
        alert('❌ مشاور یافت نشد');
        return;
      }

      nameSpan.textContent = user.name || 'نام نامشخص';
      emailSpan.textContent = user.email || '';
      profileImg.src = user.avatar || '/default-avatar.png';
      aboutInput.value = user.aboutYourself || '';
      educationInput.value = user.aboutEducation || '';

      if (user.resumeFile) {
        resumeLink.href = user.resumeFile;
        resumeLink.textContent = '📎 مشاهده رزومه';
        resumeLink.target = '_blank';
        resumeLink.style.display = 'inline-block';

        const ext = user.resumeFile.split('.').pop().toLowerCase();
        if (['jpg', 'jpeg', 'png'].includes(ext)) {
          resumePreview.innerHTML = `<img src="${user.resumeFile}" alt="رزومه" style="max-width:150px;border-radius:8px;margin-top:10px;">`;
        } else {
          resumePreview.innerHTML = `<p class="fs_12 text_color_53575A">📄 رزومه پیوست شده است</p>`;
        }
      } else {
        resumeLink.style.display = 'none';
        resumePreview.innerHTML = '';
      }

      // بررسی اینکه آیا مشاور خودش وارد شده یا کاربر دیگر است
      fetch('/api/user', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(currentUser => {
          if (currentUser._id !== user._id) {
            // اگر مشاور خودش نیست، ویرایش غیرفعال شود
            uploadInput.disabled = true;
            resumeInput.disabled = true;
            aboutInput.readOnly = true;
            educationInput.readOnly = true;
            saveBtn.style.display = 'none';
          }
        });
    })
    .catch(err => {
      // console.error('❌ خطا در دریافت مشاور:', err);
      // alert('خطا در دریافت اطلاعات مشاور');
    });

  // پیش‌نمایش رزومه
  resumeInput?.addEventListener('change', e => {
    const file = e.target.files[0];
    resumePreview.innerHTML = '';
    if (!file) return;

    const ext = file.name.split('.').pop().toLowerCase();
    if (['jpg', 'jpeg', 'png'].includes(ext)) {
      const reader = new FileReader();
      reader.onload = ev => {
        resumePreview.innerHTML = `<img src="${ev.target.result}" alt="رزومه" style="max-width:150px;border-radius:8px;margin-top:10px;">`;
      };
      reader.readAsDataURL(file);
    } else {
      resumePreview.textContent = `📄 ${file.name}`;
    }
  });

  // آپلود عکس پروفایل
  uploadInput?.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = ev => {
      profileImg.src = ev.target.result;
    };
    reader.readAsDataURL(file);

    const formData = new FormData();
    formData.append('avatar', file);

    fetch('/api/user/upload-profile', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    })
      .then(res => res.json())
      .then(data => {
        if (data.avatar) profileImg.src = data.avatar;
      })
      .catch(err => console.error('❌ خطای آپلود تصویر پروفایل:', err));
  });

  // ذخیره اطلاعات
  saveBtn?.addEventListener('click', () => {
    const formData = new FormData();
    formData.append('aboutYourself', aboutInput.value);
    formData.append('aboutEducation', educationInput.value);
    if (resumeInput.files[0]) {
      formData.append('resume', resumeInput.files[0]);
    }

    fetch('/api/user/consultant', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          alert('✅ اطلاعات ذخیره شد');
          if (data.resumeFile) {
            resumeLink.href = data.resumeFile;
            resumeLink.textContent = '📎 مشاهده رزومه';
            resumeLink.target = '_blank';
            resumeLink.style.display = 'inline-block';
          }
        } else {
          alert('❌ خطا در ذخیره اطلاعات');
        }
      })
      .catch(err => console.error('❌ خطا در ذخیره اطلاعات:', err));
  });
});
