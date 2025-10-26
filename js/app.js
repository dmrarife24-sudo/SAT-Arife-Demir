const app = document.getElementById("app");

// Sayfa şablonları
const routes = {
  "/": `
    <h2>Keşfetmeye Başla!</h2>
    <div class="cities">
      ${sehirler
        .map(s => `<a href="#/sehir/${s.id}" class="city-card">${s.ad}</a>`)
        .join("")}
    </div>
  `,
  "/about": `
    <h2>Hakkında</h2>
    <p>Şehir Rotam, Türkiye'nin güzelliklerini keşfetmeni sağlayan dijital bir rehberdir.</p>
  `,
  "/contact": `
    <h2>İletişim</h2>
    <p>Bizimle iletişime geç: <a href="mailto:info@sehirrotam.com">info@sehirrotam.com</a></p>
  `
};

// Router fonksiyonu
function router() {
  const hash = window.location.hash || "#/";
  const path = hash.slice(1);

  // Şehir detay sayfası
  if (path.startsWith("/sehir/")) {
    const sehirId = path.replace("/sehir/", "");
    const sehir = sehirler.find(s => s.id === sehirId);
    if (sehir) {
      app.innerHTML = `
        <h2>${sehir.ad}</h2>
        <p class="city-desc">${sehir.aciklama}</p>

        <div class="city-info">
          <div class="info-box"><h4>🍽️ Neyi Meşhur?</h4><p>${sehir.meshur}</p></div>
          <div class="info-box"><h4>🏛️ Tarihi Bilgi</h4><p>${sehir.tarih}</p></div>
          <div class="info-box"><h4>🎭 Kültürü</h4><p>${sehir.kultur}</p></div>
          <div class="info-box"><h4>🎉 Festivalleri</h4><p>${sehir.festivaller}</p></div>
          <div class="info-box"><h4>📌 İlginç Bilgiler</h4><p>${sehir.ilgincler}</p></div>
          <div class="info-box"><h4>🧭 Ulaşım Bilgisi</h4><p>${sehir.ulasim}</p></div>
        </div>

        <h3>📍 Gezilecek Yerler</h3>
        <ul class="places">
          ${sehir.yerler.map(y => `<li>${y}</li>`).join("")}
        </ul>

        <a href="#/" class="back-btn">← Geri Dön</a>
      `;
      return;
    }
  }

  // Varsayılan sayfayı yükle
  app.innerHTML = routes[path] || `<h2>Sayfa bulunamadı!</h2>`;
}

// Router’ı tetikle
window.addEventListener("hashchange", router);
window.addEventListener("load", router);
