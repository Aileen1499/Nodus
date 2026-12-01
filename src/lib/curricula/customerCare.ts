import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum tentang layanan pelanggan, bukan nasihat hukum. Angka (respons survei, margin, tingkat pelanggan
// pergi, biaya) adalah ilustrasi hitung. Beberapa kerangka (SERVQUAL, NPS, efek pemulihan layanan) dikutip
// dengan penulis dan tahunnya dan diberi catatan bila bukti atau kritiknya beragam. Aturan perlindungan
// konsumen dan pelindungan data pribadi disebut secara umum, tanpa pasal.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Psikologi']);

export const CUSTOMER_CARE_CURRICULUM = buildPath({
  id: 'curriculum-layanan-loyalitas',
  topic: 'Layanan Pelanggan dan Loyalitas: Membuat Orang Kembali',
  description:
    'Delapan pelajaran agar pelanggan puas dan kembali: layanan sebagai bagian dari produk, memetakan perjalanan pelanggan, menangani keluhan, mengukur kepuasan, menghitung nilai pelanggan setia, merancang program loyalitas yang tidak merugikan, berkomunikasi lewat berbagai kanal, dan membangun budaya layanan. Dengan contoh hitung ilustrasi.',
  stages: [
    {
      title: 'Memahami Pengalaman Pelanggan',
      lessons: [
        lesson(
          'cs-1-ekspektasi', 'Layanan adalah Bagian dari Produk: Ekspektasi vs Kenyataan', 'Pemula', '6 min',
          'Pelanggan menilai kamu dengan membandingkan apa yang mereka harapkan dengan apa yang mereka alami. Kepuasan lahir dari kenyataan yang sebanding atau melebihi harapan, bukan dari janji yang terlalu tinggi.',
          'Kesenjangan Layanan',
          'Layanan seperti janji temu: pengalaman yang baik bukan soal siapa paling mewah, tetapi soal menepati yang dijanjikan dan sedikit lebih.',
          'A. Parasuraman, Valarie Zeithaml, dan Leonard Berry (1985, 1988) mengembangkan model kesenjangan layanan dan alat SERVQUAL yang menilai layanan dari beberapa dimensi, seperti keandalan, daya tanggap, jaminan, empati, dan bukti fisik. Pelajarannya sederhana: kepuasan ditentukan oleh selisih antara harapan dan pengalaman. Janji berlebihan menaikkan harapan dan menaikkan peluang kecewa. Praktik: janjikan hal yang pasti bisa kamu penuhi, lalu penuhi dengan konsisten; tepat waktu, jawaban jelas, dan sikap ramah sering lebih penting daripada fitur tambahan. Dimensi tersebut kerangka bantu, dan kritik terhadap pengukurannya ada; gunakan sebagai daftar periksa, bukan rumus pasti.',
          'Layanan x Psikologi Harapan', 'Pengalaman dinilai relatif terhadap harapan. Menurunkan janji yang berlebihan bisa meningkatkan kepuasan tanpa mengubah mutu sama sekali.',
          'Janji Dua Hari (ilustrasi)', 'Toko daring A menulis "tiba dalam dua hari" tetapi sering terlambat. Toko B menulis "tiba dalam tiga sampai lima hari" dan hampir selalu tepat waktu. Pelanggan B lebih puas walau pengiriman sebenarnya lebih lama.',
          'Janjikan yang pasti bisa dipenuhi.',
          ['Tulis tiga janji layananmu saat ini dan seberapa sering kamu memenuhinya.', 'Ubah janji yang sering gagal menjadi yang realistis.', 'Catat satu hal kecil yang bisa membuat pengalaman terasa lebih baik dari janji.'],
          {
            title: 'Dilema Janji Cepat', context: 'Pesaing menjanjikan pengiriman sangat cepat, dan kamu tergoda menyamai janjinya walau belum sanggup konsisten.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menjanjikan waktu yang realistis dan konsisten ditepati, lalu memperbaiki kecepatan bertahap.', 'Pelanggan puas karena harapan terpenuhi.', 'Janji yang ditepati membangun kepercayaan.'],
              ['Menyamai janji cepat tanpa kesiapan.', 'Keterlambatan membuat kecewa.', 'Janji tak terpenuhi merusak reputasi.'],
              ['Tidak berjanji apa pun.', 'Pelanggan tidak punya kepastian.', 'Kejelasan tetap diperlukan.'],
            ],
          },
          [
            ['Kepuasan pelanggan banyak ditentukan oleh...', ['Harga saja', 'Selisih antara harapan dan pengalaman', 'Warna kemasan', 'Jumlah iklan'], 1, 'Pengalaman dinilai terhadap harapan.'],
            ['SERVQUAL dikembangkan oleh...', ['Parasuraman, Zeithaml, dan Berry', 'Kahneman dan Tversky', 'Osterwalder dan Pigneur', 'Fisher dan Ury'], 0, 'Model kesenjangan layanan mereka mendasari SERVQUAL.'],
          ],
        ),
        lesson(
          'cs-2-perjalanan', 'Peta Perjalanan Pelanggan dan Momen Kebenaran', 'Pemula', '7 min',
          'Pelanggan mengalami usahamu sebagai rangkaian titik temu, dari menemukan, bertanya, membeli, menerima, sampai membutuhkan bantuan. Memetakannya menunjukkan titik yang paling menentukan.',
          'Customer Journey',
          'Peta perjalanan seperti denah rumah sakit bagi pasien: bukan hanya ruang dokter yang penting, tetapi juga pendaftaran, ruang tunggu, dan kamar obat.',
          'Jan Carlzon (Moments of Truth, 1987), dari maskapai SAS, mempopulerkan gagasan bahwa kesan pelanggan dibentuk oleh momen-momen singkat saat mereka berinteraksi langsung dengan perusahaan. Caranya: tulis tahap perjalanan pelanggan (menemukan, mempertimbangkan, membeli, menerima, memakai, meminta bantuan, kembali), catat apa yang dilakukan dan dirasakan pelanggan di tiap tahap, tandai titik yang membuat frustrasi, dan prioritaskan perbaikannya. Titik di mana pelanggan sering kecewa, misalnya proses pembayaran yang membingungkan atau sulit menghubungi penjual, biasanya paling murah diperbaiki dan paling terasa dampaknya.',
          'Perjalanan x Empati', 'Pemilik usaha sering melihat dari sudut dalam. Berjalan melewati prosesmu seperti pelanggan baru membuka hal yang tak pernah terlihat.',
          'Pembayaran yang Membingungkan (ilustrasi)', 'Pemilik toko daring mencoba membeli produknya sendiri dan menemukan langkah pembayaran terlalu panjang. Setelah disederhanakan, lebih banyak pelanggan menyelesaikan pembelian.',
          'Alami sendiri prosesmu sebagai pelanggan baru.',
          ['Gambar tujuh tahap perjalanan pelangganmu.', 'Tandai dua titik yang paling membuat frustrasi.', 'Coba proses pembelian sendiri dan catat hambatan.'],
          {
            title: 'Dilema Titik Lemah', context: 'Kamu tahu ada beberapa titik lemah di perjalanan pelanggan tetapi waktumu terbatas.',
            dilemma: 'Bagaimana kamu memprioritaskan?',
            choices: [
              ['Memperbaiki titik yang paling sering membuat pelanggan kecewa atau berhenti, terutama yang murah diperbaiki.', 'Dampak terbesar dengan usaha terkecil.', 'Fokus pada titik paling berpengaruh.'],
              ['Memperbaiki semuanya sekaligus.', 'Sumber daya tersebar dan tak ada yang selesai.', 'Prioritas diperlukan.'],
              ['Menunggu keluhan menumpuk.', 'Pelanggan keburu pergi.', 'Bertindaklah lebih awal.'],
            ],
          },
          [
            ['Peta perjalanan pelanggan berguna untuk...', ['Menghitung pajak', 'Menemukan titik yang membuat pelanggan frustrasi atau puas', 'Menentukan gaji', 'Mengganti merek'], 1, 'Ia menunjukkan titik temu yang menentukan pengalaman.'],
            ['Momen kebenaran menurut Carlzon adalah...', ['Rapat tahunan', 'Interaksi singkat yang membentuk kesan pelanggan', 'Laporan keuangan', 'Iklan televisi'], 1, 'Kesan dibentuk saat berinteraksi langsung.'],
          ],
        ),
        lesson(
          'cs-3-keluhan', 'Menangani Keluhan: Dengar, Akui, Selesaikan', 'Menengah', '7 min',
          'Keluhan adalah umpan balik gratis. Cara kamu menanganinya sering lebih menentukan daripada masalah itu sendiri: dengarkan, akui, selesaikan, dan belajar.',
          'Alur Penanganan Keluhan',
          'Keluhan seperti alarm kebakaran kecil: menyebalkan saat berbunyi, tetapi jauh lebih baik daripada api yang baru terlihat saat sudah besar.',
          'Alur praktis: dengarkan tanpa membantah, ucapkan simpati dan akui masalahnya tanpa menyalahkan, tanyakan hasil yang diharapkan, tawarkan solusi yang realistis dan kerjakan segera, lalu tindak lanjuti dan catat penyebabnya agar tidak terulang. Beberapa penelitian (antara lain McCollough dan Bharadwaj, 1992) mengusulkan "paradoks pemulihan layanan": pelanggan yang keluhannya diselesaikan dengan sangat baik kadang lebih puas daripada yang tak pernah mengalami masalah. Temuan ini diperdebatkan dan tidak selalu terulang, jadi jangan sengaja membuat masalah; anggap saja penyelesaian yang baik dapat memulihkan kepercayaan. Jangan menjanjikan kompensasi yang tidak bisa kamu penuhi, dan jawab keluhan publik dengan sopan dan ringkas.',
          'Keluhan x Rasa Dihargai', 'Orang yang merasa didengar cenderung lebih tenang. Sebagian besar kemarahan mereda saat mereka merasa dipahami.',
          'Salah Kirim yang Diselamatkan (ilustrasi)', 'Pelanggan menerima pesanan yang salah. Penjual meminta maaf, mengirim yang benar dengan cepat, dan menyertakan catatan singkat. Pelanggan menulis ulasan positif tentang kecepatan penanganannya.',
          'Respons cepat dan tulus sering lebih berharga daripada kompensasi besar.',
          ['Tulis alur penanganan keluhan lima langkah untuk timmu.', 'Siapkan tiga kalimat pengakuan yang tulus.', 'Catat penyebab tiap keluhan dalam sebulan dan cari pola.'],
          {
            title: 'Dilema Ulasan Pedas', context: 'Pelanggan menulis ulasan pedas di publik tentang kesalahanmu.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Membalas dengan sopan, mengakui masalahnya, menawarkan penyelesaian, dan mengajak membicarakan lebih lanjut secara pribadi.', 'Kamu terlihat bertanggung jawab di mata pembaca lain.', 'Balasan tenang menunjukkan kualitas layananmu.'],
              ['Membantah dan menyalahkan pelanggan.', 'Konflik membesar dan reputasi turun.', 'Pembaca lain menilai caramu merespons.'],
              ['Meminta teman menulis ulasan palsu untuk menutupi.', 'Itu menyesatkan dan berisiko.', 'Ulasan palsu merusak kepercayaan dan dapat melanggar aturan.'],
            ],
          },
          [
            ['Langkah pertama menangani keluhan adalah...', ['Membantah', 'Mendengarkan tanpa membantah', 'Memberi diskon', 'Mengabaikan'], 1, 'Mendengar menenangkan dan menggali informasi.'],
            ['Paradoks pemulihan layanan merupakan temuan yang...', ['Pasti benar selalu', 'Diperdebatkan dan tidak selalu terulang', 'Dilarang', 'Berlaku untuk semua'], 1, 'Bukti dan kritiknya beragam.'],
          ],
        ),
      ],
    },
    {
      title: 'Mengukur dan Menghitung Loyalitas',
      lessons: [
        lesson(
          'cs-4-ukur', 'Mengukur Kepuasan: CSAT, NPS, dan Pertanyaan Terbuka', 'Menengah', '7 min',
          'Ukur kepuasan dengan beberapa pertanyaan sederhana, tetapi jangan berhenti pada angka. Alasan di balik angka itulah yang memberi bahan perbaikan.',
          'NPS dan CSAT',
          'Skor kepuasan seperti suhu badan: angka memberi tanda ada atau tidaknya demam, tetapi untuk mengobati kamu perlu tahu penyebabnya.',
          'CSAT menanyakan kepuasan atas satu interaksi (misalnya skala 1 sampai 5). Net Promoter Score (Fred Reichheld, Harvard Business Review, 2003) menanyakan kemungkinan merekomendasikan pada skala 0 sampai 10: 9 sampai 10 adalah promotor, 7 sampai 8 pasif, dan 0 sampai 6 detraktor; NPS = persen promotor dikurangi persen detraktor. Contoh ilustrasi dari 100 respons: 50 promotor, 30 pasif, 20 detraktor, NPS = 50 - 20 = 30. NPS populer tetapi juga dikritik, misalnya soal ketepatan prediksi pertumbuhan dan perbedaan budaya dalam memberi nilai, jadi pakai sebagai salah satu alat. Selalu tambahkan pertanyaan terbuka: "apa alasan utama nilai Anda?". Pantau tren, bukan satu angka, dan tutup lingkaran dengan menindaklanjuti masukan.',
          'Ukur x Tindak Lanjut', 'Survei yang tidak ditindaklanjuti membuat pelanggan enggan mengisinya lagi. Kabari pelanggan apa yang berubah berkat masukan mereka.',
          'Alasan di Balik Angka (ilustrasi)', 'Sebuah kedai mendapat NPS stabil, tetapi pertanyaan terbuka berulang menyebut antrean lama pada jam makan siang. Setelah menambah satu kasir, skor dan ulasan membaik.',
          'Kumpulkan angka dan alasan, lalu bertindaklah.',
          ['Buat survei dua pertanyaan: skor dan alasan.', 'Hitung NPS dari sepuluh respons pertama.', 'Pilih satu masukan dan tindak lanjuti minggu ini.'],
          {
            title: 'Dilema Skor Bagus', context: 'Skor kepuasanmu tinggi, tetapi beberapa komentar terbuka menyebut masalah yang sama berulang.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menganggap komentar berulang sebagai sinyal penting dan memperbaikinya walau skor secara umum bagus.', 'Kamu mencegah masalah membesar.', 'Pola dalam komentar sering mendahului turunnya skor.'],
              ['Mengabaikan komentar karena skornya tinggi.', 'Masalah menumpuk diam-diam.', 'Skor rata-rata dapat menutupi masalah.'],
              ['Menyensor komentar negatif.', 'Kamu kehilangan informasi dan kepercayaan.', 'Menyembunyikan masukan tidak menyelesaikan.'],
            ],
          },
          [
            ['Dari 100 respons: 50 promotor, 30 pasif, 20 detraktor. NPS =', ['20', '30', '50', '70'], 1, '50% - 20% = 30.'],
            ['Pertanyaan terbuka dalam survei berguna untuk...', ['Menambah panjang survei', 'Mengetahui alasan di balik angka', 'Menggantikan skor', 'Menghindari pelanggan'], 1, 'Alasan memberi bahan perbaikan.'],
          ],
        ),
        lesson(
          'cs-5-ltv', 'Nilai Pelanggan Setia: Retensi, Churn, dan LTV', 'Menengah', '8 min',
          'Mempertahankan pelanggan lama sering lebih murah daripada mencari yang baru. Hitung nilai seumur hidup pelanggan dari margin dan tingkat pelanggan pergi (churn) agar tahu berapa wajar menghabiskan untuk menjaganya.',
          'LTV dan Churn',
          'Pelanggan setia seperti langganan ember air: kamu mengisi sekali tetapi terus mengalir, selama kebocorannya (churn) kecil.',
          'Churn adalah persentase pelanggan yang berhenti dalam suatu periode. Perkiraan umur pelanggan = 1 / churn. Contoh ilustrasi langganan bulanan: margin Rp 50.000 per pelanggan per bulan, churn 5% per bulan, umur sekitar 20 bulan, nilai seumur hidup (LTV) = 50.000 / 0,05 = Rp 1 juta. Bila biaya mendapatkan pelanggan Rp 300.000, rasio LTV/CAC sekitar 3,3. Bila churn turun menjadi 4%, umur 25 bulan dan LTV Rp 1,25 juta (rasio sekitar 4,2). Penurunan satu poin churn menaikkan LTV 25% tanpa menambah pelanggan baru. Ini model sederhana yang mengasumsikan margin dan churn konstan; pakai data nyata dan perbarui berkala. Kalkulator unit economics di tab Alat membantu mencoba angkanya.',
          'Retensi x Pertumbuhan', 'Menambal kebocoran sering memberi hasil lebih besar daripada menambah air. Memperbaiki retensi membuat setiap rupiah pemasaran lebih berharga.',
          'Kebocoran Satu Poin (ilustrasi)', 'Layanan langganan menurunkan churn dari 5% ke 4% dengan memperbaiki penyambutan pelanggan baru. Nilai tiap pelanggan naik seperempat tanpa menambah anggaran iklan.',
          'Ukur churn dan perbaiki penyebab pelanggan pergi.',
          ['Hitung churn bulananmu dari data nyata.', 'Hitung LTV dan bandingkan dengan biaya mendapatkan pelanggan.', 'Tanya lima pelanggan yang berhenti alasan mereka.'],
          {
            title: 'Dilema Iklan atau Retensi', context: 'Pertumbuhanmu melambat. Kamu bisa menambah iklan atau memperbaiki alasan pelanggan berhenti.',
            dilemma: 'Apa yang kamu dahulukan?',
            choices: [
              ['Menyelidiki alasan pelanggan pergi dan memperbaikinya, sambil menjaga iklan tetap efisien.', 'Setiap pelanggan baru bertahan lebih lama.', 'Menambal kebocoran meningkatkan nilai semua pelanggan.'],
              ['Menggandakan iklan tanpa memeriksa kebocoran.', 'Pelanggan baru ikut pergi dengan cepat.', 'Biaya iklan terbuang.'],
              ['Menurunkan harga besar-besaran.', 'Margin menyusut tanpa memperbaiki penyebab.', 'Diskon bukan obat semua masalah.'],
            ],
          },
          [
            ['Margin Rp 50.000 per bulan dan churn 5% per bulan memberi LTV...', ['Rp 250.000', 'Rp 1 juta', 'Rp 2,5 juta', 'Rp 10 juta'], 1, '50.000 / 0,05 = Rp 1 juta.'],
            ['Menurunkan churn dari 5% ke 4% menaikkan LTV sekitar...', ['5%', '25%', '50%', '100%'], 1, '1/0,04 = 25 bulan dibanding 20 bulan.'],
          ],
          'unit',
        ),
        lesson(
          'cs-6-loyalitas', 'Program Loyalitas yang Masuk Akal dan Tidak Merugikan', 'Menengah', '7 min',
          'Program loyalitas bekerja bila hadiahnya terasa dekat dan biayanya terhitung. Hitung diskon efektif, pilih hadiah yang murah bagimu tetapi berarti bagi pelanggan, dan jangan membuat aturan yang membingungkan.',
          'Goal-Gradient dan Biaya Hadiah',
          'Kartu stempel kopi bekerja karena orang makin bersemangat saat hadiah semakin dekat, seperti pelari yang mempercepat langkah di tikungan terakhir.',
          'Kivetz, Urminsky, dan Zheng (2006) meneliti kartu loyalitas kedai kopi dan menemukan bahwa orang mempercepat pembelian saat makin dekat ke hadiah (efek goal-gradient). Hitung biaya: "beli 10 gratis 1" berarti dari 11 produk, satu gratis, diskon efektif sekitar 1/11 = 9,1%. Pastikan margin kontribusimu mampu menanggungnya. Pilih hadiah yang biaya produksinya rendah tetapi bernilai bagi pelanggan, seperti akses awal atau layanan tambahan. Buat aturan sederhana dan jelas, termasuk masa berlaku, dan penuhi hadiah dengan konsisten. Jangan menjadikan hadiah bersifat menyesatkan atau menahan data pribadi pelanggan tanpa dasar yang sah; ikuti aturan pelindungan data pribadi dan perlindungan konsumen.',
          'Loyalitas x Kejelasan', 'Program rumit membuat pelanggan menyerah. Program sederhana dengan hadiah yang cepat terasa lebih efektif.',
          'Stempel Pertama Gratis (ilustrasi)', 'Sebuah kedai memberi kartu dengan dua stempel sudah terisi pada kunjungan pertama. Pelanggan merasa sudah memulai, dan lebih banyak yang menyelesaikan kartunya.',
          'Buat program sederhana dengan biaya hadiah yang sudah dihitung.',
          ['Hitung diskon efektif program yang kamu rencanakan.', 'Pilih satu hadiah murah bagimu tetapi bermakna bagi pelanggan.', 'Tulis aturannya dalam tiga kalimat.'],
          {
            title: 'Dilema Hadiah Besar', context: 'Kamu ingin menawarkan hadiah sangat besar agar program terlihat menarik.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menghitung diskon efektif dan memilih hadiah yang sanggup kamu tanggung dengan margin yang ada.', 'Program berkelanjutan dan menguntungkan.', 'Hadiah harus masuk dalam hitungan margin.'],
              ['Menjanjikan hadiah besar tanpa menghitung.', 'Program bisa merugikan usaha.', 'Hadiah tanpa hitungan berbahaya.'],
              ['Tidak ada program apa pun.', 'Kamu melewatkan cara mendorong kunjungan ulang.', 'Program kecil pun bisa membantu.'],
            ],
          },
          [
            ['Program beli 10 gratis 1 berarti diskon efektif sekitar...', ['1%', '9,1%', '10%', '50%'], 1, '1 gratis dari 11 produk = 1/11 = 9,1%.'],
            ['Efek goal-gradient berarti orang...', ['Mengurangi belanja', 'Mempercepat saat hadiah makin dekat', 'Melupakan program', 'Membenci hadiah'], 1, 'Dekat ke tujuan meningkatkan usaha.'],
          ],
        ),
      ],
    },
    {
      title: 'Kanal dan Budaya Layanan',
      lessons: [
        lesson(
          'cs-7-kanal', 'Berkomunikasi lewat Berbagai Kanal dengan Manusiawi dan Konsisten', 'Pemula', '6 min',
          'Pelanggan menghubungi lewat pesan, telepon, media sosial, atau langsung. Tetapkan standar waktu jawab, nada yang konsisten, dan cara mengalihkan percakapan tanpa membuat mereka mengulang cerita.',
          'Standar Respons',
          'Kanal komunikasi seperti pintu masuk toko: pelanggan boleh masuk lewat mana pun, tetapi sambutan di semua pintu sebaiknya sama ramahnya.',
          'Tentukan kanal yang benar-benar kamu layani dan tulis janji waktu jawab yang bisa dipenuhi (misalnya "dibalas dalam satu hari kerja"). Gunakan templat untuk pertanyaan umum, tetapi sesuaikan dengan nama dan situasi pelanggan agar tidak terdengar robotik. Catat riwayat percakapan supaya pelanggan tidak mengulang cerita ketika dialihkan ke orang lain. Bila memakai balasan otomatis atau chatbot, beri tahu bahwa itu otomatis dan sediakan jalan ke manusia. Lindungi data pribadi pelanggan: kumpulkan seperlunya, simpan dengan aman, dan ikuti aturan pelindungan data pribadi yang berlaku; tanyakan ke penasihat hukum untuk usaha yang mengelola banyak data.',
          'Kanal x Konsistensi', 'Pelanggan tidak peduli kanal mana yang kamu pakai; mereka peduli pada pengalaman yang mulus dan jawaban yang sama di mana pun.',
          'Cerita yang Tidak Perlu Diulang (ilustrasi)', 'Pelanggan menghubungi lewat pesan, lalu ditransfer ke telepon, dan harus menjelaskan ulang masalahnya. Setelah usaha mulai mencatat riwayat bersama, pelanggan hanya perlu bercerita sekali.',
          'Catat riwayat bersama dan tepati standar waktu jawab.',
          ['Tentukan kanal yang kamu layani dan janji waktu jawab.', 'Tulis lima templat jawaban yang manusiawi.', 'Buat catatan riwayat bersama sederhana.'],
          {
            title: 'Dilema Pesan Menumpuk', context: 'Pesan pelanggan dari banyak kanal menumpuk dan sering terlambat dibalas.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Mengurangi kanal ke yang sanggup dilayani, menetapkan waktu jawab realistis, dan memakai templat serta catatan bersama.', 'Pelanggan mendapat respons yang konsisten.', 'Lebih sedikit kanal yang dilayani baik lebih baik dari banyak yang diabaikan.'],
              ['Membuka semua kanal tanpa kesiapan.', 'Banyak pesan terabaikan.', 'Kanal tanpa pelayanan merugikan.'],
              ['Membalas hanya yang mudah.', 'Pelanggan lain merasa diabaikan.', 'Konsistensi penting.'],
            ],
          },
          [
            ['Janji waktu jawab sebaiknya...', ['Sangat singkat walau tak bisa dipenuhi', 'Realistis dan bisa dipenuhi', 'Tidak ada', 'Berubah-ubah'], 1, 'Janji realistis mengurangi kekecewaan.'],
            ['Bila memakai balasan otomatis, sebaiknya...', ['Menyamarkannya', 'Memberi tahu dan menyediakan jalan ke manusia', 'Mematikan semua jawaban', 'Menyembunyikan kontak'], 1, 'Transparansi menjaga kepercayaan.'],
          ],
        ),
        lesson(
          'cs-8-budaya', 'Membangun Budaya Layanan di Tim', 'Menengah', '7 min',
          'Layanan yang baik bukan hanya tugas satu orang. Tim yang paham standar, punya wewenang menyelesaikan masalah kecil, dan mendapat umpan balik rutin akan melayani lebih konsisten.',
          'Wewenang dan Standar',
          'Budaya layanan seperti resep keluarga: bila semua tahu rasa yang diharapkan dan boleh menyesuaikan takaran, hasilnya konsisten bahkan saat kamu tidak ada.',
          'Tetapkan beberapa standar layanan yang jelas (sapaan, waktu jawab, cara menangani keluhan) dan latih dengan contoh nyata. Beri tim wewenang menyelesaikan masalah kecil di tempat, misalnya mengganti pesanan salah atau memberi pengembalian dana sampai batas tertentu, sehingga pelanggan tidak menunggu persetujuan berlapis. Rayakan contoh baik, bahas kesalahan sebagai pembelajaran, bukan hukuman, dan ukur kepuasan tim karena karyawan yang kewalahan sulit melayani dengan baik. Contoh pemimpin yang melayani dengan sikap ramah dan jujur lebih berpengaruh daripada poster. Pastikan kebijakan sesuai aturan ketenagakerjaan dan perlindungan konsumen; tanyakan ke penasihat bila ragu.',
          'Budaya x Teladan', 'Tim meniru apa yang dilakukan pemilik. Cara kamu memperlakukan pelanggan dan tim menjadi standar yang sesungguhnya.',
          'Boleh Ganti Langsung (ilustrasi)', 'Sebuah toko memberi pegawai wewenang mengganti barang rusak tanpa persetujuan hingga batas nilai tertentu. Penanganan keluhan menjadi jauh lebih cepat, dan pelanggan lebih sering kembali.',
          'Beri tim standar jelas dan wewenang yang terbatas namun nyata.',
          ['Tulis tiga standar layanan untuk timmu.', 'Tentukan batas wewenang pegawai untuk menyelesaikan masalah kecil.', 'Jadwalkan pertemuan singkat mingguan untuk membahas pelajaran dari pelanggan.'],
          {
            title: 'Dilema Persetujuan Berlapis', context: 'Pegawaimu harus menunggu persetujuanmu untuk setiap penggantian kecil, sehingga pelanggan menunggu lama.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menetapkan batas nilai di mana pegawai boleh memutuskan sendiri dan melatih mereka memakainya dengan bijak.', 'Penanganan lebih cepat dan tim lebih percaya diri.', 'Wewenang terbatas mempercepat layanan.'],
              ['Tetap memegang semua keputusan.', 'Pelanggan menunggu dan kamu kewalahan.', 'Kontrol berlebihan memperlambat.'],
              ['Memberi wewenang tanpa batas.', 'Risiko penyalahgunaan dan kerugian.', 'Wewenang perlu batas dan pelatihan.'],
            ],
          },
          [
            ['Wewenang pegawai menyelesaikan masalah kecil sebaiknya...', ['Tanpa batas', 'Terbatas dan jelas', 'Tidak ada', 'Hanya untuk pemilik'], 1, 'Batas yang jelas menjaga kecepatan sekaligus kendali.'],
            ['Budaya layanan terbentuk terutama oleh...', ['Poster', 'Teladan dan standar yang dilatih', 'Slogan', 'Brosur'], 1, 'Tim meniru apa yang dicontohkan.'],
          ],
        ),
      ],
    },
  ],
});
