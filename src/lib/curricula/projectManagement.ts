import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum tentang manajemen proyek skala usaha kecil. Angka (hari, biaya, jumlah tugas) adalah ilustrasi hitung.
// Kerangka dikutip secara umum tanpa klaim afiliasi dengan lembaga sertifikasi mana pun; jalur ini bukan persiapan
// ujian sertifikasi. Patokan seperti persentase kontingensi adalah kebiasaan praktik, bukan standar wajib. Kontrak
// dengan pihak ketiga (kontraktor, vendor) yang mengikat secara hukum perlu ditinjau penasihat hukum.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Psikologi']);

export const PROJECT_CURRICULUM = buildPath({
  id: 'curriculum-manajemen-proyek',
  topic: 'Manajemen Proyek Sederhana: Dari Ide sampai Selesai Tepat Waktu',
  description:
    'Delapan pelajaran agar proyek usahamu (membuka cabang, meluncurkan produk, renovasi, kampanye) selesai tertib: mendefinisikan tujuan dan kata "selesai", memecah pekerjaan, memperkirakan waktu, menyusun jadwal dan jalur kritis, anggaran dengan cadangan, peran yang jelas, memantau kemajuan, dan mengelola perubahan serta belajar di akhir. Dengan hitungan ilustrasi.',
  stages: [
    {
      title: 'Merancang Proyek',
      lessons: [
        lesson(
          'mp-1-definisi', 'Apa yang Disebut Proyek, dan Apa Arti "Selesai"?', 'Pemula', '6 min',
          'Proyek adalah pekerjaan sekali jalan dengan tujuan, batas waktu, dan sumber daya tertentu. Tulis tujuan dan definisi "selesai" sebelum mulai, supaya semua orang menuju tempat yang sama.',
          'Tujuan, Ruang Lingkup, Waktu, Biaya',
          'Seperti perjalanan mudik: kamu perlu tahu tujuan, kapan harus tiba, anggaran, dan apa yang dibawa. Tanpa itu, semua orang mengira rutenya berbeda.',
          'Proyek berbeda dari rutinitas: ia punya awal dan akhir. Empat hal yang saling menarik dalam proyek: ruang lingkup (apa yang dikerjakan), waktu, biaya, dan mutu. Menambah satu biasanya menekan yang lain; hubungan ini sering disebut segitiga proyek. Langkah awal: tulis tujuan satu kalimat, siapa penerima manfaatnya, apa yang termasuk dan tidak termasuk, tenggat, anggaran perkiraan, dan definisi selesai yang bisa diperiksa ("kedai dibuka, 3 menu baru tersedia, izin yang diperlukan beres"). Tulisan satu halaman ini disetujui semua pihak sebelum bekerja. Ini praktik umum manajemen proyek, bukan aturan hukum.',
          'Proyek x Kejelasan', 'Sebagian besar proyek tersendat bukan karena kurang kerja keras, tetapi karena setiap orang membayangkan hasil akhir yang berbeda.',
          'Peluncuran Menu Baru (ilustrasi)', 'Pemilik kedai ingin "meluncurkan menu baru". Pegawai A mengira cukup resep, B mengira perlu foto dan promosi, C mengira perlu harga dan pelatihan staf. Setelah menulis definisi selesai bersama, semua paham: resep final, harga, foto, pelatihan, dan tanggal rilis.',
          'Tulis tujuan, batas, dan definisi selesai sebelum mulai.',
          ['Pilih satu proyek yang sedang direncanakan dan tulis tujuannya dalam satu kalimat.', 'Tulis apa yang termasuk dan tidak termasuk.', 'Tulis definisi selesai yang bisa diperiksa orang lain.'],
          {
            title: 'Dilema Tujuan yang Samar', context: 'Kamu dan timmu sepakat "memperbaiki toko online", tetapi tiap orang punya bayangan berbeda.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menulis tujuan, batas, tenggat, dan definisi selesai satu halaman lalu meminta tim menyetujuinya.', 'Semua bekerja menuju hasil yang sama.', 'Kejelasan di awal mencegah pekerjaan yang salah arah.'],
              ['Langsung membagi tugas agar cepat jalan.', 'Hasil kerja bisa tidak saling cocok.', 'Tanpa tujuan bersama, kecepatan tidak menolong.'],
              ['Menunggu sampai semua jelas dengan sendirinya.', 'Proyek tidak mulai atau melenceng.', 'Kejelasan perlu diusahakan, bukan ditunggu.'],
            ],
          },
          [
            ['Definisi selesai sebaiknya...', ['Samar', 'Bisa diperiksa orang lain', 'Hanya di kepala pemilik', 'Diubah tiap hari'], 1, 'Kriteria yang terukur menghindari perselisihan.'],
            ['Proyek berbeda dari rutinitas karena...', ['Selalu besar', 'Memiliki awal dan akhir', 'Tidak butuh biaya', 'Tidak butuh orang'], 1, 'Proyek bersifat sekali jalan dengan batas.'],
          ],
        ),
        lesson(
          'mp-2-pecah', 'Memecah Pekerjaan: Dari "Buka Cabang" ke Tugas yang Bisa Dikerjakan', 'Pemula', '6 min',
          'Tugas besar sulit dikerjakan dan dipantau. Pecah hingga setiap tugas kecil, jelas hasilnya, dan bisa dipegang satu orang.',
          'Struktur Pemecahan Pekerjaan',
          'Seperti memakan satu roti besar: kamu memotongnya dulu menjadi suapan yang bisa dikunyah.',
          'Struktur pemecahan pekerjaan (work breakdown structure) membagi tujuan menjadi bagian, lalu tugas. Aturan praktis: tugas terkecil bisa selesai dalam beberapa hari, punya hasil yang jelas (kata kerja dan hasil: "menyusun daftar harga"), dan dimiliki satu orang. Contoh ilustrasi peluncuran menu baru: Resep (uji coba 3 kali, putuskan resep akhir, hitung biaya), Harga (hitung biaya per porsi, tetapkan harga), Pemasaran (foto, teks, jadwal unggah), Operasional (pelatihan staf, siapkan bahan), jadi sekitar 12 tugas. Periksa kelengkapan dengan bertanya: bila semua tugas selesai, apakah tujuan tercapai? Jangan terlalu rinci sampai pemantauan memakan waktu lebih banyak daripada pekerjaannya.',
          'Pemecahan x Kemampuan Memulai', 'Tugas yang jelas dan kecil menurunkan rasa berat dan membuat langkah pertama mudah. Kemajuan juga lebih terlihat.',
          'Dari Satu Kalimat ke Daftar Tugas (ilustrasi)', 'Pemilik toko menulis "buat katalog baru" dan tidak kunjung mulai. Setelah memecahnya menjadi memilih 20 produk, memotret, menulis deskripsi, menyusun tata letak, dan mencetak, ia membagi tugas dan menyelesaikannya dalam dua minggu.',
          'Pecah sampai tugas kecil, jelas, dan dimiliki satu orang.',
          ['Pecah tujuan proyekmu menjadi 3 bagian lalu 10 sampai 15 tugas.', 'Tulis tiap tugas sebagai kata kerja dan hasil.', 'Periksa: jika semua selesai, apakah tujuan tercapai?'],
          {
            title: 'Dilema Tugas Raksasa', context: 'Tugas "siapkan peluncuran" ada di daftarmu selama tiga minggu tanpa kemajuan.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Memecahnya menjadi tugas kecil dengan hasil jelas dan pemilik masing-masing, lalu menjadwalkan langkah pertama.', 'Pekerjaan bergerak dan kemajuan bisa dilihat.', 'Tugas kecil mudah dimulai dan dipantau.'],
              ['Membiarkannya sampai ada waktu luang.', 'Tidak ada kemajuan.', 'Tugas samar cenderung tertunda.'],
              ['Mengganti judulnya menjadi lebih panjang.', 'Tidak ada perubahan nyata.', 'Judul bukan solusi.'],
            ],
          },
          [
            ['Tugas yang baik...', ['Samar dan besar', 'Kecil, jelas hasilnya, dan dimiliki satu orang', 'Dikerjakan semua orang', 'Tanpa tenggat'], 1, 'Kejelasan dan kepemilikan memudahkan pelaksanaan.'],
            ['Cara memeriksa kelengkapan daftar tugas adalah bertanya...', ['Apakah semua orang sibuk?', 'Jika semua tugas selesai, apakah tujuan tercapai?', 'Apakah daftar panjang?', 'Apakah ada warna?'], 1, 'Daftar yang lengkap menutup seluruh tujuan.'],
          ],
        ),
        lesson(
          'mp-3-estimasi', 'Memperkirakan Waktu: Tiga Angka Lebih Jujur daripada Satu', 'Menengah', '7 min',
          'Perkirakan tiap tugas dengan tiga angka: tercepat, paling mungkin, dan terlambat. Rata-rata berbobotnya lebih realistis daripada satu tebakan optimistis.',
          'Estimasi Tiga Titik',
          'Seperti memperkirakan lama perjalanan: lancar 20 menit, biasanya 30, macet 60. Menyebut hanya 20 menit menyesatkan.',
          'Rumus estimasi tiga titik (dikenal dari teknik PERT): (tercepat + 4 x paling mungkin + terlambat) / 6. Contoh ilustrasi: tercepat 2 hari, paling mungkin 4, terlambat 12. Hasil = (2 + 16 + 12) / 6 = 5 hari, lebih besar dari 4 karena kemungkinan keterlambatan lebih panjang daripada kemungkinan lebih cepat. Rumus ini patokan, bukan kepastian. Tambahkan penyangga untuk hal tak terduga, dan gunakan catatan proyek serupa sebelumnya bila ada. Orang cenderung terlalu optimis terhadap rencana sendiri (planning fallacy), lihat juga pelajaran Laju Dasar di jalur Pengambilan Keputusan. Minta orang yang mengerjakan memberi estimasi, bukan hanya atasan.',
          'Estimasi x Kerendahan Hati', 'Kita mengingat hari lancar dan melupakan hari macet. Memaksa diri menulis skenario terlambat menyeimbangkan ingatan itu.',
          'Foto Produk Selesai Lebih Lambat (ilustrasi)', 'Pemilik memperkirakan sesi foto produk 2 hari. Setelah menulis skenario terlambat (cuaca, perbaikan, revisi) 12 hari, estimasi tiga titiknya 5 hari. Ia menjadwalkan 5 hari dan proyeknya tidak mundur.',
          'Tulis tiga angka dan hitung rata-rata berbobot.',
          ['Pilih tiga tugas dan tulis tiga estimasi tiap tugas.', 'Hitung (tercepat + 4 x mungkin + terlambat) / 6.', 'Bandingkan dengan realisasi setelah selesai.'],
          {
            title: 'Dilema Estimasi Optimis', context: 'Temanmu bilang tugasnya "paling dua hari". Pekerjaan serupa sebelumnya selalu memakan empat sampai sepuluh hari.',
            dilemma: 'Bagaimana kamu menjadwalkannya?',
            choices: [
              ['Meminta tiga angka, memakai rata-rata berbobot, dan menambah penyangga berdasarkan pengalaman serupa.', 'Jadwal lebih realistis.', 'Pengalaman serupa mengoreksi optimisme.'],
              ['Menerima dua hari begitu saja.', 'Jadwal mungkin mundur.', 'Kecenderungan optimis perlu dikoreksi.'],
              ['Menggandakan semua estimasi tanpa alasan.', 'Jadwal membengkak dan tidak akurat.', 'Koreksi perlu berdasar data.'],
            ],
          },
          [
            ['Estimasi tiga titik = ...', ['(tercepat + 4 x mungkin + terlambat) / 6', 'Tercepat saja', 'Terlambat saja', 'Rata-rata tercepat dan terlambat'], 0, 'Bobot lebih besar pada nilai paling mungkin.'],
            ['Dengan 2, 4, dan 12 hari, hasilnya...', ['4', '5', '6', '7'], 1, '(2 + 16 + 12) / 6 = 5.'],
          ],
        ),
      ],
    },
    {
      title: 'Menjadwalkan dan Menganggarkan',
      lessons: [
        lesson(
          'mp-4-jadwal', 'Ketergantungan dan Jalur Kritis: Tugas Mana yang Tidak Boleh Telat?', 'Menengah', '7 min',
          'Tidak semua tugas menentukan tanggal selesai. Jalur kritis adalah rangkaian tugas berurutan terpanjang; keterlambatan di sana menunda seluruh proyek.',
          'Ketergantungan dan Jalur Kritis',
          'Seperti memasak banyak hidangan: nasi (45 menit) menentukan kapan makan siap, bukan telur dadar yang cuma lima menit.',
          'Langkah: tulis tugas, durasi, dan tugas yang harus selesai sebelumnya (ketergantungan). Hitung total durasi setiap rangkaian dari awal sampai akhir; yang terpanjang adalah jalur kritis. Contoh ilustrasi: A (2 hari) lalu B (3 hari) lalu D (2 hari) = 7 hari; A (2) lalu C (5) lalu D (2) = 9 hari. Jalur kritis A-C-D = 9 hari. B punya kelonggaran 9 - 7 = 2 hari: telat 1 hari tidak menunda proyek. Tetapi C telat 1 hari membuat proyek menjadi 10 hari. Gunakan ini untuk menaruh perhatian dan penyangga pada tugas kritis, serta memulai tugas yang tidak bergantung secara paralel. Bagan batang (Gantt) membantu memvisualkan, tetapi tidak wajib; tabel sederhana di spreadsheet cukup.',
          'Jadwal x Fokus', 'Tidak semua keterlambatan sama bahayanya. Mengetahui mana yang kritis menghemat tenaga dan kecemasan.',
          'Renovasi Kedai Selama Sepuluh Hari (ilustrasi)', 'Pemilik merenovasi kedai: pesan meja (lama dibuat) dan cat dinding berjalan bersamaan. Pembuatan meja ternyata jalur kritis, jadi ia memesannya paling dulu dan memantau pembuat meja lebih sering daripada tukang cat.',
          'Temukan jalur kritis dan jaga yang itu.',
          ['Tulis tugas, durasi, dan ketergantungannya.', 'Hitung durasi tiap rangkaian dan tandai yang terpanjang.', 'Mulai lebih dulu tugas kritis dan yang bisa paralel.'],
          {
            title: 'Dilema Dua Tugas Terlambat', context: 'Tugas B (kelonggaran 2 hari) dan tugas C (jalur kritis) sama-sama terlambat 1 hari, sedangkan tenagamu terbatas.',
            dilemma: 'Mana yang kamu dahulukan?',
            choices: [
              ['Mendahulukan C karena ada di jalur kritis; B masih punya kelonggaran.', 'Proyek tetap tepat waktu semaksimal mungkin.', 'Fokus pada jalur kritis melindungi tanggal selesai.'],
              ['Mendahulukan B karena terlambat lebih dulu.', 'Proyek bisa mundur sehari.', 'Urutan keterlambatan bukan ukuran dampak.'],
              ['Mengerjakan keduanya setengah-setengah.', 'Keduanya tertunda.', 'Memecah fokus menunda yang kritis.'],
            ],
          },
          [
            ['Jalur kritis adalah...', ['Rangkaian tugas berurutan terpanjang', 'Tugas termudah', 'Tugas termurah', 'Tugas pertama'], 0, 'Rangkaian terpanjang menentukan tanggal selesai.'],
            ['Pada contoh, kelonggaran B adalah...', ['0', '1', '2', '3'], 2, '9 - 7 = 2 hari.'],
          ],
        ),
        lesson(
          'mp-5-anggaran', 'Anggaran Proyek dan Dana Cadangan', 'Menengah', '7 min',
          'Hitung biaya per tugas, jumlahkan, lalu tambahkan dana cadangan untuk hal tak terduga. Proyek jarang berjalan persis seperti rencana.',
          'Anggaran dan Kontingensi',
          'Seperti bekal perjalanan: kamu membawa uang lebih untuk ban bocor yang kamu harap tidak terjadi.',
          'Langkah: daftarkan biaya tiap tugas (bahan, jasa, alat, waktu bila perlu), jumlahkan, tentukan dana cadangan, dan catat realisasi sambil jalan. Contoh ilustrasi: renovasi 10 juta + peralatan 15 juta + promosi 8 juta + perizinan dan lain-lain 4 juta = Rp 37 juta. Dana cadangan 10% = 3,7 juta, sehingga anggaran = Rp 40,7 juta. Persentase cadangan adalah patokan kasar kebiasaan praktik; proyek yang lebih tidak pasti butuh lebih banyak. Pisahkan biaya sekali bayar dari biaya berulang setelah proyek selesai (sewa, gaji, bahan), karena sering terlupa. Pastikan kas cukup sepanjang proyek, bukan hanya total akhir (lihat kalkulator Arus Kas).',
          'Anggaran x Kas', 'Proyek yang total biayanya terjangkau tetap bisa terhenti bila pengeluaran datang lebih awal dari pemasukan. Perhatikan waktu keluar masuk uang.',
          'Cadangan yang Terpakai (ilustrasi)', 'Pemilik menganggarkan Rp 37 juta tanpa cadangan. Harga bahan naik dan ada perbaikan listrik tak terduga Rp 4 juta, dan proyek terhenti. Pada proyek berikutnya ia menyisihkan cadangan 10% dan melaporkan pemakaiannya.',
          'Tambahkan cadangan dan pantau realisasi.',
          ['Daftarkan biaya tiap tugas dan jumlahkan.', 'Tambahkan cadangan sesuai ketidakpastian.', 'Periksa kas bulanan selama proyek.'],
          {
            title: 'Dilema Anggaran Pas-pasan', context: 'Totalmu Rp 37 juta dan dana yang tersedia tepat Rp 37 juta.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menambahkan cadangan, lalu memangkas ruang lingkup atau mencari dana tambahan bila perlu, dan memeriksa kas bulanan.', 'Proyek lebih tahan kejutan.', 'Anggaran tanpa cadangan rapuh.'],
              ['Memulai saja dan berharap tidak ada kejutan.', 'Kejutan kecil bisa menghentikan proyek.', 'Harapan bukan perencanaan.'],
              ['Memotong mutu tanpa memberi tahu siapa pun.', 'Hasil tidak sesuai harapan.', 'Perubahan mutu harus disepakati.'],
            ],
          },
          [
            ['Dengan biaya Rp 37 juta dan cadangan 10%, anggarannya...', ['Rp 37 juta', 'Rp 40,7 juta', 'Rp 47 juta', 'Rp 33,3 juta'], 1, '37 + 3,7 = 40,7 juta.'],
            ['Dana cadangan berguna untuk...', ['Hal tak terduga', 'Membayar bonus', 'Menyembunyikan biaya', 'Mengurangi pajak'], 0, 'Menyerap kejutan tanpa menghentikan proyek.'],
          ],
          'cashflow',
        ),
        lesson(
          'mp-6-peran', 'Peran dan Tanggung Jawab: Satu Tugas, Satu Penanggung Jawab', 'Pemula', '6 min',
          'Tugas milik semua orang sering tidak dikerjakan siapa pun. Tetapkan satu penanggung jawab per tugas, siapa yang dimintai pendapat, dan siapa yang diberi kabar.',
          'Kepemilikan dan RACI Sederhana',
          'Seperti piket kebersihan: bila semua bertanggung jawab, tidak ada yang merasa wajib menyapu.',
          'Untuk tiap tugas tuliskan: satu penanggung jawab (yang memastikan selesai), siapa yang mengerjakan, siapa yang perlu dimintai masukan, dan siapa yang cukup diberi kabar. Pola ini dikenal sebagai matriks RACI (Responsible, Accountable, Consulted, Informed); versi sederhana cukup bagi usaha kecil. Satu penanggung jawab per tugas menghindari saling mengandalkan. Tetapkan ritme komunikasi, misalnya pertemuan singkat mingguan dengan tiga pertanyaan: apa yang selesai, apa yang akan dikerjakan, apa yang menghambat. Catat keputusan dan hasil rapat dalam satu tempat bersama. Bila melibatkan pihak luar (kontraktor, vendor), tulis lingkup kerja dan pembayarannya; kontrak yang mengikat sebaiknya ditinjau penasihat hukum.',
          'Peran x Komunikasi', 'Kejelasan peran mengurangi rapat yang tidak perlu. Orang bekerja lebih tenang bila tahu apa yang diharapkan darinya.',
          'Dua Orang Mengira Orang Lain yang Memesan (ilustrasi)', 'Dalam proyek pembukaan stan, pemesanan spanduk "diurus tim". Hari H spanduk belum ada karena masing-masing mengira orang lain yang memesan. Setelah itu ia menulis satu nama per tugas.',
          'Satu tugas, satu nama penanggung jawab.',
          ['Tambahkan kolom penanggung jawab pada daftar tugasmu.', 'Jadwalkan pertemuan mingguan 15 menit dengan tiga pertanyaan.', 'Simpan keputusan di satu catatan bersama.'],
          {
            title: 'Dilema Tugas Tanpa Pemilik', context: 'Tugas "pesan spanduk" ada di daftar dengan keterangan "tim".',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menunjuk satu penanggung jawab dengan tenggat, dan memberi tahu siapa yang perlu memberi masukan.', 'Tugas jelas dan terpantau.', 'Satu pemilik menghindari saling mengandalkan.'],
              ['Membiarkan "tim" memutuskan sendiri.', 'Tugas bisa tidak dikerjakan.', 'Tanggung jawab bersama sering menjadi tanpa pemilik.'],
              ['Mengerjakannya sendiri semua.', 'Kamu kewalahan dan tim tidak berkembang.', 'Pendelegasian tetap perlu.'],
            ],
          },
          [
            ['Setiap tugas sebaiknya punya...', ['Banyak penanggung jawab', 'Satu penanggung jawab', 'Tidak ada', 'Penanggung jawab acak'], 1, 'Kejelasan memudahkan akuntabilitas.'],
            ['Tiga pertanyaan pertemuan mingguan mencakup...', ['Selesai, rencana, hambatan', 'Gaji, libur, kantor', 'Cuaca, makan, musik', 'Warna, font, logo'], 0, 'Itu ringkasan status yang praktis.'],
          ],
        ),
      ],
    },
    {
      title: 'Memantau dan Menutup',
      lessons: [
        lesson(
          'mp-7-pantau', 'Memantau Kemajuan: Ukur yang Selesai, Bukan Perasaan', 'Menengah', '7 min',
          'Status "hampir selesai" sering menyesatkan. Hitung tugas yang benar-benar selesai terhadap rencana, dan bereaksi ketika kamu mulai tertinggal.',
          'Kemajuan terhadap Rencana',
          'Seperti navigasi di perjalanan: kamu membandingkan posisi sebenarnya dengan rute dan jam yang direncanakan, lalu menyesuaikan.',
          'Ukur kemajuan dengan hasil yang selesai, bukan persentase perasaan ("80% selesai" yang bertahan berminggu-minggu). Contoh ilustrasi: proyek 20 tugas dalam 20 hari. Pada hari ke-10 seharusnya sekitar 50% tugas selesai, tetapi baru 8 dari 20 = 40%. Rasio kemajuan = 40% / 50% = 0,8, artinya tertinggal 20% dari rencana. Prinsip serupa dipakai dalam metode nilai yang diperoleh (earned value) dalam manajemen proyek, dalam bentuk lebih lengkap. Gunakan status sederhana hijau, kuning, merah dengan aturan jelas (misalnya kuning bila tertinggal lebih dari 10%), dan laporkan yang merah lebih awal beserta rencana pemulihan. Pilihan pemulihan: tambah waktu, tambah orang (tidak selalu mempercepat), kurangi ruang lingkup, atau turunkan mutu yang disepakati.',
          'Pemantauan x Kejujuran', 'Melaporkan keterlambatan lebih awal membuka lebih banyak pilihan. Menunggu sampai tenggat membuat satu-satunya pilihan adalah mengorbankan sesuatu.',
          'Hari Kesepuluh yang Jujur (ilustrasi)', 'Pada hari ke-10, pemilik melihat baru 8 dari 20 tugas selesai. Ia memangkas dua tugas tambahan dan memindahkan satu orang ke tugas kritis, sehingga proyek tetap selesai dekat rencana.',
          'Bandingkan yang selesai dengan rencana dan laporkan lebih awal.',
          ['Buat kolom status tugas: belum, sedang, selesai.', 'Hitung persentase selesai vs persentase waktu terpakai tiap minggu.', 'Tetapkan aturan kuning dan merah.'],
          {
            title: 'Dilema Laporan Optimis', context: 'Pada hari ke-10, 40% tugas selesai padahal rencana 50%, dan atasanmu bertanya apakah semuanya baik-baik saja.',
            dilemma: 'Apa jawabanmu?',
            choices: [
              ['Melaporkan jujur bahwa tertinggal sekitar 10 poin persentase dan mengusulkan rencana pemulihan beserta pilihannya.', 'Atasan bisa membantu memutuskan lebih awal.', 'Kabar buruk lebih murah ditangani lebih awal.'],
              ['Mengatakan semuanya aman dan berharap mengejar.', 'Keterlambatan terungkap menjelang tenggat.', 'Menunda kabar mempersempit pilihan.'],
              ['Menambah orang tanpa analisis.', 'Belum tentu mempercepat dan bisa menambah koordinasi.', 'Penambahan orang perlu dipertimbangkan.'],
            ],
          },
          [
            ['Kemajuan sebaiknya diukur dengan...', ['Perasaan', 'Hasil yang benar-benar selesai terhadap rencana', 'Jumlah rapat', 'Lamanya bekerja'], 1, 'Hasil selesai bersifat objektif.'],
            ['40% selesai dibanding rencana 50% menghasilkan rasio...', ['0,5', '0,8', '1,0', '1,25'], 1, '40 / 50 = 0,8.'],
          ],
        ),
        lesson(
          'mp-8-tutup', 'Perubahan Lingkup dan Menutup Proyek dengan Pelajaran', 'Mahir', '7 min',
          'Permintaan tambahan yang diterima tanpa dihitung membuat proyek membengkak diam-diam. Nilai dampaknya, putuskan sadar, dan di akhir catat apa yang dipelajari.',
          'Pengendalian Perubahan dan Tinjauan Akhir',
          'Seperti menambah pesanan saat makanan sudah dimasak: bisa, tetapi dapur harus tahu bahwa waktu dan biaya ikut bertambah.',
          'Pertambahan ruang lingkup tanpa penyesuaian waktu dan biaya sering disebut scope creep. Langkah: catat setiap permintaan perubahan, nilai dampaknya pada waktu, biaya, dan mutu, lalu putuskan terima, tolak, atau tunda dengan persetujuan pemilik proyek. Contoh ilustrasi: proyek 20 hari, permintaan tambahan membutuhkan 3 hari kerja = tambahan 15%; bila tenggat tetap, sesuatu lain harus dikurangi. Di akhir proyek lakukan tinjauan singkat: apa yang berjalan baik, apa yang tidak, dan apa yang akan diubah lain kali, dengan fokus pada proses, bukan menyalahkan orang. Simpan perkiraan versus realisasi waktu dan biaya sebagai dasar estimasi proyek berikutnya. Rayakan keberhasilan tim; itu menjaga semangat.',
          'Penutupan x Pembelajaran', 'Organisasi yang tidak mencatat pelajaran mengulangi kesalahan yang sama. Tinjauan akhir yang aman dari menyalahkan membuat orang berani jujur.',
          'Tambahan "Sedikit Saja" (ilustrasi)', 'Seorang klien meminta tambahan fitur kecil berkali-kali pada proyek situs toko. Setelah menghitung dampak, pembuat situs menunjukkan bahwa total tambahan menambah sekitar 15% waktu, dan mereka sepakat memecahnya menjadi tahap dua.',
          'Hitung dampak setiap perubahan dan simpan pelajaran di akhir.',
          ['Buat daftar permintaan perubahan dengan kolom dampak waktu dan biaya.', 'Putuskan terima, tolak, atau tunda setiap permintaan.', 'Jadwalkan tinjauan akhir 30 menit setelah proyek selesai.'],
          {
            title: 'Dilema Permintaan Tambahan', context: 'Di tengah proyek, atasan meminta fitur baru yang kamu perkirakan butuh 3 hari, sedangkan tenggat tidak berubah.',
            dilemma: 'Apa tanggapanmu?',
            choices: [
              ['Menjelaskan dampaknya pada waktu dan biaya, menawarkan pilihan (tambah waktu, kurangi ruang lingkup lain, atau tunda ke tahap berikutnya), dan meminta keputusan.', 'Keputusan diambil dengan informasi lengkap.', 'Pengendalian perubahan menjaga proyek tetap terkendali.'],
              ['Menerima tanpa komentar dan lembur.', 'Mutu atau jadwal bisa terganggu.', 'Dampak yang tidak terlihat tetap menjadi biaya.'],
              ['Menolak mentah-mentah.', 'Hubungan memburuk.', 'Menjelaskan pilihan lebih konstruktif.'],
            ],
          },
          [
            ['Scope creep adalah...', ['Penyusutan biaya', 'Penambahan lingkup tanpa penyesuaian waktu dan biaya', 'Percepatan jadwal', 'Pengurangan tim'], 1, 'Pertambahan diam-diam membengkakkan proyek.'],
            ['Tinjauan akhir sebaiknya fokus pada...', ['Mencari kambing hitam', 'Proses dan pelajaran', 'Menghapus catatan', 'Menunda laporan'], 1, 'Belajar dari proses meningkatkan proyek berikutnya.'],
          ],
        ),
      ],
    },
  ],
});
