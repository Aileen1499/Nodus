import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum tentang pemasaran konten dan media sosial untuk usaha kecil. Sengaja tidak menyebut platform,
// algoritma, atau harga iklan tertentu karena cepat berubah. Angka adalah ilustrasi hitung. Bukan nasihat hukum;
// aturan periklanan, perlindungan konsumen, dan platform berbeda dan berubah, jadi periksa aturan yang berlaku.
const lesson = makeLesson('Komunikasi', ['Komunikasi', 'Bisnis']);

export const CONTENT_MARKETING_CURRICULUM = buildPath({
  id: 'curriculum-konten-media-sosial',
  topic: 'Pemasaran Konten dan Media Sosial: Konsisten, Jujur, dan Terukur',
  description:
    'Delapan pelajaran agar kontenmu bekerja untuk penjualan: menentukan tujuan, pilar dan kalender konten, bercerita dengan hook yang jelas, bukti sosial yang jujur, klaim dan iklan yang bisa dipertanggungjawabkan, membaca metrik yang benar, mengolah satu ide menjadi banyak konten, serta membangun komunitas dan menangani kritik. Tidak terikat platform, dengan hitungan ilustrasi.',
  stages: [
    {
      title: 'Merancang Konten',
      lessons: [
        lesson(
          'ck-1-tujuan', 'Konten untuk Apa? Dikenal, Dipercaya, atau Dibeli', 'Pemula', '6 min',
          'Konten tanpa tujuan menghasilkan banyak unggahan tetapi sedikit penjualan. Tentukan tahap yang ingin kamu dorong: orang mengenalmu, memercayaimu, atau membeli.',
          'Tujuan Konten dan Tahapan Pelanggan',
          'Seperti bertemu orang baru: pertama berkenalan, lalu membangun kepercayaan, baru kemudian menawarkan sesuatu.',
          'Tiga tahap sederhana: (1) dikenal (orang tahu kamu ada dan apa yang kamu tawarkan); (2) dipercaya (mereka melihat keahlian, bukti, dan keandalanmu); (3) dibeli (ada ajakan jelas untuk bertindak). Tiap tahap butuh jenis konten dan ukuran berbeda. Terlalu banyak menjual di tahap pertama membuat orang menjauh; terlalu sedikit ajakan di tahap ketiga membuat minat tidak berujung pembelian. Mulailah dari pelanggan: siapa mereka, masalah apa yang mereka punya, dan di mana mereka mencari bantuan. Tulis satu kalimat tujuan konten untuk bulan ini, misalnya "dalam 30 hari, 20 orang baru mengirim pesan menanyakan produk". Tujuan yang terukur memudahkan evaluasi.',
          'Konten x Fokus', 'Pemilik usaha kecil punya waktu terbatas. Memilih satu tujuan per periode mencegah kontenmu menyebar tanpa arah.',
          'Banyak Suka, Sedikit Pesanan (ilustrasi)', 'Seorang pengrajin mengunggah foto indah setiap hari dan mendapat banyak suka, tetapi sedikit pesanan. Setelah menambahkan konten bukti (proses pembuatan, ulasan) dan ajakan jelas (cara memesan), pesan masuk bertambah.',
          'Tentukan tahap dan tujuan terukur untuk tiap periode.',
          ['Tulis tujuan konten 30 harimu dalam satu kalimat terukur.', 'Tandai tiap konten: dikenal, dipercaya, atau dibeli.', 'Pastikan ada ajakan jelas pada konten tahap ketiga.'],
          {
            title: 'Dilema Konten Tanpa Arah', context: 'Kamu rajin mengunggah tetapi tidak tahu apakah itu membantu penjualan.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menentukan satu tujuan terukur dan memilah konten menurut tahapnya, lalu menambahkan ajakan yang jelas.', 'Kontenmu terarah dan bisa dievaluasi.', 'Tujuan terukur membantu memilih konten.'],
              ['Mengunggah lebih sering saja.', 'Volume tidak menggantikan arah.', 'Lebih banyak tanpa tujuan tetap tanpa tujuan.'],
              ['Berhenti membuat konten.', 'Kamu kehilangan saluran untuk dikenal.', 'Perbaiki arah, jangan menyerah.'],
            ],
          },
          [
            ['Tiga tahap konten sederhana adalah...', ['Dikenal, dipercaya, dibeli', 'Cepat, murah, bagus', 'Siang, sore, malam', 'Foto, video, teks'], 0, 'Tiap tahap butuh konten berbeda.'],
            ['Tujuan konten yang baik sebaiknya...', ['Samar', 'Terukur dan berbatas waktu', 'Tanpa angka', 'Hanya jumlah suka'], 1, 'Agar bisa dievaluasi.'],
          ],
        ),
        lesson(
          'ck-2-kalender', 'Pilar dan Kalender Konten: Konsisten Tanpa Kehabisan Ide', 'Pemula', '6 min',
          'Pilih tiga sampai empat pilar topik yang berulang, lalu jadwalkan di kalender sederhana. Konsistensi yang realistis mengalahkan semangat yang cepat habis.',
          'Pilar Konten dan Kalender',
          'Seperti menu mingguan warung: ada hidangan tetap yang ditunggu pelanggan dan satu kejutan.',
          'Pilar konten adalah tema besar yang berulang, misalnya: edukasi (tips terkait produkmu), proses di balik layar, bukti pelanggan, dan penawaran. Dengan tiga postingan per minggu, dalam empat minggu kamu butuh 12 konten; membaginya ke empat pilar berarti tiga konten per pilar per bulan. Buat kalender sederhana di spreadsheet atau kertas: tanggal, pilar, ide, format, status. Pilih frekuensi yang bisa kamu pertahankan; lebih baik tiga unggahan stabil daripada tujuh yang berhenti setelah dua minggu. Sisakan ruang untuk hal spontan (momen, pertanyaan pelanggan). Tinjau tiap bulan: pilar mana yang paling memicu pesan atau pembelian. Hindari mengikuti tren yang tidak sesuai citra atau tidak jujur terhadap usahamu.',
          'Kalender x Kebiasaan', 'Ide jarang habis, energi yang habis. Kalender mengurangi beban memutuskan setiap hari.',
          'Tiga Unggahan per Minggu (ilustrasi)', 'Pemilik toko roti menetapkan tiga pilar dan tiga unggahan per minggu. Setelah dua bulan ia menyadari konten proses pembuatan paling sering memicu pesan, sehingga menambah porsinya.',
          'Pilih pilar, jadwalkan, dan tinjau bulanan.',
          ['Tulis tiga atau empat pilar konten.', 'Isi kalender 4 minggu dengan 12 ide.', 'Tinjau pilar mana yang paling memicu pesan.'],
          {
            title: 'Dilema Semangat Awal', context: 'Kamu bersemangat dan berencana mengunggah setiap hari, padahal waktumu terbatas.',
            dilemma: 'Apa rencanamu?',
            choices: [
              ['Memilih frekuensi yang realistis (misalnya tiga per minggu), menyiapkan kalender, dan menambah bila sudah stabil.', 'Konsistensi terjaga dalam jangka panjang.', 'Frekuensi yang bisa dipertahankan lebih berharga.'],
              ['Mengunggah setiap hari sampai kehabisan tenaga.', 'Kamu berhenti dalam beberapa minggu.', 'Semangat awal tidak bertahan tanpa sistem.'],
              ['Mengunggah hanya saat ada ide.', 'Tidak konsisten.', 'Tanpa jadwal, konten sporadis.'],
            ],
          },
          [
            ['Tiga unggahan per minggu selama 4 minggu = ...', ['9', '12', '16', '20'], 1, '3 x 4 = 12.'],
            ['Pilar konten adalah...', ['Tema besar yang berulang', 'Jenis kamera', 'Harga iklan', 'Nama akun'], 0, 'Tema berulang memudahkan perencanaan.'],
          ],
        ),
        lesson(
          'ck-3-cerita', 'Hook dan Cerita: Dari Masalah, Solusi, ke Bukti', 'Menengah', '7 min',
          'Orang memutuskan dalam hitungan detik apakah mau membaca. Buka dengan masalah atau hasil yang mereka pedulikan, lalu beri solusi dan bukti singkat, dan tutup dengan ajakan.',
          'Struktur Konten Pendek',
          'Seperti mengajak orang masuk warung: kalimat pembuka yang menarik, lalu tunjukkan isinya, baru ajak mencoba.',
          'Struktur sederhana: (1) pembuka (hook) yang menyentuh masalah atau hasil yang diinginkan pembaca ("Kenapa kue sering bantat?"); (2) isi: satu gagasan, satu manfaat; (3) bukti (hasil nyata, proses, atau contoh); (4) ajakan jelas ("Tanya lewat pesan" atau "Coba sekarang"). Gagasan serupa dengan prinsip piramida dalam jalur Komunikasi Bisnis dan dengan pembingkaian masalah-solusi dalam jalur Penjualan. Bercerita membantu: cerita pelanggan (dengan izin mereka), cerita di balik layar, atau cerita kesalahan yang dipelajari lebih mudah diingat daripada daftar fitur. Hook harus sesuai isi; judul yang memancing tetapi tidak sesuai isi mengecewakan pembaca dan merusak kepercayaan.',
          'Cerita x Kejujuran', 'Cerita yang dibesar-besarkan terbongkar cepat. Cerita jujur dengan detail nyata lebih dipercaya.',
          'Dari Daftar Fitur ke Cerita (ilustrasi)', 'Pemilik jasa laundry mengganti unggahan "layanan cepat, harga murah" dengan cerita pelanggan yang kemejanya selesai tepat sebelum wawancara kerja (dengan izin). Unggahan itu memicu lebih banyak pesan.',
          'Buka dengan masalah, beri bukti, akhiri dengan ajakan.',
          ['Tulis tiga hook berbeda untuk satu produk.', 'Ubah satu daftar fitur menjadi cerita pelanggan (dengan izin).', 'Tambahkan satu ajakan jelas di setiap konten.'],
          {
            title: 'Dilema Judul Memancing', context: 'Seorang teman menyarankan judul sensasional yang tidak sepenuhnya sesuai isi supaya banyak diklik.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Memakai hook yang menarik dan tetap sesuai isi, karena kepercayaan jangka panjang lebih berharga daripada klik sesaat.', 'Pembaca tidak kecewa dan kepercayaan tumbuh.', 'Hook yang jujur menjaga reputasi.'],
              ['Memakai judul sensasional yang menyesatkan.', 'Klik naik tetapi kepercayaan turun.', 'Memancing dengan tidak jujur merusak merek.'],
              ['Menghindari hook sama sekali.', 'Konten kurang menarik.', 'Hook yang jujur tetap perlu.'],
            ],
          },
          [
            ['Struktur konten pendek yang baik...', ['Hook, isi, bukti, ajakan', 'Hanya logo', 'Hanya harga', 'Hanya emoji'], 0, 'Struktur sederhana memandu pembaca.'],
            ['Cerita pelanggan sebaiknya dipublikasikan...', ['Tanpa izin', 'Dengan izin mereka', 'Dengan nama palsu', 'Tidak pernah'], 1, 'Menghormati pelanggan.'],
          ],
        ),
      ],
    },
    {
      title: 'Kepercayaan dan Kejujuran',
      lessons: [
        lesson(
          'ck-4-bukti', 'Bukti Sosial yang Jujur: Ulasan, Testimoni, dan Hasil', 'Menengah', '7 min',
          'Testimoni nyata sangat membantu penjualan, tetapi testimoni palsu atau dipilih menyesatkan merusak kepercayaan. Kumpulkan yang asli, minta izin, dan jangan menjanjikan hasil yang tidak terjamin.',
          'Bukti Sosial Autentik',
          'Seperti rekomendasi tetangga: berharga karena datang dari orang nyata yang tidak diatur.',
          'Praktik yang baik: (1) minta ulasan setelah pelanggan puas, dengan cara mudah; (2) minta izin sebelum memuat nama, foto, atau percakapan; (3) tampilkan ulasan apa adanya, jangan disunting hingga mengubah makna; (4) jangan membuat ulasan atau pengikut palsu, dan jangan membayar untuk ulasan yang dipalsukan; (5) bila memberi insentif untuk ulasan, nyatakan dengan jelas dan ikuti aturan platform; (6) jangan menjanjikan hasil pasti (misalnya "pasti langsing 5 kg") bila hasil tiap orang berbeda; tulis "hasil dapat berbeda". Tampilkan juga cara kamu menangani ulasan buruk; respons yang sopan sering meningkatkan kepercayaan. Aturan perlindungan konsumen dan periklanan berlaku untuk testimoni; periksa aturan yang berlaku dan konsultasikan untuk produk yang diatur (kesehatan, kosmetik, keuangan).',
          'Bukti x Integritas', 'Reputasi dibangun lama dan runtuh cepat. Testimoni palsu yang terbongkar dapat membuat semua klaimmu diragukan.',
          'Ulasan Asli yang Dibalas (ilustrasi)', 'Pemilik kedai membalas ulasan buruk dengan sopan dan menawarkan perbaikan. Pelanggan lain melihat respons itu dan justru lebih percaya.',
          'Kumpulkan ulasan asli, minta izin, dan jangan menjanjikan hasil pasti.',
          ['Buat cara mudah bagi pelanggan puas untuk memberi ulasan.', 'Tulis kalimat izin untuk memuat testimoni.', 'Siapkan templat balasan sopan untuk ulasan buruk.'],
          {
            title: 'Dilema Ulasan Sepi', context: 'Tokomu baru dan hanya punya sedikit ulasan; seorang teman menawarkan membuatkan ulasan bagus.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menolak ulasan palsu dan meminta pelanggan nyata yang puas memberi ulasan dengan cara yang mudah dan sesuai aturan.', 'Reputasi dibangun dari bukti nyata.', 'Ulasan asli lebih tahan lama.'],
              ['Menerima tawaran itu karena cepat.', 'Risiko ketahuan dan hilang kepercayaan.', 'Ulasan palsu menipu pelanggan.'],
              ['Menghapus semua ulasan buruk.', 'Terlihat tidak jujur.', 'Tanggapi, jangan sembunyikan.'],
            ],
          },
          [
            ['Sebelum memuat testimoni pelanggan, sebaiknya...', ['Tidak perlu apa-apa', 'Meminta izin', 'Mengubah isinya', 'Menyembunyikan nama palsu'], 1, 'Menghormati pelanggan.'],
            ['Janji hasil pasti pada produk yang hasilnya berbeda tiap orang...', ['Aman', 'Berisiko menyesatkan', 'Wajib', 'Selalu sah'], 1, 'Hasil bisa berbeda; jangan menjanjikan pasti.'],
          ],
        ),
        lesson(
          'ck-5-klaim', 'Klaim dan Iklan yang Bisa Dipertanggungjawabkan', 'Menengah', '7 min',
          'Setiap klaim di iklan atau konten harus bisa dibuktikan. Hindari kata mutlak tanpa dasar, nyatakan kerja sama berbayar, dan hati-hati dengan klaim kesehatan atau keuangan.',
          'Klaim yang Dapat Dibuktikan dan Keterbukaan',
          'Seperti membuat label di kemasan: apa pun yang tertulis harus bisa kamu pertanggungjawabkan kepada pembeli.',
          'Pedoman praktik: (1) tulis klaim yang bisa dibuktikan ("dibuat tanpa pengawet buatan" bila memang benar), jangan memakai "terbaik", "nomor satu", atau "100% aman" tanpa dasar; (2) jangan membandingkan dengan pesaing secara menyesatkan atau menjelekkan; (3) nyatakan dengan jelas bila konten adalah iklan atau kerja sama berbayar, termasuk dengan pembuat konten; (4) jangan menyalahgunakan foto, musik, atau merek orang lain tanpa izin; (5) hati-hati dengan klaim kesehatan, kecantikan, dan keuangan: ikuti peraturan produk dan periklanan yang berlaku, dan jangan menjanjikan khasiat atau keuntungan; (6) catat bukti pendukung klaimmu. Aturan perlindungan konsumen, periklanan, dan aturan platform berbeda dan berubah; konsultasikan penasihat hukum untuk produk yang diatur. Klaim yang jujur juga lebih tahan terhadap keluhan dan laporan.',
          'Klaim x Tanggung Jawab', 'Satu klaim berlebihan bisa menjadi dasar keluhan atau sanksi, sedangkan klaim yang akurat membangun merek yang tahan lama.',
          'Kata "Terbaik" yang Dihapus (ilustrasi)', 'Pemilik toko mengganti "obat terbaik untuk semua masalah kulit" menjadi deskripsi bahan dan cara pakai yang bisa ia buktikan, serta mencantumkan "hasil dapat berbeda". Keluhan menurun dan kepercayaan naik.',
          'Klaim hanya yang bisa dibuktikan; nyatakan iklan dan kerja sama.',
          ['Periksa tiga klaim di kontenmu: apakah bisa dibuktikan?', 'Tambahkan keterangan kerja sama berbayar bila ada.', 'Simpan bukti pendukung klaim.'],
          {
            title: 'Dilema Klaim Mutlak', context: 'Kamu ingin menulis "produk nomor 1 dan 100% aman" karena terdengar kuat, tetapi tidak punya dasar.',
            dilemma: 'Apa yang kamu tulis?',
            choices: [
              ['Menulis klaim yang bisa dibuktikan (bahan, proses, uji yang kamu punya) dan menghindari kata mutlak tanpa dasar.', 'Iklan kuat dan aman dari keluhan.', 'Klaim yang terbukti lebih dipercaya.'],
              ['Memakai klaim mutlak karena menarik.', 'Risiko keluhan dan sanksi.', 'Klaim tanpa dasar menyesatkan.'],
              ['Menjelekkan pesaing agar tampak unggul.', 'Merusak citra dan berisiko.', 'Bersaing dengan nilai sendiri.'],
            ],
          },
          [
            ['Klaim di iklan sebaiknya...', ['Mutlak tanpa dasar', 'Bisa dibuktikan', 'Menjelekkan pesaing', 'Tanpa batas'], 1, 'Pembuktian melindungi pelanggan dan usahamu.'],
            ['Kerja sama berbayar dengan pembuat konten sebaiknya...', ['Disembunyikan', 'Dinyatakan dengan jelas', 'Dilarang', 'Digandakan'], 1, 'Keterbukaan menjaga kepercayaan.'],
          ],
        ),
        lesson(
          'ck-6-metrik', 'Membaca Metrik: Dari Jangkauan ke Biaya per Pelanggan', 'Menengah', '7 min',
          'Suka dan jangkauan belum tentu uang. Telusuri jalur dari jangkauan sampai pembelian dan hitung biaya mendapatkan satu pelanggan dibanding untung per pembelian.',
          'Corong Konten dan Biaya Akuisisi',
          'Seperti saringan berlapis: banyak yang masuk di atas, sedikit yang keluar sebagai pembeli di bawah. Yang penting adalah berapa biaya per yang keluar.',
          'Corong sederhana: jangkauan, klik atau pesan, pembelian. Contoh ilustrasi: jangkauan 10.000 orang; 2% mengklik = 200; 5% dari yang klik membeli = 10 pembelian. Bila biaya iklan Rp 500.000, biaya per pelanggan (CAC) = 500.000 / 10 = Rp 50.000. Bila laba kontribusi per pembelian hanya Rp 40.000, setiap pembelian rugi Rp 10.000 pada pembelian pertama, kecuali pelanggan membeli ulang (lihat jalur Unit Economics dan Bisnis Digital). Metrik seperti jumlah suka dan pengikut adalah metrik gengsi (vanity) bila tidak terhubung ke tindakan; metrik yang bisa ditindak (actionable) seperti jumlah pesan, konversi, dan biaya per pelanggan. Pakai angka yang konsisten, ukur dalam periode yang cukup, dan jangan menyimpulkan dari sampel yang sangat kecil.',
          'Metrik x Fokus', 'Metrik yang terlihat bagus bisa menutupi usaha yang merugi. Hitung sampai ke rupiah.',
          'Iklan yang Ramai tapi Rugi (ilustrasi)', 'Iklan menghasilkan banyak klik, tetapi setelah dihitung biaya per pembelian Rp 50.000 melebihi laba kontribusi Rp 40.000. Pemilik memperbaiki halaman pembelian dan menaikkan konversi, sehingga biaya per pelanggan turun.',
          'Hitung dari jangkauan sampai biaya per pelanggan.',
          ['Catat jangkauan, klik, dan pembelian satu kampanye.', 'Hitung biaya per pelanggan dan bandingkan dengan laba kontribusi.', 'Pilih satu bagian corong untuk diperbaiki.'],
          {
            title: 'Dilema Banyak Klik', context: 'Iklanmu menghasilkan banyak klik tetapi pembelian sedikit dan biaya per pelanggan lebih tinggi dari laba kontribusi.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memeriksa bagian corong yang bocor (halaman, harga, ajakan), memperbaikinya, dan menghentikan iklan yang rugi sampai biaya per pelanggan tertutup.', 'Kamu menghentikan kerugian dan memperbaiki penyebabnya.', 'Hitung sampai ke untung per pelanggan.'],
              ['Menambah anggaran karena klik banyak.', 'Kerugian membesar.', 'Klik bukan laba.'],
              ['Menganggap iklan tidak berguna selamanya.', 'Kamu kehilangan saluran yang bisa diperbaiki.', 'Perbaiki dulu penyebabnya.'],
            ],
          },
          [
            ['10 pembelian dari biaya Rp 500.000 berarti CAC...', ['Rp 5.000', 'Rp 50.000', 'Rp 500.000', 'Rp 5 juta'], 1, '500.000 / 10 = 50.000.'],
            ['Metrik gengsi (vanity) adalah...', ['Metrik yang terhubung ke tindakan', 'Metrik yang tidak mengubah keputusan', 'Metrik keuangan', 'Metrik biaya'], 1, 'Tampak bagus tetapi tidak menunjukkan tindakan atau hasil.'],
          ],
          'unit',
        ),
      ],
    },
    {
      title: 'Efisiensi dan Komunitas',
      lessons: [
        lesson(
          'ck-7-daurulang', 'Satu Ide, Banyak Konten: Menghemat Waktu Tanpa Mengorbankan Mutu', 'Menengah', '6 min',
          'Pemilik usaha kecil kekurangan waktu. Kerjakan konten dalam gelombang (batch) dan ubah satu ide menjadi beberapa format agar jangkauan naik tanpa waktu naik.',
          'Batching dan Pemakaian Ulang Konten',
          'Seperti memasak satu panci besar lalu menyajikannya dalam beberapa hidangan: usaha sekali, manfaat berkali-kali.',
          'Contoh: satu pertanyaan pelanggan yang sering muncul dapat menjadi tulisan singkat, gambar ringkasan, video pendek, dan jawaban tetap untuk layanan pelanggan. Batching berarti mengerjakan jenis pekerjaan yang sama sekaligus: menulis semua teks dalam satu sesi, memotret dalam satu sesi, menjadwalkan sekaligus. Contoh ilustrasi: satu sesi 3 jam menghasilkan 12 konten = 180 menit / 12 = 15 menit per konten, jauh lebih sedikit daripada membuat satu per satu dengan persiapan berulang. Simpan pustaka ide, foto, dan templat. Pemakaian ulang bukan menyalin mentah: sesuaikan format dengan tempatnya. Jangan memakai ulang konten yang sudah usang atau tidak akurat. Pakai alat bantu (termasuk AI, lihat jalur Literasi AI) dengan peninjauan manusia dan tanpa memasukkan data rahasia atau pribadi.',
          'Efisiensi x Mutu', 'Efisiensi baik bila membebaskan waktu untuk hal yang penting: melayani pelanggan dan memperbaiki produk. Jangan mengorbankan kejujuran demi kecepatan.',
          'Satu Pertanyaan, Empat Konten (ilustrasi)', 'Pertanyaan pelanggan "bagaimana merawat produk ini?" diubah menjadi tulisan, gambar, video pendek, dan jawaban tetap. Pemilik menghemat waktu dan pelanggan baru menemukan jawaban sendiri.',
          'Batch pekerjaan, ubah satu ide menjadi banyak format.',
          ['Daftar lima pertanyaan pelanggan yang sering muncul.', 'Ubah satu pertanyaan menjadi tiga format.', 'Jadwalkan satu sesi batching minggu ini.'],
          {
            title: 'Dilema Waktu yang Habis', context: 'Membuat konten setiap hari menghabiskan waktu dan mengganggu layanan pelanggan.',
            dilemma: 'Apa solusimu?',
            choices: [
              ['Mengerjakan konten dalam gelombang, menyimpan pustaka ide, dan memakai ulang satu ide ke beberapa format dengan penyesuaian.', 'Waktu terpakai lebih efisien dan konten tetap konsisten.', 'Batching mengurangi biaya persiapan berulang.'],
              ['Mengurangi layanan pelanggan agar sempat membuat konten.', 'Pelanggan terabaikan.', 'Layanan pelanggan tetap prioritas.'],
              ['Menyalin konten orang lain.', 'Risiko hak cipta dan kehilangan keaslian.', 'Gunakan ide sendiri.'],
            ],
          },
          [
            ['3 jam untuk 12 konten = ... menit per konten', ['10', '15', '20', '30'], 1, '180 / 12 = 15.'],
            ['Batching berarti...', ['Mengerjakan pekerjaan sejenis sekaligus', 'Menunda semuanya', 'Menyalin konten', 'Menghapus konten'], 0, 'Menghemat waktu persiapan.'],
          ],
        ),
        lesson(
          'ck-8-komunitas', 'Komunitas, Respons, dan Menangani Kritik di Depan Umum', 'Menengah', '7 min',
          'Media sosial adalah percakapan dua arah. Balas dengan cepat dan sopan, rawat pelanggan setia, dan tangani kritik publik dengan tenang tanpa berdebat.',
          'Respons dan Manajemen Kritik',
          'Seperti pemilik warung yang menyapa pembeli: keramahan menjadi alasan orang kembali.',
          'Praktik: (1) tetapkan waktu membalas yang realistis dan pasang di profil; (2) balas komentar dan pesan dengan nama dan nada ramah; (3) rawat pelanggan setia (ucapan terima kasih, kabar lebih awal); (4) untuk kritik publik: akui, minta maaf bila memang salah, tawarkan perbaikan, pindahkan detail ke pesan pribadi, dan jangan berdebat atau membalas dengan marah; (5) jangan menghapus kritik yang sah; hapus hanya spam atau konten yang melanggar aturan, dan jelaskan bila perlu; (6) jaga privasi pelanggan: jangan membuka data pesanan atau percakapan di depan umum; (7) bila ada krisis (kesalahan serius, isu keamanan produk), sampaikan fakta dengan jujur, ambil tindakan, dan perbarui secara berkala; konsultasikan penasihat hukum bila menyangkut ancaman hukum. Ini selaras dengan jalur Layanan Pelanggan dan Loyalitas.',
          'Komunitas x Kerendahan Hati', 'Kritik publik terasa memalukan, tetapi cara menanganinya dilihat banyak calon pelanggan. Respons tenang sering lebih meyakinkan daripada ulasan bintang lima.',
          'Kritik yang Menjadi Promosi (ilustrasi)', 'Seorang pelanggan menulis keluhan pesanan terlambat. Pemilik membalas dengan permintaan maaf, tawaran penggantian, dan nomor kontak langsung. Pelanggan memperbarui ulasannya dan calon pembeli melihat respons yang bertanggung jawab.',
          'Balas ramah, akui kesalahan, pindahkan detail ke pesan pribadi.',
          ['Tulis templat balasan untuk keluhan.', 'Tetapkan waktu balas dan pasang di profil.', 'Tulis aturan: apa yang tidak boleh dibuka di depan umum.'],
          {
            title: 'Dilema Komentar Pedas', context: 'Seorang pelanggan menulis komentar pedas yang sebagian benar di kolom komentar publik.',
            dilemma: 'Bagaimana kamu menanggapinya?',
            choices: [
              ['Mengakui bagian yang benar, meminta maaf, menawarkan perbaikan, dan memindahkan detail ke pesan pribadi, tanpa berdebat.', 'Pembaca lain melihat usahamu bertanggung jawab.', 'Respons tenang membangun kepercayaan.'],
              ['Membalas dengan marah dan membantah semuanya.', 'Citra memburuk.', 'Berdebat di depan umum jarang menguntungkan.'],
              ['Menghapus komentar tanpa menjawab.', 'Terlihat menyembunyikan masalah.', 'Kritik yang sah sebaiknya ditanggapi.'],
            ],
          },
          [
            ['Kritik publik yang sah sebaiknya...', ['Dihapus', 'Ditanggapi dengan tenang dan perbaikan', 'Dibalas dengan marah', 'Diabaikan'], 1, 'Respons yang baik membangun kepercayaan.'],
            ['Detail pesanan pelanggan sebaiknya dibahas...', ['Di komentar publik', 'Di pesan pribadi', 'Di grup besar', 'Di iklan'], 1, 'Menjaga privasi pelanggan.'],
          ],
        ),
      ],
    },
  ],
});
