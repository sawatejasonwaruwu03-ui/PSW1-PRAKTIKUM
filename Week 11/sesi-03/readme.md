Kegiatan 3 – Loading dan Finally
 Menambahkan fitur loading dan finally pada proses pengambilan data menggunakan Fetch. Tujuannya adalah mencegah pengguna melakukan klik berulang selama proses pemuatan data berlangsung.
 Pada kegiatan ini dilakukan beberapa perubahan pada file main.js, yaitu:
 Menambahkan tombol.disabled = true untuk menonaktifkan tombol selama proses pemuatan data.
 Menambahkan pesan.textContent = "Memuat data..." untuk memberikan informasi kepada pengguna bahwa data sedang dimuat.
 Menambahkan blok finally untuk mengaktifkan kembali tombol setelah proses selesai, baik berhasil maupun gagal.
 Pengujian dilakukan menggunakan fitur Network Throttling pada browser dengan pengaturan Slow 3G.
 Hasil Pengamatan
 1.Proses loading :Tombol menjadi nonaktif ketika data sedang dimuat.
 2.Proses berhasil"Data berhasil ditampilkan dan tombol aktif kembali.
 3.Proses gagal:Pesan gagal ditampilkan dan tombol aktif kembali.

Kegiatan 4 – Empty dan Pesan Sukses
 Membedakan kondisi data berhasil dimuat dengan data kosong (empty). Pengujian dilakukan untuk memastikan bahwa data kosong tidak dianggap sebagai kesalahan.
 Pada kegiatan ini dilakukan perubahan pada bagian pesan setelah data berhasil diproses. Properti data.length digunakan untuk memeriksa jumlah data dalam array.
 Jika array memiliki data, program akan menampilkan jumlah kegiatan yang berhasil dimuat. Jika array kosong, program akan menampilkan pesan "Belum ada kegiatan".

 Kegiatan 5 – Timeout dengan AbortController
 Menambahkan fitur timeout pada proses pengambilan data menggunakan Fetch agar permintaan dapat dibatalkan apabila melewati batas waktu yang telah ditentukan.
 Pada kegiatan ini dilakukan penambahan AbortController untuk mengontrol pembatalan permintaan Fetch. Fungsi setTimeout() digunakan untuk menentukan batas waktu selama 5 detik. Selain itu, properti signal ditambahkan pada Fetch agar permintaan dapat dikendalikan oleh AbortController.
 Pada bagian catch ditambahkan pemeriksaan AbortError untuk membedakan kesalahan akibat timeout dengan kesalahan lainnya. Kemudian, clearTimeout() digunakan pada finally untuk membersihkan timer dan mengaktifkan kembali tombol.

 Kegiatan 6 – Matriks Kegagalan
 Menguji kemampuan program dalam menangani berbagai kondisi kegagalan ketika mengambil data menggunakan Fetch. Pengujian dilakukan terhadap HTTP 404, JSON rusak, struktur data yang salah, kondisi offline, dan jaringan lambat.
 Membuat beberapa file JSON sebagai bahan pengujian, yaitu normal.json, kosong.json, rusak.json, dan salah-bentuk.json.
1.HTTP 404:File tidak ditemukan dan program menampilkan pesan gagal.
2.JSON rusak:Proses parsing gagal karena format JSON tidak valid.
3.Salah bentuk:JSON berhasil dibaca, tetapi data tidak sesuai karena bukan array.
4.Offline:Permintaan Fetch gagal karena koneksi terputus.
5.Jaringan lambat:Loading berlangsung dan timeout ditangani apabila melewati batas waktu.