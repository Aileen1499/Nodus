import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum tentang berpikir sistem untuk keputusan usaha. Angka adalah ilustrasi hitung, bukan data nyata.
// Kerangka dikutip dengan penulis dan tahunnya, tanpa klaim afiliasi. Model adalah penyederhanaan realitas;
// bukan nasihat keuangan atau hukum.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Ekonomi']);

export const SYSTEMS_CURRICULUM = buildPath({
  id: 'curriculum-berpikir-sistem',
  topic: 'Berpikir Sistem untuk Bisnis: Melihat Pola, Umpan Balik, dan Efek Lanjutan',
  description:
    'Delapan pelajaran untuk melihat usaha sebagai sistem yang saling terhubung: dari kejadian ke pola dan struktur, lingkar umpan balik, penundaan yang menimbulkan ayunan, efek tingkat dua, titik ungkit, konsekuensi tak terduga dari ukuran dan insentif, model stok dan aliran, dan cara memakainya dengan rendah hati. Dengan hitungan ilustrasi.',
  stages: [
    {
      title: 'Melihat Sistem',
      lessons: [
        lesson(
          'sy-1-pola', 'Dari Kejadian ke Pola ke Struktur: Mengapa Masalah yang Sama Terus Muncul', 'Pemula', '6 min',
          'Menambal kejadian satu per satu tidak menyelesaikan masalah yang berulang. Cari pola di baliknya, lalu struktur yang menghasilkan pola itu.',
          'Gunung Es: Kejadian, Pola, Struktur',
          'Seperti pipa bocor di rumah: mengepel lantai setiap hari adalah menangani kejadian; menemukan dan memperbaiki pipanya adalah menangani strukturnya.',
          'Banyak penulis berpikir sistem menggambarkan tiga lapisan: kejadian (apa yang terjadi hari ini), pola (apa yang berulang dari waktu ke waktu), dan struktur (aturan, alur, insentif, dan hubungan yang menghasilkan pola itu). Bagi pemilik usaha: pesanan terlambat minggu ini adalah kejadian; terlambat setiap akhir bulan adalah pola; penyebabnya mungkin cara pembelian bahan atau jadwal pegawai, yaitu struktur. Pertanyaan yang berguna: sudah berapa kali ini terjadi? apa yang selalu mendahuluinya? siapa dan apa yang mendapat manfaat dari cara kerja sekarang? Berpikir sistem tidak menjamin jawaban benar; ia memperluas pandangan agar kamu menguji lebih banyak penjelasan, bukan hanya yang pertama.',
          'Sistem x Kesabaran', 'Menangani kejadian terasa cepat dan memuaskan. Menangani struktur lebih lambat tetapi mengurangi pekerjaan berulang.',
          'Terlambat Setiap Akhir Bulan (ilustrasi)', 'Pemilik toko sering terlambat mengirim di akhir bulan. Setelah mencatat polanya, ia menemukan pembelian bahan dilakukan serentak setelah gajian sehingga pemasok kewalahan. Dengan membagi jadwal pembelian, keterlambatan berkurang.',
          'Catat pola, lalu cari struktur penyebabnya.',
          ['Catat satu masalah berulang dan kapan saja ia terjadi.', 'Tulis tiga kemungkinan struktur penyebabnya.', 'Pilih satu untuk diuji kecil-kecilan.'],
          {
            title: 'Dilema Masalah yang Berulang', context: 'Pesanan terlambat setiap akhir bulan dan setiap kali kamu mengejarnya dengan lembur.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mencatat polanya dan mencari struktur yang menyebabkannya, lalu menguji perubahan kecil pada struktur itu.', 'Masalah berkurang di sumbernya.', 'Pola menunjukkan struktur di baliknya.'],
              ['Terus lembur setiap akhir bulan.', 'Masalah berulang dan tenaga habis.', 'Menangani kejadian tidak mengubah struktur.'],
              ['Menyalahkan pegawai yang bertugas hari itu.', 'Penyebab sebenarnya tak tersentuh.', 'Struktur sering lebih menentukan daripada individu.'],
            ],
          },
          [
            ['Lapisan "pola" menjawab pertanyaan...', ['Apa yang terjadi hari ini?', 'Apa yang berulang dari waktu ke waktu?', 'Berapa harga?', 'Siapa pelanggan?'], 1, 'Pola adalah kejadian yang berulang.'],
            ['Struktur sistem mencakup...', ['Hanya orangnya', 'Aturan, alur, insentif, dan hubungan', 'Hanya mesin', 'Hanya waktu'], 1, 'Struktur menghasilkan pola.'],
          ],
        ),
        lesson(
          'sy-2-umpanbalik', 'Lingkar Umpan Balik: Yang Menguatkan dan Yang Menyeimbangkan', 'Menengah', '7 min',
          'Sistem bisnis dipenuhi lingkar: ada yang memperbesar (penguat) dan ada yang menstabilkan (penyeimbang). Mengenalinya menjelaskan pertumbuhan, kemacetan, dan keruntuhan.',
          'Umpan Balik Penguat dan Penyeimbang',
          'Penguat seperti bola salju yang menggelinding makin besar; penyeimbang seperti termostat yang menjaga suhu tetap di sekitar angka tertentu.',
          'Lingkar penguat: pelanggan puas merekomendasikan usaha, pelanggan baru bertambah, penghasilan naik, layanan bisa lebih baik, pelanggan lebih puas. Bila tumbuh 5% per bulan, 100 pelanggan menjadi 100 x 1,05 pangkat 12 = sekitar 180 dalam setahun (ilustrasi; pertumbuhan nyata tak sehalus ini). Lingkar penyeimbang: stok rendah mendorong pemesanan, stok naik, pemesanan berhenti, menjaga stok di sekitar target. Penguat bisa bekerja dua arah: ulasan buruk mengurangi pelanggan, pendapatan turun, layanan memburuk, ulasan makin buruk. Pertumbuhan biasanya akhirnya dibatasi lingkar penyeimbang, misalnya kapasitas atau pasar yang jenuh. Pertanyaan berguna: lingkar apa yang sedang bekerja di usahaku, dan bisakah aku menguatkan yang baik serta memutus yang buruk?',
          'Umpan Balik x Pertumbuhan', 'Pertumbuhan cepat sering menabrak batas yang tidak terlihat. Mengenali batas sebelum menabraknya menghemat banyak tenaga.',
          'Ulasan yang Memicu Spiral (ilustrasi)', 'Karena pelanggan bertambah, kualitas layanan turun, ulasan buruk muncul, dan pelanggan baru berkurang. Pemilik memperlambat promosi, menambah kapasitas layanan, lalu melanjutkan pertumbuhan.',
          'Kenali lingkar penguat dan penyeimbang di usahamu.',
          ['Gambar satu lingkar penguat yang baik di usahamu.', 'Gambar satu lingkar yang merugikan dan titik untuk memutusnya.', 'Tulis batas yang akan membatasi pertumbuhan.'],
          {
            title: 'Dilema Pertumbuhan Cepat', context: 'Promosi menarik banyak pelanggan, tetapi tim mulai kewalahan dan keluhan naik.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Memperlambat promosi sementara, menambah kapasitas layanan, dan memantau keluhan, agar lingkar penguat yang buruk tidak berputar.', 'Pertumbuhan tetap sehat dan reputasi terjaga.', 'Mengenali lingkar mencegah spiral turun.'],
              ['Menambah promosi karena penjualan naik.', 'Keluhan berlipat dan reputasi rusak.', 'Pertumbuhan tanpa kapasitas memicu spiral.'],
              ['Mengabaikan keluhan.', 'Pelanggan pergi.', 'Keluhan adalah sinyal lingkar.'],
            ],
          },
          [
            ['100 pelanggan tumbuh 5% per bulan selama 12 bulan menjadi sekitar...', ['105', '160', '180', '200'], 2, '100 x 1,05^12 = sekitar 180.'],
            ['Lingkar penyeimbang cenderung...', ['Memperbesar tanpa batas', 'Menjaga sekitar suatu target', 'Menghapus pelanggan', 'Menggandakan biaya'], 1, 'Seperti termostat.'],
          ],
        ),
        lesson(
          'sy-3-penundaan', 'Penundaan dan Ayunan: Mengapa Stok Berlebih dan Kekurangan Bergantian', 'Menengah', '7 min',
          'Bila ada jeda antara tindakan dan hasilnya, kita cenderung bereaksi berlebihan. Hasilnya ayunan: kelebihan lalu kekurangan, naik lalu turun.',
          'Penundaan dan Efek Cambuk',
          'Seperti memutar keran pancuran yang air panasnya datang terlambat: kamu memutar terlalu panas, lalu terlalu dingin, lalu terlalu panas.',
          'Penundaan membuat kita menilai tindakan terlalu cepat. Pada rantai pasok, kenaikan kecil permintaan konsumen bisa diperbesar tiap tahap karena masing-masing menambah penyangga; fenomena ini dikenal sebagai efek cambuk (bullwhip effect), dan permainan distribusi bir (Sterman, 1989) sering dipakai untuk memeragakannya. Contoh ilustrasi: permintaan konsumen naik dari 100 ke 110 per minggu; pengecer memesan 130 untuk berjaga; distributor melihat pesanan 130 dan memesan 170 ke pabrik. Kenaikan 10% di ujung menjadi 70% di hulu. Sebaliknya saat permintaan kembali normal, tumpukan stok muncul. Cara meredam: berbagi data permintaan sebenarnya, memesan dalam jumlah kecil dan sering bila memungkinkan, memperpendek jeda, dan tidak bereaksi berlebihan pada satu data. Angka dalam contoh hanya ilustrasi.',
          'Penundaan x Kesabaran', 'Bereaksi berlebihan terhadap satu data mudah dan menyenangkan. Menunggu pola lebih membosankan, tetapi menghemat modal yang tertahan di stok.',
          'Stok Menumpuk Setelah Lonjakan (ilustrasi)', 'Setelah satu minggu pesanan melonjak, pemilik memesan stok besar. Lonjakan itu ternyata musiman dan stok menumpuk. Kini ia memesan bertahap berdasarkan rata-rata beberapa minggu.',
          'Jangan bereaksi berlebihan pada satu data; kenali jeda.',
          ['Catat satu keputusan yang hasilnya datang terlambat.', 'Gunakan rata-rata beberapa periode, bukan satu data.', 'Pesan dalam jumlah kecil dan sering bila memungkinkan.'],
          {
            title: 'Dilema Lonjakan Pesanan', context: 'Pesanan minggu ini melonjak 30% dan kamu tergoda memesan stok besar.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memeriksa apakah lonjakan itu berulang (musim, promo) dan memesan bertahap berdasarkan rata-rata beberapa periode.', 'Stok sesuai kebutuhan nyata dan modal tidak tertahan.', 'Satu data bukan pola.'],
              ['Memesan stok besar sekaligus.', 'Stok bisa menumpuk bila lonjakan sesaat.', 'Reaksi berlebihan menimbulkan ayunan.'],
              ['Tidak menambah stok sama sekali.', 'Kamu bisa kehabisan barang.', 'Abaikan data juga berisiko.'],
            ],
          },
          [
            ['Efek cambuk (bullwhip) adalah...', ['Penurunan harga', 'Pembesaran fluktuasi permintaan di sepanjang rantai pasok', 'Kenaikan upah', 'Penurunan biaya'], 1, 'Perubahan kecil diperbesar tiap tahap.'],
            ['Cara meredam ayunan antara lain...', ['Bereaksi cepat pada satu data', 'Memakai rata-rata beberapa periode', 'Memperlama jeda', 'Menyembunyikan data'], 1, 'Mengurangi reaksi berlebihan.'],
          ],
        ),
      ],
    },
    {
      title: 'Memengaruhi Sistem',
      lessons: [
        lesson(
          'sy-4-tingkat2', 'Efek Tingkat Dua: "Lalu Apa Setelah Itu?"', 'Menengah', '7 min',
          'Setiap keputusan punya efek langsung dan efek lanjutan. Biasakan bertanya "lalu apa?" dua atau tiga kali sebelum memutuskan.',
          'Berpikir Tingkat Kedua',
          'Seperti menendang bola ke dinding: kamu tahu bola memantul, pertanyaannya ke mana dan siapa yang tertabrak.',
          'Efek tingkat pertama biasanya jelas dan cepat. Efek tingkat kedua dan seterusnya sering tersembunyi dan bertentangan. Contoh ilustrasi: harga Rp 100, biaya Rp 60, laba per unit Rp 40. Diskon 20% membuat harga Rp 80 dan laba per unit Rp 20, jadi untuk mempertahankan laba total volume harus naik dua kali lipat (40 / 20 = 2). Efek lanjutan: pelanggan mulai menunggu diskon, patokan harga mereka turun, dan kembali ke harga normal terasa mahal. Latihan: tulis keputusan, lalu tanyakan lalu apa untuk pelanggan, pegawai, pesaing, pemasok, dan dirimu sendiri dalam tiga bulan dan setahun. Ini membantu menemukan risiko dan peluang, tetapi tidak menghasilkan kepastian; sebagian efek tidak bisa diprediksi, sehingga uji kecil tetap penting. Lihat juga jalur Pengambilan Keputusan.',
          'Tingkat Dua x Kesabaran', 'Keputusan yang menyenangkan hari ini bisa merugikan nanti. Bertanya lalu apa melatih pandangan jangka panjang.',
          'Diskon yang Mengubah Kebiasaan (ilustrasi)', 'Pemilik rutin memberi diskon besar di akhir bulan. Pelanggan belajar menunggu akhir bulan dan penjualan di awal bulan turun. Ia mengganti diskon dengan hadiah bagi pelanggan setia dan penjualan lebih rata.',
          'Tanyakan "lalu apa?" untuk setiap pihak yang terdampak.',
          ['Pilih satu keputusan dan tulis tiga lapis "lalu apa".', 'Pertimbangkan efeknya pada pelanggan, pegawai, dan pesaing.', 'Rancang uji kecil untuk efek yang paling tak pasti.'],
          {
            title: 'Dilema Diskon Besar', context: 'Kamu tergoda memberi diskon 20% untuk menaikkan penjualan cepat.',
            dilemma: 'Apa yang kamu pertimbangkan?',
            choices: [
              ['Menghitung volume yang dibutuhkan untuk mempertahankan laba dan menimbang efek lanjutan pada kebiasaan pelanggan sebelum memutuskan, lalu menguji skala kecil.', 'Kamu memutuskan dengan gambaran penuh.', 'Efek tingkat dua penting untuk laba jangka panjang.'],
              ['Memberi diskon karena penjualan naik cepat.', 'Laba per unit turun dan pelanggan menunggu diskon.', 'Efek jangka pendek menutupi efek lanjutan.'],
              ['Menolak semua diskon selamanya.', 'Kamu bisa melewatkan promosi yang wajar.', 'Pertimbangkan, bukan tolak mutlak.'],
            ],
          },
          [
            ['Diskon 20% dari harga Rp 100 (biaya Rp 60) membuat laba per unit...', ['Rp 40', 'Rp 20', 'Rp 10', 'Rp 0'], 1, '80 - 60 = 20.'],
            ['Untuk mempertahankan laba total volume harus naik...', ['1,5 kali', '2 kali', '3 kali', 'Tidak perlu'], 1, '40 / 20 = 2.'],
          ],
        ),
        lesson(
          'sy-5-ungkit', 'Titik Ungkit: Perubahan Kecil di Tempat yang Tepat', 'Mahir', '7 min',
          'Tidak semua perubahan setara. Titik ungkit adalah tempat di mana usaha kecil menghasilkan dampak besar, dan sering tidak berada di tempat yang paling kentara.',
          'Titik Ungkit dalam Sistem',
          'Seperti mengungkit batu besar dengan tuas: tenaga kecil bisa menggerakkannya bila tumpuan dan arahnya tepat.',
          'Donella Meadows (1999, "Leverage Points: Places to Intervene in a System") menyusun daftar tempat intervensi dalam sistem, dari yang berdampak kecil (mengubah angka atau parameter) sampai yang lebih besar (mengubah aliran informasi, aturan, insentif, dan tujuan sistem). Gagasan praktisnya bagi usaha kecil: mengubah parameter (misalnya menaikkan harga 3%) mudah tetapi dampaknya sering terbatas; mengubah aliran informasi (misalnya pegawai melihat keluhan pelanggan langsung), aturan (misalnya wewenang menyelesaikan keluhan di tempat), atau tujuan (misalnya dari "banyak terjual" menjadi "pelanggan yang kembali") sering berdampak lebih besar. Tidak ada jaminan; titik ungkit perlu diuji. Gunakan pertanyaan: apa satu perubahan kecil pada informasi, aturan, atau tujuan yang akan mengubah perilaku banyak orang sekaligus?',
          'Ungkit x Kerendahan Hati', 'Titik ungkit sering berlawanan dengan intuisi dan bisa memperburuk keadaan bila salah. Uji kecil dan amati sebelum memperluas.',
          'Wewenang di Tempat (ilustrasi)', 'Keluhan pelanggan selalu menunggu keputusan pemilik. Ia memberi pegawai wewenang mengganti barang hingga nilai tertentu. Keluhan selesai lebih cepat dan pemilik punya waktu untuk hal lain.',
          'Cari perubahan kecil pada informasi, aturan, atau tujuan.',
          ['Daftar tiga parameter yang sering kamu ubah.', 'Tulis satu perubahan pada informasi, aturan, atau tujuan sebagai alternatif.', 'Uji selama dua minggu dan amati.'],
          {
            title: 'Dilema Perubahan Besar', context: 'Keluhan terus menumpuk dan kamu ingin menambah staf layanan sekaligus.',
            dilemma: 'Apa langkah pertamamu?',
            choices: [
              ['Mencari perubahan kecil pada aturan atau informasi (misalnya wewenang pegawai menyelesaikan keluhan di tempat), lalu mengujinya sebelum menambah staf.', 'Kamu menguji titik ungkit dengan biaya rendah.', 'Perubahan aturan atau informasi sering berdampak besar.'],
              ['Menambah banyak staf tanpa mengubah alur.', 'Biaya naik, penyebab tetap.', 'Menambah sumber daya tidak mengubah struktur.'],
              ['Menunggu keluhan berkurang sendiri.', 'Masalah bertahan.', 'Tanpa perubahan, pola berlanjut.'],
            ],
          },
          [
            ['Titik ungkit adalah...', ['Perubahan paling mahal', 'Tempat usaha kecil berdampak besar', 'Pengurangan staf', 'Kenaikan harga'], 1, 'Dampak besar dengan usaha kecil.'],
            ['Mengubah aturan atau aliran informasi sering...', ['Kurang berdampak daripada mengubah angka kecil', 'Lebih berdampak daripada mengubah parameter', 'Tidak berpengaruh', 'Tidak boleh'], 1, 'Perubahan struktural lebih kuat.'],
          ],
        ),
        lesson(
          'sy-6-insentif', 'Ukuran dan Insentif: Ketika Target Mengubah Perilaku', 'Menengah', '7 min',
          'Orang menyesuaikan perilaku dengan apa yang diukur dan diberi imbalan. Bila ukurannya salah, sistem menghasilkan hasil yang tidak kamu inginkan, walau semua orang "mengikuti aturan".',
          'Hukum Goodhart dan Desain Insentif',
          'Seperti memberi bonus per jumlah pesan yang dibalas: staf membalas cepat dan singkat, tetapi masalah pelanggan tidak selesai.',
          'Hukum Goodhart (dirumuskan ulang oleh Marilyn Strathern, 1997) secara populer berbunyi: ketika suatu ukuran dijadikan target, ia berhenti menjadi ukuran yang baik. Contoh: bonus per jumlah panggilan yang diselesaikan mendorong panggilan singkat yang tidak menyelesaikan masalah; target penjualan bulanan mendorong potongan harga di akhir bulan. Cara merancang lebih baik: gunakan beberapa ukuran yang saling mengimbangi (kecepatan dan kepuasan, volume dan mutu), kaitkan insentif pada hasil yang kamu inginkan, uji dampak pada perilaku sebelum menerapkan, dan tinjau berkala. Libatkan orang yang bekerja dalam merancangnya, dan jelaskan alasannya. Insentif juga menyangkut pengaturan upah dan hubungan kerja yang tunduk pada peraturan ketenagakerjaan; konsultasikan hal itu dengan pihak kompeten. Jalur ini tidak membahasnya.',
          'Insentif x Perilaku', 'Orang rata-rata rasional terhadap insentif yang ada. Kalau perilakunya aneh, periksa insentifnya sebelum menyalahkan orangnya.',
          'Bonus yang Membuat Mutu Turun (ilustrasi)', 'Pemilik memberi bonus per jumlah pesanan yang dikemas. Kecepatan naik, tetapi kesalahan kirim ikut naik. Ia menambahkan ukuran tingkat kesalahan, dan bonus dihitung dari keduanya.',
          'Imbangi ukuran dan uji dampaknya pada perilaku.',
          ['Tulis satu ukuran yang dipakai timmu dan perilaku yang didorongnya.', 'Cari ukuran pengimbang.', 'Tanyakan ke tim bagaimana mereka bisa "mengakali" ukuran itu.'],
          {
            title: 'Dilema Target Penjualan', context: 'Kamu menetapkan target penjualan bulanan dan melihat staf memberi diskon besar di akhir bulan.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menambah ukuran pengimbang seperti laba per penjualan dan pelanggan yang kembali, serta membahas alasannya dengan tim.', 'Perilaku condong ke hasil yang kamu inginkan.', 'Ukuran yang seimbang mengurangi pengakalan.'],
              ['Menaikkan target agar mereka lebih keras.', 'Diskon makin besar.', 'Tekanan pada ukuran yang salah memperburuk.'],
              ['Menyalahkan staf.', 'Insentifnya tetap sama.', 'Periksa insentif sebelum menyalahkan orang.'],
            ],
          },
          [
            ['Hukum Goodhart populer berbunyi...', ['Ukuran yang dijadikan target berhenti menjadi ukuran yang baik', 'Semua target baik', 'Insentif tidak berpengaruh', 'Ukuran harus tunggal'], 0, 'Target mengubah perilaku sehingga ukuran menyimpang.'],
            ['Cara mengurangi pengakalan ukuran adalah...', ['Satu ukuran saja', 'Beberapa ukuran yang saling mengimbangi', 'Menghapus ukuran', 'Menyembunyikan ukuran'], 1, 'Pengimbang menjaga keseimbangan.'],
          ],
        ),
      ],
    },
    {
      title: 'Model dan Kerendahan Hati',
      lessons: [
        lesson(
          'sy-7-stok', 'Stok dan Aliran: Memodelkan Kas dan Pelanggan Seperti Bak Mandi', 'Menengah', '7 min',
          'Banyak hal di usaha adalah stok (kas, stok barang, pelanggan) yang naik karena aliran masuk dan turun karena aliran keluar. Memikirkannya seperti bak mandi mempermudah perkiraan.',
          'Model Stok dan Aliran',
          'Seperti bak mandi: tinggi air ditentukan oleh air yang masuk dari keran dan air yang keluar lewat lubang.',
          'Stok adalah jumlah pada satu saat; aliran adalah perubahannya per periode. Contoh ilustrasi kas: kas awal Rp 50 juta, masuk Rp 30 juta per bulan, keluar Rp 35 juta per bulan. Aliran bersih negatif Rp 5 juta per bulan, jadi kas habis sekitar 50 / 5 = 10 bulan jika pola tetap (lihat Runway di jalur Pendanaan). Contoh pelanggan: 1.000 pelanggan, 60 baru per bulan, 8% pergi per bulan. Yang pergi 80 per bulan, jadi bersih turun 20. Titik keseimbangan: jumlah pelanggan di mana yang masuk sama dengan yang keluar = 60 / 0,08 = 750. Bila tingkat pergi turun menjadi 6%, keseimbangan = 60 / 0,06 = 1.000. Pelajaran: menurunkan tingkat kepergian sering sama kuatnya dengan menambah pelanggan baru. Model ini sederhana dan mengasumsikan tingkat tetap; kenyataannya berubah-ubah, jadi gunakan untuk gambaran arah.',
          'Stok x Waktu', 'Stok berubah lambat sedangkan aliran cepat. Banyak kejutan datang dari stok yang terlihat aman sampai tiba-tiba habis.',
          'Pelanggan yang Bocor (ilustrasi)', 'Pemilik terus menambah iklan, tetapi jumlah pelanggan stagnan. Setelah menghitung, ia menyadari tingkat kepergian 8% per bulan menahan jumlah di sekitar 750. Ia memperbaiki layanan purna jual dan menurunkan kepergian.',
          'Hitung aliran masuk dan keluar untuk setiap stok penting.',
          ['Tulis aliran masuk dan keluar untuk kas dan pelanggan.', 'Hitung titik keseimbangan pelanggan.', 'Tulis satu cara menurunkan aliran keluar.'],
          {
            title: 'Dilema Pelanggan Stagnan', context: 'Kamu terus menambah iklan, tetapi jumlah pelanggan aktif tidak naik.',
            dilemma: 'Apa yang kamu periksa?',
            choices: [
              ['Menghitung aliran masuk dan keluar, terutama tingkat kepergian, lalu memperbaiki penyebab pelanggan pergi.', 'Kamu menutup kebocoran, bukan hanya menambah air.', 'Menurunkan kepergian bisa sekuat menambah pelanggan.'],
              ['Menambah iklan lagi tanpa melihat kepergian.', 'Biaya naik dengan hasil sedikit.', 'Bak bocor tidak penuh.'],
              ['Menganggap pasar sudah jenuh.', 'Kamu mungkin melewatkan penyebab nyata.', 'Periksa aliran keluar dulu.'],
            ],
          },
          [
            ['Kas Rp 50 juta dengan aliran bersih -Rp 5 juta per bulan habis sekitar...', ['5 bulan', '10 bulan', '15 bulan', '20 bulan'], 1, '50 / 5 = 10 bulan.'],
            ['Keseimbangan pelanggan dengan 60 baru dan kepergian 8% = ...', ['600', '750', '1.000', '1.250'], 1, '60 / 0,08 = 750.'],
          ],
          'cashflow',
        ),
        lesson(
          'sy-8-rendah', 'Memakai Berpikir Sistem dengan Rendah Hati: Peta, Uji, dan Batas', 'Mahir', '7 min',
          'Peta sebab-akibat membantu berpikir, tetapi ia penyederhanaan. Tentukan batas, tulis asumsi, uji kecil, dan siap merevisi bila kenyataan berbeda.',
          'Model sebagai Alat Berpikir',
          'Seperti peta kota yang menolong menemukan jalan, tetapi tidak menunjukkan lubang di jalan hari ini.',
          'Statistikawan George Box menyatakan (dalam berbagai tulisannya, sekitar 1976 dan 1987) bahwa semua model salah tetapi sebagian berguna. Cara memakainya: (1) tentukan batas: bagian usaha mana yang dibahas; (2) gambar peta sebab-akibat sederhana dengan panah dan tandai penguat atau penyeimbang; (3) tulis asumsi dan data yang mendukung tiap panah; (4) cari tempat ada penundaan; (5) pilih satu perubahan kecil, prediksi dampaknya, uji dalam waktu singkat, dan bandingkan dengan prediksi; (6) revisi peta. Waspadai peta yang terlalu rumit atau terlalu yakin, dan jangan menggunakan peta untuk membenarkan keputusan yang sudah kamu inginkan. Libatkan orang yang bekerja di lapangan karena mereka sering melihat panah yang tidak kamu lihat. Kaitkan dengan jalur Pengambilan Keputusan dan Manajemen Risiko.',
          'Model x Kejujuran', 'Peta yang bagus mengundang koreksi. Bila peta tidak pernah salah, kemungkinan ia tidak diuji.',
          'Peta yang Diperbaiki Pegawai (ilustrasi)', 'Pemilik menggambar peta penyebab keterlambatan dan memperlihatkannya kepada pegawai. Mereka menambahkan satu penyebab yang tidak ia ketahui: pemasok sering mengirim sore hari. Dengan itu, ia mengubah jadwal penerimaan bahan.',
          'Gambar peta, tulis asumsi, uji kecil, revisi.',
          ['Gambar peta sebab-akibat satu masalahmu.', 'Minta dua orang di lapangan menambah atau mengoreksi.', 'Pilih satu perubahan kecil dan tulis prediksimu.'],
          {
            title: 'Dilema Peta yang Terlalu Yakin', context: 'Kamu membuat peta rinci dan yakin penyebab masalah adalah satu hal, dan ingin langsung mengubah seluruh proses.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menulis prediksi, mengujinya dengan perubahan kecil, meminta koreksi dari orang di lapangan, dan siap merevisi peta.', 'Kamu belajar dengan risiko kecil.', 'Peta adalah alat berpikir yang perlu diuji.'],
              ['Mengubah seluruh proses sekaligus karena yakin.', 'Bila salah, biayanya besar.', 'Keyakinan bukan bukti.'],
              ['Menolak membuat peta karena selalu tidak sempurna.', 'Kamu kehilangan alat bantu.', 'Peta yang tidak sempurna tetap berguna.'],
            ],
          },
          [
            ['"Semua model salah, sebagian berguna" mengingatkan bahwa...', ['Model tidak berguna', 'Model adalah penyederhanaan yang perlu diuji', 'Model selalu benar', 'Model harus rumit'], 1, 'Gunakan model dengan rendah hati.'],
            ['Setelah membuat peta sebab-akibat, langkah baiknya adalah...', ['Menganggapnya final', 'Menguji dengan perubahan kecil dan merevisi', 'Menyembunyikannya', 'Mengubah semua sekaligus'], 1, 'Uji dan revisi.'],
          ],
        ),
      ],
    },
  ],
});
