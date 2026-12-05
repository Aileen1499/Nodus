import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum mengelola usaha jasa skala kecil (studio, bengkel, salon, agensi, pelatihan, dan sejenisnya). Angka
// adalah ilustrasi hitung. Bukan nasihat hukum atau pajak. Kontrak klien, perlindungan konsumen, dan izin usaha
// diatur ketentuan yang berlaku; jalur ini menyarankan konsultasi advokat untuk perjanjian bernilai besar.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Komunikasi']);

export const SERVICE_BUSINESS_CURRICULUM = buildPath({
  id: 'curriculum-usaha-jasa',
  topic: 'Usaha Jasa: Harga, Paket, dan Kapasitas',
  description:
    'Delapan pelajaran mengelola usaha jasa: menjelaskan layanan dan hasilnya, menetapkan tarif dari jam tertagih, menyusun paket dan batas lingkup, mengelola kapasitas, menulis penawaran, uang muka dan termin, kualitas dan testimoni jujur, serta berkembang lewat templat dan delegasi.',
  stages: [
    {
      title: 'Layanan dan Tarif',
      lessons: [
        lesson(
          'js-1-layanan', 'Menjelaskan Layanan dengan Hasil yang Jelas', 'Pemula', '6 min',
          'Pelanggan tidak membeli jam kerjamu, tetapi hasil yang mereka inginkan. Jelaskan apa yang mereka dapat, kapan, dan apa yang bukan bagian layanan.',
          'Layanan Berbasis Hasil',
          'Seperti menu restoran yang menyebut hidangan yang tiba di meja, bukan jam kerja koki.',
          'Rumuskan layanan sebagai hasil: apa yang diterima, dalam berapa lama, dengan batas apa. Contoh bentuk (ilustrasi): "Perapian pembukuan satu bulan: catatan lengkap, laporan sederhana, dan satu sesi tanya jawab." Sebut juga yang tidak termasuk. Layanan yang jelas lebih mudah dijual, dinilai, dan dihargai.',
          'Layanan x Kejelasan', 'Kejelasan hasil mengurangi salah paham dan perdebatan harga.',
          'Layanan yang Sulit Dijelaskan (ilustrasi)', 'Seorang penyedia jasa berkata "bantu apa saja". Calon klien bingung. Setelah merumuskan tiga paket berbasis hasil, penawarannya lebih mudah dipahami.',
          'Tulis hasil, durasi, dan batas layanan.',
          ['Rumuskan layananmu sebagai hasil.', 'Tulis yang termasuk dan tidak termasuk.', 'Uji penjelasannya pada tiga orang.'],
          {
            title: 'Dilema Layanan Serba Bisa', context: 'Kamu menawarkan "bantu apa saja" kepada calon klien.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Merumuskan beberapa layanan dengan hasil, durasi, dan batas yang jelas.', 'Calon klien paham apa yang dibeli.', 'Kejelasan memudahkan.'],
              ['Tetap serba bisa.', 'Klien bingung dan tawar-menawar sulit.', 'Terlalu kabur.'],
              ['Menolak semua permintaan di luar daftar tanpa penjelasan.', 'Kamu kehilangan peluang.', 'Jelaskan dan tawarkan opsi.'],
            ],
          },
          [
            ['Layanan sebaiknya dijelaskan sebagai...', ['Jam kerja saja', 'Hasil yang diterima', 'Cerita pribadi', 'Rahasia'], 1, 'Pelanggan membeli hasil.'],
            ['Penjelasan layanan perlu menyebut...', ['Yang termasuk dan tidak termasuk', 'Hanya yang termasuk', 'Tidak ada', 'Hanya harga'], 0, 'Batas yang jelas.'],
          ],
        ),
        lesson(
          'js-2-tarif', 'Menetapkan Tarif dari Jam Tertagih', 'Menengah', '7 min',
          'Tidak semua jam kerja bisa ditagih. Hitung jam yang benar-benar menghasilkan, lalu tarif dari target penghasilan dan biaya.',
          'Tarif dan Jam Tertagih',
          'Seperti petani yang menghitung hasil dari lahan yang benar-benar ditanami, bukan seluruh luas tanah.',
          'Ilustrasi: 160 jam kerja per bulan, 60% tertagih (sisanya mencari klien, administrasi, belajar) = 96 jam. Bila target pendapatan (biaya usaha, gaji sendiri, cadangan) Rp 15 juta per bulan, tarif minimum = 15.000.000 / 96 = sekitar Rp 156.250 per jam. Tarif harus menutup waktu yang tidak tertagih. Bandingkan dengan nilai hasil bagi klien, bukan hanya jam, dan pertimbangkan harga per proyek.',
          'Tarif x Realisme', 'Banyak penyedia jasa menetapkan tarif dengan menganggap semua jam bisa ditagih, lalu heran penghasilannya kurang.',
          'Tarif yang Lupa Jam Kosong (ilustrasi)', 'Pemilik menetapkan tarif dari seluruh jam kerja dan merasa penghasilannya selalu kurang. Setelah menghitung jam tertagih, ia menaikkan tarif secara wajar.',
          'Hitung jam tertagih, lalu tarif.',
          ['Catat waktu selama dua minggu.', 'Hitung persentase jam tertagih.', 'Hitung tarif minimum dari target penghasilan.'],
          {
            title: 'Dilema Tarif Murah', context: 'Kamu menetapkan tarif rendah agar cepat dapat klien.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menghitung jam tertagih dan target penghasilan untuk menentukan tarif minimum yang masuk akal.', 'Tarifmu berkelanjutan.', 'Hitung dulu.'],
              ['Memasang tarif sangat rendah.', 'Penghasilan tidak cukup dan sulit naik.', 'Murah bisa berbahaya.'],
              ['Memasang tarif tinggi tanpa dasar.', 'Klien mungkin tidak melihat nilainya.', 'Tunjukkan nilai.'],
            ],
          },
          [
            ['160 jam x 60% tertagih = ...', ['60 jam', '96 jam', '100 jam', '160 jam'], 1, '160 x 0,6.'],
            ['Target 15 juta dari 96 jam memberi tarif kira-kira...', ['Rp 15.000', 'Rp 156.250', 'Rp 96.000', 'Rp 1,5 juta'], 1, '15.000.000/96.'],
          ],
          'pricing',
        ),
        lesson(
          'js-3-paket', 'Paket dan Batas Lingkup: Mencegah Pekerjaan Melebar', 'Menengah', '6 min',
          'Paket yang jelas memudahkan klien memilih dan melindungimu dari permintaan tambahan tak berbayar.',
          'Paket Layanan dan Lingkup',
          'Seperti paket makan: isi tiap paket jelas, tambahan di luar paket ada harganya.',
          'Sediakan dua sampai tiga paket (dasar, standar, lengkap) dengan isi, jumlah revisi, dan waktu yang jelas. Tulis batas lingkup dan harga untuk permintaan tambahan. Saat klien meminta di luar lingkup, katakan dengan ramah: "Itu bisa kami kerjakan sebagai tambahan dengan biaya X". Ini mencegah pekerjaan melebar diam-diam.',
          'Paket x Batas', 'Batas yang jelas di awal lebih mudah daripada negosiasi canggung di tengah.',
          'Revisi Tanpa Akhir (ilustrasi)', 'Klien terus meminta revisi tanpa batas karena tidak ada ketentuan. Setelah ada paket dengan jumlah revisi, kerja sama lebih tertib.',
          'Tentukan isi, revisi, dan harga tambahan di awal.',
          ['Susun tiga paket.', 'Tentukan jumlah revisi tiap paket.', 'Siapkan kalimat sopan untuk permintaan tambahan.'],
          {
            title: 'Dilema Permintaan Tambahan', context: 'Klien meminta tambahan pekerjaan di luar kesepakatan seolah itu sudah termasuk.',
            dilemma: 'Apa tanggapanmu?',
            choices: [
              ['Menjelaskan dengan ramah bahwa itu di luar lingkup dan menawarkan tambahan dengan biaya yang jelas.', 'Hubungan terjaga dan kerjamu dihargai.', 'Batas yang ramah.'],
              ['Mengerjakannya gratis agar tidak ribut.', 'Pekerjaan melebar dan merugikanmu.', 'Batasi lingkup.'],
              ['Menolak dengan kasar.', 'Hubungan rusak.', 'Tetap sopan.'],
            ],
          },
          [
            ['Paket layanan sebaiknya memuat...', ['Isi, revisi, waktu, dan harga', 'Hanya nama', 'Tidak ada', 'Cerita'], 0, 'Kejelasan.'],
            ['Permintaan di luar lingkup ditangani dengan...', ['Mengerjakan gratis', 'Menawarkan tambahan berbiaya', 'Mengabaikan', 'Marah'], 1, 'Jelas dan ramah.'],
          ],
        ),
      ],
    },
    {
      title: 'Kapasitas dan Penawaran',
      lessons: [
        lesson(
          'js-4-kapasitas', 'Kapasitas dan Utilisasi: Terlalu Penuh atau Terlalu Kosong', 'Menengah', '6 min',
          'Waktu adalah stok yang tidak bisa disimpan. Pantau berapa persen waktumu terisi pekerjaan tertagih.',
          'Utilisasi Waktu',
          'Seperti kursi pesawat: kursi kosong yang berangkat tidak bisa dijual lagi.',
          'Utilisasi = jam tertagih / jam tersedia. Ilustrasi: 96 dari 160 jam = 60%. Terlalu rendah berarti pendapatan kurang; terlalu tinggi (misalnya mendekati 100%) berarti tidak ada ruang untuk mencari klien, merevisi, dan istirahat, dan kualitas turun. Atur jadwal, tolak atau tunda pekerjaan saat penuh, dan gunakan jam kosong untuk pemasaran dan perbaikan.',
          'Kapasitas x Kualitas', 'Penuh terus bisa tampak sukses sampai kualitas dan kesehatan menurun.',
          'Jadwal yang Selalu Penuh (ilustrasi)', 'Pemilik menerima semua pekerjaan dan mulai terlambat serta salah. Setelah membatasi jumlah klien dan menaikkan tarif, mutu dan penghasilannya membaik.',
          'Jaga utilisasi yang sehat dan sisakan ruang.',
          ['Hitung utilisasi bulan lalu.', 'Tetapkan batas atas yang sehat.', 'Jadwalkan waktu pemasaran tetap.'],
          {
            title: 'Dilema Terlalu Banyak Klien', context: 'Jadwalmu penuh dan kamu mulai terlambat, tetapi ada klien baru yang menawar.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menunda atau menolak dengan sopan, atau menaikkan tarif untuk pekerjaan tambahan.', 'Mutu dan reputasi terjaga.', 'Kapasitas terbatas.'],
              ['Menerima semuanya.', 'Mutu turun dan terlambat.', 'Terlalu penuh berbahaya.'],
              ['Menghilang tanpa kabar.', 'Merusak kepercayaan.', 'Komunikasikan.'],
            ],
          },
          [
            ['96 dari 160 jam adalah...', ['40%', '60%', '96%', '16%'], 1, '96/160.'],
            ['Utilisasi mendekati 100% berisiko...', ['Aman selalu', 'Mutu turun dan tanpa ruang pemasaran', 'Laba pasti naik', 'Tidak berpengaruh'], 1, 'Tidak ada ruang.'],
          ],
        ),
        lesson(
          'js-5-penawaran', 'Menulis Penawaran yang Jelas dan Meyakinkan', 'Menengah', '6 min',
          'Penawaran yang baik menunjukkan bahwa kamu memahami masalah klien, menawarkan hasil, harga, dan langkah berikutnya dengan jelas.',
          'Struktur Penawaran',
          'Seperti peta jalan pendek: klien tahu dari mana, ke mana, dan berapa biayanya.',
          'Susunan: (1) ringkasan masalah klien dengan kata-katanya; (2) hasil yang ditawarkan; (3) isi layanan dan batasnya; (4) waktu; (5) harga dan syarat pembayaran; (6) langkah berikutnya dan masa berlaku. Singkat dan bebas jargon. Jangan menjanjikan hasil yang tidak bisa kamu kendalikan, dan jangan memakai klaim atau testimoni yang tidak benar.',
          'Penawaran x Komunikasi', 'Penawaran yang jelas mengurangi pertanyaan berulang dan mempercepat keputusan.',
          'Penawaran Sepuluh Halaman (ilustrasi)', 'Pemilik mengirim penawaran sangat panjang dan klien tidak membacanya. Setelah meringkas menjadi dua halaman yang jelas, respons lebih cepat.',
          'Mulai dari masalah klien, akhiri dengan langkah berikutnya.',
          ['Buat templat penawaran dua halaman.', 'Tulis masalah klien dengan kata-katanya.', 'Tutup dengan langkah dan masa berlaku.'],
          {
            title: 'Dilema Janji Hasil', context: 'Kamu ingin menjanjikan hasil pasti padahal sebagian bergantung pada pihak klien.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menjanjikan hal yang bisa kamu kendalikan dan menjelaskan faktor di luar kendalimu dengan jujur.', 'Ekspektasi realistis dan kepercayaan terjaga.', 'Janji harus bisa ditepati.'],
              ['Menjanjikan hasil pasti agar menang.', 'Bila gagal, kepercayaan rusak.', 'Jangan berlebihan.'],
              ['Tidak menjanjikan apa pun.', 'Penawaran tidak meyakinkan.', 'Beri kejelasan.'],
            ],
          },
          [
            ['Penawaran sebaiknya dimulai dari...', ['Harga', 'Masalah klien', 'Riwayat hidup', 'Diskon'], 1, 'Pahami masalah.'],
            ['Janji hasil sebaiknya...', ['Berlebihan', 'Realistis dan bisa dikendalikan', 'Palsu', 'Kosong'], 1, 'Jujur.'],
          ],
        ),
        lesson(
          'js-6-bayar', 'Uang Muka dan Termin: Melindungi Kas dan Hubungan', 'Menengah', '6 min',
          'Uang muka dan pembayaran bertahap mengurangi risiko tidak dibayar dan menjaga kasmu, dan lazim dalam jasa.',
          'Uang Muka dan Pembayaran Bertahap',
          'Seperti memesan katering: ada tanda jadi, sisanya dibayar sesuai tahapan.',
          'Contoh pola (ilustrasi): uang muka 30%, pembayaran tengah 40% saat tahap tertentu selesai, pelunasan 30% saat serah terima. Dengan proyek Rp 10 juta, uang muka Rp 3 juta. Tulis jadwal dan syarat di penawaran atau kesepakatan, kirim tagihan jelas, dan hentikan pekerjaan sesuai syarat bila tagihan tertunda. Untuk kontrak bernilai besar, minta advokat meninjau.',
          'Pembayaran x Kepercayaan', 'Pembayaran bertahap adil bagi kedua pihak: klien melihat kemajuan, kamu terlindungi.',
          'Dikerjakan Penuh, Tidak Dibayar (ilustrasi)', 'Seorang penyedia jasa menyelesaikan seluruh pekerjaan tanpa uang muka dan klien menunda bayar berbulan-bulan. Setelah memakai uang muka dan termin, kasnya aman.',
          'Tentukan tahapan dan persentase pembayaran di awal.',
          ['Rancang jadwal termin.', 'Tulis syarat tagihan di penawaran.', 'Kirim tagihan tepat waktu.'],
          {
            title: 'Dilema Tanpa Uang Muka', context: 'Klien baru meminta dikerjakan penuh dulu dan dibayar belakangan.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mengusulkan uang muka dan pembayaran bertahap yang tertulis dengan jelas.', 'Risiko seimbang dan kas terlindungi.', 'Termin adil.'],
              ['Mengerjakan penuh lalu menagih.', 'Risiko tidak dibayar.', 'Lindungi kasmu.'],
              ['Menolak klien tanpa menjelaskan.', 'Peluang hilang.', 'Tawarkan skema yang adil.'],
            ],
          },
          [
            ['Uang muka 30% dari Rp 10 juta adalah...', ['Rp 300.000', 'Rp 3 juta', 'Rp 30 juta', 'Rp 1 juta'], 1, '0,3 x 10 juta.'],
            ['Pembayaran bertahap bermanfaat karena...', ['Mengurangi risiko dan melindungi kas', 'Menambah masalah', 'Tidak ada', 'Menyulitkan klien selalu'], 0, 'Adil dan aman.'],
          ],
        ),
      ],
    },
    {
      title: 'Kualitas dan Tumbuh',
      lessons: [
        lesson(
          'js-7-kualitas', 'Kualitas dan Testimoni yang Jujur', 'Menengah', '6 min',
          'Reputasi jasa dibangun dari hasil, komunikasi, dan umpan balik. Kumpulkan testimoni asli dengan izin, dan jangan memalsukan.',
          'Mutu Jasa dan Bukti Sosial',
          'Seperti restoran yang dikenal dari ulasan pelanggan nyata, bukan dari iklannya sendiri.',
          'Mutu: tetapkan standar hasil, periksa sebelum serah terima, dan minta umpan balik terstruktur. Testimoni: minta setelah klien puas, dapatkan izin menggunakan nama dan kutipannya, dan tampilkan apa adanya. Jangan membuat testimoni palsu, menukar ulasan dengan imbalan tanpa keterbukaan, atau memakai karya klien tanpa izin. Tangani keluhan dengan cepat dan perbaiki.',
          'Reputasi x Etika', 'Reputasi jasa hampir seluruhnya berasal dari rekomendasi, sehingga kejujuran adalah aset utama.',
          'Testimoni yang Dikarang (ilustrasi)', 'Seorang penyedia jasa memasang testimoni rekaan. Calon klien mengenali kejanggalannya dan menjadi ragu. Ia kemudian mengumpulkan testimoni asli.',
          'Kumpulkan yang asli, dengan izin.',
          ['Buat daftar periksa mutu sebelum serah terima.', 'Minta umpan balik setiap proyek selesai.', 'Minta izin sebelum memakai testimoni.'],
          {
            title: 'Dilema Belum Punya Testimoni', context: 'Kamu baru mulai dan tergoda membuat testimoni sendiri.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memberi beberapa proyek percobaan dengan harga wajar dan meminta testimoni asli dengan izin.', 'Bukti sosial yang jujur.', 'Bangun yang nyata.'],
              ['Membuat testimoni palsu.', 'Menipu dan berisiko merusak kepercayaan.', 'Jangan memalsukan.'],
              ['Menunggu tanpa berbuat apa-apa.', 'Tidak ada kemajuan.', 'Mulai dari yang kecil.'],
            ],
          },
          [
            ['Testimoni sebaiknya...', ['Dikarang', 'Asli dan dengan izin', 'Dibeli diam-diam', 'Disalin'], 1, 'Jujur.'],
            ['Standar mutu membantu...', ['Konsistensi hasil', 'Menambah masalah', 'Menyembunyikan', 'Tidak ada'], 0, 'Hasil konsisten.'],
          ],
        ),
        lesson(
          'js-8-skala', 'Berkembang: Templat, Delegasi, dan Produk dari Jasa', 'Mahir', '7 min',
          'Waktu satu orang terbatas. Templat, delegasi, dan produk yang dapat diulang membantu usaha jasa tumbuh tanpa mengorbankan mutu.',
          'Menumbuhkan Usaha Jasa',
          'Seperti dapur yang berubah dari satu koki menjadi tim dengan resep standar.',
          'Cara tumbuh: (1) templat dan prosedur untuk pekerjaan berulang; (2) delegasi bagian yang bisa dikerjakan orang lain dengan standar jelas; (3) paket tetap yang lebih cepat dikerjakan; (4) produk turunan seperti panduan atau kelas. Ilustrasi delegasi: tarif ke klien Rp 200.000 per jam, biaya staf Rp 80.000 per jam, selisih Rp 120.000 sebelum biaya pengawasan. Periksa mutu dan latih sebelum melepas. Urusan hubungan kerja dengan staf mengikuti aturan yang berlaku; tanyakan ke advokat atau konsultan.',
          'Skala x Sistem', 'Pertumbuhan tanpa sistem hanya menambah kekacauan.',
          'Semua Dikerjakan Sendiri (ilustrasi)', 'Pemilik mengerjakan segalanya dan kewalahan. Setelah menyusun templat dan melatih satu asisten untuk pekerjaan rutin, ia bisa menerima lebih banyak klien dengan mutu yang sama.',
          'Standarkan dulu, baru delegasikan.',
          ['Daftar pekerjaan berulang.', 'Buat templat satu pekerjaan.', 'Latih satu orang dan periksa hasilnya.'],
          {
            title: 'Dilema Mendelegasikan', context: 'Kamu kewalahan, tetapi khawatir mutu turun bila pekerjaan diserahkan.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Membuat standar dan templat, melatih orang, dan memeriksa hasil awal secara ketat sebelum melepas.', 'Kapasitas naik dengan mutu terjaga.', 'Standar dulu, lalu delegasi.'],
              ['Mengerjakan semuanya sendiri.', 'Pertumbuhan terhenti.', 'Kapasitas terbatas.'],
              ['Menyerahkan tanpa pelatihan.', 'Mutu turun.', 'Latih dulu.'],
            ],
          },
          [
            ['Tarif 200.000 per jam dan biaya staf 80.000 memberi selisih...', ['Rp 80.000', 'Rp 120.000', 'Rp 200.000', 'Rp 280.000'], 1, '200.000 - 80.000.'],
            ['Sebelum mendelegasikan sebaiknya...', ['Tanpa standar', 'Buat standar dan latih', 'Menyerahkan semua', 'Menyembunyikan'], 1, 'Standar menjaga mutu.'],
          ],
        ),
      ],
    },
  ],
});
