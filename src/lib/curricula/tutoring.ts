import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum usaha les, bimbingan, dan kursus skala kecil. Angka (rupiah, siswa, persen) adalah ilustrasi hitung.
// Bukan nasihat hukum, pajak, atau pendidikan profesional. Izin lembaga kursus, perlindungan anak, dan data siswa
// diatur ketentuan yang berlaku dan dapat berubah; jalur ini menekankan keselamatan anak dan klaim yang jujur.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Psikologi']);

export const TUTORING_CURRICULUM = buildPath({
  id: 'curriculum-usaha-les-kursus',
  topic: 'Usaha Les dan Kursus: Hasil Belajar, Kepercayaan Orang Tua',
  description:
    'Delapan pelajaran mengelola usaha les atau kursus kecil: merumuskan hasil belajar, tarif privat dan kelompok, modul, laporan kemajuan, retensi siswa, keselamatan dan perlindungan anak, klaim yang jujur, serta tumbuh dengan standar pengajar.',
  stages: [
    {
      title: 'Hasil dan Tarif',
      lessons: [
        lesson(
          'pd-1-hasil', 'Merumuskan Hasil Belajar yang Jelas', 'Pemula', '6 min',
          'Orang tua dan murid membayar untuk kemajuan. Rumuskan apa yang bisa dilakukan murid setelah mengikuti programmu, dalam bahasa yang konkret.',
          'Hasil Belajar yang Terukur',
          'Seperti latihan lari: tujuannya bukan "rajin berlatih", tetapi "mampu berlari lima kilometer".',
          'Tulis hasil dalam bentuk kemampuan yang bisa diamati: "murid dapat menyelesaikan soal pecahan tingkat dasar dengan benar", bukan "murid mengerti pecahan". Tentukan titik awal, target, dan cara mengukurnya (tes singkat, tugas, praktik). Jangan menjanjikan nilai atau kelulusan; yang bisa dijanjikan adalah proses, kehadiran, dan upaya, serta ukuran kemajuan yang transparan.',
          'Hasil x Kejelasan', 'Hasil yang jelas membantu orang tua melihat nilai dan membantumu mengajar terarah.',
          'Les yang Hanya Mengulang (ilustrasi)', 'Sebuah les tidak punya tujuan terukur sehingga orang tua ragu manfaatnya. Setelah merumuskan target per bulan dan tes singkat, orang tua melihat kemajuan.',
          'Kemampuan yang bisa diamati, titik awal, dan target.',
          ['Tulis tiga hasil belajar program.', 'Buat tes awal singkat.', 'Tetapkan target per bulan.'],
          {
            title: 'Dilema Janji Nilai', context: 'Orang tua meminta kamu menjamin anaknya naik nilai tertentu.',
            dilemma: 'Apa tanggapanmu?',
            choices: [
              ['Menjelaskan apa yang bisa kamu janjikan (proses, kehadiran, ukuran kemajuan) dan tidak menjamin nilai.', 'Ekspektasi realistis dan kepercayaan terjaga.', 'Jujur soal janji.'],
              ['Menjamin nilai agar mendapat murid.', 'Janji bisa gagal dan merusak kepercayaan.', 'Jangan menjamin yang tak bisa dikendalikan.'],
              ['Menolak berbicara dengan orang tua.', 'Hubungan rusak.', 'Komunikasikan.'],
            ],
          },
          [
            ['Hasil belajar yang baik dirumuskan sebagai...', ['Kata umum', 'Kemampuan yang bisa diamati', 'Janji nilai', 'Rahasia'], 1, 'Konkret.'],
            ['Janji yang aman adalah tentang...', ['Nilai pasti', 'Proses dan ukuran kemajuan', 'Kelulusan pasti', 'Peringkat'], 1, 'Dapat dikendalikan.'],
          ],
        ),
        lesson(
          'pd-2-tarif', 'Tarif Privat dan Kelompok: Hitung Pendapatan per Jam', 'Menengah', '6 min',
          'Kelas kelompok menghasilkan lebih per jam, tetapi perhatian per murid berkurang. Cari ukuran kelompok yang sehat.',
          'Tarif per Jam dan Ukuran Kelas',
          'Seperti restoran: meja besar menghasilkan lebih banyak, tetapi pelayanannya berbeda.',
          'Ilustrasi: privat Rp 150.000 per jam. Kelompok 6 murid x Rp 50.000 = Rp 300.000 per jam, dua kali lipat privat dan lebih murah bagi tiap murid. Namun kelompok terlalu besar mengurangi perhatian dan hasil. Uji ukuran 4 sampai 8 tergantung usia dan mata pelajaran. Tambahkan biaya tempat, bahan, dan persiapan. Tetapkan aturan pembayaran dan pembatalan yang jelas.',
          'Tarif x Mutu', 'Pendapatan per jam bukan satu-satunya ukuran; hasil belajar menentukan retensi.',
          'Kelas Dua Puluh Murid (ilustrasi)', 'Seorang guru menerima banyak murid sehingga perhatian terbagi. Hasil menurun dan beberapa pindah. Setelah membatasi kelas, hasil dan kepuasan membaik.',
          'Pilih ukuran kelas yang menjaga mutu.',
          ['Hitung pendapatan per jam tiap format.', 'Uji ukuran kelas 4 sampai 8.', 'Tulis aturan pembayaran dan pembatalan.'],
          {
            title: 'Dilema Kelas Besar', context: 'Banyak yang mendaftar dan kamu tergoda menambah murid dalam satu kelas tanpa batas.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menetapkan batas ukuran kelas dan membuka kelas tambahan bila perlu.', 'Mutu dan pendapatan seimbang.', 'Batasi demi mutu.'],
              ['Menerima semua dalam satu kelas.', 'Perhatian terbagi dan hasil turun.', 'Terlalu besar.'],
              ['Menolak pendaftar tanpa penjelasan.', 'Peluang hilang.', 'Tawarkan alternatif.'],
            ],
          },
          [
            ['6 murid x 50.000 = ...', ['Rp 150.000', 'Rp 300.000', 'Rp 600.000', 'Rp 50.000'], 1, '6 x 50.000.'],
            ['Kelas terlalu besar berisiko...', ['Mutu turun', 'Mutu naik', 'Tidak ada', 'Biaya nol'], 0, 'Perhatian berkurang.'],
          ],
          'pricing',
        ),
        lesson(
          'pd-3-modul', 'Modul dan Struktur Pertemuan', 'Menengah', '6 min',
          'Modul yang rapi membuat pengajaran konsisten dan memudahkan pengganti atau pengajar baru. Susun alur: tujuan, penjelasan, latihan, umpan balik.',
          'Modul Pengajaran',
          'Seperti resep: siapa pun yang mengikutinya bisa menghasilkan hidangan yang serupa.',
          'Satu pertemuan yang baik: tujuan jelas, pengulangan singkat, penjelasan ringkas, latihan bertahap dari mudah ke sulit, umpan balik langsung, dan tugas atau ringkasan. Sesuaikan dengan usia dan kecepatan murid. Gunakan bahan yang kamu buat sendiri atau yang berlisensi; jangan menggandakan buku atau materi berhak cipta dalam jumlah besar tanpa izin. Konsultasikan soal hak cipta bila ragu.',
          'Modul x Konsistensi', 'Tanpa modul, mutu bergantung pada suasana hati dan ingatan.',
          'Materi dari Mana-mana (ilustrasi)', 'Seorang pengajar memakai fotokopi berbagai buku tanpa struktur. Murid bingung dan sebagian materi bermasalah soal hak cipta. Setelah membuat modul sendiri, pengajaran lebih rapi.',
          'Susun modul sendiri dan hormati hak cipta.',
          ['Tulis kerangka satu pertemuan.', 'Buat modul untuk satu topik.', 'Gunakan materi sendiri atau berlisensi.'],
          {
            title: 'Dilema Memfotokopi Buku', context: 'Kamu ingin menggandakan satu buku teks untuk semua murid agar hemat.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Membuat materi sendiri atau memakai sumber berlisensi, dan menanyakan soal hak cipta bila ragu.', 'Aman dan orisinal.', 'Hormati hak cipta.'],
              ['Menggandakan seluruh buku.', 'Berisiko pelanggaran.', 'Hindari.'],
              ['Tidak memakai materi sama sekali.', 'Pengajaran lemah.', 'Siapkan materi sendiri.'],
            ],
          },
          [
            ['Modul membantu...', ['Mutu konsisten', 'Menambah kekacauan', 'Menyembunyikan', 'Tidak ada'], 0, 'Konsisten.'],
            ['Materi sebaiknya...', ['Disalin tanpa izin', 'Dibuat sendiri atau berlisensi', 'Dijiplak', 'Disembunyikan'], 1, 'Hormati hak cipta.'],
          ],
        ),
      ],
    },
    {
      title: 'Kemajuan dan Retensi',
      lessons: [
        lesson(
          'pd-4-laporan', 'Laporan Kemajuan yang Jujur dan Berguna', 'Menengah', '6 min',
          'Orang tua ingin tahu kemajuan anak. Laporan yang singkat, konkret, dan jujur membangun kepercayaan.',
          'Laporan Kemajuan Murid',
          'Seperti rapor yang menjelaskan: dari mana, sekarang di mana, dan langkah berikutnya.',
          'Isi: kondisi awal, kemajuan yang terlihat dengan contoh, area yang perlu diperkuat, dan rencana berikutnya, tanpa membandingkan anak dengan anak lain. Kirim berkala (misalnya bulanan). Sampaikan kabar kurang baik dengan sopan dan solusi. Lindungi data murid: jangan membagikan nama, nilai, atau foto anak tanpa izin orang tua.',
          'Laporan x Kepercayaan', 'Orang tua bertahan karena merasa tahu, bukan hanya karena senang.',
          'Laporan yang Hanya Memuji (ilustrasi)', 'Seorang guru hanya menulis pujian. Orang tua kaget saat nilai ujian tidak naik. Setelah laporan memuat kemajuan dan area perbaikan secara jujur, kepercayaan meningkat.',
          'Jujur, konkret, dan beri langkah berikutnya.',
          ['Buat templat laporan bulanan.', 'Sertakan contoh konkret kemajuan.', 'Minta izin sebelum membagikan data atau foto.'],
          {
            title: 'Dilema Kabar Kurang Baik', context: 'Kemajuan seorang murid lambat dan kamu enggan memberi tahu orang tuanya.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menyampaikan dengan sopan, menjelaskan penyebab yang terlihat, dan menawarkan rencana perbaikan.', 'Orang tua dilibatkan dan percaya.', 'Jujur dan solutif.'],
              ['Menyembunyikan kemajuan yang lambat.', 'Kepercayaan rusak saat terungkap.', 'Jangan menutupi.'],
              ['Menyalahkan murid.', 'Merusak hubungan.', 'Hindari.'],
            ],
          },
          [
            ['Laporan kemajuan sebaiknya...', ['Hanya pujian', 'Jujur dan konkret', 'Membandingkan dengan anak lain', 'Rahasia'], 1, 'Jujur.'],
            ['Foto anak untuk promosi memerlukan...', ['Tidak ada izin', 'Izin orang tua', 'Izin tetangga', 'Tidak penting'], 1, 'Perlindungan data.'],
          ],
        ),
        lesson(
          'pd-5-retensi', 'Retensi Siswa: Menjaga Murid Tetap Belajar', 'Menengah', '6 min',
          'Mencari murid baru lebih mahal daripada mempertahankan yang ada. Ukur berapa yang berhenti tiap bulan dan cari penyebabnya.',
          'Retensi dan Nilai Seumur Murid',
          'Seperti ember bocor: menambah air percuma bila lubangnya dibiarkan.',
          'Tingkat berhenti bulanan = murid yang berhenti / murid awal bulan. Ilustrasi: 4 dari 40 berhenti = 10% per bulan, sehingga rata-rata murid bertahan sekitar 1 / 0,10 = 10 bulan. Dengan iuran Rp 200.000 per bulan, nilai seumur murid kira-kira Rp 2 juta (sebelum biaya). Tanyakan alasan berhenti dengan sopan, perbaiki penyebab, dan jaga komunikasi serta hasil belajar yang terlihat.',
          'Retensi x Pertumbuhan', 'Mengurangi yang pergi sering lebih murah daripada mencari yang baru.',
          'Murid Hilang Diam-diam (ilustrasi)', 'Beberapa murid berhenti tanpa memberi tahu alasan. Setelah menanyakan dengan sopan, ia tahu jadwal tidak cocok dan membuka kelas tambahan.',
          'Ukur yang berhenti dan tanyakan alasannya.',
          ['Hitung tingkat berhenti bulanan.', 'Tanyakan alasan murid yang berhenti.', 'Perbaiki satu penyebab utama.'],
          {
            title: 'Dilema Murid Berhenti', context: 'Beberapa murid berhenti bulan ini tanpa penjelasan.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menghubungi dengan sopan, menanyakan alasan, dan memperbaiki penyebab yang bisa diperbaiki.', 'Kamu belajar dan retensi naik.', 'Tanyakan alasannya.'],
              ['Mengabaikan karena ada pendaftar baru.', 'Lubang tidak tertutup.', 'Retensi penting.'],
              ['Menekan mereka agar kembali.', 'Merusak hubungan.', 'Jangan memaksa.'],
            ],
          },
          [
            ['4 dari 40 berhenti = ...', ['4%', '10%', '40%', '1%'], 1, '4/40.'],
            ['Berhenti 10% per bulan berarti bertahan rata-rata...', ['1 bulan', '10 bulan', '100 bulan', '4 bulan'], 1, '1/0,10.'],
          ],
          'unit',
        ),
        lesson(
          'pd-6-aman', 'Keselamatan dan Perlindungan Anak', 'Pemula', '7 min',
          'Anak yang belajar di tempatmu harus aman secara fisik dan emosional. Kebijakan perlindungan anak adalah dasar yang tidak ditawar.',
          'Perlindungan Anak dalam Pengajaran',
          'Seperti pagar di tepi kolam: kamu memasangnya sebelum terjadi apa pun.',
          'Dasar: pemeriksaan latar belakang dan referensi bagi pengajar sebelum bekerja; aturan agar tidak ada pengajar yang berduaan tertutup dengan seorang anak (gunakan ruang terbuka atau terlihat); komunikasi dengan anak lewat jalur yang diketahui orang tua; larangan kekerasan fisik dan verbal; kebijakan foto dan data anak; jalur laporan yang jelas bagi anak dan orang tua; dan tindakan tegas bila ada laporan. Bila ada dugaan kekerasan, utamakan keselamatan anak dan libatkan pihak berwenang atau lembaga perlindungan anak. Aturan lembaga pendidikan dan perlindungan anak mengikuti ketentuan yang berlaku; tanyakan ke dinas pendidikan atau pihak terkait.',
          'Keselamatan x Tanggung Jawab', 'Kepercayaan orang tua adalah modal paling berharga, dan keselamatan anak tidak boleh dikompromikan.',
          'Ruang Tertutup yang Menimbulkan Cemas (ilustrasi)', 'Seorang pengajar mengajar privat di ruang tertutup tanpa pengawasan. Orang tua cemas. Setelah aturan ruang terbuka dan jalur laporan diterapkan, kepercayaan meningkat.',
          'Pagar sebelum masalah: aturan, pemeriksaan, jalur laporan.',
          ['Tulis kebijakan perlindungan anak satu halaman.', 'Terapkan aturan ruang terbuka.', 'Sediakan jalur laporan yang jelas.'],
          {
            title: 'Dilema Laporan Anak', context: 'Seorang anak bercerita bahwa ia tidak nyaman dengan perilaku seorang pengajar.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mendengarkan dengan tenang, mengutamakan keselamatan anak, menghentikan sementara kontak pengajar itu, menghubungi orang tua, dan melibatkan pihak yang berwenang atau lembaga perlindungan anak.', 'Anak terlindungi dan prosesnya sesuai.', 'Keselamatan anak utama.'],
              ['Mengabaikan karena tidak ada bukti.', 'Anak bisa dirugikan.', 'Setiap laporan serius.'],
              ['Menghadapkan anak dengan pengajar di depan umum.', 'Melukai anak.', 'Lindungi anak.'],
            ],
          },
          [
            ['Aturan yang melindungi anak antara lain...', ['Ruang terbuka dan jalur laporan', 'Berduaan tertutup', 'Tanpa pemeriksaan', 'Tanpa aturan'], 0, 'Pencegahan.'],
            ['Bila ada dugaan kekerasan, utama adalah...', ['Reputasi', 'Keselamatan anak dan melibatkan pihak berwenang', 'Menyembunyikan', 'Menyalahkan anak'], 1, 'Anak dulu.'],
          ],
        ),
      ],
    },
    {
      title: 'Klaim dan Pertumbuhan',
      lessons: [
        lesson(
          'pd-7-klaim', 'Promosi yang Jujur: Tanpa Klaim Berlebihan', 'Menengah', '6 min',
          'Orang tua rentan terhadap janji besar. Promosi yang jujur lebih lama membangun kepercayaan daripada klaim yang bombastis.',
          'Klaim dan Testimoni dalam Pendidikan',
          'Seperti dokter yang menjelaskan peluang dengan jujur: orang lebih percaya dibanding yang menjanjikan sembuh pasti.',
          'Hindari "pasti juara", "dijamin lulus", atau "naik nilai dalam seminggu". Ganti dengan fakta yang bisa dibuktikan: metode, jumlah pertemuan, ukuran kelas, dan kemajuan rata-rata dengan keterangan jelas. Testimoni harus asli dan dengan izin orang tua; jangan memakai foto atau nilai anak tanpa izin dan jangan mengutip lembaga lain sebagai afiliasi. Jangan menyebut afiliasi dengan sekolah atau lembaga resmi bila tidak benar.',
          'Promosi x Etika', 'Klaim kosong menarik murid sebentar dan merusak reputasi lama.',
          'Dijamin Lulus (ilustrasi)', 'Sebuah les menjanjikan kelulusan dijamin. Ketika sebagian murid tidak lulus, orang tua kecewa dan melapor. Setelah promosi diubah menjadi fakta proses, keluhan berkurang.',
          'Fakta proses, testimoni asli, tanpa afiliasi palsu.',
          ['Periksa semua kalimat promosi.', 'Ganti janji hasil dengan fakta proses.', 'Minta izin testimoni dan foto.'],
          {
            title: 'Dilema Janji Dijamin', context: 'Pesaing mengiklankan "dijamin lulus" dan menarik banyak murid.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Tetap pada fakta yang bisa dibuktikan dan menonjolkan metode serta kemajuan nyata.', 'Kepercayaan jangka panjang terjaga.', 'Klaim jujur.'],
              ['Meniru "dijamin lulus".', 'Berisiko menyesatkan dan merugikan.', 'Jangan.'],
              ['Memakai logo sekolah seolah bekerja sama.', 'Menipu.', 'Jangan memalsukan afiliasi.'],
            ],
          },
          [
            ['Klaim promosi sebaiknya...', ['Bombastis', 'Dapat dibuktikan', 'Palsu', 'Tanpa dasar'], 1, 'Fakta.'],
            ['Menyebut afiliasi dengan lembaga resmi yang tidak benar itu...', ['Boleh', 'Menyesatkan', 'Wajib', 'Tidak masalah'], 1, 'Penipuan.'],
          ],
        ),
        lesson(
          'pd-8-tumbuh', 'Tumbuh dengan Standar Pengajar', 'Mahir', '7 min',
          'Tumbuh berarti menambah pengajar dan kelas. Pertahankan mutu lewat seleksi, pelatihan, pengamatan kelas, dan umpan balik.',
          'Standar dan Pengembangan Pengajar',
          'Seperti klub olahraga yang berkembang: pelatih baru perlu dilatih dengan standar yang sama.',
          'Langkah: kriteria seleksi (penguasaan materi, cara mengajar, sikap terhadap anak), uji mengajar singkat, pelatihan dengan modul, pengamatan kelas berkala, dan umpan balik. Jelaskan peran, honor, dan aturan dengan tertulis. Aturan hubungan kerja, upah, dan perjanjian dengan pengajar mengikuti ketentuan yang berlaku; konsultasikan ke advokat atau konsultan sebelum merekrut. Ilustrasi: honor Rp 100.000 per jam mengajar, pendapatan kelas 6 murid x 50.000 = 300.000, kontribusi Rp 200.000 sebelum biaya tempat dan administrasi.',
          'Skala x Standar', 'Mutu pengajar menentukan reputasi; tumbuh terlalu cepat tanpa standar merusaknya.',
          'Pengajar Baru Tanpa Pelatihan (ilustrasi)', 'Pengajar baru langsung mengajar tanpa orientasi. Mutu tidak merata dan orang tua mengeluh. Setelah ada pelatihan dan pengamatan kelas, kualitas lebih seragam.',
          'Seleksi, latih, amati, beri umpan balik.',
          ['Tulis kriteria seleksi pengajar.', 'Siapkan pelatihan dengan modul.', 'Jadwalkan pengamatan kelas.'],
          {
            title: 'Dilema Ekspansi Cepat', context: 'Pendaftar melonjak dan kamu tergoda merekrut banyak pengajar secepatnya.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Merekrut bertahap dengan seleksi dan pelatihan, dan menanyakan aturan hubungan kerja ke profesional.', 'Mutu dan kepatuhan terjaga.', 'Tumbuh dengan standar.'],
              ['Merekrut asal cepat.', 'Mutu tidak merata.', 'Terlalu tergesa.'],
              ['Menolak semua pendaftar baru.', 'Peluang hilang.', 'Tumbuh bertahap.'],
            ],
          },
          [
            ['Honor 100.000, pendapatan kelas 300.000. Kontribusi...', ['Rp 200.000', 'Rp 100.000', 'Rp 400.000', 'Rp 300.000'], 0, '300.000 - 100.000.'],
            ['Pengajar baru sebaiknya...', ['Langsung mengajar tanpa pelatihan', 'Diseleksi dan dilatih', 'Tanpa pengamatan', 'Tanpa aturan'], 1, 'Standar.'],
          ],
        ),
      ],
    },
  ],
});
