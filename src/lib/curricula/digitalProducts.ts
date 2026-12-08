import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum menjual produk digital (templat, panduan, kelas daring, berkas siap pakai) untuk usaha kecil. Angka
// adalah ilustrasi hitung; tidak ada platform, tarif, atau aturan spesifik. Bukan nasihat hukum, pajak, atau hak cipta.
// Lisensi, hak cipta, pajak transaksi digital, dan perlindungan konsumen mengikuti ketentuan yang berlaku.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Hukum']);

export const DIGITAL_PRODUCTS_CURRICULUM = buildPath({
  id: 'curriculum-produk-digital',
  topic: 'Produk Digital: Templat, Panduan, dan Kelas Daring',
  description:
    'Delapan pelajaran menjual produk digital dengan jujur dan berkelanjutan: memilih masalah yang layak dijual, bentuk produk, harga dan biaya waktu, lisensi dan hak cipta, mutu dan pembaruan, penjualan dan kepercayaan, dukungan pelanggan, serta membangun beberapa produk yang saling melengkapi.',
  stages: [
    {
      title: 'Ide dan Bentuk',
      lessons: [
        lesson(
          'dg-1-masalah', 'Mulai dari Masalah yang Layak Dibayar', 'Pemula', '6 min',
          'Produk digital terbaik menyelesaikan masalah spesifik yang orang mau bayar. Pastikan masalahnya nyata sebelum membuat.',
          'Validasi Masalah untuk Produk Digital',
          'Seperti membuat obat setelah tahu penyakitnya: bukan menebak lalu berharap ada yang sakit.',
          'Cari masalah yang kamu tahu betul dari pengalaman atau pekerjaanmu, lalu tanyakan ke calon pengguna: seberapa sering terjadi, bagaimana mereka mengatasinya sekarang, dan berapa waktu atau uang yang hilang. Uji minat sebelum membuat penuh: tawarkan versi singkat atau daftar tunggu dan lihat apakah ada yang mau membayar atau mendaftar. Jangan mengklaim hasil yang tidak bisa kamu jamin.',
          'Masalah x Bukti', 'Produk digital murah dibuat, tetapi lebih mahal bila dibuat tanpa pembeli.',
          'Panduan Tanpa Peminat (ilustrasi)', 'Seorang penulis menghabiskan berbulan-bulan membuat panduan tanpa bertanya ke calon pembaca. Penjualannya sepi. Berikutnya ia menguji dengan daftar tunggu sebelum menulis.',
          'Uji minat sebelum membuat penuh.',
          ['Wawancarai lima calon pengguna.', 'Tawarkan versi singkat atau daftar tunggu.', 'Hitung berapa yang mau membayar.'],
          {
            title: 'Dilema Membuat Dulu', context: 'Kamu ingin langsung membuat produk lengkap yang menurutmu pasti laku.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menguji minat lewat percakapan dan daftar tunggu sebelum membuat penuh.', 'Kamu tahu ada yang mau membeli.', 'Bukti dulu.'],
              ['Membuat lengkap tanpa menguji.', 'Bisa tidak laku.', 'Berisiko.'],
              ['Menunda tanpa mencoba.', 'Tidak ada kemajuan.', 'Mulai kecil.'],
            ],
          },
          [
            ['Sebelum membuat produk penuh sebaiknya...', ['Menebak', 'Menguji minat', 'Menyalin', 'Menunda'], 1, 'Validasi.'],
            ['Klaim hasil produk sebaiknya...', ['Dijamin pasti', 'Tidak melebihi yang bisa dijamin', 'Dikarang', 'Meniru'], 1, 'Jujur.'],
          ],
        ),
        lesson(
          'dg-2-bentuk', 'Memilih Bentuk Produk: Templat, Panduan, Kelas, atau Komunitas', 'Menengah', '6 min',
          'Bentuk produk menentukan biaya membuat, harga, dukungan yang diperlukan, dan cara menjualnya.',
          'Jenis Produk Digital',
          'Seperti memilih kendaraan: sepeda, motor, atau bus sesuai jarak dan penumpang.',
          'Templat atau berkas siap pakai: cepat dipakai, dukungan ringan. Panduan atau e-book: butuh keahlian dan penulisan baik. Kelas daring: butuh rekaman dan dukungan tanya jawab, harga bisa lebih tinggi. Komunitas atau keanggotaan: butuh perhatian rutin. Pilih sesuai keahlian, waktu, dan kebutuhan pelanggan; mulai dari bentuk yang paling ringan untuk menguji pasar.',
          'Bentuk x Beban', 'Bentuk yang terlalu berat bisa menghabiskan waktu yang seharusnya untuk menjual.',
          'Kelas Besar Sebelum Terbukti (ilustrasi)', 'Seorang ahli membuat kelas panjang sebelum tahu minatnya. Setelah memulai dari templat kecil, ia tahu bagian mana yang dicari orang.',
          'Mulai dari bentuk paling ringan untuk menguji.',
          ['Tulis tiga bentuk yang mungkin.', 'Perkirakan waktu membuat tiap bentuk.', 'Mulai dari yang paling ringan.'],
          {
            title: 'Dilema Bentuk Besar', context: 'Kamu tergoda membuat kelas lengkap yang butuh berbulan-bulan.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menguji dengan produk ringan dulu, lalu mengembangkan sesuai respons.', 'Risiko waktu kecil.', 'Mulai ringan.'],
              ['Langsung membuat kelas besar.', 'Waktu bisa terbuang.', 'Berisiko.'],
              ['Tidak membuat apa pun.', 'Tidak belajar.', 'Mulai kecil.'],
            ],
          },
          [
            ['Bentuk produk yang paling ringan untuk menguji adalah...', ['Kelas panjang', 'Templat atau berkas siap pakai', 'Komunitas besar', 'Platform sendiri'], 1, 'Ringan dan cepat.'],
            ['Pilih bentuk sesuai...', ['Warna', 'Keahlian, waktu, dan kebutuhan pelanggan', 'Tren saja', 'Tebakan'], 1, 'Kecocokan.'],
          ],
        ),
        lesson(
          'dg-3-harga', 'Harga dan Biaya Waktu', 'Menengah', '7 min',
          'Biaya produk digital sebagian besar adalah waktumu. Hitung waktu membuat, mendukung, dan memperbarui, lalu tetapkan harga berdasarkan nilai bagi pembeli.',
          'Harga Berbasis Nilai dan Waktu',
          'Seperti menulis lagu: biaya penggandaan nol, tetapi waktu menciptakannya nyata.',
          'Hitung jam kerja membuat, memasarkan, mendukung, dan memperbarui. Ilustrasi: 60 jam membuat dan 20 jam pemasaran awal = 80 jam. Bila nilai waktumu Rp 100.000 per jam, biaya waktu Rp 8 juta. Dengan harga Rp 100.000, titik impas waktu = 8.000.000 / 100.000 = 80 penjualan, belum potongan biaya platform dan pajak. Harga sebaiknya merefleksikan nilai bagi pembeli (waktu atau uang yang dihemat), bukan hanya biaya. Uji dua tingkat harga.',
          'Harga x Nilai', 'Harga terlalu rendah menandakan nilai rendah dan menyulitkan pembiayaan dukungan.',
          'Murah Sekali, Capek Sekali (ilustrasi)', 'Penjual memasang harga sangat rendah dan kewalahan menjawab banyak pertanyaan dengan pendapatan kecil. Setelah menyesuaikan harga dan menambah panduan, bebannya turun.',
          'Hitung jam kerja, tetapkan harga dari nilai.',
          ['Hitung jam membuat dan memasarkan.', 'Hitung titik impas penjualan.', 'Uji dua tingkat harga.'],
          {
            title: 'Dilema Harga Terlalu Murah', context: 'Kamu ingin memasang harga sangat rendah agar cepat laku.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menghitung biaya waktu dan nilai bagi pembeli, lalu menguji beberapa tingkat harga.', 'Harga berkelanjutan.', 'Hitung dan uji.'],
              ['Memasang termurah.', 'Waktu tidak terbayar.', 'Terlalu murah.'],
              ['Memasang tinggi tanpa dasar.', 'Pembeli ragu.', 'Tunjukkan nilai.'],
            ],
          },
          [
            ['60 jam + 20 jam = ...', ['70 jam', '80 jam', '90 jam', '100 jam'], 1, 'Jumlahkan.'],
            ['Biaya waktu 8 juta dengan harga 100.000. Titik impas...', ['8 penjualan', '80 penjualan', '800 penjualan', '8.000 penjualan'], 1, '8.000.000/100.000.'],
          ],
          'breakeven',
        ),
      ],
    },
    {
      title: 'Hak dan Mutu',
      lessons: [
        lesson(
          'dg-4-lisensi', 'Lisensi dan Hak Cipta: Milikmu, Milik Orang Lain, dan Cara Berbagi', 'Menengah', '7 min',
          'Produk digital mudah digandakan, jadi kejelasan lisensi penting: apa yang boleh dilakukan pembeli, dan bahan apa yang boleh kamu pakai.',
          'Lisensi Penggunaan dan Bahan Pihak Ketiga',
          'Seperti menyewakan rumah: ada aturan jelas soal apa yang boleh dan tidak boleh dilakukan penyewa.',
          'Tulis ketentuan penggunaan singkat: dipakai untuk pribadi atau usaha, boleh diubah atau tidak, dilarang dijual ulang atau dibagikan, dan apakah ada pembaruan. Pakai hanya bahan yang kamu buat sendiri atau yang lisensinya jelas mengizinkan penggunaan komersial (gambar, huruf, musik, templat orang lain); simpan bukti lisensi. Jangan menyalin produk orang lain. Pembajakan sulit dicegah sepenuhnya; fokus pada nilai dan layanan. Hak cipta dan lisensi diatur ketentuan yang berlaku dan bisa berubah; tanyakan ke advokat atau konsultan kekayaan intelektual untuk produk bernilai.',
          'Lisensi x Kepercayaan', 'Satu elemen berlisensi yang salah dapat menimbulkan sengketa pada seluruh produk.',
          'Huruf yang Tidak Boleh Dijual (ilustrasi)', 'Seorang pembuat templat memakai huruf yang hanya berlisensi pribadi. Ia harus menarik produknya dan memperbaiki. Setelah itu ia selalu memeriksa lisensi.',
          'Periksa lisensi semua bahan dan jelaskan hak pembeli.',
          ['Daftar semua bahan pihak ketiga.', 'Periksa lisensi komersialnya.', 'Tulis ketentuan penggunaan untuk pembeli.'],
          {
            title: 'Dilema Bahan Gratis', context: 'Kamu menemukan gambar bagus di internet tanpa keterangan lisensi dan ingin memakainya di produkmu.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Tidak memakainya sampai lisensinya jelas, dan mencari bahan yang jelas boleh dipakai komersial.', 'Kamu aman dari sengketa.', 'Pastikan lisensi.'],
              ['Memakainya karena gratis di internet.', 'Bisa melanggar hak orang lain.', 'Gratis belum tentu boleh.'],
              ['Menghapus semua kredit.', 'Tidak menyelesaikan masalah.', 'Periksa lisensi.'],
            ],
          },
          [
            ['Bahan pihak ketiga sebaiknya...', ['Diambil dari mana saja', 'Dipakai bila lisensinya jelas mengizinkan', 'Disembunyikan', 'Dijiplak'], 1, 'Lisensi jelas.'],
            ['Ketentuan penggunaan berguna untuk...', ['Menjelaskan hak pembeli', 'Menyembunyikan', 'Tidak ada', 'Menghindari pelanggan'], 0, 'Kejelasan.'],
          ],
        ),
        lesson(
          'dg-5-mutu', 'Mutu dan Pembaruan: Produk yang Tetap Berguna', 'Menengah', '6 min',
          'Produk digital yang usang cepat kehilangan nilai. Uji sebelum rilis dan rencanakan pembaruan berkala.',
          'Pengujian dan Pembaruan Produk',
          'Seperti peta: berguna selama jalannya masih sama, dan perlu dikoreksi saat jalan berubah.',
          'Sebelum rilis, minta beberapa orang menggunakannya dari awal sampai akhir dan catat yang membingungkan. Periksa ejaan, tautan, dan berkas. Tetapkan siapa yang berhak atas pembaruan dan berapa lama, lalu jadwalkan tinjauan berkala. Hapus atau tandai bagian yang sudah tidak berlaku. Catat versi dan perubahan agar pembeli tahu.',
          'Mutu x Reputasi', 'Ulasan buruk soal kesalahan sederhana mudah dihindari dengan satu putaran uji.',
          'Tautan yang Mati (ilustrasi)', 'Beberapa tautan di panduan sudah tidak berfungsi dan pembeli mengeluh. Setelah menjadwalkan pemeriksaan berkala, keluhan berkurang.',
          'Uji sebelum rilis, jadwalkan pembaruan.',
          ['Minta tiga orang mencoba dari awal.', 'Periksa tautan dan berkas.', 'Jadwalkan tinjauan tiap kuartal.'],
          {
            title: 'Dilema Rilis Cepat', context: 'Kamu ingin merilis cepat tanpa menguji agar tidak kehilangan momentum.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menguji dengan beberapa orang dulu dan memperbaiki hal yang membingungkan sebelum rilis.', 'Mutu terjaga dan ulasan lebih baik.', 'Uji dulu.'],
              ['Rilis tanpa uji.', 'Kesalahan sederhana lolos.', 'Terburu-buru.'],
              ['Menunda terus.', 'Tidak pernah selesai.', 'Tetapkan batas.'],
            ],
          },
          [
            ['Sebelum rilis sebaiknya...', ['Tidak menguji', 'Menguji dengan beberapa orang', 'Menyembunyikan', 'Menunda selamanya'], 1, 'Uji.'],
            ['Produk digital sebaiknya...', ['Tidak pernah diperbarui', 'Ditinjau berkala', 'Dihapus', 'Dirahasiakan'], 1, 'Tetap berguna.'],
          ],
        ),
        lesson(
          'dg-6-jual', 'Menjual dengan Jujur: Contoh, Ulasan, dan Janji', 'Menengah', '6 min',
          'Pembeli tidak bisa menyentuh produk digital sebelum membeli. Beri contoh, penjelasan jelas, dan janji yang bisa ditepati.',
          'Kepercayaan Penjualan Digital',
          'Seperti mencicipi sebelum membeli: contoh yang jujur menghilangkan keraguan.',
          'Tampilkan contoh isi (beberapa halaman atau cuplikan), daftar apa yang termasuk, untuk siapa dan siapa yang tidak cocok, dan batas hasilnya. Gunakan testimoni asli dengan izin. Jelaskan kebijakan pengembalian dana dengan jelas sesuai ketentuan yang berlaku. Jangan menjanjikan penghasilan, kesembuhan, atau hasil pasti, dan jangan memakai tekanan palsu seperti hitung mundur yang tidak nyata atau "stok terbatas" untuk produk digital yang tidak terbatas.',
          'Penjualan x Etika', 'Taktik menekan menaikkan penjualan sesaat, tetapi menaikkan pengembalian dana dan merusak nama.',
          'Hitung Mundur yang Tidak Pernah Habis (ilustrasi)', 'Penjual memasang hitung mundur palsu. Pelanggan menyadari timernya diulang terus dan kepercayaan runtuh. Setelah diganti penjelasan jujur, ulasan membaik.',
          'Contoh nyata, janji jujur, tanpa tekanan palsu.',
          ['Siapkan cuplikan isi.', 'Tulis untuk siapa produk ini cocok dan tidak.', 'Hapus semua tekanan palsu.'],
          {
            title: 'Dilema Tekanan Palsu', context: 'Kamu ingin memasang "tersisa 3 saja" padahal produk digitalmu tidak terbatas.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memberi contoh isi dan penjelasan yang jujur tanpa tekanan palsu.', 'Pembeli yang cocok membeli dengan percaya.', 'Jujur.'],
              ['Memasang klaim stok palsu.', 'Menipu dan berisiko.', 'Jangan.'],
              ['Tidak menjelaskan apa pun.', 'Pembeli ragu.', 'Jelaskan.'],
            ],
          },
          [
            ['Klaim "stok terbatas" untuk produk digital tak terbatas itu...', ['Jujur', 'Menyesatkan', 'Wajib', 'Tidak berpengaruh'], 1, 'Palsu.'],
            ['Contoh isi berguna karena...', ['Mengurangi keraguan', 'Menyembunyikan', 'Menambah klaim', 'Tidak ada'], 0, 'Kepercayaan.'],
          ],
        ),
      ],
    },
    {
      title: 'Dukungan dan Pertumbuhan',
      lessons: [
        lesson(
          'dg-7-dukungan', 'Dukungan Pelanggan: Cepat, Efisien, Tidak Menguras Waktu', 'Menengah', '6 min',
          'Dukungan adalah biaya waktu terbesar produk digital. Siapkan jawaban yang bisa dipakai ulang agar tetap ramah tanpa kewalahan.',
          'Dukungan yang Efisien',
          'Seperti buku panduan restoran untuk pelayan: jawaban umum sudah siap, perhatian untuk hal yang khusus.',
          'Catat pertanyaan yang sering muncul dan masukkan jawabannya ke halaman bantuan atau dokumen. Siapkan templat balasan yang tetap ramah dan jelas. Tetapkan jam dan waktu respons yang realistis. Perbaiki produk bila pertanyaan yang sama terus muncul. Tangani permintaan pengembalian dana sesuai kebijakan secara sopan dan cepat.',
          'Dukungan x Skala', 'Tanpa sistem, setiap penjualan baru menambah beban pesan yang melelahkan.',
          'Pertanyaan yang Sama Seratus Kali (ilustrasi)', 'Pemilik menjawab pertanyaan yang sama satu per satu. Setelah menyusun halaman bantuan dan templat, waktu dukungannya turun separuh.',
          'Kumpulkan pertanyaan umum, siapkan jawaban ulang.',
          ['Catat 10 pertanyaan terbanyak.', 'Tulis halaman bantuan.', 'Siapkan templat balasan ramah.'],
          {
            title: 'Dilema Banjir Pertanyaan', context: 'Setelah rilis, pesan pertanyaan membanjir dan sebagian besar sama.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menyusun halaman bantuan dan templat balasan, serta memperbaiki produk di bagian yang membingungkan.', 'Beban turun dan pelanggan terbantu.', 'Sistemkan.'],
              ['Menjawab satu per satu selamanya.', 'Kewalahan.', 'Tidak berkelanjutan.'],
              ['Mengabaikan pesan.', 'Pelanggan marah.', 'Tanggapi.'],
            ],
          },
          [
            ['Pertanyaan yang sering muncul sebaiknya...', ['Diabaikan', 'Dijawab di halaman bantuan', 'Dihapus', 'Dirahasiakan'], 1, 'Efisien.'],
            ['Pertanyaan berulang dapat menunjukkan...', ['Bagian produk yang membingungkan', 'Pelanggan malas', 'Tidak ada', 'Harga salah'], 0, 'Perbaiki produk.'],
          ],
        ),
        lesson(
          'dg-8-lini', 'Membangun Beberapa Produk yang Saling Melengkapi', 'Mahir', '7 min',
          'Satu produk yang berhasil bisa dikembangkan menjadi rangkaian: dari yang murah sebagai pintu masuk sampai yang lebih mendalam. Setiap langkah harus jujur dan bernilai.',
          'Tangga Produk',
          'Seperti tangga: setiap anak tangga membawa pembeli sedikit lebih jauh, bukan memaksa lompat.',
          'Susun rangkaian: sumber daya gratis atau murah untuk berkenalan, produk inti, lalu produk lanjutan atau layanan yang lebih mendalam. Setiap produk harus berdiri sendiri dan bernilai, bukan sekadar umpan. Tanyakan pembeli apa langkah berikutnya yang mereka butuhkan. Ilustrasi: 500 pengunduh gratis, 5% membeli produk inti Rp 100.000 = 25 pembeli = Rp 2,5 juta; dari mereka 20% membeli produk lanjutan Rp 300.000 = 5 pembeli = Rp 1,5 juta. Pajak transaksi digital dan perizinan usaha mengikuti ketentuan yang berlaku; tanyakan ke konsultan pajak atau advokat.',
          'Rangkaian x Kepercayaan', 'Pelanggan yang puas dengan produk pertama adalah pembeli paling mudah untuk produk berikutnya.',
          'Satu Produk, Banyak Permintaan Lanjutan (ilustrasi)', 'Setelah panduan pertama laku, pembeli menanyakan versi yang lebih mendalam. Pembuat membuat kelas kecil dan penjualannya naik tanpa iklan besar.',
          'Dengarkan permintaan pembeli, bangun langkah berikutnya.',
          ['Tanyakan pembeli apa yang mereka butuhkan berikutnya.', 'Rancang satu produk lanjutan.', 'Pastikan tiap produk bernilai sendiri.'],
          {
            title: 'Dilema Produk Umpan', context: 'Kamu tergoda membuat produk murah yang sengaja kurang lengkap agar pembeli terpaksa membeli yang mahal.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Membuat tiap produk berdiri sendiri dan bernilai, dan menawarkan lanjutan sebagai pilihan.', 'Kepercayaan dan penjualan jangka panjang.', 'Jujur.'],
              ['Sengaja membuat produk murah kurang lengkap.', 'Pembeli merasa ditipu.', 'Jangan.'],
              ['Tidak membuat produk lanjutan.', 'Peluang tumbuh tertinggal.', 'Dengarkan pembeli.'],
            ],
          },
          [
            ['5% dari 500 pengunduh membeli = ...', ['5', '25', '50', '250'], 1, '500 x 0,05.'],
            ['25 pembeli x Rp 100.000 = ...', ['Rp 250.000', 'Rp 2,5 juta', 'Rp 25 juta', 'Rp 100.000'], 1, '25 x 100.000.'],
          ],
        ),
      ],
    },
  ],
});
