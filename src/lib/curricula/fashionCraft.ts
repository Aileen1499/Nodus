import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum usaha fashion dan produk kreatif skala kecil. Angka (rupiah, potong, persen) adalah ilustrasi hitung.
// Bukan nasihat hukum, pajak, atau kekayaan intelektual. Hak cipta, desain industri, dan merek diatur ketentuan yang
// berlaku; jalur ini menekankan menghormati karya orang lain dan menyarankan konsultasi profesional.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Psikologi']);

export const FASHION_CRAFT_CURRICULUM = buildPath({
  id: 'curriculum-fashion-produk-kreatif',
  topic: 'Fashion dan Produk Kreatif: Dari Desain ke Penjualan',
  description:
    'Delapan pelajaran mengelola usaha fashion dan produk kreatif skala kecil: desain untuk pasar nyata, menghitung harga pokok, produksi kecil dan pre-order, pengendalian mutu, foto dan deskripsi yang jujur, menghormati karya orang lain, serta mengelola tren dan sisa stok.',
  stages: [
    {
      title: 'Desain dan Biaya',
      lessons: [
        lesson(
          'fk-1-desain', 'Desain untuk Pasar Nyata, Bukan Hanya Selera Sendiri', 'Pemula', '6 min',
          'Desain yang indah belum tentu laku. Pahami siapa pemakainya, kebutuhan, dan batas harganya sebelum memproduksi.',
          'Desain Berorientasi Pelanggan',
          'Seperti menjahit pakaian untuk orang tertentu: kamu perlu tahu ukuran, selera, dan kegunaannya.',
          'Langkah: tentukan pemakai (usia, aktivitas, rentang harga), kumpulkan umpan balik dari contoh atau sketsa, buat sampel kecil, dan uji respons sebelum produksi banyak. Seimbangkan kekhasan dengan kepraktisan: nyaman dipakai, mudah dirawat, dan bisa diproduksi dengan mutu konsisten.',
          'Desain x Pasar', 'Umpan balik awal murah; produksi massal yang salah mahal.',
          'Koleksi yang Hanya Cantik (ilustrasi)', 'Seorang perancang memproduksi koleksi yang sangat artistik tetapi sulit dipakai sehari-hari. Penjualannya lambat. Koleksi berikutnya ia uji dulu pada calon pemakai.',
          'Uji desain pada calon pemakai sebelum produksi.',
          ['Tulis profil pemakai dan rentang harga.', 'Tunjukkan sampel ke 10 orang.', 'Catat komentar dan perbaiki.'],
          {
            title: 'Dilema Produksi Langsung', context: 'Kamu yakin pada desainmu dan ingin langsung memproduksi banyak.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Membuat sampel kecil dan menguji respons calon pemakai sebelum produksi lebih banyak.', 'Risiko salah produksi menurun.', 'Uji dulu.'],
              ['Langsung produksi banyak.', 'Bila tidak laku, rugi besar.', 'Terlalu berisiko.'],
              ['Tidak pernah menunjukkan karya.', 'Kamu tidak belajar.', 'Minta umpan balik.'],
            ],
          },
          [
            ['Sebelum produksi besar sebaiknya...', ['Langsung produksi', 'Uji sampel pada calon pemakai', 'Tidak perlu', 'Menyalin pesaing'], 1, 'Uji kecil.'],
            ['Desain yang baik menyeimbangkan...', ['Kekhasan dan kepraktisan', 'Hanya warna', 'Hanya harga', 'Tidak ada'], 0, 'Keduanya.'],
          ],
        ),
        lesson(
          'fk-2-hpp', 'Harga Pokok Produk: Semua Biaya Masuk Hitungan', 'Menengah', '7 min',
          'Hitung bahan, jahit atau pembuatan, label, kemasan, dan penyusutan, lalu tetapkan harga dengan margin yang menutup semua biaya usaha.',
          'Harga Pokok Produksi',
          'Seperti menghitung kue: tepung, listrik oven, kotak, dan waktu semuanya masuk.',
          'Ilustrasi per potong: bahan Rp 45.000, ongkos jahit Rp 25.000, label dan kemasan Rp 5.000 = Rp 75.000. Harga jual Rp 150.000 memberi laba kotor Rp 75.000 atau 50%. Tetapi laba kotor harus menutup foto, pemasaran, ongkir gratis, retur, dan waktumu. Hitung juga potongan marketplace atau diskon bila ada. Bila tidak masuk, ubah bahan, proses, atau harga.',
          'Biaya x Margin', 'Banyak produk kreatif tampak laris tetapi biaya tersembunyi memakan labanya.',
          'Laris tetapi Tidak Untung (ilustrasi)', 'Penjual merasa untung besar karena margin kotor 50%. Setelah menghitung retur, diskon, dan ongkir gratis, laba bersihnya hanya sepersepuluh.',
          'Hitung semua biaya, termasuk yang tidak tampak.',
          ['Hitung HPP tiga produk.', 'Daftar biaya di luar produksi.', 'Tentukan harga dengan margin aman.'],
          {
            title: 'Dilema Harga Murah', context: 'Pesaing menjual produk serupa lebih murah dan kamu tergoda menyamakan.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menghitung HPP dan biaya lain dulu, lalu menentukan harga dan pembeda nilai.', 'Kamu tidak menjual rugi.', 'Hitung dulu.'],
              ['Menyamakan harga tanpa menghitung.', 'Bisa rugi tanpa sadar.', 'Perlu hitungan.'],
              ['Menaikkan harga tanpa alasan.', 'Pelanggan pergi.', 'Tunjukkan nilai.'],
            ],
          },
          [
            ['Bahan 45.000 + jahit 25.000 + lainnya 5.000 = ...', ['Rp 70.000', 'Rp 75.000', 'Rp 80.000', 'Rp 100.000'], 1, 'Jumlahkan.'],
            ['Harga 150.000 dan HPP 75.000. Margin kotor...', ['25%', '50%', '75%', '100%'], 1, '75.000/150.000.'],
          ],
          'margin',
        ),
        lesson(
          'fk-3-produksi', 'Produksi Kecil dan Pemasok: Jumlah Minimum, Jadwal, dan Mutu', 'Menengah', '6 min',
          'Produksi kecil melindungi kas, tetapi pemasok dan penjahit sering punya jumlah minimum dan jadwal sendiri. Rencanakan bersama.',
          'Skala Produksi dan Jumlah Minimum',
          'Seperti memesan katering: ada minimal porsi, dan kamu perlu tahu kemampuan dapurnya.',
          'Tanyakan ke pemasok bahan dan penjahit: jumlah minimum, waktu pengerjaan, dan kemampuan mutu. Mulai dari jumlah kecil yang mendekati permintaan terbukti; tambah bertahap. Siapkan sampel standar dan spesifikasi tertulis, serta jadwal dengan cadangan waktu. Ilustrasi: permintaan terbukti 40 potong dan bahan minimum untuk 100; pertimbangkan produksi 50 dulu dan simpan sisa bahan untuk model serupa.',
          'Produksi x Kas', 'Produksi berlebih mengikat modal; produksi terlalu sedikit melewatkan penjualan.',
          'Minimum yang Menjebak (ilustrasi)', 'Pemilik memenuhi jumlah minimum besar demi harga bahan murah. Sebagian besar tak laku dan kasnya tertahan. Berikutnya ia memilih jumlah sesuai permintaan.',
          'Produksi sesuai permintaan terbukti.',
          ['Tanyakan jumlah minimum ke pemasok.', 'Tentukan jumlah awal sesuai permintaan.', 'Tulis spesifikasi dan jadwal.'],
          {
            title: 'Dilema Jumlah Minimum', context: 'Pemasok bahan menawarkan harga lebih murah bila membeli dalam jumlah besar yang melebihi permintaanmu.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menghitung apakah penghematan sepadan dengan risiko stok tidak laku dan kas tertahan.', 'Keputusan berdasar hitungan.', 'Hitung dua sisi.'],
              ['Membeli banyak demi harga murah.', 'Kas tertahan.', 'Murah belum tentu hemat.'],
              ['Menolak semua pembelian besar.', 'Bisa melewatkan penghematan wajar.', 'Pertimbangkan.'],
            ],
          },
          [
            ['Produksi awal sebaiknya sesuai...', ['Permintaan terbukti', 'Tebakan', 'Jumlah terbesar', 'Selera sendiri'], 0, 'Lindungi kas.'],
            ['Spesifikasi sebaiknya...', ['Lisan', 'Tertulis', 'Rahasia', 'Tidak ada'], 1, 'Cegah salah paham.'],
          ],
        ),
      ],
    },
    {
      title: 'Penjualan dan Kas',
      lessons: [
        lesson(
          'fk-4-preorder', 'Pre-order: Menjual Dulu, Memproduksi Kemudian', 'Menengah', '6 min',
          'Pre-order mengurangi risiko stok dan membantu kas, asalkan kamu jujur soal waktu, syarat, dan pembayaran.',
          'Pre-order dan Uang Muka',
          'Seperti menjahit baju pesanan: kain dibeli setelah ada yang memesan.',
          'Praktik: jelaskan jangka waktu, syarat pembayaran, kebijakan perubahan dan pembatalan, serta apa yang terjadi bila terlambat. Ilustrasi: 40 potong x Rp 150.000 = Rp 6 juta; uang muka 50% = Rp 3 juta menutup bahan (40 x 45.000 = Rp 1,8 juta). Penuhi janji waktu, beri kabar proaktif, dan kembalikan dana sesuai syarat bila gagal memenuhi. Ketentuan perlindungan konsumen berlaku pada penjualan.',
          'Pre-order x Kepercayaan', 'Pre-order bergantung pada kepercayaan; satu keterlambatan tanpa kabar bisa merusaknya.',
          'Janji Dua Minggu, Datang Dua Bulan (ilustrasi)', 'Penjual menjanjikan dua minggu tetapi produksi molor dua bulan tanpa kabar. Pelanggan marah. Berikutnya ia memberi jangka waktu realistis dan kabar mingguan.',
          'Jangka waktu realistis, syarat jelas, kabar rutin.',
          ['Tulis syarat pre-order.', 'Beri jangka waktu dengan cadangan.', 'Kirim kabar kemajuan rutin.'],
          {
            title: 'Dilema Janji Cepat', context: 'Kamu ingin menjanjikan waktu singkat agar pre-order ramai.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memberi jangka waktu realistis dengan cadangan dan kabar rutin.', 'Janji bisa ditepati.', 'Jujur soal waktu.'],
              ['Menjanjikan sangat cepat.', 'Terlambat dan kecewa.', 'Janji harus realistis.'],
              ['Tidak menyebut waktu.', 'Pelanggan bingung.', 'Beri kejelasan.'],
            ],
          },
          [
            ['40 potong x 150.000 = ...', ['Rp 600.000', 'Rp 6 juta', 'Rp 60 juta', 'Rp 4 juta'], 1, '40 x 150.000.'],
            ['Uang muka 50% dari 6 juta = ...', ['Rp 1,5 juta', 'Rp 3 juta', 'Rp 6 juta', 'Rp 300.000'], 1, '0,5 x 6 juta.'],
          ],
        ),
        lesson(
          'fk-5-mutu', 'Pengendalian Mutu: Cacat Kecil, Dampak Besar', 'Menengah', '6 min',
          'Periksa setiap produk sebelum dikirim. Standar sederhana dan daftar periksa mencegah retur dan ulasan buruk.',
          'Standar dan Pemeriksaan Mutu',
          'Seperti pemeriksaan tiket sebelum naik pesawat: satu langkah kecil mencegah masalah besar.',
          'Buat daftar periksa: jahitan, ukuran, warna, label, dan kebersihan. Pasang batas yang bisa diterima dan pisahkan barang cacat. Ilustrasi: dari 200 potong, 6 cacat = 3%. Bila tidak diperiksa dan terkirim, tiap retur memakan ongkir pulang pergi dan reputasi. Catat jenis cacat dan perbaiki di sumbernya, misalnya pelatihan penjahit atau pergantian bahan.',
          'Mutu x Reputasi', 'Ulasan buruk menyebar lebih cepat daripada pujian dan lebih mahal diperbaiki.',
          'Retur karena Jahitan (ilustrasi)', 'Banyak retur karena jahitan lepas. Setelah ada pemeriksaan sebelum kirim dan perbaikan di penjahit, retur turun.',
          'Periksa sebelum kirim dan perbaiki sumber cacat.',
          ['Buat daftar periksa mutu.', 'Catat jenis cacat selama sebulan.', 'Perbaiki sumber cacat terbesar.'],
          {
            title: 'Dilema Cacat Kecil', context: 'Ada produk dengan cacat kecil dan kamu ingin tetap mengirimnya tanpa memberi tahu.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memisahkannya, menjual sebagai kelas lain dengan keterangan jujur atau memperbaikinya.', 'Pelanggan tidak tertipu.', 'Jujur soal cacat.'],
              ['Mengirim tanpa memberi tahu.', 'Menipu dan memicu retur.', 'Jangan menyembunyikan.'],
              ['Membuang semuanya.', 'Rugi tanpa perlu.', 'Ada opsi jujur.'],
            ],
          },
          [
            ['6 cacat dari 200 potong adalah...', ['1%', '3%', '6%', '30%'], 1, '6/200.'],
            ['Produk cacat sebaiknya...', ['Disembunyikan', 'Dijelaskan jujur atau diperbaiki', 'Dikirim diam-diam', 'Dipalsukan'], 1, 'Kejujuran.'],
          ],
        ),
        lesson(
          'fk-6-foto', 'Foto dan Deskripsi yang Jujur', 'Pemula', '6 min',
          'Foto yang menarik boleh, tetapi warna, ukuran, dan bahan harus sesuai kenyataan agar retur dan keluhan berkurang.',
          'Representasi Produk yang Akurat',
          'Seperti menunjukkan rumah yang akan dijual: tampil terbaik, tetapi bukan rumah orang lain.',
          'Praktik: cahaya alami, latar bersih, foto dari beberapa sudut, dan warna senatural mungkin; sertakan tabel ukuran yang jelas dengan ukuran sebenarnya; sebut bahan dengan benar; tunjukkan cara pakai dan detail. Jangan memakai foto milik orang lain atau mengedit hingga menyesatkan. Jelaskan perbedaan warna bisa terjadi akibat layar. Deskripsi yang jujur mengurangi retur.',
          'Foto x Kepercayaan', 'Pelanggan tidak bisa menyentuh barang online; fotomu adalah matanya.',
          'Warna yang Berbeda (ilustrasi)', 'Foto produk terlalu diedit sehingga warna asli berbeda. Retur banyak. Setelah memakai foto natural dan keterangan warna, retur berkurang.',
          'Natural, lengkap, dan akurat.',
          ['Ambil foto dengan cahaya alami.', 'Sertakan tabel ukuran asli.', 'Tulis bahan dan perawatan dengan benar.'],
          {
            title: 'Dilema Foto Menarik', context: 'Kamu ingin mengedit foto agar warna tampak jauh lebih cerah dari aslinya.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memakai foto natural dan keterangan warna yang jujur, dengan tampilan menarik secara wajar.', 'Retur berkurang dan pelanggan percaya.', 'Representasi akurat.'],
              ['Mengedit hingga berbeda jauh.', 'Pelanggan kecewa dan retur naik.', 'Menyesatkan.'],
              ['Memakai foto orang lain.', 'Melanggar hak dan menipu.', 'Gunakan foto sendiri.'],
            ],
          },
          [
            ['Foto produk sebaiknya...', ['Menyesatkan', 'Akurat dan menarik', 'Milik orang lain', 'Tanpa keterangan'], 1, 'Akurat.'],
            ['Tabel ukuran bermanfaat untuk...', ['Mengurangi retur', 'Menambah retur', 'Tidak ada', 'Menyembunyikan'], 0, 'Ukuran jelas.'],
          ],
        ),
      ],
    },
    {
      title: 'Karya Orisinal dan Tren',
      lessons: [
        lesson(
          'fk-7-karya', 'Menghormati Karya Orang Lain dan Melindungi Karyamu', 'Mahir', '7 min',
          'Terinspirasi berbeda dengan menjiplak. Hormati karya orang lain, dan simpan bukti keaslian karyamu.',
          'Inspirasi, Penjiplakan, dan Perlindungan Karya',
          'Seperti resep: kamu boleh belajar dari resep orang lain, tetapi tidak menjual salinan persisnya sebagai milikmu.',
          'Prinsip: ambil inspirasi dari gagasan dan teknik umum, jangan menyalin desain, motif, merek, atau karya spesifik orang lain, dan jangan memakai nama atau logo merek lain. Simpan sketsa, tanggal, dan berkas awal sebagai bukti proses. Untuk karya bernilai, pertimbangkan perlindungan dan berkonsultasilah dengan advokat atau konsultan kekayaan intelektual; aturannya dapat berubah dan berbeda tiap kasus. Bila menerima tuduhan, tanggapi dengan tenang dan cari bantuan profesional.',
          'Karya x Etika', 'Penjiplakan bisa menimbulkan sengketa dan merusak reputasi yang dibangun lama.',
          'Motif yang Terlalu Mirip (ilustrasi)', 'Seorang perancang memakai motif yang sangat mirip karya perancang lain. Setelah ditegur, ia menarik produk dan membuat motif orisinal. Ia belajar menyimpan proses desain.',
          'Terinspirasi, bukan menjiplak; simpan bukti prosesmu.',
          ['Simpan sketsa dan tanggal.', 'Periksa kemiripan sebelum produksi.', 'Konsultasikan perlindungan bila karya bernilai.'],
          {
            title: 'Dilema Desain Laris Orang Lain', context: 'Desain pesaing sangat laku dan kamu tergoda membuat versi yang hampir sama.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mengambil pelajaran umum dari yang laku, lalu membuat desain orisinal dengan identitasmu.', 'Kamu aman dan membangun merek sendiri.', 'Orisinal lebih tahan lama.'],
              ['Menyalin hampir persis.', 'Berisiko sengketa dan merusak reputasi.', 'Jangan menjiplak.'],
              ['Menyalin merek dan logonya.', 'Pelanggaran serius dan menyesatkan.', 'Jangan.'],
            ],
          },
          [
            ['Terinspirasi berbeda dari menjiplak karena...', ['Tidak ada beda', 'Tidak menyalin karya spesifik', 'Selalu boleh', 'Tanpa bukti'], 1, 'Orisinal.'],
            ['Karya bernilai sebaiknya...', ['Disembunyikan', 'Disimpan bukti prosesnya dan dikonsultasikan perlindungannya', 'Dibuang', 'Dijual murah'], 1, 'Bukti dan nasihat profesional.'],
          ],
        ),
        lesson(
          'fk-8-tren', 'Tren dan Sisa Stok: Memilih, Menjual, Melepas dengan Cerdas', 'Mahir', '7 min',
          'Tren cepat berganti. Produksi dalam jumlah terkontrol, rencanakan penjualan sisa, dan hitung potongan harga agar tetap tidak rugi.',
          'Siklus Tren dan Markdown',
          'Seperti buah musiman: jual selagi segar, dan siapkan rencana untuk yang tersisa.',
          'Pilih tren yang sejalan dengan merekmu, bukan semuanya. Pantau penjualan mingguan dan tetapkan tanggal evaluasi. Rencanakan potongan bertahap untuk stok sisa. Ilustrasi: stok 200, terjual 150, sisa 50. HPP Rp 75.000, harga normal Rp 150.000; potongan 30% memberi Rp 105.000 dan masih laba Rp 30.000 per potong. Hitung batas potongan agar tidak di bawah HPP kecuali sengaja melepas. Jangan menampilkan harga coret palsu; potongan harus nyata.',
          'Tren x Stok', 'Stok yang lewat musim menjadi beban; rencana melepas lebih baik daripada menumpuk.',
          'Koleksi yang Menumpuk (ilustrasi)', 'Pemilik menyimpan sisa stok berharap tren kembali. Setelah menetapkan jadwal potongan bertahap, kasnya pulih dan gudang lega.',
          'Evaluasi terjadwal dan potongan bertahap yang nyata.',
          ['Tetapkan tanggal evaluasi stok.', 'Hitung batas potongan terhadap HPP.', 'Rencanakan potongan bertahap.'],
          {
            title: 'Dilema Stok Sisa', context: 'Setelah musim berlalu ada 50 potong tersisa.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menghitung batas potongan terhadap HPP dan melepas bertahap dengan potongan yang nyata.', 'Kas pulih dan ruang lega.', 'Rencana melepas.'],
              ['Menyimpan tanpa batas berharap tren kembali.', 'Kas tertahan.', 'Terlalu berisiko.'],
              ['Memasang harga coret palsu.', 'Menyesatkan pelanggan.', 'Potongan harus nyata.'],
            ],
          },
          [
            ['Harga 150.000 dipotong 30% menjadi...', ['Rp 45.000', 'Rp 105.000', 'Rp 120.000', 'Rp 75.000'], 1, '150.000 x 0,7.'],
            ['Laba per potong dengan HPP 75.000 dan harga 105.000 adalah...', ['Rp 30.000', 'Rp 75.000', 'Rp 0', 'Rp 105.000'], 0, '105.000 - 75.000.'],
          ],
        ),
      ],
    },
  ],
});
