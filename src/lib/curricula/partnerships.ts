import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum tentang kemitraan distribusi (agen, reseller, dropship, konsinyasi) untuk usaha kecil. Angka (rupiah,
// persen) adalah ilustrasi hitung. Bukan nasihat hukum. Perjanjian kemitraan, harga jual, dan persaingan usaha tunduk
// pada aturan yang berlaku; jalur ini menyarankan konsultasi dengan advokat sebelum menandatangani kesepakatan.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Hukum']);

export const PARTNERSHIPS_CURRICULUM = buildPath({
  id: 'curriculum-kemitraan-distribusi',
  topic: 'Kemitraan Distribusi: Agen, Reseller, Dropship',
  description:
    'Delapan pelajaran bekerja sama dengan mitra penjualan secara sehat: kapan kemitraan masuk akal, menghitung margin berjenjang, memilih mitra, dropship dan konsinyasi, kesepakatan tertulis, insentif yang adil, mengelola mitra, serta mengevaluasi dan mengakhiri kemitraan.',
  stages: [
    {
      title: 'Menimbang dan Menghitung',
      lessons: [
        lesson(
          'kd-1-kapan', 'Kapan Mitra Distribusi Masuk Akal?', 'Pemula', '6 min',
          'Mitra memperluas jangkauan tanpa menambah toko sendiri, tetapi mengurangi margin dan kendali. Pertimbangkan saat produkmu sudah terbukti laku dan operasimu siap melayani lebih banyak.',
          'Keputusan Memakai Mitra',
          'Seperti membuka cabang lewat orang lain: jangkauan bertambah, tetapi kamu berbagi keuntungan dan harus mempercayakan nama baikmu.',
          'Syarat awal: (1) produk sudah laku dan konsisten mutunya; (2) kamu punya stok dan layanan yang siap; (3) margin cukup untuk dibagi; (4) kamu bisa mendukung mitra dengan materi dan pelatihan. Jika produk belum terbukti, mitra hanya akan memperbesar masalah. Bandingkan juga dengan alternatif: iklan, toko daring sendiri, atau menambah staf penjualan.',
          'Kemitraan x Strategi', 'Pertumbuhan lewat orang lain memerlukan sistem yang bisa ditiru; mitra tidak menyelesaikan produk atau operasi yang belum rapi.',
          'Mitra Sebelum Siap (ilustrasi)', 'Sebuah usaha merekrut banyak reseller sebelum stok dan layanannya stabil. Pesanan menumpuk, terlambat, dan mitra kecewa. Setelah operasinya dirapikan, kemitraan berikutnya berjalan lebih baik.',
          'Rapikan produk dan operasi, baru tambah mitra.',
          ['Tulis kesiapan produk, stok, dan layanan.', 'Hitung margin yang bisa dibagi.', 'Bandingkan dengan alternatif memperluas penjualan.'],
          {
            title: 'Dilema Merekrut Mitra Cepat', context: 'Produkmu baru laku di beberapa pelanggan, dan seseorang menyarankan merekrut puluhan reseller sekarang.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memastikan produk, stok, dan layanan siap, lalu memulai dengan sedikit mitra sebagai uji.', 'Kamu belajar dengan risiko kecil dan menjaga mutu.', 'Uji kecil sebelum meluas.'],
              ['Merekrut puluhan reseller sekarang.', 'Operasi bisa kewalahan dan nama baik rusak.', 'Perluasan tanpa kesiapan berisiko.'],
              ['Menolak semua kemitraan selamanya.', 'Kamu melewatkan jangkauan yang mungkin sehat.', 'Pertimbangkan dengan syarat jelas.'],
            ],
          },
          [
            ['Kemitraan paling cocok ketika...', ['Produk belum terbukti', 'Produk sudah laku dan operasi siap', 'Stok kosong', 'Tidak ada margin'], 1, 'Mitra memperbesar apa yang sudah berjalan.'],
            ['Salah satu harga kemitraan adalah...', ['Margin dan kendali berkurang', 'Biaya nol', 'Tanpa risiko', 'Mutu pasti naik'], 0, 'Berbagi margin dan mempercayakan nama baik.'],
          ],
        ),
        lesson(
          'kd-2-margin', 'Margin Berjenjang: Siapa Dapat Berapa', 'Menengah', '7 min',
          'Harga turun berjenjang dari konsumen ke reseller ke agen ke kamu. Hitung margin di setiap tingkat agar semua pihak, termasuk kamu, tetap untung.',
          'Struktur Margin Berjenjang',
          'Seperti kue yang dipotong beberapa kali: pastikan potongan terakhirmu masih cukup besar.',
          'Ilustrasi: HPP Rp 40.000, harga ke konsumen Rp 100.000. Reseller mendapat diskon 25% sehingga membeli Rp 75.000. Bila ada agen di atasnya dengan diskon 10% dari harga reseller, agen membeli Rp 67.500 (yaitu 75.000 x 0,9) dan kamu menjual ke agen di harga itu. Margin kamu = 67.500 - 40.000 = Rp 27.500, atau sekitar 40,7% dari harga jualmu. Selalu hitung dari bawah: pastikan margin akhir menutup biaya operasi, pengiriman, dan dukungan mitra, bukan hanya HPP.',
          'Margin x Keuangan', 'Banyak usaha tampak laris tetapi menipis labanya karena diskon berjenjang yang tidak dihitung dengan teliti.',
          'Diskon yang Menggerus Laba (ilustrasi)', 'Seorang produsen memberi diskon besar ke setiap tingkat tanpa menghitung total. Setelah dihitung ulang, marginnya hampir habis setelah ongkos kirim. Ia menyusun ulang tingkat diskon.',
          'Hitung dari harga konsumen turun sampai margin sendiri.',
          ['Gambar rantai harga dari konsumen sampai kamu.', 'Hitung margin akhir setelah biaya pendukung.', 'Atur diskon agar semua pihak untung.'],
          {
            title: 'Dilema Diskon Agen', context: 'Seorang calon agen meminta diskon jauh lebih besar dari biasa dengan janji beli banyak.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menghitung margin akhir dengan diskon itu dan hanya menyetujui bila masih sehat dan sebanding dengan volume nyata.', 'Kamu melindungi laba dan tetap terbuka bekerja sama.', 'Hitung dulu sebelum menyetujui.'],
              ['Menyetujui langsung agar dia tidak pindah.', 'Margin bisa tipis atau rugi.', 'Janji volume perlu dibuktikan.'],
              ['Menolak tanpa menghitung.', 'Kamu mungkin kehilangan mitra yang bagus.', 'Berhitunglah dulu.'],
            ],
          },
          [
            ['Harga konsumen Rp 100.000, diskon reseller 25%, reseller membeli seharga...', ['Rp 25.000', 'Rp 75.000', 'Rp 90.000', 'Rp 60.000'], 1, '100.000 x 0,75 = 75.000.'],
            ['Margin produsen dengan harga jual 67.500 dan HPP 40.000 adalah...', ['Rp 17.500', 'Rp 27.500', 'Rp 40.000', 'Rp 67.500'], 1, '67.500 - 40.000 = 27.500.'],
          ],
          'margin',
        ),
        lesson(
          'kd-3-memilih', 'Memilih Mitra: Kecocokan Lebih Penting dari Jumlah', 'Menengah', '6 min',
          'Mitra yang baik cocok dengan pelangganmu, menjaga citra mereknya, dan bisa dipercaya. Periksa sebelum bekerja sama.',
          'Kriteria dan Uji Mitra',
          'Seperti memilih rekan perjalanan: kecocokan dan kejujuran lebih penting dari sekadar banyak.',
          'Kriteria: menjangkau pelanggan yang sama, reputasi dan cara jualnya jujur, kemampuan menjual dan melayani, serta kemauan mengikuti panduan merek. Periksa rekam jejak lewat referensi dan ulasan, dan mulailah dengan pesanan percobaan kecil. Hindari mitra yang menjanjikan hasil luar biasa tanpa bukti atau meminta kamu menyerahkan banyak hal di muka.',
          'Mitra x Kepercayaan', 'Mitra mewakili namamu. Satu mitra yang curang atau kasar bisa merusak citra yang kamu bangun lama.',
          'Mitra yang Menjual Berlebihan (ilustrasi)', 'Seorang reseller menjanjikan hal yang tidak benar tentang produk agar laku. Pelanggan kecewa dan menyalahkan produsennya. Setelah ada panduan klaim yang tegas, masalah berkurang.',
          'Periksa rekam jejak dan mulai dengan uji kecil.',
          ['Buat daftar kriteria mitra ideal.', 'Minta referensi dan periksa ulasannya.', 'Mulai dengan pesanan percobaan kecil.'],
          {
            title: 'Dilema Mitra Besar yang Meragukan', context: 'Calon mitra berjanji menjual sangat banyak, tetapi rekam jejaknya tidak jelas dan ia meminta stok besar di muka.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Memeriksa rekam jejak dan memulai dengan pesanan percobaan kecil sebelum komitmen lebih besar.', 'Risikomu terbatas dan kamu menilai kenyataan.', 'Bukti sebelum komitmen.'],
              ['Menyerahkan stok besar karena tergiur janji.', 'Jika gagal, kerugianmu besar.', 'Janji bukan jaminan.'],
              ['Menolak tanpa mencari tahu.', 'Kamu bisa melewatkan mitra baik.', 'Periksa dulu faktanya.'],
            ],
          },
          [
            ['Sebelum bermitra, sebaiknya...', ['Percaya janji saja', 'Periksa rekam jejak dan uji kecil', 'Serahkan semua stok', 'Abaikan ulasan'], 1, 'Bukti mengurangi risiko.'],
            ['Mitra yang cocok adalah yang...', ['Menjanjikan hasil berlebihan', 'Menjangkau pelanggan yang sama dan jujur', 'Tidak mau mengikuti panduan', 'Selalu paling murah'], 1, 'Kecocokan dan kejujuran penting.'],
          ],
        ),
      ],
    },
    {
      title: 'Model dan Kesepakatan',
      lessons: [
        lesson(
          'kd-4-dropship', 'Dropship dan Konsinyasi: Dua Model, Dua Risiko', 'Menengah', '6 min',
          'Dropship: mitra menjual dan produsen mengirim langsung. Konsinyasi: barang dititipkan dan dibayar saat terjual. Risiko stok, kas, dan retur berbeda.',
          'Model Dropship dan Konsinyasi',
          'Seperti menitipkan barang di toko teman: dia tidak membayar di depan, jadi risiko dan kontrol harus disepakati jelas.',
          'Pada dropship, kamu menanggung kesiapan stok dan ketepatan pengiriman, sedangkan mitra menanggung penjualan; stok kosong atau terlambat merusak nama kedua pihak. Pada konsinyasi, barang tetap milikmu sampai terjual: kas tertahan, ada risiko rusak, hilang, dan retur, jadi perlu pencatatan serah-terima, jadwal laporan dan pembayaran, serta aturan barang yang tidak laku. Ilustrasi: 100 unit dititipkan dan 70 terjual berarti 30 unit kembali atau perlu keputusan, dan kamu baru menerima uang dari 70 unit.',
          'Model x Kas', 'Konsinyasi menahan kasmu pada barang yang belum terjual. Hitung kebutuhan modal kerjanya.',
          'Titipan yang Tidak Tercatat (ilustrasi)', 'Seorang penjual menitipkan barang tanpa daftar serah-terima. Saat dihitung, jumlah tidak cocok dan keduanya saling curiga. Setelah memakai daftar tertulis dan laporan mingguan, perselisihan berhenti.',
          'Catat serah-terima dan sepakati jadwal laporan dan pembayaran.',
          ['Pilih model yang cocok dengan kasmu.', 'Buat formulir serah-terima barang.', 'Sepakati jadwal laporan dan pembayaran.'],
          {
            title: 'Dilema Titip Jual Tanpa Catatan', context: 'Seorang kenalan mau menjualkan produkmu dengan sistem titip, hanya berdasarkan percakapan.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Membuat daftar serah-terima dan kesepakatan sederhana tertulis tentang pembayaran, retur, dan jadwal laporan.', 'Kedua pihak jelas haknya dan selisih mudah ditelusuri.', 'Catatan tertulis mencegah perselisihan.'],
              ['Menitipkan begitu saja karena percaya.', 'Bila selisih, tidak ada dasar penyelesaian.', 'Kepercayaan tetap perlu catatan.'],
              ['Menolak semua titip jual.', 'Kamu melewatkan jalur penjualan yang mungkin sehat.', 'Atur dengan jelas, bukan menolak.'],
            ],
          },
          [
            ['Pada konsinyasi, barang yang belum terjual...', ['Menjadi milik mitra', 'Tetap milikmu', 'Hilang otomatis', 'Dibayar penuh di muka'], 1, 'Kepemilikan tetap sampai terjual.'],
            ['Dari 100 unit konsinyasi, 70 terjual. Unit yang belum terjual adalah...', ['10', '30', '70', '100'], 1, '100 - 70 = 30.'],
          ],
        ),
        lesson(
          'kd-5-tertulis', 'Kesepakatan Tertulis: Jelas di Awal, Aman di Akhir', 'Menengah', '6 min',
          'Kesepakatan tertulis menjelaskan hak dan kewajiban kedua pihak. Hal pokok perlu jelas, dan untuk dokumen yang mengikat, minta advokat memeriksanya.',
          'Isi Pokok Kesepakatan Mitra',
          'Seperti peta sebelum perjalanan bersama: semua tahu tujuan, jalur, dan siapa membawa apa.',
          'Hal yang biasanya perlu jelas: para pihak, produk dan wilayah atau saluran, harga dan diskon, cara dan waktu pembayaran, target (bila ada), siapa yang menangani retur dan keluhan, penggunaan merek dan materi, jangka waktu, dan cara mengakhiri. Contoh daftar ini hanya untuk membantu diskusi, bukan dokumen hukum. Perjanjian yang mengikat, apalagi bernilai besar atau eksklusif, sebaiknya disusun atau ditinjau advokat karena aturannya dapat berbeda untuk setiap kasus.',
          'Kesepakatan x Hukum', 'Ingatan kabur seiring waktu. Dokumen yang jelas mengurangi salah paham, tetapi dokumen yang buruk bisa merugikan.',
          'Ingatan yang Berbeda (ilustrasi)', 'Dua pihak sepakat lisan soal diskon dan tidak mencatat. Setelah beberapa bulan, ingatan mereka berbeda dan hubungan memburuk. Setelah memakai kesepakatan tertulis yang ditinjau advokat, hal serupa dapat dirujuk.',
          'Tulis hal pokok, dan minta advokat meninjau yang mengikat.',
          ['Daftar hal pokok yang perlu disepakati.', 'Susun ringkasan kesepakatan untuk diskusi.', 'Minta advokat meninjau sebelum ditandatangani.'],
          {
            title: 'Dilema Kontrak Unduhan', context: 'Mitra menawarkan template kontrak dari internet dan meminta kamu langsung menandatanganinya.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Membaca dengan teliti, mencatat hal yang tidak jelas, dan meminta advokat memeriksanya sebelum menandatangani.', 'Kamu memahami komitmenmu dan mengurangi risiko.', 'Dokumen mengikat perlu ditinjau ahli.'],
              ['Menandatangani langsung karena sudah umum.', 'Kamu bisa terikat pada hal yang tidak kamu pahami.', 'Template tidak menjamin cocok.'],
              ['Mengabaikan dokumen dan hanya bicara lisan.', 'Tidak ada pegangan bila berselisih.', 'Catatan tertulis tetap perlu.'],
            ],
          },
          [
            ['Perjanjian kemitraan yang mengikat sebaiknya...', ['Tanpa ditinjau', 'Ditinjau advokat', 'Hanya lisan', 'Disembunyikan'], 1, 'Aturan bisa berbeda tiap kasus.'],
            ['Salah satu hal pokok kesepakatan adalah...', ['Warna kemasan', 'Cara dan waktu pembayaran', 'Hobi mitra', 'Cuaca'], 1, 'Pembayaran harus jelas.'],
          ],
        ),
        lesson(
          'kd-6-insentif', 'Insentif dan Target: Mendorong Hal yang Benar', 'Menengah', '6 min',
          'Insentif membentuk perilaku mitra. Rancang agar mendorong penjualan sehat, bukan sekadar angka yang bisa dipermainkan.',
          'Insentif dan Target yang Sehat',
          'Seperti arah angin pada layar: ia menentukan ke mana perahu bergerak, jadi pastikan tujuannya benar.',
          'Insentif umum: komisi dari penjualan, bonus saat mencapai target, dan dukungan tambahan. Ilustrasi: komisi 5% dari penjualan Rp 20.000.000 = Rp 1.000.000. Hati-hati: bila hanya volume yang dihargai, mitra bisa menekan harga, mengabaikan layanan, atau memaksa stok. Imbangi dengan ukuran lain seperti kepuasan pelanggan dan tingkat retur. Ingat hukum Goodhart: ukuran yang dijadikan target sering kehilangan maknanya.',
          'Insentif x Psikologi', 'Orang merespons apa yang diukur dan diberi hadiah, bukan selalu apa yang kamu maksud.',
          'Target yang Dikejar dengan Cara Salah (ilustrasi)', 'Seorang produsen hanya memberi bonus untuk jumlah penjualan. Sebagian mitra menjual dengan klaim berlebihan dan retur melonjak. Setelah retur dan ulasan ikut dihitung, perilaku membaik.',
          'Imbangi volume dengan mutu penjualan.',
          ['Tentukan komisi dan bonus yang jelas.', 'Tambahkan ukuran mutu: retur dan ulasan.', 'Tinjau efek insentif tiap kuartal.'],
          {
            title: 'Dilema Bonus Volume', context: 'Kamu ingin memberi bonus besar hanya untuk jumlah penjualan terbanyak.',
            dilemma: 'Bagaimana merancangnya?',
            choices: [
              ['Menggabungkan volume dengan ukuran mutu seperti retur dan kepuasan pelanggan.', 'Mitra terdorong menjual dengan cara yang sehat.', 'Ukuran seimbang mencegah permainan.'],
              ['Hanya menghargai volume.', 'Mitra bisa menjual dengan cara merugikan.', 'Target tunggal mudah dipermainkan.'],
              ['Tidak memberi insentif apa pun.', 'Motivasi mitra mungkin rendah.', 'Insentif yang adil membantu.'],
            ],
          },
          [
            ['Komisi 5% dari penjualan Rp 20.000.000 adalah...', ['Rp 100.000', 'Rp 1.000.000', 'Rp 5.000.000', 'Rp 500.000'], 1, '20.000.000 x 0,05 = 1.000.000.'],
            ['Insentif yang sehat sebaiknya...', ['Hanya volume', 'Menggabungkan volume dan mutu', 'Tanpa aturan', 'Tidak jelas'], 1, 'Keseimbangan mencegah perilaku buruk.'],
          ],
        ),
      ],
    },
    {
      title: 'Mengelola dan Mengevaluasi',
      lessons: [
        lesson(
          'kd-7-kelola', 'Mengelola Mitra: Dukungan, Panduan, dan Batas', 'Mahir', '6 min',
          'Mitra yang didukung menjual lebih baik. Beri materi, pelatihan, dan komunikasi rutin, serta hati-hati soal pengaturan harga jual.',
          'Dukungan dan Aturan Main Mitra',
          'Seperti pelatih tim: ia memberi perlengkapan dan strategi, tetapi tidak bermain menggantikan pemain.',
          'Beri mitra: pengetahuan produk, foto dan materi yang boleh dipakai, panduan klaim yang benar, dan jalur komunikasi yang jelas. Tinjau berkala. Soal harga: menetapkan harga jual minimum atau mengatur mitra secara ketat dapat berkaitan dengan aturan persaingan usaha; tanyakan ke advokat sebelum menerapkan aturan harga yang mengikat. Menyarankan harga eceran biasanya lebih aman daripada mewajibkannya, tetapi penilaian bergantung pada kasus.',
          'Mitra x Hukum', 'Ingin menjaga citra harga wajar, tetapi caranya perlu hati-hati agar tidak melanggar aturan yang berlaku.',
          'Panduan yang Menjaga Semua Pihak (ilustrasi)', 'Seorang produsen memberi paket materi dan panduan klaim, serta pertemuan bulanan. Mitra merasa didukung, dan keluhan pelanggan terkait klaim turun.',
          'Dukung dengan materi, tegas pada klaim, hati-hati pada harga.',
          ['Buat paket materi dan panduan klaim.', 'Jadwalkan komunikasi rutin dengan mitra.', 'Tanyakan ke advokat sebelum mengikat aturan harga.'],
          {
            title: 'Dilema Harga Jual Mitra', context: 'Beberapa mitra menjual jauh lebih murah dan kamu ingin melarang mereka menjual di bawah harga tertentu.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Berbicara dengan mitra, menjelaskan dampaknya pada citra, dan berkonsultasi dengan advokat sebelum membuat aturan harga yang mengikat.', 'Masalah ditangani dengan komunikasi dan risiko hukum dihindari.', 'Aturan harga perlu ditinjau ahli.'],
              ['Mewajibkan harga minimum begitu saja.', 'Bisa menimbulkan masalah hukum.', 'Periksa dulu aturannya.'],
              ['Membiarkan harga kacau tanpa pembicaraan.', 'Citra dan mitra lain bisa terganggu.', 'Komunikasi tetap perlu.'],
            ],
          },
          [
            ['Sebelum membuat aturan harga yang mengikat untuk mitra, sebaiknya...', ['Langsung menerapkan', 'Berkonsultasi dengan advokat', 'Mengabaikan hukum', 'Menyembunyikannya'], 1, 'Aturan persaingan usaha berlaku.'],
            ['Dukungan untuk mitra mencakup...', ['Materi dan panduan klaim', 'Klaim berlebihan', 'Tidak ada komunikasi', 'Larangan bertanya'], 0, 'Dukungan membantu mitra menjual dengan benar.'],
          ],
        ),
        lesson(
          'kd-8-evaluasi', 'Mengevaluasi dan Mengakhiri Kemitraan dengan Baik', 'Mahir', '6 min',
          'Tinjau kinerja mitra secara berkala, hindari bergantung pada satu mitra, dan akhiri kemitraan sesuai kesepakatan dengan cara yang menjaga hubungan.',
          'Evaluasi, Konsentrasi, dan Pengakhiran',
          'Seperti merawat kebun: mencabut yang tidak tumbuh dan menanam beragam agar satu hama tidak menghabiskan semuanya.',
          'Evaluasi dengan ukuran sederhana: penjualan, retur, keluhan, ketepatan pembayaran, dan kepatuhan pada panduan. Waspadai ketergantungan: bila satu mitra menyumbang Rp 6.000.000 dari omzet Rp 10.000.000, berarti 60% omzet bergantung pada satu pihak; bila ia pergi, usahamu terguncang. Sebarkan sumber penjualan. Bila perlu mengakhiri, ikuti cara dan pemberitahuan yang tertulis di kesepakatan, selesaikan stok dan pembayaran, dan konsultasikan ke advokat bila ada sengketa.',
          'Evaluasi x Risiko', 'Konsentrasi omzet pada satu mitra adalah risiko tersembunyi. Evaluasi dan penyebaran mengurangi kerentanan.',
          'Terlalu Bergantung pada Satu Mitra (ilustrasi)', 'Seorang produsen mendapat sebagian besar omzet dari satu distributor. Ketika distributor itu berhenti mendadak, omzetnya anjlok. Setelah itu ia membangun beberapa saluran penjualan.',
          'Ukur, sebarkan, dan akhiri dengan sopan sesuai kesepakatan.',
          ['Hitung persentase omzet per mitra.', 'Tetapkan batas ketergantungan yang nyaman.', 'Pelajari klausul pengakhiran di kesepakatanmu.'],
          {
            title: 'Dilema Mitra Terbesar', context: 'Satu mitra menyumbang 60% omzetmu dan mulai meminta syarat yang makin berat.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menegosiasikan dengan data, sambil mulai membangun saluran dan mitra lain untuk mengurangi ketergantungan.', 'Posisi tawarmu membaik dan risiko menurun.', 'Penyebaran melindungi usaha.'],
              ['Menuruti semua tuntutan agar dia tidak pergi.', 'Margin tergerus dan ketergantungan makin dalam.', 'Ketergantungan melemahkan posisimu.'],
              ['Memutus hubungan mendadak tanpa persiapan.', 'Omzet bisa anjlok dan bisa melanggar kesepakatan.', 'Akhiri sesuai kesepakatan dan dengan persiapan.'],
            ],
          },
          [
            ['Satu mitra menyumbang 6 juta dari omzet 10 juta. Persentasenya...', ['6%', '40%', '60%', '600%'], 2, '6 dibagi 10 sama dengan 60%.'],
            ['Mengakhiri kemitraan sebaiknya...', ['Mendadak tanpa pemberitahuan', 'Sesuai cara di kesepakatan tertulis', 'Dengan ancaman', 'Tanpa menyelesaikan pembayaran'], 1, 'Ikuti kesepakatan dan selesaikan kewajiban.'],
          ],
        ),
      ],
    },
  ],
});
