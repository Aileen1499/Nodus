import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum tentang usaha sosial dan usaha berbasis komunitas. Angka adalah ilustrasi hitung. Bukan nasihat hukum,
// pajak, atau pendanaan. Bentuk badan, penggalangan dana, dan perizinan diatur ketentuan yang berlaku dan dapat berubah;
// jalur ini menyarankan konsultasi dengan advokat atau konsultan sebelum memilih bentuk dan menggalang dana.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Ekonomi']);

export const SOCIAL_ENTERPRISE_CURRICULUM = buildPath({
  id: 'curriculum-usaha-sosial-komunitas',
  topic: 'Usaha Sosial dan Komunitas: Misi yang Berkelanjutan',
  description:
    'Delapan pelajaran membangun usaha yang menyelesaikan masalah nyata sambil tetap bertahan secara finansial: memahami masalah, model pendapatan, bentuk organisasi, mengukur dampak, melibatkan komunitas, pendanaan campuran, tata kelola yang transparan, dan menjaga misi saat tumbuh.',
  stages: [
    {
      title: 'Masalah dan Model',
      lessons: [
        lesson(
          'ks-1-masalah', 'Mulai dari Masalah yang Nyata, Bukan dari Niat Baik', 'Pemula', '6 min',
          'Niat baik tidak cukup. Pahami masalah lewat percakapan dengan orang yang mengalaminya, dan pastikan solusimu memang mereka butuhkan.',
          'Memahami Masalah Komunitas',
          'Seperti dokter yang mendengar keluhan sebelum menulis resep: salah diagnosis membuat obat bagus pun tidak berguna.',
          'Langkah: (1) dengarkan orang yang mengalami masalah, tanyakan pengalaman mereka, bukan menawarkan ide; (2) cari tahu apa yang sudah mereka coba; (3) pahami penyebab, bukan hanya gejala; (4) uji solusi kecil dan lihat apakah dipakai. Hindari asumsi bahwa kamu tahu yang terbaik; solusi yang dibawa dari luar sering ditinggalkan bila tidak sesuai kebutuhan.',
          'Masalah x Empati', 'Pemahaman yang tulus mencegah membangun sesuatu yang tidak dipakai siapa pun.',
          'Sumur yang Tidak Dipakai (ilustrasi)', 'Sebuah kelompok membangun fasilitas air bersih, tetapi warga tidak memakainya karena jaraknya jauh dari rumah dan tidak ada yang merawat. Setelah berdiskusi, lokasinya dipindah dan warga membentuk jadwal perawatan.',
          'Dengarkan dulu, uji kecil, baru perbesar.',
          ['Wawancarai 5 orang yang mengalami masalah.', 'Tulis penyebab, bukan hanya gejala.', 'Uji satu solusi kecil.'],
          {
            title: 'Dilema Solusi dari Luar', context: 'Kamu punya ide bagus untuk komunitas, tetapi belum pernah bertanya kepada mereka.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mendengarkan warga, memahami penyebab, lalu menguji solusi kecil bersama mereka.', 'Solusimu sesuai kebutuhan dan lebih mungkin dipakai.', 'Pemahaman mendahului solusi.'],
              ['Langsung membangun sesuai idemu.', 'Bisa tidak dipakai dan membuang sumber daya.', 'Asumsi berisiko.'],
              ['Menunggu semua sempurna sebelum bergerak.', 'Waktu terbuang tanpa belajar.', 'Uji kecil lebih baik.'],
            ],
          },
          [
            ['Langkah awal usaha sosial yang baik adalah...', ['Membangun langsung', 'Mendengarkan orang yang mengalami masalah', 'Menebak', 'Meniru pesaing'], 1, 'Pemahaman nyata mencegah salah arah.'],
            ['Solusi dari luar yang tidak sesuai kebutuhan cenderung...', ['Dipakai terus', 'Ditinggalkan', 'Selalu berhasil', 'Gratis'], 1, 'Ketidaksesuaian membuatnya tidak bertahan.'],
          ],
        ),
        lesson(
          'ks-2-model', 'Model Pendapatan: Misi dan Margin Bisa Berjalan Bersama', 'Menengah', '7 min',
          'Usaha sosial tetap perlu pendapatan agar tidak bergantung pada belas kasihan. Rancang agar yang dibayar dan yang dibantu bisa berbeda.',
          'Pendapatan dan Subsidi Silang',
          'Seperti restoran yang sebagian porsinya dijual biasa untuk mendanai porsi gratis bagi yang membutuhkan.',
          'Pola umum: pelanggan yang mampu membayar dan pihak yang dibantu bisa sama atau berbeda. Ilustrasi subsidi silang: biaya satu paket Rp 30.000, dijual Rp 40.000 kepada yang mampu sehingga margin Rp 10.000. Untuk membiayai satu paket gratis (Rp 30.000), dibutuhkan tiga paket berbayar (3 x 10.000). Hitung dengan jujur biaya penuh, termasuk gaji dan operasi, bukan hanya bahan.',
          'Model x Keuangan', 'Usaha sosial yang tidak menghitung biaya penuh sering berhenti saat dana awal habis, dan yang dirugikan adalah penerima manfaat.',
          'Program yang Berhenti di Tengah Jalan (ilustrasi)', 'Sebuah program berjalan dengan dana awal tanpa model pendapatan. Setelah dana habis, program berhenti dan peserta kehilangan layanan. Program serupa dengan subsidi silang bertahan lebih lama.',
          'Hitung biaya penuh dan rancang pendapatan yang berulang.',
          ['Hitung biaya penuh per penerima manfaat.', 'Rancang satu sumber pendapatan berulang.', 'Hitung rasio subsidi silang.'],
          {
            title: 'Dilema Program Gratis', context: 'Kamu ingin menjalankan program sepenuhnya gratis dengan dana awal sumbangan.',
            dilemma: 'Apa pertimbanganmu?',
            choices: [
              ['Merancang sumber pendapatan berulang agar program tetap berjalan setelah dana awal habis.', 'Program lebih berkelanjutan dan penerima manfaat tidak ditinggal.', 'Keberlanjutan melindungi penerima manfaat.'],
              ['Mengandalkan sumbangan saja.', 'Program bisa berhenti mendadak.', 'Dana awal terbatas.'],
              ['Menetapkan harga tinggi untuk semua.', 'Yang paling butuh bisa tidak terjangkau.', 'Misi bisa terabaikan.'],
            ],
          },
          [
            ['Biaya paket 30.000, dijual 40.000. Margin per paket...', ['5.000', '10.000', '30.000', '40.000'], 1, '40.000 - 30.000 = 10.000.'],
            ['Untuk membiayai 1 paket gratis (30.000) dibutuhkan paket berbayar sebanyak...', ['1', '2', '3', '4'], 2, '30.000 / 10.000 = 3.'],
          ],
          'unit',
        ),
        lesson(
          'ks-3-bentuk', 'Bentuk Organisasi: Pilih yang Sesuai Tujuan dan Aturan', 'Menengah', '6 min',
          'Bentuk badan menentukan siapa memiliki, bagaimana laba atau surplus dipakai, dan apa kewajiban hukumnya. Jangan memilih sekadar ikut-ikutan.',
          'Memilih Bentuk Organisasi',
          'Seperti memilih jenis kendaraan sesuai medan: yang cocok bergantung tujuan dan jalur yang dilalui.',
          'Pertimbangan umum: siapa pemilik dan pengambil keputusan; apakah ada pembagian keuntungan; bagaimana pendanaan dan pajak diperlakukan; dan apa kewajiban pelaporannya. Pilihan yang sering dibahas di Indonesia antara lain koperasi, yayasan, perkumpulan, dan perseroan, masing-masing dengan aturan berbeda yang dapat berubah. Jalur ini sengaja tidak menjelaskan syarat dan prosedurnya. Konsultasikan dengan advokat atau notaris sebelum memilih.',
          'Bentuk x Hukum', 'Salah memilih bentuk bisa membuat tujuanmu sulit dijalankan atau menimbulkan kewajiban yang tidak kamu duga.',
          'Bentuk yang Tidak Cocok (ilustrasi)', 'Sebuah kelompok memilih bentuk tanpa memahami konsekuensinya. Belakangan mereka kesulitan memasukkan pendapatan usaha dan harus menata ulang. Ia lalu berkonsultasi dan memilih bentuk yang lebih sesuai.',
          'Tentukan tujuan dulu, lalu tanya profesional soal bentuknya.',
          ['Tulis tujuan, pemilik, dan rencana pendapatan.', 'Siapkan daftar pertanyaan untuk advokat atau notaris.', 'Bandingkan beberapa bentuk bersama ahli.'],
          {
            title: 'Dilema Memilih Bentuk', context: 'Temanmu menyarankan satu bentuk badan karena "yang paling mudah", tanpa menjelaskan alasan.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menuliskan tujuan dan rencana lalu berkonsultasi dengan advokat atau notaris sebelum memilih.', 'Pilihanmu sesuai tujuan dan aturan.', 'Bentuk mengikuti tujuan.'],
              ['Memilih sesuai saran teman tanpa mengecek.', 'Bentuknya mungkin tidak cocok.', 'Saran umum belum tentu pas.'],
              ['Menjalankan tanpa bentuk apa pun.', 'Kewajiban dan tanggung jawab tidak jelas.', 'Kejelasan penting.'],
            ],
          },
          [
            ['Bentuk organisasi sebaiknya dipilih...', ['Asal ikut', 'Sesuai tujuan dan setelah konsultasi profesional', 'Secara acak', 'Tanpa aturan'], 1, 'Aturan dan tujuan menentukan.'],
            ['Jalur ini untuk bentuk badan...', ['Memberi nasihat hukum rinci', 'Mengajak bertanya ke profesional', 'Menentukan pilihan pasti', 'Menggantikan notaris'], 1, 'Aturan dapat berubah dan butuh ahli.'],
          ],
        ),
      ],
    },
    {
      title: 'Dampak dan Komunitas',
      lessons: [
        lesson(
          'ks-4-dampak', 'Mengukur Dampak: Dari Aktivitas ke Perubahan Nyata', 'Menengah', '6 min',
          'Bedakan aktivitas, keluaran, dan hasil. Jumlah orang yang hadir bukan berarti hidup mereka berubah.',
          'Keluaran dan Hasil',
          'Seperti kursus menyetir: jumlah peserta hadir adalah keluaran, tetapi berapa yang benar-benar bisa menyetir adalah hasil.',
          'Aktivitas: kegiatan yang kamu lakukan. Keluaran: hasil langsung yang bisa dihitung. Hasil: perubahan nyata pada orang atau komunitas. Ilustrasi: 200 peserta pelatihan adalah keluaran; 60 di antaranya memulai usaha dalam 6 bulan berarti 60/200 = 30% sebagai hasil. Pilih beberapa indikator sederhana, ukur sebelum dan sesudah, dan jujur melaporkan yang tidak berhasil. Hati-hati mengklaim dampak: perubahan bisa punya banyak penyebab.',
          'Dampak x Kejujuran', 'Laporan dampak yang jujur membangun kepercayaan pendukung. Klaim berlebihan merusaknya.',
          'Peserta Banyak, Perubahan Sedikit (ilustrasi)', 'Sebuah program bangga dengan jumlah peserta. Setelah menanyakan hasil enam bulan kemudian, hanya sebagian kecil menerapkan ilmunya. Program lalu memperbaiki pendampingan lanjutan.',
          'Ukur perubahan nyata, bukan hanya jumlah kegiatan.',
          ['Tulis tiga indikator hasil.', 'Ukur kondisi awal.', 'Laporkan hasil, termasuk yang kurang baik.'],
          {
            title: 'Dilema Laporan Dampak', context: 'Hasil programmu lebih kecil dari harapan, dan donor menunggu laporan.',
            dilemma: 'Bagaimana kamu melaporkan?',
            choices: [
              ['Melaporkan apa adanya, menjelaskan pelajaran dan rencana perbaikan.', 'Kepercayaan donor terjaga.', 'Kejujuran membangun kepercayaan.'],
              ['Melebih-lebihkan angka agar tampak berhasil.', 'Berisiko merusak kepercayaan dan menimbulkan masalah.', 'Klaim dampak harus jujur.'],
              ['Tidak melaporkan.', 'Donor kehilangan kepercayaan.', 'Transparansi diperlukan.'],
            ],
          },
          [
            ['200 peserta pelatihan adalah...', ['Hasil', 'Keluaran', 'Dampak jangka panjang', 'Biaya'], 1, 'Itu jumlah yang bisa dihitung langsung.'],
            ['60 dari 200 peserta memulai usaha. Persentasenya...', ['20%', '30%', '60%', '3%'], 1, '60/200 = 30%.'],
          ],
        ),
        lesson(
          'ks-5-libatkan', 'Melibatkan Komunitas: Bersama, Bukan untuk', 'Menengah', '6 min',
          'Komunitas bukan sekadar penerima. Libatkan sejak perancangan agar solusi sesuai, dimiliki, dan bertahan.',
          'Partisipasi Komunitas',
          'Seperti membangun rumah bersama penghuninya: mereka tahu kebutuhan sehari-hari dan akan merawatnya.',
          'Tingkat keterlibatan: diberi tahu, dimintai pendapat, diajak memutuskan, hingga ikut memimpin. Targetkan yang lebih tinggi bila memungkinkan. Praktik: rapat yang terjangkau waktunya, bahasa yang mudah dipahami, pembagian peran jelas, dan penghargaan atas kontribusi. Hormati budaya dan keputusan komunitas; jangan memaksakan.',
          'Komunitas x Kepercayaan', 'Rasa memiliki lahir dari keikutsertaan. Program yang dirasa milik bersama lebih mudah dirawat.',
          'Rapat yang Tidak Dihadiri (ilustrasi)', 'Rapat selalu diadakan saat warga bekerja sehingga yang hadir sedikit. Setelah jadwal disesuaikan dan warga diberi peran, partisipasi meningkat.',
          'Libatkan sejak awal dan sesuaikan cara dengan warga.',
          ['Petakan siapa saja pemangku kepentingan.', 'Sesuaikan jadwal dan bahasa pertemuan.', 'Berikan peran nyata kepada warga.'],
          {
            title: 'Dilema Keputusan Cepat', context: 'Kamu ingin cepat memutuskan sendiri, padahal warga belum diajak berdiskusi.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mengajak warga berdiskusi dan memutuskan bersama dengan jadwal yang mereka bisa hadiri.', 'Keputusan lebih sesuai dan dimiliki bersama.', 'Keterlibatan membangun kepemilikan.'],
              ['Memutuskan sendiri agar cepat.', 'Hasilnya bisa tidak sesuai dan ditolak.', 'Cepat belum tentu tepat.'],
              ['Menunda tanpa batas.', 'Tidak ada kemajuan.', 'Keterlibatan perlu terarah.'],
            ],
          },
          [
            ['Keterlibatan komunitas yang baik dimulai...', ['Setelah selesai', 'Sejak perancangan', 'Tidak perlu', 'Saat ada masalah'], 1, 'Libatkan sejak awal.'],
            ['Rasa memiliki komunitas membantu program...', ['Berhenti', 'Bertahan', 'Mahal', 'Rahasia'], 1, 'Yang dimiliki lebih mudah dirawat.'],
          ],
        ),
        lesson(
          'ks-6-dana', 'Pendanaan Campuran: Hibah, Penjualan, dan Donasi', 'Mahir', '6 min',
          'Sumber dana yang beragam mengurangi risiko. Bergantung pada satu sumber membuat misi mudah disetir dan rapuh.',
          'Bauran Pendanaan',
          'Seperti kursi berkaki banyak: satu kaki patah, ia tetap berdiri.',
          'Sumber umum: penjualan produk atau jasa, hibah, donasi, dan kemitraan. Ilustrasi: dana tahunan Rp 100 juta dengan Rp 60 juta dari satu hibah berarti 60% bergantung pada satu pihak. Hitung konsentrasi dan rencanakan penyebaran. Penggalangan dana dari masyarakat dan pengelolaan donasi diatur ketentuan yang berlaku; tanyakan ke advokat atau pihak berwenang sebelum menggalang dana, dan catat penggunaannya dengan jelas.',
          'Dana x Independensi', 'Pemberi dana besar bisa tanpa sengaja mengubah arah misi. Penyebaran menjaga kemandirian.',
          'Misi yang Bergeser Mengikuti Dana (ilustrasi)', 'Sebuah lembaga mulai mengubah programnya agar sesuai syarat satu pemberi dana besar. Setelah menambah pendapatan sendiri, ia lebih bebas menentukan arah.',
          'Sebarkan sumber dana dan catat penggunaannya.',
          ['Hitung persentase dana per sumber.', 'Rancang satu sumber baru.', 'Tanyakan aturan penggalangan dana ke profesional.'],
          {
            title: 'Dilema Hibah Besar', context: 'Seorang pemberi dana besar menawarkan hibah dengan syarat yang menggeser tujuan programmu.',
            dilemma: 'Apa pertimbanganmu?',
            choices: [
              ['Menimbang apakah syaratnya selaras dengan misi dan berani menolak bila tidak.', 'Misimu terjaga.', 'Dana bukan alasan menggeser misi.'],
              ['Menerima apa pun syaratnya.', 'Misi bisa bergeser.', 'Dana datang dengan konsekuensi.'],
              ['Menolak semua hibah.', 'Kamu bisa kehilangan dukungan yang sejalan.', 'Nilai tiap tawaran.'],
            ],
          },
          [
            ['Dana 100 juta dengan 60 juta dari satu hibah berarti ketergantungan...', ['6%', '40%', '60%', '160%'], 2, '60/100 = 60%.'],
            ['Penggalangan dana dari masyarakat sebaiknya...', ['Tanpa catatan', 'Dicatat jelas dan mengikuti aturan', 'Dirahasiakan', 'Tanpa laporan'], 1, 'Akuntabilitas penting dan aturan berlaku.'],
          ],
        ),
      ],
    },
    {
      title: 'Tata Kelola dan Pertumbuhan',
      lessons: [
        lesson(
          'ks-7-tatakelola', 'Tata Kelola dan Transparansi: Dipercaya Karena Terbuka', 'Mahir', '6 min',
          'Kepercayaan publik dibangun dari keterbukaan: siapa mengambil keputusan, ke mana uang pergi, dan bagaimana konflik kepentingan ditangani.',
          'Transparansi dan Konflik Kepentingan',
          'Seperti dapur terbuka di restoran: orang percaya karena bisa melihat prosesnya.',
          'Praktik dasar: pemisahan uang lembaga dan pribadi; dua orang untuk persetujuan pengeluaran besar; laporan penggunaan dana yang mudah dibaca; kebijakan konflik kepentingan (misalnya pengurus tidak memutuskan kontrak untuk keluarganya sendiri); dan penanganan keluhan. Aturan pelaporan dan pajak lembaga tergantung bentuk dan kondisinya; tanyakan ke akuntan atau konsultan.',
          'Tata Kelola x Etika', 'Satu skandal penyalahgunaan dana bisa menghapus kepercayaan yang dibangun bertahun-tahun, dan juga merugikan penerima manfaat.',
          'Bendahara Sekaligus Pemegang Kontrak (ilustrasi)', 'Seorang pengurus memegang uang sekaligus menunjuk pemasok milik keluarganya. Tidak ada kecurangan, tetapi orang mulai curiga. Setelah ada aturan konflik kepentingan, kepercayaan pulih.',
          'Pisahkan peran, laporkan terbuka, tangani konflik kepentingan.',
          ['Tulis kebijakan konflik kepentingan sederhana.', 'Terapkan persetujuan dua orang untuk pengeluaran besar.', 'Terbitkan ringkasan penggunaan dana.'],
          {
            title: 'Dilema Pemasok Keluarga', context: 'Anggota pengurus ingin menunjuk usaha keluarganya sebagai pemasok program.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mengungkapkan hubungan itu, anggota tersebut tidak ikut memutuskan, dan membandingkan dengan penawaran lain.', 'Keputusan adil dan terlihat adil.', 'Konflik kepentingan perlu dikelola.'],
              ['Menunjuk begitu saja karena harganya cocok.', 'Menimbulkan kecurigaan dan risiko.', 'Keterbukaan diperlukan.'],
              ['Menyembunyikan hubungan itu.', 'Bila terbongkar, kepercayaan hancur.', 'Kejujuran melindungi.'],
            ],
          },
          [
            ['Konflik kepentingan sebaiknya...', ['Disembunyikan', 'Diungkapkan dan dikelola', 'Diabaikan', 'Dihargai'], 1, 'Keterbukaan menjaga kepercayaan.'],
            ['Pengeluaran besar sebaiknya disetujui oleh...', ['Satu orang saja', 'Lebih dari satu orang', 'Tidak perlu', 'Pihak luar tanpa catatan'], 1, 'Pemeriksaan ganda mengurangi risiko.'],
          ],
        ),
        lesson(
          'ks-8-tumbuh', 'Tumbuh Tanpa Kehilangan Misi', 'Mahir', '7 min',
          'Pertumbuhan menguji misi. Tetapkan ukuran keberhasilan yang mencakup dampak, bukan hanya pendapatan, dan sadari tanda misi mulai bergeser.',
          'Mission Drift dan Keseimbangan',
          'Seperti kapal yang bertambah muatan: perlu dicek agar arah kemudi tetap menuju tujuan semula.',
          'Tanda misi bergeser: keputusan lebih sering ditentukan oleh pendapatan daripada dampak; penerima manfaat awal mulai tersisih; kegiatan baru tidak terkait masalah semula. Cara menjaga: rumuskan misi satu kalimat, tetapkan ukuran ganda (keuangan dan dampak), tinjau tiap semester, dan libatkan perwakilan penerima manfaat. Perluasan boleh, tetapi uji kecil dan ukur dampaknya. Ilustrasi: pendapatan naik 30%, tetapi jumlah penerima manfaat kelompok sasaran turun dari 200 ke 150, yaitu turun 25%. Itu tanda perlu ditinjau.',
          'Pertumbuhan x Nilai', 'Pertumbuhan yang menghilangkan alasan berdirinya usaha adalah kegagalan yang tampak seperti keberhasilan.',
          'Melayani yang Mampu Saja (ilustrasi)', 'Sebuah usaha sosial tumbuh pesat dengan melayani pelanggan yang mampu, sementara kelompok sasaran awal makin jarang terlayani. Setelah menetapkan ukuran ganda, mereka menyeimbangkan kembali.',
          'Ukur dampak dan keuangan bersama, tinjau berkala.',
          ['Tulis misi satu kalimat.', 'Tetapkan satu ukuran dampak dan satu ukuran keuangan.', 'Jadwalkan peninjauan tiap semester.'],
          {
            title: 'Dilema Peluang Menguntungkan', context: 'Peluang baru sangat menguntungkan, tetapi menjauhkan layananmu dari kelompok sasaran awal.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menimbang kesesuaian dengan misi, mengujinya kecil, dan memastikan kelompok sasaran tetap terlayani.', 'Kamu tumbuh tanpa kehilangan tujuan.', 'Misi menjadi penuntun.'],
              ['Mengambil semua peluang menguntungkan.', 'Misi bisa bergeser tanpa terasa.', 'Laba bukan satu-satunya ukuran.'],
              ['Menolak semua pertumbuhan.', 'Dampakmu bisa terbatas.', 'Pertumbuhan bisa selaras bila diukur.'],
            ],
          },
          [
            ['Penerima manfaat turun dari 200 ke 150. Penurunannya...', ['10%', '25%', '50%', '75%'], 1, '50/200 = 25%.'],
            ['Cara menjaga misi saat tumbuh adalah...', ['Hanya mengukur pendapatan', 'Mengukur dampak dan keuangan bersama', 'Mengabaikan misi', 'Menyembunyikan data'], 1, 'Ukuran ganda menjaga arah.'],
          ],
        ),
      ],
    },
  ],
});
