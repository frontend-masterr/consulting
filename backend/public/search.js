// document.addEventListener('DOMContentLoaded', () => {
//   const searchInput = document.getElementById('searchInput');
//   const searchBtn = document.getElementById('searchBtn');
//   const searchResults = document.getElementById('searchResults');
//   const token = localStorage.getItem('token');

//   if (!searchBtn || !searchInput) {
//     console.error('❗ searchBtn یا searchInput پیدا نشد — id ها رو بررسی کن.');
//     return;
//   }

//   searchBtn.addEventListener('click', () => {
//     const q = searchInput.value.trim();
//     if (!q) return;

//     fetch(`/api/search/consultants?q=${encodeURIComponent(q)}`, {
//       headers: { Authorization: `Bearer ${token}` }
//     })
//     .then(res => res.json())
//     .then(data => {
//       searchResults.innerHTML = '';
//       if (!data.results || data.results.length === 0) {
//         searchResults.innerHTML = '<p>مشاوری پیدا نشد.</p>';
//         return;
//       }
//       data.results.forEach(c => {
//         const div = document.createElement('div');
//         div.className = 'consultant_card';
//         div.innerHTML = `
//           <img src="${c.avatar||'/default-avatar.png'}" alt="avatar">
//           <h4>${c.name}</h4><p>${c.email}</p>
//           <a href="/consultant/${c._id}">مشاهده پروفایل</a>
//         `;
//         searchResults.appendChild(div);
//       });
//     })
//     .catch(console.error);
//   });
// });


// document.addEventListener('DOMContentLoaded', () => {
//   const searchInput    = document.getElementById('searchInput');
//   const searchBtn      = document.getElementById('searchBtn');
//   const searchResults  = document.getElementById('searchResults');
//   const token          = localStorage.getItem('token');

//   if (!searchBtn || !searchInput || !searchResults) {
//     console.error('❗ یکی از عناصر جستجو پیدا نشد — لطفاً idهای searchInput، searchBtn، searchResults را بررسی کنید.');
//     return;
//   }

//   searchBtn.addEventListener('click', () => {
//     const q = searchInput.value.trim();
//     if (!q) {
//       searchResults.innerHTML = '<p class="fs_12 text_color_53575A">لطفاً عبارتی برای جستجو وارد کنید.</p>';
//       return;
//     }

//     fetch(`/api/search/consultants?q=${encodeURIComponent(q)}`, {
//       headers: { Authorization: `Bearer ${token}` }
//     })
//     .then(res => res.json())
//     .then(data => {
//       searchResults.innerHTML = '';
//       if (!data.results || data.results.length === 0) {
//         searchResults.innerHTML = '<p class="fs_12 text_color_danger">مشاوری پیدا نشد.</p>';
//         return;
//       }

//       data.results.forEach(c => {
//         const div = document.createElement('div');
//         div.className = 'consultant_card';
//         div.innerHTML = `
//           <img src="${c.avatar || '/default-avatar.png'}" alt="avatar" style="width: 50px; height: 50px; border-radius: 50%;" />
//           <h4>${c.name}</h4>
//           <p>${c.email}</p>
//           <a href="/consultant.html?id=${c._id}" class="fs_12 text_color_primary">مشاهده پروفایل</a>
//         `;
//         searchResults.appendChild(div);
//       });
//     })
//     .catch(err => {
//       console.error('❌ خطا در جستجو:', err);
//       searchResults.innerHTML = '<p class="fs_12 text_color_danger">خطا در ارتباط با سرور</p>';
//     });
//   });
// });


// searchBtn.addEventListener('click', () => {
//   const q = searchInput.value.trim();
//   if (!q) return;

//   fetch(`/api/search/consultants?q=${encodeURIComponent(q)}`, {
//     headers: { Authorization: `Bearer ${token}` }
//   })
//     .then(res => res.json())
//     .then(data => {
//       searchResults.innerHTML = '';
//       if (!data.results.length) {
//         searchResults.innerHTML = '<p>مشاوری یافت نشد.</p>';
//         return;
//       }
//       data.results.forEach(c => {
//         const div = document.createElement('div');
//         div.className = 'consultant_card';
//         div.innerHTML = `
//           <img src="${c.avatar||'/default-avatar.png'}" alt="avatar" />
//           <h4>${c.name}</h4>
//           <p>${c.email}</p>
//           <a href="#" data-id="${c._id}">مشاهده پروفایل</a>
//         `;
//         searchResults.appendChild(div);

//         div.querySelector('a').addEventListener('click', e => {
//           e.preventDefault();
//           const id = e.target.dataset.id;
//           fetch(`/api/user/consultant/${id}`, {
//             headers: { Authorization: `Bearer ${token}` }
//           })
//           .then(r => r.json())
//           .then(res => {
//             if (res.consultant) {
//               const c = res.consultant;
//               // نمایش اطلاعات مشاور، مثلاً:
//               profileSection.innerHTML = `
//                 <img src="${c.avatar||'/default-avatar.png'}" alt="" />
//                 <h3>${c.name}</h3>
//                 <p>${c.email}</p>
//                 <p>${c.aboutYourself||''}</p>
//                 <a href="${c.resumeFile}" target="_blank">📎 رزومه</a>
//               `;
//             }
//           });
//         });
//       });
//     })
//     .catch(console.error);
// });


// document.addEventListener('DOMContentLoaded', () => {
//   const searchInput = document.querySelector('#searchInput');
//   const searchBtn = document.querySelector('#searchBtn');
//   const searchResults = document.getElementById('searchResults');

//   if (!searchInput || !searchBtn || !searchResults) {
//     console.warn('⚠️ عناصر جستجو پیدا نشدند');
//     return;
//   }

//   searchBtn.addEventListener('click', () => {
//     const query = searchInput.value.trim();
//     if (!query) {
//       searchResults.innerHTML = '<p>لطفاً عبارتی برای جستجو وارد کنید.</p>';
//       return;
//     }

//     fetch('/users.json')
//       .then(res => res.json())
//       .then(data => {
//         const results = data.filter(u =>
//           u.role === 'مشاور' && u.name.includes(query)
//         );

//         if (!results.length) {
//           searchResults.innerHTML = '<p>مشاوری یافت نشد.</p>';
//           return;
//         }

//         searchResults.innerHTML = ''; // پاک کردن نتایج قبلی

//         results.forEach(c => {
//           const card = document.createElement('div');
//           card.className = 'consultant_card';
//           card.innerHTML = `
//             <img src="${c.avatar || '/default-avatar.png'}" alt="avatar" />
//             <h4>${c.name}</h4>
//             <p>${c.email}</p>
//             <a href="/consultant.html?id=${c.id}">مشاهده پروفایل</a>
//           `;
//           searchResults.appendChild(card);
//         });
//       })
//       .catch(err => {
//         console.error('❌ خطا در دریافت مشاوران:', err);
//         searchResults.innerHTML = '<p>خطا در جستجو.</p>';
//       });
//   });
// });

// document.addEventListener('DOMContentLoaded', () => {
//   const searchInput = document.querySelector('#searchInput');
//   const searchBtn = document.querySelector('#searchBtn');
//   const searchResults = document.getElementById('searchResults');

//   if (!searchInput || !searchBtn || !searchResults) {
//     console.warn('⚠️ عناصر جستجو پیدا نشدند');
//     return;
//   }

//   searchBtn.addEventListener('click', () => {
//     const query = searchInput.value.trim();
//     if (!query) {
//       searchResults.innerHTML = '<p>لطفاً عبارتی برای جستجو وارد کنید.</p>';
//       return;
//     }

//     fetch(`/api/search/consultants?q=${encodeURIComponent(q)}`, {
//       headers: { Authorization: `Bearer ${token}` }
//     })
//       .then(res => res.json())
//       .then(users => {
//         const results = users.filter(u =>
//           u.role === 'مشاور' && u.name.includes(query)
//         );

//         if (!results.length) {
//           searchResults.innerHTML = '<p>مشاوری یافت نشد.</p>';
//           return;
//         }

//         searchResults.innerHTML = ''; // پاک کردن نتایج قبلی

//         results.forEach(c => {
//           const encodedName = encodeURIComponent(c.name);
//           const card = document.createElement('div');
//           card.className = 'consultant_card';
//           card.innerHTML = `
//             <img src="${c.avatar || '/default-avatar.png'}" alt="avatar" style="width: 60px; height: 60px; border-radius: 50%;">
//             <h4>${c.name}</h4>
//             <p>${c.email}</p>
//             <a href="/consultant.html?name=${encodedName}" class="view_link">مشاهده پروفایل</a>
//           `;
//           searchResults.appendChild(card);
//         });
//       })
//       .catch(err => {
//         console.error('❌ خطا در دریافت مشاوران:', err);
//         searchResults.innerHTML = '<p>خطا در جستجو.</p>';
//       });
//   });
// });


document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.querySelector('#searchInput');
  const searchBtn = document.querySelector('#searchBtn');
  const searchResults = document.getElementById('searchResults');

  if (!searchInput || !searchBtn || !searchResults) {
    console.warn('❗ عناصر جستجو پیدا نشدند.');
    return;
  }

  searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (!query) {
      searchResults.innerHTML = '<p>لطفاً عبارتی وارد کنید.</p>';
      return;
    }

    // جستجوی مشاور از API
    fetch(`/api/search/consultants?q=${encodeURIComponent(query)}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
      .then(res => res.json())
      .then(data => {
        searchResults.innerHTML = '';
        if (!data.results || data.results.length === 0) {
          searchResults.innerHTML = '<p>مشاوری یافت نشد.</p>';
          return;
        }

        // نمایش مشاوران
        data.results.forEach(c => {
          const card = document.createElement('div');
          card.className = 'consultant_card';
          card.innerHTML = `
            <img src="${c.avatar || '/default-avatar.png'}" alt="مشاور" width="60" height="60" style="border-radius: 50%;">
            <h4 style="color:#fff;">${c.name}</h4>
            <p></p>
            
              <a href="/consultant-preview.html?id=${c._id}" style="color:#fff;">مشاهده پروفایل</a>
          `;
          searchResults.appendChild(card);
        });
      })
      .catch(err => {
        console.error('❌ خطا در جستجو:', err);
        searchResults.innerHTML = '<p>خطا در دریافت اطلاعات</p>';
      });
  });
});

// public/js/search.js
// document.addEventListener('DOMContentLoaded', () => {
//   const token = localStorage.getItem('token');
//   const searchInput = document.getElementById('searchInput');
//   const searchBtn = document.getElementById('searchBtn');
//   const searchResults = document.getElementById('searchResults');

//   searchBtn.addEventListener('click', () => {
//     const q = searchInput.value.trim();
//     if (!q) {
//       searchResults.innerHTML = '<p>عبارتی برای جستجو وارد کنید.</p>';
//       return;
//     }

//     fetch(`/api/search/consultants?q=${encodeURIComponent(q)}`, {
//       headers: { Authorization: `Bearer ${token}` }
//     })
//       .then(res => res.json())
//       .then(data => {
//         searchResults.innerHTML = '';
//         if (!data.results.length) {
//           searchResults.innerHTML = '<p>مشاوری پیدا نشد.</p>';
//           return;
//         }

//         data.results.forEach(c => {
//           const div = document.createElement('div');
//           div.innerHTML = `
//             <img src="${c.avatar || '/default-avatar.png'}" />
//             <h4>${c.name}</h4>
//             <p>${c.email}</p>
//             <a href="/consultant.html?id=${c._id}">مشاهده پروفایل</a>
//           `;
//           searchResults.appendChild(div);
//         });
//       })
//       .catch(err => {
//         console.error('❌ خطا در جستجو:', err);
//         searchResults.innerHTML = '<p>خطا در دریافت نتایج</p>';
//       });
//   });
// });


