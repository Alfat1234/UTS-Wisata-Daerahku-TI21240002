// ========== FORM ULASAN ==========
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formUlasan");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Ambil data input
      const nama = document.getElementById("nama").value.trim();
      const email = document.getElementById("email").value.trim();
      const pesan = document.getElementById("pesan").value.trim();
      const rating = parseInt(document.getElementById("rating").value);

      // Validasi input
      if (!nama || !email || !pesan) {
        alert("Semua kolom harus diisi!");
        return;
      }

      if (rating < 1 || rating > 100 || isNaN(rating)) {
        alert("Rating harus antara 1–100!");
        return;
      }

      // Simpan ke Local Storage
      const ulasanBaru = {
        nama,
        email,
        pesan,
        rating,
        waktu: new Date().toLocaleString()
      };

      const dataLama = JSON.parse(localStorage.getItem("ulasan")) || [];
      dataLama.push(ulasanBaru);
      localStorage.setItem("ulasan", JSON.stringify(dataLama));

      // Tampilkan pesan sukses
      document.getElementById("terimaKasih").style.display = "block";
      form.reset();

      console.log("Ulasan tersimpan:", ulasanBaru);
    });
  }
});

// ========== HITUNG BIAYA ==========
function hitungBiaya(jarakId, hasilId) {
  const jarak = parseFloat(document.getElementById(jarakId).value);
  if (isNaN(jarak) || jarak <= 0) {
    alert("Masukkan jarak yang valid!");
    return;
  }
  const biaya = jarak * 2000;
  document.getElementById(hasilId).innerText =
    `Estimasi biaya perjalanan: Rp ${biaya.toLocaleString("id-ID")}`;
}


// ========== TOGGLE GALERI ==========
function toggleGaleri() {
  const galeri = document.getElementById("galeri");
  const btn = document.getElementById("toggleBtn");
  const isExpanded = btn.dataset.expanded === "true";

  if (!isExpanded) {
    const tambahan = [
      "assets/img/kenawa.jpg",
      "assets/img/fot1.jpg",
      "assets/img/FOT2.jpg",
      "assets/img/istana.jpg",
      "assets/img/wis1.jpg",
      "assets/img/wia4.jpg",
      "assets/img/budaya.jpg",
      "assets/img/bukit.jpg",
      "assets/img/danau.jpg"
    ];

    tambahan.forEach((src) => {
      const div = document.createElement("div");
      div.classList.add("col-md-3", "tambahan");
      div.innerHTML = `<img src="${src}" class="img-fluid rounded shadow-sm" alt="Gambar tambahan">`;
      galeri.appendChild(div);
    });

    btn.innerText = "Sembunyikan";
    btn.dataset.expanded = "true";
  } else {
    document.querySelectorAll(".tambahan").forEach(el => el.remove());
    btn.innerText = "Tampilkan Semua";
    btn.dataset.expanded = "false";
  }
}
