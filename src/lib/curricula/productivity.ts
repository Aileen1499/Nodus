import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum tentang mengelola waktu dan fokus, bukan nasihat medis, psikologis, atau ketenagakerjaan. Angka
// (nilai per jam, biaya, jam) adalah ilustrasi hitung. Bagian tentang istirahat dan kelelahan kerja bersifat
// umum; bila ada gejala yang mengganggu, sarankan berkonsultasi dengan tenaga kesehatan. Kerangka dikutip dengan
// penulis dan tahunnya, tanpa klaim afiliasi. Aturan ketenagakerjaan (jam kerja, upah, lembur) tidak dirinci.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Psikologi']);

export const PRODUCTIVITY_CURRICULUM = buildPath({
  id: 'curriculum-produktivitas-pemilik',
  topic: 'Produktivitas Pemilik Usaha: Waktu, Fokus, dan Delegasi',
  description:
    'Delapan pelajaran agar waktu pemilik usaha dipakai untuk hal yang paling bernilai: menghitung nilai jam kerja, memilih prioritas, melindungi fokus, menjaga energi, mendelegasikan dengan benar, membangun sistem, mengelola rapat, dan menyusun tinjauan mingguan yang mencegah kelelahan. Dengan contoh hitung ilustrasi.',
  stages: [
    {
      title: 'Memilih Apa yang Dikerjakan',
      lessons: [
        lesson(
          'pd-1-nilaiwaktu', 'Nilai Jam Kerjamu: Waktu sebagai Aset Terbatas', 'Pemula', '6 min',
          'Waktu pemilik usaha adalah sumber daya terbatas. Menghitung perkiraan nilai satu jam kerjamu membantu memutuskan tugas mana yang layak kamu kerjakan sendiri dan mana yang sebaiknya dialihkan.',
          'Nilai per Jam',
          'Waktu seperti anggaran harian: tiap jam yang dibelanjakan pada pekerjaan bernilai rendah adalah jam yang tidak tersedia untuk pekerjaan bernilai tinggi.',
          'Perkirakan nilai per jam dengan membagi penghasilan atau laba yang kamu targetkan dengan jam kerja produktif. Contoh ilustrasi: target Rp 12 juta per bulan dibagi 160 jam = Rp 75.000 per jam. Tugas yang bisa dikerjakan orang lain dengan biaya jauh di bawah itu, misalnya Rp 30.000 per jam, layak dipertimbangkan untuk dialihkan, dengan syarat waktu yang terbebas benar-benar kamu pakai untuk pekerjaan bernilai lebih tinggi seperti menjual atau menyusun strategi. Angka ini perkiraan kasar, bukan upah, dan tidak berlaku bila tidak ada pekerjaan bernilai tinggi yang menunggu. Ini juga biaya peluang: waktu yang dipakai untuk satu hal tidak bisa dipakai untuk hal lain.',
          'Waktu x Biaya Peluang', 'Orang cenderung menganggap waktunya gratis karena tidak terlihat di pembukuan. Menghitungnya membuat pengorbanan menjadi tampak.',
          'Mengepak Sendiri (ilustrasi)', 'Pemilik toko daring mengepak pesanan sendiri empat jam tiap hari. Setelah menghitung nilai jamnya, ia menyadari waktunya lebih bernilai untuk mencari pelanggan baru dan menyerahkan pengepakan kepada pegawai paruh waktu.',
          'Hitung nilai jammu sebelum memutuskan apa yang dikerjakan sendiri.',
          ['Hitung nilai per jam dari targetmu dan jam produktifmu.', 'Daftar lima tugas rutin dan perkirakan biaya bila dikerjakan orang lain.', 'Tandai tugas yang layak dialihkan.'],
          {
            title: 'Dilema Kerjakan Sendiri', context: 'Kamu menghabiskan banyak jam untuk tugas administratif yang bisa dikerjakan orang lain dengan biaya jauh lebih rendah dari nilai jammu.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Mengalihkan tugas itu dan memakai waktu yang terbebas untuk pekerjaan bernilai lebih tinggi.', 'Kamu memperbesar hasil per jam.', 'Mengalihkan masuk akal bila waktu bebasnya produktif.'],
              ['Mengerjakan semuanya sendiri agar hemat.', 'Kamu mengorbankan pekerjaan yang lebih bernilai.', 'Hemat uang bisa memboroskan waktu berharga.'],
              ['Mengalihkan lalu tidak memakai waktunya untuk apa pun yang berarti.', 'Biaya bertambah tanpa manfaat.', 'Manfaat hanya muncul bila waktunya dipakai dengan baik.'],
            ],
          },
          [
            ['Target Rp 12 juta per bulan dengan 160 jam produktif memberi nilai sekitar...', ['Rp 7.500 per jam', 'Rp 75.000 per jam', 'Rp 750.000 per jam', 'Rp 12.000 per jam'], 1, '12.000.000 / 160 = Rp 75.000.'],
            ['Mengalihkan tugas hanya masuk akal bila...', ['Selalu', 'Waktu yang terbebas dipakai untuk pekerjaan bernilai lebih tinggi', 'Tidak pernah', 'Biayanya nol'], 1, 'Tanpa pemakaian produktif, tidak ada manfaat.'],
          ],
        ),
        lesson(
          'pd-2-prioritas', 'Prioritas: Penting vs Mendesak dan Prinsip 80/20', 'Pemula', '7 min',
          'Tidak semua yang mendesak itu penting. Pisahkan pekerjaan menurut kepentingan dan urgensi, dan cari sedikit tindakan yang menghasilkan sebagian besar hasil.',
          'Matriks Prioritas dan Pareto',
          'Seperti memadamkan api versus mencegah kebakaran: tanpa pencegahan, hari-harimu habis memadamkan api yang sebenarnya bisa dicegah.',
          'Matriks empat kuadran yang dikaitkan dengan Dwight Eisenhower dan dipopulerkan oleh Stephen Covey (The 7 Habits of Highly Effective People, 1989): penting dan mendesak (kerjakan), penting tetapi tidak mendesak (jadwalkan), mendesak tetapi tidak penting (alihkan), tidak penting dan tidak mendesak (hentikan). Pekerjaan penting yang tidak mendesak, seperti menyusun sistem atau membangun hubungan pelanggan, sering terabaikan padahal menentukan jangka panjang. Prinsip Pareto, yang dikaitkan dengan Vilfredo Pareto dan dipopulerkan Joseph Juran, menyatakan sebagian kecil sebab sering memberi sebagian besar hasil; angka 80/20 adalah patokan kasar, bukan hukum pasti. Praktik: tiap pagi pilih satu sampai tiga hal yang paling berpengaruh.',
          'Prioritas x Reaksi', 'Pesan masuk yang berbunyi terasa mendesak, padahal belum tentu penting. Memilih sengaja berbeda dari bereaksi.',
          'Tiga Hal Hari Ini (ilustrasi)', 'Pemilik katering menulis tiga hal terpenting tiap pagi: menagih piutang, menghubungi dua calon pelanggan, dan memperbarui menu. Hal lain dikerjakan setelahnya bila waktu ada, dan pendapatannya menjadi lebih stabil.',
          'Pilih satu sampai tiga hal paling berpengaruh tiap pagi.',
          ['Tulis semua tugas minggu ini dan masukkan ke empat kuadran.', 'Pilih tiga tugas penting yang paling sering tertunda.', 'Jadwalkan blok waktu khusus untuk tugas penting yang tidak mendesak.'],
          {
            title: 'Dilema Pesan Mendesak', context: 'Sepanjang hari kamu menjawab pesan yang terasa mendesak sehingga tugas penting tidak tersentuh.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menjadwalkan blok untuk tugas penting dan menjawab pesan pada jam tertentu.', 'Kamu mengerjakan yang paling berpengaruh.', 'Mengatur kapan merespons menjaga fokus.'],
              ['Terus menjawab semua pesan seketika.', 'Hari habis untuk hal reaktif.', 'Mendesak belum tentu penting.'],
              ['Mengabaikan semua pesan seharian.', 'Kamu bisa melewatkan hal yang benar-benar mendesak.', 'Atur jadwal, jangan mengabaikan total.'],
            ],
          },
          [
            ['Tugas penting tetapi tidak mendesak sebaiknya...', ['Dihapus', 'Dijadwalkan', 'Dialihkan tanpa pertimbangan', 'Diabaikan'], 1, 'Tugas ini menentukan jangka panjang dan perlu waktu khusus.'],
            ['Angka 80/20 dalam prinsip Pareto adalah...', ['Hukum pasti', 'Patokan kasar bahwa sedikit sebab sering memberi sebagian besar hasil', 'Rumus pajak', 'Aturan hukum'], 1, 'Patokan, bukan hukum.'],
          ],
        ),
        lesson(
          'pd-3-fokus', 'Melindungi Fokus: Kerja Mendalam dan Blok Waktu', 'Menengah', '7 min',
          'Pekerjaan yang paling bernilai menuntut perhatian utuh. Gangguan terus-menerus membuat pekerjaan memakan waktu lebih lama dan hasil lebih dangkal. Lindungi blok waktu untuk fokus.',
          'Kerja Mendalam',
          'Fokus seperti menyalakan arang: sekali padam karena sering ditiup angin gangguan, butuh waktu lagi untuk menyalakannya kembali.',
          'Cal Newport (Deep Work, 2016) menggambarkan kerja mendalam sebagai kegiatan yang menuntut konsentrasi tanpa gangguan dan menghasilkan nilai tinggi, dan menganjurkan blok waktu khusus. Penelitian tentang gangguan di tempat kerja, antara lain oleh Gloria Mark dan kolega, menunjukkan beralih tugas dan terputus-putus menurunkan kinerja dan menambah beban; angka waktu pemulihannya bervariasi antar penelitian. Praktik: jadwalkan satu sampai dua blok fokus tiap hari, matikan notifikasi yang tidak perlu, tetapkan jam untuk memeriksa pesan, dan beri tahu orang lain jam fokusmu. Bagi pemilik usaha yang harus melayani pelanggan, atur giliran supaya tetap ada waktu fokus.',
          'Fokus x Lingkungan', 'Fokus lebih mudah dijaga lewat lingkungan dan aturan, bukan tekad semata. Mengatur ponsel dan pemberitahuan lebih efektif daripada berjanji untuk tidak tergoda.',
          'Dua Jam Tanpa Notifikasi (ilustrasi)', 'Seorang pemilik jasa desain menetapkan pukul 9 sampai 11 sebagai jam fokus tanpa pesan. Pekerjaan inti selesai lebih cepat, dan ia memeriksa pesan pelanggan pada pukul 11 dan 15.',
          'Jadwalkan jam fokus dan jam pesan secara terpisah.',
          ['Tetapkan satu blok fokus tiap hari dan beri tahu timmu.', 'Matikan notifikasi yang tidak penting.', 'Tentukan dua jam khusus memeriksa pesan.'],
          {
            title: 'Dilema Selalu Siaga', context: 'Kamu merasa harus selalu siaga membalas pelanggan sehingga tidak pernah punya waktu fokus.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menetapkan jam balas yang jelas, memberi tahu pelanggan, dan menyisihkan blok fokus tiap hari.', 'Kamu tetap responsif tanpa kehilangan fokus.', 'Harapan yang diatur membuat semua pihak nyaman.'],
              ['Tetap siaga sepanjang hari.', 'Pekerjaan inti terganggu terus.', 'Selalu siaga membuat kerja dangkal.'],
              ['Mematikan semua komunikasi.', 'Pelanggan merasa diabaikan.', 'Komunikasi tetap diperlukan.'],
            ],
          },
          [
            ['Kerja mendalam adalah...', ['Kerja lembur', 'Kegiatan yang menuntut konsentrasi tanpa gangguan', 'Rapat panjang', 'Membalas pesan'], 1, 'Newport menggambarkan konsentrasi tanpa gangguan untuk pekerjaan bernilai tinggi.'],
            ['Cara menjaga fokus yang efektif adalah...', ['Mengandalkan tekad semata', 'Mengatur lingkungan dan jadwal', 'Menambah notifikasi', 'Bekerja tanpa jeda'], 1, 'Aturan dan lingkungan membantu lebih dari tekad.'],
          ],
        ),
      ],
    },
    {
      title: 'Energi, Delegasi, dan Sistem',
      lessons: [
        lesson(
          'pd-4-energi', 'Energi dan Pemulihan: Kinerja Bukan Soal Jam Saja', 'Pemula', '6 min',
          'Jam kerja panjang tidak selalu berarti hasil lebih banyak. Istirahat, tidur, gerak, dan jeda ikut menentukan kualitas keputusan dan kerja.',
          'Manajemen Energi',
          'Tubuh dan pikiran seperti baterai ponsel: dipakai terus tanpa diisi ulang membuat kinerja menurun dan keputusan makin ceroboh.',
          'Tony Schwartz dan Jim Loehr (The Power of Full Engagement, 2003) mengajukan bahwa mengelola energi, bukan hanya waktu, menentukan kinerja. Praktik umum yang mendukung konsentrasi antara lain tidur cukup, jeda singkat di sela kerja, bergerak teratur, dan makan teratur. Kebutuhan tiap orang berbeda, dan ini informasi umum, bukan saran medis; bila kamu mengalami masalah tidur, kelelahan terus-menerus, atau gangguan suasana hati yang berlangsung lama, konsultasikan dengan tenaga kesehatan. Rencanakan pekerjaan yang paling menuntut pada waktu energimu tertinggi, dan pekerjaan ringan di waktu lainnya.',
          'Energi x Keputusan', 'Keputusan penting yang diambil saat sangat lelah cenderung lebih buruk. Menjadwalkan keputusan besar di waktu segar adalah investasi yang murah.',
          'Keputusan Pukul Sebelas Malam (ilustrasi)', 'Seorang pemilik usaha biasa memutuskan harga dan kontrak larut malam, lalu sering menyesal. Setelah memindahkannya ke pagi hari, ia merasa keputusannya lebih matang.',
          'Pindahkan keputusan penting ke waktu energimu terbaik.',
          ['Catat kapan energimu tertinggi dan terendah selama seminggu.', 'Jadwalkan pekerjaan terberat di waktu energi tertinggi.', 'Tetapkan jeda singkat di sela jam kerja.'],
          {
            title: 'Dilema Lembur Terus', context: 'Kamu bekerja sampai larut tiap malam dan merasa makin lambat dan mudah salah.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Mengatur jam kerja yang lebih realistis, menyisihkan waktu istirahat, dan memindahkan pekerjaan berat ke waktu segar.', 'Kualitas kerja membaik.', 'Pemulihan menunjang kinerja.'],
              ['Menambah jam lembur lagi.', 'Kelelahan dan kesalahan bertambah.', 'Lebih banyak jam tidak selalu lebih banyak hasil.'],
              ['Mengabaikan kelelahan.', 'Masalah bisa memburuk.', 'Tanda kelelahan perlu diperhatikan.'],
            ],
          },
          [
            ['Kinerja yang baik bergantung pada...', ['Hanya jumlah jam', 'Pengelolaan waktu dan energi', 'Hanya semangat', 'Hanya alat'], 1, 'Energi dan pemulihan ikut menentukan hasil.'],
            ['Bila mengalami kelelahan atau gangguan tidur yang berlangsung lama, sebaiknya...', ['Mengabaikan', 'Berkonsultasi dengan tenaga kesehatan', 'Menambah jam kerja', 'Menunda selamanya'], 1, 'Ini informasi umum dan bukan pengganti saran medis.'],
          ],
        ),
        lesson(
          'pd-5-delegasi', 'Delegasi yang Berhasil: Apa, Siapa, dan Bagaimana', 'Menengah', '8 min',
          'Mendelegasikan bukan melempar tugas, melainkan memberi hasil yang jelas, wewenang, dan cara memeriksa. Delegasi yang baik membebaskan waktumu dan mengembangkan timmu.',
          'Delegasi Terstruktur',
          'Delegasi seperti menyerahkan kemudi sebagian: kamu perlu menjelaskan tujuan, rute, dan batas, bukan hanya berkata "tolong bawa".',
          'Langkah: tentukan hasil yang diinginkan (bukan sekadar tugas), standar mutu, tenggat, wewenang yang diberikan, dan titik pemeriksaan. Pilih orang yang sesuai dan latih dengan contoh. Atul Gawande (The Checklist Manifesto, 2009) memperlihatkan bahwa daftar periksa sederhana mengurangi kesalahan pada pekerjaan berulang; buat daftar periksa untuk tugas yang kamu delegasikan. Contoh ilustrasi: tugas lima jam per minggu yang kamu nilai Rp 75.000 per jam (Rp 375 ribu) dapat dikerjakan staf dengan biaya Rp 30.000 per jam (Rp 150 ribu). Selisih Rp 225 ribu per minggu atau sekitar Rp 11,7 juta setahun, dengan syarat waktu yang terbebas menghasilkan nilai nyata. Terima bahwa hasil awal mungkin tidak sempurna dan beri umpan balik. Hindari mengambil kembali tugas begitu ada kesalahan kecil.',
          'Delegasi x Kepercayaan', 'Orang yang dipercaya dengan hasil yang jelas biasanya berkembang. Kontrol berlebihan membuat tim bergantung dan kamu kewalahan.',
          'Dari Kewalahan ke Terlatih (ilustrasi)', 'Pemilik kedai menulis daftar periksa penutupan toko dan melatih dua pegawai. Dalam sebulan, ia tidak perlu lagi menutup toko sendiri tiap malam dan memakai waktunya untuk mengembangkan menu.',
          'Delegasikan hasil dengan standar dan daftar periksa.',
          ['Pilih satu tugas rutin untuk didelegasikan dan tulis hasil serta standarnya.', 'Buat daftar periksa tugas itu.', 'Tetapkan titik pemeriksaan dan waktu umpan balik.'],
          {
            title: 'Dilema Hasil Kurang Sempurna', context: 'Pegawai yang kamu beri tugas membuat kesalahan kecil, dan kamu tergoda mengambil alih lagi.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Memberi umpan balik spesifik, memperjelas standar dan daftar periksa, lalu membiarkannya mencoba lagi.', 'Pegawai belajar dan kamu terbebas dari tugas itu.', 'Kesalahan awal wajar bila ada pembelajaran.'],
              ['Mengambil alih lagi tugas itu.', 'Kamu tetap kewalahan.', 'Delegasi tidak pernah berhasil bila diambil kembali.'],
              ['Membiarkan tanpa umpan balik.', 'Kesalahan terulang.', 'Delegasi butuh umpan balik.'],
            ],
          },
          [
            ['Delegasi yang baik memberikan...', ['Tugas tanpa penjelasan', 'Hasil yang jelas, standar, wewenang, dan titik pemeriksaan', 'Hanya perintah lisan', 'Tanpa batas'], 1, 'Kejelasan membuat delegasi berhasil.'],
            ['Tugas 5 jam per minggu bernilai Rp 75.000 per jam versus Rp 30.000 per jam bila didelegasikan. Selisih per minggu...', ['Rp 125 ribu', 'Rp 225 ribu', 'Rp 375 ribu', 'Rp 150 ribu'], 1, '375 ribu - 150 ribu = Rp 225 ribu.'],
          ],
        ),
        lesson(
          'pd-6-sistem', 'Sistem dan Otomasi: Kerjakan Sekali, Pakai Berkali-kali', 'Menengah', '7 min',
          'Pekerjaan berulang layak dibuatkan prosedur, templat, atau otomasi. Sedikit waktu di awal menghemat banyak waktu kemudian, asalkan perhitungannya masuk akal.',
          'SOP dan Otomasi',
          'Membuat sistem seperti membuat resep tertulis: sekali dituliskan, siapa pun bisa memasak dengan hasil serupa, dan kamu tidak perlu mengingat semuanya sendiri.',
          'Mulai dari tugas yang paling sering berulang dan paling memakan waktu. Tuliskan langkahnya (SOP), buat templat (balasan pelanggan, faktur, penawaran), dan pertimbangkan alat yang mengotomatiskan sebagian. Contoh ilustrasi: tugas 2 jam per minggu x 52 minggu = 104 jam setahun; pada Rp 75.000 per jam, bernilai sekitar Rp 7,8 juta. Bila otomasinya berbiaya sekitar Rp 2,4 juta per tahun, hematnya sekitar Rp 5,4 juta, dengan syarat waktu itu benar-benar terpakai untuk hal bernilai. Hati-hati pada otomasi yang rumit untuk tugas yang jarang terjadi; kadang cara manual sederhana lebih murah. Perhatikan keamanan data pelanggan saat memakai alat daring.',
          'Sistem x Konsistensi', 'Sistem membuat mutu tidak bergantung pada ingatan atau suasana hati satu orang, dan memudahkan pertumbuhan.',
          'Balasan yang Sudah Siap (ilustrasi)', 'Pemilik toko menyiapkan templat jawaban untuk sepuluh pertanyaan pelanggan yang paling sering muncul. Waktu membalas turun drastis, dan jawaban menjadi lebih konsisten.',
          'Dokumentasikan dan otomatiskan tugas yang paling sering berulang.',
          ['Catat tiga tugas berulang dan jam yang dipakai per minggu.', 'Tulis SOP singkat untuk satu tugas.', 'Hitung biaya dan hemat bila ada alat otomasi.'],
          {
            title: 'Dilema Otomasi Mahal', context: 'Kamu tergoda membeli alat otomasi mahal untuk tugas yang hanya memakan setengah jam per bulan.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menghitung hemat dibanding biayanya, dan memilih otomasi hanya untuk tugas yang sering dan memakan waktu.', 'Kamu berinvestasi pada yang berdampak.', 'Perhitungan mencegah pemborosan.'],
              ['Membeli karena alat itu canggih.', 'Biaya melebihi manfaat.', 'Canggih belum tentu berguna.'],
              ['Tidak pernah membuat sistem.', 'Pekerjaan berulang memakan waktu terus.', 'Sistem sederhana pun membantu.'],
            ],
          },
          [
            ['Tugas 2 jam per minggu selama 52 minggu bernilai Rp 75.000 per jam adalah sekitar...', ['Rp 780 ribu', 'Rp 7,8 juta', 'Rp 78 juta', 'Rp 2,4 juta'], 1, '104 jam x 75.000 = Rp 7,8 juta.'],
            ['Tugas yang paling layak diotomatiskan adalah yang...', ['Jarang dan singkat', 'Sering berulang dan memakan waktu', 'Sangat rumit dan unik', 'Tidak penting'], 1, 'Frekuensi dan durasi menentukan manfaatnya.'],
          ],
        ),
      ],
    },
    {
      title: 'Ritme dan Keberlanjutan',
      lessons: [
        lesson(
          'pd-7-rapat', 'Rapat dan Komunikasi: Biaya yang Sering Tak Terlihat', 'Menengah', '7 min',
          'Rapat memakan waktu banyak orang sekaligus. Hitung biayanya, tentukan tujuannya, dan pilih komunikasi tertulis bila bisa.',
          'Biaya Rapat',
          'Rapat seperti menyewa banyak orang selama satu jam: pastikan hasilnya sepadan dengan biaya semua jam mereka.',
          'Contoh ilustrasi: rapat satu jam dengan enam orang yang masing-masing bernilai Rp 50.000 per jam berbiaya sekitar Rp 300 ribu. Bila terjadi tiap minggu, setahun sekitar Rp 15,6 juta. Pertimbangkan: apakah ini bisa dipecahkan lewat pesan tertulis? Bila perlu rapat, tetapkan agenda dan tujuan keputusan, undang hanya yang perlu, mulai dan akhiri tepat waktu, serta catat keputusan dan penanggung jawab beserta tenggatnya. Rapat singkat berdiri dan pesan tertulis yang jelas sering cukup untuk pembaruan. Rapat tetap penting untuk keputusan sulit, konflik, dan membangun hubungan.',
          'Komunikasi x Kejelasan', 'Rapat yang berakhir tanpa keputusan atau penanggung jawab hanyalah percakapan mahal.',
          'Rapat yang Dipangkas (ilustrasi)', 'Sebuah tim mengganti rapat pembaruan mingguan satu jam dengan ringkasan tertulis dan rapat sepuluh menit untuk hal yang perlu dibahas. Waktu yang terbebas dipakai untuk pekerjaan inti.',
          'Hitung biaya rapat dan tetapkan tujuan serta keputusannya.',
          ['Hitung biaya rapat rutinmu per tahun.', 'Tulis tujuan dan keputusan yang diharapkan tiap rapat.', 'Ganti satu rapat pembaruan dengan ringkasan tertulis.'],
          {
            title: 'Dilema Rapat Rutin', context: 'Rapat mingguan satu jam sering berlarut tanpa keputusan jelas.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menetapkan agenda dan keputusan yang dicari, mengganti pembaruan dengan tertulis, dan mencatat penanggung jawab.', 'Rapat lebih singkat dan efektif.', 'Tujuan dan catatan membuat rapat bermakna.'],
              ['Mempertahankan rapat apa adanya.', 'Waktu terus terbuang.', 'Kebiasaan bukan alasan.'],
              ['Menghapus semua rapat.', 'Keputusan penting tidak terkoordinasi.', 'Rapat tetap berguna untuk keputusan sulit.'],
            ],
          },
          [
            ['Rapat 1 jam dengan 6 orang bernilai Rp 50.000 per jam berbiaya sekitar...', ['Rp 50 ribu', 'Rp 300 ribu', 'Rp 3 juta', 'Rp 30 ribu'], 1, '6 x 50.000 = Rp 300 ribu.'],
            ['Rapat yang baik memiliki...', ['Tanpa agenda', 'Tujuan keputusan, agenda, dan penanggung jawab', 'Peserta sebanyak mungkin', 'Durasi tak terbatas'], 1, 'Kejelasan membuat rapat efisien.'],
          ],
        ),
        lesson(
          'pd-8-tinjauan', 'Tinjauan Mingguan dan Batas Kerja yang Berkelanjutan', 'Menengah', '7 min',
          'Tinjauan mingguan menjaga arah dan mencegah pekerjaan menumpuk. Batas kerja yang sehat membuat usaha dan pemiliknya bertahan jangka panjang.',
          'Ritme Tinjauan',
          'Tinjauan mingguan seperti memeriksa peta di tengah perjalanan: sebentar tetapi mencegah kamu tersesat jauh.',
          'Sediakan 30 sampai 45 menit tiap minggu untuk: meninjau pencapaian dan hambatan, memeriksa metrik utama usaha, memilih tiga prioritas minggu depan, dan menjadwalkan blok fokus. Tetapkan batas kerja yang jelas, misalnya jam akhir dan hari libur, dan beri tahu orang sekitar. Kelelahan kerja diakui Organisasi Kesehatan Dunia (WHO) sebagai fenomena yang berkaitan dengan pekerjaan dalam klasifikasi penyakit ICD-11, bukan kondisi medis, dan ditandai kelelahan, jarak mental dari pekerjaan, dan menurunnya efektivitas. Ini informasi umum; bila kamu merasa sangat tertekan, cari bantuan tenaga profesional. Ukur keberhasilan juga dari keberlanjutan, bukan hanya omzet bulan ini.',
          'Ritme x Keberlanjutan', 'Usaha yang menuntut pemiliknya habis-habisan tidak bertahan lama. Ritme yang sehat adalah bagian dari rencana bisnis.',
          'Jumat Sore Tiga Puluh Menit (ilustrasi)', 'Seorang pemilik usaha meninjau minggunya tiap Jumat sore, memilih tiga prioritas, dan menutup laptop pukul lima. Setelah beberapa bulan, ia merasa lebih tenang dan targetnya lebih sering tercapai.',
          'Jadwalkan tinjauan mingguan dan tetapkan batas kerja.',
          ['Tetapkan waktu tinjauan mingguan yang tetap.', 'Tulis tiga prioritas minggu depan.', 'Tetapkan jam akhir kerja dan satu hari libur.'],
          {
            title: 'Dilema Tanpa Batas', context: 'Kamu bekerja tiap hari tanpa libur dan merasa semakin jauh dari pekerjaan dan kurang efektif.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menetapkan batas kerja dan hari libur, melakukan tinjauan mingguan, dan mencari bantuan profesional bila tekanan terasa berat.', 'Kamu menjaga keberlanjutan.', 'Pemulihan menunjang kinerja jangka panjang.'],
              ['Terus bekerja tanpa jeda.', 'Kelelahan memburuk.', 'Tanpa batas, usaha dan pemilik terkikis.'],
              ['Menutup usaha seketika.', 'Keputusan besar diambil dalam kondisi lelah.', 'Mulai dari batas dan tinjauan.'],
            ],
          },
          [
            ['Tinjauan mingguan sebaiknya mencakup...', ['Hanya omzet', 'Pencapaian, hambatan, metrik, dan tiga prioritas minggu depan', 'Daftar keluhan', 'Tidak ada'], 1, 'Tinjauan menjaga arah.'],
            ['Kelelahan kerja menurut WHO (ICD-11) adalah...', ['Penyakit menular', 'Fenomena yang berkaitan dengan pekerjaan, bukan kondisi medis', 'Kondisi pasti butuh obat', 'Hal yang tidak ada'], 1, 'WHO menggolongkannya sebagai fenomena okupasional.'],
          ],
        ),
      ],
    },
  ],
});
