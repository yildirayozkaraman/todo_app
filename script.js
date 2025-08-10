const gorevGiris = document.querySelector("#gorev");
const buton = document.querySelector("#ekle"); 
const liste = document.querySelector("#liste");

let gorevler = JSON.parse(localStorage.getItem("gorevler")) || [];

// Görev ekleme fonksiyonu
function gorevEkle(gorevMetni) {
  gorevler.push(gorevMetni);
  localStorage.setItem("gorevler", JSON.stringify(gorevler));
  listeyiGuncelle();
}

// Listeyi yenileme fonksiyonu
function listeyiGuncelle() {
  liste.innerHTML = "";
  gorevler.forEach(g => {
    const li = document.createElement("li");
    li.textContent = g;

    // Tamamlandı işaretleme
    li.addEventListener("click", function () {
      li.classList.toggle("tamamlandi");
    });

    liste.appendChild(li);
  });
}

// Buton tıklama
buton.addEventListener("click", function () {
  const yeniGorev = gorevGiris.value.trim();
  if (yeniGorev !== "") {
    gorevEkle(yeniGorev);
    gorevGiris.value = "";
    gorevGiris.focus();
  }
});

// Sayfa açıldığında listeyi yükle
listeyiGuncelle();
