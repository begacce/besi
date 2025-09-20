document.addEventListener("DOMContentLoaded", () => {
  const index = sessionStorage.getItem("editAdIndex");
  const ads = JSON.parse(localStorage.getItem("ads")) || [];
  const ad = ads[index];
  const form = document.getElementById("editForm");
  const message = document.getElementById("editMessage");

  if (!ad) {
    message.textContent = "Düzenlenecek ilan bulunamadı.";
    message.style.color = "red";
    return;
  }

  // Formu doldur
  document.getElementById("animalType").value = ad.animalType;
  document.getElementById("gender").value = ad.gender;
  document.getElementById("age").value = ad.age;
  document.getElementById("price").value = ad.price;
  document.getElementById("description").value = ad.description;

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    ad.animalType = document.getElementById("animalType").value.trim();
    ad.gender = document.getElementById("gender").value;
    ad.age = parseInt(document.getElementById("age").value.trim());
    ad.price = parseFloat(document.getElementById("price").value.trim());
    ad.description = document.getElementById("description").value.trim();

    const imageFile = document.getElementById("imageUpload").files[0];
    if (imageFile) {
      ad.image = await toBase64(imageFile);
    }

    ads[index] = ad;
    localStorage.setItem("ads", JSON.stringify(ads));

    message.textContent = "İlan başarıyla güncellendi!";
    message.style.color = "green";
    setTimeout(() => window.location.href = "ilanlar.html", 1500);
  });

  function toBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
      reader.readAsDataURL(file);
    });
  }
});