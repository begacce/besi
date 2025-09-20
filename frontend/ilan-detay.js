document.addEventListener("DOMContentLoaded", () => {
  const isLoggedIn = sessionStorage.getItem("loggedIn") === "true";
  if (!isLoggedIn) {
    window.location.href = "login.html";
  }

  document.getElementById("logoutBtn").addEventListener("click", () => {
    sessionStorage.clear();
    location.reload();
  });

  const imageUpload = document.getElementById("imageUpload");
  const imagePreview = document.getElementById("imagePreview");

  imageUpload.addEventListener("change", () => {
    const file = imageUpload.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        imagePreview.innerHTML = `<img src="${reader.result}" alt="Önizleme" style="max-width: 200px; border-radius: 8px;" />`;
      };
      reader.readAsDataURL(file);
    } else {
      imagePreview.innerHTML = "";
    }
  });

  document.getElementById("adForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const type = document.getElementById("animalType").value.trim();
    const gender = document.getElementById("gender").value;
    const age = document.getElementById("age").value;
    const price = document.getElementById("price").value;
    const description = document.getElementById("description").value.trim();
    const image = imageUpload.files[0];

    if (!type || !gender || !age || !price || !description) {
      document.getElementById("adMessage").textContent = "Lütfen tüm alanları doldurun.";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const newAd = {
        type,
        gender,
        age,
        price,
        description,
        image: reader.result
      };

      const existingAds = JSON.parse(localStorage.getItem("ads") || "[]");
      existingAds.push(newAd);
      localStorage.setItem("ads", JSON.stringify(existingAds));

      document.getElementById("adMessage").textContent = "İlan başarıyla oluşturuldu!";
      document.getElementById("adForm").reset();
      imagePreview.innerHTML = "";
    };

    if (image) {
      reader.readAsDataURL(image);
    } else {
      reader.onload(); // Görsel yoksa yine de kaydet
    }
  });
});