document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registerForm");
  const message = document.getElementById("registerMessage");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!name || !email || !password) {
      showMessage("Lütfen tüm alanları doldurun.", "red");
      return;
    }

    // Mevcut kullanıcıları al
    const usersJSON = localStorage.getItem("users");
    const users = usersJSON ? JSON.parse(usersJSON) : [];

    // Aynı e-posta ile kayıtlı kullanıcı var mı?
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
      showMessage("Bu e-posta ile zaten kayıt olunmuş.", "red");
      return;
    }

    // Yeni kullanıcıyı ekle
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    showMessage("Kayıt başarılı! Giriş sayfasına yönlendiriliyorsunuz...", "green");
    setTimeout(() => window.location.href = "login.html", 1500);
  });

  function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
  }
});