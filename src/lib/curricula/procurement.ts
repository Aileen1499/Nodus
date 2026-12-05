import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum pengadaan dan hubungan dengan pemasok untuk usaha kecil. Angka adalah ilustrasi hitung. Bukan nasihat
// hukum atau pajak. Perjanjian pembelian bernilai besar perlu ditinjau advokat; jalur ini menolak suap, komisi
// tersembunyi, dan benturan kepentingan, dan tidak menyebut pemasok, produk, atau harga tertentu.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Keuangan']);

export const PROCUREMENT_CURRICULUM = buildPath({
  id: 'curriculum-pengadaan-pemasok',
  topic: 'Pengadaan dan Pemasok: Membeli dengan Cerdas dan Jujur',
  description:
    'Delapan pelajaran membeli bahan dan barang usaha dengan cerdas: menilai pemasok, menghitung total biaya sebenarnya, bernegosiasi syarat selain harga, menyebar risiko pemasok, memeriksa mutu saat barang diterima, menentukan jumlah pesanan, pesanan tertulis, dan menjaga hubungan yang jujur dan tahan lama.',
  stages: [
    {
      title: 'Menilai dan Menghitung',
      lessons: [
        lesson(
          'pg-1-menilai', 'Menilai Pemasok: Lebih dari Sekadar Harga Termurah', 'Pemula', '6 min',
          'Pemasok yang baik memenuhi mutu, ketepatan waktu, jumlah, dan layanan. Harga hanya satu dari beberapa kriteria.',
          'Kriteria Pemilihan Pemasok',
          'Seperti memilih rekan kerja: yang murah tetapi sering terlambat bisa mahal dalam jangka panjang.',
          'Kriteria umum: mutu konsisten, ketepatan pengiriman, kemampuan memenuhi jumlah, kejelasan syarat pembayaran, responsivitas saat ada masalah, dan rekam jejak. Buat tabel penilaian sederhana dengan bobot sesuai kebutuhanmu, lalu uji dengan pesanan percobaan. Minta referensi dan lihat contoh barang sebelum komitmen besar.',
          'Pemasok x Risiko', 'Pemasok adalah perpanjangan usahamu. Keterlambatan atau cacat mereka menjadi masalahmu di hadapan pelanggan.',
          'Murah tetapi Sering Terlambat (ilustrasi)', 'Pemilik memilih pemasok termurah, tetapi pengiriman sering terlambat sehingga ia kehabisan stok dan kehilangan penjualan. Setelah menilai dengan beberapa kriteria, ia berpindah ke pemasok yang lebih andal.',
          'Nilai beberapa kriteria dan uji dengan pesanan percobaan.',
          ['Tulis lima kriteria pemasokmu.', 'Beri bobot dan nilai tiap pemasok.', 'Lakukan pesanan percobaan kecil.'],
          {
            title: 'Dilema Pemasok Termurah', context: 'Satu pemasok menawarkan harga terendah tetapi tanpa rekam jejak.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menilai dengan beberapa kriteria dan mencoba pesanan kecil sebelum komitmen besar.', 'Kamu menilai kenyataan dengan risiko kecil.', 'Uji sebelum percaya.'],
              ['Langsung memesan banyak karena murah.', 'Risiko mutu dan keterlambatan besar.', 'Harga bukan satu-satunya ukuran.'],
              ['Menolak karena belum dikenal tanpa mencoba.', 'Bisa melewatkan pemasok baik.', 'Uji kecil.'],
            ],
          },
          [
            ['Kriteria pemasok yang baik meliputi...', ['Harga saja', 'Mutu, ketepatan, jumlah, dan layanan', 'Warna kemasan', 'Nama pemasok'], 1, 'Beberapa kriteria.'],
            ['Sebelum komitmen besar, sebaiknya...', ['Langsung memborong', 'Pesanan percobaan kecil', 'Menolak', 'Tidak memeriksa'], 1, 'Uji kecil.'],
          ],
        ),
        lesson(
          'pg-2-totalbiaya', 'Total Biaya Sebenarnya: Harga Murah Belum Tentu Murah', 'Menengah', '7 min',
          'Hitung biaya per unit yang benar-benar bisa dijual, termasuk cacat, ongkir, keterlambatan, dan biaya penanganan.',
          'Total Biaya Pembelian',
          'Seperti membeli sepatu murah yang cepat rusak: kamu membeli lagi dan akhirnya membayar lebih.',
          'Ilustrasi: pemasok A menjual Rp 10.000 per unit dengan 5% cacat; biaya per unit baik = 10.000 / 0,95 = sekitar Rp 10.526. Pemasok B menjual Rp 10.400 dengan 1% cacat; biaya per unit baik = 10.400 / 0,99 = sekitar Rp 10.505. B sedikit lebih murah dalam kenyataan, belum menghitung keluhan dan waktu. Tambahkan ongkir, biaya penanganan, dan keterlambatan bila ada.',
          'Biaya x Mutu', 'Cacat dan keterlambatan adalah biaya tersembunyi yang tidak tampak di daftar harga.',
          'Selisih Tipis yang Terbalik (ilustrasi)', 'Pemilik memilih harga lebih rendah tanpa menghitung cacat. Setelah dihitung total biayanya, pemasok yang tampak lebih mahal ternyata lebih murah.',
          'Bandingkan biaya per unit yang bisa dijual, bukan harga di daftar.',
          ['Catat tingkat cacat tiap pemasok.', 'Hitung biaya per unit baik.', 'Masukkan ongkir dan waktu penanganan.'],
          {
            title: 'Dilema Dua Penawaran', context: 'Dua pemasok menawarkan harga berbeda dengan tingkat cacat berbeda.',
            dilemma: 'Bagaimana kamu membandingkan?',
            choices: [
              ['Menghitung biaya per unit yang baik dengan memasukkan cacat dan biaya lain.', 'Kamu memilih yang benar-benar lebih murah.', 'Total biaya mengungkap kenyataan.'],
              ['Memilih yang harga daftarnya terendah.', 'Bisa lebih mahal dalam praktik.', 'Harga daftar menyesatkan.'],
              ['Memilih berdasarkan perasaan.', 'Keputusan tidak berdasar.', 'Gunakan angka.'],
            ],
          },
          [
            ['Harga 10.000 dengan cacat 5%. Biaya per unit baik kira-kira...', ['Rp 9.500', 'Rp 10.526', 'Rp 10.000', 'Rp 11.000'], 1, '10.000/0,95.'],
            ['Harga 10.400 dengan cacat 1% memberi biaya per unit baik kira-kira...', ['Rp 10.505', 'Rp 10.000', 'Rp 10.400', 'Rp 9.900'], 0, '10.400/0,99.'],
          ],
          'unit',
        ),
        lesson(
          'pg-3-syarat', 'Negosiasi Syarat: Tempo, Jumlah, dan Pengiriman', 'Menengah', '6 min',
          'Harga bukan satu-satunya yang bisa dinegosiasikan. Tempo bayar, jadwal pengiriman, retur, dan jumlah minimum juga berharga.',
          'Syarat Selain Harga',
          'Seperti menawar paket liburan: bukan hanya harga, tetapi apa saja yang termasuk.',
          'Syarat yang sering bernilai: tempo pembayaran (tempo 30 hari pada pembelian Rp 20 juta berarti kamu memakai Rp 20 juta pemasok selama 30 hari tanpa bunga), kebijakan retur barang cacat, jadwal pengiriman tetap, jumlah pesanan minimum, dan harga untuk pembelian berulang. Tawarkan imbalan yang adil: pesanan rutin, pembayaran tepat waktu. Jangan berjanji yang tidak bisa kamu tepati.',
          'Syarat x Kas', 'Tempo yang baik sama dengan pendanaan murah bagi kasmu.',
          'Diskon Kecil, Tempo Besar (ilustrasi)', 'Pemilik berhenti menawar harga dan malah meminta tempo 30 hari dengan imbalan pesanan rutin. Kasnya jauh lebih longgar daripada sekadar potongan kecil.',
          'Negosiasikan paket syarat, bukan hanya harga.',
          ['Daftar syarat yang berharga bagimu.', 'Siapkan imbalan yang adil.', 'Catat kesepakatan secara tertulis.'],
          {
            title: 'Dilema Mengejar Diskon', context: 'Pemasok tidak mau menurunkan harga lagi, tetapi terbuka pada syarat lain.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Meminta tempo, retur barang cacat, atau jadwal tetap sebagai imbalan pesanan rutin.', 'Kas dan risiko membaik tanpa harga turun.', 'Syarat lain juga bernilai.'],
              ['Terus menekan harga hingga hubungan memburuk.', 'Pemasok enggan melayani baik.', 'Hubungan penting.'],
              ['Menyerah tanpa meminta apa pun.', 'Kamu melewatkan nilai.', 'Minta paket yang adil.'],
            ],
          },
          [
            ['Tempo 30 hari pada pembelian Rp 20 juta berarti...', ['Kehilangan 20 juta', 'Memakai uang pemasok 30 hari', 'Membayar bunga', 'Tidak berpengaruh'], 1, 'Pendanaan sementara.'],
            ['Imbalan adil untuk tempo adalah...', ['Pembayaran terlambat', 'Pesanan rutin dan bayar tepat waktu', 'Janji kosong', 'Ancaman'], 1, 'Imbalan nyata.'],
          ],
        ),
      ],
    },
    {
      title: 'Risiko dan Mutu',
      lessons: [
        lesson(
          'pg-4-sebar', 'Menyebar Risiko: Jangan Bergantung pada Satu Pemasok', 'Menengah', '6 min',
          'Bila satu pemasok berhenti, usahamu bisa berhenti. Siapkan cadangan untuk bahan yang penting.',
          'Diversifikasi Pemasok',
          'Seperti punya lebih dari satu jalan pulang: macet di satu jalur, kamu pindah ke jalur lain.',
          'Identifikasi bahan kritis dan hitung ketergantungan. Ilustrasi: dari pembelian Rp 20 juta, Rp 14 juta dari satu pemasok berarti 70% bergantung pada satu pihak. Siapkan pemasok kedua yang sudah dicoba, beli sedikit secara rutin agar hubungan hangat, dan simpan stok pengaman untuk bahan kritis. Jangan memecah terlalu banyak sehingga kehilangan daya tawar dan melelahkan mengelola.',
          'Pemasok x Ketahanan', 'Ketergantungan tunggal tampak efisien sampai terjadi gangguan.',
          'Pemasok Tunggal yang Berhenti (ilustrasi)', 'Pemasok utama berhenti mendadak dan pemilik kesulitan menemukan pengganti. Setelah itu ia selalu memiliki pemasok cadangan yang sudah diuji.',
          'Punya cadangan yang sudah dicoba untuk bahan kritis.',
          ['Hitung persentase pembelian per pemasok.', 'Tentukan bahan kritis.', 'Uji satu pemasok cadangan.'],
          {
            title: 'Dilema Pemasok Satu-satunya', context: 'Sebagian besar bahan kritismu berasal dari satu pemasok.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mencoba pemasok kedua dalam jumlah kecil dan menyimpan stok pengaman bahan kritis.', 'Risiko gangguan berkurang.', 'Cadangan menyelamatkan.'],
              ['Tetap pada satu pemasok.', 'Gangguan menghentikan usaha.', 'Ketergantungan berisiko.'],
              ['Memecah ke sepuluh pemasok.', 'Sulit dikelola dan daya tawar turun.', 'Seimbangkan.'],
            ],
          },
          [
            ['14 juta dari 20 juta bergantung pada satu pemasok. Persentasenya...', ['14%', '40%', '70%', '140%'], 2, '14/20.'],
            ['Untuk bahan kritis sebaiknya...', ['Tanpa cadangan', 'Ada pemasok cadangan teruji', 'Satu pemasok saja', 'Stok nol'], 1, 'Cadangan menurunkan risiko.'],
          ],
        ),
        lesson(
          'pg-5-terima', 'Memeriksa Barang Saat Diterima', 'Menengah', '6 min',
          'Periksa barang saat tiba, sebelum membayar penuh atau memakainya. Masalah yang ditemukan cepat lebih mudah diselesaikan.',
          'Pemeriksaan Penerimaan',
          'Seperti membuka paket di depan kurir: bila ada yang rusak, kamu langsung bisa melapor.',
          'Praktik: cocokkan jumlah dengan surat jalan dan pesanan; periksa tampilan dan mutu; ambil sampel acak bila jumlah besar. Ilustrasi: periksa 20 dari 200 unit, 2 cacat berarti 2/20 = 10% di sampel; bila melebihi batas yang kamu tetapkan, periksa lebih banyak atau tolak. Catat dan foto temuan, segera hubungi pemasok, dan simpan bukti. Sampel kecil memberi perkiraan, bukan kepastian.',
          'Penerimaan x Disiplin', 'Cacat yang ketahuan setelah dipakai atau dijual jauh lebih mahal.',
          'Dus yang Tidak Dibuka (ilustrasi)', 'Barang langsung disimpan tanpa diperiksa. Cacat baru terlihat saat pelanggan mengeluh, dan pemasok menolak klaim karena sudah terlambat. Setelah dibiasakan memeriksa saat tiba, klaim berhasil.',
          'Periksa saat tiba, catat, dan laporkan segera.',
          ['Buat daftar periksa penerimaan.', 'Tetapkan batas cacat yang bisa diterima.', 'Foto dan catat temuan.'],
          {
            title: 'Dilema Barang Tiba Banyak', context: 'Satu kiriman besar tiba dan stafmu ingin langsung menyimpannya agar cepat.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mencocokkan jumlah dan memeriksa sampel acak dulu, mencatat temuan, dan melapor bila bermasalah.', 'Masalah terdeteksi saat masih bisa diklaim.', 'Periksa sebelum simpan.'],
              ['Menyimpan tanpa memeriksa.', 'Cacat terlambat diketahui.', 'Periksa saat tiba.'],
              ['Menolak seluruh kiriman tanpa memeriksa.', 'Bisa merugikan hubungan dan waktu.', 'Periksa dengan fakta.'],
            ],
          },
          [
            ['Sampel 20, cacat 2. Persentasenya...', ['2%', '10%', '20%', '1%'], 1, '2/20.'],
            ['Masalah barang sebaiknya dilaporkan...', ['Segera, dengan bukti', 'Setahun kemudian', 'Tidak perlu', 'Tanpa bukti'], 0, 'Cepat dan berbukti.'],
          ],
        ),
        lesson(
          'pg-6-jumlah', 'Berapa Banyak Memesan? Biaya Pesan dan Biaya Simpan', 'Mahir', '7 min',
          'Pesan sedikit-sedikit menambah biaya pesan; pesan banyak menambah biaya simpan dan risiko. Cari titik seimbang.',
          'Jumlah Pesanan Seimbang',
          'Seperti belanja bulanan: terlalu sering memakan ongkos perjalanan, terlalu banyak memenuhi gudang.',
          'Ilustrasi: kebutuhan 1.200 unit per tahun, biaya tiap pemesanan Rp 50.000, biaya simpan Rp 2.000 per unit per tahun. Opsi A: pesan 100 per kali = 12 pesanan x 50.000 = 600.000, rata-rata stok 50 x 2.000 = 100.000, total 700.000. Opsi B: pesan 200 per kali = 6 pesanan x 50.000 = 300.000, rata-rata stok 100 x 2.000 = 200.000, total 500.000. B lebih murah. Pertimbangkan juga masa simpan, tempat, dan kas.',
          'Pesanan x Kas', 'Stok berlebih mengikat kas; stok kurang menghentikan penjualan. Hitung agar tahu titiknya.',
          'Sering Memesan, Boros Ongkos (ilustrasi)', 'Pemilik memesan sedikit-sedikit tiap minggu dan ongkos kirim menumpuk. Setelah menghitung, ia menggabungkan pesanan menjadi dua minggu sekali.',
          'Hitung total biaya pesan dan simpan.',
          ['Hitung biaya tiap pemesanan.', 'Hitung biaya simpan per unit.', 'Bandingkan dua atau tiga ukuran pesanan.'],
          {
            title: 'Dilema Ukuran Pesanan', context: 'Kamu bingung memesan sedikit-sedikit atau sekaligus banyak.',
            dilemma: 'Bagaimana kamu memutuskan?',
            choices: [
              ['Menghitung total biaya pesan dan simpan untuk beberapa ukuran, lalu mempertimbangkan masa simpan dan kas.', 'Keputusan berdasar angka.', 'Cari titik seimbang.'],
              ['Selalu memesan sebanyak mungkin.', 'Stok dan kas terbebani.', 'Berlebih mahal.'],
              ['Selalu memesan sedikit.', 'Biaya pesan menumpuk.', 'Hitung dulu.'],
            ],
          },
          [
            ['Opsi A: 12 pesanan x 50.000 = ...', ['Rp 60.000', 'Rp 600.000', 'Rp 6 juta', 'Rp 50.000'], 1, '12 x 50.000.'],
            ['Total biaya opsi B (300.000 + 200.000)...', ['Rp 500.000', 'Rp 700.000', 'Rp 100.000', 'Rp 300.000'], 0, 'Jumlahkan.'],
          ],
          'inventory',
        ),
      ],
    },
    {
      title: 'Kesepakatan dan Etika',
      lessons: [
        lesson(
          'pg-7-po', 'Pesanan Tertulis dan Kesepakatan yang Jelas', 'Menengah', '6 min',
          'Pesanan tertulis menghindari salah paham soal jumlah, harga, jadwal, dan syarat. Untuk kesepakatan besar, minta advokat meninjau.',
          'Surat Pesanan dan Syarat',
          'Seperti struk belanja: kedua pihak punya catatan yang sama.',
          'Surat pesanan minimal memuat: tanggal, pihak, barang dan spesifikasi, jumlah, harga, jadwal dan tempat pengiriman, syarat pembayaran, serta kebijakan retur dan cacat. Simpan konfirmasi pemasok. Untuk perjanjian pasokan jangka panjang, eksklusivitas, atau nilai besar, minta advokat meninjau; aturannya dapat berbeda tiap kasus. Jalur ini tidak memberi nasihat hukum.',
          'Pesanan x Kejelasan', 'Kesepakatan lisan mudah diingat berbeda. Catatan menjaga hubungan baik.',
          'Spesifikasi yang Berbeda di Kepala (ilustrasi)', 'Pemilik dan pemasok punya pemahaman berbeda soal ukuran barang. Karena tidak tertulis, mereka berselisih. Setelah memakai surat pesanan dengan spesifikasi jelas, selisih berkurang.',
          'Tulis spesifikasi, jumlah, harga, jadwal, dan syarat.',
          ['Buat templat surat pesanan.', 'Simpan konfirmasi pemasok.', 'Minta advokat meninjau perjanjian besar.'],
          {
            title: 'Dilema Janji Lisan', context: 'Pemasok menawarkan syarat bagus lewat percakapan, tetapi tidak mau menuliskannya.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Meminta syarat dituliskan dan dikonfirmasi bersama sebelum memesan banyak.', 'Kedua pihak punya pegangan.', 'Tertulis mencegah salah paham.'],
              ['Percaya begitu saja.', 'Bila berselisih tidak ada bukti.', 'Catatan penting.'],
              ['Membatalkan semua kerja sama.', 'Bisa melewatkan pemasok baik.', 'Minta dituliskan dulu.'],
            ],
          },
          [
            ['Surat pesanan sebaiknya memuat...', ['Hanya nama', 'Barang, jumlah, harga, jadwal, syarat', 'Cerita', 'Tidak ada'], 1, 'Rinci dan jelas.'],
            ['Perjanjian pasokan bernilai besar sebaiknya...', ['Dihindari catatan', 'Ditinjau advokat', 'Disembunyikan', 'Dipalsukan'], 1, 'Aturan berbeda tiap kasus.'],
          ],
        ),
        lesson(
          'pg-8-etika', 'Hubungan Jangka Panjang dan Etika Pembelian', 'Mahir', '7 min',
          'Hubungan baik dibangun dari pembayaran tepat waktu dan kejujuran. Tolak komisi tersembunyi, suap, dan benturan kepentingan.',
          'Etika dan Kemitraan Pemasok',
          'Seperti pertemanan: kepercayaan tumbuh dari menepati janji, dan hilang karena satu pengkhianatan.',
          'Praktik baik: bayar tepat waktu, komunikasikan perubahan lebih awal, beri umpan balik jujur, dan hargai kerja sama. Etika: jangan menerima atau memberi "uang pelicin" atau komisi diam-diam untuk menentukan pemenang pembelian; itu merusak kepercayaan dan dapat berkonsekuensi hukum. Bila ada pegawai yang membeli, pisahkan peran pemilih pemasok dan pemberi persetujuan, dan wajibkan melaporkan hubungan keluarga dengan pemasok. Pelaporan dan hukum soal gratifikasi tunduk pada aturan yang berlaku; konsultasikan bila ragu.',
          'Pembelian x Integritas', 'Satu praktik curang dalam pembelian bisa menggerogoti laba dan budaya tim sekaligus.',
          'Komisi Diam-diam (ilustrasi)', 'Seorang staf pembelian menerima imbalan pribadi dari pemasok sehingga pemilik membayar lebih mahal. Setelah pemilik memisahkan peran dan membandingkan penawaran, kebocoran itu berhenti.',
          'Bayar tepat waktu, bersikap jujur, pisahkan peran.',
          ['Buat aturan hadiah dan benturan kepentingan.', 'Pisahkan peran pemilih dan penyetuju.', 'Bayar pemasok tepat waktu.'],
          {
            title: 'Dilema Imbalan dari Pemasok', context: 'Seorang pemasok menawarkan imbalan pribadi bila kamu selalu memilihnya.',
            dilemma: 'Apa tanggapanmu?',
            choices: [
              ['Menolak, memilih berdasarkan mutu dan total biaya, dan menetapkan aturan agar tim juga menolak.', 'Integritas dan laba terjaga.', 'Imbalan tersembunyi merusak.'],
              ['Menerima karena tidak ada yang tahu.', 'Berisiko hukum dan merusak kepercayaan.', 'Tolak praktik curang.'],
              ['Menerima lalu memilih yang termurah saja.', 'Tetap benturan kepentingan.', 'Jangan menerima.'],
            ],
          },
          [
            ['Imbalan pribadi untuk memenangkan pembelian itu...', ['Wajar', 'Benturan kepentingan yang ditolak', 'Wajib', 'Hak pembeli'], 1, 'Merusak kejujuran.'],
            ['Cara menjaga hubungan pemasok adalah...', ['Telat membayar', 'Membayar tepat waktu dan jujur', 'Menghindari komunikasi', 'Menyalahkan'], 1, 'Kepercayaan.'],
          ],
        ),
      ],
    },
  ],
});
