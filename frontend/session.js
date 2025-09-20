document.addEventListener("DOMContentLoaded", () => {
  const email = sessionStorage.getItem("userEmail");
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const ads = JSON.parse(localStorage.getItem("ads")) || [];

  const currentUser = users.find(user => user.email === email);
  if (!currentUser) {
    window.location.href = "login.html";
    return;
  }

  // Profil bilgilerini göster
  document.getElementById("profileName").textContent = currentUser.name;
  document.getElementById("profileEmail").textContent = currentUser.email;
  document.getElementById("profileUsername").textContent = currentUser.email.split("@")[0];

  document.getElementById("editName").value = currentUser.name;
  document.getElementById("editEmail").value = currentUser.email;
  document.getElementById("editPassword").value = currentUser.password;

  // Profili düzenle formunu aç/kapat
  document.getElementById("toggleEditBtn").addEventListener("click", () => {
    const section = document.getElementById("editSection");
    section.style.display = section.style.display === "none" ? "block" : "none";
  });

  // Bilgileri güncelle
  document.getElementById("editProfileForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const newName = document.getElementById("editName").value.trim();
    const newEmail = document.getElementById("editEmail").value.trim();
    const newPassword = document.getElementById("editPassword").value.trim();
    const message = document.getElementById("editMessage");

    if (!newName || !newEmail || !newPassword) {
      message.textContent = "Lütfen tüm alanları doldurun.";
      message.style.color = "red";
      return;
    }

    const emailTaken = users.some((user, i) => user.email === newEmail && user.email !== email);
    if (emailTaken) {
      message.textContent = "Bu e-posta başka bir kullanıcıya ait.";
      message.style.color = "red";
      return;
    }

    const index = users.findIndex(user => user.email === email);
    users[index] = { name: newName, email: newEmail, password: newPassword };
    localStorage.setItem("users", JSON.stringify(users));
    sessionStorage.setItem("userEmail", newEmail);
    sessionStorage.setItem("userName", newName);

    message.textContent = "Bilgiler güncellendi!";
    message.style.color = "green";
    setTimeout(() => location.reload(), 1000);
  });

  // Kullanıcının ilanlarını listele
  const myAdsContainer = document.getElementById("myAds");
  const myAds = ads.filter(ad => ad.ownerEmail === email);

  if (myAds.length === 0) {
    myAdsContainer.innerHTML = "<p>Henüz ilanınız yok.</p>";
  } else {
    myAds.forEach((ad, index) => {
      const card = document.createElement("div");
      card.className = "ad-card";
      card.innerHTML = `
        <h4>${ad.animalType}</h4>
        <img src="${ad.image || 'images/default.jpg'}" style="width:100%; max-height:200px;" />
        <p><strong>Yaş:</strong> ${ad.age} ay</p>
        <p><strong>Fiyat:</strong> ₺${ad.price}</p>
        <p><strong>Açıklama:</strong> ${ad.description}</p>
        <p><em>${ad.date}</em></p>
        <button onclick="editAd(${index})" class="btn">Düzenle</button>
        <button onclick="deleteAd(${index})" class="btn secondary">Sil</button>
      `;
      myAdsContainer.appendChild(card);
    });
  }

  // Silme fonksiyonu
  window.deleteAd = function (index) {
    const adToDelete = myAds[index];
    const updatedAds = ads.filter(ad => !(ad.ownerEmail === email &&
      ad.animalType === adToDelete.animalType &&
      ad.description === adToDelete.description &&
      ad.date === adToDelete.date));
    localStorage.setItem("ads", JSON.stringify(updatedAds));
    location.reload();
  };

  // Düzenleme yönlendirmesi
  window.editAd = function (index) {
    const globalIndex = ads.findIndex(ad => ad.ownerEmail === email &&
      ad.animalType === myAds[index].animalType &&
      ad.description === myAds[index].description &&
      ad.date === myAds[index].date);
    sessionStorage.setItem("editAdIndex", globalIndex);
    window.location.href = "ilan-duzenle.html";
  };

  // Çıkış
  document.getElementById("logoutBtn").addEventListener("click", () => {
    sessionStorage.clear();
    window.location.href = "login.html";
  });
});