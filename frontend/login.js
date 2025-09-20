document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const message = document.getElementById("loginMessage");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
      showMessage("Lütfen tüm alanları doldurun.", "red");
      return;
    }

    const usersJSON = localStorage.getItem("users");
    const users = usersJSON ? JSON.parse(usersJSON) : [];

    const matchedUser = users.find(user => user.email === email && user.password === password);

    if (matchedUser) {
      sessionStorage.setItem("loggedIn", "true");
      sessionStorage.setItem("userName", matchedUser.name);
      sessionStorage.setItem("userEmail", matchedUser.email); // 🔑 Eklendi
      showMessage("Giriş başarılı! Yönlendiriliyorsunuz...", "green");
      setTimeout(() => window.location.href = "profil.html", 1500);
    } else {
      showMessage("E-posta veya şifre hatalı.", "red");
    }
  });

  function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
  }
});