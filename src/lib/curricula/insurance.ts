import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum, bukan nasihat asuransi, hukum, atau keuangan, dan bukan ajakan membeli produk atau perusahaan
// tertentu. Angka (premi, nilai pertanggungan, kerugian, peluang) adalah ilustrasi hitung. Isi polis berbeda per
// perusahaan dan produk; yang berlaku adalah teks polis tertulis. Jalur ini sengaja tidak menyebut tarif, produk
// bermerek, atau peringkat perusahaan. Untuk keputusan nyata, baca polis lengkap dan tanyakan ke perusahaan
// berizin OJK atau penasihat hukum.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Keuangan']);

export const INSURANCE_CURRICULUM = buildPath({
  id: 'curriculum-asuransi-usaha',
  topic: 'Asuransi Usaha: Melindungi Modal dari Kejutan',
  description:
    'Delapan pelajaran tentang melindungi usaha dengan asuransi secara cerdas: kapan asuransi layak dibeli, jenis-jenis yang lazim, cara membaca polis dan pengecualiannya, jebakan nilai pertanggungan yang terlalu rendah, cara mengajukan klaim, cara menyaring perusahaan dan perantara, serta cara menimbang biaya dan manfaat. Angka hanya ilustrasi, isi polis nyata tertulis di dokumen polis.',
  stages: [
    {
      title: 'Dasar Asuransi',
      lessons: [
        lesson(
          'as-1-konsep', 'Mengapa Asuransi: Memindahkan Risiko yang Tak Sanggup Kamu Tanggung', 'Pemula', '6 min',
          'Asuransi memindahkan sebagian risiko kerugian besar yang jarang terjadi kepada perusahaan asuransi dengan imbalan premi. Tujuannya bukan mencari untung, melainkan menjaga usaha tidak runtuh karena satu kejadian.',
          'Pembagian Risiko',
          'Asuransi seperti iuran tetangga untuk rumah yang terbakar: tiap orang membayar sedikit, dan yang kena musibah dibantu sehingga tidak sendirian menanggung kerugian yang bisa menghancurkannya.',
          'Peluang satu kejadian buruk menimpa satu usaha kecil, tetapi bagi banyak usaha sekaligus peluangnya mudah diperkirakan. Perusahaan asuransi mengumpulkan premi dari banyak pihak dan membayar klaim yang terjadi pada sebagian kecilnya. Bagi pemilik usaha, nilainya ada pada menghindari kerugian yang tak sanggup ditanggung, bukan pada mengharapkan klaim. Asuransi umumnya mensyaratkan kepentingan yang dapat diasuransikan (kamu benar-benar rugi bila barangnya rusak) dan keterbukaan: informasi yang kamu beri harus jujur dan lengkap. Kerugian kecil dan sering lebih baik ditanggung sendiri, kerugian besar dan jarang adalah wilayah asuransi.',
          'Asuransi x Psikologi Risiko', 'Orang cenderung meremehkan kejadian buruk yang jarang (optimisme berlebih) dan baru menyesal setelah terjadi. Asuransi membeli ketenangan sebelum penyesalan.',
          'Gudang yang Terbakar (ilustrasi)', 'Dua pemilik toko mengalami kebakaran yang menghanguskan stok. Yang satu punya asuransi sehingga bisa membuka kembali dalam beberapa minggu. Yang lain tidak punya dan harus menutup usaha karena modal habis.',
          'Asuransikan risiko yang bisa membunuh usahamu, bukan semua risiko.',
          ['Tulis tiga kejadian yang paling dapat menghancurkan usahamu.', 'Untuk tiap kejadian, tulis perkiraan kerugian dan apakah kasmu sanggup menanggungnya.', 'Tandai kejadian yang tidak sanggup kamu tanggung sendiri.'],
          {
            title: 'Dilema Premi', context: 'Kamu merasa tidak perlu asuransi karena belum pernah ada kejadian buruk selama bertahun-tahun.',
            dilemma: 'Bagaimana kamu menyikapinya?',
            choices: [
              ['Menilai kejadian yang bisa menghancurkan usaha dan memutuskan asuransi untuk yang tak sanggup ditanggung sendiri.', 'Kamu melindungi diri dari risiko yang terbesar.', 'Belum pernah terjadi bukan berarti tidak akan terjadi.'],
              ['Tidak membeli apa pun karena belum pernah terjadi.', 'Satu kejadian bisa menghabiskan modal.', 'Risiko jarang tetap nyata.'],
              ['Membeli semua produk yang ditawarkan.', 'Premi menggerus laba untuk risiko kecil.', 'Tidak semua risiko layak diasuransikan.'],
            ],
          },
          [
            ['Tujuan utama asuransi bagi pemilik usaha adalah...', ['Mencari untung dari klaim', 'Melindungi usaha dari kerugian besar yang tak sanggup ditanggung', 'Menghindari pajak', 'Menaikkan penjualan'], 1, 'Asuransi memindahkan risiko besar, bukan sumber laba.'],
            ['Kerugian kecil yang sering terjadi sebaiknya...', ['Selalu diasuransikan', 'Umumnya ditanggung sendiri', 'Diabaikan', 'Disembunyikan'], 1, 'Premi untuk risiko kecil biasanya tidak sepadan.'],
          ],
        ),
        lesson(
          'as-2-jenis', 'Jenis Asuransi yang Lazim untuk Usaha', 'Pemula', '6 min',
          'Usaha menghadapi beberapa kelompok risiko: harta benda, pengangkutan, tanggung jawab kepada pihak lain, terhentinya usaha, dan manusia. Tiap kelompok punya jenis asuransi yang berbeda.',
          'Peta Risiko ke Produk',
          'Seperti kotak P3K yang isinya berbeda untuk luka, demam, dan alergi, jenis asuransi berbeda untuk jenis risiko yang berbeda.',
          'Kelompok yang lazim: asuransi harta benda atau kebakaran untuk bangunan, mesin, dan stok; asuransi pengangkutan atau kargo untuk barang dalam perjalanan; asuransi tanggung gugat (liability) bila kegiatanmu merugikan pihak lain; asuransi gangguan usaha yang menggantikan sebagian pendapatan saat usaha terhenti karena kejadian yang dijamin; asuransi kendaraan; serta asuransi jiwa, kesehatan, atau kecelakaan untuk pemilik dan karyawan. Nama produk dan cakupannya berbeda tiap perusahaan, dan yang dijamin adalah yang tertulis di polis. Perusahaan juga memiliki kewajiban jaminan sosial pekerja menurut aturan yang berlaku; tanyakan ke lembaga terkait.',
          'Risiko x Konteks Usaha', 'Usaha dagang, pabrik, kedai, dan jasa punya profil risiko berbeda. Daftar risiko usahamu sendiri lebih penting dari daftar produk yang ditawarkan.',
          'Kedai yang Berhenti Buka (ilustrasi)', 'Sebuah kedai punya asuransi untuk isi bangunannya, tetapi tidak untuk terhentinya usaha. Setelah banjir, bangunan diperbaiki dengan klaim, tetapi kedai tutup beberapa bulan tanpa pendapatan sementara gaji dan sewa berjalan.',
          'Petakan risiko usahamu, baru cari produk yang menjawabnya.',
          ['Daftar aset utama usahamu dan nilai kira-kira.', 'Daftar kejadian yang dapat menghentikan usaha dan berapa lama.', 'Cocokkan masing-masing dengan jenis asuransi yang mungkin relevan.'],
          {
            title: 'Dilema Paket Lengkap', context: 'Seorang agen menawarkan paket lengkap yang mencakup banyak hal dengan premi besar.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Membandingkan isi paket dengan daftar risiko utamamu dan memilih yang benar-benar menjawabnya.', 'Kamu membayar untuk yang kamu perlukan.', 'Paket lengkap belum tentu lengkap untuk usahamu.'],
              ['Mengambil paket karena terlihat aman.', 'Kamu mungkin membayar hal tak perlu dan tetap kurang di hal penting.', 'Rasa aman bukan bukti cakupan.'],
              ['Menolak semua tawaran.', 'Risiko besar tetap tak terlindungi.', 'Menolak tanpa menimbang juga berisiko.'],
            ],
          },
          [
            ['Asuransi yang membantu menggantikan pendapatan saat usaha terhenti karena kejadian yang dijamin adalah...', ['Asuransi kendaraan', 'Asuransi gangguan usaha', 'Asuransi kargo', 'Asuransi jiwa'], 1, 'Gangguan usaha menutup hilangnya pendapatan.'],
            ['Cakupan asuransi yang berlaku ditentukan oleh...', ['Brosur', 'Teks polis tertulis', 'Ucapan agen', 'Iklan'], 1, 'Yang tertulis di polis yang mengikat.'],
          ],
        ),
        lesson(
          'as-3-polis', 'Membaca Polis: Premi, Pertanggungan, Own Risk, dan Pengecualian', 'Menengah', '8 min',
          'Polis adalah kontrak. Bagian terpenting yang sering terlewat adalah pengecualian dan batas tanggungan sendiri.',
          'Anatomi Polis',
          'Membaca polis seperti membaca syarat dan ketentuan sebelum menyewa mobil: kalau tidak dibaca, kamu baru tahu batasnya saat sudah rusak.',
          'Unsur yang perlu kamu cari: nilai pertanggungan (batas ganti rugi), premi, masa berlaku, risiko yang dijamin, pengecualian (hal yang tidak dijamin), dan own risk atau deductible, yaitu bagian kerugian yang kamu tanggung sendiri tiap klaim. Contoh ilustrasi: kerugian Rp 30 juta dengan own risk Rp 5 juta, klaim dibayar sekitar Rp 25 juta. Perhatikan syarat pelaporan, batas waktu, dan dokumen yang diminta. Pengecualian umum antara lain kejadian yang disebabkan kelalaian berat, bahaya tertentu yang tak dijamin, dan keadaan yang tidak kamu sampaikan saat membeli. Bila ada kalimat yang tidak jelas, minta penjelasan tertulis sebelum membayar.',
          'Polis x Detail', 'Ketenangan yang dibeli asuransi bergantung pada detail. Satu pengecualian yang terlewat dapat menggugurkan klaim yang kamu kira dijamin.',
          'Tidak Termasuk (ilustrasi)', 'Seorang pemilik mengajukan klaim atas kerusakan akibat satu jenis bencana. Ternyata jenis bahaya itu dikecualikan kecuali dibeli perluasan jaminan. Klaim ditolak, dan ia baru membaca halaman pengecualian setelah itu.',
          'Baca bagian pengecualian dan own risk sebelum membayar premi.',
          ['Ambil satu contoh polis dan tandai daftar pengecualiannya.', 'Hitung klaim contoh dengan own risk.', 'Tulis pertanyaan tentang bagian yang tidak kamu pahami dan minta jawaban tertulis.'],
          {
            title: 'Dilema Tidak Sempat Membaca', context: 'Kamu menerima polis tebal dan merasa tidak perlu membacanya karena percaya pada agen.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Membaca bagian jaminan, pengecualian, dan own risk, lalu menanyakan yang tidak jelas secara tertulis.', 'Kamu tahu batas perlindunganmu.', 'Yang mengikat adalah tulisan polis, bukan kata agen.'],
              ['Menyimpan tanpa dibaca.', 'Kamu baru tahu batasnya saat klaim.', 'Kejutan saat klaim sangat mahal.'],
              ['Meminta agen menceritakan secara lisan saja.', 'Ucapan lisan tidak mengikat.', 'Kesepakatan perlu tertulis.'],
            ],
          },
          [
            ['Own risk atau deductible adalah...', ['Premi tahunan', 'Bagian kerugian yang ditanggung sendiri tiap klaim', 'Batas waktu klaim', 'Nama perusahaan'], 1, 'Bagian awal kerugian yang tidak diganti.'],
            ['Kerugian Rp 30 juta dengan own risk Rp 5 juta menghasilkan klaim sekitar...', ['Rp 5 juta', 'Rp 25 juta', 'Rp 30 juta', 'Rp 35 juta'], 1, '30 - 5 = Rp 25 juta.'],
          ],
        ),
      ],
    },
    {
      title: 'Menghitung dan Mengklaim',
      lessons: [
        lesson(
          'as-4-underinsured', 'Nilai Pertanggungan yang Terlalu Rendah: Jebakan Under-Insurance', 'Menengah', '7 min',
          'Menurunkan nilai pertanggungan untuk menghemat premi dapat membuat ganti rugi dipotong secara proporsional saat klaim. Hemat premi bisa berujung rugi besar.',
          'Klausul Average',
          'Seperti membayar tiket kelas ekonomi lalu berharap duduk di kelas bisnis saat ada masalah: kamu dilindungi sebesar yang kamu bayar, bukan sebesar yang kamu butuhkan.',
          'Banyak polis harta benda memakai prinsip proporsional bila nilai pertanggungan lebih kecil dari nilai sebenarnya. Contoh ilustrasi: aset senilai Rp 1 miliar dipertanggungkan Rp 500 juta (50%). Terjadi kerugian sebagian Rp 200 juta. Dengan prinsip proporsional, ganti rugi sekitar 50% x Rp 200 juta = Rp 100 juta, bukan Rp 200 juta. Tidak semua polis menerapkannya dan caranya berbeda, jadi periksa klausul di polismu. Nilai aset berubah: mesin yang dibeli lebih mahal atau stok yang bertambah membuat nilai pertanggungan lama menjadi kurang. Tinjau ulang nilai pertanggungan sekurang-kurangnya setahun sekali.',
          'Hemat x Risiko', 'Menghemat premi terasa pintar, tetapi biayanya baru tampak saat kejadian. Hematnya kecil, risikonya besar.',
          'Hemat Premi, Rugi Klaim (ilustrasi)', 'Pemilik pabrik menurunkan nilai pertanggungan setengahnya untuk menghemat premi. Saat terjadi kebakaran sebagian, ganti rugi dipotong sebanding sehingga separuh kerugian harus ia tanggung sendiri.',
          'Pertanggungkan sesuai nilai sebenarnya, dan tinjau tiap tahun.',
          ['Hitung nilai ganti baru aset-asetmu.', 'Bandingkan dengan nilai pertanggungan di polis.', 'Tanyakan apakah polismu memakai prinsip proporsional.'],
          {
            title: 'Dilema Hemat Premi', context: 'Agen menawarkan premi lebih murah bila nilai pertanggungan diturunkan separuh.',
            dilemma: 'Bagaimana kamu menjawab?',
            choices: [
              ['Menolak menurunkan di bawah nilai sebenarnya dan menanyakan dampaknya pada klaim sebagian.', 'Kamu terhindar dari pemotongan proporsional.', 'Premi murah dibayar dengan ganti rugi yang lebih kecil.'],
              ['Menurunkan karena yang penting premi murah.', 'Klaim bisa dipotong sebanding.', 'Hemat kecil, risiko besar.'],
              ['Menaikkan di atas nilai sebenarnya agar aman.', 'Kamu membayar premi untuk yang tidak diganti.', 'Ganti rugi tidak melebihi kerugian sebenarnya.'],
            ],
          },
          [
            ['Aset Rp 1 miliar dipertanggungkan Rp 500 juta; kerugian sebagian Rp 200 juta. Dengan prinsip proporsional, ganti rugi sekitar...', ['Rp 200 juta', 'Rp 100 juta', 'Rp 500 juta', 'Rp 50 juta'], 1, '50% x 200 juta = Rp 100 juta.'],
            ['Nilai pertanggungan sebaiknya ditinjau...', ['Tidak pernah', 'Sekurang-kurangnya setahun sekali', 'Hanya saat klaim', 'Tiap sepuluh tahun'], 1, 'Nilai aset berubah.'],
          ],
        ),
        lesson(
          'as-5-klaim', 'Mengajukan Klaim: Cepat, Lengkap, dan Jujur', 'Menengah', '7 min',
          'Klaim yang baik dimulai sebelum kejadian: dokumentasi aset, polis yang tersimpan, dan pemahaman syarat pelaporan. Saat kejadian, lapor tepat waktu, simpan bukti, dan jangan melebih-lebihkan.',
          'Prosedur Klaim',
          'Mengajukan klaim seperti mengurus laporan ke kantor polisi: semakin cepat dan lengkap buktinya, semakin mulus prosesnya.',
          'Langkah umum: amankan keadaan dan cegah kerugian bertambah, lapor ke perusahaan asuransi sesuai batas waktu di polis, simpan bukti (foto, video, nota, laporan pihak berwenang bila perlu), jangan mengubah atau membuang barang yang rusak sebelum diperiksa penilai, dan lengkapi dokumen yang diminta. Menyimpan foto aset, nota pembelian, dan daftar stok sebelum kejadian mempercepat penilaian. Memberi keterangan palsu atau melebih-lebihkan kerugian dapat menggugurkan klaim dan dapat berujung konsekuensi hukum; selalu jujur. Bila klaim ditolak, minta alasan tertulis dan tanyakan jalur keberatan, termasuk lewat lembaga penyelesaian sengketa yang diakui dan penasihat hukum.',
          'Klaim x Kejujuran', 'Kepercayaan adalah dasar asuransi. Melebih-lebihkan klaim merusak hak klaimu sendiri dan dapat berujung masalah hukum.',
          'Foto yang Menyelamatkan (ilustrasi)', 'Seorang pemilik toko rutin memotret rak dan menyimpan nota tiap bulan. Saat banjir, ia menyerahkan bukti yang rapi dan klaimnya selesai jauh lebih cepat dibanding tetangganya yang tidak punya catatan.',
          'Dokumentasikan asetmu sekarang, sebelum ada kejadian.',
          ['Foto aset utama dan simpan salinan nota di tempat terpisah.', 'Catat nomor kontak klaim dan batas waktu pelaporan dari polismu.', 'Simpan salinan polis digital dan cetak di dua tempat berbeda.'],
          {
            title: 'Dilema Kerugian Lebih Besar', context: 'Setelah kejadian, temanmu menyarankan menambah daftar barang rusak yang sebenarnya tidak ada agar klaim lebih besar.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menolak dan mengajukan klaim sesuai kerugian nyata dengan bukti lengkap.', 'Kamu menjaga hak klaim dan menghindari masalah hukum.', 'Melebih-lebihkan klaim dapat menggugurkan klaim dan berujung konsekuensi hukum.'],
              ['Menambah daftar agar untung.', 'Klaim bisa ditolak dan kamu menghadapi risiko hukum.', 'Keterangan palsu bukan jalan pintas.'],
              ['Tidak mengajukan klaim sama sekali.', 'Kamu kehilangan hak yang dibayar premi.', 'Klaim yang sah patut diajukan.'],
            ],
          },
          [
            ['Setelah kejadian, hal yang sebaiknya dilakukan antara lain...', ['Membuang barang rusak segera', 'Melapor tepat waktu dan menyimpan bukti', 'Menunggu setahun', 'Mengubah kondisi tempat kejadian'], 1, 'Bukti dan pelaporan tepat waktu menentukan kelancaran klaim.'],
            ['Melebih-lebihkan nilai klaim dapat berakibat...', ['Klaim cair lebih besar', 'Klaim gugur dan risiko hukum', 'Premi turun', 'Tidak ada'], 1, 'Keterangan palsu merusak hak klaim.'],
          ],
        ),
      ],
    },
    {
      title: 'Memilih dengan Cerdas',
      lessons: [
        lesson(
          'as-6-penyedia', 'Menyaring Perusahaan dan Perantara Asuransi', 'Menengah', '7 min',
          'Pastikan perusahaan dan perantara berizin, dan waspadai tawaran yang menjanjikan hasil berlebihan. Perlindungan hanya berguna bila perusahaan sanggup membayar klaim.',
          'Verifikasi Izin dan Kemampuan Bayar',
          'Memilih penyedia asuransi seperti memilih bengkel untuk mobil mahal: lihat izinnya, reputasinya, dan kemampuannya menyelesaikan masalah, bukan hanya harga paling murah.',
          'Pemeriksaan dasar: pastikan perusahaan dan perantara terdaftar atau berizin di otoritas jasa keuangan Indonesia (OJK) melalui kanal resmi OJK, bukan lewat kabar atau tautan dari pihak penawar. Tanyakan bagaimana proses klaim berjalan, berapa lama, dan lihat laporan keuangan publik serta pengalaman pelanggan lain. Waspadai tawaran yang menjanjikan imbal hasil besar bercampur asuransi, premi yang jauh di bawah pasar tanpa alasan jelas, atau permintaan pembayaran ke rekening pribadi. Bandingkan beberapa penawaran dengan syarat setara, bukan hanya premi. Penasihat independen atau pialang dapat membantu membandingkan; tanyakan bagaimana mereka dibayar.',
          'Murah x Kepercayaan', 'Premi terendah tidak berguna bila klaim sulit dibayar. Kemampuan membayar dan proses klaim yang jelas adalah bagian dari harga yang kamu bayar.',
          'Premi yang Terlalu Murah (ilustrasi)', 'Seorang pemilik usaha tergiur penawaran premi setengah dari yang lain lewat pesan singkat. Setelah ia membayar, tidak ada polis resmi, dan kontak penawar menghilang.',
          'Verifikasi izin lewat kanal resmi sebelum membayar.',
          ['Cek status izin perusahaan dan perantara lewat situs resmi OJK.', 'Minta tiga penawaran dengan syarat setara dan bandingkan seluruhnya.', 'Tanyakan proses dan lamanya penyelesaian klaim.'],
          {
            title: 'Dilema Premi Murah', context: 'Seseorang menawarkan asuransi usaha dengan premi jauh di bawah pasar dan meminta bayar ke rekening pribadi hari ini.',
            dilemma: 'Bagaimana kamu menyikapinya?',
            choices: [
              ['Menolak membayar ke rekening pribadi dan memverifikasi izin lewat kanal resmi sebelum apa pun.', 'Kamu terhindar dari penipuan.', 'Pembayaran ke rekening pribadi adalah tanda bahaya.'],
              ['Bayar karena murah.', 'Kamu mungkin kehilangan uang tanpa perlindungan.', 'Terlalu murah patut dicurigai.'],
              ['Mengabaikan karena semua asuransi sama.', 'Kamu melewatkan penawaran yang sah.', 'Cukup verifikasi, bukan menolak total.'],
            ],
          },
          [
            ['Cara terbaik memeriksa izin perusahaan asuransi adalah...', ['Percaya kabar teman', 'Memeriksa lewat kanal resmi otoritas', 'Melihat desain brosur', 'Mengikuti tautan dari penawar'], 1, 'Verifikasi lewat sumber resmi, bukan dari pihak penawar.'],
            ['Tanda bahaya pada penawaran asuransi antara lain...', ['Memberi polis resmi', 'Premi jauh di bawah pasar dan bayar ke rekening pribadi', 'Mau menjelaskan proses klaim', 'Memberi waktu membaca'], 1, 'Pembayaran ke rekening pribadi dan harga tak wajar adalah tanda bahaya.'],
          ],
        ),
        lesson(
          'as-7-hitung', 'Menimbang Premi: Frekuensi, Dampak, dan Batas Tanggungan Sendiri', 'Mahir', '8 min',
          'Gunakan dua pertanyaan untuk tiap risiko: seberapa sering dan seberapa besar dampaknya. Risiko sering dan kecil ditanggung sendiri, jarang dan besar diasuransikan, dan sering dan besar dihindari atau dikurangi dulu.',
          'Matriks Frekuensi dan Dampak',
          'Seperti memutuskan payung atau jas hujan: gerimis kecil yang sering cukup kamu tahan, tetapi badai besar yang jarang tetap perlu perlindungan yang serius.',
          'Bagi risiko dalam empat kotak: sering-kecil (tanggung sendiri atau cegah), jarang-besar (asuransikan), sering-besar (kurangi dulu lewat pencegahan, sebelum diasuransikan), jarang-kecil (abaikan). Contoh ilustrasi: peluang kebakaran 1% per tahun dengan kerugian Rp 500 juta menghasilkan kerugian rata-rata Rp 5 juta per tahun. Bila premi Rp 6 juta setahun, premi lebih besar dari rata-rata, wajar karena ada biaya dan keuntungan perusahaan; tujuan membelinya adalah menghindari risiko ruin Rp 500 juta yang tak sanggup kamu tanggung, bukan menang taruhan. Naikkan own risk untuk menekan premi bila kasmu mampu menanggung bagian kecil, dan tetap lindungi kerugian besar. Pencegahan seperti alat pemadam, kabel yang aman, dan pengamanan bisa menurunkan peluang kejadian.',
          'Premi x Pencegahan', 'Asuransi tidak menggantikan pencegahan. Usaha yang aman bisa mendapat syarat lebih baik, dan yang terpenting kerugian yang tidak terjadi selalu lebih baik dari yang terganti.',
          'Satu Kotak Satu Keputusan (ilustrasi)', 'Seorang pemilik kedai memetakan risikonya: pecah gelas (sering, kecil) ditanggung sendiri, kebakaran (jarang, besar) diasuransikan, dan kabel tua (sering, berpotensi besar) diperbaiki dulu. Total biayanya lebih ringan daripada membeli semuanya.',
          'Pisahkan risiko menurut frekuensi dan dampak sebelum membeli apa pun.',
          ['Buat tabel empat kotak untuk risiko usahamu.', 'Hitung kerugian rata-rata tahunan dari dua risiko terbesar.', 'Tulis satu langkah pencegahan untuk tiap risiko besar.'],
          {
            title: 'Dilema Own Risk', context: 'Perusahaan menawarkan premi lebih murah bila own risk dinaikkan.',
            dilemma: 'Bagaimana kamu mempertimbangkannya?',
            choices: [
              ['Naikkan own risk selama kasmu sanggup menanggungnya tiap kejadian, dan tetap lindungi kerugian besar.', 'Kamu menekan premi tanpa membahayakan usaha.', 'Own risk wajar bila masih terjangkau.'],
              ['Naikkan sebesar-besarnya agar premi minimum.', 'Klaim kecil tidak terbayar dan beban pada kasmu besar.', 'Own risk harus terjangkau.'],
              ['Turunkan hingga nol berapa pun premi.', 'Premi naik untuk kerugian kecil yang sanggup kamu tanggung.', 'Asuransi bukan untuk risiko kecil.'],
            ],
          },
          [
            ['Risiko yang jarang tetapi sangat besar dampaknya paling cocok...', ['Diabaikan', 'Diasuransikan', 'Ditanggung sendiri tanpa dana', 'Dipindah ke teman'], 1, 'Itulah wilayah utama asuransi.'],
            ['Peluang 1% per tahun dengan kerugian Rp 500 juta berarti kerugian rata-rata tahunan...', ['Rp 500 juta', 'Rp 5 juta', 'Rp 50 juta', 'Rp 1 juta'], 1, '1% x 500 juta = Rp 5 juta.'],
          ],
        ),
        lesson(
          'as-8-rencana', 'Menyusun Rencana Perlindungan Usaha yang Utuh', 'Menengah', '7 min',
          'Asuransi hanya satu lapis perlindungan. Lapis lain: dana darurat, pencegahan, kontrak yang jelas, pemisahan aset usaha dan pribadi, dan rencana kelangsungan usaha.',
          'Perlindungan Berlapis',
          'Perlindungan usaha seperti keselamatan di jalan: sabuk pengaman (asuransi) penting, tetapi tetap perlu rem yang baik (pencegahan) dan jarak aman (dana darurat).',
          'Susun lapisan dari yang paling murah dan paling efektif: pencegahan (keamanan, perawatan, prosedur), dana darurat untuk kejutan kecil, kontrak dan bentuk usaha yang tepat untuk membatasi tanggung jawab, asuransi untuk kejadian besar, dan rencana kelangsungan usaha seperti cadangan data, pemasok kedua, dan tempat kerja alternatif. Tinjau rencana ini tiap tahun atau saat usaha berubah besar, misalnya membuka cabang, menambah karyawan, atau menyimpan stok lebih besar. Asuransi tidak menutup semua hal; pelajari apa yang tidak tertutup dan putuskan cara lain menghadapinya.',
          'Perlindungan x Kelangsungan', 'Tujuan akhirnya bukan klaim terbayar, melainkan usaha yang tetap hidup dan melayani pelanggan setelah kejadian.',
          'Satu Rencana, Empat Lapis (ilustrasi)', 'Seorang pemilik usaha menyimpan cadangan data di luar lokasi, memelihara dana darurat, mengasuransikan gudang, dan menyiapkan pemasok kedua. Saat banjir, ia berpindah ke tempat sementara dan melayani pesanan dalam seminggu.',
          'Bangun perlindungan berlapis, bukan bergantung pada satu polis.',
          ['Tulis lapisan perlindunganmu saat ini dan celahnya.', 'Tetapkan satu langkah pencegahan dan satu langkah kelangsungan usaha untuk bulan ini.', 'Jadwalkan tinjauan perlindungan tiap tahun.'],
          {
            title: 'Dilema Satu Polis Cukup?', context: 'Kamu baru membeli polis kebakaran dan merasa semuanya sudah aman.',
            dilemma: 'Apa langkah berikutnya?',
            choices: [
              ['Memeriksa celah lain seperti dana darurat, cadangan data, dan pemasok kedua, lalu menutupnya bertahap.', 'Kamu membangun perlindungan yang utuh.', 'Satu polis tidak menutup semua risiko.'],
              ['Merasa cukup karena sudah ada polis.', 'Celah lain tetap terbuka.', 'Perlindungan berlapis lebih kokoh.'],
              ['Membeli seluruh produk lain sekaligus.', 'Premi membengkak.', 'Pilih sesuai risiko, bukan semuanya.'],
            ],
          },
          [
            ['Perlindungan usaha yang baik bersifat...', ['Satu polis saja', 'Berlapis: pencegahan, dana darurat, kontrak, asuransi, kelangsungan usaha', 'Hanya dana darurat', 'Tanpa rencana'], 1, 'Berbagai lapis saling melengkapi.'],
            ['Rencana perlindungan sebaiknya ditinjau...', ['Sekali seumur hidup', 'Tiap tahun atau saat usaha berubah besar', 'Hanya saat klaim', 'Tidak perlu'], 1, 'Usaha dan risikonya berubah.'],
          ],
        ),
      ],
    },
  ],
});
