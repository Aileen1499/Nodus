import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum bisnis berlangganan (keanggotaan, paket berulang) untuk usaha kecil. Angka (rupiah, pelanggan, persen)
// adalah ilustrasi hitung; tidak ada platform, tarif, atau aturan spesifik. Bukan nasihat hukum atau pajak. Syarat
// berlangganan, penagihan otomatis, pembatalan, dan pengembalian dana mengikuti ketentuan perlindungan konsumen yang berlaku.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Keuangan']);

export const SUBSCRIPTION_CURRICULUM = buildPath({
  id: 'curriculum-bisnis-langganan',
  topic: 'Bisnis Langganan: Pendapatan Berulang yang Sehat',
  description:
    'Delapan pelajaran membangun usaha berlangganan: kapan model ini cocok, merancang paket, menghitung pendapatan bulanan berulang dan tingkat berhenti, nilai seumur pelanggan, memberi nilai terus-menerus, penagihan dan pembatalan yang adil, menarik pelanggan baru, serta menjaga pertumbuhan yang sehat.',
  stages: [
    {
      title: 'Model dan Hitungan',
      lessons: [
        lesson(
          'sb-1-cocok', 'Kapan Model Langganan Cocok?', 'Pemula', '6 min',
          'Langganan cocok bila pelanggan butuh sesuatu berulang dan kamu bisa memberi nilai tiap periode. Bila kebutuhannya sekali saja, model ini memaksakan diri.',
          'Kecocokan Model Langganan',
          'Seperti keanggotaan klub: orang membayar rutin karena manfaatnya terasa rutin.',
          'Tanyakan: apakah pelanggan memakai produk atau layanan ini berulang? Apakah kamu bisa menyampaikan nilai setiap bulan? Contoh yang cocok (ilustrasi): bahan makanan rutin, perawatan berkala, konten atau komunitas, pengiriman berkala. Contoh kurang cocok: barang yang dibeli sekali seumur hidup. Uji dengan beberapa pelanggan sebelum membangun sistem besar.',
          'Model x Kebutuhan', 'Langganan yang dipaksakan membuat pelanggan cepat berhenti dan kecewa.',
          'Langganan untuk Barang Sekali Beli (ilustrasi)', 'Seorang penjual menawarkan langganan bulanan untuk barang yang jarang habis. Banyak yang berhenti setelah satu bulan. Ia kemudian menawarkan paket isi ulang hanya untuk barang yang memang cepat habis.',
          'Pastikan kebutuhan berulang dan nilai yang bisa diberikan rutin.',
          ['Daftar produkmu yang dipakai berulang.', 'Tanyakan ke lima pelanggan apakah mau berlangganan.', 'Uji paket kecil dulu.'],
          {
            title: 'Dilema Langganan untuk Semua', context: 'Kamu ingin mengubah semua produk menjadi langganan.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memilih produk yang dipakai berulang dan mengujinya dengan sedikit pelanggan dulu.', 'Kamu belajar dengan risiko kecil.', 'Cocokkan kebutuhan.'],
              ['Mengubah semuanya sekaligus.', 'Banyak yang berhenti dan kecewa.', 'Terlalu luas.'],
              ['Tidak mencoba sama sekali.', 'Peluang pendapatan berulang hilang.', 'Uji kecil.'],
            ],
          },
          [
            ['Langganan paling cocok untuk kebutuhan yang...', ['Sekali seumur hidup', 'Berulang', 'Tidak jelas', 'Tidak ada'], 1, 'Nilai berulang.'],
            ['Sebelum membangun sistem besar, sebaiknya...', ['Langsung membangun', 'Menguji dengan beberapa pelanggan', 'Menebak', 'Menunda selamanya'], 1, 'Uji kecil.'],
          ],
        ),
        lesson(
          'sb-2-paket', 'Merancang Paket dan Harga Langganan', 'Menengah', '6 min',
          'Dua sampai tiga paket yang jelas lebih mudah dipilih. Hitung margin per pelanggan per bulan, bukan hanya harga.',
          'Paket dan Margin Bulanan',
          'Seperti paket data: pilihan terbatas dan jelas membantu orang memutuskan.',
          'Susun paket dasar, standar, dan lengkap dengan isi yang berbeda secara bermakna. Hitung biaya melayani satu pelanggan per bulan. Ilustrasi: harga Rp 100.000 per bulan, biaya melayani Rp 60.000, margin Rp 40.000 (40%). Pertimbangkan diskon tahunan secara hati-hati: kas di muka membantu, tetapi pastikan tetap ada layanan tiap bulan dan syarat pengembalian dana jelas.',
          'Paket x Pilihan', 'Terlalu banyak pilihan membuat orang menunda keputusan.',
          'Delapan Paket yang Membingungkan (ilustrasi)', 'Penjual menawarkan delapan paket. Calon pelanggan bingung. Setelah menjadi tiga paket, pendaftaran meningkat.',
          'Dua sampai tiga paket, margin per bulan dihitung.',
          ['Rancang tiga paket.', 'Hitung biaya melayani per pelanggan.', 'Hitung margin bulanan tiap paket.'],
          {
            title: 'Dilema Banyak Paket', context: 'Kamu ingin menawarkan banyak variasi paket agar semua orang cocok.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menyederhanakan menjadi dua atau tiga paket yang jelas dan menghitung margin tiap paket.', 'Pilihan mudah dan laba jelas.', 'Sederhanakan.'],
              ['Menawarkan banyak variasi.', 'Pelanggan bingung.', 'Terlalu banyak.'],
              ['Menetapkan harga tanpa menghitung biaya.', 'Bisa rugi tiap bulan.', 'Hitung dulu.'],
            ],
          },
          [
            ['Harga 100.000 dan biaya 60.000. Margin bulanan...', ['Rp 40.000', 'Rp 60.000', 'Rp 160.000', 'Rp 100.000'], 0, '100.000 - 60.000.'],
            ['Paket yang ideal berjumlah...', ['Dua atau tiga', 'Dua puluh', 'Satu juta', 'Nol'], 0, 'Sederhana.'],
          ],
          'pricing',
        ),
        lesson(
          'sb-3-mrr', 'Pendapatan Bulanan Berulang dan Tingkat Berhenti', 'Menengah', '7 min',
          'Dua angka utama: pendapatan berulang per bulan dan persen pelanggan yang berhenti tiap bulan. Keduanya menentukan sehat tidaknya langganan.',
          'Pendapatan Berulang dan Churn',
          'Seperti ember berisi air dengan lubang: kamu perlu tahu seberapa cepat air masuk dan seberapa cepat bocor.',
          'Pendapatan bulanan berulang = jumlah pelanggan aktif x harga rata-rata. Ilustrasi: 200 pelanggan x Rp 100.000 = Rp 20 juta. Tingkat berhenti bulanan = pelanggan yang berhenti / pelanggan awal bulan; 10 dari 200 = 5%. Dengan 5% berhenti per bulan, rata-rata pelanggan bertahan sekitar 1 / 0,05 = 20 bulan. Menurunkan tingkat berhenti sering lebih murah dibanding menambah pelanggan baru.',
          'Churn x Pertumbuhan', 'Pertumbuhan yang bocor di bawah sama dengan berlari di eskalator turun.',
          'Pelanggan Baru, Pelanggan Pergi (ilustrasi)', 'Pemilik gembira karena 20 pelanggan baru tiap bulan, tetapi 20 lainnya pergi. Jumlah pelanggannya tidak naik. Setelah memperbaiki alasan berhenti, jumlahnya mulai tumbuh.',
          'Pantau pelanggan aktif dan tingkat berhenti tiap bulan.',
          ['Hitung pelanggan aktif dan pendapatan berulang.', 'Hitung tingkat berhenti bulan lalu.', 'Tanyakan alasan berhenti.'],
          {
            title: 'Dilema Fokus Pelanggan Baru', context: 'Kamu terus menambah pelanggan baru, tetapi jumlah total tidak naik.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menghitung tingkat berhenti, menanyakan alasannya, dan memperbaiki penyebab utama.', 'Pertumbuhan bersih mulai naik.', 'Tutup kebocoran.'],
              ['Menambah iklan terus.', 'Kebocoran tetap.', 'Tidak menyelesaikan.'],
              ['Mengabaikan yang berhenti.', 'Kamu kehilangan petunjuk.', 'Pelajari alasan.'],
            ],
          },
          [
            ['200 pelanggan x 100.000 = ...', ['Rp 2 juta', 'Rp 20 juta', 'Rp 200 juta', 'Rp 10 juta'], 1, '200 x 100.000.'],
            ['10 dari 200 berhenti = ...', ['2%', '5%', '10%', '20%'], 1, '10/200.'],
          ],
          'unit',
        ),
      ],
    },
    {
      title: 'Nilai dan Pelanggan',
      lessons: [
        lesson(
          'sb-4-ltv', 'Nilai Seumur Pelanggan dan Biaya Mendapatkannya', 'Menengah', '7 min',
          'Bandingkan laba total dari seorang pelanggan selama ia bertahan dengan biaya mendapatkannya. Rasio ini menentukan seberapa banyak boleh kamu keluarkan untuk pemasaran.',
          'Nilai Seumur Pelanggan',
          'Seperti menanam pohon: kamu menimbang biaya bibit dengan hasil panen bertahun-tahun.',
          'Nilai seumur (laba) = margin per bulan x lama bertahan. Ilustrasi: margin Rp 40.000 x 20 bulan = Rp 800.000. Bila biaya mendapatkan satu pelanggan Rp 150.000, perbandingannya sekitar 5,3 kali, sehat dalam ilustrasi ini. Bila biaya Rp 900.000, kamu rugi per pelanggan. Hitung dengan angka konservatif; lama bertahan hanyalah perkiraan dan bisa meleset.',
          'Nilai x Keputusan', 'Angka ini membantu memutuskan berapa banyak boleh dihabiskan untuk iklan atau promo.',
          'Promo Gratis Sebulan yang Mahal (ilustrasi)', 'Seorang pemilik memberi gratis beberapa bulan untuk menarik pelanggan. Setelah dihitung, biaya promo melebihi laba seumur pelanggan, dan ia menyesuaikannya.',
          'Bandingkan laba seumur dengan biaya mendapatkan.',
          ['Hitung margin per bulan dan lama bertahan.', 'Hitung biaya mendapatkan pelanggan.', 'Bandingkan keduanya.'],
          {
            title: 'Dilema Promo Besar', context: 'Kamu ingin memberi promo gratis tiga bulan untuk menarik pelanggan.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menghitung apakah laba seumur pelanggan melampaui biaya promo, lalu menguji dalam skala kecil.', 'Keputusan berdasar angka.', 'Hitung dulu.'],
              ['Memberi promo tanpa menghitung.', 'Bisa merugi per pelanggan.', 'Hitung.'],
              ['Tidak pernah promosi.', 'Sulit tumbuh.', 'Uji terukur.'],
            ],
          },
          [
            ['Margin 40.000 x 20 bulan = ...', ['Rp 80.000', 'Rp 800.000', 'Rp 8 juta', 'Rp 60.000'], 1, '40.000 x 20.'],
            ['Biaya mendapatkan 900.000 melebihi laba seumur 800.000 berarti...', ['Untung', 'Rugi per pelanggan', 'Impas', 'Tidak ada pengaruh'], 1, '800.000 - 900.000.'],
          ],
        ),
        lesson(
          'sb-5-nilai', 'Memberi Nilai Terus-menerus: Alasan Bertahan', 'Menengah', '6 min',
          'Pelanggan berhenti ketika tidak lagi merasakan manfaat. Rancang pengalaman bulanan yang membuat mereka sadar manfaatnya.',
          'Nilai Berkelanjutan dan Keterlibatan',
          'Seperti olahraga rutin: orang bertahan bila melihat kemajuan, bukan sekadar membayar.',
          'Pantau pemakaian: pelanggan yang jarang memakai produk lebih mungkin berhenti. Kirim pengingat bermanfaat, tips, atau pembaruan yang relevan; sapa pelanggan baru di bulan pertama dengan panduan awal; minta umpan balik dan tindak lanjuti. Jangan membuat pembatalan sulit sebagai cara mempertahankan; itu merusak kepercayaan dan dapat melanggar aturan perlindungan konsumen.',
          'Nilai x Keterlibatan', 'Pelanggan yang tidak merasakan nilai akan berhenti, cepat atau lambat.',
          'Yang Dibayar tetapi Tidak Dipakai (ilustrasi)', 'Banyak pelanggan membayar tetapi jarang memakai layanannya. Setelah mengirim panduan awal dan pengingat bermanfaat, pemakaian naik dan yang berhenti berkurang.',
          'Bantu pelanggan merasakan manfaat sejak awal.',
          ['Pantau pemakaian per pelanggan.', 'Buat panduan awal bulan pertama.', 'Hubungi pelanggan yang jarang memakai dengan bantuan, bukan tekanan.'],
          {
            title: 'Dilema Pelanggan Tidak Aktif', context: 'Banyak pelanggan berlangganan tetapi jarang memakai layananmu.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mengirim bantuan dan tips yang relevan serta menanyakan hambatan mereka.', 'Mereka merasakan manfaat atau jujur berhenti.', 'Bantu, jangan menekan.'],
              ['Membiarkan karena mereka tetap membayar.', 'Mereka akan berhenti cepat atau lambat.', 'Perhatikan pemakaian.'],
              ['Mempersulit pembatalan.', 'Merusak kepercayaan dan berisiko.', 'Jangan.'],
            ],
          },
          [
            ['Pelanggan yang jarang memakai layanan cenderung...', ['Bertahan selamanya', 'Lebih mungkin berhenti', 'Menambah paket', 'Tidak berubah'], 1, 'Nilai tidak terasa.'],
            ['Mempersulit pembatalan itu...', ['Strategi baik', 'Merusak kepercayaan dan berisiko', 'Wajib', 'Tidak berpengaruh'], 1, 'Jangan.'],
          ],
        ),
        lesson(
          'sb-6-tagih', 'Penagihan dan Pembatalan yang Adil', 'Menengah', '6 min',
          'Syarat yang jelas soal penagihan otomatis, perpanjangan, dan pembatalan melindungi pelanggan dan dirimu. Jangan menyembunyikan apa pun.',
          'Syarat Berlangganan yang Transparan',
          'Seperti kontrak sewa yang dibaca bersama: tidak ada kejutan di kemudian hari.',
          'Sampaikan dengan jelas sebelum pembayaran: harga, tanggal tagih, apakah diperpanjang otomatis, cara membatalkan, dan kebijakan pengembalian dana. Kirim pengingat sebelum perpanjangan, terutama paket tahunan. Buat pembatalan semudah pendaftaran. Tangani pembayaran gagal dengan sopan: beri pemberitahuan dan masa penyelesaian. Ketentuan perlindungan konsumen dan pembayaran berulang dapat berubah; tanyakan ke advokat bila ragu.',
          'Transparansi x Kepercayaan', 'Kejutan tagihan adalah penyebab keluhan dan ulasan buruk yang paling mudah dihindari.',
          'Tagihan yang Mengejutkan (ilustrasi)', 'Pelanggan terkejut dengan perpanjangan otomatis tahunan yang tidak diingatkan. Ia marah dan meminta pengembalian dana. Setelah pengingat dikirim, keluhan hilang.',
          'Jelas di awal, ingatkan sebelum tagih, mudah membatalkan.',
          ['Tulis syarat berlangganan satu halaman.', 'Atur pengingat sebelum perpanjangan.', 'Buat jalur pembatalan yang mudah.'],
          {
            title: 'Dilema Perpanjangan Otomatis', context: 'Kamu ingin perpanjangan otomatis tanpa pemberitahuan agar pelanggan tidak lupa.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menyampaikan syarat jelas, mengirim pengingat sebelum perpanjangan, dan memudahkan pembatalan.', 'Pelanggan percaya dan keluhan berkurang.', 'Transparan.'],
              ['Memperpanjang diam-diam.', 'Pelanggan marah dan berisiko.', 'Jangan.'],
              ['Mempersulit pembatalan.', 'Merusak kepercayaan.', 'Jangan.'],
            ],
          },
          [
            ['Sebelum perpanjangan otomatis, sebaiknya...', ['Diam', 'Mengirim pengingat', 'Menyembunyikan', 'Menaikkan harga diam-diam'], 1, 'Beri tahu.'],
            ['Pembatalan sebaiknya...', ['Dipersulit', 'Semudah pendaftaran', 'Disembunyikan', 'Tidak ada'], 1, 'Adil.'],
          ],
        ),
      ],
    },
    {
      title: 'Tumbuh dengan Sehat',
      lessons: [
        lesson(
          'sb-7-baru', 'Menarik Pelanggan Baru: Uji Coba, Contoh, dan Rujukan', 'Menengah', '6 min',
          'Kurangi keraguan dengan uji coba atau contoh yang jujur, dan manfaatkan pelanggan puas untuk merekomendasikan.',
          'Akuisisi Pelanggan Langganan',
          'Seperti mencicipi sebelum membeli: orang lebih berani berkomitmen setelah merasakan.',
          'Tawarkan uji coba singkat atau paket awal murah dengan syarat jelas, tunjukkan hasil nyata, dan minta rujukan dari pelanggan puas (dengan insentif yang jujur dan transparan). Hitung biaya uji coba per pelanggan yang akhirnya berlangganan: bila 100 mencoba dan 25 lanjut (25%) dengan biaya uji coba Rp 10.000 per orang (Rp 1 juta), biaya per pelanggan berbayar Rp 40.000. Hindari kartu yang otomatis menagih setelah uji coba tanpa pemberitahuan jelas.',
          'Uji Coba x Keyakinan', 'Uji coba yang jujur menurunkan risiko pelanggan; uji coba yang menjebak merusak merek.',
          'Uji Coba yang Menjebak (ilustrasi)', 'Pelanggan ditagih setelah uji coba tanpa pengingat dan mengeluh. Setelah memberi pemberitahuan jelas, hubungan membaik.',
          'Uji coba jujur, hitung biaya per pelanggan berbayar.',
          ['Rancang uji coba dengan syarat jelas.', 'Hitung persen yang lanjut.', 'Hitung biaya per pelanggan berbayar.'],
          {
            title: 'Dilema Uji Coba Otomatis', context: 'Kamu ingin uji coba yang otomatis menagih setelah selesai tanpa pemberitahuan agar lebih banyak yang lanjut.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memberi pemberitahuan jelas sebelum penagihan dan memudahkan berhenti.', 'Yang lanjut benar-benar mau.', 'Transparan.'],
              ['Menagih diam-diam.', 'Keluhan dan risiko.', 'Jangan.'],
              ['Tidak menawarkan uji coba.', 'Hambatan memulai tinggi.', 'Uji coba membantu.'],
            ],
          },
          [
            ['100 mencoba, 25 lanjut. Persentasenya...', ['2,5%', '25%', '75%', '10%'], 1, '25/100.'],
            ['Biaya uji coba 1 juta untuk 25 pelanggan berbayar = per pelanggan...', ['Rp 4.000', 'Rp 40.000', 'Rp 400.000', 'Rp 250.000'], 1, '1.000.000/25.'],
          ],
        ),
        lesson(
          'sb-8-sehat', 'Pertumbuhan yang Sehat: Ukuran, Batas, dan Layanan', 'Mahir', '7 min',
          'Pertumbuhan jumlah pelanggan harus diimbangi kapasitas melayani dan margin yang tetap sehat.',
          'Menjaga Mutu saat Bertumbuh',
          'Seperti restoran yang menambah meja: dapur dan pelayanan harus ikut mampu.',
          'Pantau lima angka: pelanggan aktif, tingkat berhenti, margin per pelanggan, waktu respons layanan, dan tingkat keluhan. Tetapkan batas kapasitas dan buka pendaftaran bertahap bila perlu. Ilustrasi: pelanggan naik dari 200 ke 300 (+50%) tetapi waktu respons layanan naik dari 1 hari ke 4 hari; tanda perlu menambah tenaga sebelum menerima lebih banyak. Jangan mengorbankan mutu untuk angka pertumbuhan.',
          'Tumbuh x Mutu', 'Pelanggan baru yang kecewa karena layanan kewalahan akan berhenti dan menyebarkan kekecewaan.',
          'Pendaftar Melonjak, Layanan Lambat (ilustrasi)', 'Pendaftaran melonjak setelah promosi, tetapi layanan menjadi lambat. Banyak yang berhenti dalam sebulan. Berikutnya ia membuka pendaftaran bertahap.',
          'Seimbangkan pertumbuhan dengan kapasitas dan mutu.',
          ['Tetapkan batas kapasitas.', 'Pantau waktu respons layanan.', 'Buka pendaftaran bertahap bila perlu.'],
          {
            title: 'Dilema Lonjakan Pendaftar', context: 'Pendaftar melonjak dan tim mulai kewalahan.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Membuka pendaftaran bertahap dan menambah kapasitas sebelum menerima lebih banyak.', 'Mutu terjaga dan pelanggan bertahan.', 'Seimbang.'],
              ['Menerima semuanya.', 'Layanan memburuk dan banyak berhenti.', 'Terlalu cepat.'],
              ['Menolak semua tanpa penjelasan.', 'Peluang hilang.', 'Jelaskan dan atur.'],
            ],
          },
          [
            ['Pelanggan naik dari 200 ke 300. Kenaikan...', ['25%', '50%', '100%', '10%'], 1, '100/200.'],
            ['Waktu respons yang makin lambat menandakan...', ['Perlu kapasitas tambahan', 'Semuanya baik', 'Tidak ada', 'Harus menaikkan harga'], 0, 'Kapasitas.'],
          ],
        ),
      ],
    },
  ],
});
