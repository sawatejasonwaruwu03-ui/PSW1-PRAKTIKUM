Bagian 3 – Menyiapkan State
 Menambahkan fitur Web Storage menggunakan localStorage agar data peserta dapat disimpan di browser.
 Menambahkan KEY dengan nama pswi.peserta.v1.
 Membuat fungsi simpan() untuk menyimpan data peserta.
 Menambahkan pemanggilan simpan() setelah proses tambah peserta berhasil.
 Menambahkan pemanggilan simpan() setelah proses hapus peserta berhasil.
 Menggunakan JSON.stringify() untuk mengubah array peserta menjadi format JSON.

Bagian 4 – Membaca dan Memvalidasi
 Membaca dan memvalidasi data peserta yang tersimpan di localStorage sebelum ditampilkan pada halaman web.
 Menambahkan fungsi pulihkan() untuk membaca data dari localStorage.
 Menggunakan JSON.parse() untuk mengubah data JSON menjadi array.
 Memvalidasi bentuk data menggunakan Array.isArray().
 Memvalidasi ID dan nama setiap peserta.
 Menggunakan try/catch untuk menangani JSON yang rusak.
 Menampilkan pesan error apabila data lokal tidak sesuai.

Bagian 5 – ID dan Update
 Menyesuaikan penghitung ID peserta setelah pemulihan data dan membuat fungsi untuk mengubah nama peserta berdasarkan ID.
 Menambahkan variabel berikutnya untuk menentukan ID peserta selanjutnya.
 Menggunakan Math.max() untuk mencari ID terbesar.
 Membuat fungsi ubahNama(id, nama) untuk mengubah nama peserta.
 Menggunakan trim() untuk menghilangkan spasi di awal dan akhir nama.
 Menggunakan map() untuk memperbarui nama peserta berdasarkan ID.
 Memanggil simpan() dan render() setelah proses update.

 Bagian 6 – Rusak dan Reset Terarah
 Menguji penanganan data localStorage yang rusak dan menangani kegagalan penyimpanan menggunakan try/catch.
 Memodifikasi fungsi simpan() dengan try/catch.
 Menambahkan pesan error ketika penyimpanan gagal.
 Menggunakan localStorage.setItem() untuk membuat data JSON rusak sebagai bahan pengujian.
 Menggunakan localStorage.removeItem() untuk menghapus hanya key latihan.
 Mengamati batasan aplikasi ketika digunakan pada beberapa tab browser.