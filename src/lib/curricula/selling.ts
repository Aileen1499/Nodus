import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum tentang menjual dengan jujur, bukan nasihat hukum periklanan. Angka (harga, klik, konversi, biaya)
// adalah ilustrasi hitung. Jalur ini mengajarkan komunikasi yang jelas dan jujur; tidak mengajarkan klaim palsu,
// testimoni rekaan, tekanan menyesatkan, atau janji hasil yang tak bisa dibuktikan, karena itu merugikan
// konsumen dan dapat melanggar aturan perlindungan konsumen dan periklanan yang berlaku. Kerangka dikutip
// dengan penulis dan tahunnya, tanpa klaim afiliasi.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Psikologi']);

export const SELLING_CURRICULUM = buildPath({
  id: 'curriculum-penjualan-copywriting',
  topic: 'Penjualan dan Copywriting: Menjual dengan Jujur dan Jelas',
  description:
    'Delapan pelajaran menjual tanpa memaksa dan menulis pesan yang jelas: memahami masalah pelanggan, merumuskan nilai, menyusun pesan, copywriting yang jujur, bertanya dalam percakapan penjualan, menjawab keberatan, menutup dan menindaklanjuti, serta mengukur hasil dari corong penjualan. Dengan contoh hitung ilustrasi dan batas etika yang tegas.',
  stages: [
    {
      title: 'Memahami Pelanggan dan Nilai',
      lessons: [
        lesson(
          'pj-1-masalah', 'Menjual Dimulai dari Masalah Pelanggan, Bukan dari Produkmu', 'Pemula', '6 min',
          'Orang tidak membeli produk; mereka membeli kemajuan dalam pekerjaan atau masalah yang sedang mereka hadapi. Penjual yang paham masalahnya tidak perlu memaksa.',
          'Jobs To Be Done',
          'Orang tidak membeli bor karena ingin bor, tetapi karena ingin lubang di dinding, dan sebenarnya karena ingin rak terpasang rapi. Semakin dekat kamu dengan tujuan akhirnya, semakin kuat pesanmu.',
          'Clayton Christensen dan koleganya mempopulerkan kerangka Jobs To Be Done: pelanggan "mempekerjakan" produk untuk menyelesaikan pekerjaan tertentu dalam situasi tertentu. Theodore Levitt (1960) dalam Marketing Myopia mengingatkan bahwa bisnis sering terlalu fokus pada produknya, bukan kebutuhan pelanggan. Praktiknya: sebelum menawar, tanyakan situasi, tujuan, hambatan, dan cara mereka menyelesaikannya sekarang. Penjual yang mengetahui hal ini dapat menunjukkan bagaimana produknya membantu, atau jujur mengatakan produknya tidak cocok, yang membangun kepercayaan jangka panjang.',
          'Penjualan x Empati', 'Mendengar dengan sungguh-sungguh sering lebih menjual daripada presentasi yang rapi, karena pelanggan merasa dipahami, bukan dikejar.',
          'Bukan Soal Mesin Kopi (ilustrasi)', 'Seorang penjual mesin kopi bertanya kepada pemilik kantor apa masalahnya. Ternyata masalahnya karyawan sering keluar membeli kopi dan kembali terlambat. Penjual menawarkan paket sederhana yang menyelesaikan masalah itu, bukan mesin termahal.',
          'Tanya dulu pekerjaan apa yang ingin diselesaikan pelanggan.',
          ['Tulis tiga situasi nyata saat pelangganmu membutuhkan produkmu.', 'Tulis hambatan terbesar mereka dalam situasi itu.', 'Siapkan tiga pertanyaan untuk menggali situasi sebelum menawarkan.'],
          {
            title: 'Dilema Pelanggan yang Tidak Cocok', context: 'Calon pelanggan ingin membeli produk termahalmu, tetapi dari ceritanya, paket yang lebih murah lebih sesuai kebutuhannya.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menyarankan paket yang sesuai kebutuhannya dan menjelaskan alasannya dengan jujur.', 'Kamu membangun kepercayaan dan kemungkinan pembelian ulang.', 'Pelanggan yang dilayani jujur cenderung kembali.'],
              ['Menjual yang termahal karena marginnya besar.', 'Pelanggan bisa kecewa dan tidak kembali.', 'Keuntungan sesaat merugikan hubungan.'],
              ['Menolak menjual apa pun.', 'Kamu kehilangan penjualan yang wajar.', 'Cukup rekomendasikan yang sesuai.'],
            ],
          },
          [
            ['Menurut kerangka Jobs To Be Done, pelanggan membeli produk untuk...', ['Menyenangkan penjual', 'Menyelesaikan pekerjaan atau masalah tertentu', 'Mengoleksi merek', 'Menghabiskan uang'], 1, 'Produk "dipekerjakan" untuk suatu tujuan.'],
            ['Langkah pertama yang baik sebelum menawarkan produk adalah...', ['Menyebut harga', 'Menggali situasi dan masalah pelanggan', 'Menunjukkan semua fitur', 'Memberi diskon'], 1, 'Pemahaman mengarahkan penawaran yang tepat.'],
          ],
        ),
        lesson(
          'pj-2-nilai', 'Fitur, Manfaat, dan Hasil: Merumuskan Nilai dalam Satu Kalimat', 'Pemula', '6 min',
          'Fitur menjelaskan apa yang produk punya, manfaat menjelaskan apa yang dilakukannya, dan hasil menjelaskan perbedaan dalam hidup pelanggan. Pesan yang kuat bergerak dari fitur ke hasil.',
          'Fitur-Manfaat-Hasil',
          'Fitur adalah daftar bahan, manfaat adalah rasa di lidah, dan hasil adalah makan malam yang membuat keluarga berkumpul dengan senang.',
          'Contoh ilustrasi: aplikasi pembukuan. Fitur: laporan otomatis. Manfaat: tidak perlu menghitung manual tiap akhir bulan. Hasil: pemilik tahu untung ruginya dan punya waktu untuk keluarga. Rumuskan nilai dalam satu kalimat: untuk siapa, masalah apa, hasil apa, dan apa bedanya dari alternatif. Kalimat nilai harus bisa dibuktikan; jangan menjanjikan hasil yang tidak bisa kamu penuhi atau tidak bisa kamu perlihatkan buktinya. Uji kalimatmu: bila pelanggan bisa menjawab "jadi apa yang saya dapat?" dari kalimat itu, kamu berhasil.',
          'Nilai x Bahasa Pelanggan', 'Pelanggan menilai berdasarkan kata-katanya sendiri, bukan istilah teknis kita. Dengarkan kata yang mereka pakai dan gunakan kembali.',
          'Dari Spesifikasi ke Cerita (ilustrasi)', 'Pemilik toko lampu mengganti kalimat "lampu LED 9 watt" menjadi "ruang tamu lebih terang dengan tagihan listrik yang lebih ringan". Ia menambahkan angka hemat berdasarkan label produk, bukan klaim buatan.',
          'Ubah fitur menjadi hasil yang bisa dibuktikan.',
          ['Tulis tiga fitur produkmu lalu manfaat dan hasilnya.', 'Rumuskan kalimat nilai satu baris.', 'Uji ke tiga pelanggan: apakah mereka paham apa yang mereka dapat?'],
          {
            title: 'Dilema Janji Besar', context: 'Kamu ingin menulis janji yang sangat besar agar pesanmu menarik, tetapi belum bisa membuktikannya.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menulis hasil yang realistis dan bisa kamu buktikan, dengan data atau contoh nyata.', 'Pesanmu kredibel dan aman.', 'Klaim yang terbukti membangun kepercayaan.'],
              ['Menjanjikan hasil besar tanpa bukti.', 'Pelanggan kecewa dan kamu berisiko melanggar aturan.', 'Klaim menyesatkan merugikan konsumen dan bisa melanggar hukum.'],
              ['Tidak menyebut hasil sama sekali.', 'Pesanmu hambar.', 'Hasil yang jujur tetap perlu disampaikan.'],
            ],
          },
          [
            ['Hasil dalam kerangka fitur-manfaat-hasil adalah...', ['Daftar spesifikasi', 'Perbedaan nyata dalam hidup atau pekerjaan pelanggan', 'Harga', 'Nama produk'], 1, 'Hasil menjawab "jadi apa yang saya dapat?".'],
            ['Klaim dalam pesan penjualan sebaiknya...', ['Sebesar mungkin', 'Bisa dibuktikan dan jujur', 'Tidak perlu bukti', 'Meniru pesaing'], 1, 'Bukti menjaga kepercayaan dan kepatuhan.'],
          ],
        ),
        lesson(
          'pj-3-struktur', 'Struktur Pesan: Perhatian, Minat, Keinginan, Tindakan', 'Menengah', '7 min',
          'Pesan yang jelas biasanya mengikuti alur sederhana: menarik perhatian, membangun minat, menunjukkan nilai, dan mengajak bertindak. Alur ini membantu, tetapi isi yang jujur tetap yang utama.',
          'AIDA dan Masalah-Solusi',
          'Pesan penjualan seperti percakapan di pintu: ucapan yang membuat orang menoleh, alasan untuk mendengar, bukti bahwa kamu bisa membantu, dan ajakan yang mudah diikuti.',
          'AIDA (Attention, Interest, Desire, Action) dikaitkan dengan E. St. Elmo Lewis pada akhir abad ke-19 dan masih dipakai sebagai kerangka dasar. Alur lain yang lazim: masalah, dampaknya, lalu solusi. Gunakan dengan etika: sebut masalah yang memang dialami pelanggan dan jangan membesar-besarkan rasa takut. Setiap pesan sebaiknya punya satu tujuan dan satu ajakan bertindak yang jelas (misalnya "pesan sampel", "jadwalkan konsultasi"). Ajakan yang banyak membingungkan. Perhatikan juga kemudahan: semakin sedikit langkah untuk bertindak, semakin besar kemungkinan orang melakukannya.',
          'Struktur x Kejelasan', 'Struktur bukan trik; ia menolong pembaca yang sibuk memahami dengan cepat apa untungnya baginya.',
          'Satu Ajakan (ilustrasi)', 'Sebuah kedai memasang pengumuman dengan lima ajakan berbeda dan hampir tidak ada yang menanggapi. Setelah diubah menjadi satu ajakan "pesan lewat pesan singkat sebelum jam 10", jumlah pesanan harian meningkat.',
          'Satu pesan, satu tujuan, satu ajakan.',
          ['Tulis satu pesan dengan urutan perhatian, minat, nilai, ajakan.', 'Pastikan hanya ada satu ajakan bertindak.', 'Kurangi langkah yang diperlukan untuk bertindak.'],
          {
            title: 'Dilema Banyak Ajakan', context: 'Pesan promosimu mengajak orang membeli, mengikuti akun, mengisi survei, dan mengundang teman sekaligus.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Memilih satu tujuan utama dan satu ajakan yang paling jelas untuk pesan itu.', 'Pesanmu lebih fokus dan mudah ditanggapi.', 'Satu ajakan mengurangi kebingungan.'],
              ['Mempertahankan semuanya agar hasil maksimal.', 'Pembaca bingung dan tidak melakukan apa pun.', 'Terlalu banyak pilihan menurunkan tindakan.'],
              ['Menghapus semua ajakan.', 'Pembaca tidak tahu langkah berikutnya.', 'Ajakan yang jelas diperlukan.'],
            ],
          },
          [
            ['AIDA singkatan dari...', ['Attention, Interest, Desire, Action', 'Ask, Inform, Decide, Act', 'Apply, Invest, Design, Adjust', 'Aim, Imagine, Do, Analyze'], 0, 'Perhatian, minat, keinginan, tindakan.'],
            ['Pesan yang baik sebaiknya memiliki...', ['Banyak ajakan sekaligus', 'Satu ajakan bertindak yang jelas', 'Tanpa ajakan', 'Ajakan tersembunyi'], 1, 'Satu ajakan mengurangi kebingungan.'],
          ],
        ),
      ],
    },
    {
      title: 'Menulis dan Berbicara',
      lessons: [
        lesson(
          'pj-4-copy', 'Copywriting yang Jujur: Jelas, Spesifik, dan Terbukti', 'Menengah', '7 min',
          'Tulisan penjualan yang baik jelas, spesifik, dan didukung bukti. Hindari klaim berlebihan, testimoni rekaan, dan janji yang tak bisa dipenuhi; selain merusak kepercayaan, itu dapat berujung masalah hukum.',
          'Jelas, Spesifik, Terbukti',
          'Copy yang baik seperti penjual yang jujur di pasar: menyebut apa adanya, memberi contoh, dan membiarkan barangnya bicara.',
          'Prinsip dasar: judul yang menyatakan manfaat dengan jelas, kalimat pendek, angka dan contoh spesifik, serta bukti seperti ulasan asli, data uji, atau jaminan yang benar-benar kamu berikan. David Ogilvy (Confessions of an Advertising Man, 1963) menekankan riset dan kejelasan, dan bahwa iklan sebaiknya jujur kepada pembaca yang cerdas. Jangan membuat testimoni palsu, mengaku bersertifikat bila tidak, memakai foto "sebelum dan sesudah" yang direkayasa, atau menjanjikan hasil pasti. Aturan perlindungan konsumen dan periklanan melarang informasi yang menyesatkan; tanyakan kepada penasihat hukum bila ragu. Minta izin sebelum memakai ulasan atau foto pelanggan.',
          'Copy x Kepercayaan', 'Satu klaim yang terbukti palsu dapat menghapus kepercayaan yang dibangun bertahun-tahun, apalagi di era tangkapan layar dan ulasan publik.',
          'Dua Iklan Kedai (ilustrasi)', 'Satu kedai menulis "kopi terenak sedunia". Kedai lain menulis "biji kopi disangrai tiap Selasa, dijual maksimal dua minggu setelahnya". Yang kedua lebih spesifik, bisa diperiksa, dan lebih dipercaya.',
          'Ganti klaim besar dengan fakta spesifik yang bisa dibuktikan.',
          ['Tulis ulang satu klaim besar menjadi fakta spesifik.', 'Kumpulkan ulasan asli dengan izin pelanggan.', 'Periksa semua klaim di materi promosimu terhadap bukti.'],
          {
            title: 'Dilema Testimoni', context: 'Produkmu baru dan belum punya ulasan. Temanmu menyarankan menulis testimoni sendiri supaya terlihat laris.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menolak, menawarkan sampel kepada pelanggan awal, dan meminta ulasan asli dengan izin mereka.', 'Kamu membangun bukti yang sah.', 'Testimoni palsu merusak kepercayaan dan dapat melanggar aturan.'],
              ['Menulis testimoni sendiri dengan nama samaran.', 'Jika terbongkar, reputasi hancur dan ada risiko hukum.', 'Itu penipuan terhadap konsumen.'],
              ['Menunda berjualan sampai ada banyak ulasan.', 'Kamu kehilangan waktu.', 'Mulailah dengan pelanggan awal.'],
            ],
          },
          [
            ['Tulisan penjualan yang baik bersifat...', ['Berlebihan dan penuh janji', 'Jelas, spesifik, dan terbukti', 'Penuh istilah teknis', 'Tanpa bukti'], 1, 'Bukti dan kejelasan membangun kepercayaan.'],
            ['Membuat testimoni palsu...', ['Diperbolehkan bila untuk usaha baru', 'Tidak jujur, merusak kepercayaan, dan berisiko hukum', 'Tidak bermasalah', 'Wajib'], 1, 'Informasi menyesatkan dilarang aturan perlindungan konsumen.'],
          ],
        ),
        lesson(
          'pj-5-tanya', 'Percakapan Penjualan: Bertanya Lebih Banyak daripada Bicara', 'Menengah', '7 min',
          'Percakapan penjualan yang baik berpusat pada pertanyaan: situasi, masalah, dampaknya, dan manfaat solusi. Pelanggan yang menjelaskan masalahnya sendiri lebih yakin pada solusinya.',
          'Pertanyaan SPIN',
          'Seperti dokter yang bertanya dulu tentang keluhan sebelum meresepkan, penjual yang baik bertanya dulu sebelum menawarkan.',
          'Neil Rackham (SPIN Selling, 1988) menggambarkan empat jenis pertanyaan: Situasi (kondisi sekarang), Masalah (kesulitan yang dialami), Implikasi (dampak bila masalah dibiarkan), dan Kebutuhan-manfaat (nilai bila masalah teratasi). Contoh: "bagaimana Anda mencatat penjualan sekarang?" (situasi), "apa yang sulit dari cara itu?" (masalah), "apa dampaknya pada laporan akhir bulan?" (implikasi), "bagaimana bila laporan otomatis?" (kebutuhan-manfaat). Gunakan dengan tulus, jangan menekan atau membuat orang takut. Mendengar aktif dan merangkum jawaban menunjukkan kamu peduli.',
          'Bertanya x Kendali yang Sehat', 'Orang yang menjelaskan masalahnya sendiri biasanya lebih termotivasi menyelesaikannya, tanpa perlu didorong.',
          'Empat Pertanyaan (ilustrasi)', 'Penjual perangkat kasir menanyakan cara pelanggan mencatat penjualan, kesulitannya, dan dampaknya. Pemilik toko menyadari sendiri bahwa selisih stok sering terjadi. Penjual lalu menjelaskan fitur yang relevan saja.',
          'Rangkum jawaban pelanggan sebelum menawarkan solusi.',
          ['Tulis dua pertanyaan untuk tiap jenis SPIN.', 'Latih bertanya tanpa menyela dengan teman.', 'Rangkum dengan kalimatmu sebelum menjawab.'],
          {
            title: 'Dilema Penjelasan Panjang', context: 'Kamu bersemangat dan ingin langsung menjelaskan semua fitur sebelum pelanggan selesai bicara.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menahan diri, bertanya, mendengar, dan merangkum masalah mereka sebelum menjelaskan fitur yang relevan.', 'Pelanggan merasa didengar dan pesananmu tepat.', 'Pertanyaan membuka kebutuhan yang sebenarnya.'],
              ['Menjelaskan semua fitur sekarang.', 'Pelanggan kewalahan dan tidak merasa dipahami.', 'Fitur yang tidak relevan membosankan.'],
              ['Diam dan menunggu mereka bertanya.', 'Percakapan tidak bergerak.', 'Kamu perlu memandu dengan pertanyaan.'],
            ],
          },
          [
            ['Huruf S dalam SPIN pertama adalah...', ['Solusi', 'Situasi', 'Skor', 'Strategi'], 1, 'Situasi: kondisi pelanggan saat ini.'],
            ['Pertanyaan implikasi menanyakan...', ['Harga', 'Dampak bila masalah dibiarkan', 'Nama pesaing', 'Warna produk'], 1, 'Implikasi menggali dampak masalah.'],
          ],
        ),
        lesson(
          'pj-6-keberatan', 'Menjawab Keberatan, Terutama Soal Harga', 'Mahir', '8 min',
          'Keberatan adalah informasi, bukan penolakan. Pahami alasan di baliknya, bandingkan harga dengan nilai dan biaya membiarkan masalah, dan jangan menekan.',
          'Harga vs Nilai',
          'Keberatan harga seperti pertanyaan "mengapa mahal?" yang sebenarnya bermakna "yakinkan saya bahwa ini sepadan". Jawabannya adalah bukti nilai, bukan diskon.',
          'Langkah: dengarkan penuh, akui kekhawatirannya, tanyakan apa yang melatarinya, lalu tunjukkan nilai. Contoh ilustrasi: layanan Rp 1,2 juta. Pelanggan menghadapi masalah yang membuatnya rugi sekitar Rp 500 ribu per bulan. Dalam enam bulan, biaya masalah itu Rp 3 juta, sehingga layanan Rp 1,2 juta menghemat sekitar Rp 1,8 juta bila memang menuntaskan masalah (angka ini harus dihitung dari kondisi pelanggan, bukan dikarang). Jika memang tidak cocok atau anggarannya tidak ada, terima dengan baik. Memberi diskon sebelum menggali alasan melatih pelanggan menawar dan merusak margin. Bila memberi keringanan, tukarkan dengan sesuatu, misalnya pembayaran lebih cepat atau paket yang lebih kecil.',
          'Keberatan x Kejujuran', 'Menjawab keberatan dengan angka yang jujur lebih meyakinkan daripada janji. Jangan meyakinkan seseorang membeli sesuatu yang tidak sanggup atau tidak perlu dibelinya.',
          'Bukan Soal Harga (ilustrasi)', 'Pelanggan mengeluh harga mahal. Setelah ditanya, ternyata ia khawatir layanannya tidak berhasil seperti penyedia sebelumnya. Penjual menawarkan masa percobaan terbatas dengan ukuran keberhasilan yang jelas, dan keberatan itu mencair.',
          'Tanyakan alasan di balik keberatan sebelum menjawab.',
          ['Daftar lima keberatan umum pelangganmu dan alasan sebenarnya.', 'Siapkan bukti nilai untuk tiap keberatan.', 'Tentukan batas diskon dan hal yang akan kamu minta sebagai imbalan.'],
          {
            title: 'Dilema Minta Diskon', context: 'Pelanggan berkata harga terlalu mahal dan meminta diskon besar.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menanyakan apa yang membuatnya ragu, menunjukkan nilai dengan hitungan jujur, dan menawarkan opsi seperti paket lebih kecil.', 'Kamu menjaga margin dan membuka solusi.', 'Keberatan harga sering berasal dari keraguan nilai.'],
              ['Langsung memberi diskon besar.', 'Margin terkikis dan pola buruk terbentuk.', 'Diskon tanpa tukar-menukar melatih tawar-menawar.'],
              ['Meyakinkan dengan klaim berlebihan agar ia membeli.', 'Pelanggan kecewa dan risiko keluhan naik.', 'Janji kosong merugikan semua pihak.'],
            ],
          },
          [
            ['Keberatan sebaiknya dipandang sebagai...', ['Penolakan akhir', 'Informasi tentang keraguan pelanggan', 'Serangan', 'Tanda menyerah'], 1, 'Keberatan memberi petunjuk apa yang perlu dijelaskan.'],
            ['Biaya masalah Rp 500 ribu per bulan selama 6 bulan sama dengan...', ['Rp 500 ribu', 'Rp 3 juta', 'Rp 6 juta', 'Rp 300 ribu'], 1, '500 ribu x 6 = Rp 3 juta.'],
          ],
        ),
      ],
    },
    {
      title: 'Menutup dan Mengukur',
      lessons: [
        lesson(
          'pj-7-tutup', 'Menutup dan Menindaklanjuti dengan Sopan dan Jelas', 'Menengah', '7 min',
          'Penutupan yang baik bukan tekanan, melainkan kejelasan tentang langkah berikutnya. Tindak lanjut yang sopan dan berguna menjaga peluang tetap hidup.',
          'Langkah Berikutnya yang Jelas',
          'Menutup penjualan seperti mengakhiri pertemuan dengan jadwal yang jelas: kedua pihak tahu apa yang terjadi selanjutnya, kapan, dan siapa yang melakukannya.',
          'Rangkum kesepakatan dan masalah yang akan diselesaikan, lalu tanyakan langkah berikutnya: "apakah kita mulai dari paket ini?" atau "kapan sebaiknya saya menghubungi lagi?". Bila pelanggan belum siap, sepakati tindak lanjut yang jelas daripada menekan. Tindak lanjut yang baik memberi sesuatu yang berguna (informasi relevan, jawaban atas pertanyaan), bukan sekadar "menanyakan kabar". Catat percakapan agar tidak mengulang pertanyaan. Hormati keputusan "tidak" dan jangan mengirim pesan berlebihan; hormati juga aturan perlindungan data pribadi saat menyimpan dan memakai kontak.',
          'Penutupan x Hormat', 'Orang yang dihormati keputusannya lebih mungkin kembali. Penolakan hari ini sering berubah menjadi pembelian nanti bila hubungannya terjaga.',
          'Tindak Lanjut yang Berguna (ilustrasi)', 'Setelah pertemuan, seorang penjual mengirim ringkasan percakapan dan satu artikel yang menjawab kekhawatiran pelanggan. Dua minggu kemudian, pelanggan menghubunginya sendiri.',
          'Tutup dengan langkah berikutnya yang jelas, bukan tekanan.',
          ['Tulis kalimat penutup yang menanyakan langkah berikutnya.', 'Siapkan satu konten berguna untuk tindak lanjut.', 'Buat catatan sederhana tiap percakapan dengan tanggal tindak lanjut.'],
          {
            title: 'Dilema Pelanggan Ragu', context: 'Pelanggan bilang akan memikirkannya dan belum memutuskan.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menanyakan apa yang perlu dipikirkan, menyepakati waktu tindak lanjut, dan mengirim informasi yang menjawab keraguannya.', 'Kamu menjaga hubungan tanpa menekan.', 'Tindak lanjut yang berguna dihargai.'],
              ['Menekan dengan batas waktu palsu.', 'Kepercayaan hilang dan ada risiko pelanggaran.', 'Tekanan palsu menyesatkan.'],
              ['Tidak menghubungi lagi.', 'Peluang hilang begitu saja.', 'Tindak lanjut yang sopan wajar.'],
            ],
          },
          [
            ['Penutupan yang baik berfokus pada...', ['Tekanan', 'Langkah berikutnya yang jelas', 'Diskon', 'Menyela pelanggan'], 1, 'Kejelasan membantu kedua pihak.'],
            ['Tindak lanjut yang baik...', ['Mengulang pertanyaan yang sama', 'Memberi sesuatu yang berguna bagi pelanggan', 'Mengirim pesan terus-menerus', 'Mengabaikan keputusan tidak'], 1, 'Tindak lanjut harus menambah nilai.'],
          ],
        ),
        lesson(
          'pj-8-corong', 'Mengukur Corong Penjualan dan Biaya Mendapatkan Pelanggan', 'Mahir', '8 min',
          'Ukur tiap tahap dari perhatian sampai pembelian: berapa yang melihat, berapa yang tertarik, berapa yang membeli, dan berapa biayanya. Dengan itu kamu tahu tahap mana yang perlu diperbaiki.',
          'Corong dan CAC',
          'Corong seperti saringan bertingkat: kamu ingin tahu di tahap mana paling banyak yang lolos atau hilang, supaya memperbaiki yang tepat.',
          'Contoh ilustrasi: iklan Rp 2 juta menghasilkan 1.000 klik. Dari situ 30 menghubungi (konversi 3%), dan 6 membeli (20% dari yang menghubungi). Biaya mendapatkan satu pelanggan (CAC) = Rp 2 juta / 6 = sekitar Rp 333 ribu. Bila margin kontribusi per pelanggan Rp 450 ribu, tiap pelanggan baru menutup biayanya dan menyisakan sekitar Rp 117 ribu pada pembelian pertama, belum termasuk pembelian ulang atau biaya lain. Bila yang terlemah ada di tahap menghubungi, perbaiki pesan dan halaman; bila ada di tahap membeli, perbaiki percakapan dan penawaran. Ukur dari data nyata dan jangan mengejar angka klik yang tidak menghasilkan penjualan. Kalkulator unit economics di tab Alat membantu menghitung kelayakannya.',
          'Corong x Fokus', 'Memperbaiki tahap yang paling lemah biasanya memberi hasil lebih besar daripada menambah anggaran iklan di semua tahap.',
          'Dua Angka yang Menyelamatkan (ilustrasi)', 'Pemilik toko daring menyadari klik banyak tetapi yang menghubungi sedikit. Ia memperbaiki halaman produk dan menambah keterangan harga, sehingga konversi naik tanpa menaikkan anggaran iklan.',
          'Ukur tiap tahap dan perbaiki yang terlemah dulu.',
          ['Buat tabel corong dengan angka tiap tahap dari data nyata.', 'Hitung biaya mendapatkan satu pelanggan.', 'Bandingkan dengan margin kontribusi per pelanggan.'],
          {
            title: 'Dilema Tambah Iklan', context: 'Penjualan stagnan dan kamu tergoda menggandakan anggaran iklan.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Memeriksa corong untuk menemukan tahap terlemah dan memperbaikinya dulu sebelum menambah anggaran.', 'Kamu memperbaiki akar masalah dengan biaya efisien.', 'Menambah iklan pada corong yang bocor memboroskan uang.'],
              ['Menggandakan anggaran iklan.', 'Biaya naik tanpa memperbaiki penyebabnya.', 'Lebih banyak traffic belum tentu lebih banyak penjualan.'],
              ['Menghentikan semua iklan.', 'Kamu kehilangan sumber pelanggan.', 'Perbaiki dulu sebelum memutuskan berhenti.'],
            ],
          },
          [
            ['Iklan Rp 2 juta menghasilkan 6 pembeli. Biaya per pelanggan sekitar...', ['Rp 33 ribu', 'Rp 333 ribu', 'Rp 3,3 juta', 'Rp 2 juta'], 1, '2.000.000 / 6 = Rp 333 ribu.'],
            ['Cara terbaik memakai corong penjualan adalah...', ['Menambah iklan di semua tahap', 'Menemukan tahap terlemah lalu memperbaikinya', 'Mengabaikan angka', 'Mengejar klik saja'], 1, 'Fokus pada kebocoran terbesar.'],
          ],
          'unit',
        ),
      ],
    },
  ],
});
