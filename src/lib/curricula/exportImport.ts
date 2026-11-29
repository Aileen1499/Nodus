import { buildPath, LessonSpec } from '../curriculumBuilder';

// Edukasi umum, bukan nasihat hukum, pajak, bea cukai, atau keuangan. Semua angka (harga, kurs, biaya) adalah
// ilustrasi hitung. Aturan perizinan, larangan dan pembatasan, tarif bea, dan pajak ekspor-impor berubah dan
// berbeda per komoditas dan negara; jalur ini sengaja tidak merinci angka atau pasalnya. Untuk transaksi nyata,
// rujuk Bea Cukai, Kementerian Perdagangan, dan penasihat hukum atau forwarder berlisensi.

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
  id, label, domain: 'Bisnis', summary, model, analogy, insight,
  cross: { text: cross, domains: ['Bisnis', 'Ekonomi'], insight: crossInsight },
  story: { who, story, takeaway }, actions, level, time,
  scenario: {
    ...scenario,
    choices: scenario.choices.map(([text, consequence, explanation], i) => ({ text, consequence, explanation, ...(i === 0 ? { best: true } : {}) })),
  },
  quiz: quiz.map(([q, options, answer, why]) => ({ q, options, answer, why })),
});

export const EXPORT_IMPORT_CURRICULUM = buildPath({
  id: 'curriculum-ekspor-impor',
  topic: 'Ekspor-Impor: Dari Produk ke Pembeli di Seberang Laut',
  description:
    'Delapan pelajaran tentang membawa produk lintas negara tanpa tersandung: memilih pasar, memahami kode HS dan kepatuhan, memilih Incoterms, menghitung harga ekspor, memilih cara pembayaran, mengelola kurs, memahami dokumen dan logistik, serta menyaring pembeli dan menghindari penipuan. Angka hanya ilustrasi, aturan nyata dicek ke instansi resmi.',
  stages: [
    {
      title: 'Dasar: Pasar, Kode, dan Syarat Serah',
      lessons: [
        lesson(
          'ei-1-pasar', 'Memilih Pasar dan Produk untuk Ekspor', 'Pemula', '6 min',
          'Ekspor bukan sekadar menjual ke luar negeri; ini soal menemukan pasar yang butuh produkmu, sanggup membayar, dan bisa dijangkau dengan biaya masuk akal.',
          'Kecocokan Produk dan Pasar',
          'Memilih pasar ekspor seperti memilih kota untuk membuka kedai: pasar yang besar tidak berguna bila orangnya tidak suka rasamu atau jalan ke sana terlalu mahal.',
          'David Ricardo (1817) menjelaskan bahwa negara beruntung bila berfokus pada barang yang relatif paling efisien ia buat. Di tingkat usaha, pertanyaannya serupa: apa yang kamu hasilkan lebih baik atau lebih murah dari pesaing di pasar tujuan? Mulai dari riset sederhana: siapa pembelinya, berapa harga pasar di sana, siapa pesaingnya, apa standar produk yang diminta, dan seberapa sulit logistiknya. Data perdagangan resmi dan perwakilan dagang bisa menjadi titik mulai; cek sumber resmi untuk angka terbaru.',
          'Ekspor x Keunggulan Komparatif', 'Keunggulanmu bukan hanya harga murah. Bisa berupa mutu, kekhasan asal, atau ketersediaan musiman yang sulit ditiru pesaing.',
          'Dua Pengusaha Kerajinan (ilustrasi)', 'Dua pengrajin menjual produk serupa. Yang satu mengejar pasar terbesar yang ia dengar tanpa riset dan terbentur standar dan selera. Yang lain memilih satu negara kecil dengan komunitas penyuka produk khas dan menyesuaikan kemasan, lalu tumbuh stabil.',
          'Mulai dari satu pasar yang bisa kamu pahami, bukan semua pasar sekaligus.',
          ['Tulis tiga calon negara tujuan dan alasannya.', 'Untuk tiap negara, catat harga jual produk serupa dan siapa pesaing utamanya.', 'Cari tahu standar atau label wajib yang harus dipenuhi produkmu di sana.'],
          {
            title: 'Dilema Pilih Pasar', context: 'Kamu punya produk makanan olahan. Ada tawaran pasar besar yang jauh dan pasar kecil yang dekat dengan permintaan jelas.',
            dilemma: 'Mana yang kamu dahulukan?',
            choices: [
              ['Mulai dari pasar yang bisa kamu pahami dan jangkau, lalu bertumbuh bertahap.', 'Kamu belajar dengan risiko terukur.', 'Pasar pertama ibarat laboratorium murah.'],
              ['Kejar pasar terbesar karena potensinya.', 'Biaya dan standar bisa menelanmu.', 'Pasar besar tidak berarti pasar yang cocok.'],
              ['Kirim contoh ke banyak negara tanpa riset.', 'Biaya contoh menumpuk dan tidak ada hasil.', 'Tanpa fokus, sumber daya habis menyebar.'],
            ],
          },
          [
            ['Titik awal memilih pasar ekspor yang baik adalah...', ['Pasar terbesar di dunia', 'Pasar yang cocok dengan produkmu dan bisa kamu jangkau', 'Pasar tanpa pesaing', 'Pasar yang paling jauh'], 1, 'Kecocokan dan keterjangkauan lebih penting dari ukuran.'],
            ['Keunggulan ekspor bisa berupa...', ['Hanya harga murah', 'Harga, mutu, kekhasan, atau ketersediaan musiman', 'Hanya kemasan', 'Tidak ada'], 1, 'Keunggulan tidak harus berupa harga.'],
          ],
        ),
        lesson(
          'ei-2-hs', 'Kode HS dan Kepatuhan: Pintu Masuk Semua Urusan', 'Pemula', '7 min',
          'Setiap barang yang diperdagangkan antarnegara punya kode klasifikasi. Kode ini menentukan bea, aturan, dan izin yang berlaku, sehingga salah kode bisa berarti denda atau barang tertahan.',
          'Klasifikasi dan Kepatuhan',
          'Kode HS seperti nomor rak di perpustakaan raksasa: petugas di mana pun menemukan jenis barangmu lewat nomor yang sama.',
          'Harmonized System (HS) adalah sistem klasifikasi barang dari World Customs Organization; enam digit pertama seragam secara internasional, dan tiap negara menambah digit untuk rincian nasionalnya. Kode menentukan tarif bea, pembatasan, dan dokumen yang diminta. Banyak komoditas tunduk pada larangan, pembatasan, atau persyaratan khusus (misalnya produk pangan, hewan, tumbuhan, atau barang tertentu). Aturan berbeda per komoditas dan berubah; karena itu cek langsung ke Bea Cukai, Kementerian Perdagangan, dan otoritas negara tujuan, atau lewat forwarder dan pengurus kepabeanan berlisensi.',
          'Kepatuhan x Reputasi', 'Satu pengiriman yang bermasalah dapat merusak hubungan dengan pembeli dan membuat pengiriman berikutnya diperiksa lebih ketat.',
          'Salah Kode (ilustrasi)', 'Seorang eksportir menulis kode yang lebih murah tarifnya agar terlihat lebih hemat. Pemeriksaan menunjukkan kode itu tidak sesuai barangnya, pengiriman tertahan, dan pembeli membatalkan.',
          'Tanyakan kode yang benar dan izinnya, jangan memilih yang tampak paling menguntungkan.',
          ['Cari kode HS enam digit untuk produkmu dari sumber resmi dan catat.', 'Tanyakan kepada instansi atau forwarder apakah ada izin atau persyaratan khusus.', 'Simpan daftar dokumen yang diminta negara tujuan.'],
          {
            title: 'Dilema Kode yang Murah', context: 'Temanmu menyarankan memakai kode barang lain yang tarifnya lebih kecil supaya biaya lebih rendah.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menolak dan memastikan kode yang benar lewat sumber resmi atau forwarder berlisensi.', 'Kamu menghindari risiko pelanggaran.', 'Kode yang salah dapat menimbulkan sanksi dan penahanan barang.'],
              ['Memakai kode murah, toh jarang diperiksa.', 'Risiko penahanan dan sanksi menanti.', 'Jarang diperiksa bukan berarti aman.'],
              ['Mengabaikan kode karena urusan forwarder.', 'Kamu tidak tahu apa yang ditandatangani.', 'Pemilik barang tetap bertanggung jawab atas keterangan barangnya.'],
            ],
          },
          [
            ['Kode HS berfungsi untuk...', ['Menentukan warna kemasan', 'Mengklasifikasikan barang untuk bea dan aturan', 'Menentukan harga jual', 'Mengatur kurs'], 1, 'Kode HS menjadi dasar klasifikasi bea, aturan, dan izin.'],
            ['Sebelum mengekspor produk tertentu, sebaiknya...', ['Mengandalkan kabar teman', 'Memastikan aturan dan izin ke instansi resmi atau forwarder berlisensi', 'Menunggu pembeli bertanya', 'Memalsukan kode'], 1, 'Aturan berbeda per komoditas dan berubah.'],
          ],
        ),
        lesson(
          'ei-3-incoterms', 'Incoterms: Siapa Menanggung Apa di Perjalanan', 'Menengah', '7 min',
          'Incoterms adalah istilah standar internasional yang menentukan siapa membayar, mengurus, dan menanggung risiko di tiap tahap pengiriman, dari pabrik sampai gudang pembeli.',
          'Pembagian Biaya dan Risiko',
          'Incoterms seperti kesepakatan estafet: di titik mana tongkat berpindah tangan, di situ tanggung jawab dan biaya berpindah.',
          'Incoterms diterbitkan International Chamber of Commerce (ICC). Contoh istilah yang sering dipakai: EXW (pembeli mengurus hampir semuanya dari tempat penjual), FOB (penjual menanggung sampai barang di atas kapal di pelabuhan muat), CIF (penjual menanggung biaya sampai pelabuhan tujuan termasuk asuransi minimal, tetapi risiko berpindah di atas kapal), dan DAP (penjual mengantar sampai tempat tujuan). Istilah tertentu hanya cocok untuk angkutan laut; edisi yang berlaku bisa diperbarui ICC, jadi sebut edisi yang dipakai di kontrak. Salah memilih istilah bisa membuat kamu menanggung biaya atau risiko yang tak kamu duga.',
          'Syarat x Risiko', 'Istilah yang sama bisa berarti beban berbeda; kejelasan di kontrak mencegah sengketa saat barang rusak atau hilang.',
          'Siapa yang Menanggung (ilustrasi)', 'Penjual menawarkan FOB, pembeli mengira barangnya diasuransikan sampai tujuan. Kapal mengalami kerusakan muatan, dan ternyata asuransi tidak dibeli oleh siapa pun sehingga keduanya bersengketa.',
          'Tulis istilah, tempat, dan edisi Incoterms di kontrak, dan pastikan siapa membeli asuransi.',
          ['Pelajari arti EXW, FOB, CIF, DAP dari sumber ICC.', 'Tentukan istilah yang cocok dengan kemampuanmu mengurus pengiriman.', 'Tulis siapa membeli asuransi dan siapa menanggung risiko di tiap titik.'],
          {
            title: 'Dilema Pilih Istilah', context: 'Kamu baru pertama kali mengekspor dan belum paham pengurusan laut. Pembeli meminta kamu menawarkan harga sampai tempat mereka (DAP).',
            dilemma: 'Bagaimana kamu menjawab?',
            choices: [
              ['Mulai dari istilah yang sanggup kamu kendalikan, misalnya FOB, atau minta forwarder menghitung DAP dengan teliti sebelum menyetujui.', 'Kamu tidak menjanjikan hal yang belum kamu kuasai.', 'Menanggung lebih banyak tahap berarti menanggung lebih banyak risiko dan biaya.'],
              ['Setuju DAP tanpa menghitung.', 'Biaya tak terduga dapat memakan seluruh untungmu.', 'Biaya angkut dan bea di tujuan bisa besar.'],
              ['Tidak menjawab dan menghilang.', 'Kamu kehilangan peluang.', 'Komunikasi jelas lebih baik.'],
            ],
          },
          [
            ['Incoterms menentukan...', ['Kurs rupiah', 'Pembagian biaya, tugas, dan risiko pengiriman', 'Tarif bea', 'Nama barang'], 1, 'Incoterms membagi biaya, tugas, dan risiko antara penjual dan pembeli.'],
            ['Pada FOB, penjual menanggung sampai...', ['Gudang pembeli', 'Barang di atas kapal di pelabuhan muat', 'Pabrik saja', 'Pelabuhan tujuan'], 1, 'FOB: risiko berpindah saat barang di atas kapal.'],
          ],
        ),
      ],
    },
    {
      title: 'Uang: Harga, Pembayaran, dan Kurs',
      lessons: [
        lesson(
          'ei-4-harga', 'Menghitung Harga Ekspor dari Biaya Sampai Penawaran', 'Menengah', '8 min',
          'Harga ekspor harus mencakup biaya yang sering terlupa: kemasan khusus, angkutan ke pelabuhan, dokumen, freight, dan asuransi. Hitung dari biaya, bukan dari harga domestik.',
          'Landed Cost dan Markup',
          'Harga ekspor seperti harga perjalanan wisata paket: jangan hanya menghitung tiket, tetapi juga hotel, transportasi lokal, dan biaya tak terduga.',
          'Contoh ilustrasi 1.000 unit: biaya produksi Rp 50 juta, kemasan ekspor Rp 2 juta, angkut ke pelabuhan Rp 3 juta, dokumen dan kepabeanan Rp 1 juta, jadi biaya sampai FOB Rp 56 juta. Dengan markup 20% atas biaya itu, penawaran FOB Rp 67,2 juta atau Rp 67.200 per unit. Bila pembeli minta CIF, tambah freight Rp 15 juta dan asuransi Rp 0,4 juta, jadi Rp 82,6 juta atau Rp 82.600 per unit. Perlu juga cadangan untuk selisih kurs, klaim, dan biaya tak terduga. Pajak dan bea di sisi Indonesia mengikuti aturan berlaku; cek ke Bea Cukai dan kantor pajak.',
          'Harga x Biaya Tersembunyi', 'Banyak eksportir pemula untung di atas kertas dan rugi nyata karena lupa biaya dokumen, kemasan, penyimpanan, dan keterlambatan.',
          'Untung di Kertas (ilustrasi)', 'Seorang eksportir menawarkan harga berdasarkan harga lokal ditambah sedikit. Setelah freight, kemasan, dan dokumen, ia menyadari marginnya hilang dan kontrak sudah ditandatangani.',
          'Hitung seluruh biaya sampai titik serah sebelum menyebut harga.',
          ['Buat daftar semua biaya dari pabrik sampai titik serah yang disepakati.', 'Tambahkan cadangan untuk kurs dan klaim.', 'Tentukan markup minimum yang masih membuatmu aman.'],
          {
            title: 'Dilema Tawar Harga', context: 'Pembeli menawar 15% di bawah harga yang kamu hitung, dengan janji pesanan rutin.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Kembali ke hitungan biaya, tentukan harga terendah yang tetap aman, dan tawarkan alternatif seperti volume lebih besar atau pembayaran lebih cepat.', 'Kamu menjaga margin dan tetap bernegosiasi.', 'Janji pesanan rutin tidak membayar biaya hari ini.'],
              ['Setuju agar dapat pelanggan tetap.', 'Kamu mungkin rugi di tiap pengiriman.', 'Pelanggan tetap yang merugikan bukan keuntungan.'],
              ['Menolak tanpa bicara.', 'Kamu kehilangan kesempatan menawar solusi.', 'Selalu ada opsi tengah.'],
            ],
          },
          [
            ['Dengan biaya sampai FOB Rp 56 juta dan markup 20%, penawaran FOB adalah...', ['Rp 56 juta', 'Rp 67,2 juta', 'Rp 76 juta', 'Rp 82,6 juta'], 1, 'Rp 56 juta x 1,2 = Rp 67,2 juta.'],
            ['Harga CIF dibanding FOB akan...', ['Sama saja', 'Lebih tinggi karena memasukkan freight dan asuransi', 'Lebih rendah', 'Tanpa biaya'], 1, 'CIF menambahkan freight dan asuransi ke harga FOB.'],
          ],
        ),
        lesson(
          'ei-5-bayar', 'Cara Pembayaran: Transfer, L/C, dan Risikonya', 'Menengah', '8 min',
          'Cara pembayaran menentukan siapa menanggung risiko tidak dibayar atau tidak dikirim. Semakin sedikit saling percaya, semakin kamu butuh perantara seperti bank.',
          'Segitiga Percaya',
          'Penjual takut barang dikirim tetapi tak dibayar; pembeli takut membayar tetapi barang tak datang. Metode pembayaran adalah cara membagi rasa takut itu secara adil.',
          'Beberapa pola umum: pembayaran di muka (aman bagi penjual, berisiko bagi pembeli); termin, misalnya sebagian di awal dan sisanya sebelum atau setelah pengiriman; dan Letter of Credit (L/C), yaitu janji bank pembeli membayar bila penjual menyerahkan dokumen yang sesuai syarat. Aturan umum L/C dipublikasikan ICC (UCP 600). Risiko L/C ada pada kesesuaian dokumen: perbedaan kecil dapat membuat pembayaran ditolak, sehingga dokumen harus persis sesuai. Pilih metode berdasarkan nilai, kepercayaan, dan hubungan; untuk pembeli baru bernilai besar, hindari mengirim penuh sebelum dibayar tanpa jaminan.',
          'Pembayaran x Kepercayaan', 'Kepercayaan dibangun bertahap: pembeli baru mulai dengan pengaman kuat, pembeli lama boleh dengan termin yang lebih longgar.',
          'Dokumen yang Berbeda Satu Huruf (ilustrasi)', 'Seorang eksportir memakai L/C. Nama pembeli di faktur berbeda satu huruf dari yang tertera di L/C, sehingga bank menolak dokumennya dan pembayaran tertunda sampai diperbaiki.',
          'Periksa dokumen kata demi kata terhadap syarat L/C sebelum diajukan.',
          ['Bandingkan tiga metode pembayaran untuk pembeli baru dan pembeli lama.', 'Tulis daftar periksa dokumen yang harus persis sesuai syarat.', 'Tanyakan ke bank devisamu tentang biaya dan proses L/C.'],
          {
            title: 'Dilema Pembeli Baru', context: 'Pembeli baru memesan bernilai besar dan meminta dikirim dulu, bayar setelah barang sampai.',
            dilemma: 'Bagaimana kamu menyikapinya?',
            choices: [
              ['Menawarkan pembayaran sebagian di muka atau L/C, dan menaikkan kelonggaran setelah ia terbukti.', 'Risiko terbagi dan hubungan tetap terbuka.', 'Kepercayaan dibangun bertahap.'],
              ['Mengirim penuh tanpa jaminan.', 'Jika tidak dibayar, rugi besar dan sulit menagih lintas negara.', 'Penagihan lintas negara mahal dan lama.'],
              ['Menolak semua pembeli baru.', 'Kamu tidak bisa tumbuh.', 'Ada cara mengelola risiko.'],
            ],
          },
          [
            ['L/C pada dasarnya adalah...', ['Hadiah dari pembeli', 'Janji bank membayar bila dokumen sesuai syarat', 'Pajak ekspor', 'Jenis kemasan'], 1, 'Bank membayar jika dokumen persis sesuai syarat.'],
            ['Risiko utama L/C bagi penjual adalah...', ['Bunga bank', 'Dokumen yang tidak sesuai syarat dapat ditolak', 'Kurs naik', 'Barang terlalu murah'], 1, 'Perbedaan kecil dapat membuat pembayaran tertunda.'],
          ],
        ),
        lesson(
          'ei-6-kurs', 'Kurs dan Lindung Nilai: Menjaga Untung dari Naik Turun Rupiah', 'Mahir', '7 min',
          'Menjual dalam mata uang asing berarti hasilmu bergantung kurs saat uang diterima. Rupiah yang menguat mengurangi penerimaanmu dalam rupiah; lindung nilai dan penetapan harga membantu mengelola risiko itu.',
          'Risiko Kurs',
          'Kurs seperti cuaca saat kapal berlayar: kamu tidak bisa mengaturnya, tetapi bisa membawa payung atau memilih rute lain.',
          'Contoh ilustrasi dengan kurs yang dipakai hanya untuk berhitung: faktur USD 5.000, kurs hitung Rp 16.000, nilai Rp 80 juta. Bila saat dibayar kurs Rp 15.000, nilainya Rp 75 juta, selisih Rp 5 juta atau turun 6,25%. Cara mengelola: tulis klausul kurs di kontrak, simpan sebagian biaya dalam mata uang yang sama (misalnya bahan impor), perpendek jarak antara harga dan pembayaran, atau tanyakan ke bank soal kontrak berjangka (forward) yang mengunci kurs untuk tanggal tertentu. Lindung nilai punya biaya, jadi bandingkan dengan margin.',
          'Kurs x Margin', 'Margin tipis dengan jangka pembayaran panjang rentan sekali terhadap kurs; margin tebal memberi bantalan.',
          'Untung yang Menguap (ilustrasi)', 'Eksportir dengan margin 5% mengirim barang dengan pembayaran 90 hari. Rupiah menguat sekitar 6% dalam periode itu, dan seluruh untungnya hilang.',
          'Pastikan margin lebih besar dari risiko kurs sepanjang jangka pembayaran.',
          ['Hitung dampak kurs naik atau turun 5% pada transaksi terbesarmu.', 'Tanyakan ke bank tentang forward dan biayanya.', 'Pertimbangkan memperpendek jangka pembayaran.'],
          {
            title: 'Dilema Kurs', context: 'Pesananmu bernilai besar, margin 6%, dan pembayaran 90 hari setelah kapal berangkat dalam dolar.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Hitung dampak kurs, pertimbangkan forward atau kontrak yang mengatur kurs, dan jangan menetapkan harga tanpa bantalan.', 'Kamu melindungi untung.', 'Margin tipis tidak tahan guncangan kurs tanpa perlindungan.'],
              ['Abaikan kurs karena tak bisa ditebak.', 'Untung bisa hilang.', 'Tak bisa ditebak justru alasan untuk berlindung.'],
              ['Berspekulasi bahwa kurs akan menguntungkan.', 'Kamu berjudi dengan margin.', 'Bisnis ekspor bukan tempat menebak kurs.'],
            ],
          },
          [
            ['Faktur USD 5.000 dengan kurs hitung Rp 16.000 menjadi Rp 15.000. Nilainya turun sebesar...', ['Rp 1 juta', 'Rp 5 juta', 'Rp 10 juta', 'Rp 15 juta'], 1, '5.000 x 1.000 = Rp 5 juta.'],
            ['Kontrak forward bertujuan...', ['Menaikkan kurs', 'Mengunci kurs untuk tanggal tertentu', 'Menghapus bea', 'Mempercepat kapal'], 1, 'Forward mengunci kurs agar penerimaan lebih pasti.'],
          ],
        ),
      ],
    },
    {
      title: 'Eksekusi: Logistik, Dokumen, dan Mitra',
      lessons: [
        lesson(
          'ei-7-logistik', 'Dokumen dan Logistik: Dari Gudang sampai Tujuan', 'Menengah', '7 min',
          'Pengiriman internasional digerakkan oleh dokumen. Faktur komersial, daftar kemasan, dokumen angkut, dan dokumen kepabeanan harus konsisten satu sama lain.',
          'Rantai Dokumen',
          'Dokumen ekspor seperti paspor barangmu: satu data yang tidak cocok dapat membuatnya tertahan di perbatasan.',
          'Dokumen yang umum: commercial invoice (rincian harga), packing list (isi dan berat kemasan), dokumen angkutan seperti bill of lading, dokumen asuransi, dan dokumen kepabeanan ekspor. Beberapa komoditas butuh dokumen tambahan seperti sertifikat asal atau mutu; yang diminta tergantung barang dan negara tujuan. Forwarder berlisensi dan pengurus kepabeanan dapat membantu, tetapi kamu tetap perlu memeriksa data. Pilih angkutan sesuai nilai dan kecepatan: laut murah tetapi lambat, udara cepat tetapi mahal. Pertimbangkan asuransi kargo untuk barang bernilai.',
          'Logistik x Waktu', 'Keterlambatan satu dokumen dapat memperlambat seluruh rantai dan menambah biaya penyimpanan.',
          'Satu Angka Berbeda (ilustrasi)', 'Berat pada packing list berbeda dengan dokumen angkut, dan pemeriksaan memperlambat pengiriman beberapa hari. Biaya penyimpanan pelabuhan menggerus untung.',
          'Cocokkan semua dokumen sebelum dikirim.',
          ['Buat daftar periksa dokumen untuk satu pengiriman contoh.', 'Bandingkan angka berat, jumlah, dan nilai di semua dokumen.', 'Tanyakan ke forwarder soal asuransi kargo.'],
          {
            title: 'Dilema Dokumen Terburu-buru', context: 'Kapal akan berangkat besok dan kamu menemukan satu angka berbeda di dokumen.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Perbaiki sekarang dan pastikan semua dokumen konsisten, walau berarti menggeser jadwal.', 'Kamu menghindari masalah yang lebih besar.', 'Ketidakcocokan menimbulkan penahanan dan biaya lebih besar.'],
              ['Kirim saja, nanti diurus.', 'Pemeriksaan atau penolakan mungkin terjadi.', 'Kesalahan dokumen jarang bisa diperbaiki cepat di tengah jalan.'],
              ['Batalkan pengiriman.', 'Kamu kehilangan jadwal tanpa alasan.', 'Perbaikan dokumen cukup.'],
            ],
          },
          [
            ['Daftar isi dan berat kemasan terdapat dalam...', ['Commercial invoice', 'Packing list', 'Asuransi', 'Kurs'], 1, 'Packing list merinci isi dan berat kemasan.'],
            ['Dokumen pengiriman harus...', ['Berbeda-beda', 'Konsisten satu sama lain', 'Dikosongkan', 'Hanya lisan'], 1, 'Ketidakcocokan dapat menahan pengiriman.'],
          ],
        ),
        lesson(
          'ei-8-mitra', 'Menyaring Pembeli, Menghindari Penipuan, dan Menyelesaikan Sengketa', 'Mahir', '8 min',
          'Perdagangan lintas negara menarik penipu. Saring calon pembeli dan mitra, tulis kontrak jelas, dan ketahui jalur menyelesaikan sengketa sebelum perlu memakainya.',
          'Verifikasi dan Kontrak',
          'Memeriksa pembeli seperti memeriksa calon penyewa rumah: kamu tidak menuduh, hanya memastikan ia nyata dan mampu sebelum menyerahkan kunci.',
          'Tanda bahaya umum: tekanan untuk cepat, permintaan pembayaran ke rekening pihak ketiga atau berubah mendadak, pembeli yang tidak mau memberi data perusahaan, atau tawaran terlalu bagus. Langkah penyaringan: periksa keberadaan perusahaan dan alamatnya, minta referensi, cari tahu lewat perwakilan dagang atau asosiasi, dan mulai dengan pesanan kecil. Tulis kontrak yang memuat harga, Incoterms, pembayaran, standar mutu, penyelesaian sengketa, dan hukum yang berlaku; banyak kontrak memilih arbitrase. Untuk sengketa dan penipuan, hubungi penasihat hukum, bank, dan perwakilan Indonesia di negara tujuan.',
          'Kepercayaan x Verifikasi', 'Percaya itu perlu, tetapi percaya tanpa verifikasi pada transaksi bernilai besar adalah taruhan.',
          'Email yang Mendadak Berubah (ilustrasi)', 'Seorang eksportir menerima email yang mengaku dari pembeli lama, meminta pembayaran dialihkan ke rekening lain. Ia mengonfirmasi lewat telepon ke nomor yang sudah dikenal, dan ternyata email itu palsu.',
          'Konfirmasi perubahan rekening lewat saluran lain yang sudah dikenal.',
          ['Buat daftar periksa penyaringan pembeli baru.', 'Tulis prosedur konfirmasi untuk perubahan rekening pembayaran.', 'Siapkan kerangka kontrak dan tanyakan ke penasihat hukum tentang klausul sengketa.'],
          {
            title: 'Dilema Tawaran Besar', context: 'Calon pembeli asing baru memesan sangat besar, menolak bicara lewat video, dan meminta kamu cepat mengirim sebelum ada kontrak.',
            dilemma: 'Bagaimana kamu menyikapinya?',
            choices: [
              ['Verifikasi perusahaannya, minta kontrak tertulis dan pengaman pembayaran, dan mulai dengan pesanan kecil.', 'Kamu menyaring tanpa menuduh.', 'Tekanan untuk cepat tanpa kontrak adalah tanda bahaya.'],
              ['Kirim karena nilainya besar.', 'Risiko penipuan tinggi.', 'Nilai besar tidak mengurangi risiko.'],
              ['Marah dan memutus kontak.', 'Kamu melewatkan kesempatan menyaring.', 'Verifikasi lebih produktif daripada menuduh.'],
            ],
          },
          [
            ['Tanda bahaya pada calon pembeli adalah...', ['Mau memberi data perusahaan', 'Menekan agar kirim cepat tanpa kontrak', 'Mau memulai dengan pesanan kecil', 'Bersedia membayar lewat bank'], 1, 'Tekanan cepat tanpa kontrak sering menjadi tanda penipuan.'],
            ['Jika diminta mengubah rekening pembayaran, sebaiknya...', ['Langsung ikuti', 'Konfirmasi lewat saluran lain yang sudah dikenal', 'Abaikan selamanya', 'Bayar dua kali'], 1, 'Konfirmasi di luar email mencegah penipuan pengalihan.'],
          ],
        ),
      ],
    },
  ],
});
