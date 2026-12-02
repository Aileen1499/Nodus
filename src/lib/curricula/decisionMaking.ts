import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum tentang berpikir kritis dan pengambilan keputusan usaha. Angka (biaya, peluang, skor, bobot)
// adalah ilustrasi hitung, bukan data nyata. Kerangka dikutip dengan penulis dan tahunnya, tanpa klaim afiliasi;
// peluang dalam contoh adalah tebakan terinformasi, bukan fakta. Bukan nasihat keuangan, hukum, atau investasi;
// keputusan besar yang bisa mengancam kelangsungan usaha sebaiknya dibicarakan dengan penasihat yang kompeten.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Psikologi']);

export const DECISION_CURRICULUM = buildPath({
  id: 'curriculum-keputusan-bisnis',
  topic: 'Berpikir Kritis dan Pengambilan Keputusan Usaha',
  description:
    'Delapan pelajaran agar keputusan usahamu lebih jernih: merumuskan masalah yang benar, biaya peluang dan biaya tenggelam, keputusan yang bisa dan tidak bisa dibalik, nilai harapan, laju dasar, matriks berbobot, keputusan bersama, dan catatan keputusan untuk belajar dari hasil. Dengan hitungan ilustrasi yang bisa kamu ulang sendiri.',
  stages: [
    {
      title: 'Merumuskan dan Membingkai',
      lessons: [
        lesson(
          'dt-1-rumusan', 'Rumuskan Masalah yang Benar Sebelum Mencari Jawaban', 'Pemula', '6 min',
          'Keputusan yang buruk sering berawal dari pertanyaan yang keliru. Pisahkan gejala dari penyebab, lalu tulis keputusan, tujuan, dan batasannya dengan jelas.',
          'Gejala, Penyebab, Tujuan',
          'Seperti dokter yang tidak langsung memberi obat penurun panas tanpa mencari tahu mengapa demamnya muncul: yang diobati harus sebabnya, bukan hanya tandanya.',
          'Langkah praktis: (1) tulis masalah sebagai pertanyaan keputusan, misalnya "Apakah kita perlu menambah karyawan?"; (2) tanyakan "mengapa" berulang untuk menelusuri penyebab; teknik "lima mengapa" dikaitkan dengan Taiichi Ohno dari Toyota, dan jumlah lima hanyalah patokan, bukan aturan; (3) tulis tujuan yang bisa diukur dan batasan seperti anggaran serta waktu; (4) tulis minimal tiga pilihan, termasuk "tidak melakukan apa-apa". Waspadai pilihan yang hanya dua (ya atau tidak): sering ada pilihan ketiga yang lebih baik. Ini kerangka berpikir praktis, bukan jaminan hasil.',
          'Berpikir x Kebiasaan', 'Otak suka melompat ke solusi yang pertama terlintas. Menulis rumusan masalah memperlambat lompatan itu sehingga kamu sempat memeriksa apakah yang diselesaikan memang masalahnya.',
          'Penjualan Turun, Iklan Ditambah (ilustrasi)', 'Sebuah kedai melihat penjualan turun dan langsung menambah anggaran iklan. Setelah bertanya "mengapa" beberapa kali, ternyata pelanggan lama pergi karena antrean terlalu panjang pada jam makan siang. Memperbaiki alur antrean lebih tepat daripada menambah iklan.',
          'Tulis dulu pertanyaan keputusannya, baru cari jawaban.',
          ['Tulis satu keputusan yang sedang kamu hadapi sebagai pertanyaan.', 'Tanyakan "mengapa" sampai ketemu penyebab yang bisa kamu tindak.', 'Tulis tiga pilihan, termasuk tidak melakukan apa-apa.'],
          {
            title: 'Dilema Solusi Pertama', context: 'Penjualan bulan ini turun dan seorang teman menyarankan segera menurunkan harga.',
            dilemma: 'Apa langkah pertamamu?',
            choices: [
              ['Menelusuri dulu penyebab penurunan dengan data dan pertanyaan mengapa, lalu membandingkan beberapa pilihan.', 'Kamu menyelesaikan sebab yang sebenarnya.', 'Perumusan yang benar mencegah biaya solusi yang salah sasaran.'],
              ['Langsung menurunkan harga karena itu cepat.', 'Margin menyusut dan penyebab asli tetap ada.', 'Solusi pertama belum tentu menjawab masalahnya.'],
              ['Menunggu tanpa berbuat apa pun sampai membaik sendiri.', 'Masalah bisa membesar.', 'Tidak bertindak juga sebuah pilihan, tetapi perlu dipilih dengan sadar.'],
            ],
          },
          [
            ['Teknik "lima mengapa" digunakan untuk...', ['Menambah anggaran', 'Menelusuri penyebab di balik gejala', 'Mempercepat rapat', 'Menentukan harga'], 1, 'Pertanyaan mengapa berulang membantu menemukan akar masalah.'],
            ['Sebaiknya jumlah pilihan yang ditulis...', ['Hanya satu', 'Hanya ya atau tidak', 'Minimal tiga, termasuk tidak berbuat apa-apa', 'Sebanyak mungkin tanpa batas'], 2, 'Beberapa pilihan membuka kemungkinan yang lebih baik.'],
          ],
        ),
        lesson(
          'dt-2-peluang', 'Biaya Peluang dan Biaya Tenggelam: Lihat ke Depan, Bukan ke Belakang', 'Menengah', '7 min',
          'Setiap pilihan menutup pilihan lain. Pertimbangkan apa yang dikorbankan, dan jangan biarkan uang yang sudah hilang menentukan langkah berikutnya.',
          'Biaya Peluang dan Biaya Tenggelam',
          'Seperti menonton film yang membosankan hanya karena tiketnya sudah dibeli: tiket tidak kembali apa pun yang kamu pilih, tetapi dua jam berikutnya masih bisa dipakai lebih baik.',
          'Biaya peluang adalah nilai pilihan terbaik berikutnya yang kamu lepaskan. Biaya tenggelam (sunk cost) adalah biaya yang sudah keluar dan tidak bisa kembali apa pun keputusanmu, sehingga tidak boleh dihitung dalam membandingkan pilihan ke depan. Hanya biaya dan manfaat masa depan yang berbeda antarpilihan yang relevan. Penelitian perilaku (misalnya Arkes dan Blumer, 1985) menunjukkan orang cenderung melanjutkan proyek yang sudah banyak dikeluarkan biayanya; ini disebut sunk cost fallacy. Catatan: pertimbangan nonuang seperti reputasi atau komitmen kepada orang lain tetap boleh dihitung, selama itu manfaat atau biaya ke depan.',
          'Keputusan x Psikologi', 'Rasa rugi atas yang sudah dikeluarkan terasa nyata. Menanyakan "kalau hari ini aku mulai dari nol, apakah aku tetap memilih ini?" membantu memisahkan rasa itu dari perhitungan.',
          'Renovasi yang Sudah Terlanjur (ilustrasi)', 'Pemilik kedai sudah menghabiskan Rp 30 juta untuk renovasi dan butuh Rp 20 juta lagi dengan manfaat sekitar Rp 25 juta (selisih +5 juta). Alternatifnya memakai Rp 20 juta untuk promosi dan peralatan baru dengan manfaat sekitar Rp 28 juta (selisih +8 juta). Rp 30 juta yang lalu tidak ikut dihitung; alternatif lebih baik 3 juta, dengan catatan angka manfaat hanya perkiraan.',
          'Bandingkan hanya biaya dan manfaat ke depan.',
          ['Tulis satu proyek yang sudah lama kamu pertahankan karena "sayang".', 'Hitung biaya tambahan dan manfaat ke depan saja.', 'Tanyakan: jika mulai dari nol hari ini, apakah aku tetap memilihnya?'],
          {
            title: 'Dilema Proyek yang Setengah Jalan', context: 'Kamu sudah mengeluarkan Rp 30 juta untuk sebuah proyek. Perkiraan baru: perlu Rp 20 juta lagi, manfaatnya Rp 15 juta.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menghentikan atau mengubah proyek, karena manfaat ke depan (15 juta) lebih kecil daripada biaya tambahan (20 juta), dan 30 juta tidak ikut dihitung.', 'Kamu menghentikan kerugian tambahan 5 juta dan dana bisa dipakai lebih baik.', 'Hanya masa depan yang membedakan pilihan.'],
              ['Melanjutkan agar 30 juta yang sudah keluar tidak sia-sia.', 'Kamu menambah kerugian sekitar 5 juta.', 'Uang yang sudah keluar hilang apa pun pilihannya.'],
              ['Menyembunyikan angka baru agar tim tidak khawatir.', 'Keputusan diambil tanpa informasi jujur.', 'Transparansi diperlukan untuk memutuskan dengan baik.'],
            ],
          },
          [
            ['Biaya tenggelam adalah biaya yang...', ['Masih bisa kembali', 'Sudah keluar dan tidak berubah oleh keputusan baru', 'Belum dikeluarkan', 'Selalu kecil'], 1, 'Karena tidak berubah, ia tidak relevan untuk membandingkan pilihan ke depan.'],
            ['Biaya peluang adalah...', ['Biaya administrasi', 'Nilai pilihan terbaik lain yang dilepaskan', 'Pajak', 'Harga beli'], 1, 'Setiap pilihan mengorbankan pilihan lain.'],
          ],
        ),
        lesson(
          'dt-3-balik', 'Pintu Satu Arah atau Dua Arah: Seberapa Mudah Keputusan Ini Dibalik?', 'Menengah', '6 min',
          'Keputusan yang mudah dibalik boleh diambil cepat dan dicoba kecil-kecilan. Keputusan yang sulit dibalik pantas diperlambat dan diperiksa lebih dalam.',
          'Reversibilitas',
          'Mencoba sepatu di toko berbeda dengan membeli rumah: yang pertama bisa ditukar, yang kedua mengikatmu bertahun-tahun.',
          'Jeff Bezos membedakan keputusan "satu arah" (sulit atau mustahil dibalik, perlu pertimbangan hati-hati) dari "dua arah" (bisa dibalik bila salah, boleh diambil cepat) dalam surat tahunannya untuk pemegang saham Amazon. Untuk usaha kecil: mengganti desain kemasan atau mencoba harga selama dua minggu umumnya bisa dibalik; menandatangani kontrak sewa lima tahun, membeli mesin besar, atau mengambil utang berjaminan jauh lebih sulit dibalik. Untuk keputusan dua arah, jalankan uji kecil dengan batas waktu dan ukuran keberhasilan. Untuk satu arah, kumpulkan informasi lebih banyak, bandingkan pilihan, dan bila perlu konsultasikan. Catatan: banyak keputusan tidak sepenuhnya salah satunya; nilai ini sebagai spektrum.',
          'Keputusan x Kecepatan', 'Menganggap semua keputusan sama beratnya membuat kita lambat di hal kecil dan ceroboh di hal besar. Menilai reversibilitas membagi tenaga berpikir dengan lebih adil.',
          'Uji Menu Sebelum Sewa Tempat (ilustrasi)', 'Seorang pemilik ingin membuka kedai kedua. Sebelum menandatangani sewa tiga tahun (sulit dibalik), ia membuka lapak uji dua bulan di lokasi itu (mudah dibalik) untuk melihat arus pembeli. Keputusan besar menjadi lebih terinformasi dengan biaya kecil.',
          'Uji kecil dulu bila keputusan bisa dibalik, perlambat bila tidak.',
          ['Daftar tiga keputusan yang sedang kamu tunda dan nilai seberapa mudah dibalik.', 'Untuk yang mudah dibalik, rancang uji kecil dengan batas waktu.', 'Untuk yang sulit dibalik, tulis informasi tambahan yang kamu perlukan.'],
          {
            title: 'Dilema Kontrak Panjang', context: 'Pemilik gedung menawarkan sewa lima tahun dengan diskon bila kamu menandatangani minggu ini.',
            dilemma: 'Bagaimana kamu menyikapi tekanan waktu itu?',
            choices: [
              ['Menganggapnya keputusan sulit dibalik, meminta waktu atau opsi uji dulu, dan memeriksa angka serta klausul sebelum menandatangani.', 'Kamu terhindar dari terikat tanpa persiapan.', 'Keputusan sulit dibalik pantas diperlambat; kontrak mengikat sebaiknya ditinjau penasihat hukum.'],
              ['Menandatangani segera agar tidak kehilangan diskon.', 'Kamu mungkin terikat dengan syarat yang belum dipahami.', 'Tekanan waktu sering dipakai untuk mempercepat keputusan yang sulit dibalik.'],
              ['Menolak semua kontrak panjang tanpa pertimbangan.', 'Kamu bisa melewatkan peluang bagus.', 'Penolakan mutlak sama kakunya dengan penerimaan mutlak.'],
            ],
          },
          [
            ['Keputusan yang mudah dibalik sebaiknya...', ['Ditunda setahun', 'Dicoba cepat dalam skala kecil', 'Tidak dicoba', 'Selalu dirapatkan lama'], 1, 'Biaya salah kecil, jadi belajar dari percobaan lebih berharga.'],
            ['Kontrak sewa jangka panjang termasuk...', ['Mudah dibalik', 'Sulit dibalik sehingga perlu hati-hati', 'Tidak berisiko', 'Tidak perlu dibaca'], 1, 'Komitmen panjang sulit dibatalkan tanpa biaya.'],
          ],
        ),
      ],
    },
    {
      title: 'Menimbang dengan Angka',
      lessons: [
        lesson(
          'dt-4-harapan', 'Nilai Harapan: Menimbang Peluang dan Besar Untung-Rugi', 'Menengah', '7 min',
          'Bila hasil tidak pasti, kalikan setiap kemungkinan dengan peluangnya lalu jumlahkan. Hasilnya nilai harapan: rata-rata jangka panjang bila keputusan serupa diulang banyak kali.',
          'Nilai Harapan',
          'Seperti rata-rata hasil dari banyak lemparan koin berbayar: satu lemparan bisa untung atau rugi, tetapi setelah banyak lemparan rata-ratanya mendekati nilai harapan.',
          'Rumus: nilai harapan = jumlah (peluang x hasil). Contoh ilustrasi: promo baru berhasil dengan peluang 40% dan memberi untung Rp 30 juta, gagal dengan peluang 60% dan rugi Rp 10 juta. Nilai harapan = 0,4 x 30 - 0,6 x 10 = 12 - 6 = Rp 6 juta. Peringatan penting: (1) peluang dalam bisnis hanyalah perkiraan, jadi uji dengan angka yang lebih pesimis; (2) nilai harapan positif tidak cukup bila kerugian terburuk bisa mematikan usaha, karena kamu tidak bisa mengulang bila sudah bangkrut; (3) jangan menganggap angka yang tampak pasti sebagai fakta. Ini alat berpikir, bukan jaminan keuntungan.',
          'Keputusan x Risiko', 'Nilai harapan positif belum tentu aman: yang menentukan juga seberapa besar kerugian terburuk dibanding modal yang kamu punya. Pelajari bersamaan dengan jalur Manajemen Risiko.',
          'Dua Taruhan yang Berbeda (ilustrasi)', 'Taruhan A: peluang 40% untung 30 juta, 60% rugi 10 juta (nilai harapan +6 juta; rugi terburuk 10 juta). Taruhan B: peluang 50% untung 40 juta, 50% rugi 60 juta (nilai harapan -10 juta). Bila kas hanya 50 juta, B bahkan bisa mematikan usaha. A dan B menunjukkan bahwa rata-rata saja tidak cukup; lihat juga kerugian terburuk.',
          'Hitung rata-rata, lalu periksa kerugian terburuk.',
          ['Tulis hasil dan peluang untuk satu keputusan yang tidak pasti.', 'Hitung nilai harapannya, lalu ulangi dengan peluang yang lebih pesimis.', 'Bandingkan kerugian terburuk dengan kas yang kamu punya.'],
          {
            title: 'Dilema Promo Besar', context: 'Promo besar punya nilai harapan Rp 6 juta, tetapi bila gagal kamu rugi Rp 10 juta dari kas yang kini Rp 25 juta.',
            dilemma: 'Bagaimana kamu memutuskan?',
            choices: [
              ['Menguji dengan peluang yang lebih pesimis, memeriksa bahwa kerugian terburuk tertanggung, lalu mencoba skala kecil lebih dulu.', 'Kamu mengambil peluang tanpa mempertaruhkan kelangsungan usaha.', 'Nilai harapan perlu dilengkapi dengan batas kerugian.'],
              ['Menjalankan karena nilai harapannya positif, tanpa pemeriksaan lain.', 'Peluang yang terlalu optimistis bisa membalik hasilnya.', 'Peluang hanyalah perkiraan.'],
              ['Menolak semua yang bisa rugi.', 'Kamu melewatkan peluang yang wajar.', 'Risiko yang tertanggung adalah bagian dari berusaha.'],
            ],
          },
          [
            ['Nilai harapan = ...', ['Hasil terbesar', 'Jumlah peluang x hasil', 'Hasil terkecil', 'Rata-rata harga'], 1, 'Setiap hasil dibobot oleh peluangnya.'],
            ['Nilai harapan positif belum cukup karena...', ['Selalu menipu', 'Kerugian terburuk bisa mematikan usaha dan peluang hanya perkiraan', 'Tidak bisa dihitung', 'Selalu negatif'], 1, 'Kelangsungan usaha dan akurasi peluang tetap harus diperiksa.'],
          ],
        ),
        lesson(
          'dt-5-lajudasar', 'Laju Dasar: Mulai dari Apa yang Biasa Terjadi, Bukan dari Optimismemu', 'Mahir', '7 min',
          'Sebelum menilai peluang proyekmu sendiri, tanyakan seberapa sering proyek serupa berhasil atau tepat waktu. Lalu sesuaikan dengan keunggulan nyata, bukan perasaan.',
          'Laju Dasar dan Kelas Rujukan',
          'Seperti memperkirakan waktu perjalanan: kamu mulai dari rata-rata perjalanan serupa pada jam yang sama, baru menyesuaikan dengan cuaca hari ini, bukan dari keyakinan bahwa kali ini pasti lancar.',
          'Daniel Kahneman dan Amos Tversky meneliti bahwa orang cenderung mengabaikan laju dasar (base rate) dan terlalu mengandalkan detail kasus sendiri; Kahneman dan Lovallo (1993) mengusulkan "sudut pandang luar", yaitu membandingkan dengan kelas rujukan proyek serupa. Planning fallacy adalah kecenderungan meremehkan waktu dan biaya sendiri. Langkah praktis: (1) pilih kelas rujukan yang wajar, misalnya usaha atau proyek serupa yang kamu kenal; (2) catat seberapa sering mereka berhasil atau tepat waktu, bila datanya tersedia; (3) jadikan itu titik awal; (4) naikkan atau turunkan sedikit hanya dengan alasan konkret. Contoh ilustrasi: kamu memperkirakan proyek selesai dalam 3 bulan, sedangkan proyek serupa yang kamu kenal rata-rata 5 bulan; 5 / 3 = sekitar 1,67 kali, jadi beri penyangga waktu. Catatan: contoh sampel kecil tidak membuktikan apa pun; ini alat untuk melawan optimisme, bukan hitungan eksak.',
          'Keputusan x Bias', 'Keyakinan diri terasa seperti bukti. Laju dasar memaksa kita memperhitungkan pengalaman banyak orang sebelum menganggap kasus sendiri istimewa. Bandingkan dengan jalur Psikologi Perilaku.',
          'Peluncuran yang Selalu Molor (ilustrasi)', 'Seorang pengrajin selalu memperkirakan produk baru siap dalam 3 bulan, tetapi tiga produk terakhirnya masing-masing butuh sekitar 5 bulan. Ia mulai memakai angka 5 bulan sebagai dasar, menambah penyangga bila ada kejutan, dan menyusun jadwal pemasaran lebih realistis.',
          'Mulai dari apa yang biasa terjadi pada kasus serupa.',
          ['Catat tiga proyek terakhirmu: perkiraan waktu dan biaya vs kenyataan.', 'Hitung rasio rata-ratanya dan jadikan penyangga.', 'Pilih satu rencana baru dan tulis laju dasar kasus serupa.'],
          {
            title: 'Dilema Perkiraan Optimis', context: 'Kamu yakin peluncuran produk baru 90% pasti berhasil. Dari lima peluncuran serupa yang kamu kenal, dua berhasil.',
            dilemma: 'Bagaimana kamu menilai peluangnya?',
            choices: [
              ['Mulai dari laju dasar sekitar 40% (2 dari 5), lalu menaikkan hanya bila ada keunggulan konkret yang bisa kamu tunjukkan, sambil mengakui sampelnya kecil.', 'Perkiraanmu lebih realistis dan rencana cadangan disiapkan.', 'Laju dasar mengimbangi optimisme.'],
              ['Memakai 90% karena kamu merasa yakin.', 'Kamu bisa kurang bersiap bila gagal.', 'Rasa yakin bukan bukti.'],
              ['Memakai 0% karena dua dari lima gagal.', 'Kamu melewatkan peluang yang masuk akal.', 'Sampel kecil tidak berarti pasti gagal.'],
            ],
          },
          [
            ['Laju dasar adalah...', ['Harga dasar', 'Seberapa sering kejadian serupa terjadi secara umum', 'Gaji pokok', 'Biaya tetap'], 1, 'Titik awal berdasarkan kelas rujukan.'],
            ['Planning fallacy adalah kecenderungan...', ['Meremehkan waktu dan biaya sendiri', 'Memperkirakan terlalu pesimis', 'Selalu tepat waktu', 'Menolak rencana'], 0, 'Orang cenderung terlalu optimis terhadap rencana sendiri.'],
          ],
        ),
        lesson(
          'dt-6-matriks', 'Matriks Keputusan Berbobot: Membandingkan Pilihan dengan Adil', 'Menengah', '7 min',
          'Saat ada beberapa pilihan dan banyak kriteria, beri bobot pada kriteria, beri skor pada setiap pilihan, lalu hitung total. Selalu uji apakah hasilnya berubah bila bobot digeser.',
          'Skor Berbobot dan Uji Sensitivitas',
          'Seperti juri lomba yang menilai beberapa aspek dengan bobot berbeda: totalnya membantu, tetapi bobot yang berubah bisa mengubah pemenang.',
          'Langkah: (1) tulis pilihan; (2) tulis kriteria yang penting; (3) beri bobot yang jumlahnya 100%; (4) beri skor 1 sampai 10 untuk tiap pilihan; (5) kalikan skor dengan bobot dan jumlahkan; (6) lakukan uji sensitivitas dengan menggeser bobot. Contoh ilustrasi memilih pemasok dengan bobot harga 40%, kualitas 35%, layanan 25%. Pemasok A skor 8, 6, 7 menghasilkan 7,05; B skor 6, 9, 8 menghasilkan 7,55; C skor 9, 5, 5 menghasilkan 6,6, sehingga B unggul. Bila bobot digeser menjadi harga 60%, kualitas 20%, layanan 20%, A dan C menjadi 7,4 sedangkan B turun menjadi 7,0, jadi pemenang berubah. Pelajarannya: skor adalah penilaian subjektif, hasil bergantung pada bobot, dan matriks adalah alat bantu diskusi, bukan penentu otomatis.',
          'Keputusan x Kejujuran', 'Menulis bobot sebelum melihat skor mencegah kita mengatur angka agar sesuai pilihan yang sudah kita sukai. Bobot ditentukan lebih dulu, bukan sesudahnya.',
          'Memilih Pemasok Bahan (ilustrasi)', 'Pemilik kedai menilai tiga pemasok. Pemasok B menang saat kualitas dianggap penting, tetapi kalah saat harga ditekankan. Hasil ini membuatnya sadar bahwa pertanyaan sebenarnya adalah mana yang lebih penting bagi usahanya, dan ia memutuskan setelah membicarakannya dengan timnya.',
          'Tetapkan bobot dulu, lalu uji apakah hasil bertahan.',
          ['Pilih satu keputusan dengan 3 pilihan dan 3 kriteria.', 'Tulis bobot sebelum memberi skor.', 'Geser bobot dan lihat apakah pemenang berubah.'],
          {
            title: 'Dilema Skor yang Tipis', context: 'Dua pilihan hanya terpaut 0,1 poin pada matriksmu, dan hasil berubah bila bobot sedikit digeser.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menyimpulkan keduanya hampir setara, menanyakan apa yang paling penting bagimu, dan mempertimbangkan uji kecil atau informasi tambahan.', 'Kamu memakai matriks sebagai alat diskusi, bukan hakim.', 'Selisih tipis menandakan pilihan hampir setara.'],
              ['Memilih yang unggul 0,1 poin tanpa pertimbangan lain.', 'Kamu mengandalkan selisih yang tidak bermakna.', 'Skor subjektif tidak sepresisi angkanya.'],
              ['Mengubah bobot sampai pilihan favoritmu menang.', 'Matriks hanya membenarkan keinginan.', 'Itu mencurangi diri sendiri.'],
            ],
          },
          [
            ['Uji sensitivitas berarti...', ['Menghitung ulang pajak', 'Menggeser bobot untuk melihat apakah pemenang berubah', 'Menghapus kriteria', 'Menambah skor'], 1, 'Menunjukkan seberapa kuat hasil terhadap asumsi bobot.'],
            ['Bobot sebaiknya ditetapkan...', ['Setelah skor agar cocok dengan favorit', 'Sebelum memberi skor', 'Tidak perlu', 'Acak'], 1, 'Agar tidak disesuaikan dengan keinginan.'],
          ],
        ),
      ],
    },
    {
      title: 'Memutuskan Bersama dan Belajar',
      lessons: [
        lesson(
          'dt-7-kelompok', 'Memutuskan Bersama: Mendengar Perbedaan Sebelum Memutuskan', 'Menengah', '6 min',
          'Keputusan kelompok sering terdistorsi oleh suara paling keras atau pendapat pertama. Kumpulkan pendapat secara terpisah dulu, undang perbedaan, lalu putuskan dengan jelas siapa pemutusnya.',
          'Pendapat Independen dan Peran Pemutus',
          'Seperti juri yang menulis nilainya sebelum diskusi: mereka tidak terseret oleh juri pertama yang bicara.',
          'Praktik yang umum disarankan: (1) minta setiap orang menulis pendapat dan alasannya sebelum diskusi agar tidak mengikuti jangkar pertama; (2) tunjuk satu orang untuk memerankan pihak yang menentang (devil\'s advocate) atau minta alasan terkuat untuk pilihan lain; (3) tetapkan siapa pemutus akhir (satu orang yang bertanggung jawab) sebelum rapat; (4) setelah diputuskan, semua mendukung pelaksanaan meski ada yang tidak sependapat, sering disebut "disagree and commit". Irving Janis (1972) menyebut kecenderungan kelompok yang menekan perbedaan demi kekompakan sebagai groupthink. Catatan: jangan jadikan musyawarah selamanya; kejelasan siapa memutuskan dan kapan tenggatnya sama pentingnya dengan kualitas diskusi.',
          'Keputusan x Komunikasi', 'Kualitas keputusan bersama bergantung pada seberapa aman orang berbeda pendapat. Pemimpin yang berbicara terakhir memberi ruang bagi suara lain.',
          'Rapat yang Mengubah Urutan (ilustrasi)', 'Pemilik usaha biasanya menyampaikan pendapatnya lebih dulu sehingga timnya setuju saja. Ia mulai meminta tiap orang menulis pilihan dan alasan sebelum diskusi dan berbicara paling akhir. Ia menemukan dua risiko yang sebelumnya tidak terungkap.',
          'Kumpulkan pendapat dulu, bicara terakhir, putuskan dengan jelas.',
          ['Pada rapat berikutnya, minta pendapat tertulis sebelum diskusi.', 'Tunjuk satu orang untuk menyuarakan pilihan lain.', 'Tulis siapa pemutus dan tenggat keputusannya.'],
          {
            title: 'Dilema Rapat yang Seragam', context: 'Semua orang langsung setuju dengan usulanmu dalam rapat, dan kamu curiga mereka tidak jujur.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Meminta tiap orang menuliskan keberatan atau risiko secara terpisah, lalu membahasnya, dan tetap menetapkan pemutus dan tenggat.', 'Perbedaan muncul tanpa tekanan dan keputusan tetap tuntas.', 'Pendapat independen mengurangi pengaruh jangkar.'],
              ['Menganggap kesepakatan cepat sebagai tanda usulanmu bagus.', 'Risiko tersembunyi tetap tersembunyi.', 'Kesepakatan cepat bisa berarti orang sungkan.'],
              ['Memperpanjang diskusi sampai semua setuju sepenuhnya.', 'Keputusan tertunda tanpa akhir.', 'Konsensus total jarang diperlukan.'],
            ],
          },
          [
            ['Mengumpulkan pendapat tertulis sebelum diskusi membantu...', ['Mempercepat rapat saja', 'Mengurangi pengaruh pendapat pertama yang terdengar', 'Menghindari keputusan', 'Mengurangi tim'], 1, 'Pendapat independen lebih beragam.'],
            ['Setelah keputusan ditetapkan, anggota tim sebaiknya...', ['Menolak melaksanakan', 'Tetap mendukung pelaksanaan walau berbeda pendapat', 'Mengulang debat', 'Diam-diam melawan'], 1, 'Kejelasan pelaksanaan penting untuk hasil.'],
          ],
        ),
        lesson(
          'dt-8-catatan', 'Catatan Keputusan: Belajar dari Proses, Bukan Hanya dari Hasil', 'Mahir', '7 min',
          'Hasil yang baik bisa datang dari keputusan buruk dan sebaliknya. Catat alasan dan perkiraanmu saat memutuskan agar kamu bisa menilai kualitas prosesnya, bukan hanya untung atau ruginya.',
          'Jurnal Keputusan dan Bias Hasil',
          'Seperti pemain poker yang menilai langkahnya dari informasi yang ia punya saat itu, bukan hanya dari kartu yang keluar kemudian.',
          'Annie Duke (Thinking in Bets, 2018) menyebut kecenderungan menilai keputusan dari hasilnya sebagai "resulting"; istilah serupa dalam psikologi adalah bias hasil (outcome bias, Baron dan Hershey, 1988). Contoh ilustrasi: keputusan dengan peluang berhasil 70%. Bila dijalankan pada 10 kasus serupa, wajar sekitar 7 berhasil dan 3 gagal tanpa berarti keputusan itu buruk; satu kegagalan bukan bukti bahwa prosesnya salah, dan satu keberhasilan juga bukan bukti ia benar. Langkah praktis: saat memutuskan, tulis tanggal, pilihan, alasan, perkiraan peluang, apa yang kamu harapkan, dan apa yang akan membuatmu berubah pikiran. Tinjau setelah beberapa bulan: apakah informasinya cukup? apakah ada bias? apa yang dipelajari? Waspadai juga bias melihat ke belakang (hindsight bias): setelah tahu hasil, kita merasa sudah menduganya. Catatan tertulis melawan itu.',
          'Keputusan x Pembelajaran', 'Tanpa catatan, ingatan akan menulis ulang cerita agar kita tampak masuk akal. Catatan tertulis menjaga kejujuran pada diri sendiri.',
          'Jurnal Satu Halaman (ilustrasi)', 'Seorang pemilik usaha menulis satu halaman setiap keputusan besar: pilihan, alasan, perkiraan peluang. Setelah enam bulan ia menyadari bahwa perkiraannya "90% yakin" ternyata hanya benar sekitar separuh kali, dan ia mulai lebih berhati-hati memberi angka keyakinan.',
          'Catat alasan saat memutuskan, tinjau sesudahnya.',
          ['Tulis jurnal untuk satu keputusan minggu ini: pilihan, alasan, peluang.', 'Tentukan tanggal tinjau 3 sampai 6 bulan lagi.', 'Saat meninjau, nilai prosesnya terpisah dari hasilnya.'],
          {
            title: 'Dilema Keputusan yang Gagal', context: 'Keputusan yang kamu ambil dengan perkiraan peluang berhasil 70% ternyata gagal.',
            dilemma: 'Bagaimana kamu menilainya?',
            choices: [
              ['Memeriksa catatan: apakah informasi dan alasan saat itu masuk akal dan apakah ada yang terlewat, lalu memperbaiki proses, tanpa langsung menyimpulkan keputusannya buruk.', 'Kamu belajar dari proses dan tidak menyalahkan diri berlebihan.', 'Peluang 70% juga berarti 30% gagal.'],
              ['Menyimpulkan keputusan buruk hanya karena hasilnya gagal.', 'Kamu bisa meninggalkan proses yang sebenarnya baik.', 'Itu bias hasil.'],
              ['Mengatakan sudah menduganya sejak awal.', 'Kamu tidak belajar apa-apa.', 'Itu bias melihat ke belakang.'],
            ],
          },
          [
            ['Bias hasil adalah kecenderungan menilai keputusan dari...', ['Prosesnya saja', 'Hasilnya saja', 'Biayanya', 'Waktunya'], 1, 'Hasil dipengaruhi keberuntungan, tidak hanya kualitas keputusan.'],
            ['Catatan keputusan berguna karena...', ['Menghapus risiko', 'Menjaga kejujuran tentang alasan dan perkiraan saat memutuskan', 'Menjamin hasil baik', 'Menggantikan data'], 1, 'Mencegah ingatan menulis ulang cerita.'],
          ],
        ),
      ],
    },
  ],
});
