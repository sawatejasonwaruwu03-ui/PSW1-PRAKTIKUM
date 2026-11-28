Bagian 3 – Regresi dengan Debugger
1. Pengujian Tambah Peserta
Menambahkan peserta bernama Andi.
Peserta Andi muncul dalam daftar.
Andi berhasil ditambahkan ke dalam daftar.
Bukti: 01-tambah-peserta.png

2. Pengujian Update Peserta
Mengubah nama Rina menjadi Rina Putri.
Nama Rina berubah menjadi Rina Putri.
Nama peserta berhasil diperbarui.
Bukti: 02-update-peserta.png

3. Pengujian Hapus Peserta

Menghapus peserta bernama Budi
Peserta Budi hilang dari daftar.
Peserta Budi berhasil dihapus.
Bukti: 03-hapus-peserta.png

4. Pengujian Debugger
Memasang breakpoint sebelum perubahan array.
Program berhenti sehingga nilai id dan array dapat diperiksa.
Nilai id dan array dapat diperiksa melalui DevTools.
Bukti: 04-debugger.png

Bagian 4 – Keamanan dan Aksesibilitas
1. Pemeriksaan Keamanan
 Memeriksa penggunaan textContent untuk menampilkan nama peserta.
 Nama peserta ditampilkan sebagai teks biasa, bukan elemen HTML.
 Nama peserta ditampilkan menggunakan textContent.
2. Pengujian Keyboard
 Menggunakan tombol Tab, Shift+Tab, dan Enter.Semua elemen interaktif dapat digunakan menggunakan keyboard.
 Fokus dapat berpindah menggunakan keyboard dan tombol dapat dijalankan dengan Enter.

Bagian 5 – Baseline Kualitas
Tools: Google Chrome Lighthouse.
Mode: Desktop.
Performance: 100.
Accessibility: 100.
Best Practices: 96.
SEO: 90.
Temuan masalah:
Lighthouse menemukan kesalahan 404 karena file favicon.ico tidak ditemukan.

Bagian 6 – Kesiapan Deployment

1. Pemeriksaan Hosting
HTTPS: Belum diterapkan karena website masih berjalan secara lokal.
Path: File HTML, CSS, JavaScript, dan favicon sudah diperiksa.
Case: Nama file diperiksa agar sesuai dengan pemanggilan pada kode.
Module: Belum menggunakan JavaScript module.
Fetch: Belum menggunakan Fetch API.
Storage Origin: LocalStorage menggunakan origin website masing-masing.
2. Keamanan Data
Website menggunakan data peserta fiktif untuk keperluan praktikum. Tidak terdapat password, API key rahasia, maupun data pribadi mahasiswa.
3. Pengujian Deployment
Website berhasil dijalankan melalui Live Server. Pengujian hosting belum dilakukan sehingga kesiapan deployment dibuktikan melalui server lokal.