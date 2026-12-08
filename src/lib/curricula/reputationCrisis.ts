import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum menghadapi ulasan buruk dan krisis reputasi usaha kecil. Angka adalah ilustrasi hitung; tidak ada
// platform, aturan, atau kasus nyata. Bukan nasihat hukum. Pencemaran nama baik, perlindungan data, dan sengketa
// konsumen mengikuti ketentuan yang berlaku; tanyakan ke advokat bila perlu.
const lesson = makeLesson('Komunikasi', ['Komunikasi', 'Bisnis']);

export const REPUTATION_CRISIS_CURRICULUM = buildPath({
  id: 'curriculum-krisis-reputasi',
  topic: 'Krisis Reputasi dan Ulasan: Menanggapi dengan Tenang dan Jujur',
  description:
    'Delapan pelajaran menghadapi ulasan buruk dan krisis nama baik: membaca keluhan, membalas ulasan, menangani kabar viral, meminta maaf yang efektif, batas etika dan hukum, perbaikan nyata, komunikasi tim, dan pemulihan jangka panjang.',
  stages: [
    {
      title: 'Membaca dan Menanggapi',
      lessons: [
        lesson(
          'rk-1-baca', 'Membaca Keluhan: Fakta, Perasaan, dan Pola', 'Pemula', '6 min',
          'Sebelum membalas, pisahkan fakta dari emosi dan lihat apakah keluhan itu pola atau kejadian tunggal.',
          'Diagnosis Keluhan',
          'Seperti dokter: periksa dulu gejalanya sebelum memberi obat.',
          'Baca keluhan dua kali. Catat fakta yang bisa dicek (tanggal, pesanan, kejadian) dan perasaan pelanggan. Cek catatanmu sendiri. Kumpulkan keluhan serupa untuk melihat pola. Tunda balasan beberapa saat bila kamu sedang emosi.',
          'Fakta x Emosi', 'Balasan yang dibuat saat marah jarang membantu dan sering memperburuk keadaan.',
          'Dibalas Saat Emosi (ilustrasi)', 'Seorang pemilik membalas ulasan pedas dengan nada tinggi. Tangkapan layarnya beredar. Berikutnya ia menunggu dan mengecek fakta dulu.',
          'Pisahkan fakta dari emosi, cari pola.',
          ['Tulis fakta yang bisa dicek.', 'Cek catatan internal.', 'Cari keluhan serupa.'],
          {
            title: 'Dilema Ulasan Pedas', context: 'Ada ulasan satu bintang yang membuatmu sangat kesal.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menenangkan diri, mengecek fakta dan catatan, lalu membalas.', 'Balasan tenang dan tepat.', 'Tunda dan cek.'],
              ['Langsung membalas dengan marah.', 'Memperburuk keadaan.', 'Jangan.'],
              ['Menghapus tanpa menanggapi.', 'Masalah tetap.', 'Tanggapi.'],
            ],
          },
          [
            ['Sebelum membalas sebaiknya...', ['Marah dulu', 'Cek fakta', 'Menghapus', 'Menyerang'], 1, 'Fakta.'],
            ['Keluhan serupa berulang menunjukkan...', ['Kebetulan', 'Pola yang perlu diperbaiki', 'Tidak ada', 'Pelanggan iseng'], 1, 'Pola.'],
          ],
        ),
        lesson(
          'rk-2-balas', 'Membalas Ulasan Buruk Secara Terbuka', 'Pemula', '6 min',
          'Balasan publik ditujukan juga kepada calon pelanggan yang membaca. Singkat, sopan, mengakui, dan menawarkan penyelesaian.',
          'Struktur Balasan Publik',
          'Seperti menjawab di depan ruangan: yang menilai bukan hanya penanya.',
          'Ucapkan terima kasih, akui kekecewaan, jelaskan singkat bila ada fakta penting tanpa menyalahkan, tawarkan penyelesaian, dan ajak lanjut lewat pesan pribadi. Jangan membuka data pribadi pelanggan. Jangan berdebat panjang. Bila keluhan benar, akui dan perbaiki.',
          'Balasan x Penonton', 'Calon pelanggan menilai usahamu dari cara kamu menanggapi kritik.',
          'Balasan yang Meyakinkan (ilustrasi)', 'Sebuah kedai menjawab keluhan dengan permintaan maaf, tawaran mengganti, dan ajakan lanjut lewat pesan pribadi. Pembaca lain menilai kedai itu bertanggung jawab.',
          'Sopan, mengakui, menawarkan solusi.',
          ['Tulis templat balasan.', 'Jangan buka data pribadi.', 'Pindahkan detail ke pesan pribadi.'],
          {
            title: 'Dilema Ulasan yang Sebagian Keliru', context: 'Sebuah ulasan buruk sebagian benar dan sebagian keliru.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mengakui bagian yang benar, menjelaskan singkat yang keliru dengan sopan, dan menawarkan penyelesaian.', 'Terlihat adil dan bertanggung jawab.', 'Seimbang.'],
              ['Menyangkal semuanya.', 'Tampak defensif.', 'Jangan.'],
              ['Menyalahkan pelanggan.', 'Memperburuk.', 'Jangan.'],
            ],
          },
          [
            ['Balasan publik sebaiknya...', ['Berdebat panjang', 'Singkat dan sopan', 'Menyerang', 'Membuka data pelanggan'], 1, 'Sopan.'],
            ['Detail kasus sebaiknya...', ['Dibuka umum', 'Dilanjutkan lewat pesan pribadi', 'Dirahasiakan dari pelanggan', 'Dihapus'], 1, 'Privasi.'],
          ],
        ),
        lesson(
          'rk-3-viral', 'Ketika Kabar Buruk Menyebar Cepat', 'Menengah', '7 min',
          'Saat kabar buruk menyebar, kecepatan dan kejujuran penting. Pastikan fakta, tanggapi singkat, dan jangan memperkeruh.',
          'Respons Cepat Saat Viral',
          'Seperti api kecil: ditangani cepat dengan benar, tidak disiram bensin.',
          'Langkah: kumpulkan fakta secepatnya, tentukan satu juru bicara, sampaikan pernyataan singkat yang mengakui apa yang diketahui dan apa yang sedang diperiksa, lalu beri pembaruan berkala. Jangan menebak, menyalahkan pelapor, atau menghapus bukti. Bila kabar itu keliru, sampaikan klarifikasi dengan bukti secara tenang. Untuk tuduhan serius atau menyangkut hukum, konsultasikan ke advokat.',
          'Kecepatan x Akurasi', 'Diam terlalu lama memberi ruang bagi rumor, tetapi jawaban salah lebih buruk lagi.',
          'Pernyataan yang Terlalu Cepat dan Salah (ilustrasi)', 'Sebuah toko cepat membantah, lalu terbukti sebagian benar. Kepercayaan turun. Berikutnya ia mengatakan sedang memeriksa dan memberi pembaruan.',
          'Cepat tanggapi, akurat isinya, perbarui berkala.',
          ['Tunjuk satu juru bicara.', 'Tulis pernyataan awal singkat.', 'Jadwalkan pembaruan.'],
          {
            title: 'Dilema Kabar yang Belum Jelas', context: 'Sebuah unggahan menuduh produkmu bermasalah, dan kamu belum tahu kebenarannya.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menyatakan kamu sedang memeriksa, memeriksa fakta, dan memberi pembaruan.', 'Jujur dan menahan rumor.', 'Periksa dan perbarui.'],
              ['Membantah keras tanpa memeriksa.', 'Bisa terbukti salah.', 'Jangan.'],
              ['Diam total.', 'Rumor berkembang.', 'Tanggapi.'],
            ],
          },
          [
            ['Saat kabar belum jelas sebaiknya...', ['Membantah tanpa cek', 'Mengatakan sedang memeriksa', 'Diam selamanya', 'Menyerang pelapor'], 1, 'Jujur.'],
            ['Juru bicara sebaiknya...', ['Banyak orang berbeda', 'Satu orang', 'Tidak ada', 'Anonim'], 1, 'Satu suara.'],
          ],
        ),
      ],
    },
    {
      title: 'Meminta Maaf dan Memperbaiki',
      lessons: [
        lesson(
          'rk-4-maaf', 'Permintaan Maaf yang Efektif', 'Menengah', '6 min',
          'Permintaan maaf yang baik mengakui kesalahan, menyebut dampak, menjelaskan perbaikan, dan tidak mencari alasan.',
          'Unsur Permintaan Maaf',
          'Seperti memperbaiki pagar tetangga yang kamu rusak: bukan hanya bilang maaf, tetapi memperbaikinya.',
          'Unsur: pengakuan yang jelas, dampak pada pelanggan, tanggung jawab tanpa menyalahkan pihak lain, langkah perbaikan, dan langkah pencegahan. Hindari "maaf jika ada yang tersinggung". Jangan berjanji yang tidak bisa dipenuhi. Perhatikan: permintaan maaf bukan pengakuan hukum otomatis, tetapi untuk kasus yang berpotensi hukum konsultasikan dulu ke advokat.',
          'Maaf x Tindakan', 'Maaf tanpa perbaikan terdengar kosong.',
          'Maaf yang Tidak Meminta Maaf (ilustrasi)', 'Pernyataan "maaf jika ada yang kecewa" membuat pelanggan makin kesal. Pernyataan yang menyebut kesalahan dan perbaikan diterima lebih baik.',
          'Akui, perbaiki, cegah.',
          ['Tulis kesalahan dengan jelas.', 'Sebut langkah perbaikan.', 'Sebut langkah pencegahan.'],
          {
            title: 'Dilema Permintaan Maaf', context: 'Pengiriman terlambat membuat banyak pelanggan kecewa.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mengakui kesalahan, menyebut dampak, menawarkan perbaikan, dan menjelaskan pencegahan.', 'Pelanggan merasa dihargai.', 'Lengkap.'],
              ['Menulis "maaf jika ada yang kecewa".', 'Terdengar mengelak.', 'Hindari.'],
              ['Menyalahkan kurir.', 'Terdengar mencari alasan.', 'Ambil tanggung jawab.'],
            ],
          },
          [
            ['Permintaan maaf yang baik memuat...', ['Alasan saja', 'Pengakuan dan perbaikan', 'Serangan', 'Diam'], 1, 'Pengakuan dan perbaikan.'],
            ['"Maaf jika ada yang tersinggung" itu...', ['Efektif', 'Terdengar mengelak', 'Wajib', 'Hukum'], 1, 'Mengelak.'],
          ],
        ),
        lesson(
          'rk-5-batas', 'Batas Etika: Tanpa Ulasan Palsu, Ancaman, atau Membuka Data', 'Menengah', '6 min',
          'Di bawah tekanan, godaan muncul: ulasan palsu, menekan pengulas, atau membongkar identitas. Semua itu merusak dan dapat berisiko hukum.',
          'Garis yang Tidak Dilewati',
          'Seperti pertandingan: menang dengan curang membuat kemenangannya tidak berarti.',
          'Jangan menulis ulasan palsu untuk diri sendiri atau menjatuhkan pesaing, jangan membayar atau menekan orang agar menghapus ulasan jujur, jangan mengancam, dan jangan membongkar identitas atau data pribadi pengulas. Ajukan laporan resmi lewat mekanisme platform bila ulasan jelas melanggar ketentuan. Untuk tuduhan palsu yang merugikan atau pencemaran nama baik, konsultasikan ke advokat sebelum bertindak; aturannya bisa kompleks.',
          'Etika x Risiko', 'Tindakan balas dendam bisa berubah menjadi masalah yang lebih besar daripada ulasannya.',
          'Ulasan Palsu yang Terbongkar (ilustrasi)', 'Sebuah usaha menambah ulasan bintang lima palsu. Setelah terbongkar, reputasinya jatuh lebih dalam daripada ulasan buruk yang dulu dikhawatirkannya.',
          'Hadapi kritik dengan cara jujur dan sah.',
          ['Larang ulasan palsu di tim.', 'Gunakan jalur laporan resmi.', 'Tanyakan advokat untuk tuduhan serius.'],
          {
            title: 'Dilema Ulasan Palsu', context: 'Seorang rekan menyarankan membuat beberapa ulasan bintang lima palsu untuk menutupi yang buruk.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menolak, memperbaiki masalah, dan mengundang pelanggan puas menulis ulasan jujur.', 'Reputasi yang nyata.', 'Jujur.'],
              ['Membuat ulasan palsu.', 'Menipu dan berisiko.', 'Jangan.'],
              ['Mengancam pengulas.', 'Memperburuk dan berisiko hukum.', 'Jangan.'],
            ],
          },
          [
            ['Ulasan palsu untuk diri sendiri itu...', ['Strategi sah', 'Menipu dan berisiko', 'Wajib', 'Aman'], 1, 'Jangan.'],
            ['Ulasan yang jelas melanggar ketentuan sebaiknya...', ['Diserang pengulasnya', 'Dilaporkan lewat jalur resmi', 'Dibalas dengan ancaman', 'Dibiarkan membesar'], 1, 'Jalur resmi.'],
          ],
        ),
        lesson(
          'rk-6-perbaiki', 'Memperbaiki Akar Masalah, Bukan Hanya Citra', 'Menengah', '6 min',
          'Balasan bagus tidak menggantikan perbaikan. Gunakan keluhan sebagai data untuk memperbaiki proses.',
          'Dari Keluhan ke Perbaikan',
          'Seperti menambal atap bocor: mengepel lantai tidak menghentikan hujan.',
          'Kelompokkan keluhan berdasarkan penyebab: produk, layanan, pengiriman, harga, atau komunikasi. Cari penyebab yang paling sering. Ilustrasi: dari 40 keluhan, 20 soal keterlambatan, yaitu 50%. Perbaiki penyebab terbesar dulu, tetapkan penanggung jawab dan tenggat, lalu cek apakah keluhan turun. Beri tahu pelanggan bahwa kamu sudah memperbaiki.',
          'Keluhan x Prioritas', 'Memperbaiki penyebab terbesar memberi dampak paling besar per usaha.',
          'Tiap Minggu Kebakaran yang Sama (ilustrasi)', 'Sebuah usaha terus meminta maaf soal keterlambatan yang sama. Setelah mengubah jadwal pengemasan, keluhan turun.',
          'Kelompokkan, prioritaskan, perbaiki, ukur.',
          ['Kelompokkan keluhan bulan ini.', 'Pilih penyebab terbesar.', 'Cek hasilnya bulan depan.'],
          {
            title: 'Dilema Hanya Merapikan Citra', context: 'Keluhan keterlambatan terus berulang, tetapi kamu hanya membalas dengan permintaan maaf.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mencari penyebab terbesar dan memperbaiki prosesnya, lalu mengukur hasilnya.', 'Keluhan berkurang.', 'Akar masalah.'],
              ['Terus meminta maaf saja.', 'Masalah menetap.', 'Tidak cukup.'],
              ['Mengabaikan keluhan.', 'Pelanggan pergi.', 'Jangan.'],
            ],
          },
          [
            ['20 dari 40 keluhan adalah soal keterlambatan. Persentasenya...', ['25%', '40%', '50%', '75%'], 2, '20/40.'],
            ['Keluhan sebaiknya diperlakukan sebagai...', ['Gangguan', 'Data perbaikan', 'Serangan', 'Kebetulan'], 1, 'Data.'],
          ],
        ),
      ],
    },
    {
      title: 'Tim dan Pemulihan',
      lessons: [
        lesson(
          'rk-7-tim', 'Menyiapkan Tim dan Panduan Sebelum Krisis', 'Menengah', '6 min',
          'Krisis lebih mudah ditangani bila peran dan langkah sudah disepakati sebelumnya.',
          'Kesiapan Krisis',
          'Seperti latihan evakuasi: saat bunyi alarm, semua tahu harus melakukan apa.',
          'Tulis panduan satu halaman: siapa yang memantau ulasan, siapa juru bicara, siapa yang mengambil keputusan, kata-kata yang boleh dan tidak boleh dipakai, dan kapan harus berkonsultasi ke advokat. Latih tim membalas dengan nada yang sama. Pantau ulasan dan sebutan secara rutin. Tentukan siapa yang berhak mengeluarkan kompensasi dan batasnya.',
          'Persiapan x Kecepatan', 'Tim yang siap bertindak lebih cepat dan lebih konsisten.',
          'Semua Orang Menjawab Berbeda (ilustrasi)', 'Tiga staf membalas keluhan yang sama dengan tiga nada berbeda. Setelah ada panduan dan satu juru bicara, balasannya konsisten.',
          'Siapkan peran dan panduan sebelum dibutuhkan.',
          ['Tulis panduan satu halaman.', 'Tunjuk juru bicara.', 'Latih dengan satu simulasi.'],
          {
            title: 'Dilema Tanpa Panduan', context: 'Timmu menjawab keluhan dengan cara berbeda-beda dan kadang saling bertentangan.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menyusun panduan singkat, menunjuk juru bicara, dan melatih tim.', 'Balasan konsisten dan cepat.', 'Siapkan.'],
              ['Membiarkan masing-masing.', 'Tidak konsisten.', 'Berisiko.'],
              ['Melarang semua membalas.', 'Keluhan menumpuk.', 'Atur perannya.'],
            ],
          },
          [
            ['Panduan krisis sebaiknya dibuat...', ['Saat krisis', 'Sebelum krisis', 'Tidak perlu', 'Setelah bangkrut'], 1, 'Siap lebih dulu.'],
            ['Kompensasi sebaiknya...', ['Diberikan siapa saja', 'Punya batas dan penanggung jawab', 'Dihindari', 'Dirahasiakan'], 1, 'Aturan jelas.'],
          ],
        ),
        lesson(
          'rk-8-pulih', 'Memulihkan Kepercayaan dalam Jangka Panjang', 'Mahir', '7 min',
          'Kepercayaan pulih lewat konsistensi, bukan satu pernyataan. Tunjukkan perubahan nyata dan biarkan waktu serta pelanggan puas yang berbicara.',
          'Pemulihan Reputasi',
          'Seperti menabung: kepercayaan dibangun sedikit demi sedikit, bukan sekali setoran besar.',
          'Setelah krisis, umumkan perbaikan yang sudah dilakukan, bukan hanya rencana. Pantau keluhan dan kepuasan. Undang pelanggan yang puas untuk berbagi pengalaman jujur tanpa imbalan yang menekan. Bagikan proses dan perbaikan secara terbuka. Ilustrasi: rata-rata nilai 3,8 naik ke 4,3 setelah memperbaiki penyebab utama, kenaikan 0,5 poin. Belajar dari krisis dan perbarui panduan. Untuk sengketa hukum atau data pribadi, tanyakan ke advokat.',
          'Konsistensi x Waktu', 'Perbaikan yang terbukti berulang lebih meyakinkan daripada kata-kata.',
          'Dua Tahun Konsisten (ilustrasi)', 'Setelah keluhan besar, sebuah usaha memperbaiki prosesnya dan menjaga mutu. Beberapa bulan kemudian ulasan mulai membaik dan pelanggan lama kembali.',
          'Perbaikan nyata dan konsistensi.',
          ['Umumkan perbaikan yang sudah selesai.', 'Pantau nilai kepuasan.', 'Perbarui panduan krisis.'],
          {
            title: 'Dilema Pemulihan Cepat', context: 'Setelah krisis, kamu ingin segera "menghapus" jejaknya dengan promosi besar.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memperbaiki proses, menjaga mutu secara konsisten, dan membiarkan pelanggan puas membangun kembali kepercayaan.', 'Pemulihan tahan lama.', 'Konsisten.'],
              ['Mengalihkan perhatian dengan promosi besar saja.', 'Masalah tidak selesai.', 'Tidak cukup.'],
              ['Menghapus semua jejak.', 'Tampak menyembunyikan.', 'Jangan.'],
            ],
          },
          [
            ['Nilai naik dari 3,8 ke 4,3. Kenaikannya...', ['0,3', '0,5', '0,8', '1,0'], 1, '4,3-3,8.'],
            ['Kepercayaan pulih terutama lewat...', ['Pernyataan sekali', 'Perbaikan konsisten', 'Menyembunyikan', 'Ancaman'], 1, 'Konsisten.'],
          ],
        ),
      ],
    },
  ],
});
