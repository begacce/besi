document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("adForm");
  const message = document.getElementById("adMessage");

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const animalType = document.getElementById("animalType").value.trim();
    const gender = document.getElementById("gender").value;
    const age = document.getElementById("age").value.trim();
    const price = document.getElementById("price").value.trim();
    const description = document.getElementById("description").value.trim();
    const imageFile = document.getElementById("imageUpload").files[0];
    const ownerEmail = sessionStorage.getItem("userEmail");

    if (!animalType || !gender || !age || !price || !description) {
      showMessage("Lütfen tüm alanları doldurun.", "red");
      return;
    }

    let imageBase64 = "";
    if (imageFile) {
      imageBase64 = await toBase64(imageFile);
    }

    const newAd = {
      animalType,
      gender,
      age: parseInt(age),
      price: parseFloat(price),
      description,
      image: imageBase64,
      ownerEmail,
      date: new Date().toLocaleDateString("tr-TR")
    };

    const adsJSON = localStorage.getItem("ads");
    const ads = adsJSON ? JSON.parse(adsJSON) : [];

    ads.push(newAd);
    localStorage.setItem("ads", JSON.stringify(ads));

    showMessage("İlan başarıyla eklendi!", "green");
    form.reset();
  });

  function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
  }

  function toBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
      reader.readAsDataURL(file);
    });
  }
});