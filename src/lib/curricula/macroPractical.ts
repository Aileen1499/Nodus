import { buildPath } from '../curriculumBuilder';

// Edukasi, bukan nasihat investasi atau keuangan. Angka bertanda "ilustrasi" adalah contoh hitung, bukan data nyata.
// Sengaja TIDAK memuat angka terkini (suku bunga acuan, inflasi, kurs, pertumbuhan) karena berubah terus:
// jalur ini mengajarkan cara membaca dan memakai data, dan menunjuk ke sumber resmi untuk angka terbaru.
export const MACRO_PRACTICAL_CURRICULUM = buildPath({
  id: 'curriculum-makro-pebisnis',
  topic: 'Ekonomi Makro untuk Pebisnis dan Investor: Dari Data ke Keputusan',
  description:
    'Sepuluh pelajaran yang mengubah berita ekonomi menjadi keputusan: membaca PDB, siklus, inflasi, kebijakan fiskal dan moneter, kurva imbal hasil, neraca pembayaran, dan siklus komoditas, lalu menguji ketahanan usahamu terhadap guncangan bunga dan kurs. Tanpa angka terkini yang cepat usang, dengan sumber resmi untuk memeriksanya.',
  stages: [
    {
      title: 'Membaca Kondisi Ekonomi',
      lessons: [
        {
          id: 'mk-1-pdb',
          label: 'PDB: Skor Ekonomi dan Apa yang Tidak Ditunjukkannya',
          domain: 'Ekonomi',
          summary: 'PDB menjumlahkan nilai barang dan jasa yang dihasilkan di dalam negeri. Memahami komponennya, dan bedanya nominal dengan riil, mencegah salah membaca berita pertumbuhan.',
          model: 'PDB = C + I + G + (X - M) dan PDB nominal vs riil',
          analogy: 'PDB seperti omzet satu negara selama satu periode. Omzet naik bisa karena menjual lebih banyak, atau hanya karena harga naik; kamu perlu memisahkan keduanya.',
          insight: 'Dari sisi pengeluaran, PDB = konsumsi rumah tangga (C) + investasi (I) + belanja pemerintah (G) + ekspor bersih (X dikurangi M). Konsumsi biasanya komponen terbesar di banyak negara, termasuk Indonesia. PDB nominal memakai harga berjalan; PDB riil menyingkirkan efek harga memakai deflator, sehingga pertumbuhan yang dilaporkan lazimnya adalah pertumbuhan riil. PDB tidak mengukur pemerataan, kegiatan tak berbayar, atau kerusakan lingkungan, dan sering direvisi. Gunakan sebagai gambaran arus besar, bukan ukuran kesejahteraan penuh.',
          cross: { text: 'Makro x Strategi Usaha', domains: ['Ekonomi', 'Bisnis'], insight: 'Komponen PDB yang tumbuh menunjukkan sektor yang mungkin ikut tumbuh. Konsumsi kuat bagus bagi ritel; investasi kuat bagi pemasok bahan dan jasa konstruksi.' },
          story: { who: 'Contoh Hitung PDB (ilustrasi)', story: 'Sebuah negara fiktif: konsumsi 600, investasi 200, belanja pemerintah 150, ekspor 120, impor 100. PDB = 600 + 200 + 150 + (120 - 100) = 970. Tahun berikutnya PDB nominal naik dari 1.000 menjadi 1.100 (+10%), tetapi deflator naik 6%. PDB riil naik sekitar 1,100 / 1,06 = 1,038, atau 3,8%, bukan 10%.', takeaway: 'Selalu tanyakan: ini nominal atau riil? Pertumbuhan 10% yang sebagian besar inflasi bukan kabar sebesar itu.' },
          actions: ['Cari rilis PDB terbaru dari BPS dan catat komponen konsumsi, investasi, dan ekspor.', 'Tentukan komponen mana yang paling memengaruhi sektor usahamu.', 'Bedakan pertumbuhan nominal dan riil pada satu contoh dari berita.'],
          level: 'Pemula', time: '6 min',
          scenario: {
            title: 'Dilema Berita Pertumbuhan',
            context: 'Berita menyebut ekonomi tumbuh. Kamu bingung apakah harus menambah stok.',
            dilemma: 'Apa langkah awal yang masuk akal?',
            choices: [
              { text: 'Periksa apakah itu pertumbuhan riil, lihat komponen yang tumbuh, dan cek apakah sektor pelangganmu ikut naik.', consequence: 'Keputusan stokmu bersandar pada data yang relevan.', explanation: 'Angka agregat perlu dipecah sebelum dipakai untuk keputusan usaha.', best: true },
              { text: 'Menambah stok besar karena ekonomi tumbuh.', consequence: 'Jika pertumbuhan bukan dari sektor pelangganmu, stok menumpuk.', explanation: 'Pertumbuhan agregat tidak berarti semua sektor tumbuh.' },
              { text: 'Mengabaikan semua data makro.', consequence: 'Kamu kehilangan petunjuk arah permintaan.', explanation: 'Data makro berguna bila dibaca selektif.' }
            ]
          },
          quiz: [
            { q: 'PDB dari sisi pengeluaran dihitung dengan...', options: ['C + I + G + (X - M)', 'Laba + pajak', 'Aset - utang', 'Ekspor + impor'], answer: 0, why: 'Konsumsi, investasi, belanja pemerintah, dan ekspor bersih.' },
            { q: 'PDB riil berbeda dari nominal karena...', options: ['Tidak memasukkan impor', 'Menyingkirkan efek perubahan harga', 'Lebih besar selalu', 'Memakai dolar'], answer: 1, why: 'Riil memakai harga tetap lewat deflator.' }
          ]
        },
        {
          id: 'mk-2-siklus',
          label: 'Siklus Bisnis dan Indikator yang Mendahului',
          domain: 'Ekonomi',
          summary: 'Ekonomi bergerak naik-turun. Indikator tertentu cenderung bergerak lebih dulu, sebagian lagi menyusul, dan membedakannya membantu kamu tidak selalu terlambat.',
          model: 'Business Cycle dan Leading, Coincident, Lagging Indicators',
          analogy: 'Seperti cuaca: awan gelap (indikator mendahului) memberi petunjuk sebelum hujan, sedangkan genangan air (indikator menyusul) baru terlihat setelah hujan lewat.',
          insight: 'Siklus bisnis memuat ekspansi, puncak, kontraksi, dan titik terendah. Indikator pendahulu antara lain pesanan baru, izin bangunan, dan bentuk kurva imbal hasil; indikator searah misalnya produksi dan penjualan; indikator tertinggal misalnya tingkat pengangguran. Indeks Manajer Pembelian (PMI) adalah survei diffusion index: di atas 50 menunjukkan ekspansi dibanding bulan lalu, di bawah 50 kontraksi. Aturan praktis "dua kuartal pertumbuhan negatif" sering disebut resesi, tetapi lembaga seperti NBER di AS memakai penilaian yang lebih luas. Indikator memberi probabilitas, bukan kepastian.',
          cross: { text: 'Makro x Perilaku', domains: ['Ekonomi', 'Psikologi'], insight: 'Optimisme dan pesimisme menular. Survei kepercayaan sering bergerak sebelum data keras, karena orang menunda atau menambah belanja berdasarkan perasaan.' },
          story: { who: 'Pemilik Toko Bahan Bangunan (ilustrasi)', story: 'Seorang pemilik toko memperhatikan bahwa pesanan proyek baru dari pelanggan langganannya turun tiga bulan berturut-turut, sementara penjualan hariannya masih normal. Ia menunda menambah stok besar dan menyiapkan arus kas. Dua kuartal kemudian penjualan melambat. Ia tidak meramal; ia memakai indikator pendahulu dari usahanya sendiri.', takeaway: 'Usahamu punya indikator pendahulu sendiri: pesanan, pertanyaan, kunjungan. Catat dan pantau.' },
          actions: ['Tentukan 2 indikator pendahulu di usahamu (misalnya pertanyaan masuk atau pesanan baru).', 'Catat mereka tiap minggu selama sebulan.', 'Cari rilis PMI manufaktur Indonesia terbaru dan tentukan apakah di atas atau di bawah 50.'],
          level: 'Menengah', time: '6 min',
          scenario: {
            title: 'Dilema Sinyal yang Bertentangan',
            context: 'Penjualanmu bulan ini bagus, tetapi pesanan baru dan survei kepercayaan sedang turun.',
            dilemma: 'Apa yang paling masuk akal?',
            choices: [
              { text: 'Pertahankan stok moderat, jaga kas, dan pantau indikator pendahulu sebelum menambah komitmen besar.', consequence: 'Kamu siap bila perlambatan terjadi tanpa kehilangan peluang bila ternyata keliru.', explanation: 'Indikator pendahulu memberi peringatan dini tetapi tidak pasti, jadi respons bertahap lebih bijak.', best: true },
              { text: 'Menambah komitmen besar karena penjualan sedang bagus.', consequence: 'Jika permintaan turun, kamu terbebani stok dan cicilan.', explanation: 'Penjualan adalah indikator searah, bukan petunjuk ke depan.' },
              { text: 'Memotong semua pengeluaran seketika.', consequence: 'Kamu bisa kehilangan pertumbuhan jika sinyalnya palsu.', explanation: 'Respons berlebihan sama berisikonya dengan tidak merespons.' }
            ]
          },
          quiz: [
            { q: 'PMI di atas 50 berarti...', options: ['Kontraksi', 'Ekspansi dibanding bulan sebelumnya', 'Inflasi tinggi', 'Defisit'], answer: 1, why: 'Nilai di atas 50 menunjukkan ekspansi.' },
            { q: 'Contoh indikator tertinggal adalah...', options: ['Pesanan baru', 'Tingkat pengangguran', 'Izin bangunan', 'Kurva imbal hasil'], answer: 1, why: 'Pengangguran biasanya berubah setelah siklus bergeser.' }
          ]
        },
        {
          id: 'mk-3-inflasi-kerja',
          label: 'Pengangguran, Inflasi, dan Stagflasi',
          domain: 'Ekonomi',
          summary: 'Hubungan antara lapangan kerja dan harga tidak sesederhana "salah satu naik, yang lain turun". Guncangan pasokan bisa membuat keduanya buruk sekaligus.',
          model: 'Kurva Phillips, Ekspektasi Inflasi, dan Stagflasi',
          analogy: 'Seperti kamar yang terlalu penuh: saat banyak orang berebut barang yang sama (permintaan tinggi), harga naik. Tetapi bila pintu masuk barang ditutup (guncangan pasokan), harga bisa naik sementara orang kehilangan pekerjaan.',
          insight: 'A.W. Phillips (1958) menemukan hubungan terbalik antara pengangguran dan kenaikan upah di Inggris, yang kemudian dibaca sebagai pertukaran antara inflasi dan pengangguran. Milton Friedman dan Edmund Phelps (akhir 1960-an) menegaskan bahwa hubungan itu tidak stabil bila orang menyesuaikan ekspektasi inflasinya. Pengalaman 1970-an, saat guncangan harga minyak membuat inflasi dan pengangguran tinggi bersamaan (stagflasi), memperkuat kritik itu. Ekspektasi inflasi menjadi kunci: bank sentral berusaha menjaganya stabil agar harga dan upah tidak saling mengejar.',
          cross: { text: 'Makro x Operasi Usaha', domains: ['Ekonomi', 'Bisnis'], insight: 'Bagi pemilik usaha, inflasi biaya (bahan, upah) dan kemampuan menaikkan harga adalah dua hal yang berbeda. Margin tergencet bila yang pertama lebih cepat.' },
          story: { who: 'Biaya Naik, Pelanggan Menahan (ilustrasi)', story: 'Harga bahan baku naik 12% karena gangguan pasokan, sementara daya beli pelanggan melemah. Pemilik usaha menaikkan harga 12% dan penjualan turun tajam. Ia kemudian menaikkan harga 6%, menyesuaikan ukuran porsi, dan menegosiasikan ulang pemasok. Margin turun sedikit, tetapi pelanggan bertahan.', takeaway: 'Saat biaya naik karena pasokan, tidak semua bisa dilimpahkan ke pelanggan. Siapkan strategi campuran: harga, spesifikasi, dan pemasok.' },
          actions: ['Hitung berapa persen biayamu naik dalam setahun terakhir dibanding harga jualmu.', 'Daftar tiga biaya terbesar dan siapa yang menentukan harganya.', 'Tentukan batas kenaikan harga yang masih diterima pelangganmu.'],
          level: 'Menengah', time: '7 min',
          scenario: {
            title: 'Dilema Kenaikan Biaya Bahan',
            context: 'Bahan baku naik 12% dan penjualanmu sensitif terhadap harga.',
            dilemma: 'Apa respons yang paling seimbang?',
            choices: [
              { text: 'Campurkan langkah: naikkan harga sebagian, sesuaikan porsi atau spesifikasi, dan negosiasi pemasok.', consequence: 'Margin terlindungi tanpa kehilangan pelanggan secara drastis.', explanation: 'Guncangan biaya biasanya perlu ditanggung bersama oleh harga, efisiensi, dan pemasok.', best: true },
              { text: 'Naikkan harga 12% penuh.', consequence: 'Penjualan bisa turun tajam.', explanation: 'Elastisitas permintaan membatasi seberapa banyak biaya dapat dilimpahkan.' },
              { text: 'Tidak menaikkan harga sama sekali.', consequence: 'Margin terkikis hingga usaha rugi.', explanation: 'Menanggung seluruh kenaikan biaya tidak berkelanjutan.' }
            ]
          },
          quiz: [
            { q: 'Stagflasi adalah kondisi...', options: ['Inflasi rendah, pengangguran rendah', 'Inflasi dan pengangguran tinggi bersamaan', 'Deflasi', 'Pertumbuhan sangat cepat'], answer: 1, why: 'Contoh klasiknya 1970-an akibat guncangan minyak.' },
            { q: 'Mengapa ekspektasi inflasi penting?', options: ['Tidak penting', 'Memengaruhi tuntutan upah dan penetapan harga', 'Hanya untuk bank', 'Menentukan pajak'], answer: 1, why: 'Bila orang mengharapkan inflasi, mereka menyesuaikan harga dan upah lebih dulu.' }
          ]
        }
      ]
    },
    {
      title: 'Kebijakan dan Harga Uang',
      lessons: [
        {
          id: 'mk-4-fiskal',
          label: 'Kebijakan Fiskal: Belanja Negara, Pengganda, dan Batas Defisit',
          domain: 'Ekonomi',
          summary: 'Pemerintah memengaruhi ekonomi lewat pajak dan belanja. Belanja bisa menggerakkan permintaan, tetapi utang dan defisit punya batas.',
          model: 'Fiscal Policy, Pengganda Fiskal, dan Crowding Out',
          analogy: 'Belanja pemerintah seperti membuang satu kerikil ke kolam: riaknya menyebar ke banyak penerima, tetapi seberapa jauh riaknya bergantung pada kondisi kolam.',
          insight: 'Pengganda fiskal menggambarkan bahwa Rp 1 belanja bisa menghasilkan lebih dari Rp 1 pendapatan karena penerima membelanjakannya lagi. Dalam model sederhana, pengganda = 1 / (1 - kecenderungan konsumsi marjinal); jika orang membelanjakan 80% tambahan penghasilan, pengganda teoritisnya 5. Dalam kenyataan nilainya jauh lebih kecil karena pajak, tabungan, dan impor menyedot sebagian. Crowding out terjadi bila pinjaman pemerintah mendorong bunga naik sehingga investasi swasta tergeser. Di Indonesia, UU Keuangan Negara menetapkan batas defisit anggaran 3% dan utang 60% terhadap PDB; batas defisit sempat dilonggarkan sementara pada masa pandemi lalu kembali dipakai.',
          cross: { text: 'Fiskal x Pemilik Usaha', domains: ['Ekonomi', 'Bisnis'], insight: 'Belanja infrastruktur, subsidi, dan perubahan pajak mengubah permintaan dan biaya usahamu. Membaca arah APBN membantu antisipasi.' },
          story: { who: 'Contoh Pengganda (ilustrasi)', story: 'Pemerintah membelanjakan Rp 100 untuk proyek jalan. Pekerja menerima Rp 100 dan membelanjakan 80%, yaitu Rp 80, di warung. Pemilik warung membelanjakan 80% dari Rp 80, yaitu Rp 64, dan seterusnya. Total teoritis = 100 / (1 - 0,8) = Rp 500. Dalam kenyataan, kebocoran lewat pajak, tabungan, dan impor membuat total jauh lebih kecil.', takeaway: 'Pengganda itu nyata tetapi lebih kecil dari angka teori. Jangan mengandalkan angka buku teks.' },
          actions: ['Baca ringkasan APBN terbaru dari Kementerian Keuangan: belanja terbesar dan sumber penerimaan utama.', 'Tentukan apakah usahamu diuntungkan oleh belanja pemerintah atau pajak tertentu.', 'Catat satu kebijakan fiskal yang mungkin mengubah biaya atau permintaanmu.'],
          level: 'Menengah', time: '7 min',
          scenario: {
            title: 'Dilema Proyek Pemerintah',
            context: 'Ada rencana proyek infrastruktur di daerahmu yang bisa meningkatkan permintaan.',
            dilemma: 'Bagaimana kamu menyiapkan diri?',
            choices: [
              { text: 'Perkirakan manfaat realistis dan waktunya, siapkan kapasitas bertahap, dan jangan berutang besar berdasarkan harapan.', consequence: 'Kamu siap menangkap peluang tanpa menanggung risiko berlebihan.', explanation: 'Proyek bisa tertunda atau berubah; respons bertahap lebih aman.', best: true },
              { text: 'Berutang besar untuk ekspansi sebelum proyek dimulai.', consequence: 'Jika proyek tertunda, cicilan membebani.', explanation: 'Harapan belum sama dengan pesanan.' },
              { text: 'Mengabaikan karena itu urusan pemerintah.', consequence: 'Kamu bisa melewatkan peluang.', explanation: 'Kebijakan fiskal memengaruhi permintaan lokal.' }
            ]
          },
          quiz: [
            { q: 'Jika orang membelanjakan 80% tambahan penghasilan, pengganda teoritis sederhana adalah...', options: ['2', '5', '8', '80'], answer: 1, why: '1 / (1 - 0,8) = 5.' },
            { q: 'Crowding out terjadi ketika...', options: ['Pajak turun', 'Pinjaman pemerintah mendorong bunga naik dan menggeser investasi swasta', 'Ekspor naik', 'Rupiah menguat'], answer: 1, why: 'Persaingan pinjaman menaikkan biaya dana swasta.' }
          ]
        },
        {
          id: 'mk-5-bunga-riil',
          label: 'Suku Bunga Nominal, Riil, dan Dampaknya ke Usaha',
          domain: 'Ekonomi',
          summary: 'Yang penting bukan angka bunga di brosur, tetapi bunga setelah inflasi. Perubahan suku bunga menggeser biaya pinjaman, daya beli, dan nilai aset.',
          model: 'Persamaan Fisher dan Transmisi Suku Bunga',
          analogy: 'Bunga nominal seperti harga di label; bunga riil adalah harga setelah memperhitungkan nilai uangmu yang menyusut karena inflasi.',
          insight: 'Persamaan Fisher: (1 + nominal) = (1 + riil) x (1 + inflasi), sering didekati dengan nominal = riil + inflasi. Bila bunga deposito 7% dan inflasi 3%, bunga riil sekitar (1,07 / 1,03) - 1 = 3,9%. Bila suku bunga acuan naik, pinjaman berbunga mengambang menjadi lebih mahal, konsumen menunda belanja kredit, dan nilai sekarang arus kas masa depan turun sehingga harga aset berbunga cenderung melemah. Sebaliknya suku bunga turun memudahkan pinjaman. Transmisi ini memerlukan waktu dan tidak seragam di semua sektor.',
          cross: { text: 'Makro x Keuangan Usaha', domains: ['Ekonomi', 'Keuangan'], insight: 'Biaya modal (WACC) naik saat bunga naik, sehingga proyek yang tadinya layak bisa tidak lagi memenuhi hurdle rate.' },
          story: { who: 'Cicilan yang Ikut Naik (ilustrasi)', story: 'Seorang pemilik usaha punya pinjaman mengambang Rp 1 miliar. Ketika bunga naik 2 poin persentase, bunga tahunan bertambah Rp 20 juta (1 miliar x 2%), setara sekitar Rp 1,7 juta per bulan. Bila marginnya tipis, tambahan itu bisa menggerus laba yang sudah kecil.', takeaway: 'Ketahui apakah pinjamanmu tetap atau mengambang, dan seberapa sensitif labamu terhadap kenaikan bunga.' },
          actions: ['Daftar semua pinjamanmu dan tandai yang berbunga tetap atau mengambang.', 'Hitung tambahan biaya tahunan bila bunga naik 2 poin persentase.', 'Hitung bunga riil tabungan atau depositomu setelah inflasi.'],
          level: 'Menengah', time: '6 min',
          scenario: {
            title: 'Dilema Bunga Mulai Naik',
            context: 'Bank sentral mulai menaikkan suku bunga acuan dan pinjamanmu mengambang.',
            dilemma: 'Apa yang paling masuk akal?',
            choices: [
              { text: 'Hitung dampaknya, pertimbangkan melunasi sebagian atau beralih ke bunga tetap, dan tahan pinjaman baru yang tidak mendesak.', consequence: 'Kamu mengurangi kerentanan terhadap kenaikan bunga berikutnya.', explanation: 'Mengelola paparan bunga lebih baik daripada menunggu tanpa rencana.', best: true },
              { text: 'Mengambil pinjaman baru besar sebelum naik lagi.', consequence: 'Beban cicilan bertambah di saat arus kas bisa melemah.', explanation: 'Ekspansi berutang saat bunga naik berisiko.' },
              { text: 'Mengabaikan karena pergerakan bunga hanya sedikit.', consequence: 'Kenaikan kecil pada pinjaman besar tetap terasa.', explanation: 'Dampak dihitung dari besar pinjaman dan margin.' }
            ]
          },
          quiz: [
            { q: 'Bunga deposito 7% dan inflasi 3%, bunga riil sekitar...', options: ['10%', '3,9%', '21%', '0%'], answer: 1, why: '(1,07 / 1,03) - 1 sekitar 3,9%.' },
            { q: 'Saat suku bunga acuan naik, pinjaman berbunga mengambang...', options: ['Menjadi lebih murah', 'Menjadi lebih mahal', 'Tidak berubah', 'Dihapus'], answer: 1, why: 'Bunga mengikuti suku acuan.' }
          ]
        },
        {
          id: 'mk-6-kurva',
          label: 'Kurva Imbal Hasil dan Harga Obligasi',
          domain: 'Keuangan',
          summary: 'Harga obligasi bergerak berlawanan dengan imbal hasil, dan bentuk kurva imbal hasil sering dibaca sebagai petunjuk ekspektasi pasar tentang ekonomi.',
          model: 'Yield Curve dan Hubungan Harga-Imbal Hasil Obligasi',
          analogy: 'Seperti papan jungkat-jungkit: saat imbal hasil naik, harga obligasi lama turun, karena pembeli baru bisa mendapat bunga lebih tinggi di tempat lain.',
          insight: 'Obligasi dengan pembayaran tetap bernilai lebih rendah ketika imbal hasil pasar naik, dan lebih tinggi ketika turun. Makin panjang jatuh temponya, makin besar sensitivitasnya. Kurva imbal hasil menggambarkan imbal hasil menurut jatuh tempo. Biasanya menanjak (jangka panjang lebih tinggi). Bila jangka pendek lebih tinggi dari jangka panjang (kurva terbalik), dalam banyak kasus sejarah AS hal itu mendahului perlambatan, tetapi tidak selalu dan waktunya berubah-ubah. Ia sinyal probabilitas, bukan ramalan.',
          cross: { text: 'Makro x Alokasi Aset', domains: ['Keuangan', 'Ekonomi'], insight: 'Perubahan imbal hasil obligasi memengaruhi harga saham, properti, dan biaya pinjaman karena menjadi patokan "imbal hasil tanpa risiko".' },
          story: { who: 'Contoh Hitung Harga Obligasi (ilustrasi)', story: 'Obligasi tanpa kupon yang membayar 100 dalam 1 tahun: pada imbal hasil 5% harganya 100 / 1,05 = 95,24; pada 6% menjadi 94,34 (turun sekitar 0,9%). Untuk jatuh tempo 10 tahun: pada 5% harganya 100 / 1,05^10 = 61,39; pada 6% menjadi 55,84, turun sekitar 9,0%. Perubahan imbal hasil yang sama memukul obligasi panjang jauh lebih keras.', takeaway: 'Jangka panjang berarti sensitivitas lebih besar. Pahami horizon dan risiko bunga sebelum membeli obligasi.' },
          actions: ['Hitung harga obligasi tanpa kupon 1 tahun dan 10 tahun pada imbal hasil pilihanmu.', 'Cari kurva imbal hasil SBN terbaru dari sumber resmi dan lihat bentuknya.', 'Tuliskan horizon dana yang akan kamu taruh di obligasi.'],
          level: 'Mahir', time: '8 min',
          scenario: {
            title: 'Dilema Obligasi Panjang',
            context: 'Imbal hasil mulai naik dan kamu memegang obligasi berjatuh tempo panjang yang akan kamu butuhkan uangnya tahun depan.',
            dilemma: 'Apa pertimbangan utama?',
            choices: [
              { text: 'Cocokkan jatuh tempo dengan kapan dana dibutuhkan, dan pahami bahwa menjual sebelum jatuh tempo bisa rugi bila imbal hasil naik.', consequence: 'Kamu menghindari risiko harga di luar rencana.', explanation: 'Risiko bunga paling berdampak pada obligasi panjang yang dijual sebelum jatuh tempo.', best: true },
              { text: 'Berasumsi obligasi pasti aman nilainya kapan saja.', consequence: 'Kamu bisa terkejut oleh kerugian harga saat menjual.', explanation: 'Obligasi bebas gagal bayar tetap berisiko harga.' },
              { text: 'Menjual semua tanpa menimbang kebutuhan dana.', consequence: 'Kamu bisa mengunci kerugian yang tidak perlu.', explanation: 'Keputusan harus mengikuti horizon dan kebutuhan.' }
            ]
          },
          quiz: [
            { q: 'Saat imbal hasil pasar naik, harga obligasi lama cenderung...', options: ['Naik', 'Turun', 'Tetap', 'Hilang'], answer: 1, why: 'Hubungannya berlawanan.' },
            { q: 'Obligasi berjatuh tempo lebih panjang umumnya...', options: ['Lebih sensitif terhadap perubahan imbal hasil', 'Kurang sensitif', 'Tidak punya risiko', 'Selalu berkupon tinggi'], answer: 0, why: 'Durasi yang lebih panjang berarti sensitivitas lebih besar.' }
          ]
        }
      ]
    },
    {
      title: 'Dunia Terbuka dan Keputusan',
      lessons: [
        {
          id: 'mk-7-neraca',
          label: 'Neraca Pembayaran, Arus Modal, dan Kerentanan Rupiah',
          domain: 'Ekonomi',
          summary: 'Negara yang membutuhkan dana asing untuk menutup defisit transaksinya lebih rentan saat arus modal berbalik. Itu yang sering menggoyang kurs.',
          model: 'Neraca Pembayaran, Transaksi Berjalan, dan Sudden Stop',
          analogy: 'Seperti rumah tangga yang pengeluarannya lebih besar dari pemasukannya dan menutup selisih dengan pinjaman. Selama pemberi pinjaman percaya, aman. Saat mereka berhenti, rumah tangga harus menyesuaikan dengan cepat.',
          insight: 'Neraca pembayaran mencatat transaksi negara dengan dunia: transaksi berjalan (perdagangan barang dan jasa, pendapatan, transfer) dan transaksi modal dan finansial (investasi langsung, portofolio, utang). Secara kasar, defisit transaksi berjalan perlu dibiayai arus modal masuk atau cadangan devisa. Bila arus modal portofolio tiba-tiba berbalik, kurs bisa melemah tajam. Pada 2013, setelah pernyataan bank sentral AS tentang pengurangan stimulus (taper tantrum), Indonesia termasuk lima negara yang dijuluki Fragile Five oleh sebuah bank investasi karena tergantung pada arus modal asing. Cadangan devisa dan transaksi berjalan yang sehat menambah daya tahan.',
          cross: { text: 'Makro x Operasi Usaha', domains: ['Ekonomi', 'Bisnis'], insight: 'Bila rupiah melemah, usaha yang membeli bahan dalam dolar tertekan, sedangkan eksportir bisa diuntungkan. Posisi valutamu perlu dikenali sebelum kurs bergerak.' },
          story: { who: 'Importir dan Eksportir (ilustrasi)', story: 'Rupiah melemah 10% dalam beberapa bulan. Importir yang membayar bahan dalam dolar melihat biayanya naik, sementara harga jual rupiah belum berubah. Eksportir yang menerima dolar mendapat rupiah lebih banyak untuk setiap dolar. Dua usaha di ekonomi yang sama mengalami hal yang berlawanan.', takeaway: 'Ketahui apakah usahamu penerima atau pembayar dolar, dan seberapa besar selisihnya.' },
          actions: ['Hitung persentase biayamu yang terikat dolar atau impor.', 'Hitung persentase pendapatanmu yang terikat dolar.', 'Tentukan satu langkah alami untuk menyeimbangkan, misalnya pemasok lokal atau harga yang menyesuaikan kurs.'],
          level: 'Menengah', time: '7 min', tool: 'stress',
          scenario: {
            title: 'Dilema Rupiah Melemah',
            context: 'Sebagian besar bahan bakumu diimpor dan rupiah melemah cukup dalam.',
            dilemma: 'Bagaimana merespons?',
            choices: [
              { text: 'Hitung dampak biaya, cari pemasok lokal atau alternatif, negosiasikan penyesuaian harga bertahap, dan pertimbangkan perlindungan kurs bila tersedia.', consequence: 'Dampak kurs terkelola dari beberapa arah.', explanation: 'Perlindungan alami dan penyesuaian harga bertahap mengurangi guncangan.', best: true },
              { text: 'Berharap kurs kembali dan tidak berbuat apa-apa.', consequence: 'Margin terus tergerus.', explanation: 'Berharap bukan strategi.' },
              { text: 'Menaikkan harga seketika sebesar persentase pelemahan kurs.', consequence: 'Pelanggan bisa lari.', explanation: 'Elastisitas permintaan membatasi pelimpahan biaya.' }
            ]
          },
          quiz: [
            { q: 'Defisit transaksi berjalan perlu dibiayai oleh...', options: ['Pajak', 'Arus modal masuk atau cadangan devisa', 'Pengangguran', 'Subsidi'], answer: 1, why: 'Secara kasar, neraca pembayaran harus seimbang.' },
            { q: 'Rupiah melemah umumnya merugikan...', options: ['Pembayar dolar yang tidak punya pendapatan dolar', 'Eksportir', 'Semua orang sama', 'Tidak ada'], answer: 0, why: 'Biaya dolar naik tanpa pendapatan dolar yang menyeimbangkan.' }
          ]
        },
        {
          id: 'mk-8-komoditas',
          label: 'Siklus Komoditas dan Penyakit Belanda',
          domain: 'Ekonomi',
          summary: 'Ekonomi yang bergantung pada komoditas ikut naik-turun bersama harganya. Ledakan harga bisa membuat sektor lain melemah dan menyisakan kejutan saat harga berbalik.',
          model: 'Commodity Cycle dan Dutch Disease',
          analogy: 'Seperti petani yang panen raya: saat harga bagus ia menghabiskan semua untung, dan saat harga jatuh ia tidak punya simpanan.',
          insight: 'Harga komoditas dipengaruhi pasokan yang lambat menyesuaikan (butuh waktu membuka tambang atau kebun) dan permintaan global, sehingga bersiklus. Saat harga tinggi, penerimaan ekspor, pajak, dan konsumsi naik; saat jatuh, semuanya menyusut. Istilah Dutch Disease (dipopulerkan sebuah majalah pada 1977 dari pengalaman Belanda setelah penemuan gas) menggambarkan bagaimana ledakan sektor sumber daya bisa menguatkan mata uang dan membuat sektor lain (misalnya manufaktur) kurang kompetitif. Indonesia umumnya dicatat menikmati ledakan komoditas pada 2000-an hingga awal 2010-an dan merasakan perlambatan ketika harga turun setelahnya. Pelajarannya: menabung saat harga tinggi dan mendiversifikasi.',
          cross: { text: 'Makro x Perencanaan Usaha', domains: ['Ekonomi', 'Bisnis'], insight: 'Usaha di daerah penghasil komoditas ikut berayun. Menyimpan kas saat naik dan mengurangi ketergantungan satu pelanggan atau sektor melindungi.' },
          story: { who: 'Toko di Kota Tambang (ilustrasi)', story: 'Saat harga komoditas naik, pelanggan banyak dan toko menambah cabang dengan pinjaman. Ketika harga turun, belanja pelanggan menurun cepat sementara cicilan tetap. Toko lain yang menyimpan sebagian laba dan menjaga biaya tetap rendah bertahan dengan lebih mudah.', takeaway: 'Di masa ledakan, jangan mengunci komitmen yang hanya masuk akal bila harga tinggi bertahan.' },
          actions: ['Tentukan seberapa besar pendapatanmu bergantung pada satu sektor atau komoditas.', 'Tetapkan aturan menyimpan sebagian laba saat musim ramai.', 'Uji apakah biaya tetapmu masih tertutup bila penjualan turun 30%.'],
          level: 'Menengah', time: '6 min',
          scenario: {
            title: 'Dilema Musim Ledakan',
            context: 'Harga komoditas utama daerahmu naik tinggi dan penjualanmu melonjak. Ada tawaran ekspansi besar.',
            dilemma: 'Apa yang paling hati-hati?',
            choices: [
              { text: 'Simpan sebagian laba, ekspansi bertahap dengan komitmen yang masih tertutup bila penjualan turun, dan cari pelanggan di sektor lain.', consequence: 'Kamu tumbuh sambil tetap tahan banting saat siklus berbalik.', explanation: 'Siklus komoditas pasti berbalik; waktunya yang tidak pasti.', best: true },
              { text: 'Ekspansi maksimal dengan utang karena harga sedang tinggi.', consequence: 'Penurunan harga bisa menjebak dalam cicilan.', explanation: 'Mengasumsikan puncak bertahan selamanya berisiko.' },
              { text: 'Menolak ekspansi apa pun.', consequence: 'Kamu bisa melewatkan pertumbuhan yang wajar.', explanation: 'Yang dibutuhkan adalah ekspansi terukur, bukan berhenti.' }
            ]
          },
          quiz: [
            { q: 'Dutch Disease menggambarkan...', options: ['Wabah penyakit', 'Ledakan sumber daya yang menguatkan mata uang dan melemahkan sektor lain', 'Krisis bank', 'Inflasi rendah'], answer: 1, why: 'Sektor non-sumber daya kehilangan daya saing.' },
            { q: 'Cara bertahan di ekonomi komoditas adalah...', options: ['Menghabiskan semua laba saat naik', 'Menabung saat naik dan mendiversifikasi', 'Berutang maksimal', 'Menunggu pemerintah'], answer: 1, why: 'Siklus pasti berbalik, jadi cadangan dan diversifikasi melindungi.' }
          ]
        },
        {
          id: 'mk-9-skenario',
          label: 'Uji Tekanan Usaha: Bunga Naik, Rupiah Melemah, Biaya Naik',
          domain: 'Bisnis',
          summary: 'Daripada menebak arah ekonomi, hitung seberapa tahan usahamu bila hal buruk terjadi. Itulah gunanya skenario dan uji tekanan.',
          model: 'Scenario Planning dan Stress Testing',
          analogy: 'Seperti memeriksa jembatan dengan menaruh beban berat di atasnya sebelum dilalui truk sungguhan. Kamu tidak menebak kapan truk datang; kamu memastikan jembatan kuat.',
          insight: 'Uji tekanan membuat beberapa skenario (dasar, buruk, sangat buruk), mengubah asumsi kunci seperti bunga, kurs, harga bahan, dan penjualan, lalu menghitung dampak ke laba dan arus kas. Tujuannya melihat titik patah dan menyiapkan respons sebelumnya. Pisahkan faktor yang bisa dilimpahkan ke pelanggan dari yang tidak, karena itu menentukan dampak bersih. Hasilnya bukan ramalan, tetapi peta kerentanan yang menunjuk di mana perlu bantalan kas, perlindungan, atau pemasok cadangan.',
          cross: { text: 'Makro x Manajemen Risiko', domains: ['Bisnis', 'Ekonomi'], insight: 'Perusahaan besar menjalankan uji tekanan secara rutin. Pemilik usaha kecil bisa melakukannya dengan spreadsheet sederhana.' },
          story: { who: 'Contoh Hitung Uji Tekanan (ilustrasi)', story: 'Usaha dengan omzet Rp 10 miliar, HPP 60% (Rp 6 miliar) yang separuhnya terikat dolar (Rp 3 miliar), biaya operasional Rp 2 miliar, dan pinjaman mengambang Rp 2 miliar berbunga 10% (Rp 200 juta). Laba sebelum pajak = 10 - 6 - 2 - 0,2 = Rp 1,8 miliar. Skenario buruk: rupiah melemah 10% (biaya +Rp 300 juta) dan bunga naik 2 poin (+Rp 40 juta). Laba turun menjadi Rp 1,46 miliar (turun sekitar 19%). Bila setengah kenaikan biaya kurs bisa dilimpahkan lewat harga (Rp 150 juta), laba menjadi sekitar Rp 1,61 miliar (turun sekitar 11%).', takeaway: 'Kemampuan menaikkan harga adalah bantalan terbesar. Tanyakan seberapa besar yang sungguh bisa kamu limpahkan.' },
          actions: ['Susun tiga skenario (dasar, buruk, sangat buruk) untuk usahamu.', 'Hitung dampak masing-masing ke laba dan kas bulanan.', 'Tentukan satu respons siap pakai untuk skenario buruk.'],
          level: 'Mahir', time: '8 min', tool: 'stress',
          scenario: {
            title: 'Dilema Titik Patah',
            context: 'Uji tekananmu menunjukkan bahwa dalam skenario sangat buruk, kas habis dalam empat bulan.',
            dilemma: 'Apa yang kamu lakukan sekarang, saat usaha masih sehat?',
            choices: [
              { text: 'Bangun bantalan kas, negosiasi fasilitas cadangan, kurangi biaya tetap, dan tentukan pemicu untuk bertindak lebih awal.', consequence: 'Kamu memperpanjang daya tahan sebelum guncangan datang.', explanation: 'Persiapan paling murah dilakukan sebelum krisis.', best: true },
              { text: 'Menganggap skenario itu tidak mungkin dan lanjut seperti biasa.', consequence: 'Bila guncangan datang, kamu tidak punya rencana.', explanation: 'Uji tekanan berguna justru untuk hal yang tidak diharapkan.' },
              { text: 'Menahan semua pertumbuhan secara permanen.', consequence: 'Kamu kehilangan peluang tanpa kebutuhan.', explanation: 'Sesuaikan ukuran risiko, bukan hentikan usaha.' }
            ]
          },
          quiz: [
            { q: 'Tujuan uji tekanan adalah...', options: ['Meramal masa depan dengan tepat', 'Melihat titik patah dan menyiapkan respons', 'Menghindari pajak', 'Menaikkan harga saham'], answer: 1, why: 'Ia memetakan kerentanan, bukan meramal.' },
            { q: 'Faktor yang paling mengurangi dampak kenaikan biaya adalah...', options: ['Kemampuan melimpahkan ke harga', 'Menutup mata', 'Menambah utang', 'Menunda laporan'], answer: 0, why: 'Daya menaikkan harga menentukan dampak bersih.' }
          ]
        },
        {
          id: 'mk-10-dasbor',
          label: 'Dasbor Makro Bulanan: Apa yang Dibaca dan dari Mana',
          domain: 'Ekonomi',
          summary: 'Tidak perlu memantau semuanya. Lima sampai tujuh indikator dari sumber resmi, dibaca konsisten tiap bulan, cukup untuk mengarahkan keputusan usaha.',
          model: 'Macro Dashboard: Pilih Sedikit, Baca Rutin, Tindak dengan Aturan',
          analogy: 'Seperti panel instrumen kendaraan: bukan semua sensor mesin, hanya yang perlu kamu ketahui agar mengemudi aman.',
          insight: 'Susun dasbor kecil: inflasi (BPS), pertumbuhan PDB (BPS), suku bunga acuan dan kurs (Bank Indonesia), cadangan devisa dan neraca pembayaran (Bank Indonesia), PMI manufaktur (S&P Global), serta realisasi APBN (Kementerian Keuangan). Catat arah dan perubahan, bukan hanya angka. Tetapkan aturan tindakan sebelumnya, misalnya: bila inflasi bahan pokok naik di atas ambang tertentu dua bulan berturut-turut, tinjau harga; bila bunga acuan naik, hitung ulang cicilan. Hindari meramal; fokus pada respons. Cek rilis dari sumber resmi, bukan kutipan media sosial, dan perhatikan tanggal rilis dan revisi.',
          cross: { text: 'Makro x Disiplin Keputusan', domains: ['Ekonomi', 'Psikologi'], insight: 'Aturan tindakan yang ditulis sebelumnya mengurangi keputusan emosional saat berita menegangkan.' },
          story: { who: 'Aturan Tindakan Pemilik Warung (ilustrasi)', story: 'Seorang pemilik warung menulis tiga aturan: bila harga bahan pokok utama naik lebih dari 8% dalam sebulan, ia meninjau harga menu; bila bunga cicilan naik, ia menghitung ulang anggaran; bila penjualan mingguan turun dua minggu berturut-turut, ia mengurangi pesanan stok. Ia tidak perlu memahami semua teori; ia hanya perlu konsisten membaca dan bertindak.', takeaway: 'Dasbor yang sederhana dan aturan tindakan yang jelas mengalahkan analisis rumit yang tidak pernah dipakai.' },
          actions: ['Pilih 5 indikator dan catat sumber resmi serta kapan dirilis.', 'Buat tabel bulanan sederhana: nilai, arah, dan catatan dampak pada usahamu.', 'Tulis tiga aturan tindakan "jika ini terjadi, maka saya lakukan itu".'],
          level: 'Pemula', time: '6 min',
          scenario: {
            title: 'Dilema Banjir Berita',
            context: 'Setiap hari ada berita ekonomi yang saling bertentangan dan kamu merasa harus bereaksi terhadap semuanya.',
            dilemma: 'Bagaimana kamu menyikapinya?',
            choices: [
              { text: 'Pantau dasbor kecil dari sumber resmi tiap bulan dan bertindak hanya bila aturan tindakanmu terpicu.', consequence: 'Kamu tetap terinformasi tanpa kelelahan dan reaksi berlebihan.', explanation: 'Sedikit indikator yang dibaca konsisten lebih berguna daripada banyak yang dibaca acak.', best: true },
              { text: 'Mengubah rencana setiap kali ada berita baru.', consequence: 'Keputusanmu tidak konsisten dan mahal.', explanation: 'Berita harian sebagian besar noise.' },
              { text: 'Tidak memantau apa pun.', consequence: 'Kamu bisa terlambat menyadari perubahan penting.', explanation: 'Tanpa pemantauan, kamu hanya bereaksi saat sudah terlambat.' }
            ]
          },
          quiz: [
            { q: 'Sumber yang tepat untuk data inflasi Indonesia adalah...', options: ['Kutipan media sosial', 'Badan Pusat Statistik', 'Grup percakapan', 'Perkiraan teman'], answer: 1, why: 'BPS merilis data inflasi resmi.' },
            { q: 'Aturan tindakan yang baik dibuat...', options: ['Saat panik', 'Sebelum peristiwa terjadi', 'Setelah rugi', 'Tidak perlu'], answer: 1, why: 'Dibuat saat tenang agar dipatuhi saat tegang.' }
          ]
        }
      ]
    }
  ]
});
