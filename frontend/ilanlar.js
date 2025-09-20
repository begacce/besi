document.addEventListener("DOMContentLoaded", () => {
  const isLoggedIn = sessionStorage.getItem("loggedIn") === "true";
  if (!isLoggedIn) {
    window.location.href = "login.html";
  }

  document.getElementById("logoutBtn").addEventListener("click", () => {
    sessionStorage.clear();
    location.reload();
  });

  const adList = document.getElementById("adList");

  function renderAds(list) {
    adList.innerHTML = "";
    if (list.length === 0) {
      adList.innerHTML = "<p>Filtreye uygun ilan bulunamadı.</p>";
      return;
    }

    list.forEach(ad => {
      const card = document.createElement("div");
      card.className = "ad-card";
      card.innerHTML = `
        <img src="${ad.image}" alt="${ad.type}" />
        <h4>${ad.type} - ${ad.gender}</h4>
        <p>${ad.description}</p>
        <p><strong>Yaş:</strong> ${ad.age} ay</p>
        <p><strong>Fiyat:</strong> ₺${parseInt(ad.price).toLocaleString()}</p>
        <div class="ad-actions">
          <button class="btn">Detay</button>
          <button class="btn secondary">Favori</button>
        </div>
      `;
      adList.appendChild(card);
    });
  }

  const storedAds = JSON.parse(localStorage.getItem("ads") || "[]");
  renderAds(storedAds);

  document.getElementById("applyFilters").addEventListener("click", () => {
    const type = document.getElementById("filterType").value.trim().toLowerCase();
    const gender = document.getElementById("filterGender").value;
    const maxPrice = parseInt(document.getElementById("filterMaxPrice").value);

    const filtered = storedAds.filter(ad => {
      const matchType = type === "" || ad.type.toLowerCase().includes(type);
      const matchGender = gender === "" || ad.gender === gender;
      const matchPrice = isNaN(maxPrice) || parseInt(ad.price) <= maxPrice;
      return matchType && matchGender && matchPrice;
    });

    renderAds(filtered);
  });
});