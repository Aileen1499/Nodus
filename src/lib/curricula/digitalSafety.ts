import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum keamanan digital untuk usaha kecil. Angka adalah ilustrasi hitung. Hanya membahas pertahanan dan
// kebiasaan aman; tidak mengajarkan cara menyerang atau menipu. Bukan nasihat hukum atau konsultasi keamanan profesional.
// Perlindungan data pribadi diatur ketentuan yang berlaku; jalur ini menyarankan konsultasi advokat untuk kewajiban hukum.
const lesson = makeLesson('Data & Analitik', ['Data & Analitik', 'Bisnis']);

export const DIGITAL_SAFETY_CURRICULUM = buildPath({
  id: 'curriculum-keamanan-digital-usaha',
  topic: 'Keamanan Digital untuk Usaha Kecil',
  description:
    'Delapan pelajaran praktis melindungi akun, data, dan uang usahamu: memetakan yang perlu dilindungi, kata sandi dan verifikasi dua langkah, mengenali penipuan, pencadangan, hak akses tim, bukti transfer palsu, data pelanggan, dan langkah saat terjadi insiden.',
  stages: [
    {
      title: 'Dasar Perlindungan',
      lessons: [
        lesson(
          'kn-1-peta', 'Apa yang Perlu Dilindungi? Petakan Dulu', 'Pemula', '6 min',
          'Sebelum membeli alat apa pun, daftar aset digitalmu: akun, data pelanggan, file keuangan, dan akses ke uang. Lindungi yang paling berdampak dahulu.',
          'Peta Aset dan Risiko Digital',
          'Seperti mengamankan rumah: kamu mulai dari pintu depan dan brankas, bukan dari jendela kamar mandi.',
          'Daftar: akun media sosial dan marketplace, email usaha, aplikasi bank, file pembukuan, daftar pelanggan, dan perangkat. Nilai tiap aset dengan dua pertanyaan: seberapa besar kerugian bila hilang atau dikuasai orang lain, dan seberapa mungkin terjadi. Ilustrasi: kemungkinan 10% per tahun x kerugian Rp 20 juta = perkiraan Rp 2 juta per tahun. Prioritaskan yang hasilnya paling besar, yang biasanya email utama dan akses perbankan.',
          'Keamanan x Risiko', 'Keamanan yang baik adalah soal prioritas, bukan membeli semuanya.',
          'Email yang Menjadi Kunci Segalanya (ilustrasi)', 'Seorang pemilik tidak menyadari bahwa email usahanya dipakai untuk memulihkan semua akun lain. Setelah email diamankan lebih dulu, risiko seluruh akun turun.',
          'Amankan email dan akses uang lebih dulu.',
          ['Tulis 10 aset digital usahamu.', 'Beri nilai kerugian dan kemungkinan.', 'Pilih tiga yang diamankan minggu ini.'],
          {
            title: 'Dilema Anggaran Keamanan', context: 'Kamu punya waktu dan dana terbatas untuk keamanan.',
            dilemma: 'Dari mana kamu mulai?',
            choices: [
              ['Memetakan aset dan mengamankan yang paling berdampak lebih dulu, seperti email utama dan akses bank.', 'Perlindungan terbesar dengan usaha terbatas.', 'Prioritas menurut dampak.'],
              ['Membeli banyak alat tanpa peta.', 'Banyak biaya, celah utama bisa tetap terbuka.', 'Alat tanpa prioritas boros.'],
              ['Tidak melakukan apa pun karena merasa kecil.', 'Usaha kecil tetap menjadi sasaran.', 'Ukuran tidak membuat kebal.'],
            ],
          },
          [
            ['Kemungkinan 10% x kerugian Rp 20 juta = ...', ['Rp 200.000', 'Rp 2 juta', 'Rp 20 juta', 'Rp 10 juta'], 1, '0,1 x 20 juta = 2 juta.'],
            ['Aset yang sebaiknya diamankan lebih dulu biasanya...', ['Yang paling murah', 'Email utama dan akses bank', 'Wallpaper', 'Foto liburan'], 1, 'Dampaknya paling besar.'],
          ],
        ),
        lesson(
          'kn-2-sandi', 'Kata Sandi dan Verifikasi Dua Langkah', 'Pemula', '6 min',
          'Kata sandi panjang dan unik di setiap akun, ditambah verifikasi dua langkah, menutup sebagian besar celah umum.',
          'Kata Sandi Kuat dan Verifikasi Dua Langkah',
          'Seperti kunci rumah yang berbeda untuk tiap pintu, ditambah gembok kedua pada yang terpenting.',
          'Prinsip: panjang lebih penting daripada rumit (frasa panjang yang mudah kamu ingat), unik untuk setiap akun, dan jangan dibagikan lewat chat. Gunakan pengelola kata sandi dari penyedia tepercaya agar tidak perlu menghafal semuanya. Aktifkan verifikasi dua langkah, terutama untuk email, bank, dan marketplace; lebih baik memakai aplikasi pembangkit kode daripada hanya SMS bila tersedia. Simpan kode pemulihan di tempat aman terpisah.',
          'Sandi x Kebiasaan', 'Orang memakai ulang sandi karena praktis. Pengelola kata sandi menghilangkan alasan itu.',
          'Satu Sandi untuk Semua (ilustrasi)', 'Seorang penjual memakai sandi yang sama di banyak akun. Ketika satu layanan bocor, akun lain ikut dimasuki. Setelah memakai sandi unik dan verifikasi dua langkah, risiko itu menurun.',
          'Sandi unik, verifikasi dua langkah, simpan kode pemulihan.',
          ['Aktifkan verifikasi dua langkah di email dan bank.', 'Ganti sandi yang dipakai ulang.', 'Simpan kode pemulihan di tempat terpisah.'],
          {
            title: 'Dilema Sandi Mudah Diingat', context: 'Kamu memakai satu sandi mudah diingat untuk semua akun usaha.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memakai pengelola kata sandi, membuat sandi panjang dan unik, serta mengaktifkan verifikasi dua langkah.', 'Satu kebocoran tidak membuka semua akun.', 'Keunikan membatasi dampak.'],
              ['Tetap satu sandi untuk semua.', 'Satu kebocoran membuka banyak akun.', 'Memakai ulang berbahaya.'],
              ['Menulis sandi di grup chat tim.', 'Siapa pun yang masuk grup bisa melihatnya.', 'Jangan bagikan lewat chat.'],
            ],
          },
          [
            ['Sandi yang baik adalah yang...', ['Pendek dan sama di semua akun', 'Panjang dan unik per akun', 'Berisi nama sendiri', 'Dibagikan ke grup'], 1, 'Panjang dan unik.'],
            ['Verifikasi dua langkah paling penting untuk...', ['Game', 'Email dan akses bank', 'Wallpaper', 'Aplikasi senter'], 1, 'Akun ini membuka akun lain dan uang.'],
          ],
        ),
        lesson(
          'kn-3-penipuan', 'Mengenali Penipuan: Jangan Terburu-buru Mengklik', 'Menengah', '6 min',
          'Penipu memanfaatkan rasa terburu-buru dan takut. Tahan sejenak, verifikasi lewat jalur resmi, dan jangan bagikan kode atau sandi.',
          'Mengenali Pesan Penipuan',
          'Seperti tamu yang mendesak minta masuk: curiga bila ia menekanmu cepat-cepat.',
          'Tanda umum: mendesak ("segera atau akun diblokir"), meminta kode OTP atau sandi, tautan yang mirip tetapi tidak sama dengan alamat resmi, lampiran tak terduga, dan permintaan transfer mendadak yang mengatasnamakan atasan atau pemasok. Aturan emas: tidak ada pihak resmi yang meminta kode OTP atau sandi. Jangan klik; buka aplikasi atau situs resmi secara manual, atau hubungi nomor yang kamu simpan sendiri. Bila sempat tertipu, laporkan ke bank dan platform secepatnya.',
          'Penipuan x Psikologi', 'Penipuan bekerja pada emosi, bukan logika. Jeda beberapa menit mematahkan sebagian besar tipuan.',
          'Pesan dari "Pemasok" yang Berganti Rekening (ilustrasi)', 'Pemilik menerima pesan bahwa pemasok berganti nomor rekening dan hampir mentransfer. Ia menelepon nomor lama pemasok dan ternyata pesan itu palsu.',
          'Jeda, verifikasi lewat jalur lain, jangan bagikan kode.',
          ['Buat aturan: perubahan rekening wajib dikonfirmasi lewat telepon.', 'Ingatkan tim: jangan pernah bagikan OTP.', 'Simpan kontak resmi bank dan platform.'],
          {
            title: 'Dilema Pesan Mendesak', context: 'Kamu menerima pesan yang mengatasnamakan platform: "akun akan diblokir dalam 1 jam, klik tautan ini".',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Tidak mengklik, membuka aplikasi atau situs resmi secara manual untuk memeriksa, dan melaporkan pesan itu.', 'Kamu terhindar dari tipuan.', 'Verifikasi lewat jalur resmi.'],
              ['Mengklik cepat agar akun aman.', 'Risiko menyerahkan akses kepada penipu.', 'Desakan adalah tanda bahaya.'],
              ['Membagikan kode OTP agar masalah selesai.', 'Akunmu bisa dikuasai.', 'Pihak resmi tidak meminta OTP.'],
            ],
          },
          [
            ['Pihak resmi biasanya...', ['Meminta OTP lewat pesan', 'Tidak meminta OTP atau sandi', 'Mendesak transfer', 'Mengirim tautan acak'], 1, 'OTP bersifat rahasia.'],
            ['Pesan perubahan rekening pemasok sebaiknya...', ['Langsung dipercaya', 'Dikonfirmasi lewat telepon ke nomor yang kamu simpan', 'Diteruskan ke grup', 'Diabaikan selamanya'], 1, 'Konfirmasi lewat jalur lain.'],
          ],
        ),
      ],
    },
    {
      title: 'Data, Akses, dan Uang',
      lessons: [
        lesson(
          'kn-4-cadang', 'Pencadangan: Aturan 3-2-1', 'Menengah', '6 min',
          'Cadangan menyelamatkan usaha dari perangkat rusak, hilang, atau terkunci. Simpan tiga salinan, di dua jenis media, dan satu di tempat berbeda.',
          'Pencadangan 3-2-1',
          'Seperti menyimpan fotokopi dokumen penting di rumah dan di rumah saudara: kebakaran satu tempat tidak menghapus semuanya.',
          'Aturan 3-2-1: tiga salinan data (asli dan dua cadangan), pada dua jenis penyimpanan berbeda, dengan satu salinan di lokasi terpisah, misalnya penyimpanan daring. Otomatiskan, jangan mengandalkan ingatan. Uji pemulihan sesekali: cadangan yang tidak pernah dicoba bisa ternyata gagal. Tentukan seberapa banyak data yang rela hilang: bila cadangan harian, paling banyak kehilangan satu hari kerja.',
          'Cadangan x Kontinuitas', 'Cadangan adalah asuransi termurah untuk usaha berbasis data.',
          'Laptop Hilang, Pembukuan Hilang (ilustrasi)', 'Laptop pemilik rusak dan seluruh pembukuan ada di sana. Karena tidak ada cadangan, ia harus merekonstruksi dari nota selama berminggu-minggu.',
          'Otomatiskan cadangan dan coba pulihkan sesekali.',
          ['Daftar data yang wajib dicadangkan.', 'Atur cadangan otomatis harian.', 'Uji pemulihan satu file tiap kuartal.'],
          {
            title: 'Dilema Satu Salinan', context: 'Semua file usahamu hanya ada di satu laptop.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Membuat cadangan otomatis di dua jenis media, satu di lokasi terpisah, dan mengujinya.', 'Data aman dari kerusakan atau kehilangan.', 'Aturan 3-2-1 menambah ketahanan.'],
              ['Mengandalkan satu laptop.', 'Kerusakan menghapus semuanya.', 'Satu salinan bukan cadangan.'],
              ['Menyalin manual sesekali saat ingat.', 'Cadangan sering ketinggalan.', 'Otomatisasi lebih andal.'],
            ],
          },
          [
            ['Aturan 3-2-1 berarti 3 salinan, 2 jenis media, dan...', ['0 lokasi lain', '1 salinan di lokasi terpisah', '3 lokasi', 'Tanpa uji'], 1, 'Satu salinan di tempat berbeda.'],
            ['Cadangan sebaiknya...', ['Tidak pernah diuji', 'Diuji pemulihannya', 'Disembunyikan', 'Dihapus'], 1, 'Cadangan tak teruji belum tentu berfungsi.'],
          ],
        ),
        lesson(
          'kn-5-akses', 'Hak Akses Tim: Secukupnya, Bukan Seluruhnya', 'Menengah', '6 min',
          'Beri tiap orang akses sesuai tugasnya, pakai akun masing-masing, dan cabut akses saat peran berubah atau orang keluar.',
          'Prinsip Akses Minimal',
          'Seperti kunci gudang: tidak semua karyawan perlu memegang kunci ruang pemilik.',
          'Praktik: akun pribadi untuk setiap anggota tim, bukan satu akun bersama; peran berbeda untuk melihat, mengubah, dan menyetujui pembayaran; daftar siapa memegang akses apa; dan cabut akses segera saat orang berhenti atau pindah tugas. Pisahkan pemegang pembuat pembayaran dan pemegang persetujuan untuk jumlah besar. Catatan: soal hubungan kerja dan perjanjian kerahasiaan, konsultasikan ke advokat.',
          'Akses x Tanggung Jawab', 'Akun bersama membuat tidak ada yang bisa dimintai pertanggungjawaban dan sulit menelusuri kejadian.',
          'Akun Bersama yang Tidak Bisa Dilacak (ilustrasi)', 'Beberapa orang memakai satu akun marketplace. Ketika harga berubah tanpa sengaja, tidak ada yang tahu siapa pelakunya. Setelah memakai akun terpisah, penelusuran jadi mudah.',
          'Satu orang satu akun, akses secukupnya, cabut saat berhenti.',
          ['Daftar siapa mengakses apa.', 'Ganti akun bersama menjadi akun pribadi.', 'Buat daftar periksa saat orang keluar.'],
          {
            title: 'Dilema Karyawan yang Berhenti', context: 'Seorang anggota tim berhenti, dan ia masih memiliki akses ke akun usaha.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Segera mencabut akses dan mengganti sandi akun bersama yang pernah ia tahu, lalu memperbarui daftar akses.', 'Risiko penyalahgunaan berkurang.', 'Cabut akses saat peran berakhir.'],
              ['Membiarkannya karena percaya.', 'Akses lama bisa disalahgunakan atau bocor.', 'Kepercayaan tidak menggantikan kontrol.'],
              ['Menunggu sampai ada masalah.', 'Kerusakan bisa terjadi lebih dulu.', 'Pencegahan lebih murah.'],
            ],
          },
          [
            ['Prinsip akses minimal berarti...', ['Semua orang akses penuh', 'Akses sesuai tugas', 'Tanpa akun', 'Satu sandi untuk semua'], 1, 'Secukupnya menurut tugas.'],
            ['Saat anggota tim berhenti, akses sebaiknya...', ['Dibiarkan', 'Dicabut segera', 'Dibagi', 'Dibiarkan sebulan'], 1, 'Cabut segera.'],
          ],
        ),
        lesson(
          'kn-6-transfer', 'Bukti Transfer Palsu dan Penipuan Pembayaran', 'Menengah', '6 min',
          'Jangan menganggap tangkapan layar sebagai bukti uang masuk. Cek mutasi rekening atau aplikasi pembayaran resmi sebelum mengirim barang.',
          'Verifikasi Pembayaran',
          'Seperti memeriksa uang kertas sebelum menerima kembalian: foto uang bukan uang.',
          'Tangkapan layar bukti transfer mudah dipalsukan. Aturan: kirim barang setelah dana terlihat di mutasi atau aplikasi resmi, bukan dari gambar. Waspadai pembeli yang meminta kirim cepat sebelum cek, kelebihan transfer lalu minta dikembalikan, atau pembayaran dari pihak ketiga. Untuk transaksi besar, gunakan metode pembayaran yang memberi bukti resmi. Ilustrasi: barang Rp 1.200.000 dikirim dari bukti palsu berarti kerugian Rp 1.200.000 ditambah ongkir.',
          'Pembayaran x Disiplin', 'Aturan sederhana yang konsisten lebih ampuh daripada kewaspadaan yang tergantung suasana hati.',
          'Kelebihan Transfer yang Mencurigakan (ilustrasi)', 'Pembeli mengaku kelebihan transfer dan meminta pengembalian segera. Penjual mengecek mutasi dan dana tidak pernah masuk, sehingga ia terhindar dari kerugian.',
          'Cek mutasi dulu, kirim kemudian.',
          ['Buat aturan: kirim hanya setelah dana terlihat di mutasi.', 'Latih tim untuk tidak percaya tangkapan layar.', 'Catat pembeli yang mencurigakan.'],
          {
            title: 'Dilema Pembeli Terburu-buru', context: 'Pembeli mengirim tangkapan layar bukti transfer dan mendesak barang dikirim hari ini, padahal dana belum terlihat.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menunggu dana terlihat di mutasi resmi sebelum mengirim, dan menjelaskan aturan itu dengan sopan.', 'Kamu terhindar dari kerugian.', 'Verifikasi sebelum kirim.'],
              ['Mengirim karena percaya pada tangkapan layar.', 'Bukti bisa palsu.', 'Gambar bukan uang.'],
              ['Mengembalikan kelebihan transfer sebelum mengecek.', 'Kamu bisa kehilangan uang sendiri.', 'Cek dulu.'],
            ],
          },
          [
            ['Bukti pembayaran yang dapat dipercaya adalah...', ['Tangkapan layar', 'Dana terlihat di mutasi atau aplikasi resmi', 'Cerita pembeli', 'Foto struk'], 1, 'Verifikasi sumber resmi.'],
            ['Kirim barang Rp 1.200.000 dari bukti palsu berarti kerugian minimal...', ['Rp 0', 'Rp 1.200.000', 'Rp 120.000', 'Rp 12.000.000'], 1, 'Nilai barang hilang.'],
          ],
        ),
      ],
    },
    {
      title: 'Data Pelanggan dan Insiden',
      lessons: [
        lesson(
          'kn-7-data', 'Data Pelanggan: Kumpulkan Seperlunya, Jaga Sebaik-baiknya', 'Menengah', '6 min',
          'Data pelanggan adalah amanah. Kumpulkan hanya yang perlu, simpan dengan aman, dan jangan dibagikan tanpa dasar yang jelas.',
          'Dasar Menjaga Data Pelanggan',
          'Seperti buku alamat pribadi: kamu tidak membagikannya begitu saja kepada orang yang tidak berkepentingan.',
          'Prinsip dasar: minimalkan (jangan kumpulkan yang tidak dipakai), batasi siapa boleh melihat, simpan di tempat yang aman (bukan di chat yang terbuka), hapus yang sudah tidak perlu, dan beri tahu pelanggan secara jelas untuk apa datanya dipakai. Hindari mengirim data pelanggan lewat grup atau mengunggah tangkapan layar yang memuat data pribadi. Kewajiban hukum perlindungan data pribadi mengikuti ketentuan yang berlaku dan dapat berubah; tanyakan ke advokat bila usahamu mengelola banyak data atau data sensitif.',
          'Data x Etika', 'Kebocoran data merugikan pelanggan dan merusak kepercayaan pada usahamu.',
          'Tangkapan Layar yang Membocorkan (ilustrasi)', 'Seorang admin mengunggah tangkapan layar pesanan di grup umum dengan nama dan alamat pelanggan tampak. Pelanggan protes. Setelah itu tim memakai aturan menyamarkan data pribadi.',
          'Kumpulkan seperlunya, batasi akses, samarkan saat berbagi.',
          ['Daftar data pelanggan yang kamu simpan.', 'Hapus yang tidak diperlukan.', 'Buat aturan: samarkan data saat berbagi.'],
          {
            title: 'Dilema Daftar Pelanggan', context: 'Seorang kenalan ingin membeli atau meminjam daftar kontak pelangganmu untuk berpromosi.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menolak membagikan data pelanggan tanpa dasar yang jelas dan sesuai aturan, serta menanyakan ke advokat bila ragu.', 'Kepercayaan pelanggan terjaga dan risiko hukum berkurang.', 'Data pelanggan adalah amanah.'],
              ['Menjualnya karena menguntungkan.', 'Melanggar kepercayaan dan berisiko hukum.', 'Jangan menjual data pelanggan sembarangan.'],
              ['Mengirim data lewat grup agar cepat.', 'Data bisa menyebar.', 'Batasi akses.'],
            ],
          },
          [
            ['Prinsip minimalisasi data berarti...', ['Kumpulkan sebanyak mungkin', 'Kumpulkan hanya yang perlu', 'Simpan selamanya', 'Bagikan ke semua'], 1, 'Semakin sedikit data, semakin kecil risikonya.'],
            ['Untuk kewajiban hukum perlindungan data, kamu sebaiknya...', ['Menebak', 'Bertanya ke advokat', 'Mengabaikan', 'Menyalin pesaing'], 1, 'Aturan dapat berubah.'],
          ],
        ),
        lesson(
          'kn-8-insiden', 'Bila Terjadi Insiden: Tenang, Batasi, Pulihkan, Belajar', 'Mahir', '7 min',
          'Insiden pasti mungkin terjadi. Rencana sederhana yang sudah ditulis mengurangi kepanikan dan kerugian.',
          'Rencana Tanggap Insiden',
          'Seperti rencana evakuasi kebakaran: kamu latih sebelum dibutuhkan, bukan sesudah api menyala.',
          'Langkah: (1) tenang dan hentikan kerusakan: putuskan perangkat yang terdampak, ganti sandi dari perangkat yang aman, cabut akses mencurigakan; (2) hubungi pihak terkait: bank, platform, dan tim; (3) pulihkan dari cadangan; (4) catat apa yang terjadi dan penyebabnya; (5) perbaiki celahnya; (6) bila data pelanggan terdampak, pelajari kewajiban pemberitahuan dengan advokat. Ilustrasi biaya: sistem kasir mati 4 jam x Rp 500.000 omzet per jam = Rp 2.000.000 yang hilang; rencana pemulihan cepat memangkasnya.',
          'Insiden x Ketahanan', 'Kecepatan dan ketenangan lebih menentukan daripada kesempurnaan pencegahan.',
          'Akun yang Dikuasai Orang Lain (ilustrasi)', 'Akun media sosial usaha dikuasai orang asing. Karena pemilik punya kode pemulihan dan kontak platform, akun pulih dalam beberapa jam. Ia lalu memperkuat keamanannya.',
          'Siapkan daftar langkah dan kontak sebelum dibutuhkan.',
          ['Tulis daftar langkah satu halaman.', 'Simpan kontak bank dan platform.', 'Latih tim satu kali per tahun.'],
          {
            title: 'Dilema Akun Diretas', context: 'Akun marketplace usahamu mengirim pesan aneh kepada pelanggan, dan kamu curiga diambil alih.',
            dilemma: 'Apa langkah pertamamu?',
            choices: [
              ['Mengganti sandi dari perangkat aman, mencabut sesi lain, menghubungi platform, dan memberi tahu pelanggan agar waspada.', 'Kerusakan dibatasi dan kepercayaan dijaga.', 'Batasi dulu, lalu pulihkan.'],
              ['Mengabaikan dan berharap hilang.', 'Kerusakan membesar.', 'Bertindak cepat.'],
              ['Menghapus semua akun tanpa mencatat.', 'Bukti dan data hilang.', 'Catat dan pulihkan.'],
            ],
          },
          [
            ['Sistem mati 4 jam, omzet Rp 500.000 per jam. Omzet hilang...', ['Rp 500.000', 'Rp 2.000.000', 'Rp 4.000.000', 'Rp 200.000'], 1, '4 x 500.000 = 2.000.000.'],
            ['Rencana tanggap insiden sebaiknya disiapkan...', ['Setelah insiden', 'Sebelum dibutuhkan', 'Tidak perlu', 'Saat panik'], 1, 'Latihan mengurangi kepanikan.'],
          ],
        ),
      ],
    },
  ],
});
