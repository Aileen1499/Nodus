import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum berjualan di bazar, pameran, dan acara untuk usaha kecil. Angka (rupiah, pengunjung, persen) adalah
// ilustrasi hitung; tidak ada nama acara, tarif sewa stan, atau aturan penyelenggara spesifik. Bukan nasihat hukum
// atau pajak. Kontrak dengan penyelenggara, izin berjualan, dan data pribadi mengikuti ketentuan yang berlaku.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Psikologi']);

export const BAZAAR_EVENTS_CURRICULUM = buildPath({
  id: 'curriculum-bazar-event',
  topic: 'Bazar dan Event: Berjualan Langsung yang Menguntungkan',
  description:
    'Delapan pelajaran berjualan di bazar, pameran, dan acara: memilih acara yang cocok, menghitung biaya dan titik impas, menyiapkan stok, menata stan, melayani pengunjung, menjaga kas dan pembayaran, mengumpulkan kontak dengan izin, serta mengevaluasi hasil.',
  stages: [
    {
      title: 'Memilih dan Menghitung',
      lessons: [
        lesson(
          'bz-1-pilih', 'Memilih Acara yang Cocok dengan Pelangganmu', 'Pemula', '6 min',
          'Acara yang ramai belum tentu cocok. Pilih yang pengunjungnya mirip pelangganmu dan tujuannya jelas: menjual, mengenalkan, atau mengumpulkan kontak.',
          'Seleksi Acara',
          'Seperti memancing: lokasi yang ikannya sesuai umpanmu lebih penting daripada kolam yang paling besar.',
          'Tanyakan ke penyelenggara: siapa pengunjungnya, berapa perkiraan jumlahnya, bagaimana pengalaman penjual sebelumnya, dan apa aturan stan. Bicaralah dengan penjual yang pernah ikut. Tentukan tujuan sebelum mendaftar (mis. menjual 100 unit, atau mengumpulkan 50 kontak pelanggan potensial). Baca syarat kerja sama tertulis sebelum membayar; untuk nilai besar, minta advokat meninjau.',
          'Acara x Tujuan', 'Tanpa tujuan, ramainya acara mudah membuatmu merasa sukses padahal hasilnya kecil.',
          'Ramai, tetapi Bukan Pembelimu (ilustrasi)', 'Seorang penjual produk premium ikut bazar murah yang ramai. Pengunjung banyak melihat tetapi sedikit membeli. Berikutnya ia memilih acara yang pengunjungnya sesuai.',
          'Cocokkan pengunjung dan tujuan sebelum mendaftar.',
          ['Tanyakan profil pengunjung ke penyelenggara.', 'Tulis tujuan acara dengan angka.', 'Baca syarat tertulis sebelum membayar.'],
          {
            title: 'Dilema Acara Ramai', context: 'Sebuah bazar sangat ramai, tetapi pengunjungnya tampak tidak cocok dengan produkmu.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menanyakan profil pengunjung dan pengalaman penjual lain, lalu memutuskan sesuai tujuanmu.', 'Keputusan berdasar kecocokan.', 'Tujuan dulu.'],
              ['Ikut karena ramai.', 'Biaya bisa tidak kembali.', 'Ramai belum tentu cocok.'],
              ['Menolak semua acara.', 'Peluang hilang.', 'Pilih yang cocok.'],
            ],
          },
          [
            ['Acara yang baik adalah yang pengunjungnya...', ['Paling banyak saja', 'Mirip pelangganmu', 'Paling muda', 'Acak'], 1, 'Kecocokan.'],
            ['Sebelum membayar sewa stan sebaiknya...', ['Tidak membaca syarat', 'Membaca syarat tertulis', 'Menebak', 'Meminjam uang'], 1, 'Pahami komitmen.'],
          ],
        ),
        lesson(
          'bz-2-impas', 'Biaya dan Titik Impas Bazar', 'Menengah', '7 min',
          'Hitung semua biaya ikut acara dan berapa unit yang harus terjual agar tidak rugi.',
          'Titik Impas Acara',
          'Seperti membuka warung sehari: kamu perlu tahu berapa porsi terjual untuk menutup sewa dan tenaga.',
          'Ilustrasi: sewa stan Rp 1,5 juta, transport dan perlengkapan Rp 300.000, tenaga Rp 400.000 = Rp 2,2 juta. Laba per unit Rp 20.000. Titik impas = 2.200.000 / 20.000 = 110 unit. Bila prakiraan penjualan realistis di bawah itu, pertimbangkan ulang atau ubah (harga, bundel, atau acara lain). Masukkan juga biaya tersembunyi seperti listrik, makan, atau parkir.',
          'Impas x Keputusan', 'Banyak penjual pulang dengan uang di tangan tetapi rugi setelah semua biaya dihitung.',
          'Stan Penuh, Untung Tipis (ilustrasi)', 'Pemilik merasa laris, tetapi setelah menghitung sewa, transport, dan tenaga, labanya hampir nol. Ia lalu menyesuaikan produk yang dibawa.',
          'Hitung semua biaya dan titik impas sebelum mendaftar.',
          ['Daftar semua biaya acara.', 'Hitung laba per unit.', 'Hitung titik impas dalam unit.'],
          {
            title: 'Dilema Sewa Mahal', context: 'Sewa stan mahal, tetapi acaranya terkenal.',
            dilemma: 'Bagaimana kamu memutuskan?',
            choices: [
              ['Menghitung titik impas dan membandingkannya dengan prakiraan penjualan yang realistis.', 'Keputusan berdasar angka.', 'Hitung dulu.'],
              ['Mendaftar karena terkenal.', 'Bisa rugi.', 'Terkenal belum tentu menguntungkan.'],
              ['Tidak menghitung dan berharap laris.', 'Berisiko.', 'Hitung.'],
            ],
          },
          [
            ['Biaya 2,2 juta dengan laba 20.000 per unit. Titik impas...', ['11 unit', '110 unit', '1.100 unit', '22 unit'], 1, '2.200.000/20.000.'],
            ['Biaya tersembunyi acara dapat berupa...', ['Listrik, makan, dan parkir', 'Tidak ada', 'Hanya sewa', 'Warna spanduk'], 0, 'Masukkan semua biaya.'],
          ],
          'breakeven',
        ),
        lesson(
          'bz-3-stok', 'Menyiapkan Stok: Cukup Tanpa Berlebihan', 'Menengah', '6 min',
          'Perkirakan jumlah pengunjung, persentase pembeli, dan rata-rata unit per pembeli, lalu bawa stok dengan cadangan.',
          'Perkiraan Permintaan Acara',
          'Seperti menyiapkan makanan untuk pesta: terlalu sedikit mengecewakan, terlalu banyak terbuang.',
          'Rumus kasar: pengunjung yang melewati stan x persen yang membeli x unit per pembeli. Ilustrasi: 1.000 pengunjung melewati, 3% membeli = 30 pembeli, rata-rata 2 unit = 60 unit; tambahkan cadangan 20% (72 unit). Karena ini perkiraan kasar, sesuaikan dari pengalaman acara sebelumnya. Bawa produk laris lebih banyak dan sedikit varian lain. Catat sisa untuk perencanaan berikutnya.',
          'Stok x Data', 'Setiap acara adalah percobaan yang memberi data untuk acara berikutnya.',
          'Habis di Jam Ramai (ilustrasi)', 'Produk terlaris habis di tengah hari dan penjualan terlewat. Berikutnya ia membawa lebih banyak yang laris dan mencatat penjualan per jam.',
          'Perkirakan, tambah cadangan, dan catat hasilnya.',
          ['Hitung perkiraan unit dengan rumus.', 'Tambah cadangan.', 'Catat penjualan per jam.'],
          {
            title: 'Dilema Bawa Semua', context: 'Kamu ingin membawa seluruh stok agar tidak kehabisan.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memperkirakan permintaan, membawa cadangan yang wajar, dan mencatat hasilnya untuk acara berikutnya.', 'Seimbang dan belajar.', 'Perkirakan dan catat.'],
              ['Membawa semuanya.', 'Beban angkut dan risiko rusak.', 'Berlebihan.'],
              ['Membawa sedikit sekali.', 'Penjualan hilang.', 'Terlalu sedikit.'],
            ],
          },
          [
            ['1.000 pengunjung x 3% membeli = ...', ['3', '30', '300', '3.000'], 1, '1.000 x 0,03.'],
            ['30 pembeli x 2 unit + cadangan 20% = ...', ['60', '72', '80', '120'], 1, '60 x 1,2.'],
          ],
        ),
      ],
    },
    {
      title: 'Di Lokasi',
      lessons: [
        lesson(
          'bz-4-stan', 'Menata Stan: Terlihat, Jelas, Mengundang', 'Pemula', '6 min',
          'Pengunjung memutuskan berhenti dalam hitungan detik. Spanduk jelas, produk terlihat, dan harga tertera membantu.',
          'Tata Letak Stan',
          'Seperti etalase toko: orang menilai dari apa yang terlihat dalam beberapa langkah.',
          'Prinsip: nama dan apa yang dijual terbaca dari jarak beberapa meter; produk andalan di tinggi pandang; harga jelas; ruang bagi pengunjung masuk atau mencoba bila sesuai; kebersihan dan kerapian; dan tidak memblokir lorong. Siapkan contoh untuk dicoba atau dilihat. Patuhi aturan penyelenggara soal ukuran, listrik, dan keselamatan.',
          'Stan x Kesan', 'Stan yang rapi dan jelas mengurangi hambatan bagi orang yang ragu untuk bertanya.',
          'Stan yang Membingungkan (ilustrasi)', 'Stan penuh barang tanpa harga membuat pengunjung segan bertanya. Setelah ditata dan diberi label harga, lebih banyak yang berhenti.',
          'Jelas dari jauh, rapi, dan harga tertera.',
          ['Cetak spanduk yang terbaca dari 5 meter.', 'Pasang label harga.', 'Atur produk andalan di tinggi pandang.'],
          {
            title: 'Dilema Stan Penuh', context: 'Kamu ingin memajang semua produk di stan sempit.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memajang produk andalan dengan rapi dan harga jelas, menyimpan sisanya.', 'Stan terlihat jelas dan mengundang.', 'Kurang bisa lebih baik.'],
              ['Memajang semuanya berhimpitan.', 'Membingungkan.', 'Terlalu penuh.'],
              ['Tanpa harga agar orang bertanya.', 'Orang enggan bertanya.', 'Tampilkan harga.'],
            ],
          },
          [
            ['Stan yang baik...', ['Penuh dan tanpa harga', 'Jelas, rapi, dan berharga tertera', 'Gelap', 'Tertutup'], 1, 'Mudah dipahami.'],
            ['Produk andalan sebaiknya diletakkan...', ['Di bawah meja', 'Di tinggi pandang', 'Di belakang', 'Di kardus'], 1, 'Terlihat.'],
          ],
        ),
        lesson(
          'bz-5-layani', 'Melayani Pengunjung: Ramah, Informatif, Tidak Memaksa', 'Menengah', '6 min',
          'Sapaan hangat, penjelasan singkat, dan membiarkan pengunjung memutuskan sendiri lebih efektif dan lebih menyenangkan daripada menekan.',
          'Layanan di Stan',
          'Seperti tuan rumah yang baik: menyapa, menawarkan, dan memberi ruang.',
          'Sapa dengan senyum dan kalimat singkat; tanyakan apa yang mereka cari; jelaskan manfaat dalam satu atau dua kalimat; biarkan mencoba atau melihat; jawab keberatan dengan jujur; sebutkan harga dengan jelas. Jangan menarik tangan, menghalangi jalan, atau memaksa. Jangan melebih-lebihkan khasiat atau membuat klaim yang tidak bisa dibuktikan, apalagi untuk produk pangan, kosmetik, atau kesehatan.',
          'Layanan x Kepercayaan', 'Pengunjung yang diperlakukan baik sering kembali atau merekomendasikan walau belum membeli.',
          'Penjual yang Terlalu Gigih (ilustrasi)', 'Seorang penjual mengejar pengunjung dan memaksa mencoba. Banyak yang menjauh. Setelah belajar menyapa dan memberi ruang, penjualannya naik.',
          'Sapa, jelaskan singkat, beri ruang.',
          ['Latih kalimat sapaan singkat.', 'Siapkan penjelasan manfaat dua kalimat.', 'Larang tim memaksa atau berlebihan.'],
          {
            title: 'Dilema Pengunjung Ragu', context: 'Seorang pengunjung ragu dan berkata akan mempertimbangkan.',
            dilemma: 'Apa tanggapanmu?',
            choices: [
              ['Menghargai keputusannya, memberi kartu atau cara menghubungi, dan mempersilakan kembali.', 'Hubungan baik terjaga dan peluang tetap ada.', 'Beri ruang.'],
              ['Terus membujuk dengan menekan.', 'Ia menjauh dan kesal.', 'Jangan memaksa.'],
              ['Berbohong bahwa stok hampir habis.', 'Menipu.', 'Jangan menipu.'],
            ],
          },
          [
            ['Cara melayani yang baik adalah...', ['Memaksa', 'Menyapa dan memberi ruang', 'Berbohong', 'Mengabaikan'], 1, 'Ramah dan jujur.'],
            ['Klaim khasiat berlebihan itu...', ['Boleh', 'Menyesatkan', 'Wajib', 'Tidak masalah'], 1, 'Jangan melebih-lebihkan.'],
          ],
        ),
        lesson(
          'bz-6-kas', 'Pembayaran dan Keamanan Kas di Lokasi', 'Menengah', '6 min',
          'Siapkan uang kembalian, metode pembayaran digital yang sah, dan aturan penyimpanan kas agar transaksi lancar dan aman.',
          'Kas dan Pembayaran di Acara',
          'Seperti kasir toko kecil: siap melayani cepat dan menjaga uang tetap aman.',
          'Siapkan pecahan kecil untuk kembalian, tempat kas yang tidak terlihat, dan pencatatan penjualan per transaksi. Terima pembayaran digital hanya setelah dana benar-benar masuk di aplikasi resmi, bukan dari tangkapan layar. Setor kas secara berkala ke tempat aman, jangan menyimpan banyak uang di stan. Hitung dan cocokkan penjualan di akhir hari. Bila bekerja berdua, pisahkan tugas melayani dan memegang kas bila memungkinkan.',
          'Kas x Keamanan', 'Keramaian adalah kondisi yang paling mudah menyembunyikan kesalahan dan kecurangan.',
          'Kembalian yang Hilang (ilustrasi)', 'Di tengah keramaian, uang kembalian sering tidak cocok. Setelah mencatat tiap transaksi dan memisahkan peran kasir, selisih berkurang.',
          'Catat, cocokkan, dan jaga uang.',
          ['Siapkan pecahan kecil.', 'Verifikasi pembayaran digital di aplikasi resmi.', 'Hitung dan cocokkan kas di akhir hari.'],
          {
            title: 'Dilema Bukti Transfer', context: 'Pembeli menunjukkan bukti transfer di ponselnya dan meminta barang segera.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memastikan dana masuk di aplikasi resmi sebelum menyerahkan barang.', 'Terhindar dari penipuan.', 'Verifikasi sumber resmi.'],
              ['Menyerahkan barang dari tangkapan layar.', 'Bisa palsu.', 'Gambar bukan uang.'],
              ['Menolak semua pembayaran digital.', 'Pembeli pergi.', 'Verifikasi saja.'],
            ],
          },
          [
            ['Pembayaran digital dianggap sah bila...', ['Ada tangkapan layar', 'Dana masuk di aplikasi resmi', 'Pembeli bilang sudah', 'Ada foto'], 1, 'Verifikasi dana.'],
            ['Uang kas di stan sebaiknya...', ['Ditumpuk terlihat', 'Disetor berkala dan disimpan aman', 'Dibiarkan', 'Dibagikan'], 1, 'Keamanan.'],
          ],
        ),
      ],
    },
    {
      title: 'Setelah Acara',
      lessons: [
        lesson(
          'bz-7-kontak', 'Mengumpulkan Kontak dengan Izin dan Menindaklanjuti', 'Menengah', '6 min',
          'Bazar bernilai lebih besar bila pengunjung yang tertarik bisa dihubungi lagi, dengan izin dan cara yang sopan.',
          'Kontak Pelanggan dan Tindak Lanjut',
          'Seperti menukar kartu nama: manfaatnya muncul setelah acara, bukan di tempat.',
          'Tawarkan sesuatu yang bernilai untuk kontak (mis. info promo, panduan, atau kupon kecil) dan jelaskan dengan jujur untuk apa kontaknya dipakai. Minta izin; jangan mengambil kontak diam-diam atau mengirim pesan massal tanpa izin. Simpan dengan aman dan hanya pakai sesuai yang dijanjikan. Tindak lanjuti dalam beberapa hari dengan pesan pribadi yang singkat. Aturan pelindungan data pribadi dan pesan komersial mengikuti ketentuan yang berlaku; tanyakan ke advokat bila ragu.',
          'Kontak x Kepercayaan', 'Kontak yang diberikan dengan sukarela jauh lebih bernilai daripada daftar yang dikumpulkan paksa.',
          'Daftar Kontak yang Tidak Dipakai (ilustrasi)', 'Pemilik mengumpulkan banyak kontak tetapi tidak pernah menghubungi. Setelah menjadwalkan pesan tindak lanjut, beberapa pengunjung menjadi pelanggan.',
          'Minta izin, jelaskan tujuan, tindak lanjuti cepat.',
          ['Siapkan formulir kontak dengan penjelasan tujuan.', 'Jadwalkan tindak lanjut dalam 3 hari.', 'Simpan data dengan aman.'],
          {
            title: 'Dilema Daftar Kontak', context: 'Kamu bisa mendapatkan banyak nomor dengan mendaftarkan pengunjung tanpa penjelasan.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menjelaskan tujuan, meminta izin, dan hanya memakai kontak sesuai yang dijanjikan.', 'Kontak sedikit tetapi bernilai dan aman.', 'Izin penting.'],
              ['Mengumpulkan tanpa penjelasan.', 'Berisiko dan merusak kepercayaan.', 'Jangan.'],
              ['Mengirim pesan massal ke semua.', 'Mengganggu dan berisiko.', 'Gunakan sesuai izin.'],
            ],
          },
          [
            ['Kontak pengunjung sebaiknya dikumpulkan...', ['Diam-diam', 'Dengan izin dan tujuan jelas', 'Dengan paksaan', 'Dari buku orang lain'], 1, 'Izin.'],
            ['Tindak lanjut sebaiknya dilakukan...', ['Setahun kemudian', 'Dalam beberapa hari', 'Tidak pernah', 'Saat lupa'], 1, 'Cepat.'],
          ],
        ),
        lesson(
          'bz-8-evaluasi', 'Mengevaluasi Hasil: Layak Diulang atau Tidak?', 'Mahir', '6 min',
          'Setelah acara, hitung laba bersih, kontak yang didapat, dan pelajaran. Putuskan dengan data apakah acara serupa layak diikuti lagi.',
          'Evaluasi Acara',
          'Seperti rapor sehabis ujian: nilainya berguna bila dipakai untuk belajar.',
          'Hitung: penjualan - HPP - biaya acara = laba bersih acara. Ilustrasi: penjualan Rp 6 juta, HPP Rp 3 juta, biaya acara Rp 2,2 juta, laba Rp 800.000. Catat jumlah kontak dan berapa yang kemudian membeli (mis. dari 40 kontak, 6 membeli = 15%). Catat produk yang laris, jam ramai, dan masalah. Putuskan: ulangi, ubah, atau berhenti. Nilai juga manfaat non-penjualan seperti pengenalan merek, tetapi jangan menjadikannya satu-satunya alasan.',
          'Evaluasi x Pembelajaran', 'Tanpa evaluasi, kamu mengulang kesalahan yang sama dengan biaya yang sama.',
          'Ramai Dikenang, Tidak Dihitung (ilustrasi)', 'Pemilik selalu mengingat acaranya ramai tanpa menghitung. Setelah menghitung laba bersih, ia menemukan satu acara ternyata rugi dan menggantinya.',
          'Hitung laba bersih, kontak, dan pelajaran, lalu putuskan.',
          ['Hitung laba bersih acara.', 'Catat kontak dan yang menjadi pembeli.', 'Putuskan ulangi, ubah, atau berhenti.'],
          {
            title: 'Dilema Acara Rugi', context: 'Acara terasa ramai, tetapi hitunganmu menunjukkan hampir tidak ada laba.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menimbang data laba, kontak, dan pelajaran, lalu memutuskan mengubah atau menghentikannya.', 'Keputusan berdasar fakta.', 'Data menentukan.'],
              ['Mengulang karena terasa ramai.', 'Rugi terulang.', 'Jangan berdasar perasaan.'],
              ['Menyalahkan pengunjung.', 'Tidak belajar.', 'Cari pelajaran.'],
            ],
          },
          [
            ['Penjualan 6 juta, HPP 3 juta, biaya acara 2,2 juta. Laba...', ['Rp 800.000', 'Rp 3 juta', 'Rp 2,2 juta', 'Rp 6 juta'], 0, '6 - 3 - 2,2 = 0,8.'],
            ['Dari 40 kontak, 6 membeli. Persentasenya...', ['6%', '15%', '40%', '1,5%'], 1, '6/40.'],
          ],
        ),
      ],
    },
  ],
});
