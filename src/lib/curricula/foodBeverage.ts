import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum mengelola usaha kuliner skala kecil. Angka (rupiah, persen, porsi) adalah ilustrasi hitung. Bukan
// nasihat hukum, kesehatan, atau pajak. Izin usaha pangan, standar kebersihan, label, dan halal diatur ketentuan yang
// berlaku dan dapat berubah; jalur ini hanya mengajak bertanya ke dinas atau instansi terkait dan tidak merinci aturannya.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Keuangan']);

export const FOOD_BEVERAGE_CURRICULUM = buildPath({
  id: 'curriculum-usaha-kuliner',
  topic: 'Usaha Kuliner: Menu, Biaya, dan Dapur yang Sehat',
  description:
    'Delapan pelajaran praktis mengelola usaha makanan dan minuman skala kecil: konsep dan menu kecil, menghitung biaya per porsi, memilih menu yang menguntungkan, belanja dan susut bahan, kebersihan dan keamanan pangan, kapasitas dapur, pesan antar, serta konsistensi rasa dan kejujuran informasi.',
  stages: [
    {
      title: 'Konsep dan Hitungan',
      lessons: [
        lesson(
          'fb-1-konsep', 'Konsep dan Menu Kecil: Fokus Lebih Laku', 'Pemula', '6 min',
          'Usaha kuliner baru sebaiknya memulai dengan menu sedikit yang dikerjakan sangat baik, untuk pelanggan yang jelas.',
          'Konsep dan Menu Ringkas',
          'Seperti spesialis: orang ingat satu hal yang kamu kerjakan paling baik.',
          'Tentukan siapa pelangganmu (pekerja kantor, pelajar, keluarga), kapan mereka makan, dan berapa yang wajar mereka keluarkan. Mulai dengan 5 sampai 8 menu inti yang bahannya saling berbagi agar belanja sederhana dan sisa sedikit. Menu panjang memperlambat dapur, menambah bahan terbuang, dan membuat mutu tidak konsisten. Tambah menu sedikit demi sedikit berdasarkan permintaan nyata.',
          'Konsep x Fokus', 'Pelanggan lebih mudah memesan dan mengingat tempat yang jelas arahnya.',
          'Menu Dua Puluh Macam (ilustrasi)', 'Sebuah warung baru menawarkan dua puluh menu. Dapurnya kewalahan dan banyak bahan terbuang. Setelah dipangkas menjadi tujuh menu andalan, pelayanan lebih cepat dan sisa bahan berkurang.',
          'Mulai kecil, jelas, dan bisa dikerjakan konsisten.',
          ['Tulis profil pelanggan utama.', 'Pilih 5 sampai 8 menu inti.', 'Cek berapa bahan yang bisa dipakai bersama.'],
          {
            title: 'Dilema Menu Banyak', context: 'Kamu ingin menawarkan banyak menu agar semua orang tertarik.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memulai dengan menu inti yang sedikit, bahan saling berbagi, lalu menambah menurut permintaan.', 'Dapur terkendali dan mutu terjaga.', 'Fokus memudahkan eksekusi.'],
              ['Menawarkan puluhan menu sejak awal.', 'Bahan terbuang dan mutu tidak konsisten.', 'Terlalu banyak menu membebani.'],
              ['Meniru menu pesaing seluruhnya.', 'Kamu tidak punya pembeda.', 'Perlu identitas sendiri.'],
            ],
          },
          [
            ['Menu inti usaha baru sebaiknya...', ['Puluhan', '5 sampai 8', 'Tanpa batas', 'Acak'], 1, 'Menu ringkas memudahkan.'],
            ['Bahan yang saling berbagi antarmenu membantu...', ['Menambah sisa', 'Mengurangi sisa dan menyederhanakan belanja', 'Menaikkan biaya', 'Memperlambat'], 1, 'Efisiensi bahan.'],
          ],
        ),
        lesson(
          'fb-2-foodcost', 'Biaya per Porsi: Menghitung Harga Pokok dengan Benar', 'Menengah', '7 min',
          'Hitung biaya bahan dan kemasan tiap porsi, lalu tetapkan harga dari target persentase biaya bahan, bukan sekadar meniru pesaing.',
          'Biaya Bahan per Porsi',
          'Seperti menghitung belanja resep: semua bahan dan bungkusnya masuk hitungan, termasuk yang sedikit.',
          'Hitung semua bahan per porsi (termasuk bumbu, minyak, dan penyusutan), ditambah kemasan. Ilustrasi: bahan Rp 12.000 + kemasan Rp 1.500 = Rp 13.500 per porsi. Bila target biaya bahan 35% dari harga jual, harga = 13.500 / 0,35 = sekitar Rp 38.600. Persentase target berbeda tiap jenis usaha; yang penting sisanya cukup menutup tenaga, sewa, dan laba. Perbarui hitungan saat harga bahan berubah.',
          'Biaya x Harga', 'Harga yang ditentukan dari pesaing tanpa hitungan sering menyembunyikan kerugian.',
          'Porsi yang Tidak Pernah Dihitung (ilustrasi)', 'Pemilik menjual nasi campur murah karena pesaing begitu. Setelah menghitung bumbu dan kemasan, ia sadar labanya nyaris nol dan menyesuaikan porsi dan harga.',
          'Hitung per porsi, lalu tetapkan harga dari target.',
          ['Hitung biaya tiga menu terlaris.', 'Tetapkan target persentase biaya bahan.', 'Hitung ulang tiap harga bahan naik.'],
          {
            title: 'Dilema Harga Pesaing', context: 'Pesaing menjual menu serupa jauh lebih murah dan kamu tergoda menyamakan harganya.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menghitung biaya per porsimu dan memastikan harga masih menyisakan laba, lalu menonjolkan pembedamu.', 'Kamu tidak menjual rugi dan punya alasan bagi pelanggan.', 'Hitung dulu sebelum menyamakan harga.'],
              ['Menyamakan harga tanpa menghitung.', 'Bisa rugi tanpa sadar.', 'Harga pesaing bukan hitunganmu.'],
              ['Menaikkan harga tinggi tanpa alasan.', 'Pelanggan bisa pergi.', 'Beri alasan nilai.'],
            ],
          },
          [
            ['Bahan 12.000 + kemasan 1.500 = ...', ['Rp 12.000', 'Rp 13.500', 'Rp 15.000', 'Rp 1.500'], 1, 'Jumlahkan semua biaya per porsi.'],
            ['Biaya 13.500 dengan target 35% memberi harga sekitar...', ['Rp 4.700', 'Rp 38.600', 'Rp 13.500', 'Rp 100.000'], 1, '13.500 / 0,35 = 38.571.'],
          ],
          'pricing',
        ),
        lesson(
          'fb-3-menu', 'Memilih Menu yang Menguntungkan', 'Menengah', '6 min',
          'Menu terlaris belum tentu paling menguntungkan. Nilai tiap menu dari dua sisi: seberapa laku dan berapa laba per porsinya.',
          'Laku dan Untung',
          'Seperti pemain tim: ada yang banyak mencetak gol, ada yang banyak membantu; kamu perlu tahu peran masing-masing.',
          'Bagi menu dalam empat kelompok: laku dan untung tinggi (jaga), laku tetapi untung rendah (naikkan harga sedikit atau turunkan biaya), jarang laku tetapi untung tinggi (promosikan), dan jarang laku dan untung rendah (pertimbangkan dihapus). Ilustrasi: menu A terjual 100 porsi dengan laba Rp 5.000 = Rp 500.000; menu B terjual 40 porsi dengan laba Rp 20.000 = Rp 800.000. Menu B lebih menguntungkan walau kurang laku.',
          'Menu x Data', 'Pencatatan penjualan per menu mengubah firasat menjadi keputusan.',
          'Si Terlaris yang Tipis Untungnya (ilustrasi)', 'Pemilik bangga pada menu terlaris, tetapi setelah dihitung labanya per porsi sangat kecil. Ia menyesuaikan resep dan menonjolkan menu yang lebih menguntungkan.',
          'Nilai menu dari kelakuan dan labanya sekaligus.',
          ['Catat penjualan tiap menu selama dua minggu.', 'Hitung laba per porsi.', 'Kelompokkan menu dan tentukan tindakan.'],
          {
            title: 'Dilema Menu Terlaris', context: 'Menu terlarismu hampir tidak memberi laba.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menyesuaikan harga atau biaya menu itu, dan menonjolkan menu yang lebih menguntungkan.', 'Laba total membaik tanpa kehilangan pelanggan.', 'Laku belum tentu untung.'],
              ['Membiarkan karena paling laku.', 'Labamu tetap tipis.', 'Perhatikan laba.'],
              ['Menghapusnya begitu saja.', 'Pelanggan bisa kecewa.', 'Atur, bukan hapus mendadak.'],
            ],
          },
          [
            ['Menu A: 100 porsi x laba 5.000 = ...', ['Rp 50.000', 'Rp 500.000', 'Rp 5.000', 'Rp 105.000'], 1, '100 x 5.000.'],
            ['Menu B: 40 porsi x laba 20.000 = ...', ['Rp 800.000', 'Rp 60.000', 'Rp 400.000', 'Rp 80.000'], 0, '40 x 20.000.'],
          ],
        ),
      ],
    },
    {
      title: 'Bahan, Kebersihan, dan Dapur',
      lessons: [
        lesson(
          'fb-4-bahan', 'Belanja dan Susut Bahan: Mengendalikan yang Terbuang', 'Menengah', '6 min',
          'Bahan segar cepat rusak. Belanja sesuai prakiraan, simpan dengan aturan masuk-lebih-dulu keluar-lebih-dulu, dan catat yang terbuang.',
          'Pembelian dan Susut',
          'Seperti es batu di hari panas: yang tidak terpakai cepat hilang.',
          'Praktik: prakiraan penjualan per hari untuk menentukan belanja; label tanggal dan pakai yang masuk lebih dulu terlebih dahulu; simpan sesuai jenis bahan; catat bahan terbuang beserta penyebabnya. Ilustrasi: belanja bahan segar Rp 5 juta per bulan dengan susut 8% = Rp 400.000 terbuang. Turunkan susut menjadi 4% berarti menghemat Rp 200.000 per bulan. Bandingkan beberapa pemasok dari sisi mutu, ketepatan, dan harga, bukan harga saja.',
          'Bahan x Disiplin', 'Banyak laba kuliner bocor lewat bahan yang kadaluwarsa dan porsi tidak seragam.',
          'Sayur yang Layu di Kulkas (ilustrasi)', 'Pemilik sering belanja berlebih karena takut kehabisan. Setelah mencatat penjualan harian dan belanja secukupnya, sisa bahan turun dan kas lebih longgar.',
          'Belanja sesuai prakiraan dan catat yang terbuang.',
          ['Catat bahan terbuang dan sebabnya selama seminggu.', 'Buat prakiraan penjualan harian.', 'Terapkan aturan masuk-lebih-dulu keluar-lebih-dulu.'],
          {
            title: 'Dilema Belanja Berlebih', context: 'Kamu sering belanja bahan berlebih agar tidak kehabisan, tetapi banyak yang terbuang.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Membuat prakiraan dari data penjualan, belanja secukupnya, dan mencatat bahan terbuang.', 'Susut berkurang dan kas lebih sehat.', 'Data mengurangi tebakan.'],
              ['Terus belanja berlebih.', 'Uang terbuang tiap hari.', 'Berlebih bukan solusi.'],
              ['Belanja sangat sedikit hingga sering kehabisan.', 'Penjualan hilang.', 'Cari keseimbangan.'],
            ],
          },
          [
            ['Susut 8% dari belanja Rp 5 juta adalah...', ['Rp 40.000', 'Rp 400.000', 'Rp 4 juta', 'Rp 8 juta'], 1, '5.000.000 x 0,08.'],
            ['Menurunkan susut dari 8% ke 4% menghemat...', ['Rp 100.000', 'Rp 200.000', 'Rp 400.000', 'Rp 20.000'], 1, '4% x 5.000.000 = 200.000.'],
          ],
        ),
        lesson(
          'fb-5-higiene', 'Kebersihan dan Keamanan Pangan: Dasar yang Tidak Ditawar', 'Pemula', '6 min',
          'Pelanggan mempercayakan kesehatannya padamu. Kebersihan dasar dan penanganan bahan yang benar adalah bagian dari janji usaha.',
          'Kebiasaan Higiene Dasar',
          'Seperti rem pada kendaraan: tidak terlihat saat lancar, tetapi menentukan keselamatan.',
          'Kebiasaan dasar: cuci tangan sebelum dan sesudah menyentuh bahan mentah; pisahkan bahan mentah dan matang, serta talenan dan pisau yang berbeda; masak dan simpan pada suhu yang tepat; jangan memakai bahan yang meragukan; bersihkan permukaan dan peralatan secara berkala; dan sediakan informasi bahan yang berpotensi menimbulkan alergi. Persyaratan izin, pelatihan, label, dan sertifikasi usaha pangan diatur ketentuan yang berlaku dan dapat berubah; tanyakan ke dinas atau instansi terkait di daerahmu. Jalur ini tidak menggantikan arahan resmi.',
          'Higiene x Kepercayaan', 'Satu kasus keracunan dapat menutup usaha dan merugikan pelanggan. Pencegahan jauh lebih murah.',
          'Talenan yang Sama (ilustrasi)', 'Seorang koki memakai talenan yang sama untuk bahan mentah dan matang. Setelah dilatih memisahkannya, risiko pencemaran silang berkurang dan pelanggan lebih tenang.',
          'Bersih, pisahkan mentah dan matang, tanya instansi resmi.',
          ['Buat daftar periksa kebersihan harian.', 'Pisahkan peralatan mentah dan matang.', 'Tanyakan ke dinas setempat soal izin dan standar.'],
          {
            title: 'Dilema Bahan Meragukan', context: 'Sebagian bahan tampak kurang segar, padahal stok menipis dan pesanan ramai.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Tidak memakai bahan yang meragukan dan mencari pengganti atau menyesuaikan menu.', 'Pelanggan terlindungi dan nama baik terjaga.', 'Keamanan lebih penting dari kecepatan.'],
              ['Tetap memakainya agar tidak rugi.', 'Risiko kesehatan pelanggan dan usahamu.', 'Jangan berkompromi soal keamanan.'],
              ['Menyembunyikan masalah dari pelanggan.', 'Menipu dan berbahaya.', 'Transparansi dan keamanan.'],
            ],
          },
          [
            ['Bahan mentah dan matang sebaiknya...', ['Disatukan', 'Dipisahkan', 'Diabaikan', 'Dicampur'], 1, 'Mencegah pencemaran silang.'],
            ['Soal izin dan standar usaha pangan, kamu sebaiknya...', ['Menebak', 'Bertanya ke dinas atau instansi terkait', 'Mengabaikan', 'Meniru tetangga'], 1, 'Aturan dapat berubah.'],
          ],
        ),
        lesson(
          'fb-6-kapasitas', 'Kapasitas dan Alur Dapur: Menangani Jam Sibuk', 'Menengah', '6 min',
          'Pelanggan datang berkelompok di jam tertentu. Ketahui kapasitas dapurmu per jam dan rapikan alurnya agar tidak antre panjang.',
          'Kapasitas dan Jam Sibuk',
          'Seperti jalan tol di jam pulang kantor: kapasitas pintu masuk menentukan antreannya.',
          'Hitung kapasitas: porsi per jam yang mampu dihasilkan stasiun paling lambat. Ilustrasi: 30 porsi per jam selama 4 jam sibuk = 120 porsi. Bila permintaan 160 porsi, ada 40 porsi yang antre atau hilang. Cara menambah kapasitas: persiapan bahan sebelum jam sibuk, pembagian stasiun, menu yang lebih cepat di jam ramai, dan peralatan tambahan bila sepadan. Jangan menjanjikan waktu yang tidak bisa dipenuhi.',
          'Kapasitas x Layanan', 'Pelanggan memaafkan menunggu yang diinformasikan jujur, tetapi tidak memaafkan janji yang meleset.',
          'Antrean yang Mengusir Pelanggan (ilustrasi)', 'Di jam makan siang, antrean panjang membuat pelanggan pergi. Setelah bahan disiapkan sebelumnya dan stasiun dibagi, waktu tunggu menurun.',
          'Cari titik tersempit dan beri estimasi jujur.',
          ['Ukur porsi per jam tiap stasiun.', 'Siapkan bahan sebelum jam sibuk.', 'Beri estimasi waktu yang jujur.'],
          {
            title: 'Dilema Antrean Panjang', context: 'Di jam ramai antrean memanjang dan pelanggan mulai pergi.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mencari titik tersempit, menyiapkan bahan lebih awal, dan memberi estimasi waktu yang jujur.', 'Waktu tunggu turun dan pelanggan lebih sabar.', 'Atasi hambatan utama.'],
              ['Menjanjikan cepat padahal tidak mungkin.', 'Pelanggan kecewa.', 'Janji harus bisa ditepati.'],
              ['Mengabaikan antrean.', 'Penjualan hilang.', 'Antrean mahal.'],
            ],
          },
          [
            ['30 porsi per jam x 4 jam = ...', ['34', '120', '7,5', '240'], 1, '30 x 4.'],
            ['Permintaan 160 dan kapasitas 120 berarti yang tidak terlayani...', ['10', '40', '120', '160'], 1, '160 - 120.'],
          ],
        ),
      ],
    },
    {
      title: 'Pesan Antar dan Konsistensi',
      lessons: [
        lesson(
          'fb-7-antar', 'Pesan Antar: Hitung Biaya Sebenarnya', 'Menengah', '6 min',
          'Penjualan lewat pihak ketiga menambah jangkauan, tetapi ada biaya komisi dan kemasan. Hitung laba bersih per pesanan sebelum bergantung padanya.',
          'Margin Pesan Antar',
          'Seperti menitip jual di toko orang: ramai pembeli, tetapi ada bagian yang diambil toko.',
          'Ilustrasi (angka bukan tarif sebenarnya): harga menu Rp 40.000, komisi 20% = Rp 8.000, sehingga pendapatan bersih Rp 32.000. Bila biaya bahan dan kemasan Rp 14.000, laba kotor Rp 18.000, dibanding Rp 26.000 bila dijual langsung. Sesuaikan: harga khusus pesan antar, menu yang tahan perjalanan, kemasan yang menjaga mutu. Periksa syarat dan komisi terbaru dari penyedia layanan, karena bisa berubah.',
          'Antar x Ketergantungan', 'Terlalu bergantung pada satu platform membuatmu rentan terhadap perubahan aturan dan biaya.',
          'Ramai tetapi Tipis (ilustrasi)', 'Pesanan lewat aplikasi banyak, tetapi setelah dihitung labanya jauh lebih kecil dari penjualan langsung. Pemilik menyesuaikan harga dan menawarkan pemesanan langsung untuk pelanggan setia.',
          'Hitung laba bersih per pesanan dan bangun pelanggan langsung.',
          ['Hitung pendapatan bersih setelah komisi.', 'Sesuaikan harga atau menu untuk pesan antar.', 'Kumpulkan pelanggan setia untuk pesan langsung.'],
          {
            title: 'Dilema Pesanan Ramai Tipis', context: 'Pesanan lewat aplikasi ramai, tetapi labanya per pesanan jauh lebih kecil.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menghitung laba bersih per pesanan, menyesuaikan harga dan menu, serta membangun pesanan langsung.', 'Labamu sehat dan ketergantungan berkurang.', 'Hitung dan seimbangkan.'],
              ['Mengejar jumlah pesanan saja.', 'Ramai tetapi tipis.', 'Volume bukan laba.'],
              ['Keluar dari semua platform tanpa menghitung.', 'Kamu bisa kehilangan jangkauan.', 'Pertimbangkan dengan data.'],
            ],
          },
          [
            ['Harga 40.000, komisi 20%. Pendapatan bersih...', ['Rp 8.000', 'Rp 32.000', 'Rp 20.000', 'Rp 40.000'], 1, '40.000 x 0,8.'],
            ['Dengan biaya 14.000, laba kotor dari pendapatan bersih 32.000 adalah...', ['Rp 18.000', 'Rp 26.000', 'Rp 14.000', 'Rp 8.000'], 0, '32.000 - 14.000.'],
          ],
          'margin',
        ),
        lesson(
          'fb-8-konsisten', 'Konsistensi Rasa dan Kejujuran Informasi', 'Mahir', '7 min',
          'Pelanggan kembali karena rasa yang sama setiap kali. Resep dan porsi standar membuatnya mungkin, dan informasi yang jujur melindungi pelanggan dan usahamu.',
          'Resep Standar dan Informasi Jujur',
          'Seperti lagu yang selalu sama saat diputar ulang: itulah yang membuat orang percaya.',
          'Tulis resep standar: takaran, urutan, waktu, dan foto hasil akhir. Gunakan alat takar dan porsi seragam. Latih setiap orang di dapur dengan resep yang sama. Informasi jujur: sebutkan bahan utama dan potensi alergen, jangan membuat klaim kesehatan yang tidak bisa dibuktikan atau menyebut "halal" atau "tanpa pengawet" tanpa dasar yang sah. Klaim tertentu terkait aturan yang berlaku; tanyakan ke instansi yang berwenang. Tanggapi keluhan rasa dengan sopan, perbaiki, dan catat pelajarannya.',
          'Konsistensi x Kepercayaan', 'Satu pengalaman buruk bisa menghapus puluhan pengalaman baik. Konsistensi menjaga reputasi.',
          'Rasa yang Berubah Tiap Koki (ilustrasi)', 'Rasa menu berbeda tergantung koki yang bertugas, sehingga ulasan bervariasi. Setelah resep standar dan porsi seragam diterapkan, ulasan lebih stabil.',
          'Standarkan resep dan jujur pada informasi.',
          ['Tulis resep standar tiga menu utama.', 'Latih semua koki dengan resep yang sama.', 'Periksa semua klaim pada menu dan iklan.'],
          {
            title: 'Dilema Klaim Menu', context: 'Kamu ingin menulis "100% sehat" dan "tanpa bahan kimia" pada menu agar menarik.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menulis bahan utama dan fakta yang bisa dibuktikan, dan menanyakan ke instansi terkait sebelum membuat klaim khusus.', 'Pelanggan percaya dan kamu terhindar dari masalah.', 'Klaim harus bisa dibuktikan.'],
              ['Menulis klaim besar tanpa dasar.', 'Berisiko menyesatkan dan hukum.', 'Hindari klaim kosong.'],
              ['Menyembunyikan alergen.', 'Membahayakan pelanggan.', 'Informasikan alergen.'],
            ],
          },
          [
            ['Resep standar bertujuan...', ['Menyulitkan koki', 'Rasa konsisten', 'Menaikkan harga', 'Menyembunyikan bahan'], 1, 'Konsistensi.'],
            ['Klaim pada menu sebaiknya...', ['Dibuat sebesar mungkin', 'Bisa dibuktikan', 'Dikarang', 'Meniru pesaing'], 1, 'Jujur dan bisa dibuktikan.'],
          ],
        ),
      ],
    },
  ],
});
