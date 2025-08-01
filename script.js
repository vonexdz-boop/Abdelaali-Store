const translations = {
  ar: {
    welcome: "مرحباً بك في متجر عبد العلي",
    desc: "هل تريد الاطلاع على العروض التي نقدمها؟",
    btn: "تسجيل الدخول"
  },
  fr: {
    welcome: "Bienvenue dans la boutique Abdelaali",
    desc: "Souhaitez-vous consulter nos offres ?",
    btn: "Se connecter"
  },
  en: {
    welcome: "Welcome to Abdelaali Store",
    desc: "Would you like to check our offers?",
    btn: "Login"
  }
};

function changeLanguage() {
  const lang = document.getElementById("langSelect").value;
  document.getElementById("welcome").innerText = translations[lang].welcome;
  document.getElementById("desc").innerText = translations[lang].desc;
  document.getElementById("btnText").innerText = translations[lang].btn;
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
}

function toggleTheme() {
  document.body.classList.toggle("light");
}

function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user && pass) {
    document.getElementById("mainBox").innerHTML = `
      <h2>🎉 مرحباً ${user}!</h2>
      <p>تم تسجيل الدخول بنجاح. 👋</p>

      <div class="mt-4">
        <input type="text" class="form-control search-box" placeholder="ابحث عن منتج...">
      </div>

      <div style="margin-top: 60px; color: #ccc; font-size: 1.2em;">
        لا توجد منتجات متوفرة حالياً.
      </div>

      <div class="social-footer">
        <a href="https://www.instagram.com/abdelaali_d.z" target="_blank" style="color: #ccc; text-decoration: none;">
          📷 Instagram: <strong>@abdelaali_d.z</strong>
        </a>
      </div>
    `;
  } else {
    alert("يرجى إدخال اسم المستخدم وكلمة السر.");
  }
}