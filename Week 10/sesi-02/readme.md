Starter DOM
 Membuat elemen HTML berupa <h1>, <p id="pesan">, dan <ul id="daftar">.
 Memilih elemen <h1> dan #daftar menggunakan document.querySelector().
 enguji selector yang salah untuk mengetahui hasil ketika elemen tidak ditemukan.
 Mengembalikan selector ke kondisi yang benar.
 Metode querySelector() digunakan untuk memilih elemen HTML berdasarkan selector CSS. Jika elemen tidak ditemukan, JavaScript akan menghasilkan nilai null.
Teks dan Elemen Baru
 Memilih elemen daftar menggunakan document.querySelector().
 Membuat elemen baru menggunakan document.createElement("li").
 Mengisi elemen menggunakan textContent.
 Memasukkan elemen baru ke dalam daftar menggunakan append().
 Tulisan <b>Rina</b> ditampilkan sebagai teks biasa pada halaman browser. Pada pemeriksaan DOM, teks tersebut tidak membentuk elemen <b> baru.
State dan Render
 Membuat array peserta yang berisi data Rina dan Budi.
 Membuat fungsi render() untuk menampilkan data peserta.
 Menggunakan replaceChildren() untuk menghapus isi daftar sebelumnya.
 Menggunakan perulangan for...of untuk membaca setiap data peserta.
 Memanggil fungsi render() sebanyak dua kali.Menguji program dengan array kosong.
 Array dapat digunakan sebagai sumber data untuk menampilkan informasi ke halaman web. Fungsi render() bertugas memperbarui tampilan berdasarkan isi array. Penggunaan replaceChildren() memastikan elemen lama dihapus sebelum data ditampilkan kembali sehingga tidak terjadi duplikasi.
Keadaan Kosong (Empty State)
 Menggunakan elemen <p id="pesan"> sebagai tempat menampilkan pesan.
 Menambahkan kondisi pemeriksaan jumlah peserta menggunakan peserta.length.
 Menggunakan ternary operator untuk menentukan pesan yang ditampilkan.
 Menguji program dengan array berisi dan array kosong.
 Empty state digunakan untuk memberikan informasi kepada pengguna ketika tidak terdapat data yang dapat ditampilkan. Dengan menggunakan peserta.length dan ternary operator, pesan dapat ditampilkan secara otomatis sesuai kondisi array.