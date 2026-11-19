Defer:Supaya java script ditunda eksekusi nya sebelum html selesai seluruhnya.Js itu sensitif terhadap error pada html

3.Fixture Stabil
 Membuat data JSON lokal yang dapat dibaca melalui server lokal menggunakan Live Server.
 Membuat folder data di dalam folder sesi-02.
 Membuat file kegiatan.json.
 Mengisi file JSON dengan dua data kegiatan, yaitu HTML dan CSS.
 Menjalankan proyek menggunakan Live Server.
 Membuka URL JSON secara langsung melalui browser untuk memastikan data dapat diakses melalui HTTP.

4.HTML Status dan Daftar
 Membuat struktur HTML sebagai tempat untuk menampilkan status dan daftar kegiatan yang nantinya diperoleh dari file JSON.
 Membuat tombol dengan id muat dan label Muat kegiatan.
 Membuat elemen paragraf dengan id pesan dan atribut role="status".
 Membuat elemen daftar menggunakan tag ul dengan id daftar.
 Menghubungkan file JavaScript menggunakan atribut defer.

5.Fetch dengan Async
 Membuat fungsi asynchronous bernama muat().
 Mengambil file JSON menggunakan fetch().
 Memeriksa respons HTTP menggunakan r.ok.
 Mengubah respons menjadi data JavaScript menggunakan r.json().
 Menampilkan data melalui console.log().
 Menangani kesalahan menggunakan try dan catch.
 Melakukan pengujian menggunakan path yang benar dan path yang tidak ditemukan.

Nomor 6 – Validasi dan Render
 Melakukan validasi terhadap struktur data JSON dan menampilkan data ke halaman HTML menggunakan JavaScript.
 Memeriksa apakah data JSON berbentuk array menggunakan Array.isArray().
 Menghapus daftar sebelumnya menggunakan replaceChildren().
 Melakukan perulangan untuk membaca setiap data kegiatan.
 Memastikan nilai judul bertipe string.
 Membuat elemen <li> menggunakan document.createElement().
 Menampilkan judul kegiatan menggunakan textContent dan append().