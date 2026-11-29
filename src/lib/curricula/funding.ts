import { buildPath, LessonSpec } from '../curriculumBuilder';

// Edukasi umum, bukan nasihat hukum, pajak, atau keuangan. Semua angka adalah ilustrasi untuk berhitung.
// Aturan penawaran saham, urunan modal (crowdfunding), dan pinjaman antarpihak diatur hukum Indonesia dan
// berubah; jalur ini sengaja tidak merinci pasal atau angka regulasi. Untuk transaksi nyata, rujuk OJK dan
// minta notaris atau penasihat hukum menyusun dokumennya.

type Choice = [text: string, consequence: string, explanation: string];
type Q = [q: string, options: string[], answer: number, why: string];

const lesson = (
  id: string, label: string, level: LessonSpec['level'], time: string,
  summary: string, model: string, analogy: string, insight: string,
  cross: string, crossInsight: string, who: string, story: string, takeaway: string,
  actions: [string, string, string],
  scenario: { title: string; context: string; dilemma: string; choices: [Choice, Choice, Choice] },
  quiz: [Q, Q],
): LessonSpec => ({
  id, label, domain: 'Keuangan', summary, model, analogy, insight,
  cross: { text: cross, domains: ['Keuangan', 'Bisnis'], insight: crossInsight },
  story: { who, story, takeaway }, actions, level, time,
  scenario: {
    ...scenario,
    choices: scenario.choices.map(([text, consequence, explanation], i) => ({ text, consequence, explanation, ...(i === 0 ? { best: true } : {}) })),
  },
  quiz: quiz.map(([q, options, answer, why]) => ({ q, options, answer, why })),
});

export const FUNDING_CURRICULUM = buildPath({
  id: 'curriculum-pendanaan-usaha',
  topic: 'Pendanaan Usaha: Modal Sendiri, Utang, dan Investor',
  description:
    'Delapan pelajaran tentang cara mendanai usaha tanpa menyesal kemudian: kapan cukup modal sendiri, kapan utang masuk akal, bagaimana valuasi dan dilusi bekerja, cara membaca cap table dan term sheet, dan cara menghitung napas kas. Berisi contoh hitung dan pertanyaan untuk dibawa ke notaris atau penasihat hukum, bukan pengganti keduanya.',
  stages: [
    {
      title: 'Memilih Sumber Dana',
      lessons: [
        lesson(
          'fd-1-sumber', 'Peta Sumber Dana: Sendiri, Utang, atau Ekuitas', 'Pemula', '6 min',
          'Uang untuk usaha datang dari tiga jalur besar: tabungan dan laba sendiri, pinjaman yang harus dikembalikan, dan investor yang membeli sebagian kepemilikan. Masing-masing punya harga yang berbeda.',
          'Tiga Jalur Dana',
          'Modal sendiri seperti membangun rumah dari tabungan: lambat tetapi milikmu penuh. Utang seperti KPR: rumah cepat jadi tetapi cicilan jalan terus. Investor seperti mengajak patungan: cepat dan besar, tetapi ada yang ikut memegang kunci.',
          'Modal sendiri (bootstrapping) murah secara kontrol tetapi membatasi kecepatan tumbuh. Utang tidak mengurangi kepemilikanmu, tetapi bunga dan cicilan wajib dibayar walau usaha sedang sepi. Ekuitas tidak punya cicilan, tetapi kamu menyerahkan sebagian kepemilikan dan laba masa depan, dan biasanya sebagian suara dalam keputusan. Tidak ada jalur yang selalu terbaik; yang penting cocok dengan sifat usahanya.',
          'Pendanaan x Psikologi Kontrol', 'Banyak pendiri menilai terlalu rendah harga melepas kepemilikan karena kerugiannya baru terasa bertahun-tahun kemudian, sedangkan cicilan terasa tiap bulan. Kita cenderung menghindari rasa sakit yang dekat, bukan yang mahal.',
          'Dua Warung Kopi (ilustrasi)', 'Dua pemilik membuka kedai serupa. Yang satu memakai tabungan dan tumbuh pelan, buka cabang kedua di tahun ketiga. Yang lain meminjam untuk tiga cabang sekaligus; saat musim hujan sepi, cicilan menekannya. Bukan utangnya yang salah, tetapi penjualan yang belum stabil sudah dibebani cicilan tetap.',
          'Cocokkan sifat dana dengan sifat usaha: arus kas yang tidak pasti sulit memikul cicilan tetap.',
          ['Tulis berapa dana yang kamu butuhkan dan untuk apa saja (alat, stok, gaji, pemasaran).', 'Untuk tiap kebutuhan, tandai apakah hasilnya pasti atau masih percobaan.', 'Kebutuhan yang masih percobaan sebaiknya didanai dari sumber yang tidak punya cicilan.'],
          {
            title: 'Dilema Pilih Jalur', context: 'Kamu butuh dana untuk membuka cabang kedua, dan ada tiga tawaran: pinjaman bank, patungan teman, atau menunda setahun sambil menabung.',
            dilemma: 'Penjualan kedai pertamamu naik turun. Mana yang paling masuk akal ditimbang lebih dulu?',
            choices: [
              ['Hitung dulu apakah laba bulanan sanggup menutup cicilan pada bulan terburuk, baru pilih jalur.', 'Kamu memilih berdasarkan ketahanan, bukan semangat.', 'Cicilan harus sanggup dibayar di bulan sepi, bukan hanya bulan ramai.'],
              ['Ambil pinjaman terbesar yang ditawarkan agar cabang langsung mewah.', 'Beban tetap naik sebelum penjualan terbukti.', 'Semakin besar cicilan, semakin sempit ruang salah.'],
              ['Ajak teman patungan tanpa perjanjian tertulis supaya cepat.', 'Hubungan dan kepemilikan jadi kabur.', 'Patungan tanpa dokumen sering menjadi sumber sengketa.'],
            ],
          },
          [
            ['Keuntungan utama ekuitas dibanding utang adalah...', ['Tidak perlu membagi apa pun', 'Tidak ada cicilan wajib', 'Selalu lebih murah', 'Tidak perlu dokumen'], 1, 'Investor ekuitas tidak menagih cicilan tetap, tetapi mereka memiliki sebagian usaha.'],
            ['Kebutuhan dana yang masih percobaan paling cocok didanai...', ['Pinjaman jangka pendek berbunga tetap', 'Sumber yang tidak menuntut cicilan tetap', 'Kartu kredit', 'Tidak perlu didanai'], 1, 'Karena hasilnya belum pasti, cicilan tetap menambah risiko.'],
          ],
        ),
        lesson(
          'fd-2-utang', 'Utang yang Sehat: Bunga, Cicilan, dan Daya Bayar', 'Pemula', '6 min',
          'Utang menjadi alat bila usaha menghasilkan lebih banyak dari biayanya, dan menjadi jerat bila cicilan melebihi kemampuan kas. Ukuran dasarnya: apakah arus kas bulanan sanggup menutup cicilan dengan ruang aman.',
          'Daya Bayar dan Leverage',
          'Utang seperti pengungkit: dengan satu tangan kamu mengangkat beban lebih berat, tetapi bila pijakannya goyah, beban itu menimpamu. Pijakannya adalah arus kas yang stabil.',
          'Cicilan bulanan harus dibandingkan dengan kas bersih yang dihasilkan usaha sebelum cicilan. Banyak pemberi pinjaman memakai rasio daya bayar, yaitu kas tersedia dibagi cicilan; angka di atas 1 berarti cukup, tetapi di bawah banyak usaha butuh margin aman jauh di atas itu karena penjualan berfluktuasi. Contoh ilustrasi: pinjaman Rp 100 juta, bunga 12% setahun, bunga tahun pertama sekitar Rp 12 juta. Bila dana itu menambah laba Rp 20 juta setahun, utang menguntungkan; bila hanya Rp 8 juta, kamu merugi Rp 4 juta setiap tahun dari selisihnya. Periksa juga biaya selain bunga: provisi, asuransi, denda.',
          'Utang x Ekonomi Bunga', 'Bunga adalah harga waktu. Selisih antara hasil dana dan bunganya menentukan apakah leverage memperbesar untung atau memperbesar rugi.',
          'Dua Usaha, Satu Bunga (ilustrasi)', 'Usaha A memakai pinjaman Rp 100 juta untuk mesin yang menambah laba Rp 20 juta setahun. Usaha B memakai pinjaman yang sama untuk renovasi yang hasilnya belum jelas. Bunga keduanya sama, 12 juta setahun. A selisih positif, B bergantung pada keberuntungan.',
          'Utang bukan baik atau buruk; yang menentukan adalah hasil dana dibanding biayanya dan kemampuan bertahan saat sepi.',
          ['Hitung total biaya pinjaman, termasuk provisi dan biaya lain, bukan hanya bunga nominal.', 'Hitung cicilan jika penjualan turun 30%, apakah kasmu masih cukup?', 'Tulis hasil tambahan nyata yang diharapkan dari dana itu, dan buktinya.'],
          {
            title: 'Dilema Cicilan', context: 'Bank menyetujui pinjaman lebih besar dari yang kamu minta. Cicilannya terlihat sanggup di bulan ramai.',
            dilemma: 'Apa langkah paling bijak?',
            choices: [
              ['Ambil sesuai kebutuhan yang terhitung dan uji cicilan pada skenario penjualan turun.', 'Kamu menjaga ruang aman.', 'Persetujuan bank bukan bukti usahamu sanggup membayarnya.'],
              ['Ambil semuanya sebagai cadangan.', 'Bunga berjalan pada uang yang belum dipakai.', 'Dana menganggur tetap berbunga.'],
              ['Tolak semua utang selamanya.', 'Kamu kehilangan alat yang sebenarnya bisa berguna.', 'Utang yang terukur bisa mempercepat usaha yang sudah terbukti.'],
            ],
          },
          [
            ['Utang paling menguntungkan bila...', ['Bunganya paling kecil di pasar', 'Hasil tambahan dari dana melebihi biaya utangnya', 'Bank menyetujuinya cepat', 'Cicilannya panjang'], 1, 'Yang menentukan adalah selisih hasil dan biaya, plus kemampuan bertahan.'],
            ['Menguji cicilan pada skenario penjualan turun bertujuan untuk...', ['Menurunkan bunga', 'Memastikan kas masih cukup saat sepi', 'Menaikkan omzet', 'Menghindari pajak'], 1, 'Cicilan tetap harus dibayar walau penjualan turun.'],
          ],
        ),
        lesson(
          'fd-3-runway', 'Runway: Berapa Lama Napas Kasmu', 'Pemula', '6 min',
          'Runway adalah berapa bulan usaha bisa bertahan dengan kas yang ada pada laju pembakaran kas bersihnya. Mencari dana saat kas hampir habis membuat posisi tawar jauh lebih lemah.',
          'Runway = Kas / Burn Bersih',
          'Runway seperti bahan bakar pesawat: pilot tidak menunggu tangki kosong untuk mencari bandara. Ia memutuskan saat masih tersisa cukup untuk pilihan.',
          'Burn bersih adalah pengeluaran bulanan dikurangi pemasukan bulanan. Runway dihitung dari kas dibagi burn bersih. Contoh ilustrasi: kas Rp 600 juta, burn bersih Rp 50 juta per bulan, runway 12 bulan. Proses mencari pendanaan sering memakan beberapa bulan, sehingga banyak pendiri mulai bergerak saat runway masih sekitar enam bulan atau lebih. Burn tidak tetap: kalau kamu merekrut dan membeli iklan, runway memendek. Perbarui hitungannya tiap bulan.',
          'Runway x Psikologi Mendesak', 'Orang yang terdesak menerima syarat yang biasanya ditolaknya. Runway yang panjang membeli kebebasan untuk berkata tidak.',
          'Kehabisan Napas (ilustrasi)', 'Sebuah usaha rintisan menghitung runway-nya dan mendapati tinggal tiga bulan. Investor yang mengetahuinya menawar valuasi lebih rendah. Usaha serupa yang mulai mencari dana saat runway sepuluh bulan bisa membandingkan beberapa tawaran.',
          'Mulailah mencari dana saat kamu masih bisa berkata tidak.',
          ['Hitung kas dan burn bersih bulan ini, lalu runway-mu.', 'Tentukan satu tanggal batas untuk mulai mencari dana atau memotong biaya.', 'Tulis dua cara menambah pemasukan atau menekan burn bila runway di bawah enam bulan.'],
          {
            title: 'Dilema Runway Menipis', context: 'Runway tersisa tujuh bulan dan penjualan naik pelan. Investor menawar dengan syarat berat.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Pangkas burn sambil membuka pembicaraan dengan beberapa sumber agar punya pembanding.', 'Kamu menambah waktu dan pilihan.', 'Satu tawaran tanpa pembanding hampir selalu lebih mahal.'],
              ['Terima tawaran pertama agar tenang.', 'Syarat berat melekat bertahun-tahun.', 'Rasa lega singkat dibayar mahal.'],
              ['Abaikan angka dan berharap penjualan melonjak.', 'Kas habis sebelum harapan terjadi.', 'Harapan bukan rencana.'],
            ],
          },
          [
            ['Runway dihitung dari...', ['Omzet dibagi laba', 'Kas dibagi burn bersih bulanan', 'Utang dibagi aset', 'Laba dikali dua'], 1, 'Runway adalah jumlah bulan kas bertahan pada laju burn saat ini.'],
            ['Mengapa mulai mencari dana sebelum kas menipis?', ['Agar pajaknya lebih kecil', 'Agar posisi tawar lebih kuat', 'Agar bunga hilang', 'Tidak ada alasan'], 1, 'Kebutuhan mendesak melemahkan tawar-menawar.'],
          ],
        ),
      ],
    },
    {
      title: 'Ekuitas: Memahami Valuasi dan Kepemilikan',
      lessons: [
        lesson(
          'fd-4-valuasi', 'Valuasi, Pre-Money, dan Dilusi', 'Menengah', '7 min',
          'Saat investor masuk, kepemilikanmu mengecil (terdilusi), tetapi kuenya diharapkan membesar. Memahami pre-money dan post-money mencegah salah hitung persentase.',
          'Pre-Money dan Post-Money',
          'Dilusi seperti membagi pizza menjadi lebih banyak potong: tiap potongmu lebih kecil, tetapi bila pizzanya juga jadi lebih besar karena dana baru, potongan itu bisa bernilai lebih.',
          'Valuasi pre-money adalah nilai usaha sebelum dana baru masuk; post-money adalah pre-money ditambah dana baru. Persentase investor = dana dibagi post-money. Contoh ilustrasi: pre-money Rp 8 miliar, investor menyetor Rp 2 miliar, post-money Rp 10 miliar, investor memegang 20%, kamu dari 100% menjadi 80%. Ronde berikut: pre-money Rp 20 miliar, dana Rp 5 miliar, post Rp 25 miliar, investor baru 20%. Kepemilikanmu menjadi 80% x 80% = 64%, investor pertama 16%. Valuasi di awal hanyalah kesepakatan, bukan harga yang pasti; menaikkannya terlalu tinggi bisa menyulitkan ronde berikut.',
          'Valuasi x Negosiasi', 'Valuasi adalah hasil tawar-menawar, bukan fakta. Memahami hitungannya mencegahmu terkecoh oleh tampilan angka besar tanpa melihat persentase yang kamu lepas.',
          'Hitung Sebelum Tanda Tangan (ilustrasi)', 'Seorang pendiri bangga valuasinya Rp 10 miliar, tetapi tidak sadar angka itu post-money; pre-money sebenarnya Rp 8 miliar dan dana Rp 2 miliar, sehingga ia melepas 20%, bukan 15% seperti yang ia kira.',
          'Selalu tanyakan: angka ini pre-money atau post-money, dan berapa persen yang saya lepas?',
          ['Hitung persentase yang dilepas pada tiga skenario valuasi dan dana.', 'Simulasikan dua ronde berurutan dan lihat kepemilikanmu akhir.', 'Tulis dua pertanyaan tentang syarat selain valuasi untuk ditanyakan kepada calon investor.'],
          {
            title: 'Dilema Valuasi Tinggi', context: 'Dua investor menawar: A dengan valuasi lebih tinggi tetapi syarat berat, B dengan valuasi lebih rendah dan syarat ringan.',
            dilemma: 'Bagaimana memilihnya?',
            choices: [
              ['Bandingkan persentase yang dilepas dan seluruh syarat, bukan hanya angka valuasi.', 'Kamu menilai paket secara utuh.', 'Syarat berat bisa menghapus keuntungan dari valuasi tinggi.'],
              ['Pilih valuasi tertinggi saja.', 'Syarat tersembunyi bisa merugikan.', 'Angka utama bukan satu-satunya harga.'],
              ['Pilih yang tercepat cair.', 'Kecepatan bukan ukuran kecocokan.', 'Cepat cair tidak sama dengan cocok.'],
            ],
          },
          [
            ['Pre-money Rp 8 miliar, dana Rp 2 miliar. Persentase investor?', ['10%', '20%', '25%', '40%'], 1, 'Post-money Rp 10 miliar, 2 / 10 = 20%.'],
            ['Pemilik 80% melepas 20% di ronde baru. Kepemilikannya menjadi...', ['60%', '64%', '70%', '80%'], 1, '80% x 80% = 64%.'],
          ],
        ),
        lesson(
          'fd-5-captable', 'Cap Table, ESOP, dan Vesting', 'Menengah', '7 min',
          'Cap table adalah tabel siapa memegang berapa persen. ESOP menyisihkan jatah untuk karyawan, dan vesting membuat jatah itu diperoleh bertahap supaya adil bagi yang bertahan.',
          'Cap Table dan Vesting',
          'Vesting seperti cicilan kepemilikan: jatahmu terbuka sedikit demi sedikit seiring waktu kamu bertahan, bukan sekaligus di hari pertama.',
          'Cap table menampilkan pendiri, investor, dan pemegang opsi, beserta persentasenya sebelum dan sesudah tiap ronde. Cadangan opsi karyawan (ESOP) biasanya dibuat dari sebagian saham dan menambah dilusi. Vesting yang umum dipakai adalah beberapa tahun dengan masa tunggu awal (cliff) sekitar satu tahun; angka ini kebiasaan, bukan aturan, dan bisa dinegosiasikan. Untuk pendiri, vesting melindungi bila salah satu pergi lebih awal. Dokumen kepemilikan di Indonesia perlu disusun dengan notaris agar sah dan tercatat.',
          'Kepemilikan x Keadilan', 'Pembagian yang terasa adil di awal bisa jadi tidak adil bila ada yang berhenti kerja setelah tiga bulan. Vesting memisahkan persahabatan dari persentase.',
          'Pendiri yang Pergi (ilustrasi)', 'Tiga teman mendirikan usaha dengan 33% masing-masing tanpa vesting. Satu orang pergi setelah empat bulan dan tetap memegang sepertiga. Calon investor mundur karena kepemilikan itu tidak seimbang dengan kontribusinya.',
          'Atur vesting sejak awal, selagi semua masih berteman.',
          ['Buat cap table sederhana untuk usahamu hari ini.', 'Tentukan apakah pendiri dan anggota kunci perlu vesting dan berapa lama.', 'Diskusikan draf dengan notaris sebelum mengikat siapa pun.'],
          {
            title: 'Dilema Pembagian Saham', context: 'Kamu dan dua temanmu hendak membagi kepemilikan sama rata, tanpa catatan kontribusi.',
            dilemma: 'Apa yang paling bijak?',
            choices: [
              ['Bagi berdasarkan peran dan komitmen, dengan vesting, dan tuangkan dalam dokumen bersama notaris.', 'Kepemilikan jelas dan terlindungi.', 'Kejelasan di awal mencegah sengketa belakangan.'],
              ['Bagi rata dan cukup lisan.', 'Rawan sengketa saat ada yang pergi.', 'Janji lisan sulit dibuktikan.'],
              ['Tunda membicarakannya sampai ada investor.', 'Pembicaraan jadi lebih sulit saat taruhannya besar.', 'Makin lama makin mahal.'],
            ],
          },
          [
            ['Fungsi utama vesting adalah...', ['Menaikkan valuasi', 'Membuat kepemilikan diperoleh bertahap seiring waktu bertahan', 'Menghindari pajak', 'Menghapus dilusi'], 1, 'Vesting melindungi dari pembagian yang tidak adil jika seseorang pergi cepat.'],
            ['Cap table menampilkan...', ['Arus kas harian', 'Siapa memegang berapa persen kepemilikan', 'Daftar pelanggan', 'Struktur biaya'], 1, 'Cap table adalah peta kepemilikan.'],
          ],
        ),
        lesson(
          'fd-6-konversi', 'Utang Konversi dan Instrumen Awal', 'Mahir', '7 min',
          'Pada tahap sangat awal, valuasi sulit disepakati. Instrumen seperti convertible note atau SAFE menunda penentuan valuasi sampai ronde berikutnya, dengan imbalan diskon atau batas harga bagi pemodal awal.',
          'Convertible dan Diskon',
          'Seperti membayar uang muka di muka untuk tiket konser: kamu dapat harga lebih murah karena percaya lebih awal, tetapi jumlah akhirnya baru jelas saat tiket dijual resmi.',
          'Convertible note adalah pinjaman yang dapat diubah menjadi saham pada ronde berikut, biasanya dengan diskon. SAFE dikembangkan oleh Y Combinator pada 2013 sebagai kesepakatan masa depan tanpa bunga dan tanpa tanggal jatuh tempo. Contoh ilustrasi: pemodal awal menyetor Rp 500 juta dengan diskon 20%; saat ronde berikut harga Rp 1.000 per saham, ia mengonversi pada Rp 800, mendapat 625.000 saham. Perhatikan batas valuasi (cap), bunga, dan jatuh tempo pada note. Instrumen ini praktis tetapi dapat menumpuk dilusi tanpa terasa; dokumen dan keabsahannya menurut hukum Indonesia perlu ditinjau penasihat hukum.',
          'Instrumen x Penundaan Keputusan', 'Menunda keputusan valuasi menghemat waktu sekarang tetapi menumpuk dilusi yang baru terlihat nanti.',
          'Dilusi yang Tak Terasa (ilustrasi)', 'Sebuah rintisan mengumpulkan tiga instrumen awal dari tiga pemodal. Saat ronde resmi tiba, semuanya terkonversi sekaligus dan pendiri baru sadar kepemilikannya turun lebih besar dari perkiraannya.',
          'Catat semua instrumen yang belum terkonversi dan simulasikan dilusinya sebelum menambah yang baru.',
          ['Hitung konversi sederhana dari contoh Rp 500 juta dengan diskon 20%.', 'Buat daftar semua instrumen yang belum terkonversi di usahamu bila ada.', 'Tulis pertanyaan tentang cap, bunga, dan jatuh tempo untuk dibawa ke penasihat hukum.'],
          {
            title: 'Dilema Tanpa Valuasi', context: 'Seorang kenalan ingin menyetor dana awal tetapi kalian belum sepakat soal valuasi.',
            dilemma: 'Bagaimana menyikapinya?',
            choices: [
              ['Pertimbangkan instrumen konversi dengan syarat jelas, simulasikan dilusinya, dan tinjau dokumennya dengan penasihat hukum.', 'Kamu menunda valuasi tanpa buta soal dampaknya.', 'Menunda keputusan boleh asal dampaknya dihitung.'],
              ['Sepakati valuasi asal-asalan agar cepat.', 'Valuasi yang tidak masuk akal menyulitkan ronde berikut.', 'Angka asal bisa menjadi beban.'],
              ['Terima dana tanpa dokumen.', 'Hak dan kewajiban tidak jelas.', 'Dana tanpa dokumen rawan sengketa.'],
            ],
          },
          [
            ['Diskon 20%, harga ronde Rp 1.000. Harga konversi?', ['Rp 200', 'Rp 800', 'Rp 1.000', 'Rp 1.200'], 1, 'Rp 1.000 x 0,8 = Rp 800.'],
            ['Risiko utama menumpuk banyak instrumen awal adalah...', ['Pajak hilang', 'Dilusi besar yang baru terasa saat konversi', 'Bunga negatif', 'Valuasi pasti naik'], 1, 'Semua terkonversi bersamaan dan memperbesar dilusi.'],
          ],
        ),
      ],
    },
    {
      title: 'Syarat, Risiko, dan Keputusan',
      lessons: [
        lesson(
          'fd-7-termsheet', 'Membaca Term Sheet: Lebih dari Sekadar Valuasi', 'Mahir', '8 min',
          'Term sheet memuat syarat kunci investasi. Selain valuasi, ada hak yang menentukan siapa dapat apa saat usaha dijual atau gagal, seperti liquidation preference, anti-dilusi, dan hak suara.',
          'Syarat Ekonomi dan Kendali',
          'Valuasi adalah harga di etalase; term sheet adalah daftar biaya tambahan di struk. Harga akhir baru terlihat setelah membaca keduanya.',
          'Liquidation preference menentukan siapa dibayar lebih dulu saat usaha dijual. Contoh ilustrasi dengan preferensi 1x non-participating: investor menyetor Rp 2 miliar untuk 20%. Jika usaha terjual Rp 5 miliar, ia memilih yang lebih besar antara Rp 2 miliar (preferensi) atau 20% x 5 = Rp 1 miliar, sehingga ia mengambil Rp 2 miliar dan sisanya Rp 3 miliar dibagi pemegang lain. Jika terjual Rp 20 miliar, ia mengonversi dan mendapat 20% = Rp 4 miliar. Hak lain yang perlu ditanyakan: anti-dilusi, kursi dewan, hak veto, dan syarat pengikat eksklusif. Setiap istilah punya varian; minta penasihat hukum menjelaskan versi yang ada di dokumenmu.',
          'Syarat x Insentif', 'Syarat investasi membentuk perilaku kedua pihak. Syarat yang terlalu menekan pendiri dapat melemahkan motivasi justru saat kerja keras paling dibutuhkan.',
          'Dua Hasil, Satu Dokumen (ilustrasi)', 'Dua usaha dijual dengan harga sama. Pada yang pertama preferensi investor membuat pendiri menerima jauh lebih sedikit dari persentasenya; pada yang kedua tidak ada preferensi sehingga pembagiannya mengikuti persentase. Keduanya valuasi sama di awal.',
          'Hitung pembagian hasil pada beberapa skenario penjualan sebelum menandatangani.',
          ['Ambil contoh term sheet (atau ringkasannya) dan tandai syarat selain valuasi.', 'Hitung pembagian hasil pada tiga harga jual berbeda.', 'Tulis pertanyaan untuk penasihat hukum tentang setiap syarat yang belum dipahami.'],
          {
            title: 'Dilema Syarat Berat', context: 'Investor menawarkan valuasi bagus tetapi dengan preferensi likuidasi yang lebih dari satu kali dan hak veto luas.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Hitung dampaknya pada beberapa skenario, negosiasikan, dan libatkan penasihat hukum sebelum menyetujui.', 'Kamu melihat harga sebenarnya.', 'Valuasi tinggi tidak cukup bila syaratnya menggerus bagianmu.'],
              ['Terima karena valuasinya tinggi.', 'Bagianmu bisa jauh lebih kecil saat usaha dijual.', 'Angka depan menutupi syarat belakang.'],
              ['Tolak semua investor.', 'Kamu menutup jalan pertumbuhan yang mungkin diperlukan.', 'Negosiasi biasanya lebih baik daripada menolak mentah-mentah.'],
            ],
          },
          [
            ['Liquidation preference mengatur...', ['Gaji pendiri', 'Siapa dibayar lebih dulu saat usaha dijual', 'Warna logo', 'Jam kerja'], 1, 'Ia menentukan urutan dan jumlah pembayaran hasil penjualan.'],
            ['Dengan preferensi 1x non-participating, investor Rp 2 miliar (20%) saat usaha terjual Rp 5 miliar menerima...', ['Rp 1 miliar', 'Rp 2 miliar', 'Rp 4 miliar', 'Rp 5 miliar'], 1, 'Ia mengambil yang lebih besar: Rp 2 miliar versus 20% x 5 = Rp 1 miliar.'],
          ],
        ),
        lesson(
          'fd-8-keputusan', 'Kerangka Memutuskan: Apakah Kamu Butuh Investor?', 'Menengah', '7 min',
          'Tidak semua usaha cocok didanai investor ekuitas. Investor menuntut pertumbuhan besar dan jalan keluar; usaha yang stabil dan menguntungkan sering lebih cocok bertumbuh dari laba atau pinjaman terukur.',
          'Kecocokan Usaha dan Dana',
          'Investor ekuitas seperti mesin roket: ia membuatmu terbang jauh dan cepat, tetapi hanya cocok untuk wahana yang memang dirancang menembus langit.',
          'Investor ekuitas biasanya berharap pertumbuhan besar sehingga bagian mereka bernilai berlipat saat jalan keluar (dijual atau tercatat). Usaha dengan margin sehat, pertumbuhan stabil, dan pasar terbatas sering lebih cocok didanai laba atau pinjaman. Tanyakan: apakah ada pasar yang cukup besar, apakah tambahan dana mempercepat sesuatu yang sudah terbukti, dan apakah kamu siap berbagi kendali. Tidak menerima investor bukan kegagalan, dan menerima investor bukan keberhasilan.',
          'Pendanaan x Tujuan Hidup', 'Keputusan dana adalah keputusan tentang kehidupan yang kamu inginkan: kendali, kecepatan, risiko, dan siapa yang kamu ajak bersama.',
          'Dua Jalan Sah (ilustrasi)', 'Seorang pemilik pabrik makanan menolak investor dan tumbuh dari laba dengan margin sehat. Seorang pendiri aplikasi mengambil investor karena pasarnya hanya mau dimenangkan oleh yang tercepat. Keduanya keputusan masuk akal untuk jenis usaha yang berbeda.',
          'Pilih pendanaan sesuai sifat usaha dan tujuanmu, bukan karena tren.',
          ['Jawab: seberapa besar pasar, seberapa cepat pesaing bergerak, dan apa yang akan dipercepat oleh dana baru?', 'Tulis hal yang rela dan tidak rela kamu bagi (kendali, laba, arah).', 'Bandingkan tiga jalur dana dengan kriteria itu.'],
          {
            title: 'Dilema Ikut Tren', context: 'Temanmu semua mengumumkan pendanaan investor. Usahamu stabil, laba sehat, dan pasarnya terbatas.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Nilai kecocokan usahamu dengan syarat investor, lalu putuskan berdasarkan tujuan sendiri.', 'Kamu mengambil keputusan dari fakta, bukan dari tren.', 'Pendanaan harus cocok dengan sifat dan tujuan usaha.'],
              ['Cari investor agar tidak kelihatan tertinggal.', 'Kamu mungkin terikat target yang tidak cocok.', 'Meniru orang lain bukan alasan yang kuat.'],
              ['Tutup diri dari semua pendanaan.', 'Kamu bisa melewatkan peluang yang cocok.', 'Menutup pilihan tanpa menimbang adalah kesalahan juga.'],
            ],
          },
          [
            ['Investor ekuitas paling cocok untuk usaha yang...', ['Stabil dengan pasar kecil dan tanpa rencana tumbuh', 'Punya pasar besar dan peluang tumbuh cepat', 'Tidak menghasilkan apa pun', 'Ingin bebas dari semua kewajiban'], 1, 'Investor mengharapkan pertumbuhan besar untuk jalan keluar.'],
            ['Tidak mengambil investor berarti...', ['Usaha pasti gagal', 'Pilihan sah bila sesuai sifat dan tujuan usaha', 'Melanggar hukum', 'Tidak bisa tumbuh'], 1, 'Banyak usaha sehat tumbuh dari laba atau pinjaman terukur.'],
          ],
        ),
      ],
    },
  ],
});
