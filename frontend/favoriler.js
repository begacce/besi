document.addEventListener("DOMContentLoaded", () => {
  const favoriteList = document.getElementById("favoriteList");
  const currentUser = sessionStorage.getItem("userEmail");
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  const userFavorites = favorites.filter(ad => ad.favoritedBy === currentUser);

  if (userFavorites.length === 0) {
    favoriteList.innerHTML = "<p>Henüz favori ilanınız yok.</p>";
    return;
  }

  userFavorites.forEach((ad, index) => {
    const card = document.createElement("div");
    card.className = "ad-card";
    card.innerHTML = `
      <h3>${ad.animalType}</h3>
      <img src="${ad.image || 'images/default.jpg'}" style="width:100%; max-height:200px;" />
      <p><strong>Cinsiyet:</strong> ${ad.gender}</p>
      <p><strong>Yaş:</strong> ${ad.age} ay</p>
      <p><strong>Fiyat:</strong> ₺${ad.price}</p>
      <p><strong>Açıklama:</strong> ${ad.description}</p>
      <p><em>${ad.date}</em></p>
      <button onclick="removeFavorite(${index})" class="btn secondary">Favoriden Kaldır</button>
    `;
    favoriteList.appendChild(card);
  });
});

function removeFavorite(index) {
  const currentUser = sessionStorage.getItem("userEmail");
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  // Sadece o kullanıcıya ait favorileri filtrele
  const userFavorites = favorites.filter(ad => ad.favoritedBy === currentUser);
  const adToRemove = userFavorites[index];

  // Tüm favorilerden bu ilanı kaldır
  const updatedFavorites = favorites.filter(ad => {
    return !(ad.favoritedBy === currentUser &&
             ad.animalType === adToRemove.animalType &&
             ad.description === adToRemove.description &&
             ad.date === adToRemove.date);
  });

  localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  location.reload();
}