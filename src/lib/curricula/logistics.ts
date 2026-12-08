import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum logistik dan pengiriman untuk penjual daring dan toko kecil. Angka (rupiah, pesanan, persen) adalah
// ilustrasi hitung; tidak ada nama ekspedisi, tarif ongkir, atau aturan platform spesifik. Bukan nasihat hukum.
// Hak konsumen dan kebijakan retur mengikuti ketentuan yang berlaku dan dapat berubah.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Keuangan']);

export const LOGISTICS_CURRICULUM = buildPath({
  id: 'curriculum-logistik-pengiriman',
  topic: 'Logistik dan Pengiriman: Dari Pesanan sampai di Tangan Pelanggan',
  description:
    'Delapan pelajaran merapikan pengiriman usaha kecil: alur pesanan, biaya kirim dalam harga, kemasan kirim, memilih ekspedisi, risiko bayar di tempat, retur dan klaim kerusakan, ketepatan pengiriman, dan metrik perbaikan.',
  stages: [
    {
      title: 'Alur dan Biaya',
      lessons: [
        lesson(
          'lg-1-alur', 'Alur Pesanan dari Awal sampai Akhir', 'Pemula', '6 min',
          'Gambarkan setiap langkah pesanan: terima, cek stok, kemas, kirim, lacak, sampai pelanggan menerima. Titik yang tidak jelas adalah sumber kesalahan.',
          'Alur Pemenuhan Pesanan',
          'Seperti jalur estafet: tongkat paling sering jatuh saat berpindah tangan.',
          'Tulis alur dengan siapa yang bertanggung jawab di tiap langkah dan batas waktunya (mis. dikemas hari yang sama sebelum jam tertentu). Tambahkan titik cek: stok cocok, alamat lengkap, barang sesuai pesanan, nomor lacak dikirim ke pelanggan. Alur tertulis memudahkan melatih orang baru dan menemukan di mana pesanan sering tersangkut.',
          'Alur x Disiplin', 'Kesalahan kirim biasanya bukan karena orang malas, tetapi karena langkah tidak jelas.',
          'Pesanan yang Tertukar (ilustrasi)', 'Seorang penjual sering salah mengirim barang saat ramai. Setelah menambah satu titik cek sebelum menutup paket, kesalahan turun.',
          'Tulis langkah, pemilik, batas waktu, dan titik cek.',
          ['Gambar alur pesananmu.', 'Tandai langkah yang sering salah.', 'Tambah satu titik cek.'],
          {
            title: 'Dilema Salah Kirim', context: 'Dalam seminggu ada beberapa pesanan tertukar.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menelusuri alur dan menambah titik cek di langkah yang paling sering salah.', 'Kesalahan berkurang karena sebabnya ditutup.', 'Perbaiki proses.'],
              ['Memarahi pegawai.', 'Penyebab proses tetap ada.', 'Jangan hanya menyalahkan orang.'],
              ['Menganggapnya wajar.', 'Pelanggan kecewa.', 'Kesalahan bisa dicegah.'],
            ],
          },
          [
            ['Alur pesanan yang baik memiliki...', ['Langkah, penanggung jawab, dan titik cek', 'Hanya nama', 'Tanpa batas waktu', 'Tebakan'], 0, 'Kejelasan.'],
            ['Kesalahan kirim sering berasal dari...', ['Langkah yang tidak jelas', 'Cuaca saja', 'Warna kemasan', 'Nama produk'], 0, 'Proses.'],
          ],
        ),
        lesson(
          'lg-2-ongkir', 'Biaya Kirim dalam Harga: Gratis Ongkir Itu Tidak Gratis', 'Menengah', '7 min',
          'Ongkir gratis adalah biaya yang kamu tanggung. Hitung dampaknya pada margin sebelum menawarkannya.',
          'Biaya Pengiriman dan Margin',
          'Seperti menjamu tamu makan: tamu tidak membayar, tetapi uangnya tetap keluar dari kantongmu.',
          'Ilustrasi: 500 pesanan per bulan dengan ongkir yang kamu tanggung Rp 10.000 = Rp 5 juta. Bila laba kotor per pesanan Rp 30.000 (total Rp 15 juta), laba kotor setelah ongkir menjadi Rp 10 juta, turun sepertiga. Pilihan: ongkir gratis di atas belanja minimum, memasukkan sebagian ongkir ke harga, atau subsidi sebagian. Uji dampaknya pada jumlah pesanan dan nilai belanja, bukan hanya jumlah pesanan.',
          'Ongkir x Margin', 'Promo yang menaikkan pesanan tetapi menghapus laba bukan promo yang baik.',
          'Gratis Ongkir yang Menggerus Laba (ilustrasi)', 'Penjual memberi ongkir gratis untuk semua pesanan dan penjualan naik, tetapi labanya turun. Setelah memakai belanja minimum, nilai belanja naik dan laba pulih.',
          'Hitung ongkir yang kamu tanggung sebelum menawarkan gratis.',
          ['Hitung total ongkir yang kamu tanggung.', 'Hitung laba kotor sebelum dan sesudahnya.', 'Uji belanja minimum untuk ongkir gratis.'],
          {
            title: 'Dilema Ongkir Gratis', context: 'Pesaing menawarkan ongkir gratis untuk semua pesanan.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menghitung dampak pada margin dan menguji belanja minimum atau subsidi sebagian.', 'Menarik pembeli tanpa menghapus laba.', 'Hitung dulu.'],
              ['Meniru tanpa menghitung.', 'Laba bisa habis.', 'Hitung dulu.'],
              ['Mengabaikan ongkir.', 'Pembeli bisa pergi.', 'Ongkir memengaruhi keputusan.'],
            ],
          },
          [
            ['500 pesanan x Rp 10.000 = ...', ['Rp 500.000', 'Rp 5 juta', 'Rp 50 juta', 'Rp 1 juta'], 1, '500 x 10.000.'],
            ['Laba kotor 15 juta dikurangi ongkir 5 juta = ...', ['Rp 20 juta', 'Rp 10 juta', 'Rp 5 juta', 'Rp 15 juta'], 1, '15 - 5.'],
          ],
          'margin',
        ),
        lesson(
          'lg-3-kemas', 'Kemasan Kirim: Melindungi Tanpa Memboroskan', 'Menengah', '6 min',
          'Kemasan kirim harus cukup kuat agar barang tiba utuh, tetapi tidak berlebihan sehingga menambah biaya dan berat.',
          'Kemasan untuk Pengiriman',
          'Seperti membawa telur dalam tas: pelindung yang pas lebih baik daripada terlalu sedikit atau terlalu banyak.',
          'Sesuaikan kemasan dengan sifat barang (pecah, lembap, penyok). Uji dengan guncangan dan jatuh ringan. Hitung biaya kemasan per paket dan bandingkan dengan kerusakan yang dicegah. Ilustrasi: 1.000 paket, kerusakan 2% = 20 paket bernilai Rp 100.000 = Rp 2 juta; kemasan tambahan Rp 800 per paket = Rp 800.000 yang menurunkan kerusakan ke 0,5% (5 paket = Rp 500.000). Penghematan Rp 1,5 juta dikurangi Rp 800.000 = Rp 700.000. Ukuran dan berat juga memengaruhi ongkir.',
          'Kemasan x Biaya', 'Kemasan terbaik adalah yang total biayanya (kemasan, ongkir, kerusakan) paling rendah.',
          'Terlalu Tipis, Terlalu Tebal (ilustrasi)', 'Seorang penjual memakai kemasan tipis dan banyak barang rusak; yang lain memakai kemasan sangat tebal dan ongkirnya mahal. Keduanya menemukan ukuran yang pas lewat uji.',
          'Uji kemasan dan hitung total biaya.',
          ['Uji dua pilihan kemasan.', 'Catat kerusakan dan ongkir.', 'Pilih yang total biayanya terendah.'],
          {
            title: 'Dilema Kemasan Tambahan', context: 'Kemasan tambahan menurunkan kerusakan, tetapi menambah biaya.',
            dilemma: 'Bagaimana kamu memutuskan?',
            choices: [
              ['Membandingkan penghematan dari kerusakan yang berkurang dengan tambahan biaya kemasan dan ongkir.', 'Keputusan berdasar angka.', 'Hitung total.'],
              ['Memilih yang paling murah.', 'Kerusakan bisa lebih mahal.', 'Murah belum tentu hemat.'],
              ['Memilih yang paling tebal.', 'Ongkir dan biaya naik.', 'Berlebihan boros.'],
            ],
          },
          [
            ['Kerusakan 2% dari 1.000 paket = ...', ['2', '20', '200', '2.000'], 1, '1.000 x 0,02.'],
            ['20 paket x Rp 100.000 = ...', ['Rp 200.000', 'Rp 2 juta', 'Rp 20 juta', 'Rp 100.000'], 1, '20 x 100.000.'],
          ],
          'unit',
        ),
      ],
    },
    {
      title: 'Mitra dan Risiko',
      lessons: [
        lesson(
          'lg-4-ekspedisi', 'Memilih Jasa Pengiriman: Uji, Bandingkan, Sebar', 'Menengah', '6 min',
          'Bandingkan beberapa jasa pengiriman dari ketepatan, kerusakan, jangkauan, layanan klaim, dan biaya, bukan harga saja.',
          'Kriteria Memilih Ekspedisi',
          'Seperti memilih transportasi: yang tercepat belum tentu yang menjangkau tempat tujuan.',
          'Kumpulkan data nyata: ketepatan, kerusakan, kehilangan, dan kemudahan klaim dari beberapa pengiriman percobaan. Catat per tujuan karena kinerja bisa berbeda tiap daerah. Jangan bergantung pada satu jasa; siapkan cadangan untuk tujuan tertentu atau saat terjadi gangguan. Baca syarat penggantian kerugian dan asuransi barang; keduanya berbeda-beda dan dapat berubah.',
          'Mitra x Data', 'Keluhan pelanggan soal pengiriman tetap mampir ke namamu, bukan nama ekspedisi.',
          'Satu Jalur, Satu Gangguan (ilustrasi)', 'Seorang penjual hanya memakai satu jasa. Saat terjadi gangguan, banyak paket tertahan. Setelah punya jasa cadangan, ia tetap bisa mengirim.',
          'Uji beberapa jasa dan siapkan cadangan.',
          ['Kirim percobaan lewat dua atau tiga jasa.', 'Catat ketepatan dan kerusakan.', 'Siapkan jasa cadangan.'],
          {
            title: 'Dilema Jasa Termurah', context: 'Satu jasa menawarkan ongkir termurah tetapi sering terlambat.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Membandingkan data ketepatan dan kerusakan dan memakai jasa berbeda menurut kebutuhan.', 'Pelanggan lebih puas dan biaya terkendali.', 'Data menentukan.'],
              ['Memakai yang termurah saja.', 'Keluhan meningkat.', 'Harga bukan satu-satunya.'],
              ['Memakai yang paling mahal tanpa menghitung.', 'Biaya membengkak.', 'Hitung.'],
            ],
          },
          [
            ['Memilih ekspedisi sebaiknya berdasar...', ['Harga saja', 'Data ketepatan, kerusakan, dan klaim', 'Warna logo', 'Tebakan'], 1, 'Data nyata.'],
            ['Jasa cadangan berguna untuk...', ['Menambah masalah', 'Menghadapi gangguan', 'Menghindari catatan', 'Tidak ada'], 1, 'Ketahanan.'],
          ],
        ),
        lesson(
          'lg-5-cod', 'Bayar di Tempat (COD): Risiko dan Cara Mengelolanya', 'Menengah', '6 min',
          'COD memudahkan pembeli, tetapi menambah risiko pesanan gagal. Hitung biayanya dan atur syarat.',
          'Risiko Pembayaran di Tempat',
          'Seperti memasak untuk tamu yang belum tentu datang: bahan sudah dikeluarkan.',
          'Ilustrasi: 200 pesanan COD, 20 gagal (10%). Biaya kirim pulang-pergi Rp 24.000 x 20 = Rp 480.000, belum waktu, kemasan rusak, dan barang tertahan. Cara mengurangi: konfirmasi pesanan lewat pesan sebelum dikirim, batasi COD untuk area atau nilai tertentu, catat pelanggan yang sering gagal, dan tawarkan insentif pembayaran sebelum kirim. Jangan mengancam atau mempermalukan pelanggan; patuhi aturan platform dan perlindungan konsumen.',
          'COD x Risiko', 'Tingkat gagal COD harus masuk hitungan margin, bukan dianggap kebetulan.',
          'Paket yang Ditolak (ilustrasi)', 'Banyak paket COD ditolak di tujuan. Setelah menambah konfirmasi sebelum kirim, tingkat gagal turun dan biaya terpangkas.',
          'Konfirmasi sebelum kirim, batasi bila perlu, hitung tingkat gagal.',
          ['Hitung tingkat gagal COD.', 'Tambah langkah konfirmasi.', 'Tentukan batas area atau nilai COD.'],
          {
            title: 'Dilema Pesanan COD Meragukan', context: 'Sebuah pesanan COD bernilai besar datang dari pelanggan baru tanpa konfirmasi.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mengonfirmasi lewat pesan sebelum mengirim atau menawarkan pembayaran di muka.', 'Risiko gagal berkurang.', 'Konfirmasi dulu.'],
              ['Langsung mengirim.', 'Bisa gagal dan rugi.', 'Perlu konfirmasi.'],
              ['Menuduh pelanggan berbohong.', 'Merusak hubungan.', 'Jangan menuduh.'],
            ],
          },
          [
            ['20 dari 200 pesanan COD gagal. Persentasenya...', ['2%', '10%', '20%', '1%'], 1, '20/200.'],
            ['Biaya kirim pulang-pergi 24.000 x 20 = ...', ['Rp 48.000', 'Rp 480.000', 'Rp 4,8 juta', 'Rp 240.000'], 1, '24.000 x 20.'],
          ],
        ),
        lesson(
          'lg-6-retur', 'Retur dan Klaim Kerusakan: Jelas, Cepat, Adil', 'Menengah', '6 min',
          'Kebijakan retur yang jelas melindungi pelanggan dan dirimu. Siapkan bukti dan jalur klaim ke jasa pengiriman.',
          'Kebijakan Retur dan Klaim',
          'Seperti garansi: pelanggan tenang karena tahu aturannya, dan kamu terlindungi karena syaratnya tertulis.',
          'Tulis kebijakan: kondisi yang bisa diretur, batas waktu, siapa menanggung ongkir, dan cara proses. Minta bukti (foto atau video saat membuka paket) untuk klaim kerusakan, dan ajukan klaim ke jasa pengiriman sesuai syaratnya. Tanggapi cepat dan sopan; penggantian cepat sering lebih murah daripada sengketa panjang. Hak konsumen mengikuti ketentuan yang berlaku dan dapat berubah; kebijakanmu tidak boleh bertentangan dengannya. Untuk sengketa besar, tanyakan ke advokat.',
          'Retur x Kepercayaan', 'Cara kamu menangani masalah sering lebih diingat daripada masalah itu sendiri.',
          'Retur yang Dipersulit (ilustrasi)', 'Seorang penjual mempersulit retur sehingga pelanggan marah dan memberi ulasan buruk. Setelah prosesnya disederhanakan, ulasan membaik.',
          'Kebijakan jelas, bukti, dan proses cepat.',
          ['Tulis kebijakan retur satu halaman.', 'Minta bukti saat klaim.', 'Tanggapi dalam batas waktu yang kamu janjikan.'],
          {
            title: 'Dilema Barang Rusak', context: 'Pelanggan melaporkan barang rusak saat tiba dan menyertakan foto.',
            dilemma: 'Apa tanggapanmu?',
            choices: [
              ['Meminta maaf, memeriksa bukti, mengganti atau mengembalikan dana sesuai kebijakan, dan mengajukan klaim ke jasa pengiriman.', 'Pelanggan puas dan kerugian ditekan.', 'Cepat dan adil.'],
              ['Menolak tanpa memeriksa.', 'Pelanggan marah dan bisa melanggar hak.', 'Periksa dulu.'],
              ['Mengabaikan pesan.', 'Masalah membesar.', 'Tanggapi.'],
            ],
          },
          [
            ['Kebijakan retur sebaiknya...', ['Tidak ada', 'Jelas dan tertulis', 'Berubah tiap hari', 'Rahasia'], 1, 'Kejelasan.'],
            ['Bukti kerusakan membantu...', ['Klaim ke jasa pengiriman', 'Menyembunyikan', 'Menolak semua', 'Tidak ada'], 0, 'Dasar klaim.'],
          ],
        ),
      ],
    },
    {
      title: 'Ketepatan dan Perbaikan',
      lessons: [
        lesson(
          'lg-7-ketepatan', 'Ketepatan Pengiriman: Janji yang Bisa Ditepati', 'Menengah', '6 min',
          'Tetapkan janji waktu kirim yang realistis dan ukur seberapa sering kamu menepatinya.',
          'Janji Waktu dan Ketepatan',
          'Seperti jadwal kereta: nilainya bukan pada janji tercepat, tetapi pada ketepatan yang bisa diandalkan.',
          'Tentukan janji (mis. dikemas dalam 1 hari kerja, tiba 2 sampai 4 hari). Ukur: persen pesanan yang dikemas tepat waktu. Ilustrasi: 190 dari 200 tepat waktu = 95%. Cari penyebab keterlambatan (stok, kekurangan tenaga, jam cut-off) dan perbaiki. Beri kabar proaktif saat ada keterlambatan.',
          'Ketepatan x Kepercayaan', 'Pelanggan memaafkan keterlambatan yang diberi kabar, tetapi tidak memaafkan diam.',
          'Janji Besok, Datang Lusa (ilustrasi)', 'Penjual menjanjikan "besok sampai" tanpa dasar. Setelah menyesuaikan janji dan memberi kabar, keluhan turun.',
          'Janji realistis, ukur ketepatan, beri kabar.',
          ['Tentukan janji waktu.', 'Hitung persen tepat waktu.', 'Kirim kabar otomatis saat terlambat.'],
          {
            title: 'Dilema Janji Cepat', context: 'Kamu ingin menjanjikan pengiriman sangat cepat agar menarik pembeli.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menjanjikan waktu yang bisa ditepati dan memberi kabar bila ada kendala.', 'Kepercayaan terjaga.', 'Realistis.'],
              ['Menjanjikan yang tidak mungkin.', 'Kecewa dan ulasan buruk.', 'Jangan berlebihan.'],
              ['Tidak menyebut waktu.', 'Pelanggan bingung.', 'Beri kejelasan.'],
            ],
          },
          [
            ['190 dari 200 tepat waktu = ...', ['90%', '95%', '19%', '99%'], 1, '190/200.'],
            ['Saat terlambat, sebaiknya...', ['Diam', 'Memberi kabar', 'Menyalahkan', 'Menghapus pesan'], 1, 'Proaktif.'],
          ],
        ),
        lesson(
          'lg-8-metrik', 'Metrik Logistik: Biaya per Pesanan dan Perbaikan Berkala', 'Mahir', '7 min',
          'Pantau beberapa angka sederhana setiap minggu: biaya per pesanan, persen tepat waktu, persen rusak, dan persen retur.',
          'Dasbor Logistik Sederhana',
          'Seperti panel indikator mobil: beberapa lampu kecil cukup untuk tahu kapan harus berhenti.',
          'Biaya per pesanan = ongkir yang ditanggung + kemasan + tenaga pengemasan. Ilustrasi: Rp 6.000 + Rp 3.000 + Rp 4.000 = Rp 13.000. Tinjau tren mingguan, pilih satu masalah terbesar untuk diperbaiki per bulan, dan catat hasilnya. Hindari mengejar terlalu banyak angka; lihat pola, bukan satu minggu saja.',
          'Metrik x Perbaikan', 'Yang diukur berkala cenderung membaik; yang tidak diukur cenderung memburuk diam-diam.',
          'Angka yang Tidak Pernah Dilihat (ilustrasi)', 'Pemilik tidak tahu bahwa biaya per pesanan naik perlahan. Setelah memantau mingguan, ia menemukan kemasan yang berlebihan dan memperbaikinya.',
          'Pilih beberapa angka, pantau mingguan, perbaiki satu per satu.',
          ['Hitung biaya per pesanan.', 'Catat persen tepat waktu, rusak, dan retur.', 'Pilih satu perbaikan bulan ini.'],
          {
            title: 'Dilema Banyak Masalah', context: 'Kamu menemukan banyak masalah logistik sekaligus.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memilih satu masalah dengan dampak terbesar, memperbaikinya, lalu mengukur hasilnya.', 'Kemajuan nyata dan terukur.', 'Fokus.'],
              ['Memperbaiki semuanya sekaligus.', 'Tidak ada yang tuntas.', 'Terlalu tersebar.'],
              ['Tidak mengukur apa pun.', 'Tidak tahu kemajuan.', 'Ukur.'],
            ],
          },
          [
            ['6.000 + 3.000 + 4.000 = ...', ['Rp 10.000', 'Rp 13.000', 'Rp 12.000', 'Rp 7.000'], 1, 'Jumlahkan.'],
            ['Perbaikan terbaik dimulai dari...', ['Semua masalah', 'Satu masalah berdampak terbesar', 'Tidak ada', 'Tebakan'], 1, 'Fokus.'],
          ],
          'unit',
        ),
      ],
    },
  ],
});
