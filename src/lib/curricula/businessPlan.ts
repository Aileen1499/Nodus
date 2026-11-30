import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum, bukan nasihat keuangan, pajak, atau hukum. Seluruh angka (pengunjung, harga, biaya, modal) adalah
// ilustrasi hitung dari satu contoh kedai fiktif yang dipakai berulang agar angkanya saling nyambung; bukan data
// pasar nyata dan bukan ramalan hasil usaha. Kerangka dikutip dengan penulis dan tahun, tanpa klaim afiliasi.
// Proyeksi nyata harus memakai data usahamu sendiri dan diperiksa akuntan atau penasihat berkompeten.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Keuangan']);

export const BUSINESS_PLAN_CURRICULUM = buildPath({
  id: 'curriculum-rencana-bisnis',
  topic: 'Rencana Bisnis dan Proyeksi: Dari Ide ke Angka yang Bisa Diuji',
  description:
    'Delapan pelajaran yang mengubah ide usaha menjadi rencana yang bisa diuji: satu halaman rencana, hipotesis pelanggan, ukuran pasar yang realistis, proyeksi pendapatan dari pendorongnya, biaya dan titik impas, kebutuhan modal dan arus kas, skenario dan sensitivitas, serta metrik pemantau. Satu contoh kedai fiktif dipakai di semua pelajaran supaya angkanya saling terhubung.',
  stages: [
    {
      title: 'Menguji Idenya',
      lessons: [
        lesson(
          'rb-1-satuhalaman', 'Rencana Satu Halaman: Alat Berpikir, Bukan Dokumen Tebal', 'Pemula', '6 min',
          'Rencana bisnis yang berguna memaksa kamu menjawab pertanyaan inti dengan jelas: untuk siapa, masalah apa, bagaimana menghasilkan uang, dan apa yang paling mungkin salah. Satu halaman sering cukup untuk memulai.',
          'Lean Canvas',
          'Rencana bisnis seperti peta sebelum perjalanan: bukan untuk dipajang, tetapi untuk memeriksa apakah rute dan bekalmu masuk akal, dan untuk digambar ulang saat jalannya berubah.',
          'Business Model Canvas (Alexander Osterwalder dan Yves Pigneur, 2010) meringkas model bisnis dalam sembilan blok. Ash Maurya (2012) mengadaptasinya menjadi Lean Canvas yang berfokus pada masalah, solusi, metrik, keunggulan, dan risiko. Intinya sama: ringkas, bisa direvisi, dan fokus pada asumsi yang paling berisiko. Rencana tebal yang tidak pernah diperbarui kalah berguna dari satu halaman yang kamu tinjau tiap bulan. Dokumen panjang baru diperlukan bila ada pihak yang memintanya, misalnya pemberi pinjaman; itu bisa disusun dari satu halaman ini.',
          'Rencana x Kerendahan Hati', 'Rencana yang baik mengakui bahwa sebagian besar isinya adalah dugaan. Menandai mana yang sudah terbukti dan mana yang masih asumsi adalah tanda kematangan, bukan kelemahan.',
          'Kedai di Dekat Kampus (ilustrasi)', 'Kedai fiktif yang dipakai di jalur ini: kopi dan makanan ringan di dekat permukiman padat. Pemiliknya menulis satu halaman: pelanggan sekitar, masalah mereka (tempat nongkrong murah dan cepat), harga rata-rata, biaya tetap, dan tiga hal yang paling ia khawatirkan.',
          'Mulai dari satu halaman dan tandai asumsi yang belum terbukti.',
          ['Tulis rencana satu halaman usahamu: pelanggan, masalah, solusi, pendapatan, biaya utama.', 'Beri tanda bintang pada tiga asumsi yang paling berisiko.', 'Tentukan cara menguji tiap asumsi itu minggu ini.'],
          {
            title: 'Dilema Dokumen Tebal', context: 'Temanmu menyarankan menulis rencana bisnis seratus halaman sebelum membuka usaha.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menulis rencana satu halaman, menguji asumsi terbesarnya dulu, dan memperluasnya hanya bila ada pihak yang memintanya.', 'Kamu belajar cepat dengan biaya kecil.', 'Rencana adalah alat berpikir yang diperbarui, bukan tugas selesai sekali.'],
              ['Menghabiskan berminggu-minggu menulis dokumen tebal.', 'Banyak isinya dugaan yang belum diuji.', 'Ketebalan tidak menambah kebenaran.'],
              ['Tidak merencanakan apa pun.', 'Risiko besar tak terlihat.', 'Sedikit rencana lebih baik daripada tanpa rencana.'],
            ],
          },
          [
            ['Tujuan utama rencana satu halaman adalah...', ['Menyenangkan investor', 'Memaksa kejelasan dan menemukan asumsi berisiko', 'Menggantikan akuntan', 'Menghindari pajak'], 1, 'Rencana adalah alat berpikir dan diuji.'],
            ['Lean Canvas diadaptasi dari...', ['Business Model Canvas', 'Laporan laba rugi', 'Peta jalan', 'Neraca'], 0, 'Ash Maurya mengadaptasi kanvas Osterwalder dan Pigneur.'],
          ],
        ),
        lesson(
          'rb-2-hipotesis', 'Hipotesis Pelanggan: Uji Sebelum Menghabiskan Modal', 'Pemula', '7 min',
          'Banyak usaha gagal membangun sesuatu yang tidak dibutuhkan. Anggap ide sebagai hipotesis, lalu uji dengan percakapan dan percobaan kecil sebelum berinvestasi besar.',
          'Hipotesis dan Validasi',
          'Seperti ilmuwan yang menguji dugaan dengan percobaan kecil, kamu tidak membangun pabrik sebelum tahu orang mau membeli satu sampel.',
          'Steve Blank (The Four Steps to the Epiphany, 2005) menekankan keluar gedung dan bertemu pelanggan, dan Eric Ries (The Lean Startup, 2011) mempopulerkan produk minimum yang layak (MVP) dan siklus bangun, ukur, belajar. Cara praktis: tulis hipotesis ("pekerja sekitar akan membeli kopi seharga Rp 35.000 sebagai rutinitas"), tentukan bukti yang akan meyakinkanmu (misalnya 30 orang memesan di uji coba seminggu), lalu uji. Tanyakan perilaku nyata, bukan pendapat: "kapan terakhir kamu membeli?" lebih jujur daripada "apakah kamu akan membeli?". Orang cenderung sopan dan melebih-lebihkan niat membeli.',
          'Validasi x Bias Sopan Santun', 'Teman dan keluarga cenderung mendukung. Pelanggan yang membayar adalah bukti terkuat, sedangkan pujian adalah bukti terlemah.',
          'Uji Coba Gerobak (ilustrasi)', 'Sebelum menyewa tempat, pemilik kedai berjualan dari meja kecil selama dua minggu. Ia mencatat siapa yang kembali membeli dan jam tersibuk. Hasilnya mengubah menu dan jam buka dalam rencananya.',
          'Uji lewat perilaku nyata dan pembayaran, bukan pujian.',
          ['Tulis hipotesis pelanggan dalam satu kalimat yang bisa dibuktikan salah.', 'Tentukan angka bukti yang akan membuatmu yakin atau berhenti.', 'Lakukan satu uji kecil dalam minggu ini.'],
          {
            title: 'Dilema Pujian', context: 'Semua temanmu bilang idemu hebat dan akan membeli, tetapi belum ada yang membayar.',
            dilemma: 'Bagaimana kamu menyikapinya?',
            choices: [
              ['Menguji dengan penjualan kecil kepada orang yang bukan teman dan mencatat siapa yang benar-benar membayar dan kembali.', 'Kamu mendapat bukti yang kuat.', 'Pembayaran adalah bukti, pujian bukan.'],
              ['Langsung menyewa tempat besar.', 'Modal terkunci pada dugaan.', 'Dukungan teman bukan bukti pasar.'],
              ['Menganggap pujian sebagai bukti.', 'Kamu bisa salah membaca pasar.', 'Orang sopan melebih-lebihkan niat.'],
            ],
          },
          [
            ['Bukti paling kuat bahwa orang menginginkan produkmu adalah...', ['Pujian teman', 'Pelanggan yang membayar dan kembali', 'Banyak suka di media sosial', 'Pendapat keluarga'], 1, 'Perilaku membayar mengungguli pendapat.'],
            ['MVP berarti...', ['Produk termahal', 'Versi paling sederhana yang cukup untuk menguji hipotesis', 'Produk final', 'Merek besar'], 1, 'MVP dipakai untuk belajar dengan biaya kecil.'],
          ],
        ),
        lesson(
          'rb-3-pasar', 'Ukuran Pasar yang Realistis: Hitung dari Bawah', 'Menengah', '7 min',
          'Klaim "pasarnya triliunan, kita ambil 1% saja" tidak membantu. Hitung pasar dari bawah ke atas: berapa orang yang benar-benar bisa kamu jangkau, seberapa sering mereka membeli, dan berapa harganya.',
          'Bottom-Up vs Top-Down',
          'Menghitung pasar dari atas seperti memperkirakan ikan di samudra, sedangkan dari bawah seperti menghitung ikan di kolam tempatmu benar-benar memancing.',
          'Pendekatan atas-bawah memulai dari angka besar industri lalu mengambil persentase; hasilnya mudah dilebih-lebihkan. Pendekatan bawah-atas memulai dari jumlah pelanggan yang dapat dijangkau dikali frekuensi beli dikali harga. Contoh ilustrasi kedai: dalam radius 1 km ada sekitar 6.000 orang, sekitar 25% membeli minuman di luar rutin sehingga 1.500 orang, masing-masing sekitar 6 kali sebulan dengan harga rata-rata Rp 35.000. Pasar bulanan sekitar 1.500 x 6 x Rp 35.000 = Rp 315 juta. Target pangsa 10% berarti sekitar Rp 31,5 juta sebulan. Semua angka ini asumsi yang perlu diuji lewat pengamatan lapangan dan uji coba.',
          'Pasar x Realisme', 'Angka pasar yang besar memberi rasa aman, padahal yang menentukan adalah berapa banyak yang bisa kamu raih secara nyata dengan sumber dayamu.',
          'Satu Persen yang Menyesatkan (ilustrasi)', 'Seorang pendiri menulis "pasar kopi nasional besar, kita ambil 1% saja". Saat diminta menjelaskan bagaimana menjangkau pelanggan itu, ia tidak punya jawaban. Pemilik kedai yang menghitung dari radius 1 km punya angka yang bisa ia kejar dan uji.',
          'Hitung dari pelanggan yang benar-benar bisa kamu jangkau.',
          ['Tentukan area dan kelompok pelanggan yang realistis kamu jangkau.', 'Hitung jumlah, frekuensi beli, dan harga dari pengamatan nyata.', 'Tentukan pangsa yang realistis di tahun pertama dan alasannya.'],
          {
            title: 'Dilema Angka Pasar', context: 'Calon pemodal bertanya seberapa besar pasarmu.',
            dilemma: 'Bagaimana kamu menjawab?',
            choices: [
              ['Menyajikan hitungan bawah-atas dengan asumsi yang jelas dan cara mengujinya.', 'Kamu terlihat jujur dan teliti.', 'Hitungan yang bisa diperiksa lebih dipercaya.'],
              ['Menyebut angka industri nasional dan "ambil 1%".', 'Terkesan tidak serius.', 'Persentase kecil dari angka besar tidak menjelaskan jalannya.'],
              ['Menolak menjawab.', 'Kamu kehilangan kepercayaan.', 'Keterbukaan pada asumsi diperlukan.'],
            ],
          },
          [
            ['Pasar bulanan kedai pada contoh: 1.500 orang x 6 kali x Rp 35.000 =', ['Rp 31,5 juta', 'Rp 315 juta', 'Rp 3,15 miliar', 'Rp 52,5 juta'], 1, '1.500 x 6 = 9.000 transaksi; x 35.000 = Rp 315 juta.'],
            ['Pendekatan bawah-atas dimulai dari...', ['Angka industri nasional', 'Pelanggan yang bisa dijangkau, frekuensi beli, dan harga', 'Jumlah pesaing', 'Biaya iklan'], 1, 'Berangkat dari kenyataan yang bisa diuji.'],
          ],
        ),
      ],
    },
    {
      title: 'Menghitung Angkanya',
      lessons: [
        lesson(
          'rb-4-pendapatan', 'Proyeksi Pendapatan dari Pendorongnya', 'Menengah', '7 min',
          'Pendapatan bukan satu angka yang ditebak, melainkan hasil dari beberapa pendorong: jumlah calon pembeli, tingkat konversi, nilai per transaksi, dan frekuensi. Proyeksi per pendorong lebih mudah diuji dan diperbaiki.',
          'Driver-Based Forecast',
          'Proyeksi berbasis pendorong seperti resep: kamu tahu bahan dan takarannya, jadi bila hasilnya kurang, kamu bisa melihat bahan mana yang perlu diubah.',
          'Rumus dasarnya: pendapatan = jumlah peluang x tingkat konversi x nilai per transaksi x frekuensi. Contoh ilustrasi kedai: 120 pengunjung per hari x 25% membeli = 30 transaksi per hari, x Rp 35.000 = Rp 1,05 juta per hari, x 30 hari = Rp 31,5 juta per bulan; ini sama dengan pangsa 10% pada pelajaran sebelumnya. Tiap pendorong bisa diamati dan diperbaiki: pengunjung lewat lokasi dan promosi, konversi lewat tampilan dan layanan, nilai transaksi lewat paduan produk. Mulailah dengan pertumbuhan bertahap, bukan langsung di puncak, dan catat asumsi tiap pendorong.',
          'Proyeksi x Disiplin Asumsi', 'Proyeksi yang tidak mencatat asumsinya tidak bisa dipelajari. Proyeksi yang jelas asumsinya bisa dibandingkan dengan kenyataan dan membuatmu lebih pintar tiap bulan.',
          'Mengutak-atik Satu Bahan (ilustrasi)', 'Pemilik kedai menemukan konversi hanya 15% walau pengunjung ramai. Ia memperbaiki papan menu dan menambah sampel gratis, sehingga konversi naik tanpa menambah biaya iklan.',
          'Pecah pendapatan menjadi pendorong yang bisa kamu ukur.',
          ['Tulis rumus pendapatanmu dari empat pendorong.', 'Isi angka tiap pendorong dari pengamatan nyata.', 'Pilih satu pendorong yang paling mudah diperbaiki.'],
          {
            title: 'Dilema Target Besar', context: 'Kamu ingin menuliskan target pendapatan yang tinggi di rencana agar terlihat meyakinkan.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menyusun dari pendorong yang bisa diamati dengan pertumbuhan bertahap dan asumsi tercatat.', 'Kamu punya proyeksi yang bisa diuji.', 'Angka yang bisa dijelaskan lebih berguna.'],
              ['Menulis angka besar tanpa dasar.', 'Kenyataan akan menunjukkan selisihnya.', 'Target tanpa pendorong hanyalah harapan.'],
              ['Menolak membuat proyeksi.', 'Kamu tidak tahu kapan keadaan melenceng.', 'Proyeksi sederhana tetap berguna.'],
            ],
          },
          [
            ['30 transaksi per hari x Rp 35.000 x 30 hari =', ['Rp 3,15 juta', 'Rp 31,5 juta', 'Rp 315 juta', 'Rp 10,5 juta'], 1, '30 x 35.000 = 1,05 juta per hari; x 30 = Rp 31,5 juta.'],
            ['Manfaat proyeksi berbasis pendorong adalah...', ['Angka lebih besar', 'Bisa diuji dan diperbaiki per pendorong', 'Tidak perlu asumsi', 'Menghilangkan risiko'], 1, 'Kamu tahu pendorong mana yang perlu diperbaiki.'],
          ],
        ),
        lesson(
          'rb-5-impas', 'Biaya, Margin Kontribusi, dan Titik Impas', 'Menengah', '7 min',
          'Pisahkan biaya tetap dari biaya variabel, hitung margin kontribusi, lalu cari titik impas: omzet minimum agar usaha tidak rugi. Angka ini menjadi pagar bawah rencanamu.',
          'Titik Impas',
          'Titik impas seperti garis start: sebelum melewatinya, tiap penjualan hanya menutup biaya yang sudah berjalan, dan baru setelahnya benar-benar menjadi laba.',
          'Biaya tetap tidak berubah mengikuti penjualan (sewa, gaji tetap, listrik dasar); biaya variabel berubah mengikuti penjualan (bahan, kemasan). Margin kontribusi = 1 dikurangi rasio biaya variabel. Titik impas = biaya tetap dibagi margin kontribusi. Contoh ilustrasi kedai: biaya tetap Rp 12 juta per bulan, biaya variabel 40% dari omzet sehingga margin kontribusi 60%. Titik impas = 12 / 0,6 = Rp 20 juta omzet per bulan. Pada omzet Rp 31,5 juta: kontribusi 31,5 x 0,6 = Rp 18,9 juta, dikurangi tetap Rp 12 juta, laba sebelum pajak dan gaji pemilik sekitar Rp 6,9 juta. Perhatikan: gaji pemilik dan pajak belum dihitung di sini; masukkan agar gambarannya jujur. Kalkulator titik impas di tab Alat membantu mencoba angka lain.',
          'Impas x Keberanian', 'Mengetahui titik impas mengubah kecemasan menjadi target yang konkret: berapa transaksi per hari yang harus tercapai.',
          'Berapa Cangkir Sehari (ilustrasi)', 'Dengan impas Rp 20 juta dan harga Rp 35.000, kedai perlu sekitar 572 transaksi per bulan atau 19 per hari. Pemilik menjadikan 19 sebagai target harian awal, bukan angka misterius.',
          'Terjemahkan titik impas menjadi target harian.',
          ['Daftar biaya tetap dan variabelmu.', 'Hitung margin kontribusi dan titik impas.', 'Ubah titik impas menjadi jumlah transaksi per hari.'],
          {
            title: 'Dilema Sewa Mahal', context: 'Tempat strategis menawarkan sewa jauh lebih tinggi, yang menaikkan biaya tetap.',
            dilemma: 'Bagaimana kamu menimbangnya?',
            choices: [
              ['Menghitung ulang titik impas dengan sewa baru dan menilai apakah omzet realistis di sana sanggup melewatinya.', 'Kamu memutuskan dengan angka.', 'Biaya tetap yang lebih tinggi menaikkan target penjualan minimum.'],
              ['Mengambil karena lokasinya bagus.', 'Titik impas bisa terlalu tinggi.', 'Lokasi baik tidak otomatis menutup biaya.'],
              ['Menolak tanpa menghitung.', 'Kamu bisa melewatkan peluang yang masuk akal.', 'Hitung dulu sebelum memutuskan.'],
            ],
          },
          [
            ['Biaya tetap Rp 12 juta, margin kontribusi 60%. Titik impas omzet...', ['Rp 7,2 juta', 'Rp 20 juta', 'Rp 12 juta', 'Rp 31,5 juta'], 1, '12 / 0,6 = Rp 20 juta.'],
            ['Margin kontribusi adalah...', ['Laba bersih', 'Omzet dikurangi biaya variabel, dinyatakan dalam persen', 'Biaya tetap', 'Pajak'], 1, 'Sisa tiap penjualan setelah biaya variabel, untuk menutup biaya tetap dan laba.'],
          ],
          'breakeven',
        ),
        lesson(
          'rb-6-modal', 'Kebutuhan Modal dan Arus Kas 12 Bulan', 'Menengah', '8 min',
          'Laba di atas kertas tidak sama dengan uang di tangan. Hitung modal awal, bulan-bulan awal yang defisit, dan cadangan, supaya usaha tidak kehabisan kas sebelum sempat berkembang.',
          'Proyeksi Kas dan Puncak Kebutuhan',
          'Arus kas seperti persediaan air untuk perjalanan: kamu perlu cukup air bahkan saat jalannya menanjak dan sumber belum ditemukan.',
          'Modal awal terdiri dari investasi sekali bayar (peralatan, renovasi, perizinan) dan modal kerja untuk menutup bulan-bulan sebelum usaha menghasilkan kas positif. Contoh ilustrasi kedai: investasi awal Rp 60 juta. Omzet tumbuh bertahap: bulan 1 Rp 15 juta, bulan 2 Rp 22 juta, bulan 3 Rp 31,5 juta. Dengan margin kontribusi 60% dan biaya tetap Rp 12 juta: bulan 1 = 9 - 12 = minus Rp 3 juta; bulan 2 = 13,2 - 12 = plus Rp 1,2 juta; bulan 3 = 18,9 - 12 = plus Rp 6,9 juta. Posisi kas kumulatif terendah sekitar minus Rp 63 juta pada akhir bulan 1. Tambahkan cadangan sekitar 20% untuk kejutan sehingga dana yang disiapkan sekitar Rp 76 juta. Contoh ini belum memasukkan gaji pemilik, pajak, dan cicilan; masukkan semuanya pada rencanamu. Kalkulator arus kas di tab Alat dapat membantu.',
          'Kas x Napas', 'Banyak usaha yang sebenarnya menguntungkan mati karena kehabisan kas lebih dulu. Puncak kebutuhan modal menentukan seberapa panjang napasmu.',
          'Untung tetapi Kehabisan Kas (ilustrasi)', 'Seorang pemilik menyiapkan modal sebesar investasi saja. Karena dua bulan pertama defisit, ia harus meminjam dengan bunga tinggi di tengah jalan padahal rencananya sebenarnya sehat.',
          'Hitung puncak kebutuhan kas, lalu tambahkan cadangan.',
          ['Daftar investasi awal dan biaya bulanan.', 'Buat proyeksi omzet bertahap 12 bulan.', 'Cari bulan dengan posisi kas terendah dan tambahkan cadangan.'],
          {
            title: 'Dilema Modal Pas-Pasan', context: 'Modalmu tepat sebesar biaya investasi awal, tanpa sisa untuk bulan-bulan awal.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menghitung puncak kebutuhan kas termasuk bulan awal dan cadangan, lalu menambah modal atau menunda sampai cukup.', 'Kamu terhindar dari kehabisan kas.', 'Modal kerja dan cadangan sama pentingnya dengan investasi.'],
              ['Memulai saja dan berharap cepat laris.', 'Defisit awal bisa menghentikan usaha.', 'Harapan bukan modal.'],
              ['Mengambil pinjaman cepat berbunga tinggi.', 'Beban bunga memperberat bulan awal.', 'Utang mahal di awal berisiko tinggi.'],
            ],
          },
          [
            ['Posisi kas terendah pada contoh sekitar...', ['Minus Rp 3 juta', 'Minus Rp 63 juta', 'Plus Rp 6,9 juta', 'Nol'], 1, 'Investasi Rp 60 juta ditambah defisit bulan pertama Rp 3 juta.'],
            ['Cadangan modal sebaiknya...', ['Tidak perlu', 'Disiapkan untuk kejutan di atas puncak kebutuhan', 'Dipakai untuk gaya hidup', 'Dibelanjakan di awal'], 1, 'Kejutan hampir selalu ada.'],
          ],
          'cashflow',
        ),
      ],
    },
    {
      title: 'Menguji dan Memantau',
      lessons: [
        lesson(
          'rb-7-skenario', 'Skenario dan Sensitivitas: Bagaimana Bila Meleset?', 'Mahir', '7 min',
          'Rencana yang jujur menunjukkan hasil pada skenario dasar, pesimis, dan optimis, serta asumsi mana yang paling mengguncang hasilnya. Dengan itu kamu tahu di mana harus berjaga.',
          'Analisis Sensitivitas',
          'Seperti menguji jembatan dengan beban lebih berat dari yang biasa lewat, kamu ingin tahu seberapa jauh rencanamu bisa melenceng sebelum retak.',
          'Ubah satu asumsi sekaligus dan lihat dampaknya pada laba. Contoh ilustrasi kedai: pada omzet Rp 31,5 juta laba sekitar Rp 6,9 juta. Bila penjualan turun 20% menjadi Rp 25,2 juta, kontribusi 25,2 x 0,6 = Rp 15,12 juta, dikurangi tetap Rp 12 juta, laba tinggal sekitar Rp 3,12 juta, turun sekitar 55%. Penurunan penjualan 20% memangkas laba lebih dari separuh karena biaya tetap tidak ikut turun; inilah efek pengungkit biaya tetap. Buat tiga skenario dan tentukan pemicu serta tindakan untuk skenario pesimis. Skenario bukan ramalan; ia latihan berpikir sebelum kenyataan menguji.',
          'Skenario x Kesiapan', 'Mengetahui hasil terburuk yang masih bisa dilalui membuat keputusan lebih tenang dan mencegah keputusan panik.',
          'Hujan Seminggu (ilustrasi)', 'Pemilik kedai tahu bahwa penjualan turun 20% membuat labanya tinggal separuh. Karena sudah menghitung, saat musim hujan ia mengurangi jam buka dan menekan biaya variabel tanpa panik.',
          'Ketahui seberapa besar laba berubah bila penjualan meleset.',
          ['Hitung laba pada penjualan dasar, minus 20%, dan plus 20%.', 'Tentukan asumsi yang dampaknya terbesar.', 'Tulis tindakan yang akan kamu ambil bila skenario pesimis terjadi.'],
          {
            title: 'Dilema Rencana Optimis', context: 'Rencanamu hanya menunjukkan skenario terbaik karena kamu takut menakuti pemberi pinjaman.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menyertakan skenario dasar, pesimis, dan optimis beserta rencana menghadapi yang pesimis.', 'Kamu tampil kredibel dan siap.', 'Pemberi pinjaman menghargai kejujuran asumsi.'],
              ['Hanya menunjukkan skenario terbaik.', 'Kepercayaan hilang bila kenyataan berbeda.', 'Rencana satu sisi mudah dicurigai.'],
              ['Menghindari semua angka.', 'Kamu tidak punya dasar.', 'Angka yang jujur melindungi dirimu juga.'],
            ],
          },
          [
            ['Penjualan turun 20% dari Rp 31,5 juta, margin kontribusi 60%, biaya tetap Rp 12 juta. Laba sekitar...', ['Rp 6,9 juta', 'Rp 3,12 juta', 'Rp 0', 'Rp 1 juta'], 1, '25,2 x 0,6 = 15,12; dikurangi 12 = Rp 3,12 juta.'],
            ['Laba turun lebih besar daripada penjualan karena...', ['Pajak naik', 'Biaya tetap tidak ikut turun', 'Harga naik', 'Bunga turun'], 1, 'Efek pengungkit biaya tetap.'],
          ],
        ),
        lesson(
          'rb-8-kpi', 'Metrik Pemantau dan Ritme Tinjauan', 'Menengah', '7 min',
          'Rencana yang tidak dipantau cepat usang. Pilih sedikit metrik yang menggambarkan pendorong utama, tinjau tiap minggu, dan perbarui rencana tiap bulan.',
          'Dasbor Sederhana',
          'Dasbor seperti panel kendaraan: kamu tidak perlu seratus indikator, cukup beberapa yang memberi tahu bila bahan bakar menipis atau mesin terlalu panas.',
          'Pilih lima sampai tujuh metrik yang terkait langsung dengan pendorong pendapatan dan biaya, misalnya jumlah pengunjung, tingkat konversi, nilai rata-rata transaksi, margin kontribusi, kas tersisa, dan jumlah pelanggan yang kembali. Bandingkan dengan proyeksi tiap minggu dan catat selisih beserta penyebabnya. Metrik yang terlihat bagus tetapi tidak mengubah keputusan (vanity metrics) sebaiknya dibuang. Perbarui rencana tiap bulan berdasarkan data. Bila menyajikan ke pemberi pinjaman atau investor, tampilkan metrik yang sama dengan jujur beserta asumsinya, dan siapkan penjelasan selisih.',
          'Metrik x Keputusan', 'Metrik yang baik memicu tindakan. Bila sebuah angka tidak pernah mengubah apa yang kamu lakukan, ia hanya hiasan.',
          'Lima Angka Tiap Senin (ilustrasi)', 'Pemilik kedai mencatat lima angka tiap Senin: pengunjung, konversi, nilai transaksi, kas tersisa, pelanggan kembali. Saat konversi turun dua minggu berturut-turut, ia segera memeriksa kualitas layanan dan menemukan masalah antrean.',
          'Pantau sedikit metrik yang mengubah keputusanmu.',
          ['Pilih lima metrik utama dan tulis proyeksinya.', 'Buat lembar catatan mingguan dengan kolom selisih dan penyebab.', 'Jadwalkan tinjauan rencana tiap bulan.'],
          {
            title: 'Dilema Terlalu Banyak Angka', context: 'Kamu mengumpulkan puluhan metrik tetapi tidak pernah memakainya untuk memutuskan apa pun.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Memangkas menjadi beberapa metrik yang terkait pendorong utama dan menetapkan tindakan bila angkanya melenceng.', 'Kamu mengubah data menjadi keputusan.', 'Sedikit metrik yang dipakai lebih berguna daripada banyak yang diabaikan.'],
              ['Menambah lebih banyak metrik.', 'Kamu makin tenggelam dalam data.', 'Banyak angka bukan berarti banyak wawasan.'],
              ['Berhenti mengukur.', 'Kamu kehilangan peringatan dini.', 'Pengukuran sederhana tetap penting.'],
            ],
          },
          [
            ['Metrik yang baik adalah yang...', ['Terlihat bagus', 'Mengubah keputusan atau tindakanmu', 'Paling banyak', 'Tidak pernah berubah'], 1, 'Metrik harus memicu tindakan.'],
            ['Rencana sebaiknya diperbarui...', ['Sekali seumur hidup', 'Secara berkala berdasarkan data, misalnya tiap bulan', 'Hanya saat gagal', 'Tidak perlu'], 1, 'Kenyataan berubah, rencana ikut menyesuaikan.'],
          ],
        ),
      ],
    },
  ],
});
