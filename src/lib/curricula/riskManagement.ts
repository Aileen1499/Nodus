import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum, bukan nasihat hukum, keuangan, atau keamanan siber profesional. Angka (omzet, kas, skor,
// peluang) adalah ilustrasi hitung. Jalur ini sengaja tidak menyebut aturan, standar sertifikasi, atau produk
// perangkat lunak tertentu sebagai kewajiban. Untuk risiko hukum, keuangan, atau keamanan yang serius,
// konsultasikan ke penasihat yang berkompeten.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Psikologi']);

export const RISK_CURRICULUM = buildPath({
  id: 'curriculum-manajemen-risiko',
  topic: 'Manajemen Risiko Usaha: Mengelola yang Tak Pasti Sebelum Terjadi',
  description:
    'Delapan pelajaran praktis tentang mengelola risiko usaha: membedakan risiko dari ketidakpastian, menemukan risiko dengan pre-mortem, menilai dengan matriks, memilih respons, menghadapi konsentrasi pelanggan dan likuiditas, titik tunggal kegagalan, dasar keamanan data, dan rencana kontinjensi. Dengan contoh hitung ilustrasi dan daftar periksa.',
  stages: [
    {
      title: 'Memahami dan Menemukan Risiko',
      lessons: [
        lesson(
          'rk-1-konsep', 'Risiko, Ketidakpastian, dan Cara Berpikir tentang Kemungkinan Buruk', 'Pemula', '6 min',
          'Risiko adalah kemungkinan sesuatu yang tidak kita inginkan terjadi beserta besar dampaknya. Mengelola risiko bukan menghilangkan semuanya, melainkan memilih mana yang diambil dengan sadar.',
          'Peluang x Dampak',
          'Risiko seperti prakiraan cuaca untuk perjalanan: kamu tidak bisa mencegah hujan, tetapi bisa membawa payung, menunda berangkat, atau memilih rute lain.',
          'Frank Knight (1921) membedakan risiko, yang peluangnya bisa diperkirakan, dari ketidakpastian, yang peluangnya sulit ditentukan. Dalam usaha, banyak hal berada di antaranya. Pendekatan praktis: tulis apa yang bisa salah, perkirakan seberapa mungkin dan seberapa besar akibatnya, lalu pilih tindakan. Mengambil risiko adalah bagian dari berusaha; yang berbahaya adalah risiko yang tidak kamu sadari atau yang akibatnya mematikan. Tujuan manajemen risiko adalah menjaga usaha tetap hidup sambil tetap mengejar peluang.',
          'Risiko x Psikologi', 'Orang cenderung meremehkan risiko yang jarang tetapi besar dan melebih-lebihkan yang mencolok di berita. Daftar tertulis melawan bias itu.',
          'Warung dan Hujan (ilustrasi)', 'Pemilik warung tidak menghilangkan hujan, tetapi memasang terpal, menyimpan stok untuk tiga hari, dan menyiapkan layanan antar. Hujan tetap datang, tetapi usahanya tidak berhenti.',
          'Kelola risiko dengan sadar; jangan mencoba menghapus semuanya.',
          ['Tulis lima hal yang bisa mengganggu usahamu.', 'Beri nilai tiap hal: seberapa mungkin dan seberapa besar dampaknya.', 'Tandai satu risiko yang paling mengkhawatirkan.'],
          {
            title: 'Dilema Hindari Semua Risiko', context: 'Setelah mendengar banyak kisah usaha gagal, kamu ingin menghindari setiap risiko sebelum mulai.',
            dilemma: 'Bagaimana kamu menyikapinya?',
            choices: [
              ['Mengenali risiko terbesar, mengurangi yang bisa dikurangi, dan menerima sisanya dengan sadar.', 'Kamu bergerak dengan mata terbuka.', 'Tujuannya mengelola, bukan menghapus.'],
              ['Menunda mulai sampai risikonya nol.', 'Risiko nol tidak ada.', 'Menunda tanpa batas juga merugikan.'],
              ['Mengabaikan risiko dan berharap beruntung.', 'Kejutan bisa mematikan usaha.', 'Harapan bukan pengelolaan.'],
            ],
          },
          [
            ['Risiko pada dasarnya merupakan gabungan dari...', ['Warna dan ukuran', 'Peluang terjadi dan besar dampak', 'Harga dan kurs', 'Waktu dan tempat'], 1, 'Peluang dan dampak menentukan seberapa serius risikonya.'],
            ['Tujuan manajemen risiko adalah...', ['Menghilangkan semua risiko', 'Menjaga usaha hidup sambil mengambil risiko dengan sadar', 'Menghindari semua perubahan', 'Menambah laporan'], 1, 'Risiko tidak bisa dihapus semuanya.'],
          ],
        ),
        lesson(
          'rk-2-premortem', 'Pre-Mortem: Menemukan Risiko dengan Membayangkan Kegagalan', 'Pemula', '6 min',
          'Pre-mortem meminta timmu membayangkan proyek sudah gagal setahun dari sekarang, lalu menuliskan penyebabnya. Cara ini membuka risiko yang tertutup oleh optimisme.',
          'Pre-Mortem',
          'Seperti memeriksa bagasi sebelum berangkat dengan pertanyaan "apa yang paling mungkin ketinggalan?", pre-mortem memaksa kita memeriksa sebelum terlanjur jauh.',
          'Gary Klein memperkenalkan pre-mortem (dimuat di Harvard Business Review, 2007). Langkahnya: bayangkan rencana sudah gagal total, tulis sebanyak mungkin alasan yang masuk akal, kelompokkan, lalu tentukan pencegahan untuk yang terbesar. Karena kegagalan sudah "diasumsikan", orang lebih berani menyebut kekhawatiran yang biasanya dipendam. Daniel Kahneman menyebutnya salah satu teknik yang ia sukai untuk melawan optimisme berlebih. Lakukan sebelum komitmen besar seperti peluncuran, cabang baru, atau kontrak besar.',
          'Pre-Mortem x Bias Optimisme', 'Setelah rencana disepakati, kritik terasa seperti pengkhianatan. Pre-mortem mengubah kritik menjadi tugas bersama.',
          'Peluncuran yang Dibayangkan Gagal (ilustrasi)', 'Tim sebuah kedai merencanakan cabang baru. Dalam latihan, seseorang menulis "gagal karena parkir susah", lainnya "karena koki utama sibuk di cabang lama". Dua risiko ini belum pernah dibahas, dan keduanya ditangani sebelum pembukaan.',
          'Bayangkan gagal lebih dulu, lalu cegah penyebabnya.',
          ['Pilih satu rencana besar dan tulis 10 alasan kegagalannya.', 'Kelompokkan dan pilih tiga yang paling mungkin dan paling berdampak.', 'Tulis satu tindakan pencegahan untuk tiap alasan.'],
          {
            title: 'Dilema Rencana yang Meyakinkan', context: 'Timmu sangat yakin pada rencana peluncuran dan tidak ada yang berani mengusulkan kekhawatiran.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Mengadakan pre-mortem agar semua orang bisa menulis penyebab kegagalan tanpa dianggap pesimis.', 'Kekhawatiran tersembunyi muncul.', 'Cara ini menormalkan kritik.'],
              ['Melanjutkan karena semua yakin.', 'Risiko tak terlihat tetap ada.', 'Keyakinan bukan bukti.'],
              ['Meminta yang ragu keluar dari proyek.', 'Kamu kehilangan sudut pandang berharga.', 'Keraguan sering berisi informasi.'],
            ],
          },
          [
            ['Pre-mortem dilakukan dengan cara...', ['Menyalahkan orang setelah gagal', 'Membayangkan rencana sudah gagal lalu menuliskan penyebabnya', 'Menunggu kegagalan', 'Menghapus rencana'], 1, 'Kegagalan dibayangkan lebih dulu untuk menemukan risiko.'],
            ['Manfaat utama pre-mortem adalah...', ['Menambah optimisme', 'Membuat orang berani menyebut kekhawatiran', 'Menghemat uang otomatis', 'Menggantikan rencana'], 1, 'Asumsi gagal membuat kritik lebih mudah disampaikan.'],
          ],
        ),
        lesson(
          'rk-3-matriks', 'Menilai Risiko: Matriks Peluang dan Dampak', 'Menengah', '7 min',
          'Tidak semua risiko pantas ditangani. Matriks peluang dan dampak membantu menentukan urutan, supaya tenagamu tertuju pada yang paling penting.',
          'Skor Risiko',
          'Matriks risiko seperti triase di unit gawat darurat: pasien paling kritis ditangani lebih dulu, bukan yang datang pertama.',
          'Beri skala 1 sampai 5 untuk peluang dan untuk dampak, lalu kalikan. Contoh ilustrasi: peluang 2 dan dampak 5 menghasilkan skor 10; peluang 4 dan dampak 2 menghasilkan skor 8. Skor ini penilaian kasar yang membantu mengurutkan, bukan ramalan pasti. Beri perhatian khusus pada dampak yang dapat mematikan usaha walau peluangnya kecil; skor rata-rata dapat menyembunyikan bahaya ini. Perbarui penilaian secara berkala karena kondisi berubah. Catat pemilik tiap risiko supaya ada yang bertanggung jawab.',
          'Skor x Penilaian', 'Angka memberi kesan pasti padahal ia penilaian subjektif. Gunakan sebagai alat diskusi, bukan hakim akhir.',
          'Dua Risiko yang Tertukar (ilustrasi)', 'Seorang pemilik menghabiskan waktu untuk risiko sering tetapi kecil, misalnya piring pecah, dan mengabaikan ketergantungan pada satu pemasok yang sulit digantikan. Saat pemasok berhenti, usahanya lumpuh.',
          'Urutkan risiko menurut skor, tetapi pantau dampak yang mematikan secara khusus.',
          ['Beri skor lima risiko usahamu dengan skala 1 sampai 5.', 'Tandai risiko berdampak 5 meski peluangnya kecil.', 'Tulis pemilik dan tanggal tinjauan untuk tiap risiko.'],
          {
            title: 'Dilema Prioritas', context: 'Kamu punya waktu untuk menangani hanya dua dari lima risiko.',
            dilemma: 'Bagaimana kamu memilih?',
            choices: [
              ['Mengurutkan dengan skor, lalu mengangkat juga risiko berdampak mematikan walau skornya sedang.', 'Prioritas mencakup yang paling berbahaya.', 'Skor tunggal bisa menyembunyikan risiko fatal.'],
              ['Menangani yang paling mudah.', 'Risiko terbesar tak tersentuh.', 'Mudah bukan berarti penting.'],
              ['Menangani yang paling baru terjadi.', 'Risiko yang baru terjadi belum tentu terbesar.', 'Ingatan baru bisa menyesatkan.'],
            ],
          },
          [
            ['Skor risiko pada contoh ini dihitung dengan...', ['Menambah warna', 'Mengalikan peluang dan dampak', 'Membagi biaya', 'Mengurangi omzet'], 1, 'Skor = peluang x dampak.'],
            ['Risiko dengan peluang kecil tetapi dampak yang mematikan sebaiknya...', ['Diabaikan', 'Mendapat perhatian khusus', 'Dihapus dari daftar', 'Dilaporkan saja'], 1, 'Skor sedang bisa menyembunyikan bahaya fatal.'],
          ],
        ),
      ],
    },
    {
      title: 'Respons dan Risiko Khas Usaha',
      lessons: [
        lesson(
          'rk-4-respons', 'Empat Respons: Hindari, Kurangi, Alihkan, atau Terima', 'Menengah', '7 min',
          'Setiap risiko punya empat pilihan respons. Memilih yang tepat menghemat biaya dan memperkecil kerugian.',
          'Hindari, Kurangi, Alihkan, Terima',
          'Seperti menghadapi jalan berlubang: kamu bisa memutar jalan (hindari), memperlambat (kurangi), memakai ban cadangan atau asuransi (alihkan), atau melewatinya karena lubangnya kecil (terima).',
          'Hindari: tidak melakukan kegiatan berisiko. Kurangi: menurunkan peluang atau dampak, misalnya dengan pencegahan dan prosedur. Alihkan: memindahkan sebagian risiko kepada pihak lain melalui asuransi atau kontrak. Terima: sadar menanggung sendiri karena kecil atau biaya penanganannya lebih besar dari manfaatnya. Pilih berdasarkan biaya dan manfaat. Misalnya, kebakaran besar: kurangi dengan alat pemadam, alihkan dengan asuransi. Selisih harga kecil: terima. Dokumentasikan keputusanmu supaya bisa ditinjau ulang.',
          'Respons x Biaya', 'Menangani risiko juga ada biayanya. Respons terbaik adalah yang membuat total biaya risiko dan penanganannya paling rendah.',
          'Tiga Respons untuk Satu Gudang (ilustrasi)', 'Pemilik gudang mengurangi risiko kebakaran dengan alat pemadam dan pemeriksaan kabel, mengalihkan sisanya dengan asuransi, dan menerima kerugian kecil seperti kemasan penyok.',
          'Padukan beberapa respons sesuai besar risikonya.',
          ['Pilih tiga risiko dan tentukan responsnya.', 'Perkirakan biaya tiap respons dibanding manfaatnya.', 'Catat alasanmu agar mudah ditinjau.'],
          {
            title: 'Dilema Respons', context: 'Ada risiko dengan dampak besar dan peluang rendah; mengurangi risikonya mahal sekali.',
            dilemma: 'Apa respons yang masuk akal?',
            choices: [
              ['Mengalihkan sebagian risiko lewat asuransi atau kontrak dan mengurangi dengan langkah murah yang masuk akal.', 'Kamu menyeimbangkan biaya dan perlindungan.', 'Alih risiko cocok untuk jarang tetapi besar.'],
              ['Menerima tanpa dana cadangan.', 'Satu kejadian bisa mematikan.', 'Menerima perlu kesiapan menanggung.'],
              ['Menghabiskan seluruh dana untuk mencegah.', 'Biaya pencegahan melebihi manfaat.', 'Respons harus sepadan.'],
            ],
          },
          [
            ['Memindahkan risiko kepada pihak lain, misalnya lewat asuransi, disebut...', ['Hindari', 'Kurangi', 'Alihkan', 'Terima'], 2, 'Alihkan memindahkan sebagian risiko ke pihak lain.'],
            ['Menerima risiko masuk akal bila...', ['Dampaknya kecil atau biaya penanganan melebihi manfaatnya', 'Dampaknya mematikan', 'Tidak pernah', 'Selalu'], 0, 'Risiko kecil boleh ditanggung sendiri dengan sadar.'],
          ],
        ),
        lesson(
          'rk-5-konsentrasi', 'Risiko Konsentrasi dan Likuiditas: Terlalu Bergantung pada Sedikit Hal', 'Menengah', '8 min',
          'Banyak usaha jatuh bukan karena rugi besar, tetapi karena bergantung pada satu pelanggan, satu pemasok, atau kas yang tipis. Ketergantungan membuat guncangan kecil menjadi fatal.',
          'Konsentrasi dan Napas Kas',
          'Konsentrasi seperti membangun rumah di atas satu tiang: selama tiangnya kuat semuanya baik, tetapi satu retakan meruntuhkan semuanya.',
          'Contoh ilustrasi: omzet Rp 1 miliar setahun, pelanggan terbesar menyumbang 60% atau Rp 600 juta. Bila pelanggan itu berhenti, omzet turun menjadi Rp 400 juta. Dengan biaya tetap Rp 450 juta setahun, usaha langsung rugi. Pelanggan kecil yang banyak membuat pendapatan lebih stabil. Hal serupa berlaku untuk pemasok tunggal. Likuiditas: kas Rp 90 juta dengan biaya tetap Rp 45 juta per bulan hanya bertahan dua bulan tanpa pemasukan. Kurangi ketergantungan secara bertahap: tambah pelanggan, cari pemasok kedua, bangun dana cadangan. Ukur persentase ketergantungan tiap triwulan.',
          'Konsentrasi x Daya Tawar', 'Ketergantungan juga melemahkan posisi tawar; pelanggan besar dapat menekan harga karena tahu kamu sulit pergi.',
          'Pelanggan Terbesar Pergi (ilustrasi)', 'Sebuah katering melayani satu perusahaan besar dengan 60% omzetnya. Saat kontrak tidak diperpanjang, katering mengalami rugi dalam beberapa bulan dan harus menjual peralatannya.',
          'Hitung ketergantunganmu dan kurangi secara bertahap.',
          ['Hitung persentase omzet dari tiga pelanggan terbesar.', 'Hitung persentase pembelian dari pemasok terbesar.', 'Hitung runway kasmu dalam bulan.'],
          {
            title: 'Dilema Pelanggan Besar', context: 'Satu pelanggan menyumbang sebagian besar omzet dan meminta diskon besar sebagai syarat memperpanjang kontrak.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menghitung batas diskon yang aman, menegosiasikan, dan mulai menambah pelanggan lain sekarang.', 'Kamu menjaga margin dan mengurangi ketergantungan.', 'Daya tawar datang dari alternatif.'],
              ['Menyetujui semua tuntutan agar tidak kehilangan.', 'Margin merosot dan ketergantungan makin dalam.', 'Menyerah memperburuk posisi.'],
              ['Memutus pelanggan itu seketika.', 'Omzetmu runtuh.', 'Kurangi bertahap, bukan seketika.'],
            ],
          },
          [
            ['Pelanggan terbesar 60% dari omzet Rp 1 miliar. Jika ia berhenti, omzet menjadi...', ['Rp 600 juta', 'Rp 400 juta', 'Rp 1,6 miliar', 'Rp 0'], 1, '1 miliar - 600 juta = Rp 400 juta.'],
            ['Kas Rp 90 juta, biaya tetap Rp 45 juta per bulan. Runway tanpa pemasukan...', ['1 bulan', '2 bulan', '6 bulan', '12 bulan'], 1, '90 / 45 = 2 bulan.'],
          ],
        ),
        lesson(
          'rk-6-tunggal', 'Titik Tunggal Kegagalan: Orang, Mesin, dan Pemasok Kunci', 'Menengah', '7 min',
          'Titik tunggal kegagalan adalah satu orang, alat, atau pihak yang bila hilang membuat seluruh usaha berhenti. Temukan dan buat cadangannya.',
          'Single Point of Failure',
          'Seperti lampu natal serial: satu bola padam, semua mati. Buat rangkaian paralel supaya satu kegagalan tidak memadamkan semuanya.',
          'Contoh titik tunggal: satu orang yang memegang seluruh pengetahuan atau akses, satu mesin utama tanpa cadangan, satu pemasok bahan kunci, satu platform penjualan, satu kata sandi yang hanya diketahui satu orang. Cara mengurangi: dokumentasikan prosedur, latih pengganti, siapkan alat atau pemasok kedua, bagi akses dengan aman, dan uji cadangan secara berkala. Tanyakan pada tiap proses: bila ini hilang besok, apa yang terjadi, dan seberapa cepat kita pulih?',
          'Kunci Tunggal x Kerapuhan', 'Efisiensi ekstrem biasanya menghapus cadangan. Sedikit redundansi adalah harga ketahanan.',
          'Hanya Satu Orang yang Tahu (ilustrasi)', 'Sebuah toko daring sangat bergantung pada satu admin yang memegang seluruh akses. Saat ia sakit beberapa minggu, tidak ada yang bisa memproses pesanan dan reputasi toko menurun.',
          'Cari satu hal yang bila hilang membuat usahamu berhenti, lalu buat cadangannya.',
          ['Tulis lima proses utama dan siapa atau apa yang bergantung padanya.', 'Tandai yang tidak punya pengganti.', 'Dokumentasikan satu proses minggu ini dan latih satu orang lain.'],
          {
            title: 'Dilema Karyawan Kunci', context: 'Hanya satu karyawan yang tahu cara menjalankan seluruh proses produksi dan ia menolak membagi pengetahuannya.',
            dilemma: 'Bagaimana kamu menyikapinya?',
            choices: [
              ['Membangun dokumentasi dan pelatihan silang secara bertahap, dengan penghargaan yang adil bagi yang berbagi.', 'Kamu mengurangi ketergantungan tanpa memusuhi.', 'Pengetahuan yang terbagi membuat usaha tangguh.'],
              ['Membiarkan karena ia sangat andal.', 'Kepergiannya melumpuhkan usaha.', 'Andal bukan alasan tanpa cadangan.'],
              ['Memecatnya mendadak.', 'Kamu kehilangan keahlian tanpa penggantian.', 'Peralihan perlu bertahap.'],
            ],
          },
          [
            ['Titik tunggal kegagalan adalah...', ['Hal yang bila hilang menghentikan seluruh usaha', 'Pelanggan terbaik', 'Produk termurah', 'Nama merek'], 0, 'Satu hal kunci tanpa cadangan.'],
            ['Cara mengurangi risiko titik tunggal antara lain...', ['Menyembunyikan prosedur', 'Dokumentasi, pelatihan silang, dan cadangan', 'Mengurangi karyawan', 'Menaikkan harga'], 1, 'Cadangan dan dokumentasi membuat usaha tangguh.'],
          ],
        ),
      ],
    },
    {
      title: 'Siap Menghadapi',
      lessons: [
        lesson(
          'rk-7-data', 'Dasar Keamanan Data dan Akun untuk Usaha Kecil', 'Pemula', '7 min',
          'Banyak usaha kecil kehilangan data atau uang karena akun diretas, perangkat hilang, atau tertipu pesan palsu. Beberapa kebiasaan dasar menurunkan risiko ini secara besar.',
          'Kebiasaan Dasar Keamanan',
          'Keamanan data seperti mengunci pintu toko: tidak menjamin tidak ada pencuri, tetapi menyingkirkan sebagian besar kesempatan yang mudah.',
          'Kebiasaan dasar: pakai kata sandi unik yang panjang dan pengelola kata sandi, aktifkan verifikasi dua langkah untuk email dan layanan keuangan, perbarui perangkat lunak, waspada pesan yang mendesak meminta uang, tautan, atau kode (phishing), batasi akses sesuai kebutuhan, dan buat cadangan data. Aturan cadangan yang sering diajarkan adalah 3-2-1: tiga salinan, dua jenis media, satu di tempat lain. Uji pemulihan cadangan sesekali. Bila data pelanggan bocor, ketahui kewajiban dan langkah yang berlaku; tanyakan ke penasihat hukum atau pakar keamanan. Panduan ini dasar, bukan jaminan.',
          'Keamanan x Kebiasaan', 'Sebagian besar kebocoran berawal dari kelalaian kecil yang berulang. Kebiasaan sederhana yang konsisten lebih berguna daripada alat mahal yang tak dipakai.',
          'Email Bos Palsu (ilustrasi)', 'Seorang staf keuangan menerima email yang tampak dari atasannya, meminta transfer segera. Karena prosedur perusahaan mewajibkan konfirmasi lisan untuk transfer besar, ia menelepon dan ternyata email itu palsu.',
          'Buat prosedur konfirmasi untuk perintah transfer dan perubahan rekening.',
          ['Aktifkan verifikasi dua langkah pada email dan akun keuanganmu.', 'Buat cadangan data penting dan tes memulihkannya.', 'Tetapkan aturan konfirmasi lisan untuk transfer di atas batas tertentu.'],
          {
            title: 'Dilema Pesan Mendesak', context: 'Kamu menerima pesan dari nomor tak dikenal yang mengaku pemasok dan meminta mengganti rekening pembayaran hari ini.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Mengonfirmasi lewat kontak resmi yang sudah kamu kenal sebelum mengubah apa pun.', 'Kamu menghindari penipuan.', 'Konfirmasi lewat saluran lain memutus penipuan.'],
              ['Mengganti rekening karena terdengar mendesak.', 'Uang bisa mengalir ke penipu.', 'Desakan adalah taktik umum.'],
              ['Membalas dan memberi data lebih banyak.', 'Data bisa disalahgunakan.', 'Jangan memberi data kepada pihak tak terverifikasi.'],
            ],
          },
          [
            ['Aturan cadangan 3-2-1 berarti...', ['Tiga salinan, dua jenis media, satu di tempat lain', 'Tiga kata sandi', 'Dua pegawai', 'Satu server'], 0, 'Beberapa salinan di tempat berbeda mengurangi risiko kehilangan.'],
            ['Pesan mendesak yang meminta ubah rekening pembayaran sebaiknya...', ['Langsung diikuti', 'Dikonfirmasi lewat saluran resmi yang sudah dikenal', 'Dibalas dengan data', 'Dibagikan ke semua'], 1, 'Konfirmasi di luar pesan mencegah penipuan.'],
          ],
        ),
        lesson(
          'rk-8-kontinjensi', 'Rencana Kontinjensi dan Tanda Peringatan Dini', 'Mahir', '8 min',
          'Rencana kontinjensi menyiapkan langkah sebelum kejadian buruk. Tanda peringatan dini memberi tahu kapan rencana itu harus dijalankan.',
          'Rencana Jika-Maka',
          'Rencana kontinjensi seperti jalur evakuasi di gedung: kamu berharap tidak pernah memakainya, tetapi saat dibutuhkan, tidak ada waktu untuk merancang dari awal.',
          'Susun rencana dengan format jika-maka: bila X terjadi, maka kami melakukan Y, dipimpin Z, dalam waktu W. Tentukan indikator peringatan dini yang dapat diukur, misalnya penjualan turun dua bulan berturut-turut, kas di bawah ambang batas, pelanggan terbesar terlambat bayar, atau keluhan melonjak. Tetapkan ambang yang memicu rencana, bukan perasaan. Latih rencana secara berkala dengan simulasi singkat dan perbarui setelah tiap kejadian atau perubahan besar. Contoh ilustrasi ambang kas: bila kas turun di bawah tiga bulan biaya tetap, tunda belanja besar dan tinjau biaya.',
          'Rencana x Kecepatan', 'Saat krisis, keputusan terburuk dibuat dalam panik. Rencana yang disiapkan lebih awal memberi kamu kendali dan kecepatan.',
          'Ambang yang Menyelamatkan (ilustrasi)', 'Pemilik toko menetapkan aturan: bila kas turun di bawah tiga bulan biaya tetap, belanja besar ditunda. Saat penjualan melemah, aturan itu aktif lebih awal dan ia sempat menyesuaikan biaya sebelum kehabisan kas.',
          'Tulis ambang dan tindakannya sekarang, sebelum krisis.',
          ['Tulis tiga indikator peringatan dini beserta ambangnya.', 'Tulis rencana jika-maka untuk dua risiko terbesar.', 'Jadwalkan latihan singkat tiap enam bulan.'],
          {
            title: 'Dilema Penjualan Turun', context: 'Penjualan turun dua bulan berturut-turut dan kas menipis, tetapi kamu berharap bulan depan membaik.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menjalankan rencana kontinjensi yang sudah ditetapkan, seperti menunda belanja besar dan meninjau biaya, sambil memantau.', 'Kamu bertindak sesuai ambang, bukan perasaan.', 'Ambang tertulis mencegah penundaan keputusan.'],
              ['Menunggu sampai kas hampir habis.', 'Pilihanmu menyempit.', 'Terlambat bertindak mahal.'],
              ['Memangkas semuanya seketika.', 'Kamu bisa merusak kemampuan pulih.', 'Tindakan harus sebanding.'],
            ],
          },
          [
            ['Rencana kontinjensi berbentuk...', ['Jika-maka dengan penanggung jawab dan waktu', 'Slogan', 'Daftar harapan', 'Laporan pajak'], 0, 'Format jika-maka membuat langkah jelas.'],
            ['Indikator peringatan dini sebaiknya...', ['Berupa perasaan', 'Dapat diukur dengan ambang yang jelas', 'Tidak dicatat', 'Hanya milik pesaing'], 1, 'Ambang terukur memicu tindakan lebih awal.'],
          ],
        ),
      ],
    },
  ],
});
