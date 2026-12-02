import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum tentang literasi spreadsheet. Angka adalah ilustrasi hitung. Pelajaran sengaja tidak terikat satu
// aplikasi: nama fungsi (SUM, SUMIF, VLOOKUP, XLOOKUP) ada di Excel dan Google Sheets, tetapi ketersediaan fungsi
// tertentu dan tampilan menu bergantung pada aplikasi serta versinya, jadi periksa dokumentasi aplikasi yang kamu pakai.
// Bukan nasihat akuntansi, pajak, atau hukum; data pelanggan termasuk data pribadi yang perlu dijaga.
const lesson = makeLesson('Data & Analitik', ['Data & Analitik', 'Bisnis']);

export const SPREADSHEET_CURRICULUM = buildPath({
  id: 'curriculum-literasi-spreadsheet',
  topic: 'Literasi Spreadsheet untuk Pemilik Usaha: Dari Tabel Rapi sampai Model Sederhana',
  description:
    'Delapan pelajaran agar spreadsheet menjadi alat kerja yang bisa diandalkan: struktur tabel yang rapi, rumus dan referensi sel, membersihkan data, merangkum dengan SUMIF dan tabel pivot, mencari data dengan fungsi pencarian, membuat model sederhana dengan asumsi terpisah, dan mencegah kesalahan. Tidak terikat satu aplikasi, dengan contoh hitungan ilustrasi.',
  stages: [
    {
      title: 'Tabel yang Rapi dan Rumus Dasar',
      lessons: [
        lesson(
          'ss-1-tabel', 'Satu Baris Satu Catatan: Menyusun Tabel yang Mudah Dihitung', 'Pemula', '6 min',
          'Spreadsheet yang mudah dihitung punya judul kolom di satu baris, satu catatan per baris, dan satu jenis isi per kolom. Tampilan cantik boleh menyusul, struktur dulu.',
          'Data Tabular yang Rapi',
          'Seperti buku besar toko: setiap transaksi ditulis pada baris sendiri dengan kolom yang sama, bukan dicampur dalam satu kalimat panjang.',
          'Aturan praktis: (1) satu baris untuk satu kejadian, misalnya satu penjualan; (2) satu kolom untuk satu jenis informasi (tanggal, produk, jumlah, harga); (3) judul kolom pendek dan unik di baris pertama; (4) tanggal ditulis sebagai tanggal dan angka sebagai angka, bukan teks; (5) hindari sel yang digabung, baris kosong di tengah data, dan beberapa informasi dalam satu sel ("Kopi, 2 gelas"); (6) pisahkan data mentah dari laporan ringkasan di lembar berbeda. Gagasan data yang rapi ini dikenal dalam analisis data (misalnya Hadley Wickham, "Tidy Data", 2014) dan sejalan dengan pedoman umum pengelolaan data di spreadsheet. Ini kebiasaan praktik yang memudahkan rumus, filter, dan tabel pivot.',
          'Data x Disiplin', 'Tabel yang rapi sejak awal menghemat jam-jam pembersihan kemudian. Kebiasaan kecil saat mencatat lebih murah daripada memperbaiki ribuan baris.',
          'Catatan Penjualan yang Bisa Dihitung (ilustrasi)', 'Seorang pemilik kedai mencatat penjualan dalam satu kolom bebas: "Senin kopi 2 teh 1". Sulit dijumlahkan. Ia mengubahnya menjadi kolom tanggal, produk, jumlah, dan harga, satu baris per penjualan. Total dan ringkasan per produk kini bisa dihitung dalam hitungan detik.',
          'Satu baris satu catatan, satu kolom satu jenis isi.',
          ['Buka satu spreadsheet lamamu dan periksa apakah ada sel gabungan atau banyak isi dalam satu sel.', 'Rancang kolom untuk pencatatan penjualan atau pengeluaran.', 'Pisahkan lembar data mentah dari lembar laporan.'],
          {
            title: 'Dilema Catatan Bebas', context: 'Kamu mencatat penjualan harian dalam kalimat bebas di satu kolom dan kini ingin menghitung total per produk.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menyusun ulang menjadi tabel dengan kolom tanggal, produk, jumlah, dan harga, satu baris per penjualan, lalu mencatat dengan format itu ke depan.', 'Ringkasan bisa dihitung otomatis dan lebih sedikit kesalahan.', 'Struktur yang rapi memudahkan semua analisis berikutnya.'],
              ['Terus mencatat bebas dan menghitung manual setiap akhir bulan.', 'Waktu terbuang dan kesalahan mudah terjadi.', 'Pencatatan bebas sulit diproses.'],
              ['Menggabungkan sel agar tampilan lebih cantik.', 'Rumus dan filter bermasalah.', 'Sel gabungan mengganggu pengolahan data.'],
            ],
          },
          [
            ['Dalam tabel yang rapi, satu baris mewakili...', ['Seluruh bulan', 'Satu catatan atau kejadian', 'Satu judul', 'Satu warna'], 1, 'Satu baris satu catatan memudahkan penghitungan.'],
            ['Hal yang sebaiknya dihindari dalam data mentah adalah...', ['Judul kolom', 'Sel gabungan dan banyak isi dalam satu sel', 'Angka sebagai angka', 'Tanggal sebagai tanggal'], 1, 'Sel gabungan dan isi campuran menyulitkan rumus.'],
          ],
        ),
        lesson(
          'ss-2-rumus', 'Rumus dan Referensi Sel: Relatif, Absolut, dan Asumsi di Satu Tempat', 'Pemula', '7 min',
          'Rumus menghitung dari sel lain, jadi kalau isi sel berubah hasilnya ikut berubah. Kunci referensi dengan tanda $ untuk nilai yang harus tetap, seperti persentase diskon.',
          'Referensi Relatif dan Absolut',
          'Referensi relatif seperti petunjuk "dua rumah dari sini" yang ikut bergeser bila kamu pindah; referensi absolut seperti alamat lengkap yang selalu menunjuk rumah yang sama.',
          'Rumus dimulai tanda sama dengan, misalnya =B2*C2 untuk jumlah kali harga. Saat disalin ke bawah, referensi relatif bergeser (B3*C3, B4*C4). Bila satu sel harus tetap, kunci dengan tanda dolar: $B$1 tidak bergeser. Contoh ilustrasi: persentase diskon 10% ditulis sekali di sel B1; harga Rp 200.000 menjadi =200000*(1-$B$1) = Rp 180.000 untuk semua baris. Bila diskon berubah menjadi 15%, cukup ubah satu sel, hasilnya 170.000 untuk semua baris. Prinsipnya: jangan menulis angka asumsi langsung di dalam rumus ("angka sihir"); taruh di sel berlabel. Fungsi dasar yang sering dipakai: SUM (jumlah), AVERAGE (rata-rata), MIN, MAX, COUNT, dan IF (bila kondisi).',
          'Rumus x Kejelasan', 'Asumsi yang tersembunyi dalam rumus sulit ditemukan dan diubah. Satu sel berlabel membuat model mudah dibaca orang lain, dan dirimu sendiri bulan depan.',
          'Diskon yang Berubah-ubah (ilustrasi)', 'Seorang pemilik menulis angka diskon di dalam seratus rumus. Saat promo berubah, ia harus mengubah satu per satu dan melewatkan beberapa baris. Setelah memindahkan diskon ke satu sel dan mengunci referensinya dengan $, perubahan promo hanya butuh satu ketikan.',
          'Taruh asumsi di sel berlabel, kunci dengan $.',
          ['Cari rumus yang berisi angka langsung dan pindahkan angka itu ke sel berlabel.', 'Latih menyalin rumus dengan dan tanpa tanda $ untuk melihat bedanya.', 'Beri label jelas pada semua sel asumsi.'],
          {
            title: 'Dilema Angka di Dalam Rumus', context: 'Persentase komisi ditulis langsung di dalam 200 rumus, dan komisi baru akan berlaku bulan depan.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memindahkan persentase komisi ke satu sel berlabel, mengubah rumus agar merujuk ke sel itu dengan $, lalu memeriksa beberapa baris hasilnya.', 'Perubahan berikutnya hanya butuh satu ketikan dan lebih sedikit salah.', 'Asumsi di satu tempat memudahkan perubahan dan pemeriksaan.'],
              ['Mengubah 200 rumus satu per satu.', 'Mudah ada yang terlewat.', 'Pekerjaan berulang rawan salah.'],
              ['Menghapus kolom komisi.', 'Informasi penting hilang.', 'Masalahnya struktur, bukan keberadaan kolom.'],
            ],
          },
          [
            ['Tanda $ pada $B$1 berfungsi untuk...', ['Menunjukkan mata uang', 'Mengunci referensi agar tidak bergeser saat disalin', 'Membulatkan angka', 'Menghapus sel'], 1, 'Referensi absolut tetap menunjuk sel yang sama.'],
            ['Angka asumsi sebaiknya...', ['Ditulis langsung dalam setiap rumus', 'Disimpan di sel berlabel dan dirujuk', 'Disembunyikan', 'Diacak'], 1, 'Agar mudah dibaca dan diubah.'],
          ],
        ),
        lesson(
          'ss-3-bersih', 'Membersihkan Data: Teks yang Menyamar Jadi Angka dan Duplikat', 'Menengah', '7 min',
          'Banyak hasil rumus yang aneh bukan karena rumusnya, melainkan karena datanya: angka tersimpan sebagai teks, spasi tersembunyi, ejaan berbeda, atau baris ganda. Bersihkan dulu sebelum menghitung.',
          'Pembersihan Data',
          'Seperti menyaring beras sebelum dimasak: kerikil kecil yang terlewat bisa merusak seluruh hidangan.',
          'Masalah umum: (1) angka berformat teks, misalnya "Rp 15.000" yang diketik sebagai teks sehingga tidak ikut dijumlahkan; (2) spasi berlebih di depan atau belakang ("Kopi " berbeda dari "Kopi"), yang dapat dirapikan dengan fungsi TRIM; (3) ejaan atau huruf besar-kecil berbeda untuk hal yang sama ("es teh", "Es Teh", "esteh"); (4) baris ganda; (5) format tanggal campur aduk, terutama antara hari-bulan dan bulan-hari. Langkah: simpan salinan data asli, bersihkan di salinan, gunakan fitur hapus duplikat dengan hati-hati, gunakan daftar pilihan (validasi data) agar entri baru seragam, dan periksa hasilnya dengan penghitungan kasar (misalnya jumlah baris sebelum dan sesudah). Nama fitur dan menu berbeda antar aplikasi; cari di bantuan aplikasimu.',
          'Data x Kepercayaan', 'Hasil perhitungan hanya sebaik datanya. Satu kolom bersih lebih berharga daripada rumus rumit di atas data berantakan.',
          'Total yang Tidak Cocok (ilustrasi)', 'Total penjualan di laporan lebih kecil dari total di kas. Setelah dicek, beberapa angka diketik dengan "Rp" sehingga dianggap teks dan tidak terjumlah. Setelah diseragamkan menjadi angka, kedua total cocok.',
          'Bersihkan data dulu, hitung kemudian.',
          ['Salin data asli sebelum membersihkan.', 'Periksa kolom angka: apakah ada yang rata kiri (tanda teks)?', 'Buat daftar pilihan untuk kolom kategori agar entri seragam.'],
          {
            title: 'Dilema Total yang Janggal', context: 'Total di laporanmu terlihat lebih kecil dari yang kamu perkirakan, padahal rumus SUM tampak benar.',
            dilemma: 'Apa yang kamu periksa pertama?',
            choices: [
              ['Memeriksa data: apakah ada angka berformat teks, spasi tersembunyi, atau baris ganda, lalu membandingkan jumlah baris dan total kasar.', 'Kamu menemukan penyebab sebenarnya.', 'Banyak kesalahan berasal dari data, bukan rumus.'],
              ['Mengganti rumus dengan rumus yang lebih rumit.', 'Masalah tetap ada.', 'Rumus tidak bisa memperbaiki data yang kotor.'],
              ['Mengabaikan selisih karena kecil.', 'Kesalahan bisa menumpuk.', 'Selisih kecil bisa menandakan masalah sistematis.'],
            ],
          },
          [
            ['Angka yang diketik sebagai teks biasanya...', ['Ikut dijumlahkan', 'Tidak dihitung oleh SUM', 'Berwarna merah otomatis', 'Dibulatkan'], 1, 'Teks tidak dianggap angka dalam penjumlahan.'],
            ['Sebelum membersihkan data asli sebaiknya...', ['Menghapusnya', 'Menyimpan salinan', 'Menyembunyikannya', 'Mengirimkannya ke semua orang'], 1, 'Salinan melindungi dari kesalahan pembersihan.'],
          ],
        ),
      ],
    },
    {
      title: 'Merangkum dan Mencari',
      lessons: [
        lesson(
          'ss-4-sumif', 'SUMIF dan COUNTIF: Ringkasan per Kategori Tanpa Hitung Manual', 'Menengah', '7 min',
          'SUMIF menjumlahkan angka yang memenuhi syarat, dan COUNTIF menghitung berapa kali syarat itu terpenuhi. Keduanya mengubah daftar transaksi menjadi ringkasan per produk atau per bulan.',
          'Penjumlahan dan Penghitungan Bersyarat',
          'Seperti menyortir struk belanja ke amplop per kategori lalu menjumlahkan tiap amplop, tetapi dilakukan otomatis.',
          'Bentuk umum: SUMIF(rentang_kriteria, kriteria, rentang_jumlah) dan COUNTIF(rentang, kriteria). Contoh ilustrasi dengan lima penjualan: Kopi 25.000, Teh 18.000, Kopi 25.000, Roti 30.000, Kopi 25.000. SUMIF untuk "Kopi" menghasilkan 75.000 dan COUNTIF untuk "Kopi" menghasilkan 3. Total semua kategori: 75.000 + 18.000 + 30.000 = 123.000, sama dengan jumlah seluruh baris (25 + 18 + 25 + 30 + 25 = 123 ribu). Kecocokan itu adalah pemeriksaan sederhana: total ringkasan harus sama dengan total data. Untuk syarat ganda tersedia SUMIFS dan COUNTIFS. Ejaan kriteria harus persis sama, jadi pembersihan data (pelajaran sebelumnya) penting.',
          'Ringkasan x Pemeriksaan', 'Setiap ringkasan perlu dicocokkan dengan totalnya. Bila jumlah per kategori tidak sama dengan total, ada kategori yang salah ketik atau terlewat.',
          'Produk Terlaris Tanpa Menghitung Manual (ilustrasi)', 'Pemilik kedai mencatat 400 penjualan sebulan. Dengan SUMIF per produk, dalam beberapa menit ia tahu produk mana yang memberi omzet terbesar dan mencocokkan jumlah semua kategori dengan total kas.',
          'Ringkas dengan SUMIF dan cocokkan dengan total.',
          ['Buat tabel kategori dan isi SUMIF untuk tiap kategori.', 'Jumlahkan semua kategori dan bandingkan dengan total data.', 'Cari kategori yang salah eja bila totalnya tidak cocok.'],
          {
            title: 'Dilema Ringkasan yang Selisih', context: 'Jumlah semua kategori hasil SUMIF lebih kecil Rp 50.000 daripada total seluruh data.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Mencari baris yang tidak masuk kategori mana pun, seperti salah eja atau spasi tersembunyi, lalu memperbaikinya sampai total cocok.', 'Ringkasan menjadi bisa dipercaya.', 'Selisih menandakan data yang terlewat.'],
              ['Mengabaikan selisih karena kecil.', 'Laporan bisa salah tanpa terdeteksi.', 'Selisih adalah sinyal untuk diperiksa.'],
              ['Menambahkan Rp 50.000 secara manual agar cocok.', 'Kesalahan disembunyikan.', 'Menyesuaikan angka tanpa sebab merusak kepercayaan.'],
            ],
          },
          [
            ['SUMIF digunakan untuk...', ['Menjumlahkan angka yang memenuhi syarat', 'Menghapus baris', 'Mewarnai sel', 'Mengurutkan'], 0, 'Penjumlahan bersyarat per kategori.'],
            ['Jumlah semua kategori seharusnya...', ['Lebih besar dari total', 'Sama dengan total data', 'Tidak penting', 'Selalu nol'], 1, 'Kecocokan menandakan tidak ada yang terlewat.'],
          ],
        ),
        lesson(
          'ss-5-pivot', 'Tabel Pivot: Meringkas Ribuan Baris dengan Seret dan Lepas', 'Menengah', '6 min',
          'Tabel pivot merangkum data besar menjadi tabel ringkas dengan menyeret kolom ke baris, kolom, dan nilai. Cepat untuk menjawab pertanyaan seperti omzet per produk per bulan.',
          'Tabel Pivot',
          'Seperti memutar sebuah kotak data hingga sisi yang kamu perlukan menghadap ke depan.',
          'Prasyarat: data yang rapi (judul kolom, tanpa baris kosong). Langkah umum: pilih data, buat tabel pivot, seret "produk" ke baris, "bulan" ke kolom, dan "omzet" ke nilai dengan fungsi jumlah. Kamu bisa mengganti jumlah menjadi hitungan atau rata-rata, menambah filter, dan mengelompokkan tanggal per bulan. Pivot tidak berubah otomatis saat data sumber berubah di sebagian aplikasi; perlu disegarkan (refresh). Seperti SUMIF, hasilnya perlu dicocokkan dengan total. Tampilan dan nama menu berbeda antar aplikasi. Pivot cocok untuk eksplorasi cepat; untuk laporan tetap, pertimbangkan rumus yang transparan.',
          'Pivot x Pertanyaan', 'Pivot mempermudah bertanya berulang dari sudut berbeda. Mulai dari pertanyaan bisnis ("produk mana yang melemah?"), baru pilih kolom yang diseret.',
          'Dari 2.000 Baris ke Satu Layar (ilustrasi)', 'Pemilik toko online memiliki 2.000 baris pesanan. Dengan tabel pivot ia melihat omzet per kategori per bulan dalam satu layar dan menyadari satu kategori turun tiga bulan berturut-turut, lalu menyelidiki penyebabnya.',
          'Mulai dari pertanyaan, lalu seret kolomnya.',
          ['Tulis satu pertanyaan bisnis dari datamu.', 'Buat pivot yang menjawabnya.', 'Cocokkan total pivot dengan total data dan segarkan bila data berubah.'],
          {
            title: 'Dilema Pivot Tidak Berubah', context: 'Kamu menambahkan 50 baris data baru, tetapi tabel pivotmu tampak sama.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Memeriksa apakah rentang sumber mencakup baris baru dan menyegarkan (refresh) pivot, lalu mencocokkan total.', 'Pivot menampilkan data terbaru dan terverifikasi.', 'Pivot perlu disegarkan dan rentangnya diperiksa.'],
              ['Menganggap data baru tidak penting.', 'Laporan ketinggalan.', 'Data baru perlu masuk ke ringkasan.'],
              ['Menyalin angka pivot secara manual.', 'Rawan salah.', 'Menghindari otomatisasi tanpa alasan.'],
            ],
          },
          [
            ['Sebelum membuat pivot, data sebaiknya...', ['Berantakan', 'Rapi dengan judul kolom jelas', 'Digabung selnya', 'Kosong'], 1, 'Pivot membutuhkan tabel yang rapi.'],
            ['Setelah data sumber berubah, pivot biasanya perlu...', ['Dihapus', 'Disegarkan', 'Dikunci', 'Dicetak'], 1, 'Segarkan agar mencerminkan data terbaru.'],
          ],
        ),
        lesson(
          'ss-6-cari', 'Fungsi Pencarian: Menarik Harga dan Data dari Tabel Lain', 'Menengah', '7 min',
          'Fungsi pencarian mengambil nilai dari tabel lain berdasarkan kunci, misalnya kode produk ke harga. Pakai kecocokan persis dan tangani kasus data tidak ditemukan.',
          'Pencarian (VLOOKUP, XLOOKUP, INDEX-MATCH)',
          'Seperti mencari nama di daftar telepon: kamu punya kunci (nama) dan ingin mengambil nomornya.',
          'Dengan tabel harga (kode, nama, harga) di satu lembar, kamu bisa mengambil harga untuk kode di lembar penjualan. Fungsi yang umum: VLOOKUP (ada di banyak aplikasi), XLOOKUP (lebih baru dan lebih fleksibel, tetapi tidak tersedia di semua versi), dan kombinasi INDEX dan MATCH. Kunci agar hasil benar: gunakan kecocokan persis (pada VLOOKUP, argumen terakhir FALSE), pastikan kunci unik dan terformat sama (teks vs angka, spasi), dan tangani hasil "tidak ditemukan" dengan IFERROR atau pesan yang jelas, jangan menyembunyikannya begitu saja. Contoh ilustrasi: kode K01 harganya Rp 25.000; jika tabel harga diperbarui menjadi Rp 27.000, semua baris yang mencarinya ikut berubah, karena harga hanya disimpan di satu tempat. Periksa dokumentasi aplikasimu untuk sintaks.',
          'Pencarian x Satu Sumber Kebenaran', 'Menyimpan harga di satu tabel dan mencarinya dari tempat lain mencegah harga yang berbeda-beda di banyak lembar.',
          'Harga di Satu Tempat (ilustrasi)', 'Seorang pemilik mengetik harga manual di tiga lembar yang berbeda sehingga suatu hari harganya tidak sama. Ia memusatkan harga di satu tabel dan memakai pencarian di semua lembar. Perubahan harga kini cukup di satu tempat.',
          'Simpan data satu kali, ambil dengan pencarian.',
          ['Buat tabel referensi (kode dan harga).', 'Ambil harga dengan fungsi pencarian dan kecocokan persis.', 'Tangani hasil tidak ditemukan dengan pesan yang jelas.'],
          {
            title: 'Dilema Kode Tidak Ditemukan', context: 'Beberapa baris menampilkan "tidak ditemukan" setelah kamu memakai fungsi pencarian.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Memeriksa apakah kode berbeda ejaan, ada spasi, atau formatnya beda (teks vs angka), memperbaiki datanya, dan memberi pesan jelas untuk kasus yang memang tidak ada.', 'Pencarian menjadi akurat dan masalah data terdeteksi.', 'Kesalahan pencarian biasanya berasal dari kunci yang tidak seragam.'],
              ['Menyembunyikan pesan kesalahan agar tampak bersih.', 'Data hilang tanpa terdeteksi.', 'Menutupi kesalahan menyembunyikan masalah.'],
              ['Mengetik harga manual untuk baris itu.', 'Harga bisa tidak konsisten.', 'Melawan prinsip satu sumber data.'],
            ],
          },
          [
            ['Pada VLOOKUP, agar mencari kecocokan persis biasanya argumen terakhir diisi...', ['TRUE', 'FALSE', '0,5', 'Kosong'], 1, 'FALSE memaksa kecocokan persis.'],
            ['Keuntungan menyimpan harga di satu tabel adalah...', ['Harga tidak pernah berubah', 'Perubahan cukup dilakukan di satu tempat', 'Rumus tidak diperlukan', 'File menjadi lebih kecil selalu'], 1, 'Satu sumber mengurangi inkonsistensi.'],
          ],
        ),
      ],
    },
    {
      title: 'Model dan Keandalan',
      lessons: [
        lesson(
          'ss-7-model', 'Model Sederhana: Asumsi, Perhitungan, dan Skenario', 'Mahir', '8 min',
          'Model keuangan sederhana memisahkan asumsi, perhitungan, dan hasil. Dengan begitu kamu bisa mengubah asumsi dan langsung melihat dampaknya pada laba.',
          'Asumsi - Perhitungan - Hasil',
          'Seperti kokpit pesawat latihan: kamu menggeser tuas (asumsi) dan melihat langsung bagaimana pesawat (hasil) bereaksi, tanpa risiko nyata.',
          'Susun satu lembar asumsi (harga jual, biaya per unit, biaya tetap, volume), satu area perhitungan yang hanya berisi rumus, dan satu ringkasan hasil. Contoh ilustrasi: harga Rp 20.000, biaya variabel Rp 12.000 per unit, biaya tetap Rp 3.000.000 per bulan, volume 1.000 unit. Kontribusi per unit = 8.000; kontribusi total = 8.000.000; laba = 8.000.000 - 3.000.000 = 5.000.000. Bila volume turun 20% menjadi 800 unit: 6.400.000 - 3.000.000 = 3.400.000. Titik impas = 3.000.000 / 8.000 = 375 unit. Buat beberapa skenario (pesimis, dasar, optimis) dan bandingkan. Model hanya seakurat asumsinya: tulis asal tiap asumsi dan uji dengan angka yang lebih buruk. Hasil model adalah alat berpikir, bukan ramalan.',
          'Model x Kerendahan Hati', 'Model memberi ilusi presisi. Menguji asumsi yang lebih buruk dan menyatakan ketidakpastian mencegah keputusan didasarkan pada angka yang terlalu yakin.',
          'Berapa Volume Minimum? (ilustrasi)', 'Seorang pemilik membuat model satu lembar. Setelah menggeser volume dan biaya, ia melihat usahanya butuh minimal 375 unit sebulan untuk impas, dan bahwa kenaikan biaya bahan 10% menaikkan titik impas cukup banyak. Ia memakai informasi itu untuk menyusun target penjualan.',
          'Pisahkan asumsi, hitungan, dan hasil; uji skenario.',
          ['Susun lembar asumsi untuk satu produk.', 'Buat skenario pesimis, dasar, dan optimis.', 'Hitung titik impas dengan rumus dan cocokkan dengan kalkulator Titik Impas di aplikasi ini.'],
          {
            title: 'Dilema Angka Optimis', context: 'Modelmu menunjukkan laba besar karena volume dan harga yang optimistis, dan kamu ingin memakainya untuk memutuskan pinjaman.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menambahkan skenario pesimis, memeriksa asal tiap asumsi, dan melihat apakah usaha masih tertanggung pada skenario buruk sebelum mengambil keputusan besar.', 'Keputusan dibuat dengan gambaran risiko yang jujur.', 'Uji asumsi mengurangi kepercayaan berlebihan pada satu angka.'],
              ['Memakai skenario optimis karena paling menarik.', 'Kamu bisa kekurangan kas bila kenyataan lebih buruk.', 'Satu skenario optimis tidak mewakili ketidakpastian.'],
              ['Meniadakan model karena asumsinya tidak pasti.', 'Kamu kehilangan alat berpikir yang berguna.', 'Ketidakpastian dikelola dengan skenario, bukan dihindari.'],
            ],
          },
          [
            ['Titik impas dalam contoh = ...', ['Biaya tetap / kontribusi per unit', 'Harga x volume', 'Biaya variabel saja', 'Laba x 2'], 0, '3.000.000 / 8.000 = 375 unit.'],
            ['Model sebaiknya memisahkan...', ['Warna dan font', 'Asumsi, perhitungan, dan hasil', 'Hanya judul', 'Nama file'], 1, 'Pemisahan memudahkan pengujian dan pemeriksaan.'],
          ],
          'breakeven',
        ),
        lesson(
          'ss-8-aman', 'Mencegah Kesalahan: Pemeriksaan, Cadangan, dan Menjaga Data', 'Menengah', '7 min',
          'Kesalahan spreadsheet umum dan sering tidak terlihat. Biasakan pemeriksaan total, rumus yang dapat dibaca, cadangan, dan kehati-hatian dalam membagikan data, terutama data pelanggan.',
          'Pemeriksaan dan Pengamanan',
          'Seperti kasir yang mencocokkan uang di laci dengan struk di akhir hari: pemeriksaan rutin menangkap selisih sebelum menjadi masalah.',
          'Kebiasaan yang membantu: (1) pemeriksaan silang, yaitu total ringkasan dicocokkan dengan total data dan angka kasar dicek akal sehat; (2) satu rumus untuk satu kolom, hindari mencampur angka ketikan manual di tengah kolom rumus; (3) beri label dan catatan pada asumsi; (4) simpan cadangan dan riwayat versi, dan beri nama file dengan tanggal bila perlu; (5) batasi akses edit, karena satu orang dapat tidak sengaja menimpa rumus; (6) data pelanggan seperti nama, telepon, dan alamat adalah data pribadi: simpan seperlunya, batasi siapa yang bisa melihat, dan jangan kirim berkas ke pihak yang tidak perlu; ikuti aturan pelindungan data yang berlaku dan konsultasikan bila perlu. Kesalahan spreadsheet pernah terjadi bahkan pada analisis yang berpengaruh; riset tentang kesalahan spreadsheet (misalnya Panko) menunjukkan kesalahan cukup umum, jadi pemeriksaan sistematis bukan tanda tidak percaya diri.',
          'Spreadsheet x Tanggung Jawab', 'Angka di spreadsheet sering menjadi dasar keputusan uang. Kebiasaan memeriksa dan mengamankan data adalah bagian dari menjaga kepercayaan pelanggan dan dirimu sendiri.',
          'Rumus yang Tertimpa (ilustrasi)', 'Seorang staf tidak sengaja mengetik angka di tengah kolom rumus. Total bulanan salah selama dua bulan hingga pemilik mencocokkan dengan kas. Sejak itu ia mengunci kolom rumus, menyimpan versi mingguan, dan menambahkan baris pemeriksaan total.',
          'Periksa silang, simpan cadangan, jaga data pelanggan.',
          ['Tambahkan satu baris pemeriksaan total pada laporanmu.', 'Aktifkan riwayat versi atau simpan cadangan mingguan.', 'Periksa siapa yang punya akses ke berkas yang berisi data pelanggan.'],
          {
            title: 'Dilema Berkas Pelanggan', context: 'Seorang rekan meminta berkas spreadsheet berisi nama dan nomor telepon pelanggan untuk keperluan promosi.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menimbang apakah rekan itu memang perlu data tersebut, membagikan hanya kolom yang diperlukan dengan akses terbatas, dan memeriksa aturan pelindungan data serta persetujuan pelanggan.', 'Data terjaga dan kebutuhan kerja tetap terpenuhi.', 'Data pribadi dibagikan seperlunya dan dengan dasar yang jelas.'],
              ['Mengirim seluruh berkas lewat aplikasi percakapan umum.', 'Data bisa bocor atau disalahgunakan.', 'Membagikan berlebihan menambah risiko.'],
              ['Menolak semua permintaan tanpa menjelaskan.', 'Kerja sama terhambat.', 'Ada cara membagikan secukupnya dengan aman.'],
            ],
          },
          [
            ['Pemeriksaan silang berarti...', ['Menghapus rumus', 'Mencocokkan total ringkasan dengan total data', 'Mengganti font', 'Menyembunyikan kolom'], 1, 'Selisih menandakan kesalahan.'],
            ['Data pelanggan sebaiknya...', ['Dibagikan ke semua orang', 'Disimpan seperlunya dan dibatasi aksesnya', 'Dicetak', 'Dihapus setiap hari tanpa alasan'], 1, 'Data pribadi perlu dijaga.'],
          ],
        ),
      ],
    },
  ],
});
