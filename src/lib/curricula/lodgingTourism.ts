import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum usaha penginapan dan wisata lokal skala kecil. Angka (rupiah, persen, kamar) adalah ilustrasi hitung;
// komisi dan tarif pada contoh adalah angka rekaan. Bukan nasihat hukum, pajak, atau keselamatan profesional. Izin
// usaha penginapan, standar keselamatan, dan pajak daerah diatur ketentuan yang berlaku dan dapat berubah.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Ekonomi']);

export const LODGING_TOURISM_CURRICULUM = buildPath({
  id: 'curriculum-penginapan-wisata-lokal',
  topic: 'Penginapan dan Wisata Lokal: Tamu Puas, Warga Ikut Untung',
  description:
    'Delapan pelajaran mengelola homestay, penginapan kecil, atau paket wisata lokal: memahami tamu, okupansi dan tarif, biaya per kamar terjual, harga musiman yang jujur, ulasan dan ekspektasi, kebersihan dan keselamatan, kanal pemesanan, serta pengalaman lokal yang adil bagi warga.',
  stages: [
    {
      title: 'Tamu, Tarif, dan Biaya',
      lessons: [
        lesson(
          'pn-1-tamu', 'Memahami Tamu: Siapa yang Datang dan Mengapa', 'Pemula', '6 min',
          'Tamu keluarga, pekerja jarak jauh, dan pelancong bekal terbatas butuh hal berbeda. Pahami satu atau dua kelompok utama dan layani dengan baik.',
          'Segmen Tamu',
          'Seperti menyiapkan makan malam: menunya berbeda untuk anak-anak dan untuk rekan kerja.',
          'Tanyakan: siapa tamu terbanyakmu, kapan mereka datang, berapa lama menginap, dan apa yang paling mereka hargai (kebersihan, tenang, lokasi, sarapan, internet)? Bicaralah langsung dengan tamu dan baca umpan balik. Fokus pada keunggulan nyata yang kamu miliki, dan jangan mengejar semua jenis tamu sekaligus.',
          'Tamu x Fokus', 'Penginapan yang jelas untuk siapa lebih mudah dikenang dan direkomendasikan.',
          'Untuk Semua Orang, Tidak Cocok untuk Siapa Pun (ilustrasi)', 'Sebuah penginapan mencoba menarik rombongan besar, pekerja, dan pasangan sekaligus. Fasilitas setengah-setengah. Setelah fokus pada keluarga kecil, ulasannya lebih konsisten.',
          'Pilih satu atau dua kelompok tamu dan layani dengan baik.',
          ['Catat asal dan tujuan tamu tiga bulan terakhir.', 'Tanyakan hal yang paling mereka hargai.', 'Pilih satu kelompok utama.'],
          {
            title: 'Dilema Semua Tamu', context: 'Kamu ingin menerima semua jenis tamu agar kamar selalu terisi.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memilih satu atau dua kelompok utama, menyesuaikan fasilitas dan pesan untuk mereka.', 'Pengalaman lebih konsisten dan mudah direkomendasikan.', 'Fokus membantu.'],
              ['Mencoba menyenangkan semua orang.', 'Fasilitas setengah-setengah.', 'Terlalu melebar.'],
              ['Tidak peduli siapa yang datang.', 'Kamu tidak belajar dari tamu.', 'Pahami tamu.'],
            ],
          },
          [
            ['Memahami tamu dimulai dari...', ['Menebak', 'Mengumpulkan data dan bertanya langsung', 'Mengabaikan', 'Meniru'], 1, 'Data nyata.'],
            ['Fokus pada satu atau dua kelompok membantu...', ['Mengaburkan', 'Mengonsistenkan pengalaman', 'Mengurangi mutu', 'Menyembunyikan'], 1, 'Pengalaman konsisten.'],
          ],
        ),
        lesson(
          'pn-2-okupansi', 'Okupansi dan Pendapatan per Kamar', 'Menengah', '7 min',
          'Okupansi adalah persentase kamar yang terisi. Pendapatan per kamar tersedia menggabungkan okupansi dan tarif, lebih jujur daripada tarif saja.',
          'Okupansi, Tarif Rata-rata, dan Pendapatan per Kamar',
          'Seperti bus: yang penting bukan hanya harga tiket, tetapi berapa kursi yang terisi.',
          'Ilustrasi: 10 kamar x 30 hari = 300 malam kamar tersedia. Terjual 150 malam = okupansi 50%. Tarif rata-rata Rp 300.000 menghasilkan Rp 45 juta. Pendapatan per kamar tersedia = 45.000.000 / 300 = Rp 150.000 (sama dengan okupansi 50% x tarif 300.000). Menaikkan tarif belum tentu menaikkan pendapatan bila okupansi turun lebih banyak. Uji kombinasi tarif dan okupansi, jangan hanya salah satunya.',
          'Okupansi x Harga', 'Kamar kosong hari ini tidak bisa dijual besok; malam yang lewat hilang selamanya.',
          'Tarif Tinggi, Kamar Kosong (ilustrasi)', 'Pemilik menaikkan tarif tinggi dan okupansi anjlok. Pendapatan bulanannya malah turun. Setelah menyeimbangkan tarif, pendapatannya membaik.',
          'Pantau okupansi dan tarif bersama.',
          ['Hitung okupansi bulan lalu.', 'Hitung tarif rata-rata.', 'Hitung pendapatan per kamar tersedia.'],
          {
            title: 'Dilema Naikkan Tarif', context: 'Kamu ingin menaikkan tarif 20% tetapi khawatir okupansi turun.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menguji kenaikan bertahap dan membandingkan pendapatan per kamar tersedia, bukan tarif saja.', 'Keputusan berdasar hasil.', 'Ukur gabungan.'],
              ['Menaikkan tanpa memantau.', 'Okupansi bisa anjlok.', 'Pantau.'],
              ['Tidak pernah menaikkan.', 'Pendapatan bisa tertahan.', 'Uji.'],
            ],
          },
          [
            ['150 malam terjual dari 300 tersedia = okupansi...', ['25%', '50%', '75%', '150%'], 1, '150/300.'],
            ['Okupansi 50% x tarif 300.000 = pendapatan per kamar tersedia...', ['Rp 150.000', 'Rp 300.000', 'Rp 600.000', 'Rp 15.000'], 0, '0,5 x 300.000.'],
          ],
          'pricing',
        ),
        lesson(
          'pn-3-biaya', 'Biaya per Kamar Terjual dan Titik Impas', 'Menengah', '6 min',
          'Hitung biaya tiap malam kamar terjual dan biaya tetap bulanan untuk mengetahui okupansi minimum agar tidak rugi.',
          'Biaya Variabel dan Tetap Penginapan',
          'Seperti menghitung biaya satu porsi dan sewa dapur: yang pertama naik dengan penjualan, yang kedua tidak.',
          'Biaya per malam terjual (ilustrasi): kebersihan Rp 40.000, perlengkapan habis pakai Rp 15.000, listrik dan air tambahan Rp 20.000 = Rp 75.000. Tarif Rp 300.000 memberi kontribusi Rp 225.000 per malam. Bila biaya tetap bulanan (gaji tetap, cicilan, perawatan) Rp 20 juta, titik impas = 20.000.000 / 225.000 = sekitar 89 malam, atau sekitar 30% dari 300 malam tersedia. Itu batas bawah, belum laba.',
          'Biaya x Okupansi', 'Mengetahui titik impas membuat keputusan promosi dan harga lebih tenang.',
          'Okupansi di Bawah Impas (ilustrasi)', 'Pemilik merasa ramai di akhir pekan tetapi sepi di hari kerja. Setelah menghitung, ia sadar rata-rata okupansinya di bawah titik impas dan menyesuaikan harga hari kerja.',
          'Hitung titik impas okupansi.',
          ['Hitung biaya per malam terjual.', 'Jumlahkan biaya tetap bulanan.', 'Hitung titik impas dalam malam dan persen.'],
          {
            title: 'Dilema Diskon Hari Kerja', context: 'Hari kerja sepi dan kamu mempertimbangkan diskon besar.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memastikan tarif diskon masih di atas biaya per malam dan menguji dampaknya pada pendapatan.', 'Kamar terisi dengan kontribusi positif.', 'Hitung batas.'],
              ['Menurunkan hingga di bawah biaya.', 'Rugi tiap malam terisi.', 'Batasi diskon.'],
              ['Tidak melakukan apa pun.', 'Kamar kosong terus.', 'Uji.'],
            ],
          },
          [
            ['Tarif 300.000 dikurangi biaya 75.000 = kontribusi...', ['Rp 225.000', 'Rp 300.000', 'Rp 75.000', 'Rp 375.000'], 0, '300.000 - 75.000.'],
            ['Biaya tetap 20 juta dibagi kontribusi 225.000 kira-kira...', ['89 malam', '20 malam', '300 malam', '225 malam'], 0, '20.000.000/225.000.'],
          ],
          'breakeven',
        ),
      ],
    },
    {
      title: 'Harga, Ulasan, dan Keselamatan',
      lessons: [
        lesson(
          'pn-4-musim', 'Harga Musiman yang Jujur', 'Menengah', '6 min',
          'Tarif boleh berbeda di akhir pekan dan musim ramai, tetapi harus jelas dan tidak menyesatkan.',
          'Penetapan Tarif Musiman',
          'Seperti tiket kereta: harga berbeda menurut hari, tetapi tertulis jelas sebelum membeli.',
          'Tentukan tarif dasar, tarif akhir pekan, dan tarif musim ramai berdasarkan permintaan dan biayamu. Ilustrasi rata-rata tertimbang: 5 hari kerja Rp 250.000 dan 2 hari akhir pekan Rp 350.000 menghasilkan (5 x 250.000 + 2 x 350.000) / 7 = sekitar Rp 278.600 per malam. Tampilkan tarif akhir dengan jelas, termasuk biaya tambahan, sebelum tamu membayar. Jangan memasang harga coret palsu atau menyembunyikan biaya.',
          'Harga x Kejelasan', 'Kejutan biaya di akhir mengubah tamu puas menjadi pemberi ulasan buruk.',
          'Biaya Tambahan yang Tiba-tiba (ilustrasi)', 'Tamu membayar lebih banyak di akhir karena biaya tidak dicantumkan. Ia memberi ulasan buruk. Setelah semua biaya ditampilkan sejak awal, keluhan hilang.',
          'Tarif jelas di awal, tanpa biaya tersembunyi.',
          ['Tetapkan tiga level tarif.', 'Cantumkan semua biaya di halaman pemesanan.', 'Hitung tarif rata-rata tertimbang.'],
          {
            title: 'Dilema Harga Coret', context: 'Kamu tergoda memasang harga coret lebih tinggi agar diskonmu tampak besar.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menampilkan tarif yang benar-benar berlaku dengan semua biaya yang jelas.', 'Tamu percaya dan ulasan baik.', 'Kejelasan.'],
              ['Memasang harga coret palsu.', 'Menyesatkan dan berisiko.', 'Hindari.'],
              ['Menyembunyikan biaya tambahan.', 'Tamu kecewa.', 'Tampilkan semua.'],
            ],
          },
          [
            ['Rata-rata tertimbang (5x250.000 + 2x350.000)/7 kira-kira...', ['Rp 278.600', 'Rp 300.000', 'Rp 250.000', 'Rp 350.000'], 0, '1.950.000/7.'],
            ['Tarif sebaiknya...', ['Disembunyikan', 'Jelas termasuk semua biaya', 'Berubah mendadak', 'Dipalsukan'], 1, 'Kejelasan.'],
          ],
        ),
        lesson(
          'pn-5-ulasan', 'Ulasan dan Ekspektasi: Janji yang Ditepati', 'Menengah', '6 min',
          'Ulasan baik lahir dari harapan yang realistis dan pengalaman yang melampauinya sedikit. Foto dan deskripsi harus jujur.',
          'Ekspektasi dan Ulasan',
          'Seperti menjanjikan makan malam sederhana lalu menyuguhkan lebih baik: tamu pulang senang.',
          'Gunakan foto asli dengan cahaya baik, tampilkan kondisi sebenarnya, sebut kekurangan penting (mis. kamar di lantai atas tanpa lift, suara jalan). Beri tahu detail tiba: cara menuju lokasi, jam masuk, dan kontak. Tangani keluhan saat tamu masih di tempat. Minta ulasan dengan sopan dan jangan menawarkan imbalan untuk ulasan positif atau menekan tamu. Jangan membuat ulasan palsu.',
          'Ulasan x Kepercayaan', 'Kekecewaan lahir dari selisih antara janji dan kenyataan; kejujuran mengecilkan selisih.',
          'Pemandangan yang Tidak Ada (ilustrasi)', 'Deskripsi menyebut pemandangan indah padahal terhalang bangunan. Tamu kecewa dan memberi ulasan buruk. Setelah deskripsi diperbaiki, ulasannya lebih adil.',
          'Janji jujur, tangani keluhan cepat.',
          ['Perbarui foto dan deskripsi dengan jujur.', 'Siapkan petunjuk kedatangan.', 'Tangani keluhan saat tamu masih menginap.'],
          {
            title: 'Dilema Ulasan Buruk', context: 'Seorang tamu memberi ulasan buruk yang sebagian benar.',
            dilemma: 'Apa tanggapanmu?',
            choices: [
              ['Menjawab dengan sopan, mengakui yang benar, menjelaskan perbaikan, dan memperbaikinya.', 'Calon tamu melihat kamu bertanggung jawab.', 'Tanggapi jujur.'],
              ['Menyerang tamu di kolom ulasan.', 'Citra rusak.', 'Jangan.'],
              ['Membuat ulasan palsu untuk menutupi.', 'Menipu dan berisiko.', 'Jangan memalsukan.'],
            ],
          },
          [
            ['Ulasan baik lahir dari...', ['Janji berlebihan', 'Ekspektasi realistis dan layanan baik', 'Ulasan palsu', 'Menghindari tamu'], 1, 'Realistis.'],
            ['Ulasan palsu itu...', ['Boleh', 'Tidak jujur dan berisiko', 'Wajib', 'Tidak berpengaruh'], 1, 'Menipu.'],
          ],
        ),
        lesson(
          'pn-6-aman', 'Kebersihan dan Keselamatan Tamu', 'Pemula', '6 min',
          'Tamu mempercayakan keselamatannya padamu. Kebersihan, keamanan, dan kesiapsiagaan darurat adalah dasar.',
          'Kebersihan dan Keselamatan',
          'Seperti rumah yang kamu siapkan untuk keluarga: bersih, aman, dan tahu apa yang dilakukan bila ada masalah.',
          'Dasar: kamar dan kamar mandi bersih dan kering, seprai dan handuk bersih, kunci dan penerangan yang berfungsi, instalasi listrik dan gas yang aman, jalur keluar yang jelas, alat pemadam yang mudah dijangkau, dan nomor darurat yang dipasang jelas. Latih pegawai menangani keadaan darurat. Perizinan, standar keselamatan, dan kewajiban penginapan mengikuti aturan yang berlaku dan dapat berubah; tanyakan ke dinas pariwisata atau instansi terkait di daerahmu. Jalur ini bukan pemeriksaan keselamatan.',
          'Keselamatan x Tanggung Jawab', 'Satu kecelakaan yang bisa dicegah dapat mengakhiri usaha dan melukai orang.',
          'Alat Pemadam yang Terkunci (ilustrasi)', 'Pemilik menaruh alat pemadam di lemari terkunci. Setelah mengaturnya di tempat yang mudah dijangkau dan melatih pegawai, penginapan lebih siap.',
          'Bersih, aman, siap darurat, dan tanya instansi.',
          ['Buat daftar periksa kebersihan harian.', 'Periksa jalur keluar dan alat pemadam.', 'Tanyakan ke dinas soal izin dan standar.'],
          {
            title: 'Dilema Perbaikan Tertunda', context: 'Ada stopkontak longgar di salah satu kamar, tetapi kamar itu sedang laris.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menutup kamar itu sementara dan memperbaikinya oleh orang yang kompeten.', 'Tamu terlindungi.', 'Keselamatan lebih penting.'],
              ['Tetap menyewakan karena laris.', 'Risiko bahaya bagi tamu.', 'Jangan berkompromi.'],
              ['Memperbaiki sendiri tanpa keahlian.', 'Risiko lebih besar.', 'Serahkan ke ahli.'],
            ],
          },
          [
            ['Instalasi yang bermasalah sebaiknya...', ['Dibiarkan', 'Diperbaiki ahli sebelum disewakan', 'Disembunyikan', 'Diabaikan'], 1, 'Keselamatan.'],
            ['Soal izin penginapan sebaiknya...', ['Menebak', 'Bertanya ke dinas atau instansi terkait', 'Mengabaikan', 'Meniru tetangga'], 1, 'Aturan berlaku.'],
          ],
        ),
      ],
    },
    {
      title: 'Kanal dan Komunitas',
      lessons: [
        lesson(
          'pn-7-kanal', 'Kanal Pemesanan dan Biaya Komisi', 'Menengah', '6 min',
          'Platform pemesanan menjangkau lebih banyak tamu tetapi memotong komisi. Hitung pendapatan bersih dan bangun pemesanan langsung.',
          'Komisi dan Pemesanan Langsung',
          'Seperti menitip jual di toko besar: ramai pengunjung, tetapi ada bagian yang diambil.',
          'Ilustrasi (angka rekaan): tarif Rp 300.000 dengan komisi 15% = Rp 45.000, pendapatan bersih Rp 255.000. Periksa syarat dan komisi terbaru dari penyedia karena bisa berubah. Bangun pemesanan langsung lewat pesan, media sosial, dan tamu berulang, dengan keuntungan jelas bagi tamu (mis. sarapan atau jadwal fleksibel) tanpa melanggar syarat platform. Jangan bergantung pada satu kanal.',
          'Kanal x Ketergantungan', 'Ketergantungan pada satu platform membuatmu rentan terhadap perubahan aturan dan komisi.',
          'Semua Tamu dari Satu Aplikasi (ilustrasi)', 'Hampir semua tamu datang dari satu aplikasi. Ketika aturan berubah, pemesanannya turun. Setelah membangun pelanggan langsung, ia lebih tenang.',
          'Hitung bersih dan seimbangkan kanal.',
          ['Hitung pendapatan bersih per kanal.', 'Kumpulkan kontak tamu berulang dengan izin.', 'Tawarkan alasan memesan langsung.'],
          {
            title: 'Dilema Ketergantungan Platform', context: 'Hampir seluruh pemesananmu berasal dari satu platform.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Membangun kanal langsung dan menyeimbangkan, sambil mematuhi syarat platform.', 'Risiko berkurang.', 'Seimbangkan.'],
              ['Tetap bergantung penuh.', 'Rentan.', 'Berisiko.'],
              ['Meninggalkan platform tanpa rencana.', 'Pesanan hilang.', 'Bertahap.'],
            ],
          },
          [
            ['Tarif 300.000 dengan komisi 15% menghasilkan bersih...', ['Rp 255.000', 'Rp 285.000', 'Rp 45.000', 'Rp 300.000'], 0, '300.000 x 0,85.'],
            ['Kanal pemesanan sebaiknya...', ['Satu saja', 'Beragam', 'Tanpa catatan', 'Disembunyikan'], 1, 'Menyebar risiko.'],
          ],
          'margin',
        ),
        lesson(
          'pn-8-warga', 'Pengalaman Lokal yang Adil bagi Warga dan Alam', 'Mahir', '7 min',
          'Pengalaman otentik membuat tamu terkesan, asalkan warga ikut dilibatkan dan mendapat bagian yang adil, serta budaya dan alam dihormati.',
          'Wisata Berbasis Komunitas',
          'Seperti pesta di kampung: semua senang bila semua ikut dan semua kebagian.',
          'Libatkan warga sebagai pemandu, pengrajin, penyedia makanan, atau pengangkut dengan pembagian jelas dan tertulis. Ilustrasi: paket Rp 500.000 per tamu dengan pembagian yang disepakati ke penyedia, pengelola, dan dana bersama. Hormati adat, tempat keramat, dan aturan setempat; briefing tamu soal sopan santun dan kebersihan; batasi jumlah agar alam tidak rusak; jangan menjanjikan atraksi yang tidak bisa dijamin. Perjanjian kerja sama dan izin kegiatan wisata mengikuti aturan yang berlaku; konsultasikan dengan advokat dan instansi terkait.',
          'Wisata x Keberlanjutan', 'Wisata yang merusak sumbernya menghancurkan dirinya sendiri; yang adil bertahan lama.',
          'Keuntungan yang Tidak Sampai ke Desa (ilustrasi)', 'Sebuah paket wisata hanya menguntungkan pengelola, sementara warga merasa diabaikan dan menolak ikut. Setelah pembagian disepakati dan dicatat terbuka, kerja sama pulih.',
          'Bagi adil, hormati budaya dan alam, jaga janji.',
          ['Tulis pembagian pendapatan bersama warga.', 'Buat briefing sopan santun untuk tamu.', 'Tetapkan batas jumlah tamu.'],
          {
            title: 'Dilema Atraksi Budaya', context: 'Tamu ingin mengikuti ritual yang sakral bagi warga dan sebagian warga keberatan.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menghormati keberatan warga, menawarkan pengalaman lain yang disetujui, dan menjelaskannya ke tamu.', 'Hubungan dengan warga dan tamu terjaga.', 'Hormati budaya.'],
              ['Memaksakan demi menarik tamu.', 'Merusak kepercayaan warga.', 'Jangan.'],
              ['Menjanjikan ritual tanpa bertanya.', 'Janji bisa gagal.', 'Tanya dulu.'],
            ],
          },
          [
            ['Pembagian pendapatan dengan warga sebaiknya...', ['Rahasia', 'Disepakati dan tertulis', 'Sepihak', 'Berubah-ubah'], 1, 'Adil dan jelas.'],
            ['Kegiatan wisata sebaiknya...', ['Merusak alam', 'Menghormati budaya dan alam', 'Tanpa batas tamu', 'Tanpa izin'], 1, 'Berkelanjutan.'],
          ],
        ),
      ],
    },
  ],
});
