import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum mengelola toko fisik skala kecil. Angka (rupiah, persen, unit) adalah ilustrasi hitung. Bukan nasihat
// hukum atau pajak. Izin usaha, perlindungan konsumen, dan aturan pajak diatur ketentuan yang berlaku dan dapat berubah.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Psikologi']);

export const RETAIL_STORE_CURRICULUM = buildPath({
  id: 'curriculum-ritel-toko-fisik',
  topic: 'Ritel Toko Fisik: Barang, Tata Letak, dan Kasir yang Rapi',
  description:
    'Delapan pelajaran mengelola toko fisik skala kecil: memilih lokasi dan pelanggan, memilih produk dan stok, harga dan margin ritel, tata letak dan display yang jujur, stok opname dan susut, kasir dan pencatatan, layanan dan pelanggan setia, serta menilai produktivitas ruang dan sewa.',
  stages: [
    {
      title: 'Lokasi, Produk, dan Harga',
      lessons: [
        lesson(
          'rt-1-lokasi', 'Lokasi dan Pelanggan: Di Mana dan untuk Siapa', 'Pemula', '6 min',
          'Lokasi yang baik adalah yang dilewati calon pelanggan yang tepat. Hitung dulu sebelum menandatangani sewa.',
          'Memilih Lokasi Toko',
          'Seperti memancing: letak umpan penting, tetapi yang utama adalah ikan yang kamu cari ada di sana.',
          'Pertimbangkan: siapa pelangganmu dan di mana mereka lewat; kemudahan akses dan parkir; keberadaan pesaing dan toko pelengkap; jam ramai; serta biaya sewa dan kontrak. Amati lokasi pada hari dan jam berbeda, hitung orang yang lewat dan berhenti. Perkirakan penjualan realistis lalu cek apakah sewa masih masuk akal. Perjanjian sewa adalah dokumen hukum mengikat; minta advokat meninjau bila nilainya besar.',
          'Lokasi x Data', 'Lokasi ramai belum tentu cocok: lihat siapa yang lewat dan apakah mereka membeli yang kamu jual.',
          'Ramai tetapi Salah Sasaran (ilustrasi)', 'Seorang pemilik membuka toko di jalan sangat ramai, tetapi yang lewat sebagian besar kendaraan cepat dan bukan pembeli. Setelah menghitung pengunjung yang berhenti, ia menyadari lokasinya kurang cocok.',
          'Amati dan hitung sebelum menyewa.',
          ['Amati calon lokasi pada tiga waktu berbeda.', 'Hitung orang yang lewat dan yang berhenti.', 'Hitung sewa dibanding perkiraan penjualan.'],
          {
            title: 'Dilema Lokasi Ramai', context: 'Sebuah tempat sangat ramai tetapi sewanya mahal, dan kamu belum tahu apakah pejalan kaki akan membeli.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mengamati dan menghitung pengunjung yang berhenti, lalu menghitung apakah sewa masuk akal dengan penjualan realistis.', 'Keputusan berdasar data.', 'Hitung sebelum berkomitmen.'],
              ['Menyewa karena ramai.', 'Sewa bisa melebihi kemampuan.', 'Ramai belum tentu membeli.'],
              ['Menolak tanpa mengecek.', 'Bisa melewatkan lokasi bagus.', 'Cek dulu.'],
            ],
          },
          [
            ['Lokasi yang baik adalah yang...', ['Termurah', 'Dilewati calon pelanggan yang tepat', 'Terjauh', 'Tanpa pesaing mana pun'], 1, 'Kecocokan pelanggan.'],
            ['Perjanjian sewa bernilai besar sebaiknya...', ['Ditandatangani cepat', 'Ditinjau advokat', 'Diabaikan', 'Disembunyikan'], 1, 'Dokumen mengikat.'],
          ],
        ),
        lesson(
          'rt-2-produk', 'Memilih Produk dan Mengatur Stok', 'Menengah', '6 min',
          'Ruang dan modal terbatas. Fokus pada produk yang perputarannya baik, dan batasi produk yang lambat.',
          'Perputaran dan Prioritas Produk',
          'Seperti rak bumbu dapur: yang sering dipakai di depan, yang jarang dipakai jangan memenuhi tempat.',
          'Catat penjualan tiap produk. Biasanya sebagian kecil produk menyumbang sebagian besar omzet (ilustrasi: 20% produk menyumbang 80% omzet; polanya bervariasi). Pastikan produk utama selalu tersedia, kurangi yang lambat, dan uji produk baru dalam jumlah kecil. Stok lambat laku mengikat kas dan memakan ruang. Tetapkan batas stok minimum untuk pemesanan ulang.',
          'Produk x Kas', 'Setiap rak yang diisi barang lambat adalah uang yang tidak bekerja.',
          'Rak Penuh, Kas Kosong (ilustrasi)', 'Toko memiliki banyak produk tetapi kasnya selalu tipis. Setelah ditinjau, banyak modal tertahan pada barang yang jarang terjual. Ia mengurangi variasi dan fokus pada yang cepat laku.',
          'Utamakan yang cepat laku, uji yang baru kecil-kecilan.',
          ['Rangking produk menurut omzet.', 'Tandai stok yang lambat laku.', 'Tetapkan batas pesan ulang produk utama.'],
          {
            title: 'Dilema Produk Baru', context: 'Seorang pemasok menawarkan produk baru dalam jumlah besar dengan diskon.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mengambil sedikit untuk diuji dulu dan menambah bila terbukti laku.', 'Risiko stok mati kecil.', 'Uji kecil sebelum skala besar.'],
              ['Mengambil banyak karena diskon.', 'Bisa menjadi stok mati.', 'Diskon bukan alasan.'],
              ['Menolak semua produk baru.', 'Kamu tidak belajar.', 'Uji kecil.'],
            ],
          },
          [
            ['Stok lambat laku...', ['Tidak merugikan', 'Mengikat kas dan ruang', 'Menambah kas', 'Tidak ada pengaruh'], 1, 'Modal terkunci.'],
            ['Produk baru sebaiknya...', ['Diborong besar', 'Diuji dalam jumlah kecil', 'Dihindari', 'Disembunyikan'], 1, 'Uji kecil.'],
          ],
        ),
        lesson(
          'rt-3-margin', 'Harga dan Margin Ritel: Markup Bukan Margin', 'Menengah', '6 min',
          'Markup dihitung dari harga beli, margin dari harga jual. Mencampurnya membuat harga dan laba salah perhitungan.',
          'Markup dan Margin',
          'Seperti dua cara menyebut jarak: dari rumah atau dari tujuan, angkanya berbeda untuk perjalanan yang sama.',
          'Ilustrasi: beli Rp 60.000, jual Rp 100.000. Laba Rp 40.000. Margin = 40.000 / 100.000 = 40%. Markup = 40.000 / 60.000 = sekitar 66,7%. Bila kamu ingin margin 40% tetapi hanya menambah 40% dari harga beli (60.000 x 1,4 = 84.000), margin sebenarnya hanya 28,6%. Selalu sebut yang kamu pakai. Perhitungkan biaya lain: sewa, listrik, gaji, dan susut sebelum menganggap margin itu laba.',
          'Margin x Ketelitian', 'Kesalahan kecil dalam definisi bisa menggerus laba di ratusan transaksi.',
          'Tambah 30% yang Ternyata Kurang (ilustrasi)', 'Pemilik menambah 30% dari harga beli lalu mengira margin 30%. Ketika dihitung, margin sebenarnya sekitar 23%, tidak cukup menutup biaya toko.',
          'Bedakan markup dan margin dan hitung biaya lain.',
          ['Hitung margin tiga produk utama.', 'Pilih satu istilah dan konsisten.', 'Kurangi biaya toko untuk melihat laba sebenarnya.'],
          {
            title: 'Dilema Tambah 40%', context: 'Kamu menambah 40% dari harga beli dan mengira marginmu 40%.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menghitung margin sebenarnya dari harga jual dan menyesuaikan harga sesuai target.', 'Kamu tahu laba sebenarnya.', 'Markup dan margin berbeda.'],
              ['Menganggap sama saja.', 'Laba lebih kecil dari yang kamu kira.', 'Perhitungan perlu tepat.'],
              ['Menaikkan harga sembarangan.', 'Pelanggan bisa pergi.', 'Hitung dulu.'],
            ],
          },
          [
            ['Beli 60.000, jual 100.000. Margin...', ['40%', '66,7%', '60%', '100%'], 0, '40.000/100.000.'],
            ['Beli 60.000, jual 84.000 (tambah 40%). Margin...', ['40%', '28,6%', '24%', '16%'], 1, '24.000/84.000.'],
          ],
          'margin',
        ),
      ],
    },
    {
      title: 'Ruang dan Pengendalian',
      lessons: [
        lesson(
          'rt-4-tataletak', 'Tata Letak dan Display: Memudahkan, Bukan Memperdaya', 'Menengah', '6 min',
          'Tata letak yang baik membantu pelanggan menemukan barang dan nyaman. Hindari cara yang menyesatkan atau menimbulkan bahaya.',
          'Alur Pelanggan dan Display',
          'Seperti rumah yang enak dihuni: orang bergerak mudah dan menemukan yang dicari.',
          'Prinsip: pintu masuk yang jelas dan lega; barang kebutuhan sering dicari mudah ditemukan; produk berhubungan didekatkan; harga terlihat jelas; lorong cukup lebar dan aman; pencahayaan baik; barang unggulan di tinggi pandang. Uji dengan mengamati pelanggan: ke mana mereka melihat dan berhenti. Jangan memasang harga yang menyesatkan atau menyembunyikan informasi penting; kejelasan harga juga diwajibkan oleh ketentuan perlindungan konsumen yang berlaku.',
          'Display x Psikologi', 'Pelanggan memutuskan cepat berdasarkan apa yang terlihat. Kejelasan menaikkan rasa percaya.',
          'Lorong yang Menyulitkan (ilustrasi)', 'Lorong sempit dan penuh kardus membuat pelanggan enggan masuk. Setelah ditata ulang dan harga dipasang jelas, pelanggan berlama-lama dan membeli lebih banyak.',
          'Mudah ditemukan, jelas harganya, aman dilalui.',
          ['Amati alur pelanggan selama sehari.', 'Rapikan lorong dan pasang harga jelas.', 'Dekatkan produk yang saling melengkapi.'],
          {
            title: 'Dilema Harga Tidak Jelas', context: 'Kamu tergoda tidak memasang harga agar pelanggan bertanya dulu.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memasang harga jelas pada semua barang.', 'Pelanggan nyaman dan percaya.', 'Kejelasan membangun kepercayaan.'],
              ['Menyembunyikan harga.', 'Pelanggan curiga dan bisa melanggar aturan.', 'Harga harus jelas.'],
              ['Mengubah harga sesuka hati saat ditanya.', 'Merusak kepercayaan.', 'Konsisten.'],
            ],
          },
          [
            ['Tata letak yang baik...', ['Menyulitkan', 'Mudah ditemukan dan aman', 'Menyembunyikan harga', 'Memperdaya'], 1, 'Membantu pelanggan.'],
            ['Harga pada barang sebaiknya...', ['Disembunyikan', 'Terlihat jelas', 'Berubah-ubah', 'Tidak ada'], 1, 'Kejelasan.'],
          ],
        ),
        lesson(
          'rt-5-opname', 'Stok Opname dan Susut: Mencocokkan Catatan dengan Rak', 'Menengah', '6 min',
          'Hitung fisik stok secara berkala dan cocokkan dengan catatan. Selisih (susut) bisa karena salah catat, rusak, kadaluwarsa, atau hilang.',
          'Stok Opname dan Susut',
          'Seperti mencocokkan tabungan di buku dengan uang di laci.',
          'Lakukan hitung fisik terjadwal (misalnya bulanan, atau sebagian rak bergiliran). Ilustrasi: sistem mencatat 500 unit, hitungan fisik 485 unit, selisih 15 unit = 3%. Bila harga beli Rp 40.000, nilainya Rp 600.000. Telusuri penyebab: salah catat, rusak, kadaluwarsa, retur belum dicatat, atau kehilangan. Perbaiki proses, jangan langsung menuduh orang. Untuk dugaan pencurian, kumpulkan bukti dan konsultasikan langkah hukum.',
          'Stok x Kejujuran', 'Selisih yang tidak ditelusuri berubah menjadi kebiasaan. Hitung rutin mencegah dan mendeteksi dini.',
          'Selisih yang Ternyata Salah Catat (ilustrasi)', 'Pemilik curiga ada yang mencuri karena stok tidak cocok. Penelusuran menunjukkan sebagian besar akibat retur yang tidak dicatat dan barang rusak yang tidak dilaporkan.',
          'Hitung rutin, telusuri penyebab, perbaiki proses.',
          ['Jadwalkan hitung fisik tiap bulan.', 'Hitung persentase dan nilai selisih.', 'Catat retur dan barang rusak segera.'],
          {
            title: 'Dilema Stok Tidak Cocok', context: 'Hitungan fisik kurang 15 unit dari catatan dan kamu mencurigai pegawai.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menelusuri catatan retur, rusak, dan salah catat terlebih dulu, lalu memperbaiki proses.', 'Kamu menemukan penyebab sebenarnya.', 'Periksa data sebelum menuduh.'],
              ['Menuduh pegawai tanpa bukti.', 'Merusak kepercayaan dan bisa salah.', 'Perlu bukti.'],
              ['Mengabaikan selisih.', 'Susut berulang.', 'Selisih perlu ditelusuri.'],
            ],
          },
          [
            ['Catatan 500, fisik 485. Selisih...', ['10', '15', '25', '5'], 1, '500 - 485.'],
            ['Selisih 15 unit x Rp 40.000 = ...', ['Rp 60.000', 'Rp 600.000', 'Rp 6.000.000', 'Rp 15.000'], 1, '15 x 40.000.'],
          ],
          'inventory',
        ),
        lesson(
          'rt-6-kasir', 'Kasir dan Pencatatan Harian: Tutup Kasir dengan Rapi', 'Pemula', '6 min',
          'Kasir yang rapi memisahkan uang usaha, mencatat tiap transaksi, dan mencocokkan uang di laci dengan catatan setiap hari.',
          'Prosedur Kasir',
          'Seperti menutup buku harian sebelum tidur: hari itu selesai dan jelas.',
          'Praktik: modal awal kasir dicatat; setiap penjualan memakai struk atau catatan; pemisahan uang usaha dan pribadi; di akhir hari hitung uang di laci dan cocokkan dengan catatan penjualan; setor ke rekening usaha; selisih dicatat dan ditelusuri. Gunakan dua orang untuk penghitungan bila memungkinkan. Pembayaran digital sebaiknya dicek ke mutasi resmi.',
          'Kasir x Disiplin', 'Disiplin harian sederhana mencegah kebocoran dan membuat laporan akurat.',
          'Laci yang Tidak Pernah Dihitung (ilustrasi)', 'Pemilik jarang menghitung laci sehingga selisih tak terdeteksi berminggu-minggu. Setelah membuat prosedur tutup kasir, selisih terlihat setiap hari dan lebih mudah ditelusuri.',
          'Hitung dan cocokkan tiap hari, setor ke rekening usaha.',
          ['Buat prosedur buka dan tutup kasir.', 'Cocokkan uang laci dengan catatan tiap hari.', 'Setor ke rekening usaha.'],
          {
            title: 'Dilema Kasir Tanpa Cek', context: 'Tutup kasir hanya dengan melihat laci sekilas.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menghitung uang, mencocokkan dengan catatan penjualan, dan mencatat selisih setiap hari.', 'Masalah terdeteksi dini.', 'Disiplin harian menjaga akurasi.'],
              ['Melihat sekilas saja.', 'Selisih tak terdeteksi.', 'Perlu dicocokkan.'],
              ['Memakai uang laci untuk keperluan pribadi.', 'Catatan jadi kacau dan merugikan usaha.', 'Pisahkan uang.'],
            ],
          },
          [
            ['Tutup kasir berarti...', ['Menutup pintu saja', 'Menghitung dan mencocokkan dengan catatan', 'Mengabaikan selisih', 'Mengosongkan laci ke saku'], 1, 'Cocokkan uang dan catatan.'],
            ['Uang usaha dan pribadi sebaiknya...', ['Dicampur', 'Dipisah', 'Disembunyikan', 'Dibagi acak'], 1, 'Pemisahan.'],
          ],
        ),
      ],
    },
    {
      title: 'Pelanggan dan Evaluasi',
      lessons: [
        lesson(
          'rt-7-layanan', 'Layanan Toko dan Pelanggan Setia', 'Menengah', '6 min',
          'Sapaan ramah, pengetahuan produk, dan penanganan keluhan yang baik membuat orang kembali. Pelanggan lama lebih murah dilayani daripada mencari yang baru.',
          'Layanan dan Pelanggan Berulang',
          'Seperti warung langganan: pemiliknya hafal kebiasaanmu dan itu membuatmu kembali.',
          'Praktik: menyapa dalam beberapa detik pertama tanpa menekan; tahu produk dan bisa menjelaskan; menawarkan alternatif bila barang habis; menangani retur dan keluhan sesuai kebijakan yang jelas dan tertulis; mencatat pelanggan setia (dengan izin) dan menghargai mereka. Ukur: berapa persen pembeli yang kembali dalam sebulan. Ilustrasi: dari 200 pembeli, 50 kembali berarti 25%.',
          'Layanan x Loyalitas', 'Layanan yang baik adalah pemasaran gratis dari mulut ke mulut.',
          'Barang Habis, Pelanggan Pergi (ilustrasi)', 'Ketika barang habis, pegawai hanya berkata "tidak ada". Setelah dilatih menawarkan alternatif dan memesankan, penjualan yang hilang berkurang.',
          'Sapa, bantu, tawarkan alternatif, tangani keluhan dengan jelas.',
          ['Tulis kebijakan retur singkat dan jelas.', 'Latih pegawai menawarkan alternatif.', 'Hitung persentase pelanggan yang kembali.'],
          {
            title: 'Dilema Barang Habis', context: 'Pelanggan mencari barang yang habis.',
            dilemma: 'Apa tanggapanmu?',
            choices: [
              ['Menawarkan alternatif yang sesuai atau memesankannya dan memberi tahu kapan tersedia.', 'Penjualan dan kepercayaan terjaga.', 'Layanan menolong.'],
              ['Mengatakan "tidak ada" lalu diam.', 'Pelanggan pergi.', 'Beri solusi.'],
              ['Menjanjikan barang tanpa kepastian.', 'Pelanggan kecewa.', 'Jangan janji kosong.'],
            ],
          },
          [
            ['200 pembeli, 50 kembali. Persentase kembali...', ['10%', '25%', '50%', '75%'], 1, '50/200.'],
            ['Kebijakan retur sebaiknya...', ['Tidak ada', 'Jelas dan tertulis', 'Berubah tiap hari', 'Disembunyikan'], 1, 'Kejelasan.'],
          ],
        ),
        lesson(
          'rt-8-ruang', 'Produktivitas Ruang dan Sewa: Apakah Tokomu Cukup Menghasilkan?', 'Mahir', '6 min',
          'Ukur seberapa banyak omzet yang dihasilkan tiap meter dan seberapa besar sewa dibanding omzet, untuk menilai kelayakan toko.',
          'Omzet per Meter dan Rasio Sewa',
          'Seperti kebun: yang penting hasil panen per petak, bukan sekadar luasnya.',
          'Omzet per meter persegi = omzet / luas toko. Ilustrasi: omzet Rp 60 juta per bulan dari 20 m2 = Rp 3 juta per m2. Rasio sewa = sewa / omzet. Sewa Rp 6 juta dari omzet Rp 60 juta = 10%. Nilai wajar berbeda tiap usaha, jadi pakai sebagai pembanding antarperiode dan antarcabang, bukan angka ajaib. Bila rasio sewa naik terus, tinjau harga, produk, jam buka, atau lokasi. Lihat juga jam atau area yang paling produktif.',
          'Evaluasi x Keputusan', 'Angka sederhana membantu memutuskan memperluas, menata ulang, atau pindah, bukan menebak.',
          'Ruang Besar yang Sepi (ilustrasi)', 'Toko dengan ruang luas hanya terpakai sepertiganya. Setelah menata ulang agar produk utama lebih terlihat dan mengurangi ruang menganggur, omzet per meter naik.',
          'Pantau omzet per meter dan rasio sewa antarperiode.',
          ['Hitung omzet per m2 tiga bulan terakhir.', 'Hitung rasio sewa terhadap omzet.', 'Tentukan satu tindakan untuk menaikkannya.'],
          {
            title: 'Dilema Sewa Naik', context: 'Sewa naik dan rasio sewa terhadap omzetmu naik dari 10% ke 14%.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menganalisis penyebab dan mencoba menaikkan omzet per meter, menegosiasikan sewa, atau menimbang opsi lain dengan angka.', 'Keputusan berbasis data.', 'Ukur lalu putuskan.'],
              ['Menerima begitu saja.', 'Laba terus tergerus.', 'Tinjau angkanya.'],
              ['Pindah tanpa menghitung.', 'Bisa memperburuk keadaan.', 'Hitung dulu.'],
            ],
          },
          [
            ['Omzet 60 juta dari 20 m2 = ... per m2', ['Rp 1 juta', 'Rp 3 juta', 'Rp 12 juta', 'Rp 30 juta'], 1, '60/20.'],
            ['Sewa 6 juta dari omzet 60 juta = ...', ['6%', '10%', '16%', '60%'], 1, '6/60.'],
          ],
        ),
      ],
    },
  ],
});
