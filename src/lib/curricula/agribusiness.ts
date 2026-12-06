import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum usaha tani dan agribisnis skala kecil. Angka (rupiah, kilogram, persen) adalah ilustrasi hitung; tidak
// ada harga komoditas, dosis, atau program pemerintah yang disebut. Bukan nasihat pertanian, hukum, atau keuangan.
// Penggunaan pupuk, pestisida, dan benih mengikuti label, anjuran penyuluh, dan aturan yang berlaku.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Ekonomi']);

export const AGRIBUSINESS_CURRICULUM = buildPath({
  id: 'curriculum-agribisnis-kecil',
  topic: 'Agribisnis Kecil: Dari Lahan ke Pembeli',
  description:
    'Delapan pelajaran mengelola usaha tani skala kecil seperti bisnis: memilih komoditas dari pasarnya, menghitung biaya per kilogram, mengelola risiko cuaca dan hama, menekan susut pascapanen, menyikapi harga yang berubah, nilai tambah olahan, kerja sama kelompok, serta arus kas dan pembiayaan per musim.',
  stages: [
    {
      title: 'Pasar dan Biaya',
      lessons: [
        lesson(
          'ag-1-pasar', 'Pilih Pasar Dulu, Baru Pilih Tanaman', 'Pemula', '6 min',
          'Tanyakan siapa yang akan membeli, berapa banyak, dan kapan, sebelum memutuskan apa yang ditanam atau dipelihara.',
          'Komoditas Berdasarkan Pasar',
          'Seperti membuka warung: kamu mengamati siapa yang lewat dulu, baru memilih apa yang dijual.',
          'Langkah: identifikasi calon pembeli (pasar, pengepul, warung, restoran, pembeli langsung); tanyakan kebutuhan jumlah, mutu, dan jadwal; periksa kecocokan lahan dan iklimmu dengan komoditas; hitung perkiraan biaya dan pendapatan. Mulailah dengan luas yang bisa kamu kelola dan jual. Untuk panduan teknis budidaya, tanyakan ke penyuluh pertanian atau dinas terkait di daerahmu.',
          'Pasar x Keputusan', 'Hasil panen yang bagus tidak berarti apa-apa bila tidak ada pembeli yang siap.',
          'Panen Melimpah, Pembeli Tidak Ada (ilustrasi)', 'Seorang petani menanam komoditas yang sedang dibicarakan banyak orang. Saat panen, semua tetangga menjual hal yang sama dan pembeli sedikit. Musim berikutnya ia memilih komoditas setelah bertanya ke calon pembeli.',
          'Cari pembeli sebelum menanam.',
          ['Bicara dengan tiga calon pembeli.', 'Catat kebutuhan jumlah, mutu, dan waktu.', 'Cocokkan dengan kondisi lahanmu.'],
          {
            title: 'Dilema Tanaman Populer', context: 'Banyak orang menanam komoditas tertentu karena sedang ramai dibicarakan.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menanyakan ke calon pembeli dan memeriksa kecocokan lahan dulu, lalu memutuskan.', 'Keputusan berdasar kebutuhan nyata.', 'Pasar dulu.'],
              ['Ikut menanam karena populer.', 'Bisa terjadi kelebihan pasokan.', 'Populer bukan jaminan.'],
              ['Menanam sembarang tanpa rencana.', 'Risiko tidak laku besar.', 'Rencanakan.'],
            ],
          },
          [
            ['Keputusan menanam sebaiknya dimulai dari...', ['Tebakan', 'Kebutuhan pembeli dan kecocokan lahan', 'Ikut tetangga', 'Warna benih'], 1, 'Pasar dulu.'],
            ['Untuk panduan teknis budidaya, sebaiknya bertanya ke...', ['Orang acak', 'Penyuluh atau dinas terkait', 'Tidak perlu', 'Iklan'], 1, 'Sumber yang kompeten.'],
          ],
        ),
        lesson(
          'ag-2-biaya', 'Biaya Produksi per Kilogram: Tahu Titik Impasmu', 'Menengah', '7 min',
          'Hitung semua biaya satu siklus (benih, tenaga, sarana, angkut) dan bagi dengan hasil yang benar-benar terjual.',
          'Biaya per Kilogram',
          'Seperti menghitung biaya seporsi masakan: bahan, tenaga, dan yang terbuang semua masuk hitungan.',
          'Ilustrasi: biaya satu siklus Rp 6 juta (benih, pupuk, tenaga, angkut). Panen 1.200 kg, tetapi yang bisa dijual 1.000 kg setelah susut. Biaya per kg jual = 6.000.000 / 1.000 = Rp 6.000. Itu titik impas harga: di bawahnya kamu rugi. Masukkan juga tenaga sendiri dan sewa lahan bila ada, agar tidak mengira untung padahal sebenarnya menggaji diri nol. Perbarui tiap musim.',
          'Biaya x Harga', 'Tanpa hitungan, petani sering baru tahu rugi setelah musim berakhir.',
          'Untung yang Ternyata Rugi (ilustrasi)', 'Petani merasa untung karena ada uang tersisa. Setelah menghitung tenaga sendiri dan sarana, ia sadar penghasilan per jam kerjanya sangat kecil dan mulai menyesuaikan.',
          'Hitung biaya per kilogram yang terjual.',
          ['Catat semua biaya satu siklus.', 'Bagi dengan hasil yang terjual.', 'Tentukan titik impas harga.'],
          {
            title: 'Dilema Harga Jual', context: 'Pengepul menawar harga yang kamu tidak tahu apakah menutup biayamu.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menghitung biaya per kg lebih dulu agar tahu batas harga terendah yang masih untung.', 'Kamu bernegosiasi dengan angka.', 'Hitung dulu.'],
              ['Menerima karena butuh uang cepat tanpa menghitung.', 'Bisa rugi tanpa sadar.', 'Hitung dulu.'],
              ['Menolak semua tawaran.', 'Hasil bisa membusuk.', 'Pertimbangkan dengan angka.'],
            ],
          },
          [
            ['Biaya 6.000.000 dibagi 1.000 kg terjual = ...', ['Rp 600', 'Rp 6.000', 'Rp 60.000', 'Rp 1.200'], 1, '6.000.000/1.000.'],
            ['Biaya per kg sebaiknya dihitung dari hasil yang...', ['Dipanen saja', 'Benar-benar terjual', 'Diharapkan', 'Dibuang'], 1, 'Susut ikut dihitung.'],
          ],
          'unit',
        ),
        lesson(
          'ag-3-risiko', 'Risiko Cuaca, Hama, dan Cara Menyebarnya', 'Menengah', '6 min',
          'Pertanian penuh ketidakpastian. Kamu tidak bisa menghilangkan risiko, tetapi bisa menyebar dan menyiapkan diri.',
          'Mengelola Risiko Usaha Tani',
          'Seperti tidak menaruh semua telur dalam satu keranjang.',
          'Cara umum: beragam tanaman atau waktu tanam agar tidak gagal bersamaan; menjaga cadangan dana untuk musim buruk; mengikuti informasi cuaca dari sumber resmi; memantau tanaman rutin dan berkonsultasi ke penyuluh soal hama dan penyakit. Penggunaan pupuk dan pestisida mengikuti label dan anjuran resmi; jalur ini tidak memberi dosis. Tanyakan pula kemungkinan perlindungan risiko yang tersedia di daerahmu.',
          'Risiko x Ketahanan', 'Satu musim buruk tidak boleh menghabiskan seluruh modal.',
          'Semua Ditanam Sekaligus (ilustrasi)', 'Seluruh lahan ditanami hal yang sama pada waktu yang sama dan gagal bersamaan akibat cuaca. Musim berikutnya ia membagi waktu tanam dan menyisihkan cadangan.',
          'Sebar waktu dan jenis, sisakan cadangan, bertanya ke ahli.',
          ['Bagi lahan atau waktu tanam.', 'Sisihkan dana cadangan musiman.', 'Catat jadwal pemantauan dan hubungi penyuluh bila ragu.'],
          {
            title: 'Dilema Serangan Hama', context: 'Tanamanmu tampak terserang sesuatu yang belum kamu kenali.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memotret dan menanyakan ke penyuluh atau sumber resmi, dan mengikuti anjuran dan label produk.', 'Penanganan tepat dan aman.', 'Tanya ahli dulu.'],
              ['Menyemprot sembarang dengan dosis tebakan.', 'Bisa merusak tanaman dan membahayakan.', 'Ikuti anjuran.'],
              ['Membiarkan saja.', 'Kerusakan meluas.', 'Bertindak cepat dan tepat.'],
            ],
          },
          [
            ['Menyebar waktu tanam bertujuan...', ['Mengurangi risiko gagal bersamaan', 'Menambah biaya saja', 'Tidak ada', 'Mengurangi hasil'], 0, 'Menyebar risiko.'],
            ['Penggunaan pestisida sebaiknya...', ['Dosis tebakan', 'Mengikuti label dan anjuran resmi', 'Sebanyak mungkin', 'Dicampur sembarang'], 1, 'Keselamatan.'],
          ],
          'stress',
        ),
      ],
    },
    {
      title: 'Panen dan Penjualan',
      lessons: [
        lesson(
          'ag-4-pascapanen', 'Pascapanen: Menekan Susut dari Kebun ke Pembeli', 'Menengah', '6 min',
          'Banyak hasil hilang setelah panen karena penanganan, penyimpanan, dan pengangkutan. Menekan susut menambah pendapatan tanpa menambah lahan.',
          'Susut Pascapanen',
          'Seperti menuang air ke ember bocor: percuma menambah air bila lubangnya dibiarkan.',
          'Titik rawan: waktu panen, cara petik dan kemas, penyimpanan, dan angkutan. Ilustrasi: panen 1.200 kg dengan susut 15% berarti 1.020 kg terjual; menurunkan susut ke 8% memberi 1.104 kg, tambahan 84 kg. Dengan harga Rp 6.000 per kg (ilustrasi), tambahan Rp 504.000 tanpa biaya tanam baru. Catat di mana susut terjadi dan perbaiki titik terbesar dahulu.',
          'Susut x Laba', 'Menekan kerugian sering lebih mudah daripada menaikkan hasil.',
          'Memar di Perjalanan (ilustrasi)', 'Banyak hasil rusak saat diangkut karena wadah penuh sesak. Setelah wadah diganti dan muatan dibatasi, yang rusak berkurang.',
          'Cari titik susut terbesar dan perbaiki.',
          ['Catat jumlah yang rusak di tiap tahap.', 'Tentukan titik susut terbesar.', 'Uji satu perbaikan.'],
          {
            title: 'Dilema Muatan Penuh', context: 'Kamu ingin mengangkut sebanyak mungkin dalam satu perjalanan agar hemat ongkos.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menghitung apakah penghematan ongkos lebih besar daripada kerusakan akibat muatan penuh.', 'Keputusan berdasar hitungan.', 'Hitung dua sisi.'],
              ['Memuat sebanyak mungkin tanpa menghitung.', 'Kerusakan bisa lebih mahal.', 'Hitung.'],
              ['Mengangkut sedikit sekali.', 'Ongkos membengkak.', 'Seimbangkan.'],
            ],
          },
          [
            ['Panen 1.200 kg susut 15% menyisakan...', ['1.020 kg', '1.185 kg', '180 kg', '1.080 kg'], 0, '1.200 x 0,85.'],
            ['Menurunkan susut berarti...', ['Menambah hasil terjual tanpa lahan baru', 'Mengurangi hasil', 'Tidak berpengaruh', 'Menambah biaya tanam'], 0, 'Hasil terjual naik.'],
          ],
        ),
        lesson(
          'ag-5-harga', 'Harga yang Naik Turun: Menyikapi Tanpa Menebak', 'Menengah', '6 min',
          'Harga hasil tani sering berubah. Kamu tidak bisa mengendalikannya, tetapi bisa mengatur waktu jual, jalur jual, dan cadangan.',
          'Menghadapi Harga Berfluktuasi',
          'Seperti cuaca: tidak bisa diubah, tetapi bisa disiasati dengan payung dan jadwal.',
          'Pilihan: menjual bertahap daripada sekaligus; memakai beberapa jalur jual (pembeli langsung, pasar, pengepul); menjajaki kesepakatan harga dan jumlah di muka dengan pembeli bila tersedia (tertulis dan jelas); menyimpan atau mengolah bila memungkinkan dan hemat. Jangan mengandalkan tebakan arah harga; fokus pada biaya per kg dan margin aman. Perjanjian jual beli bernilai besar sebaiknya ditinjau advokat.',
          'Harga x Disiplin', 'Menahan hasil terlalu lama berharap harga naik bisa membuat susut dan kas habis.',
          'Menunggu Harga Naik (ilustrasi)', 'Seorang petani menyimpan seluruh hasil sambil berharap harga naik. Hasilnya menyusut dan ia kekurangan uang. Musim berikutnya ia menjual bertahap.',
          'Jual bertahap, beragam jalur, tahu batas harga.',
          ['Tentukan harga batas bawah.', 'Rencanakan penjualan bertahap.', 'Jajaki dua jalur jual.'],
          {
            title: 'Dilema Menunggu Harga', context: 'Harga turun saat panen dan kamu tergoda menahan seluruh hasil.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menjual sebagian sesuai batas harga dan kebutuhan kas, menyimpan sebagian yang aman disimpan.', 'Risiko tersebar.', 'Bertahap.'],
              ['Menahan semuanya.', 'Hasil menyusut dan kas kering.', 'Terlalu berisiko.'],
              ['Menjual semuanya di harga terendah.', 'Kamu bisa rugi.', 'Pertimbangkan batas.'],
            ],
          },
          [
            ['Menjual bertahap membantu...', ['Menyebar risiko harga', 'Menambah risiko', 'Tidak ada', 'Menghapus biaya'], 0, 'Menyebar risiko.'],
            ['Harga batas bawah berasal dari...', ['Tebakan', 'Biaya per kg ditambah margin aman', 'Pesaing', 'Umur'], 1, 'Hitungan biaya.'],
          ],
        ),
        lesson(
          'ag-6-olahan', 'Nilai Tambah: Dari Hasil Mentah ke Olahan', 'Mahir', '7 min',
          'Mengolah sebagian hasil bisa menaikkan nilai dan memperpanjang masa simpan, tetapi menambah biaya, tenaga, dan aturan.',
          'Pengolahan dan Nilai Tambah',
          'Seperti mengubah tepung menjadi kue: nilainya naik, tetapi butuh tenaga, alat, dan keahlian tambahan.',
          'Hitung: biaya olahan tambahan per kg dan harga jual olahan. Ilustrasi: 1 kg hasil mentah dengan biaya Rp 6.000; pengolahan menambah Rp 3.000 (tenaga, kemasan, bahan lain), total Rp 9.000. Bila olahan laku Rp 15.000, laba Rp 15.000 - 9.000 = Rp 6.000 per kg. Bila dijual mentah seharga Rp 8.000 (ilustrasi), laba Rp 8.000 - 6.000 = Rp 2.000 per kg. Olahan lebih menguntungkan hanya jika benar-benar laku; uji pasar kecil. Produk pangan olahan memerlukan perhatian pada kebersihan, label, dan izin sesuai aturan yang berlaku; tanyakan ke dinas atau instansi terkait.',
          'Olahan x Pasar', 'Nilai tambah hanya bernilai bila ada pembeli yang mau membayarnya.',
          'Olahan yang Tidak Laku (ilustrasi)', 'Petani mengolah banyak hasil tanpa menguji pasar dan produknya sulit terjual. Setelah mencoba dalam jumlah kecil dan menyesuaikan kemasan serta harga, penjualannya membaik.',
          'Uji kecil, hitung biaya tambahan, dan patuhi aturan pangan.',
          ['Hitung biaya olahan per kg.', 'Uji penjualan 20 unit.', 'Tanyakan aturan izin ke dinas terkait.'],
          {
            title: 'Dilema Mengolah Semua', context: 'Kamu ingin mengolah seluruh hasil menjadi produk olahan tanpa menguji pasarnya.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menguji sebagian kecil dulu, menghitung biaya, dan menanyakan aturan izin.', 'Risiko kecil dan terarah.', 'Uji sebelum skala.'],
              ['Mengolah semuanya.', 'Bisa tidak laku.', 'Uji dulu.'],
              ['Tidak pernah mencoba olahan.', 'Peluang nilai tambah hilang.', 'Coba kecil.'],
            ],
          },
          [
            ['Biaya mentah 6.000 + olahan 3.000 = ...', ['Rp 3.000', 'Rp 9.000', 'Rp 18.000', 'Rp 6.000'], 1, 'Jumlahkan.'],
            ['Untuk produk pangan olahan, perlu memperhatikan...', ['Hanya warna', 'Kebersihan, label, dan izin sesuai aturan', 'Tidak ada', 'Hanya harga'], 1, 'Aturan berlaku.'],
          ],
        ),
      ],
    },
    {
      title: 'Kerja Sama dan Kas',
      lessons: [
        lesson(
          'ag-7-kelompok', 'Kerja Sama Kelompok: Lebih Kuat Bersama, Asal Jelas Aturannya', 'Menengah', '6 min',
          'Kelompok tani bisa menekan biaya belanja bersama, menyamakan mutu, dan menambah daya tawar, tetapi perlu aturan yang jelas dan adil.',
          'Kelompok Tani dan Aturan Bersama',
          'Seperti tim dayung: kuat jika berirama bersama, kacau jika tiap orang mendayung sendiri.',
          'Manfaat: pembelian bersama, berbagi alat, pelatihan bersama, volume lebih besar untuk pembeli. Syarat: aturan mutu bersama, pencatatan iuran dan keuangan terbuka, pembagian peran, dan cara menyelesaikan perselisihan. Pilihan bentuk badan kelompok mengikuti aturan yang berlaku dan dapat berubah; tanyakan ke penyuluh, dinas, atau notaris, jalur ini tidak merincinya.',
          'Kelompok x Kepercayaan', 'Kelompok bubar bukan karena kurang semangat, tetapi karena uang dan aturan yang tidak jelas.',
          'Iuran yang Tidak Transparan (ilustrasi)', 'Kelompok kehilangan anggota karena penggunaan iuran tidak dilaporkan. Setelah membuat catatan terbuka dan laporan rutin, anggota kembali percaya.',
          'Aturan jelas, keuangan terbuka, peran dibagi.',
          ['Tulis aturan mutu dan iuran.', 'Buat laporan keuangan sederhana tiap bulan.', 'Bagi peran bendahara dan pencatat.'],
          {
            title: 'Dilema Anggota Menjual Mutu Rendah', context: 'Seorang anggota menyetor hasil bermutu rendah dan merusak nama kelompok di mata pembeli.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Membahas aturan mutu bersama, memberi pendampingan, dan menerapkan aturan yang sama untuk semua.', 'Mutu naik dan nama kelompok terjaga.', 'Aturan adil.'],
              ['Membiarkan demi menjaga perasaan.', 'Pembeli pergi.', 'Mutu perlu dijaga.'],
              ['Mengusir tanpa pembicaraan.', 'Hubungan rusak.', 'Bicarakan dulu.'],
            ],
          },
          [
            ['Kelompok sering bubar karena...', ['Uang dan aturan tidak jelas', 'Terlalu transparan', 'Terlalu banyak laporan', 'Hasil terlalu bagus'], 0, 'Transparansi penting.'],
            ['Soal bentuk badan kelompok, sebaiknya...', ['Menebak', 'Bertanya ke penyuluh, dinas, atau notaris', 'Mengabaikan', 'Meniru kelompok lain'], 1, 'Aturan berlaku.'],
          ],
        ),
        lesson(
          'ag-8-kas', 'Arus Kas dan Pembiayaan per Musim', 'Mahir', '7 min',
          'Pengeluaran datang di awal musim, pemasukan di akhir. Rencanakan kas per siklus agar tidak terjerat utang yang tidak sanggup dibayar.',
          'Kas Musiman dan Pinjaman Hati-hati',
          'Seperti menyeberang sungai dengan batu: kamu harus memastikan batu berikutnya ada sebelum melepas yang sekarang.',
          'Buat tabel kas per bulan satu siklus: pengeluaran (benih, tenaga, sarana) dan perkiraan pemasukan saat panen. Hitung kebutuhan modal puncak. Bila meminjam, pastikan cicilan sesuai waktu panen dan cukup bahkan bila hasil atau harga turun 20%. Hindari pinjaman dari pihak yang menjerat atau meminta syarat tidak jelas; pelajari semua biaya dan syarat sebelum setuju, dan bila ragu tanyakan ke pihak tepercaya atau lembaga keuangan resmi. Catat tiap musim untuk belajar.',
          'Kas x Ketenangan', 'Banyak petani tidak kalah di kebun, tetapi kalah oleh utang yang jatuh tempo sebelum panen.',
          'Cicilan Sebelum Panen (ilustrasi)', 'Petani meminjam dengan cicilan yang jatuh sebelum panen. Ia terpaksa menjual hasil muda dengan harga rendah. Musim berikutnya ia menyesuaikan cicilan dengan jadwal panen.',
          'Cocokkan cicilan dengan jadwal pemasukan dan uji skenario turun.',
          ['Buat tabel kas satu siklus.', 'Hitung modal puncak.', 'Uji bila hasil turun 20%.'],
          {
            title: 'Dilema Pinjaman Cepat', context: 'Seseorang menawarkan pinjaman cepat tanpa syarat jelas untuk modal musim tanam.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memeriksa semua biaya dan syarat, menguji kemampuan bayar bila hasil turun, dan membandingkan dengan sumber resmi.', 'Kamu menghindari jerat utang.', 'Hati-hati dan teliti.'],
              ['Menerima karena cepat.', 'Syarat bisa menjerat.', 'Jangan tergesa.'],
              ['Menolak semua pembiayaan.', 'Kamu bisa kekurangan modal.', 'Cari sumber yang sehat.'],
            ],
          },
          [
            ['Cicilan sebaiknya disesuaikan dengan...', ['Jadwal panen dan pemasukan', 'Mood', 'Tetangga', 'Tebakan'], 0, 'Kas musiman.'],
            ['Uji skenario hasil turun 20% membantu...', ['Mengukur kemampuan bayar', 'Menambah utang', 'Menghindari catatan', 'Tidak ada'], 0, 'Ketahanan.'],
          ],
          'cashflow',
        ),
      ],
    },
  ],
});
