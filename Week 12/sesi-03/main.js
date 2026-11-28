const form = document.querySelector("#form-peserta");
const namaInput = document.querySelector("#nama");
const daftar = document.querySelector("#daftar");
const pesan = document.querySelector("#pesan");

let peserta = [
  { id: 1, nama: "Rina" },
  { id: 2, nama: "Budi" },
];

let editId = null;
let berikutnya = 3;

function render() {
  daftar.innerHTML = "";

  peserta.forEach(function (p) {
    const li = document.createElement("li");

    li.textContent = p.nama + " ";

    const tombolEdit = document.createElement("button");
    tombolEdit.textContent = "Edit";
    tombolEdit.dataset.id = p.id;
    tombolEdit.dataset.aksi = "edit";

    const tombolHapus = document.createElement("button");
    tombolHapus.textContent = "Hapus";
    tombolHapus.dataset.id = p.id;
    tombolHapus.dataset.aksi = "hapus";

    li.appendChild(tombolEdit);
    li.appendChild(tombolHapus);

    daftar.appendChild(li);
  });
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nama = namaInput.value.trim();

  if (nama === "") {
    pesan.textContent = "Nama harus diisi!";
    return;
  }

  if (editId === null) {
    peserta.push({
      id: berikutnya++,
      nama: nama,
    });

    pesan.textContent = "Peserta berhasil ditambahkan!";
  } else {
    peserta = peserta.map(function (p) {
      if (p.id === editId) {
        return { ...p, nama: nama };
      }
      return p;
    });

    editId = null;
    pesan.textContent = "Nama berhasil diperbarui!";
  }

  form.reset();
  render();
});

daftar.addEventListener("click", function (event) {
  const tombol = event.target.closest("button[data-id]");

  if (!tombol) return;

  const id = Number(tombol.dataset.id);

  if (tombol.dataset.aksi === "edit") {
    const p = peserta.find(function (p) {
      return p.id === id;
    });

    if (!p) return;

    editId = id;
    namaInput.value = p.nama;
    namaInput.focus();
  } else {
    peserta = peserta.filter((p) => p.id !== id);

    render();
    pesan.textContent = "Peserta berhasil dihapus!";
  }
});

render();
