import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum, bukan nasihat hukum, pajak, atau investasi. Angka (harga, bunga, sewa, cicilan) adalah ilustrasi
// hitung. Sengaja TIDAK memuat suku bunga KPR berjalan, tarif pajak (BPHTB, PPN, PPh), batas uang muka, atau
// aturan pemerintah, karena berubah dan berbeda per bank dan daerah. Untuk transaksi nyata, minta penjelasan
// tertulis dari bank, notaris atau PPAT, dan penasihat hukum.
const lesson = makeLesson('Keuangan', ['Keuangan', 'Ekonomi']);

export const PROPERTY_CURRICULUM = buildPath({
  id: 'curriculum-properti-kpr',
  topic: 'Properti dan KPR: Membeli Rumah Tanpa Terjebak',
  description:
    'Delapan pelajaran tentang membeli, membiayai, dan menyikapi properti: beda kebutuhan dan investasi, cara memeriksa legalitas, cara kerja cicilan KPR, batas cicilan yang aman, sewa versus beli, hitungan imbal sewa, risiko membeli dari pengembang, dan jebakan bunga serta utang. Angka hanya ilustrasi, aturan dan tarif nyata ditanyakan ke bank, notaris, dan instansi resmi.',
  stages: [
    {
      title: 'Sebelum Membeli',
      lessons: [
        lesson(
          'pr-1-tujuan', 'Rumah untuk Ditinggali atau untuk Investasi?', 'Pemula', '6 min',
          'Rumah tinggal dan properti investasi adalah dua keputusan berbeda. Rumah tempat tinggal memberi kenyamanan dan kepastian, tetapi bukan otomatis menguntungkan seperti investasi, karena ada biaya kepemilikan dan modal yang tertanam.',
          'Biaya Kepemilikan dan Biaya Peluang',
          'Membeli rumah untuk ditinggali seperti membeli kendaraan pribadi yang jarang turun nilainya: berguna tiap hari, tetapi uangnya terkunci dan tetap ada biaya perawatan.',
          'Biaya memiliki rumah tidak berhenti di harga beli: ada perawatan, pajak tahunan, iuran lingkungan, asuransi, dan biaya peluang, yaitu hasil yang bisa didapat bila uang itu dipakai untuk hal lain. Harga properti bisa naik, tetapi tidak selalu, tidak merata antar lokasi, dan baru menjadi untung bila dijual atau disewakan. Pertanyaan awal yang jujur: apakah kamu membeli untuk ditinggali, untuk disewakan, atau untuk dijual lagi? Tiap tujuan punya ukuran berhasil yang berbeda.',
          'Properti x Psikologi Kepemilikan', 'Orang cenderung menilai barang miliknya lebih tinggi dari nilai pasar (endowment effect, Kahneman dan Thaler). Rasa memiliki dapat membuat kita sulit menghitung rumah secara dingin.',
          'Dua Pembeli (ilustrasi)', 'Seorang pembeli membeli rumah sebagai tempat tinggal keluarga dan senang bertahun-tahun meski harganya naik biasa saja. Seorang lain membeli sebagai investasi di lokasi sepi dan tidak kunjung laku disewakan. Keduanya membeli properti, tetapi tujuan dan hasilnya berbeda.',
          'Tentukan tujuan sebelum menghitung: tinggal, sewa, atau jual.',
          ['Tulis tujuan pembelianmu dalam satu kalimat.', 'Daftar biaya tahunan memiliki rumah selain cicilan.', 'Tulis hal lain yang akan kamu lakukan dengan uang itu bila tidak membeli.'],
          {
            title: 'Dilema Beli Sekarang', context: 'Kerabat bilang harga properti pasti naik dan kamu harus segera membeli agar tidak ketinggalan.',
            dilemma: 'Bagaimana kamu menyikapinya?',
            choices: [
              ['Menentukan tujuan, menghitung seluruh biaya, dan membeli hanya bila hitungan serta kebutuhanmu mendukung.', 'Kamu memutuskan dari angka dan kebutuhan.', 'Kata "pasti naik" tidak menghitung biaya dan risiko.'],
              ['Membeli segera karena takut ketinggalan.', 'Keputusan didorong rasa takut kehilangan.', 'FOMO bukan dasar hitungan.'],
              ['Tidak pernah membeli properti.', 'Kamu mungkin melewatkan kebutuhan nyata.', 'Membeli bisa masuk akal bila cocok dengan kondisimu.'],
            ],
          },
          [
            ['Biaya peluang membeli rumah adalah...', ['Biaya notaris', 'Hasil yang bisa didapat bila uangnya dipakai untuk hal lain', 'Pajak', 'Harga jual'], 1, 'Uang yang tertanam tidak bisa dipakai di tempat lain.'],
            ['Rumah tinggal sebaiknya dinilai...', ['Sama seperti investasi murni', 'Berdasarkan tujuan, kebutuhan, dan seluruh biaya kepemilikan', 'Hanya dari harga naik', 'Hanya dari luas tanah'], 1, 'Ukuran berhasil bergantung pada tujuan.'],
          ],
        ),
        lesson(
          'pr-2-legal', 'Legalitas: Sertifikat, Izin, dan Pemeriksaan Sebelum Bayar', 'Menengah', '8 min',
          'Kesalahan paling mahal dalam membeli properti adalah membeli yang statusnya bermasalah. Periksa jenis hak atas tanah, kesesuaian dokumen, dan riwayat sengketa sebelum membayar.',
          'Uji Tuntas (Due Diligence)',
          'Memeriksa legalitas seperti memeriksa BPKB dan faktur sebelum membeli mobil bekas: bukan tidak percaya penjual, tetapi memastikan barangnya memang boleh dijual dan bebas masalah.',
          'Jenis hak yang umum antara lain Hak Milik (SHM), Hak Guna Bangunan (HGB), dan hak milik atas satuan rumah susun. Tiap jenis punya karakter dan jangka waktu berbeda. Pemeriksaan keabsahan sertifikat lazimnya dilakukan lewat kantor pertanahan (BPN) dengan bantuan PPAT atau notaris. Periksa juga kesesuaian nama pemilik dengan penjual, ada tidaknya sengketa, beban jaminan atau hak tanggungan, dan kesesuaian izin bangunan (istilah dan prosedur perizinan bisa berubah; tanyakan ke instansi atau notaris). Jual beli dilakukan di hadapan PPAT; jangan membayar besar tanpa dokumen yang jelas. Aturan dan biaya berbeda per daerah.',
          'Legalitas x Kepercayaan', 'Hubungan baik dengan penjual atau makelar tidak menggantikan pemeriksaan dokumen. Sengketa tanah bisa berlarut bertahun-tahun.',
          'Beli Lalu Digugat (ilustrasi)', 'Seorang pembeli membayar lunas tanah dari makelar tanpa memeriksa riwayat. Setelah itu, ahli waris pemilik lama mengaku belum pernah menyetujui penjualan. Sengketa memakan waktu dan biaya besar.',
          'Periksa dokumen lewat PPAT atau notaris sebelum membayar bagian besar.',
          ['Buat daftar periksa dokumen: sertifikat, KTP penjual, pajak bumi, izin bangunan.', 'Minta notaris atau PPAT memeriksa status sertifikat dan ada tidaknya sengketa.', 'Tulis siapa yang menanggung biaya notaris dan pajak di perjanjian.'],
          {
            title: 'Dilema Harga Murah', context: 'Ada rumah dijual jauh di bawah harga pasar, penjual meminta panjar sekarang karena banyak peminat lain.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menahan panjar, memeriksa legalitas lewat PPAT atau notaris, dan baru lanjut bila dokumennya bersih.', 'Kamu menghindari risiko terbesar.', 'Harga murah dan desakan cepat adalah tanda bahaya.'],
              ['Bayar panjar agar tidak keduluan.', 'Uang bisa hilang bila ternyata bermasalah.', 'Desakan waktu sering dipakai untuk menutup pemeriksaan.'],
              ['Percaya karena penjual ramah.', 'Keramahan bukan bukti legalitas.', 'Percaya tanpa dokumen adalah taruhan.'],
            ],
          },
          [
            ['Sebelum membayar besar, yang harus diperiksa adalah...', ['Hanya foto rumah', 'Status sertifikat, kecocokan pemilik, sengketa, dan beban jaminan', 'Hanya harga', 'Ulasan tetangga'], 1, 'Legalitas menentukan apakah rumah sungguh bisa menjadi milikmu.'],
            ['Panjar dan desakan cepat pada rumah sangat murah sebaiknya...', ['Diikuti', 'Dicurigai dan diperiksa dulu', 'Diabaikan seluruhnya tanpa alasan', 'Dibayar tunai'], 1, 'Desakan dan harga di bawah pasar adalah tanda bahaya umum.'],
          ],
        ),
      ],
    },
    {
      title: 'Membiayai dengan KPR',
      lessons: [
        lesson(
          'pr-3-kpr', 'Cara Kerja KPR: Pokok, Bunga, dan Tenor', 'Menengah', '8 min',
          'KPR membagi harga rumah menjadi cicilan bulanan selama tenor tertentu. Di awal tenor, bagian terbesar cicilan adalah bunga, sehingga pokok pinjaman turun pelan.',
          'Cicilan Anuitas',
          'KPR seperti menyewa uang: tiap bulan kamu membayar sewa uang (bunga) ditambah sedikit demi sedikit mengembalikan pinjaman (pokok). Di awal sewanya besar karena pinjamanmu masih besar.',
          'Pada cicilan anuitas, jumlah cicilan tetap, tetapi komposisinya berubah: awalnya mayoritas bunga, belakangan mayoritas pokok. Contoh ilustrasi: pinjaman Rp 400 juta, bunga 10% per tahun, tenor 15 tahun menghasilkan cicilan sekitar Rp 4,30 juta per bulan dan total bayar sekitar Rp 773,7 juta, atau bunga total sekitar Rp 373,7 juta. Bulan pertama, bunganya sekitar Rp 3,33 juta, sehingga hanya sekitar Rp 0,97 juta yang mengurangi pokok. Setelah 5 tahun, sisa pokok masih sekitar Rp 325 juta. Banyak KPR memakai bunga tetap pada masa awal lalu mengambang; bunga mengambang bisa naik atau turun. Cermati biaya lain seperti provisi, asuransi, dan denda pelunasan lebih awal.',
          'KPR x Waktu dan Bunga', 'Tenor lebih panjang menurunkan cicilan, tetapi menaikkan total bunga yang dibayar. Kenyamanan bulanan dibeli dengan biaya total yang lebih besar.',
          'Tenor 15 atau 20 Tahun (ilustrasi)', 'Pada pinjaman Rp 400 juta dengan bunga 10%, tenor 15 tahun cicilannya sekitar Rp 4,30 juta dengan total bayar sekitar Rp 774 juta. Tenor 20 tahun cicilannya sekitar Rp 3,86 juta, tetapi total bayar sekitar Rp 926 juta, selisih sekitar Rp 153 juta.',
          'Bandingkan total biaya, bukan hanya cicilan bulanan.',
          ['Minta simulasi tertulis dari bank untuk dua tenor dan lihat total bayar.', 'Tanyakan kapan bunga tetap berakhir dan bagaimana bunga mengambang ditetapkan.', 'Tanyakan biaya pelunasan lebih awal.'],
          {
            title: 'Dilema Tenor', context: 'Bank menawarkan tenor panjang dengan cicilan ringan. Kamu bisa membayar cicilan tenor lebih pendek tetapi lebih ketat.',
            dilemma: 'Bagaimana kamu memilih?',
            choices: [
              ['Pilih tenor terpendek yang tetap aman bagi kasmu, dan simpan ruang untuk keadaan darurat.', 'Kamu menekan total bunga tanpa mengorbankan keamanan.', 'Cicilan harus sanggup walau penghasilan seret.'],
              ['Pilih tenor terpanjang karena cicilan paling kecil.', 'Total bunga jauh lebih besar.', 'Cicilan kecil mahal pada total.'],
              ['Pilih tenor terpendek walau cicilan menyesakkan.', 'Risiko gagal bayar naik.', 'Hemat bunga tidak berguna bila cicilan tak terbayar.'],
            ],
          },
          [
            ['Pada awal tenor KPR anuitas, cicilan sebagian besar terdiri dari...', ['Pokok', 'Bunga', 'Pajak', 'Asuransi'], 1, 'Karena pokok masih besar, bunganya besar.'],
            ['Tenor lebih panjang pada pinjaman yang sama biasanya...', ['Menurunkan total bunga', 'Menurunkan cicilan tetapi menaikkan total bayar', 'Menghapus bunga', 'Tidak mengubah apa pun'], 1, 'Cicilan lebih ringan, total biaya lebih besar.'],
          ],
        ),
        lesson(
          'pr-4-aman', 'Berapa Cicilan yang Aman, dan Biaya yang Sering Terlupa', 'Menengah', '7 min',
          'Banyak pembeli menghitung hanya cicilan dan lupa uang muka serta biaya sekali bayar. Tentukan batas cicilan dari kemampuan kasmu, bukan dari plafon yang disetujui bank.',
          'Rasio Cicilan dan Dana Darurat',
          'Anggaran KPR seperti menentukan berat beban saat mendaki: bukan sebanyak yang bisa kamu angkat sebentar, tetapi yang sanggup kamu bawa berjam-jam sampai tujuan.',
          'Pedoman umum yang sering disebut adalah total cicilan utang tidak melebihi sekitar sepertiga penghasilan bulanan; ini heuristik, bukan aturan, dan batas tiap bank berbeda. Dengan cicilan ilustrasi Rp 4,3 juta, pedoman itu menunjuk penghasilan bulanan sekitar Rp 14 juta atau lebih. Selain uang muka, siapkan biaya sekali bayar yang sering terlupa: pajak peralihan, biaya notaris dan PPAT, provisi dan administrasi bank, asuransi, dan renovasi awal. Besaran dan tarifnya berbeda dan berubah, jadi minta rinciannya tertulis. Siapkan dana darurat beberapa bulan cicilan, supaya sakit atau PHK tidak langsung membuat cicilan macet.',
          'Anggaran x Disiplin', 'Plafon yang disetujui bank mengukur kemampuan bank menagih, bukan kenyamanan hidupmu.',
          'Disetujui Bank, Sesak di Rumah (ilustrasi)', 'Pasangan ini mengambil plafon maksimum yang disetujui. Setelah anak lahir dan biaya naik, cicilan menyedot sebagian besar penghasilan sehingga tabungan darurat tidak pernah terbentuk.',
          'Tentukan batas cicilan dari anggaranmu sendiri.',
          ['Hitung total semua cicilan utangmu dibanding penghasilan bulanan.', 'Daftar biaya sekali bayar dan minta rinciannya dari bank dan notaris.', 'Tetapkan dana darurat minimal beberapa bulan cicilan sebelum akad.'],
          {
            title: 'Dilema Plafon Maksimum', context: 'Bank menyetujui pinjaman lebih besar dari rencanamu, sehingga kamu bisa membeli rumah yang lebih mewah.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Mengambil sesuai anggaran yang kamu hitung dan menyisakan dana darurat, walau rumahnya lebih sederhana.', 'Kamu menjaga kenyamanan jangka panjang.', 'Persetujuan bank bukan ukuran kemampuanmu.'],
              ['Mengambil plafon maksimum.', 'Cicilan menekan seluruh keuangan.', 'Ruang gerak yang sempit rapuh terhadap kejutan.'],
              ['Mengambil lalu berharap penghasilan naik.', 'Harapan bukan rencana.', 'Cicilan tetap harus dibayar walau penghasilan tidak naik.'],
            ],
          },
          [
            ['Batas cicilan sebaiknya ditentukan dari...', ['Plafon maksimum bank', 'Kemampuan kas dan anggaranmu sendiri', 'Harga rumah teman', 'Iklan pengembang'], 1, 'Bank mengukur kemampuan menagih, bukan kenyamananmu.'],
            ['Biaya yang sering terlupa saat membeli rumah antara lain...', ['Hanya cicilan', 'Pajak peralihan, notaris, provisi, asuransi, dan renovasi', 'Hanya DP', 'Tidak ada'], 1, 'Biaya sekali bayar bisa besar dan harus disiapkan.'],
          ],
        ),
      ],
    },
    {
      title: 'Menimbang dan Menghindari Jebakan',
      lessons: [
        lesson(
          'pr-5-sewabeli', 'Sewa atau Beli: Menghitung dengan Kepala Dingin', 'Menengah', '7 min',
          'Membeli bukan selalu lebih baik dari menyewa. Bandingkan seluruh biaya bulanan membeli, termasuk bunga dan biaya peluang uang muka, dengan sewa, dan tanyakan berapa lama kamu akan tinggal.',
          'Biaya Bulanan Sebenarnya',
          'Sewa dan beli seperti naik taksi dan membeli mobil: membeli unggul bila dipakai lama dan sering, sedangkan taksi unggul bila hanya sebentar.',
          'Biaya bulanan membeli bukan hanya cicilan; tambahkan perawatan, pajak, iuran, dan biaya peluang uang muka. Contoh ilustrasi: uang muka Rp 160 juta yang jika dipakai untuk hal lain menghasilkan 6% per tahun berarti hasil yang dilewatkan sekitar Rp 9,6 juta setahun atau Rp 0,8 juta sebulan. Bagian cicilan yang menjadi bunga tidak menambah kepemilikanmu. Biaya membeli dan menjual (pajak, notaris, komisi) cukup besar sehingga membeli biasanya baru masuk akal bila tinggal bertahun-tahun. Menyewa memberi fleksibilitas pindah kerja dan tidak menanggung perawatan besar.',
          'Sewa vs Beli x Fleksibilitas', 'Nilai fleksibilitas sering terlupa di hitungan: kemampuan pindah saat peluang kerja datang bisa lebih berharga daripada selisih biaya.',
          'Pindah Kota (ilustrasi)', 'Seorang karyawan membeli rumah, dua tahun kemudian dipindahkan ke kota lain. Menjual dalam waktu singkat menimbulkan biaya transaksi yang menghapus kenaikan harga.',
          'Beli bila kamu yakin tinggal cukup lama dan hitunganmu mendukung.',
          ['Hitung biaya bulanan membeli versus sewa di area yang sama.', 'Perkirakan berapa tahun kamu akan tinggal.', 'Tulis nilai fleksibilitas yang kamu butuhkan.'],
          {
            title: 'Dilema Tinggal Lama?', context: 'Pekerjaanmu mungkin berpindah kota dalam dua sampai tiga tahun, tetapi kamu ingin punya rumah sendiri.',
            dilemma: 'Bagaimana kamu menyikapinya?',
            choices: [
              ['Hitung biaya total dan pertimbangkan menyewa sampai rencana kerjamu lebih pasti.', 'Kamu menghindari biaya transaksi yang sia-sia.', 'Rencana tinggal singkat kurang cocok dengan membeli.'],
              ['Beli sekarang karena sewa itu rugi.', 'Biaya transaksi bisa menghapus keuntungan.', 'Sewa bukan selalu rugi.'],
              ['Sewa selamanya tanpa menghitung.', 'Kamu bisa melewatkan peluang membeli yang tepat.', 'Hitung dulu, jangan menghindar mutlak.'],
            ],
          },
          [
            ['Hasil yang dilewatkan dari uang muka Rp 160 juta pada 6% per tahun adalah sekitar...', ['Rp 960 ribu per tahun', 'Rp 9,6 juta per tahun', 'Rp 96 juta per tahun', 'Rp 16 juta per tahun'], 1, '160 juta x 6% = Rp 9,6 juta.'],
            ['Membeli biasanya lebih masuk akal bila...', ['Kamu pindah tiap tahun', 'Kamu akan tinggal bertahun-tahun', 'Kamu belum punya penghasilan', 'Sewa sangat murah'], 1, 'Biaya transaksi butuh waktu panjang untuk tertutup.'],
          ],
        ),
        lesson(
          'pr-6-sewa', 'Properti Disewakan: Imbal Sewa dan Hal yang Terlupa', 'Menengah', '7 min',
          'Imbal sewa adalah sewa tahunan dibagi harga. Hitung bersih setelah biaya, dan jangan lupa masa kosong, perawatan, dan likuiditas yang rendah.',
          'Yield Bersih',
          'Properti sewa seperti toko kecil: pemasukannya tidak mengalir tiap hari, dan kadang kosong sementara biaya tetap berjalan.',
          'Imbal sewa kotor = sewa tahunan dibagi harga. Contoh ilustrasi: rumah Rp 800 juta disewa Rp 36 juta setahun, imbal kotor 4,5%. Setelah biaya perawatan, pajak, iuran, dan masa kosong sekitar Rp 6 juta setahun, imbal bersih menjadi (36 - 6) / 800 = 3,75%. Bandingkan dengan alternatif lain dan dengan bunga KPR bila dibeli dengan pinjaman: bila imbal bersih lebih rendah dari bunga, kamu menomboki tiap bulan dan berharap harga naik. Properti sulit dijual cepat, jadi dana yang kamu butuhkan mendadak tidak mudah diambil.',
          'Properti x Likuiditas', 'Aset yang tidak mudah dijual cepat menuntut dana darurat terpisah. Properti bukan tempat menyimpan uang yang mungkin dibutuhkan bulan depan.',
          'Menomboki Tiap Bulan (ilustrasi)', 'Seorang investor membeli dengan KPR, sewa bersih lebih kecil dari cicilan. Ia menomboki selisih tiap bulan selama bertahun-tahun, berharap harga naik. Saat butuh uang, rumahnya baru laku berbulan-bulan kemudian.',
          'Hitung imbal bersih dan bandingkan dengan biaya dana.',
          ['Hitung imbal kotor dan bersih properti yang kamu incar.', 'Bandingkan dengan bunga KPR yang akan kamu tanggung.', 'Siapkan dana darurat terpisah dari dana properti.'],
          {
            title: 'Dilema Properti Sewa', context: 'Kamu menemukan properti yang imbal sewa bersihnya lebih rendah dari bunga KPR, tetapi lokasinya konon akan berkembang.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Hitung berapa kamu akan menomboki tiap bulan dan apakah kamu sanggup menahan bertahun-tahun, lalu putuskan.', 'Kamu mengambil keputusan dengan mata terbuka.', 'Konon berkembang bukan jaminan kenaikan harga.'],
              ['Beli karena yakin harga naik.', 'Kamu bergantung pada ramalan.', 'Ramalan bukan hitungan.'],
              ['Beli tanpa menghitung sewa.', 'Kejutan biaya menanti.', 'Hitungan sederhana pun lebih baik dari tanpa hitungan.'],
            ],
          },
          [
            ['Rumah Rp 800 juta disewa Rp 36 juta setahun. Imbal kotornya...', ['3%', '4,5%', '6%', '9%'], 1, '36 / 800 = 4,5%.'],
            ['Properti disebut kurang likuid karena...', ['Selalu rugi', 'Tidak mudah dijual cepat', 'Tidak ada pajak', 'Tidak bisa disewakan'], 1, 'Menjual bisa memakan waktu berbulan-bulan.'],
          ],
        ),
        lesson(
          'pr-7-pengembang', 'Membeli dari Pengembang: Indent, PPJB, dan Proyek Mangkrak', 'Mahir', '8 min',
          'Membeli rumah yang belum jadi (indent) bisa lebih murah, tetapi risikonya proyek terlambat atau mangkrak. Periksa pengembang, izin lahan, dan isi perjanjian sebelum membayar.',
          'Risiko Pra-Pembangunan',
          'Membeli rumah indent seperti memesan pakaian jahitan dan membayar di muka: kalau penjahitnya tidak jujur atau bangkrut, uangmu tidak kembali dan pakaiannya tidak jadi.',
          'Yang perlu diperiksa: rekam jejak pengembang pada proyek sebelumnya, status tanah dan izin proyek, kejelasan spesifikasi dan jadwal serah terima, serta isi perjanjian pengikatan jual beli (PPJB) tentang sanksi keterlambatan dan pengembalian dana. Kunjungi lokasi dan bandingkan unit yang sudah jadi dengan brosur. Tanya bank bagaimana pencairan KPR dilakukan bertahap menurut progres. Jangan membayar besar kepada perorangan tanpa dokumen resmi. Aturan perlindungan konsumen perumahan berubah, jadi minta penasihat hukum meninjau perjanjian sebelum menandatangani.',
          'Indent x Kepercayaan', 'Brosur menjual gambaran, kontrak mengikat kenyataan. Yang tertulis di perjanjian lebih penting dari yang dijanjikan lisan.',
          'Proyek yang Berhenti (ilustrasi)', 'Puluhan pembeli membayar DP untuk proyek yang dijanjikan selesai dua tahun. Setelah pengembang kekurangan dana, pembangunan berhenti, dan pembeli menunggu bertahun-tahun untuk kejelasan.',
          'Periksa pengembang dan isi perjanjian, bukan hanya brosur.',
          ['Kunjungi proyek-proyek sebelumnya dari pengembang yang sama.', 'Baca PPJB dan tandai sanksi keterlambatan dan pengembalian dana.', 'Minta penasihat hukum meninjau sebelum membayar DP.'],
          {
            title: 'Dilema Diskon Indent', context: 'Pengembang menawarkan potongan besar bila kamu membayar DP minggu ini sebelum proyek dibangun.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Memeriksa rekam jejak dan izin, membaca PPJB bersama penasihat hukum, dan menolak bila ada hal yang tidak jelas.', 'Kamu melindungi uangmu.', 'Diskon singkat bukan alasan melewatkan pemeriksaan.'],
              ['Bayar DP karena diskonnya besar.', 'Risiko proyek terlambat atau mangkrak ditanggung kamu.', 'Diskon tidak mengganti jaminan.'],
              ['Percaya pada brosur yang indah.', 'Brosur bukan kontrak.', 'Hanya perjanjian tertulis yang mengikat.'],
            ],
          },
          [
            ['Dokumen yang mengatur hak dan sanksi pada jual beli indent adalah...', ['Brosur', 'PPJB', 'Iklan', 'Kuitansi'], 1, 'Perjanjian pengikatan jual beli mengikat kedua pihak.'],
            ['Risiko utama membeli rumah indent adalah...', ['Rumah terlalu murah', 'Proyek terlambat atau mangkrak', 'Pajak hilang', 'Tidak ada bunga'], 1, 'Uang dibayar sebelum barang ada.'],
          ],
        ),
        lesson(
          'pr-8-jebakan', 'Jebakan Leverage: Bunga Naik, Cicilan Macet, dan Cara Bertahan', 'Mahir', '8 min',
          'Utang menggandakan hasil sekaligus kerugian. Bunga mengambang yang naik atau penghasilan yang turun dapat membuat cicilan terlalu berat; ketahui risiko dan siapkan langkah sebelum terjadi.',
          'Stress Test KPR',
          'KPR bunga mengambang seperti berlayar dengan angin yang bisa berubah: aman bila kamu sudah menyiapkan layar cadangan sebelum badai.',
          'Contoh ilustrasi: cicilan Rp 4,30 juta pada bunga 10%, tenor 15 tahun, Rp 400 juta. Jika bunga naik menjadi 12% dengan kondisi lain tetap, cicilan menjadi sekitar Rp 4,80 juta, naik sekitar Rp 0,5 juta atau 11,7%. Uji apakah kasmu masih sanggup pada bunga lebih tinggi dan penghasilan lebih rendah. Bila terancam macet, bicarakan lebih awal dengan bank soal keringanan atau restrukturisasi; menunggak terus dapat berujung pada penagihan dan penjualan agunan. Jangan menutup utang dengan utang baru berbunga tinggi. Aturan dan hak debitur diatur hukum, jadi tanyakan ke penasihat hukum atau lembaga perlindungan konsumen bila ada sengketa.',
          'Risiko x Kesiapan', 'Risiko tidak hilang dengan tidak dipikirkan; ia hanya memilih waktunya sendiri. Menyiapkan rencana lebih awal mengurangi kerugian.',
          'Bicara Sebelum Terlambat (ilustrasi)', 'Seorang debitur kehilangan sebagian penghasilan. Ia menghubungi bank pada bulan pertama kesulitan dan menegosiasikan penyesuaian jadwal. Debitur lain diam sampai menunggak berbulan-bulan, sehingga pilihannya jauh lebih sempit.',
          'Hubungi bank lebih awal bila cicilan mulai berat.',
          ['Hitung cicilan bila bunga naik 2 poin dan bila penghasilan turun 20%.', 'Tulis tiga langkah yang akan kamu lakukan bila kesulitan membayar.', 'Cari tahu prosedur keringanan di bankmu.'],
          {
            title: 'Dilema Cicilan Berat', context: 'Penghasilanmu turun dan cicilan bulan depan akan sulit dibayar.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menghubungi bank lebih awal, menjelaskan kondisi, dan membahas penyesuaian sambil memangkas pengeluaran.', 'Kamu membuka pilihan sebelum terlambat.', 'Komunikasi dini memperbanyak opsi.'],
              ['Diam dan berharap membaik.', 'Tunggakan menumpuk.', 'Diam mempersempit pilihan.'],
              ['Meminjam berbunga tinggi untuk menutup cicilan.', 'Utang bertambah dan makin berat.', 'Utang baru berbunga tinggi memperparah.'],
            ],
          },
          [
            ['Bunga mengambang naik dari 10% ke 12% pada pinjaman yang sama akan...', ['Menurunkan cicilan', 'Menaikkan cicilan', 'Tidak berpengaruh', 'Menghapus pokok'], 1, 'Cicilan naik sekitar 11,7% pada contoh ini.'],
            ['Jika terancam sulit bayar cicilan, langkah terbaik adalah...', ['Diam', 'Menghubungi bank lebih awal untuk membahas keringanan', 'Pindah tanpa kabar', 'Mengambil utang berbunga tinggi'], 1, 'Komunikasi dini membuka opsi restrukturisasi.'],
          ],
        ),
      ],
    },
  ],
});
