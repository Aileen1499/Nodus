import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum tentang pengelolaan kas, piutang, dan penagihan untuk usaha kecil. Angka (rupiah, hari, persen)
// adalah ilustrasi hitung. Bukan nasihat akuntansi, pajak, atau hukum. Penagihan tunduk pada aturan yang berlaku;
// jalur ini hanya membahas praktik yang sopan dan tertulis, dan menyarankan konsultasi hukum untuk sengketa.
const lesson = makeLesson('Keuangan', ['Keuangan', 'Bisnis']);

export const CASH_COLLECTIONS_CURRICULUM = buildPath({
  id: 'curriculum-kas-piutang-penagihan',
  topic: 'Kas, Piutang, dan Penagihan: Menjaga Uang Tetap Mengalir',
  description:
    'Delapan pelajaran agar usaha yang untung di atas kertas tidak kehabisan kas: catatan kas harian, mencocokkan catatan dengan rekening, memberi tempo bayar dengan aman, membaca umur piutang, menagih dengan sopan dan efektif, mengelola utang ke pemasok, siklus konversi kas, dan prakiraan kas mingguan. Dengan hitungan ilustrasi.',
  stages: [
    {
      title: 'Catatan dan Kecocokan Kas',
      lessons: [
        lesson(
          'kp-1-harian', 'Catatan Kas Harian: Tahu Posisi Uangmu Setiap Hari', 'Pemula', '6 min',
          'Kas adalah napas usaha. Catat setiap uang masuk dan keluar setiap hari, pisahkan rekening usaha dari pribadi, dan lihat saldo secara rutin.',
          'Buku Kas Harian dan Pemisahan Rekening',
          'Seperti memeriksa tangki bensin sebelum perjalanan: kamu perlu tahu sisanya sebelum kehabisan di jalan.',
          'Buku kas harian berisi tanggal, keterangan, uang masuk, uang keluar, dan saldo. Kebiasaan penting: (1) catat di hari yang sama, karena ingatan cepat kabur; (2) pisahkan rekening dan dompet usaha dari pribadi, sehingga kamu tahu uang usaha yang sebenarnya; (3) ambil gaji pemilik dalam jumlah tetap, bukan mengambil sesuka hati; (4) simpan bukti (struk, nota, tangkapan layar transfer); (5) tinjau saldo dan pola mingguan. Laba di atas kertas belum tentu kas yang ada: penjualan yang belum dibayar dan stok yang dibeli tunai tidak sama dengan laba. Jalur ini bukan pengganti akuntansi dan pajak; untuk kewajiban pajak dan pembukuan resmi, lihat jalur Akuntansi dan Pajak, dan konsultasikan dengan konsultan pajak.',
          'Kas x Disiplin', 'Kekacauan kas jarang karena rumus yang rumit; biasanya karena catatan yang tertunda dan uang yang bercampur.',
          'Uang Warung dan Uang Dapur (ilustrasi)', 'Pemilik warung memakai satu dompet untuk usaha dan keperluan rumah. Setelah memisahkan rekening dan menetapkan gaji pemilik, ia baru tahu bahwa usahanya ternyata menghasilkan jauh lebih sedikit dari yang ia kira.',
          'Catat hari itu juga dan pisahkan rekening usaha.',
          ['Mulai buku kas harian minggu ini.', 'Pisahkan rekening atau dompet usaha dari pribadi.', 'Tetapkan gaji pemilik tetap per bulan.'],
          {
            title: 'Dilema Dompet Campur', context: 'Kamu memakai satu rekening untuk usaha dan keperluan pribadi, dan tidak tahu usahamu sebenarnya untung atau tidak.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memisahkan rekening usaha dari pribadi, mencatat harian, dan menetapkan gaji pemilik tetap.', 'Kamu tahu kondisi usaha yang sebenarnya.', 'Pemisahan membuat angka bermakna.'],
              ['Tetap memakai satu rekening dan menebak untung.', 'Keputusan berdasar angka yang kabur.', 'Dompet campur menyembunyikan kenyataan.'],
              ['Mencatat sekali sebulan dari ingatan.', 'Banyak transaksi terlewat.', 'Catatan tertunda tidak akurat.'],
            ],
          },
          [
            ['Catatan kas sebaiknya dibuat...', ['Sekali setahun', 'Di hari yang sama', 'Dari ingatan', 'Tidak perlu'], 1, 'Agar akurat.'],
            ['Pemisahan rekening usaha dan pribadi berguna untuk...', ['Menghemat pajak otomatis', 'Mengetahui kondisi usaha sebenarnya', 'Menghindari catatan', 'Menambah biaya'], 1, 'Angka usaha menjadi jelas.'],
          ],
        ),
        lesson(
          'kp-2-rekonsiliasi', 'Rekonsiliasi: Mencocokkan Catatanmu dengan Rekening dan Kas', 'Menengah', '6 min',
          'Rekonsiliasi adalah mencocokkan catatanmu dengan catatan pihak lain, misalnya mutasi rekening. Selisih adalah petunjuk: ada yang belum dicatat, salah catat, atau hilang.',
          'Rekonsiliasi Kas dan Bank',
          'Seperti mencocokkan belanjaan di troli dengan struk di kasir: selisih berarti ada yang salah hitung atau terlewat.',
          'Langkah: (1) ambil mutasi rekening dan catatan kasmu untuk periode yang sama; (2) centang setiap transaksi yang ada di keduanya; (3) daftar yang hanya ada di satu sisi; (4) cari penyebabnya: biaya admin yang belum dicatat, transfer yang belum dicatat, salah ketik, atau transaksi yang belum cair; (5) perbaiki catatan; (6) saldo akhir catatan dan rekening harus sama setelah memperhitungkan yang belum cair. Contoh ilustrasi: catatan menunjukkan Rp 12.450.000, rekening Rp 12.180.000, selisih Rp 270.000. Penyebabnya biaya admin Rp 15.000 yang belum dicatat dan satu pembayaran pelanggan Rp 255.000 yang belum dicatat; 15.000 + 255.000 = 270.000, selisih habis terjelaskan. Lakukan tiap minggu atau bulan. Selisih yang tak terjelaskan jangan diabaikan.',
          'Rekonsiliasi x Kejujuran', 'Selisih kecil yang dibiarkan menumpuk menjadi masalah besar. Mencocokkan rutin adalah pemeriksaan kesehatan termurah.',
          'Selisih yang Ternyata Dua Hal (ilustrasi)', 'Pemilik melihat selisih Rp 270.000 dan hampir menyalahkan kasir. Setelah dicocokkan, ia menemukan dua transaksi yang belum dicatat, bukan kehilangan uang.',
          'Cocokkan, jelaskan selisih, perbaiki catatan.',
          ['Ambil mutasi bulan lalu dan cocokkan dengan catatanmu.', 'Daftar selisih dan penyebabnya.', 'Jadwalkan rekonsiliasi tiap minggu.'],
          {
            title: 'Dilema Selisih Kas', context: 'Catatan dan rekening berbeda Rp 270.000 dan kamu curiga ada yang mengambil uang.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Mencocokkan transaksi satu per satu untuk menemukan penyebab sebelum menyimpulkan apa pun.', 'Kamu menemukan penyebab sebenarnya.', 'Selisih sering berasal dari catatan yang belum lengkap.'],
              ['Menuduh kasir tanpa bukti.', 'Merusak kepercayaan dan mungkin salah.', 'Periksa dulu data.'],
              ['Mengabaikan selisih.', 'Masalah bisa membesar.', 'Selisih perlu dijelaskan.'],
            ],
          },
          [
            ['Rekonsiliasi berarti...', ['Menghapus transaksi', 'Mencocokkan catatan dengan catatan pihak lain', 'Menaikkan harga', 'Menutup rekening'], 1, 'Mencari dan menjelaskan selisih.'],
            ['Biaya admin Rp 15.000 dan pembayaran Rp 255.000 yang belum dicatat menjelaskan selisih sebesar...', ['Rp 240.000', 'Rp 255.000', 'Rp 270.000', 'Rp 300.000'], 2, '15.000 + 255.000 = 270.000.'],
          ],
        ),
        lesson(
          'kp-3-tempo', 'Memberi Tempo Bayar: Menjual Itu Belum Selesai Sampai Uangnya Masuk', 'Menengah', '7 min',
          'Memberi tempo bayar (piutang) bisa menaikkan penjualan, tetapi menahan modalmu dan berisiko tidak tertagih. Nilai pelanggan, batasi jumlah, dan tulis syaratnya.',
          'Kebijakan Kredit Pelanggan',
          'Seperti meminjamkan uang kepada tetangga: bisa membantu hubungan, tetapi kamu perlu yakin dan sepakat kapan dikembalikan.',
          'Piutang adalah uang yang menjadi hak usahamu tetapi belum diterima. Kebijakan kredit sederhana: (1) beri tempo hanya kepada pelanggan yang kamu kenal atau sudah diperiksa (riwayat, referensi); (2) tetapkan batas jumlah dan lama tempo (misalnya 14 atau 30 hari); (3) tulis syarat: tanggal jatuh tempo, cara bayar, dan denda keterlambatan bila disepakati; (4) mulai kecil dan naikkan seiring pembayaran tepat waktu; (5) minta uang muka untuk pesanan besar atau pesanan khusus. Contoh ilustrasi: penjualan Rp 50 juta dengan tempo 30 hari dan margin laba 20% menghasilkan laba Rp 10 juta. Bila 4% penjualan tidak tertagih = Rp 2 juta hilang, setara 20% dari laba itu (2 / 10). Ingat juga biaya modal yang tertahan selama tempo. Untuk perjanjian bernilai besar atau pelanggan perusahaan, konsultasikan dengan penasihat hukum.',
          'Kredit x Risiko', 'Penjualan yang tidak dibayar adalah hadiah, bukan penjualan. Kepercayaan yang diberi tanpa batas menjadi kerugian.',
          'Pesanan Besar yang Tidak Dibayar (ilustrasi)', 'Pemilik katering menerima pesanan besar dari kenalan dengan tempo 60 hari tanpa catatan tertulis, lalu sulit menagih. Kini ia mewajibkan uang muka dan syarat tertulis.',
          'Beri tempo dengan batas, syarat tertulis, dan uang muka.',
          ['Tulis kebijakan tempo bayar: siapa, berapa, berapa lama.', 'Buat templat syarat pembayaran sederhana.', 'Minta uang muka untuk pesanan besar.'],
          {
            title: 'Dilema Pesanan Besar Tanpa Uang Muka', context: 'Seorang kenalan memesan sangat besar dan meminta tempo 60 hari, tanpa uang muka.',
            dilemma: 'Apa tanggapanmu?',
            choices: [
              ['Menawarkan uang muka dan tempo lebih pendek dengan syarat tertulis, atau membagi pesanan menjadi tahap.', 'Risiko terkendali dan hubungan tetap baik.', 'Batas dan syarat melindungi kedua pihak.'],
              ['Menerima tanpa syarat karena sungkan.', 'Risiko tidak terbayar besar.', 'Sungkan bukan manajemen risiko.'],
              ['Menolak kasar.', 'Hubungan memburuk.', 'Tawarkan alternatif yang aman.'],
            ],
          },
          [
            ['Piutang adalah...', ['Uang yang sudah diterima', 'Uang yang menjadi hakmu tetapi belum diterima', 'Biaya', 'Pajak'], 1, 'Penjualan yang belum dibayar.'],
            ['Bila 4% dari penjualan yang labanya 20% tidak tertagih, laba yang hilang...', ['4%', '10%', '20%', '40%'], 2, '4 / 20 = 20% dari laba.'],
          ],
        ),
      ],
    },
    {
      title: 'Menagih dan Mengelola Utang',
      lessons: [
        lesson(
          'kp-4-umur', 'Umur Piutang dan DSO: Seberapa Lama Uangmu Tertahan?', 'Menengah', '7 min',
          'Kelompokkan piutang menurut umurnya dan hitung rata-rata hari penagihan. Semakin lama piutang, semakin kecil kemungkinan tertagih.',
          'Umur Piutang dan Hari Penagihan',
          'Seperti buah di meja: yang baru bisa dinikmati, yang sudah seminggu mulai diragukan, yang sebulan biasanya sudah busuk.',
          'Daftar umur piutang (aging) mengelompokkan tagihan: 0 sampai 30 hari, 31 sampai 60, 61 sampai 90, dan lebih dari 90 hari. Semakin tua kelompoknya, semakin tinggi risiko tidak tertagih; perlakukan yang tua dengan prioritas. Ukuran umum: DSO (days sales outstanding) = piutang / penjualan kredit x jumlah hari. Contoh ilustrasi: piutang Rp 60 juta, penjualan kredit Rp 180 juta dalam 90 hari. DSO = 60 / 180 x 90 = 30 hari. Bila tempomu 14 hari tetapi DSO 30 hari, banyak pelanggan membayar terlambat. Tinjau tiap minggu: siapa yang melewati jatuh tempo, berapa nilainya, dan tindakan apa. Hindari menumpuk nama pelanggan yang menunggak tanpa tindakan.',
          'Piutang x Waktu', 'Waktu adalah musuh piutang. Tindak dalam hari-hari pertama setelah jatuh tempo, bukan setelah dua bulan.',
          'Daftar Umur yang Membuka Mata (ilustrasi)', 'Pemilik menyusun daftar umur piutang dan menemukan 40% nilainya lebih dari 60 hari. Ia mulai menagih setiap minggu dan DSO turun dari 45 ke 32 hari.',
          'Kelompokkan piutang berdasarkan umur dan tindak yang tertua dulu.',
          ['Buat daftar umur piutang dengan empat kelompok.', 'Hitung DSO dengan datamu.', 'Tentukan tindakan untuk kelompok tertua.'],
          {
            title: 'Dilema Piutang Menumpuk', context: 'Banyak tagihan sudah lewat 60 hari, dan kamu baru menyadarinya.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menyusun daftar umur piutang, memprioritaskan yang tertua, dan menjadwalkan penagihan mingguan.', 'Uang yang tertahan mulai kembali.', 'Piutang tua perlu perhatian dahulu.'],
              ['Menunggu pelanggan membayar sendiri.', 'Piutang makin sulit ditagih.', 'Waktu mengurangi peluang tertagih.'],
              ['Menghapus semua piutang tua dari catatan.', 'Kamu menghilangkan hakmu dan informasi.', 'Penghapusan perlu keputusan yang cermat.'],
            ],
          },
          [
            ['DSO dengan piutang Rp 60 juta, penjualan kredit Rp 180 juta per 90 hari adalah...', ['10 hari', '30 hari', '45 hari', '60 hari'], 1, '60 / 180 x 90 = 30.'],
            ['Piutang yang lebih tua cenderung...', ['Lebih mudah tertagih', 'Lebih sulit tertagih', 'Tidak berubah', 'Menghilang'], 1, 'Peluang tertagih menurun seiring waktu.'],
          ],
        ),
        lesson(
          'kp-5-menagih', 'Menagih dengan Sopan dan Efektif: Urutan Langkah yang Terukur', 'Menengah', '7 min',
          'Penagihan yang baik sopan, tertulis, dan konsisten. Mulai dengan pengingat, naik bertahap, dan jangan pernah mengancam atau mempermalukan pelanggan.',
          'Tangga Penagihan',
          'Seperti mengingatkan teman membayar patungan: dimulai ramah, lalu lebih tegas bila tidak ada kabar, tetapi tidak pernah dengan membentak.',
          'Tangga penagihan sederhana: (1) pengingat sopan sebelum jatuh tempo; (2) pesan atau telepon pada hari jatuh tempo; (3) pesan tertulis beberapa hari setelahnya dengan rincian tagihan dan batas waktu; (4) tawaran rencana cicilan tertulis bila pelanggan kesulitan; (5) surat peringatan resmi bila tetap tidak membayar; (6) pertimbangan jalur hukum atau pihak ketiga dengan konsultasi penasihat hukum. Prinsip: catat setiap kontak, jelaskan tagihan dengan nomor dan tanggal, tawarkan solusi, dan hindari ancaman, penghinaan, penyebaran data atau foto pelanggan, atau menekan keluarga dan kontak lain. Perilaku semacam itu bisa melanggar hukum dan merusak reputasi. Bila nilainya besar, minta nasihat hukum sebelum langkah akhir.',
          'Penagihan x Martabat', 'Cara menagih menunjukkan karakter usahamu. Pelanggan yang diperlakukan dengan hormat lebih mungkin membayar dan kembali.',
          'Cicilan yang Menyelamatkan Hubungan (ilustrasi)', 'Seorang pelanggan terlambat karena kesulitan keuangan. Pemilik menawarkan cicilan tiga kali secara tertulis. Tagihan lunas dalam tiga bulan dan pelanggan tetap memesan.',
          'Sopan, tertulis, bertahap, dan tanpa ancaman.',
          ['Tulis tiga templat pesan penagihan (pengingat, tegas, peringatan).', 'Siapkan opsi cicilan tertulis.', 'Catat setiap kontak penagihan.'],
          {
            title: 'Dilema Pelanggan Menunggak', context: 'Seorang pelanggan menunggak dua bulan dan temanmu menyarankan menekannya lewat keluarga dan unggahan publik.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menagih sopan dan tertulis secara bertahap, menawarkan cicilan, dan menolak cara menekan lewat keluarga atau permalukan di depan umum.', 'Kamu menjaga hukum dan reputasi sambil tetap berupaya menagih.', 'Penagihan yang bermartabat lebih aman dan efektif.'],
              ['Mempermalukan pelanggan di media sosial.', 'Risiko hukum dan reputasi.', 'Penyebaran data atau penghinaan berbahaya.'],
              ['Mengancam secara fisik.', 'Melanggar hukum.', 'Tidak pernah dibenarkan.'],
            ],
          },
          [
            ['Penagihan sebaiknya...', ['Mengancam', 'Sopan, tertulis, dan bertahap', 'Mempermalukan', 'Menyebar data'], 1, 'Bermartabat dan terdokumentasi.'],
            ['Bila pelanggan kesulitan, pilihan yang baik adalah...', ['Menuntut segera tanpa bicara', 'Menawarkan rencana cicilan tertulis', 'Menghapus tagihan tanpa catatan', 'Menghilang'], 1, 'Cicilan tertulis sering menyelamatkan tagihan.'],
          ],
        ),
        lesson(
          'kp-6-utang', 'Utang ke Pemasok: Memanfaatkan Tempo dan Menimbang Diskon Bayar Cepat', 'Mahir', '7 min',
          'Tempo dari pemasok adalah pembiayaan murah, tetapi menunda bayar merusak hubungan. Diskon untuk pembayaran cepat bisa lebih menguntungkan daripada tempo bila kamu punya kas.',
          'Utang Usaha dan Diskon Pembayaran',
          'Seperti membayar kartu belanja: bayar di akhir tempo memberimu waktu, tetapi bila ada potongan untuk bayar lebih awal, hitung dulu mana yang lebih hemat.',
          'Syarat dagang yang umum ditulis "2/10, net 30": potongan 2% bila dibayar dalam 10 hari, atau bayar penuh dalam 30 hari. Melewatkan diskon berarti kamu membayar 2% ekstra untuk menunda pembayaran selama 20 hari (hari ke-10 sampai ke-30). Biaya setahun yang setara kira-kira 2 / 98 x 365 / 20 = sekitar 37% (ilustrasi, penyederhanaan tanpa bunga majemuk). Bila bunga pinjamanmu atau biaya modalmu lebih rendah dari itu, mengambil diskon (membayar di hari ke-10) lebih menguntungkan, asalkan kasmu cukup dan tidak mengganggu operasi. Sebaliknya, bila kas sangat ketat, tempo bisa menyelamatkan. Prinsip: bayar tepat waktu sesuai kesepakatan, bicarakan lebih awal bila akan terlambat, dan jangan menahan pembayaran pemasok kecil dalam jangka lama. Hitungan ini ilustrasi; syarat tiap pemasok berbeda.',
          'Utang x Hubungan', 'Pemasok yang percaya memberi tempo, prioritas, dan kabar baik lebih dulu. Reputasi pembayar yang baik adalah aset.',
          'Diskon yang Dilewatkan (ilustrasi)', 'Pemilik selalu membayar di hari ke-30 dan melewatkan diskon 2%. Setelah menghitung, ia menyisihkan kas agar bisa membayar di hari ke-10 dan menghemat biaya yang setara puluhan persen per tahun.',
          'Hitung diskon bayar cepat dan jaga hubungan pemasok.',
          ['Daftar syarat pembayaran tiap pemasok.', 'Hitung nilai diskon bayar cepat yang kamu lewatkan.', 'Bicarakan lebih awal bila akan terlambat.'],
          {
            title: 'Dilema Diskon atau Tempo', context: 'Pemasok menawarkan 2/10 net 30 dan kasmu cukup, tetapi biasanya kamu membayar di hari ke-30.',
            dilemma: 'Apa yang kamu putuskan?',
            choices: [
              ['Menghitung nilai diskon, memastikan kas cukup, dan membayar di hari ke-10 bila lebih murah daripada biaya modalmu.', 'Kamu menghemat biaya tanpa mengganggu operasi.', 'Diskon bayar cepat sering bernilai tinggi.'],
              ['Selalu membayar di hari ke-30 tanpa menghitung.', 'Kamu melewatkan penghematan.', 'Hitung dulu.'],
              ['Menunda lebih dari 30 hari tanpa memberi kabar.', 'Hubungan dengan pemasok rusak.', 'Komunikasi menjaga kepercayaan.'],
            ],
          },
          [
            ['Syarat "2/10, net 30" berarti...', ['Diskon 2% bila dibayar dalam 10 hari, bayar penuh dalam 30', 'Diskon 10% dalam 2 hari', 'Bayar 30% dalam 10 hari', 'Tidak ada diskon'], 0, 'Potongan untuk pembayaran cepat.'],
            ['Biaya setahun melewatkan diskon 2/10 net 30 kira-kira...', ['3,7%', '37%', '73%', '370%'], 1, '2/98 x 365/20 = sekitar 37%.'],
          ],
        ),
      ],
    },
    {
      title: 'Siklus dan Prakiraan',
      lessons: [
        lesson(
          'kp-7-siklus', 'Siklus Konversi Kas: Berapa Hari Modalmu Tertahan?', 'Mahir', '7 min',
          'Siklus konversi kas mengukur berapa hari uang tertahan antara membayar bahan dan menerima pembayaran pelanggan. Memperpendek siklus melepaskan kas tanpa perlu menaikkan penjualan.',
          'Cash Conversion Cycle',
          'Seperti hitungan waktu dari menanam sampai panen dan menjual: selama itu kamu menanggung modalnya.',
          'Rumus: siklus konversi kas = hari persediaan + hari piutang (DSO) - hari utang usaha. Contoh ilustrasi: persediaan bertahan 20 hari, piutang 30 hari, utang dibayar setelah 25 hari. Siklus = 20 + 30 - 25 = 25 hari. Bila penjualan harian Rp 2 juta, kira-kira Rp 50 juta modal kerja tertahan (25 x 2 juta; perhitungan kasar karena memakai penjualan, bukan biaya). Cara memperpendek: persediaan lebih ramping, penagihan lebih cepat, atau tempo pemasok lebih panjang (tanpa merusak hubungan). Memperpendek siklus 5 hari membebaskan sekitar Rp 10 juta pada contoh ini. Hasil nyata berbeda tiap usaha dan bergantung pada data yang akurat.',
          'Siklus x Kecepatan', 'Pertumbuhan menuntut modal kerja. Usaha yang memperpendek siklusnya bisa tumbuh tanpa harus selalu mencari pinjaman.',
          'Dua Hari Penagihan, Jutaan Terbebas (ilustrasi)', 'Pemilik mempercepat penagihan dari 30 ke 25 hari dan menyederhanakan stok. Kas yang tertahan turun dan ia membiayai pertumbuhan tanpa pinjaman baru.',
          'Persingkat siklus dengan persediaan, penagihan, dan tempo pemasok.',
          ['Hitung hari persediaan, piutang, dan utang usahamu.', 'Hitung siklus konversi kas.', 'Pilih satu komponen untuk diperpendek.'],
          {
            title: 'Dilema Kas Seret', context: 'Penjualan naik tetapi kasmu makin seret karena modal tertahan.',
            dilemma: 'Apa yang kamu periksa?',
            choices: [
              ['Menghitung siklus konversi kas dan memperpendek komponen terbesar: stok, penagihan, atau tempo pemasok.', 'Kas terlepas dari dalam usaha.', 'Siklus menjelaskan mengapa kas seret.'],
              ['Mencari pinjaman besar tanpa menghitung.', 'Bunga menambah beban.', 'Periksa penyebab dulu.'],
              ['Menghentikan penjualan.', 'Kamu kehilangan peluang.', 'Perbaiki siklus, bukan hentikan penjualan.'],
            ],
          },
          [
            ['Siklus konversi kas = ...', ['Hari persediaan + hari piutang - hari utang', 'Hari persediaan - hari piutang', 'Hari utang saja', 'Laba x 365'], 0, 'Itu rumus dasarnya.'],
            ['Dengan 20, 30, dan 25 hari, siklusnya...', ['15', '20', '25', '75'], 2, '20 + 30 - 25 = 25.'],
          ],
        ),
        lesson(
          'kp-8-prakiraan', 'Prakiraan Kas Mingguan: Melihat Lubang Sebelum Terperosok', 'Mahir', '7 min',
          'Prakiraan kas mingguan menuliskan uang masuk dan keluar yang diperkirakan beberapa minggu ke depan sehingga kamu tahu minggu mana yang berisiko kekurangan, dan bisa bertindak lebih awal.',
          'Prakiraan Kas Rolling',
          'Seperti prakiraan cuaca untuk uangmu: kamu membawa payung sebelum hujan, bukan sesudah basah.',
          'Susun tabel: saldo awal, uang masuk yang diperkirakan (dari penjualan tunai dan penagihan piutang), uang keluar yang diperkirakan (bahan, gaji, sewa, cicilan, pajak), dan saldo akhir per minggu untuk 8 sampai 13 minggu. Contoh ilustrasi (juta rupiah): saldo awal 20; minggu 1: masuk 8, keluar 10, saldo 18; minggu 2: masuk 6, keluar 14, saldo 10; minggu 3: masuk 7, keluar 12, saldo 5; minggu 4: masuk 9, keluar 11, saldo 3. Saldo turun terus; bila saldo minimum yang kamu tetapkan 5, minggu 4 sudah di bawah. Tindakan: tagih piutang, tunda pembelian yang bisa ditunda, negosiasi tempo, atau siapkan pendanaan. Perbarui tiap minggu dengan kenyataan, dan jadikan prakiraan lebih pesimis sedikit pada penerimaan. Gunakan kalkulator Arus Kas di aplikasi untuk latihan.',
          'Prakiraan x Ketenangan', 'Kekurangan kas yang terlihat tiga minggu lebih awal adalah masalah yang bisa diatasi; yang terlihat besok adalah krisis.',
          'Minggu Keempat yang Terlihat dari Jauh (ilustrasi)', 'Dari prakiraan, pemilik melihat saldo menipis di minggu keempat. Ia menagih dua piutang lebih awal dan menunda pembelian peralatan, sehingga kas tidak pernah di bawah batas aman.',
          'Prakirakan mingguan, tetapkan saldo minimum, dan bertindak lebih awal.',
          ['Buat tabel prakiraan 8 minggu.', 'Tetapkan saldo minimum aman.', 'Perbarui tiap minggu dengan kenyataan.'],
          {
            title: 'Dilema Saldo Menipis', context: 'Prakiraan menunjukkan saldo turun di bawah batas aman dalam empat minggu.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mengambil tindakan sekarang: menagih piutang, menunda pengeluaran yang bisa ditunda, dan membicarakan tempo atau pendanaan sebelum mendesak.', 'Masalah ditangani saat masih banyak pilihan.', 'Peringatan dini memberi ruang bertindak.'],
              ['Menunggu sampai saldo benar-benar habis.', 'Pilihan menyempit dan biaya naik.', 'Terlambat bertindak mahal.'],
              ['Mengabaikan prakiraan karena hanya perkiraan.', 'Kamu kehilangan peringatan dini.', 'Perkiraan tetap berguna bila diperbarui.'],
            ],
          },
          [
            ['Saldo akhir minggu 1: 20 + 8 - 10 = ...', ['16', '18', '20', '22'], 1, 'Saldo awal ditambah masuk dikurangi keluar.'],
            ['Prakiraan kas sebaiknya diperbarui...', ['Sekali setahun', 'Tiap minggu', 'Tidak pernah', 'Setelah kehabisan'], 1, 'Agar mendekati kenyataan.'],
          ],
          'cashflow',
        ),
      ],
    },
  ],
});
