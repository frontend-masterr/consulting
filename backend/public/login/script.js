// const form = document.querySelector("form"),
//   nameField = form.querySelector(".name-field"),
//   nameInput = nameField.querySelector(".name"),
//   usernameField = form.querySelector(".username-field"),
//   usernameInput = usernameField.querySelector(".username"),
//   emailField = form.querySelector(".email-field"),
//   emailInput = emailField.querySelector(".email"),
//   passField = form.querySelector(".create-password"),
//   passInput = passField.querySelector(".password"),
//   cPassField = form.querySelector(".confirm-password"),
//   cPassInput = cPassField.querySelector(".cPassword");

// function checkEmail() {
//     const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
//     if (!emailInput.value.match(emailPattern)) {
//       return emailField.classList.add("invalid");
//     }
//     emailField.classList.remove("invalid");
//   }

// function createPass() {
//     const passPattern =
//       /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
//     if (!passInput.value.match(passPattern)) {
//       return passField.classList.add("invalid");
//     }
//     passField.classList.remove("invalid");
//   }

//   function confirmPass() {
//     if (passInput.value !== cPassInput.value || cPassInput.value === "") {
//       return cPassField.classList.add("invalid");
//     }
//     cPassField.classList.remove("invalid");
//   }
  
//   رویداد ارسال فرم
//   form.addEventListener("submit", (e) => {
//     e.preventDefault();
//     checkName();
//     checkUsername();
//     checkEmail();
//     createPass();
//     confirmPass();
  
//     if (
//       !nameField.classList.contains("invalid") &&
//       !usernameField.classList.contains("invalid") &&
//       !emailField.classList.contains("invalid") &&
//       !passField.classList.contains("invalid") &&
//       !cPassField.classList.contains("invalid")
//     ) {
//       alert("ثبت نام با موفقیت انجام شد!");
//       form.reset();
//     }
//   });
  
//   رویداد هنگام وارد کردن اطلاعات
//   nameInput.addEventListener("keyup", checkName);
//   usernameInput.addEventListener("keyup", checkUsername);
//   emailInput.addEventListener("keyup", checkEmail);
//   passInput.addEventListener("keyup", createPass);
//   cPassInput.addEventListener("keyup", confirmPass);
  

// document.getElementById('loginForm').addEventListener('submit', async function (e) {
//   e.preventDefault();

//   const email = e.target.email.value;
//   const password = e.target.password.value;

//   try {
//     const res = await fetch('http://localhost:5000/api/auth/login', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json'
//       },
//       body: JSON.stringify({ email, password })
//     });

//     const data = await res.json();

//     if (res.ok) {
//       alert('ورود موفقیت‌آمیز بود!');
//       // ذخیره توکن یا انتقال به داشبورد
//       localStorage.setItem('token', data.token);
//       window.location.href = '/dashboard.html';
//     } else {
//       alert(data.error || 'خطا در ورود');
//     }
//   } catch (err) {
//     alert('ارتباط برقرار نشد!');
//     console.error(err);
//   }
// });


// document.addEventListener("DOMContentLoaded", () => {
//   const form = document.querySelector("form");
//   const emailInput = document.querySelector(".email");
//   const passwordInput = document.querySelector(".password");

//   form.addEventListener("submit", async (e) => {
//     e.preventDefault();

//     const email = emailInput.value.trim();
//     const password = passwordInput.value.trim();

//     try {
//       const response = await fetch("http://localhost:5000/api/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({ email, password })
//       });

//       const data = await response.json();

//       if (response.ok) {
//         alert("ورود موفقیت‌آمیز بود!");
//         // در اینجا می‌تونی ریدایرکت کنی یا پیام بزاری:
//         // window.location.href = "/dashboard.html";
//       } else {
//         alert(data.message || "ورود ناموفق بود");
//       }
//     } catch (err) {
//       console.error("خطا در ارتباط با سرور:", err);
//       alert("ارتباط با سرور برقرار نشد");
//     }
//   });
// });


// document.addEventListener("DOMContentLoaded", () => {
//   const form = document.querySelector("form");
//   const emailInput = document.querySelector(".email");
//   const passwordInput = document.querySelector(".password");

//   form.addEventListener("submit", async (e) => {
//     e.preventDefault();

//     const email = emailInput.value.trim();
//     const password = passwordInput.value.trim();

//     try {
//       const response = await fetch("http://localhost:5000/api/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({ email, password })
//       });

//       const data = await response.json();

//       if (response.ok && data.user) {
//         alert("ورود موفقیت‌آمیز بود!");

//         // ذخیره اطلاعات در لوکال‌استوریج (اختیاری)
//         localStorage.setItem("token", data.token);
//         localStorage.setItem("role", data.user.role);

//         // انتقال به داشبورد مناسب
//         if (data.user.role === "کاربر") {
//           window.location.href = "/dashbord/userdashbord.html";
//         } else if (data.user.role === "مشاور") {
//           window.location.href = "/dashbord/Upload.html";
//         } else {
//           alert("نقش کاربر نامشخص است.");
//         }

//       } else {
//         alert(data.message || "ورود ناموفق بود");
//       }
//     } catch (err) {
//       console.error("خطا در ارتباط با سرور:", err);
//       alert("ارتباط با سرور برقرار نشد");
//     }
//   });
// });


// document.addEventListener("DOMContentLoaded", () => {
//   const form = document.querySelector("form");
//   const emailInput = document.querySelector(".email");
//   const passwordInput = document.querySelector(".password");

//   form.addEventListener("submit", async (e) => {
//     e.preventDefault();

//     const email = emailInput.value.trim();
//     const password = passwordInput.value.trim();

//     try {
//       const response = await fetch("http://localhost:5000/api/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({ email, password })
//       });

//       const data = await response.json();

//       if (response.ok) {
//         alert("ورود موفقیت‌آمیز بود!");

//         // ذخیره توکن و نقش در localStorage
//         localStorage.setItem("token", data.token);
//         localStorage.setItem("role", data.user.role);

//         // انتقال به صفحه داشبورد متناسب با نقش
//         if (data.user.role === "کاربر") {
//           window.location.href = "/dashboard/user.html";
//         } else if (data.user.role === "مشاور") {
//           window.location.href = "/dashboard/consultant.html";
//         } else {
//           alert("نقش تعریف نشده است!");
//         }

//       } else {
//         alert(data.message || "ورود ناموفق بود");
//       }
//     } catch (err) {
//       console.error("خطا در ارتباط با سرور:", err);
//       alert("ارتباط با سرور برقرار نشد");
//     }
//   });
// });

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  form.addEventListener('submit', async e => {
    e.preventDefault();

    const body = {
      email:    form.querySelector('.email').value.trim(),
      password: form.querySelector('.password').value.trim()
    };

    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (res.ok) {
        // ذخیره توکن و نقش
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', data.role);

        // هدایت به داشبورد
        if (data.role === 'کاربر') {
          window.location.href = '/user.html';
        } else {
          window.location.href = '/consultant.html';
        }
      } else {
        alert(data.error || 'ورود ناموفق');
      }
    } catch (err) {
      console.error(err);
      alert('ارتباط با سرور برقرار نشد');
    }
  });
});
