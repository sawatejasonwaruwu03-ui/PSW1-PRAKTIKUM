1.teks + 1 menghasilkan "21" karena teks merupakan string. Operator + menggabungkan teks (concatenation).
Number(teks) + 1 menghasilkan 3 karena Number() mengubah string "2" menjadi angka 2, kemudian dijumlahkan dengan 1.
2.typeof teks menunjukkan bahwa tipe datanya adalah string.
typeof Number(teks) menunjukkan bahwa tipe datanya adalah number.
3.Number("abc") menghasilkan NaN karena tulisan "abc" tidak dapat dikonversi menjadi angka.
Number.isFinite(hasil) menghasilkan false karena NaN bukan angka yang valid dan terbatas.
4.Number("") menghasilkan 0.
teks === "" menghasilkan true karena variabel teks berisi string kosong.
5.Percobaan 1 – Prediksi dua hasil
Program menggunakan variabel jumlah dengan nilai "3" yang dikonversi menjadi angka menggunakan Number(). Selanjutnya, program memeriksa apakah jumlah tiket merupakan bilangan bulat menggunakan Number.isInteger() serta memastikan jumlah tiket tidak kurang dari 1 dan tidak lebih dari 5. Jika jumlah tidak memenuhi ketentuan, program menampilkan pesan "Jumlah tidak valid". Jika memenuhi ketentuan, program menghitung total harga tiket dengan mengalikan jumlah tiket dengan Rp10.000.
6.Percobaan 2 – Uji input 0, 1, 5, 6, dan 1.5
Percobaan ini bertujuan menguji beberapa jumlah tiket untuk mengetahui apakah validasi berjalan dengan benar. Input 0 tidak valid karena kurang dari batas minimum, input 1 dan 5 valid karena berada dalam rentang yang diperbolehkan, sedangkan input 6 tidak valid karena melebihi batas maksimum. Input 1.5 juga tidak valid karena bukan bilangan bulat. Dengan demikian, program hanya menerima jumlah tiket berupa bilangan bulat dari 1 sampai 5.
7.Percobaan 3 – Ganti sumber dengan abc
Pada percobaan ini, nilai input "3" diganti menjadi "abc". Fungsi Number() tidak dapat mengubah teks tersebut menjadi angka sehingga menghasilkan NaN (Not a Number). Ketika diperiksa menggunakan Number.isInteger(), hasilnya adalah false. Oleh karena itu, program menampilkan pesan "Jumlah tidak valid" karena input yang dimasukkan bukan angka yang memenuhi ketentuan.
8.Percobaan 3 item:Percobaan ini bertujuan menampilkan tiga item yang terdapat dalam array menggunakan perulangan for...of. Program membaca isi array secara berurutan, dimulai dari HTML, CSS, hingga Audit. Setiap item ditampilkan menggunakan console.log(). Hasilnya, terdapat tiga keluaran sesuai dengan jumlah item dalam array.
9.Percobaan array kosong:Pada percobaan ini, array judul dibuat kosong tanpa memiliki item. Ketika perulangan for...of dijalankan, program tidak menemukan data yang dapat diproses sehingga perulangan tidak menghasilkan keluaran apa pun. Hal ini menunjukkan bahwa perulangan for...of akan berjalan sesuai dengan jumlah item yang tersedia di dalam array.
10.Percobaan 4 item :Pada percobaan ini, ditambahkan satu item baru yaitu JavaScript ke dalam array yang sebelumnya berisi tiga item. Perulangan for...of secara otomatis membaca seluruh isi array, termasuk item yang baru ditambahkan. Hasilnya, program menampilkan empat judul secara berurutan tanpa perlu mengubah struktur perulangannya.