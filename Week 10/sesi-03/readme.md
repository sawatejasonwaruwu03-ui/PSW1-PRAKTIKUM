FORM INPUT
 Menambahkan elemen <form> dengan id form-peserta.
 Membuat label Nama (wajib) yang terhubung dengan input menggunakan atribut for="nama".
 Menambahkan elemen <input> dengan atribut id="nama" dan name="nama".
 Menggunakan atribut required agar input wajib diisi.
 Menambahkan tombol Tambah dengan tipe submit.
Tambah Peserta
 Memilih elemen form menggunakan document.querySelector("#form-peserta").
 Membuat variabel berikutnya dengan nilai awal 3 sebagai penghitung ID peserta.
 Menggunakan addEventListener("submit") untuk menangani pengiriman form.
 Menggunakan event.preventDefault() agar halaman tidak melakukan reload ketika form dikirim.
 Mengambil nama yang dimasukkan menggunakan FormData(form).get("nama").
 Menggunakan trim() untuk menghapus spasi di awal dan akhir nama.
 Menambahkan kondisi untuk memeriksa apakah nama kosong.
 Menambahkan peserta baru ke array menggunakan peserta.push().
 Memanggil render() untuk memperbarui tampilan daftar peserta.
 Menggunakan form.reset() untuk mengosongkan kembali kolom input.
Tombol Hapus Saat Render
 Membuka fungsi render() pada file main.js.
 Membuat elemen tombol menggunakan document.createElement("button") di dalam perulangan for.
 Mengatur tipe tombol menggunakan btn.type = "button".
 Memberikan tulisan Hapus menggunakan btn.textContent = "Hapus".
 Menambahkan atribut data-id menggunakan btn.dataset.id = String(p.id).
 Memasukkan tombol ke dalam elemen li menggunakan li.append(btn).
 Menjalankan kembali fungsi render untuk memperbarui tampilan daftar peserta.
Delegation dan Pengujian
 Memasang event listener click pada elemen daftar menggunakan addEventListener().
 Menggunakan event.target.closest("button[data-id]") untuk menemukan tombol Hapus yang diklik.
 Memeriksa tombol menggunakan kondisi if (!btn || !daftar.contains(btn)) return.
 Mengambil ID peserta dari atribut data-id dan mengubahnya menjadi angka menggunakan Number().
 Menggunakan filter() untuk menghapus peserta berdasarkan ID yang dipilih.
 Memanggil fungsi render() agar tampilan daftar diperbarui setelah penghapusan.