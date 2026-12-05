import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum tentang merek dan kemasan untuk usaha kecil. Angka (rupiah, persen, skor) adalah ilustrasi hitung.
// Bukan nasihat hukum atau kekayaan intelektual. Soal pendaftaran merek, hak cipta, dan klaim produk diatur
// hukum yang dapat berubah; jalur ini menyarankan konsultasi dengan advokat atau konsultan kekayaan intelektual.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Psikologi']);

export const BRAND_PACKAGING_CURRICULUM = buildPath({
  id: 'curriculum-merek-kemasan',
  topic: 'Merek dan Kemasan: Dikenal, Dipercaya, Dipilih Ulang',
  description:
    'Delapan pelajaran membangun merek yang jujur dan konsisten untuk usaha kecil: janji merek dan posisi, nama dan tampilan, konsistensi, kemasan sebagai penjual diam, harga dan persepsi, cerita yang tidak melebih-lebihkan, pengalaman pelanggan, serta perluasan lini dan perlindungan merek.',
  stages: [
    {
      title: 'Dasar Merek',
      lessons: [
        lesson(
          'mk-1-janji', 'Merek adalah Janji: Positioning yang Jelas', 'Pemula', '6 min',
          'Merek bukan sekadar logo; ia adalah janji yang konsisten kamu tepati. Positioning menjawab: untuk siapa, apa yang kamu tawarkan, dan mengapa berbeda.',
          'Janji Merek dan Positioning',
          'Seperti reputasi seseorang di lingkungannya: orang tahu apa yang bisa diharapkan darinya karena ia konsisten.',
          'Rumus sederhana: "Untuk [pelanggan tertentu], [merekmu] adalah [kategori] yang [manfaat utama], karena [alasan untuk percaya]." Contoh bentuk (ilustrasi): "Untuk pekerja kantor yang sibuk, ini bekal sehat siap makan yang datang tepat waktu, karena dimasak harian." Janji harus bisa ditepati; janji yang terlalu besar merusak kepercayaan lebih cepat daripada tidak berjanji.',
          'Merek x Psikologi', 'Orang mengingat satu hal yang jelas lebih mudah daripada daftar panjang. Satu janji tajam lebih melekat daripada sepuluh janji kabur.',
          'Usaha yang Berjanji Terlalu Banyak (ilustrasi)', 'Sebuah usaha makanan mengaku murah, mewah, sehat, dan cepat sekaligus. Pelanggan bingung dan tidak ingat apa pun. Setelah memilih satu janji, yaitu praktis dan segar, pesanannya lebih mudah dijelaskan dan diulang.',
          'Pilih satu janji yang bisa kamu tepati setiap hari.',
          ['Tulis kalimat positioning untuk usahamu.', 'Tanyakan ke 3 pelanggan: usahamu terkenal karena apa?', 'Coret janji yang belum bisa kamu tepati.'],
          {
            title: 'Dilema Janji Besar', context: 'Kamu ingin iklanmu menjanjikan semuanya: termurah, tercepat, dan terbaik.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memilih satu janji utama yang benar-benar bisa ditepati dan menjadikannya inti pesan.', 'Pelanggan paham dan percaya karena kenyataan sesuai janji.', 'Satu janji yang ditepati membangun kepercayaan.'],
              ['Menjanjikan semuanya agar menarik semua orang.', 'Pesanmu kabur dan sebagian janji pasti gagal ditepati.', 'Janji berlebihan merusak kepercayaan.'],
              ['Meniru janji pesaing terbesar.', 'Kamu tidak punya pembeda.', 'Posisi yang sama tidak membedakanmu.'],
            ],
          },
          [
            ['Janji merek yang baik adalah yang...', ['Paling besar', 'Jelas dan bisa ditepati', 'Meniru pesaing', 'Sulit dipahami'], 1, 'Kepercayaan lahir dari janji yang ditepati.'],
            ['Positioning menjawab pertanyaan...', ['Berapa laba bulan ini', 'Untuk siapa dan mengapa berbeda', 'Warna logo', 'Jumlah karyawan'], 1, 'Ia menentukan tempatmu di benak pelanggan.'],
          ],
        ),
        lesson(
          'mk-2-nama', 'Nama dan Tampilan: Mudah Diingat, Mudah Dikenali', 'Pemula', '6 min',
          'Nama dan tampilan membantu orang mengenali dan mengingatmu. Pilih yang singkat, mudah dieja, dan cocok dengan janji mereknya.',
          'Nama dan Identitas Visual',
          'Seperti seragam tim: orang langsung tahu siapa kamu dari jauh.',
          'Ciri nama yang baik: singkat, mudah diucapkan dan dieja, tidak mudah tertukar dengan merek lain, dan tidak berarti buruk dalam bahasa lain yang relevan. Identitas visual cukup sederhana: satu logo yang terbaca kecil, dua atau tiga warna, satu atau dua jenis huruf. Sebelum memutuskan, cari di marketplace dan mesin pencari agar tidak mirip dengan merek yang sudah ada; kemiripan bisa menimbulkan masalah, jadi bila akan berinvestasi besar, tanyakan ke profesional kekayaan intelektual.',
          'Nama x Psikologi', 'Nama yang mudah diucapkan lebih mudah diceritakan dari mulut ke mulut, dan itu pemasaran gratis.',
          'Nama yang Sulit Dicari (ilustrasi)', 'Sebuah usaha memakai nama berejaan rumit. Pelanggan sering salah mengetik saat mencari dan menemukan usaha lain. Setelah nama disederhanakan, pencarian dan rekomendasi lisan lebih lancar.',
          'Sederhana, mudah dieja, dan dicek kemiripannya.',
          ['Uji nama dengan 5 orang: bisa mereka eja dan ingat?', 'Cari nama itu di mesin pencari dan marketplace.', 'Batasi warna dan huruf menjadi set sederhana.'],
          {
            title: 'Dilema Nama Unik', context: 'Kamu tergoda memakai nama yang sangat unik tetapi sulit dieja.',
            dilemma: 'Apa pertimbanganmu?',
            choices: [
              ['Menguji nama pada beberapa calon pelanggan dan memilih yang paling mudah diingat dan dieja.', 'Nama mudah dicari dan diceritakan.', 'Kemudahan mengingat adalah aset.'],
              ['Memilih nama paling unik apa pun kesulitannya.', 'Pelanggan salah eja dan tersesat.', 'Unik saja tidak cukup.'],
              ['Meniru nama merek terkenal agar cepat dikenal.', 'Berisiko menimbulkan masalah dan merusak kepercayaan.', 'Hindari kemiripan yang menyesatkan.'],
            ],
          },
          [
            ['Nama merek yang baik sebaiknya...', ['Sulit dieja', 'Mudah diucapkan dan diingat', 'Mirip merek besar', 'Sangat panjang'], 1, 'Mudah diingat berarti mudah direkomendasikan.'],
            ['Sebelum memakai nama, kamu sebaiknya...', ['Tidak mengecek apa pun', 'Mengecek kemiripan dengan merek lain', 'Meniru pesaing', 'Mengganti tiap bulan'], 1, 'Cek kemiripan mengurangi masalah.'],
          ],
        ),
        lesson(
          'mk-3-konsisten', 'Konsistensi: Merek Dibangun dari Pengulangan', 'Menengah', '6 min',
          'Merek terbentuk dari pengalaman yang berulang dan seragam. Konsisten dalam tampilan, nada bicara, dan mutu membuat orang percaya.',
          'Konsistensi Merek',
          'Seperti irama lagu: pengulangan yang rapi membuatnya mudah diingat.',
          'Buat panduan satu halaman: logo dan warna, gaya bahasa (santai atau formal), cara menyapa pelanggan, dan standar mutu inti. Terapkan sama di kemasan, media sosial, nota, dan percakapan layanan. Konsistensi bukan berarti tidak pernah berubah, tetapi berubah dengan sengaja dan serempak.',
          'Konsistensi x Kepercayaan', 'Pelanggan membaca ketidakkonsistenan sebagai ketidakpastian mutu. Yang seragam terasa dapat diandalkan.',
          'Tiga Tampilan Berbeda (ilustrasi)', 'Sebuah usaha memakai tiga gaya berbeda di kemasan, media sosial, dan nota. Pelanggan sulit menyadari bahwa itu usaha yang sama. Setelah panduan satu halaman dipakai, usaha itu lebih mudah dikenali.',
          'Satu panduan, dipakai di semua titik temu.',
          ['Tulis panduan merek satu halaman.', 'Periksa semua titik temu: kemasan, media sosial, nota.', 'Seragamkan yang paling mencolok berbeda.'],
          {
            title: 'Dilema Tampilan Baru Tiap Bulan', context: 'Kamu bosan dan ingin mengganti gaya tampilan setiap bulan.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menjaga inti tampilan tetap dan hanya menyegarkan elemen kecil secara terencana.', 'Merek tetap dikenali dan tetap terasa segar.', 'Perubahan terencana menjaga pengenalan.'],
              ['Mengganti total setiap bulan.', 'Pelanggan sulit mengenalimu.', 'Pengenalan butuh pengulangan.'],
              ['Tidak pernah mengubah apa pun meski sudah usang.', 'Merek terasa tertinggal.', 'Pembaruan perlu, tetapi terencana.'],
            ],
          },
          [
            ['Konsistensi merek berarti...', ['Tidak pernah berubah sama sekali', 'Pengalaman seragam di semua titik temu', 'Berganti tiap bulan', 'Menyembunyikan mutu'], 1, 'Pengalaman seragam membangun pengenalan.'],
            ['Panduan merek satu halaman berisi...', ['Rahasia keuangan', 'Warna, gaya bahasa, dan standar mutu', 'Data pribadi', 'Daftar utang'], 1, 'Itu pegangan tim agar seragam.'],
          ],
        ),
      ],
    },
    {
      title: 'Kemasan, Harga, dan Cerita',
      lessons: [
        lesson(
          'mk-4-kemasan', 'Kemasan: Penjual Diam yang Bekerja 24 Jam', 'Menengah', '7 min',
          'Kemasan melindungi produk, menyampaikan informasi, dan membentuk kesan pertama. Nilainya dihitung dari kerusakan yang dicegah dan kesan yang dibangun.',
          'Fungsi dan Biaya Kemasan',
          'Seperti pembungkus kado: ia menjaga isinya dan membuat penerima sudah tersenyum sebelum membuka.',
          'Kemasan punya tiga tugas: melindungi, memberi informasi (nama, isi, cara pakai, tanggal, dan keterangan yang diwajibkan untuk kategori produkmu), dan membangun kesan. Hitung untung-ruginya. Ilustrasi: dari 1.000 unit produk Rp 40.000, kerusakan 5% berarti 50 unit x Rp 40.000 = Rp 2.000.000. Kemasan yang lebih baik menambah Rp 1.500 per unit = Rp 1.500.000 dan menurunkan kerusakan ke 1% (10 unit = Rp 400.000). Penghematan Rp 1.600.000 dikurangi tambahan biaya Rp 1.500.000 = untung bersih sekitar Rp 100.000, belum menghitung keluhan yang berkurang. Untuk makanan, obat, kosmetik, dan produk teregulasi lain, keterangan wajib diatur ketentuan yang berlaku; periksa ke instansi terkait.',
          'Kemasan x Psikologi', 'Pelanggan menilai kualitas isi dari kemasan sebelum mencicipi atau memakai. Kesan pertama menempel.',
          'Retur yang Ternyata Soal Bungkus (ilustrasi)', 'Seorang penjual melihat banyak retur karena produk pecah di jalan. Setelah menambah pelindung yang sederhana, retur turun dan ulasan membaik, meski biaya per unit naik sedikit.',
          'Hitung kerusakan yang dicegah, bukan hanya biaya kemasan.',
          ['Hitung persentase rusak dan nilainya selama sebulan.', 'Uji dua pilihan kemasan pada 20 pengiriman.', 'Periksa keterangan wajib untuk kategori produkmu.'],
          {
            title: 'Dilema Kemasan Lebih Mahal', context: 'Kemasan yang lebih baik menambah Rp 1.500 per unit, tetapi diperkirakan menurunkan kerusakan dari 5% ke 1%.',
            dilemma: 'Bagaimana kamu memutuskan?',
            choices: [
              ['Menghitung penghematan dari kerusakan yang berkurang, mencoba pada sebagian pengiriman, lalu memutuskan dengan data.', 'Keputusan berdasar angka, bukan perasaan.', 'Uji kecil mengurangi risiko.'],
              ['Menolak karena biaya naik.', 'Kamu bisa terus menanggung kerusakan yang lebih mahal.', 'Biaya yang terlihat bukan satu-satunya biaya.'],
              ['Memilih kemasan termewah tanpa menghitung.', 'Biaya bisa melebihi manfaat.', 'Hitung dulu manfaatnya.'],
            ],
          },
          [
            ['Kerusakan 5% dari 1.000 unit Rp 40.000 bernilai...', ['Rp 1.000.000', 'Rp 2.000.000', 'Rp 4.000.000', 'Rp 200.000'], 1, '50 unit x Rp 40.000 = Rp 2.000.000.'],
            ['Nilai kemasan sebaiknya dinilai dari...', ['Hanya harga beli', 'Kerusakan yang dicegah dan kesan yang dibangun', 'Warna favorit', 'Ukuran saja'], 1, 'Manfaat dibandingkan biaya.'],
          ],
        ),
        lesson(
          'mk-5-harga', 'Harga dan Persepsi: Apa yang Dikatakan Harga tentang Mereknya', 'Menengah', '6 min',
          'Harga adalah bagian dari pesan merek. Terlalu murah bisa menimbulkan keraguan mutu; terlalu mahal tanpa alasan menimbulkan penolakan. Harga harus selaras dengan janji.',
          'Harga sebagai Sinyal Merek',
          'Seperti tarif restoran: harga memberi petunjuk tentang suasana dan mutu yang diharapkan.',
          'Samakan harga dengan janji dan mutu: janji premium perlu bukti (bahan, proses, layanan) yang membenarkan harga. Harga rendah cocok bila janjinya efisiensi dan biayanya memang rendah. Jangan memangkas harga hanya karena takut; hitung dulu margin dan titik impasnya. Menaikkan harga sebaiknya disertai alasan jelas dan dilakukan bertahap. Jangan mencantumkan "harga normal" palsu atau diskon yang tidak nyata; itu menyesatkan pelanggan dan bisa menimbulkan masalah hukum.',
          'Harga x Psikologi', 'Pelanggan sering memakai harga sebagai jalan pintas menilai mutu, tetapi hanya bila hal lain mendukungnya.',
          'Diskon yang Mengubah Citra (ilustrasi)', 'Sebuah merek yang berjanji premium sering memberi diskon besar. Lama-lama pelanggan hanya mau membeli saat diskon, dan citra premiumnya melemah.',
          'Selaraskan harga dengan janji, dan jujur soal diskon.',
          ['Bandingkan harga dengan janji mereknya.', 'Hitung margin sebelum memberi diskon.', 'Pastikan setiap potongan harga nyata dan jujur.'],
          {
            title: 'Dilema Diskon Terus-Menerus', context: 'Penjualan seret dan kamu tergoda memberi diskon besar setiap minggu, padahal mereknya berjanji premium.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menghitung margin dulu, menguji penawaran nilai tambah (paket, layanan) yang tidak menurunkan citra, dan menjaga diskon tetap jujur dan terbatas.', 'Penjualan terbantu tanpa merusak persepsi.', 'Nilai tambah menjaga citra.'],
              ['Memberi diskon besar tiap minggu.', 'Pelanggan hanya mau membeli saat diskon dan margin tipis.', 'Diskon terus-menerus menggerus citra dan laba.'],
              ['Memasang harga coret palsu agar tampak murah.', 'Menyesatkan pelanggan dan berisiko hukum.', 'Hindari klaim harga yang tidak benar.'],
            ],
          },
          [
            ['Harga premium memerlukan...', ['Diskon tiap minggu', 'Bukti mutu yang membenarkannya', 'Klaim palsu', 'Kemasan buruk'], 1, 'Bukti membuat harga masuk akal.'],
            ['Harga coret yang tidak pernah benar-benar berlaku itu...', ['Strategi bagus', 'Menyesatkan dan berisiko', 'Wajib', 'Tidak berpengaruh'], 1, 'Klaim harga harus jujur.'],
          ],
          'pricing',
        ),
        lesson(
          'mk-6-cerita', 'Cerita Merek yang Jujur: Menarik tanpa Melebih-lebihkan', 'Menengah', '6 min',
          'Cerita yang benar dan spesifik membuat merek terasa manusiawi. Jangan mengarang, dan jangan membuat klaim yang tidak bisa dibuktikan.',
          'Cerita dan Klaim yang Jujur',
          'Seperti kenalan baru yang bercerita apa adanya: ia lebih dipercaya daripada yang terlalu sempurna.',
          'Cerita yang baik: asal mula yang nyata, masalah yang ingin kamu selesaikan, dan orang di balik usaha. Klaim produk harus bisa dibuktikan: hindari "terbaik", "nomor satu", "alami 100%", atau klaim kesehatan kecuali ada bukti dan memenuhi ketentuan yang berlaku untuk kategori itu. Jangan memakai testimoni palsu, foto orang lain, atau logo pihak lain seolah bekerja sama. Bila ragu apakah suatu klaim aman, tanyakan ke profesional atau ubah menjadi pernyataan yang bisa dibuktikan, misalnya "dibuat setiap pagi".',
          'Cerita x Etika', 'Kepercayaan sulit dibangun dan mudah runtuh. Satu klaim palsu yang terbongkar dapat menghapus bertahun-tahun kerja.',
          'Klaim yang Terlalu Berani (ilustrasi)', 'Sebuah penjual mengiklankan produk dapat menyembuhkan banyak penyakit tanpa bukti. Pelanggan kecewa dan melapor. Ia akhirnya mengganti pesan menjadi hal yang bisa dibuktikan, yaitu bahan dan cara pembuatan.',
          'Ceritakan yang nyata, buktikan yang diklaim.',
          ['Tulis asal-usul usahamu dengan jujur.', 'Periksa semua klaim iklan: ada buktinya?', 'Ganti klaim superlatif dengan fakta yang bisa diperiksa.'],
          {
            title: 'Dilema Klaim Menggoda', context: 'Pesaing mengiklankan produk serupa dengan klaim kesehatan yang besar tanpa bukti, dan penjualannya naik.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Tetap memakai pernyataan yang bisa dibuktikan dan menonjolkan ceritamu yang nyata.', 'Kepercayaan terjaga dan kamu terhindar dari masalah.', 'Klaim jujur melindungi merek dan dirimu.'],
              ['Meniru klaim pesaing agar tidak kalah.', 'Kamu menanggung risiko hukum dan kepercayaan.', 'Klaim tanpa bukti berbahaya.'],
              ['Membuat testimoni karangan.', 'Menipu pelanggan dan berisiko hukum.', 'Testimoni harus asli.'],
            ],
          },
          [
            ['Klaim produk sebaiknya...', ['Dibuat sebesar mungkin', 'Bisa dibuktikan', 'Tanpa dasar', 'Meniru pesaing'], 1, 'Klaim harus bisa dipertanggungjawabkan.'],
            ['Testimoni dalam iklan harus...', ['Dikarang', 'Berasal dari pelanggan nyata', 'Memakai foto orang lain', 'Disembunyikan'], 1, 'Palsu menyesatkan dan berisiko.'],
          ],
        ),
      ],
    },
    {
      title: 'Pengalaman dan Perlindungan',
      lessons: [
        lesson(
          'mk-7-pengalaman', 'Pengalaman Pelanggan: Merek Sesungguhnya Ada di Sini', 'Menengah', '6 min',
          'Merek dinilai dari pengalaman keseluruhan: dari melihat, memesan, menerima, hingga ditangani saat ada masalah. Ukur kepuasan dan rekomendasi secara sederhana.',
          'Pengalaman dan Skor Rekomendasi',
          'Seperti rantai: kekuatannya ditentukan mata rantai terlemah, bukan yang terkuat.',
          'Petakan perjalanan pelanggan dan cari titik yang paling mengecewakan. Ukur dengan satu pertanyaan: "Seberapa mungkin kamu merekomendasikan kami (0 sampai 10)?" Skor 9 sampai 10 adalah pendukung, 0 sampai 6 pengkritik. Skor rekomendasi = % pendukung dikurangi % pengkritik. Ilustrasi: 60% pendukung dan 10% pengkritik memberi skor 50. Pakai sebagai arah, bukan angka sempurna, dan selalu tanyakan alasannya. Tangani keluhan dengan cepat; keluhan yang diselesaikan baik sering mengubah pelanggan menjadi pendukung.',
          'Pengalaman x Psikologi', 'Orang mengingat puncak dan akhir pengalaman. Penutup yang baik, seperti penanganan masalah yang tulus, sangat berpengaruh.',
          'Titik Lemah yang Tidak Terlihat (ilustrasi)', 'Produknya bagus, tetapi pesanan sering terlambat dan tidak ada kabar. Setelah ia menambah pemberitahuan status pengiriman, keluhan turun dan skor rekomendasi naik.',
          'Cari mata rantai terlemah dan perbaiki dahulu.',
          ['Petakan perjalanan pelanggan dari lihat sampai pakai.', 'Tanyakan skor rekomendasi ke 20 pelanggan.', 'Catat alasan dan perbaiki satu titik lemah.'],
          {
            title: 'Dilema Keluhan Pelanggan', context: 'Seorang pelanggan mengeluh di media sosial bahwa pesanannya terlambat.',
            dilemma: 'Apa tanggapanmu?',
            choices: [
              ['Merespons cepat dan sopan, mengakui masalah bila benar, menawarkan solusi, dan memperbaiki penyebabnya.', 'Pelanggan merasa didengar dan orang lain melihat kamu bertanggung jawab.', 'Penanganan yang baik membangun kepercayaan.'],
              ['Menghapus komentarnya dan mengabaikan.', 'Masalah membesar dan kepercayaan turun.', 'Menyembunyikan tidak menyelesaikan.'],
              ['Membalas dengan marah dan menyalahkan pelanggan.', 'Citra rusak di depan umum.', 'Respons emosional merugikan merek.'],
            ],
          },
          [
            ['Skor rekomendasi dengan 60% pendukung dan 10% pengkritik adalah...', ['70', '50', '60', '10'], 1, '60 dikurangi 10 sama dengan 50.'],
            ['Keluhan yang diselesaikan dengan baik sering...', ['Merusak merek', 'Membuat pelanggan lebih setia', 'Tidak berpengaruh', 'Harus dihapus'], 1, 'Penanganan tulus membangun kepercayaan.'],
          ],
        ),
        lesson(
          'mk-8-lini', 'Memperluas Lini dan Melindungi Merek', 'Mahir', '7 min',
          'Menambah produk bisa menambah omzet, tetapi bisa mengaburkan merek. Lindungi merekmu dengan nasihat profesional, dan hindari sengketa lebih awal.',
          'Perluasan Lini dan Perlindungan Merek',
          'Seperti menambah ruangan pada rumah: perlu dirancang agar tetap nyaman dan tidak merusak fondasinya.',
          'Sebelum menambah produk, tanyakan: apakah sesuai janji merek, apakah pelanggan saat ini menginginkannya, dan apakah mutunya bisa dijaga? Uji kecil dulu. Untuk perlindungan, simpan bukti penggunaan merek, jangan memakai nama atau tampilan yang mirip merek lain, dan bila merek mulai bernilai, konsultasikan pendaftaran dan perlindungan dengan advokat atau konsultan kekayaan intelektual. Aturan, biaya, dan prosedurnya dapat berubah dan berbeda tergantung kasus, jadi jalur ini tidak memberi nasihat hukum.',
          'Merek x Hukum', 'Merek yang berhasil menarik peniru. Bukti penggunaan dan nasihat profesional lebih murah di awal daripada sengketa di kemudian hari.',
          'Lini yang Melebar Terlalu Jauh (ilustrasi)', 'Usaha bekal sehat tiba-tiba menjual puluhan produk tidak terkait. Mutu turun dan pelanggan bingung. Setelah kembali ke inti dan menambah satu produk yang sejalan, penjualan lebih stabil.',
          'Perluas yang sejalan, dan tanya profesional soal perlindungan.',
          ['Uji satu produk tambahan secara kecil.', 'Simpan bukti penggunaan merek: foto, nota, tanggal.', 'Konsultasikan perlindungan merek bila nilainya sudah penting.'],
          {
            title: 'Dilema Produk Tambahan', context: 'Pelanggan menyarankan kamu menjual produk yang sangat berbeda dari inti usahamu.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menimbang kecocokan dengan janji merek, mengujinya dalam skala kecil, lalu memutuskan dengan data.', 'Kamu belajar dengan risiko kecil.', 'Uji kecil melindungi merek.'],
              ['Langsung menambah banyak produk berbeda.', 'Fokus dan mutu bisa terpecah.', 'Perluasan tanpa arah mengaburkan merek.'],
              ['Menolak semua saran tanpa menimbang.', 'Kamu melewatkan peluang yang sejalan.', 'Pertimbangkan dengan data.'],
            ],
          },
          [
            ['Sebelum menambah produk, sebaiknya...', ['Tanpa uji', 'Mengujinya kecil dan menilai kecocokan merek', 'Menurunkan mutu', 'Menyalin merek lain'], 1, 'Uji kecil menekan risiko.'],
            ['Untuk perlindungan merek yang bernilai, kamu sebaiknya...', ['Mengabaikan', 'Berkonsultasi dengan profesional hukum', 'Menyalin merek lain', 'Menyembunyikan bukti'], 1, 'Aturan dapat berubah dan perlu nasihat ahli.'],
          ],
        ),
      ],
    },
  ],
});
