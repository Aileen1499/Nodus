import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum tentang memakai asisten AI generatif secara cermat dalam usaha kecil. Sengaja tidak menyebut produk,
// versi, atau harga tertentu karena cepat berubah; kemampuan dan kebijakan data berbeda tiap layanan dan perlu
// diperiksa pada layanan yang dipakai. Angka (menit, rupiah) adalah ilustrasi hitung. Bukan nasihat hukum; soal
// pelindungan data pribadi dan hak cipta, rujuk peraturan yang berlaku dan penasihat hukum.
const lesson = makeLesson('Data & Analitik', ['Data & Analitik', 'Bisnis']);

export const AI_LITERACY_CURRICULUM = buildPath({
  id: 'curriculum-literasi-ai-usaha',
  topic: 'Literasi AI untuk Pemilik Usaha: Memakai Asisten AI dengan Cermat',
  description:
    'Delapan pelajaran agar asisten AI membantu, bukan menyesatkan: apa yang bisa dan tidak bisa dilakukannya, menulis instruksi yang jelas, memeriksa hasil, menjaga kerahasiaan dan data pelanggan, pemakaian praktis, kejujuran dan hak cipta, analisis data dengan hati-hati, dan aturan pemakaian di tim. Tidak terikat produk tertentu, dengan contoh hitungan ilustrasi.',
  stages: [
    {
      title: 'Memahami dan Memerintah',
      lessons: [
        lesson(
          'ai-1-batas', 'Apa yang Bisa dan Tidak Bisa Dilakukan Asisten AI', 'Pemula', '6 min',
          'Asisten AI generatif pandai menyusun teks, merangkum, dan mengusulkan ide, tetapi bisa keliru dengan nada yakin dan tidak otomatis tahu data usahamu. Perlakukan ia sebagai asisten cepat yang perlu diperiksa.',
          'Kekuatan dan Batas AI Generatif',
          'Seperti magang yang sangat cepat dan fasih menulis, tetapi belum mengenal usahamu dan kadang mengarang saat tidak tahu.',
          'Model bahasa menghasilkan teks yang masuk akal berdasarkan pola dari data latihnya. Akibatnya ia bisa menulis jawaban yang terdengar benar padahal keliru; kesalahan semacam ini sering disebut halusinasi (hallucination). Ia juga mungkin tidak mengetahui peristiwa terbaru, harga, atau peraturan yang berubah, dan tidak mengenal pelanggan, stok, atau angka usahamu kecuali kamu memberikannya. Cocok untuk: menyusun draf, merangkum, mengubah gaya bahasa, brainstorming, menjelaskan konsep. Berisiko untuk: fakta spesifik (angka, kutipan, hukum, pajak), keputusan penting tanpa pemeriksaan, dan hal yang butuh data terkini. Kemampuan dan fitur berbeda antar layanan dan berubah cepat; periksa layanan yang kamu pakai.',
          'AI x Kerendahan Hati', 'Nada yakin bukan bukti kebenaran. Kebiasaan paling berharga adalah bertanya: bagaimana aku bisa memeriksa ini?',
          'Kutipan yang Tidak Ada (ilustrasi)', 'Seorang pemilik meminta AI menyebut aturan tertentu untuk usahanya dan menerima jawaban yang rinci dan meyakinkan. Saat dicek ke sumber resmi, bagian pentingnya tidak sesuai. Sejak itu ia memakai AI untuk menyusun draf dan memeriksa fakta penting di sumber resmi.',
          'Pakai untuk draf dan ide; periksa fakta penting di sumber resmi.',
          ['Tulis tiga pekerjaan yang cocok dibantu AI dan tiga yang berisiko.', 'Coba satu tugas dan periksa hasilnya.', 'Catat kesalahan yang kamu temukan.'],
          {
            title: 'Dilema Jawaban Meyakinkan', context: 'AI memberi jawaban yang rinci dan sangat yakin tentang kewajiban usahamu, dan kamu hampir langsung menerapkannya.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Memeriksa hal penting itu ke sumber resmi atau ahli sebelum menerapkannya, dan memakai jawaban AI hanya sebagai titik awal.', 'Kamu terhindar dari keputusan berdasarkan informasi yang keliru.', 'Keyakinan nada bukan bukti.'],
              ['Menerapkannya langsung karena terdengar profesional.', 'Kamu bisa melanggar atau salah bertindak.', 'AI bisa keliru dengan nada yakin.'],
              ['Menolak memakai AI sama sekali.', 'Kamu kehilangan bantuan yang berguna.', 'Pakai dengan pemeriksaan, bukan menolak total.'],
            ],
          },
          [
            ['Halusinasi pada AI berarti...', ['Gambar yang buram', 'Jawaban yang terdengar benar padahal keliru', 'Koneksi lambat', 'Biaya langganan'], 1, 'Model bisa mengarang dengan nada meyakinkan.'],
            ['Hal yang paling berisiko diserahkan ke AI tanpa pemeriksaan adalah...', ['Draf ucapan terima kasih', 'Fakta hukum dan angka penting', 'Ide nama menu', 'Mengubah gaya tulisan'], 1, 'Fakta spesifik perlu diverifikasi.'],
          ],
        ),
        lesson(
          'ai-2-instruksi', 'Instruksi yang Jelas: Konteks, Tugas, Format, dan Contoh', 'Pemula', '6 min',
          'Hasil AI sebaik instruksinya. Beri konteks singkat, tugas yang spesifik, format hasil yang diinginkan, dan contoh bila ada, lalu perbaiki lewat percakapan.',
          'Menulis Instruksi (Prompt)',
          'Seperti memberi tugas kepada pegawai baru: "tolong urus pelanggan" menghasilkan tebakan, "balas keluhan ini dalam tiga kalimat, ramah, tawarkan penggantian" menghasilkan hasil yang bisa dipakai.',
          'Kerangka sederhana: (1) peran atau konteks ("Kamu membantu pemilik kedai kopi kecil"); (2) tugas spesifik ("tulis balasan untuk keluhan pesanan terlambat"); (3) bahan yang diperlukan (isi keluhan, kebijakan penggantian); (4) format dan panjang ("tiga kalimat, bahasa santun"); (5) batasan ("jangan menjanjikan hal di luar kebijakan"); (6) contoh gaya bila ada. Bila hasilnya kurang tepat, jelaskan apa yang kurang dan minta revisi, jangan memulai dari awal. Minta AI bertanya balik bila informasinya kurang. Jangan memasukkan data rahasia atau pribadi (lihat pelajaran privasi). Tidak ada rumus ajaib; yang berhasil bergantung pada layanan dan tugas, jadi eksperimen kecil dan simpan instruksi yang bekerja.',
          'Instruksi x Kejelasan Berpikir', 'Kesulitan menulis instruksi sering berasal dari tujuan yang belum jelas. Menulis instruksi yang baik melatih kejelasan berpikirmu sendiri.',
          'Dari Tebakan ke Draf yang Bisa Dipakai (ilustrasi)', 'Pemilik awalnya meminta "buat caption promosi" dan mendapat hasil umum. Setelah menyebut produk, pembeli sasaran, gaya bahasa, panjang, dan hal yang tidak boleh dijanjikan, drafnya hampir siap pakai dan hanya butuh sedikit suntingan.',
          'Konteks, tugas, format, batasan; lalu revisi bertahap.',
          ['Tulis instruksi dengan enam unsur untuk satu tugas rutin.', 'Bandingkan hasilnya dengan instruksi singkat.', 'Simpan instruksi yang bekerja baik.'],
          {
            title: 'Dilema Hasil yang Umum', context: 'Hasil AI terasa generik dan tidak cocok dengan gaya usahamu.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menambahkan konteks usaha, pembeli sasaran, gaya, panjang, dan contoh, lalu meminta revisi.', 'Hasil lebih cocok dan cepat disunting.', 'Instruksi yang spesifik menghasilkan hasil yang lebih tepat.'],
              ['Mengulang instruksi yang sama berkali-kali.', 'Hasil tetap generik.', 'Perbaiki instruksinya, bukan sekadar mengulang.'],
              ['Menyerah dan menulis semuanya sendiri.', 'Waktu terbuang.', 'Perbaikan instruksi sering menyelesaikan masalah.'],
            ],
          },
          [
            ['Instruksi yang baik biasanya memuat...', ['Hanya satu kata', 'Konteks, tugas, format, dan batasan', 'Data rahasia', 'Emoji'], 1, 'Kejelasan menghasilkan hasil lebih tepat.'],
            ['Bila hasil kurang tepat, sebaiknya...', ['Menghapus semuanya', 'Menjelaskan kekurangannya dan meminta revisi', 'Mengulang persis sama', 'Menyalin begitu saja'], 1, 'Revisi bertahap lebih efektif.'],
          ],
        ),
        lesson(
          'ai-3-periksa', 'Memeriksa Hasil: Angka, Fakta, dan Sumber', 'Menengah', '7 min',
          'Anggap setiap keluaran AI sebagai draf. Hitung ulang angka, cek fakta penting ke sumber, dan minta sumber, tetapi periksa juga apakah sumber itu benar ada.',
          'Verifikasi Keluaran AI',
          'Seperti memeriksa pekerjaan magang sebelum dikirim ke klien: kamu yang menandatangani, bukan dia.',
          'Daftar periksa: (1) angka: hitung ulang dengan kalkulator atau spreadsheet; (2) fakta: cek ke sumber resmi atau tepercaya, terutama hukum, pajak, kesehatan, dan keuangan; (3) sumber: bila AI menyebut sumber atau kutipan, buka dan pastikan ada serta isinya sesuai, karena rujukan bisa keliru atau tidak ada; (4) logika: apakah kesimpulan mengikuti data? (5) kewajaran: apakah angka masuk akal dibanding pengalamanmu? Contoh ilustrasi: AI menghitung diskon 15% dari Rp 2.400.000 dan menyebut harga akhir Rp 2.100.000. Periksa: 15% x 2.400.000 = 360.000, harga akhir = 2.040.000. Jawaban AI salah Rp 60.000; kalau terkalikan ke seratus pesanan, selisihnya Rp 6.000.000. Karena itu, hitungan sebaiknya dikerjakan di alat hitung, dan AI dipakai untuk menjelaskan atau menyusun rumus.',
          'Verifikasi x Tanggung Jawab', 'Kesalahan AI tetap menjadi kesalahanmu di mata pelanggan. Waktu untuk memeriksa adalah bagian dari biaya memakai AI.',
          'Diskon yang Salah Hitung (ilustrasi)', 'Seorang pemilik menempelkan daftar harga diskon dari AI ke brosur tanpa memeriksa. Beberapa harga salah dan harus dikoreksi setelah dicetak. Kini ia menghitung ulang di spreadsheet sebelum mencetak.',
          'Hitung ulang, cek sumber, lalu terbitkan.',
          ['Hitung ulang tiga angka dari hasil AI.', 'Buka sumber yang disebut AI dan pastikan ada.', 'Buat daftar periksa pribadi untuk hasil AI.'],
          {
            title: 'Dilema Angka dari AI', context: 'AI menyusun tabel harga diskon untuk brosur yang akan dicetak besok.',
            dilemma: 'Apa yang kamu lakukan sebelum mencetak?',
            choices: [
              ['Menghitung ulang semua angka di spreadsheet dan memeriksa sampel secara manual sebelum mencetak.', 'Kesalahan tertangkap sebelum menjadi mahal.', 'Hitungan sebaiknya diverifikasi alat hitung.'],
              ['Mencetak langsung karena AI tampak teliti.', 'Kesalahan baru ketahuan setelah dicetak.', 'AI bisa salah hitung.'],
              ['Menghapus semua angka dari brosur.', 'Brosur kehilangan informasi.', 'Pemeriksaan lebih baik daripada menghapus.'],
            ],
          },
          [
            ['15% dari Rp 2.400.000 adalah...', ['Rp 240.000', 'Rp 300.000', 'Rp 360.000', 'Rp 420.000'], 2, '0,15 x 2.400.000 = 360.000.'],
            ['Bila AI menyebut sumber, sebaiknya...', ['Percaya saja', 'Membuka sumber dan memastikan ada dan sesuai', 'Menghapusnya', 'Menggandakannya'], 1, 'Rujukan bisa keliru atau tidak ada.'],
          ],
        ),
      ],
    },
    {
      title: 'Memakai dengan Aman dan Jujur',
      lessons: [
        lesson(
          'ai-4-privasi', 'Kerahasiaan dan Data Pelanggan: Apa yang Tidak Boleh Ditempel', 'Menengah', '7 min',
          'Apa pun yang kamu masukkan ke layanan AI bisa diproses pihak lain. Jangan memasukkan data pribadi pelanggan, rahasia dagang, atau data keuangan sensitif kecuali kamu paham kebijakannya.',
          'Privasi dan Kerahasiaan Data',
          'Seperti berbicara di tempat umum: sebelum membicarakan sesuatu, tanyakan siapa yang bisa mendengar.',
          'Prinsip: (1) jangan memasukkan data pribadi (nama lengkap, nomor telepon, alamat, nomor identitas, data kesehatan atau keuangan pelanggan) ke layanan yang tidak kamu pahami kebijakannya; (2) anonimkan atau ringkas dulu, misalnya ganti nama dengan "Pelanggan A"; (3) jangan memasukkan rahasia dagang, kontrak rahasia, atau kata sandi; (4) baca kebijakan layanan tentang penyimpanan dan penggunaan data untuk pelatihan, dan pilih pengaturan yang sesuai bila ada; (5) data pribadi pelanggan adalah tanggung jawabmu, dan di Indonesia ada peraturan pelindungan data pribadi yang berlaku, jadi periksa kewajibanmu dan konsultasikan dengan penasihat hukum bila mengelola data pelanggan dalam jumlah besar. Kebijakan tiap layanan berbeda dan berubah; jangan berasumsi.',
          'Privasi x Kepercayaan', 'Pelanggan memercayakan datanya padamu, bukan pada layanan lain. Menjaga kepercayaan itu lebih mahal daripada kenyamanan menempelkan data.',
          'Daftar Pelanggan yang Tertempel (ilustrasi)', 'Seorang staf menempelkan seluruh daftar pelanggan berisi nama dan telepon ke layanan AI untuk dibuatkan pesan promosi. Pemilik kemudian membuat aturan: pakai data anonim, dan pesan dipersonalisasi di alat milik usaha sendiri.',
          'Anonimkan, ringkas, dan jangan tempel yang sensitif.',
          ['Tulis jenis data yang tidak boleh dimasukkan ke AI.', 'Baca kebijakan data layanan AI yang kamu pakai.', 'Latih mengganti nama pelanggan dengan kode sebelum meminta bantuan AI.'],
          {
            title: 'Dilema Daftar Pelanggan', context: 'Kamu ingin AI membuatkan pesan promosi yang dipersonalisasi dan tergoda menempelkan seluruh daftar nama dan nomor telepon.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Meminta AI membuat templat dengan tanda ganti (misalnya [Nama]) tanpa data pribadi, lalu mengisi data di alat milikmu sendiri.', 'Data pelanggan tidak keluar dari kendalimu.', 'Anonimkan dan pisahkan data dari AI.'],
              ['Menempelkan seluruh daftar agar cepat.', 'Data pribadi bisa terpapar atau disalahgunakan.', 'Kamu bertanggung jawab atas data pelanggan.'],
              ['Mengirim daftar ke rekan melalui aplikasi percakapan umum.', 'Risiko kebocoran meningkat.', 'Penyebaran tidak perlu menambah risiko.'],
            ],
          },
          [
            ['Sebelum meminta AI membantu, data pelanggan sebaiknya...', ['Ditempel utuh', 'Dianonimkan atau tidak dimasukkan', 'Dikirim ke publik', 'Dibagikan ke semua'], 1, 'Kurangi data pribadi yang dimasukkan.'],
            ['Tanggung jawab atas data pelanggan ada pada...', ['Layanan AI saja', 'Kamu sebagai pengelola usaha juga', 'Tidak ada pihak', 'Pelanggan lain'], 1, 'Pengelola usaha tetap bertanggung jawab.'],
          ],
        ),
        lesson(
          'ai-5-praktis', 'Pemakaian Praktis: Draf, Ringkasan, dan Balasan, dengan Manusia di Ujungnya', 'Pemula', '6 min',
          'Tempat AI paling berguna: menyusun draf pertama, merangkum, mengubah gaya, dan mengusulkan ide. Selalu ada manusia yang meninjau sebelum pesan atau keputusan sampai ke pelanggan.',
          'Pemakaian Praktis dengan Peninjauan Manusia',
          'Seperti juru tulis cepat: ia menyusun surat, kamu yang membaca dan menandatangani.',
          'Contoh pemakaian: draf balasan pelanggan (disunting sesuai kebijakanmu), ringkasan dokumen panjang (periksa poin penting di aslinya), ide konten atau nama produk, perbaikan tata bahasa dan gaya, rencana percakapan untuk negosiasi, daftar pertanyaan wawancara, dan penjelasan konsep yang tidak kamu pahami (lalu cek lagi di sumber lain). Hitungan waktu ilustrasi: 10 balasan pelanggan per hari, masing-masing menghabiskan 6 menit ditulis dari nol = 60 menit. Dengan draf AI yang kamu tinjau dan sunting rata-rata 2 menit = 20 menit. Hemat 40 menit per hari; dalam 20 hari kerja = 800 menit, sekitar 13,3 jam. Angka ini hanya contoh; nilai nyatanya bergantung pada jenis tugas dan seberapa banyak sunting yang perlu dilakukan. Tetap pastikan setiap balasan sesuai kebijakan dan fakta, dan jangan menjanjikan hal yang tidak bisa kamu penuhi.',
          'Praktik x Suara Sendiri', 'Pelanggan ingin berhubungan dengan usahamu, bukan dengan teks generik. Sunting agar suaramu tetap terdengar.',
          'Balasan Cepat yang Tetap Hangat (ilustrasi)', 'Pemilik toko memakai AI untuk draf balasan keluhan, lalu menambahkan nama pelanggan dan satu kalimat personal. Waktu balasan turun, dan pelanggan tetap merasa dihargai.',
          'AI untuk draf, kamu untuk keputusan dan sentuhan akhir.',
          ['Pilih satu tugas tulis rutin dan coba draf AI.', 'Ukur waktu sebelum dan sesudah.', 'Buat daftar hal yang selalu kamu sunting.'],
          {
            title: 'Dilema Balasan Otomatis', context: 'Kamu ingin AI membalas semua pesan pelanggan secara otomatis tanpa ditinjau.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memakai AI untuk draf, meninjau sebelum dikirim, dan mengotomatiskan hanya jawaban sederhana yang sudah teruji dengan aturan yang jelas.', 'Kecepatan naik dan risiko salah kecil.', 'Peninjauan manusia menjaga mutu dan akurasi.'],
              ['Membiarkan AI membalas semuanya tanpa tinjauan.', 'Janji atau informasi keliru bisa terkirim.', 'Otomasi tanpa pemeriksaan berisiko.'],
              ['Menolak memakai AI untuk komunikasi.', 'Kamu kehilangan penghematan waktu.', 'Pemakaian terbatas dengan tinjauan bisa efektif.'],
            ],
          },
          [
            ['Hemat 40 menit per hari selama 20 hari kerja = ...', ['8 jam', '10 jam', 'sekitar 13,3 jam', '20 jam'], 2, '40 x 20 = 800 menit = 13,3 jam.'],
            ['Peran manusia dalam pemakaian praktis adalah...', ['Menghilang', 'Meninjau dan memutuskan', 'Menunggu', 'Menggandakan'], 1, 'Manusia yang bertanggung jawab atas hasil akhir.'],
          ],
        ),
        lesson(
          'ai-6-jujur', 'Kejujuran dan Hak Cipta: Batas Etis dalam Memakai AI', 'Menengah', '7 min',
          'Pakai AI dengan jujur: jangan membuat ulasan atau testimoni palsu, jangan mengklaim keahlian yang tidak ada, dan berhati-hati soal hak cipta serta kemiripan dengan karya orang lain.',
          'Etika dan Hak Cipta',
          'Seperti memakai jasa penulis bayangan: boleh dibantu, tetapi kamu tidak boleh menipu pembaca tentang apa yang mereka baca.',
          'Garis yang aman: (1) jangan membuat ulasan, testimoni, atau pengikut palsu dengan AI; itu menipu pelanggan dan dapat melanggar aturan platform serta peraturan perlindungan konsumen; (2) jangan mengklaim hasil, sertifikasi, atau pengalaman yang tidak ada; (3) bila pelanggan wajar mengira ia berbicara dengan manusia, pertimbangkan terbuka bahwa ada bantuan AI; (4) hak cipta atas keluaran AI dan penggunaan karya orang lain dalam pelatihan masih menjadi bahan perdebatan hukum dan aturannya berbeda antarnegara serta berubah; jangan menyalin karya orang lain atau meminta AI meniru karya atau karakter tertentu untuk dijual; (5) periksa lisensi layanan terkait penggunaan komersial keluaran; (6) untuk logo, merek, dan materi bernilai tinggi, konsultasikan penasihat hukum. Ini tidak mencakup seluruh hukum; aturan berbeda tiap yurisdiksi.',
          'Etika x Reputasi', 'Reputasi dibangun lama dan runtuh cepat. Satu ulasan palsu yang terbongkar bisa merusak kepercayaan pada semua hal yang kamu katakan.',
          'Ulasan yang Terbongkar (ilustrasi)', 'Pemilik membuat puluhan ulasan bintang lima palsu dengan AI. Pelanggan menyadari pola bahasanya yang seragam dan melaporkannya. Toko kehilangan kepercayaan dan harus membangun reputasi dari awal.',
          'Bantuan AI boleh, penipuan tidak.',
          ['Tulis tiga hal yang tidak akan kamu lakukan dengan AI.', 'Periksa lisensi penggunaan komersial layanan yang kamu pakai.', 'Tentukan kapan kamu akan menyatakan adanya bantuan AI.'],
          {
            title: 'Dilema Ulasan Cepat', context: 'Tokomu baru dan sepi ulasan; seorang teman menyarankan membuat ulasan bintang lima dengan AI.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menolak ulasan palsu dan meminta pelanggan nyata memberi ulasan lewat pesan terima kasih dan insentif yang wajar dan sesuai aturan platform.', 'Reputasimu dibangun dari sumber nyata.', 'Kejujuran menjaga kepercayaan jangka panjang.'],
              ['Membuat ulasan palsu dengan AI.', 'Risiko ketahuan, sanksi platform, dan kehilangan kepercayaan.', 'Itu menipu pelanggan.'],
              ['Membayar pihak ketiga untuk ulasan palsu.', 'Risiko yang sama dan kemungkinan masalah hukum.', 'Cara lain tidak mengubah sifat penipuannya.'],
            ],
          },
          [
            ['Membuat ulasan palsu dengan AI itu...', ['Strategi yang sah', 'Menipu pelanggan dan berisiko', 'Wajib', 'Diperbolehkan bila murah'], 1, 'Ulasan palsu merusak kepercayaan dan melanggar aturan platform.'],
            ['Soal hak cipta keluaran AI, sebaiknya...', ['Menganggap sudah pasti aman', 'Berhati-hati dan memeriksa lisensi serta aturan yang berlaku', 'Mengabaikan', 'Menyalin karya orang lain'], 1, 'Aturannya berbeda dan berubah.'],
          ],
        ),
      ],
    },
    {
      title: 'Analisis dan Tata Kelola',
      lessons: [
        lesson(
          'ai-7-data', 'AI untuk Menganalisis Data: Jelaskan, Jangan Percaya Begitu Saja', 'Mahir', '7 min',
          'AI dapat membantu menjelaskan data, menyarankan rumus, dan mengusulkan pertanyaan. Tetapi kesimpulan dan angkanya harus kamu periksa dengan alat hitung dan akal sehat.',
          'AI dan Analisis Data',
          'Seperti asisten yang pandai bercerita tentang laporan: ceritanya enak didengar, tetapi angka tetap harus dicocokkan dengan sumbernya.',
          'Pemakaian yang baik: minta AI menjelaskan istilah, menyarankan rumus spreadsheet (lalu uji pada data kecil), mengusulkan pertanyaan analisis, atau membantu menulis ringkasan temuan yang sudah kamu hitung sendiri. Waspadai: (1) angka yang dihitung AI tanpa alat hitung bisa salah; (2) korelasi disebut sebab (data penjualan naik bersamaan dengan iklan belum tentu karena iklan); (3) sampel kecil yang disimpulkan terlalu jauh; (4) data kotor yang menghasilkan kesimpulan menyesatkan (lihat jalur Literasi Spreadsheet dan Analisis Data); (5) data sensitif yang ikut tertempel. Prosedur aman: bersihkan dan hitung di spreadsheet, minta AI menjelaskan hasilnya, lalu cek apakah penjelasan itu sesuai dengan angka yang kamu punya. Contoh ilustrasi: penjualan naik 12% pada bulan promo; AI menyimpulkan promo berhasil, padahal bulan itu juga ada musim ramai. Kesimpulan perlu pembanding, misalnya bulan yang sama tahun lalu.',
          'Analisis x Skeptisisme', 'Penjelasan yang mulus bisa menutupi analisis yang lemah. Skeptisisme sehat adalah bagian dari literasi data.',
          'Kesimpulan yang Terlalu Cepat (ilustrasi)', 'AI menyimpulkan bahwa iklan menaikkan penjualan 12%. Pemilik menyadari periode itu bertepatan dengan musim ramai, membandingkannya dengan periode yang sama tahun lalu, dan mendapati kenaikan akibat iklan jauh lebih kecil dari yang disangka.',
          'Hitung dengan alat, jelaskan dengan AI, uji dengan pembanding.',
          ['Minta AI menyarankan rumus lalu uji pada 5 baris data.', 'Tulis satu penjelasan lain untuk setiap kesimpulan AI.', 'Cari pembanding sebelum menyimpulkan penyebab.'],
          {
            title: 'Dilema Kesimpulan AI', context: 'AI menyimpulkan promo bulan lalu berhasil karena penjualan naik, dan kamu ingin menggandakan anggarannya.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Memeriksa pembanding (musim, tren, bulan serupa tahun lalu), menghitung ulang di spreadsheet, dan menguji kenaikan anggaran secara bertahap.', 'Keputusan berdasar bukti yang lebih kuat.', 'Korelasi belum tentu sebab.'],
              ['Menggandakan anggaran langsung.', 'Kamu bisa membuang uang bila penyebabnya bukan promo.', 'Kesimpulan cepat berisiko.'],
              ['Mengabaikan data.', 'Kamu kehilangan wawasan.', 'Data tetap berguna bila diperiksa.'],
            ],
          },
          [
            ['Penjualan naik bersamaan dengan iklan berarti...', ['Iklan pasti penyebabnya', 'Belum tentu iklan penyebabnya', 'Iklan tidak berguna', 'Penjualan tidak berubah'], 1, 'Korelasi tidak selalu berarti sebab.'],
            ['Prosedur aman analisis dengan AI adalah...', ['Menerima semua angkanya', 'Menghitung dengan alat hitung dan menguji penjelasan AI', 'Menghapus data', 'Menunda selamanya'], 1, 'Alat hitung untuk angka, AI untuk penjelasan.'],
          ],
        ),
        lesson(
          'ai-8-tim', 'Aturan Pemakaian di Tim: Tanggung Jawab, Catatan, dan Untung-Rugi', 'Menengah', '7 min',
          'Bila timmu memakai AI, tetapkan aturan sederhana: apa yang boleh dan tidak, siapa yang meninjau, dan bagaimana menilai apakah biayanya sepadan.',
          'Tata Kelola Sederhana',
          'Seperti aturan dapur: alat yang tajam sangat berguna, tetapi semua orang perlu tahu cara memakainya dengan aman.',
          'Aturan satu halaman yang cukup untuk usaha kecil: (1) tugas yang boleh dibantu AI dan yang tidak boleh; (2) data yang tidak boleh dimasukkan; (3) wajib ada peninjauan manusia untuk komunikasi ke pelanggan, angka, dan keputusan; (4) satu orang bertanggung jawab atas pemakaian dan kebijakan; (5) catat instruksi yang bekerja baik agar bisa dipakai bersama; (6) tinjau tiap beberapa bulan karena layanan dan aturan berubah. Penilaian untung-rugi ilustrasi: biaya langganan Rp 300.000 per bulan; waktu hemat 13,3 jam per bulan dengan nilai waktu Rp 50.000 per jam = sekitar Rp 666.700; manfaat bersih sekitar Rp 366.700, dengan asumsi waktu hemat benar terpakai untuk hal bernilai dan belum menghitung waktu peninjauan di luar yang sudah diperhitungkan. Angka biaya dan manfaat sepenuhnya ilustrasi dan berbeda tiap usaha. Ingat bahwa pelatihan tim dan perubahan kebiasaan juga butuh waktu.',
          'Tata Kelola x Kepercayaan', 'Aturan sederhana yang disepakati bersama mencegah dua hal: pemakaian ceroboh dan ketakutan memakai sama sekali.',
          'Aturan Satu Halaman (ilustrasi)', 'Pemilik toko menulis aturan satu halaman, menunjuk satu penanggung jawab, dan mengadakan sesi 30 menit untuk berbagi instruksi yang berhasil. Dalam tiga bulan, tim memakai AI dengan lebih percaya diri dan tidak ada data pelanggan yang bocor.',
          'Aturan sederhana, penanggung jawab jelas, tinjau berkala.',
          ['Tulis aturan satu halaman pemakaian AI untuk timmu.', 'Tunjuk satu penanggung jawab.', 'Hitung untung-rugi dengan angka usahamu sendiri.'],
          {
            title: 'Dilema Pegawai yang Memakai Diam-Diam', context: 'Kamu menemukan seorang pegawai memakai AI untuk pekerjaan pelanggan tanpa memberi tahu siapa pun.',
            dilemma: 'Apa tanggapanmu?',
            choices: [
              ['Membicarakannya terbuka, menyusun aturan bersama (apa yang boleh, data yang tidak boleh, tinjauan), dan menjadikan pemakaian yang aman sebagai praktik resmi.', 'Pemakaian menjadi aman dan transparan.', 'Aturan yang jelas lebih baik daripada larangan diam-diam.'],
              ['Menghukum pegawai tanpa aturan sebelumnya.', 'Orang menyembunyikan pemakaian dan risiko tetap ada.', 'Tanpa aturan, larangan sulit adil.'],
              ['Membiarkan tanpa aturan.', 'Data atau mutu bisa terganggu.', 'Pemakaian tak terkelola berisiko.'],
            ],
          },
          [
            ['Aturan dasar pemakaian AI di tim sebaiknya mencakup...', ['Hanya warna logo', 'Tugas yang boleh, data terlarang, dan peninjauan manusia', 'Gaji', 'Jam makan'], 1, 'Aturan menjaga keamanan dan mutu.'],
            ['Menilai untung-rugi pemakaian AI berarti membandingkan...', ['Hanya harga langganan', 'Biaya dengan manfaat yang benar-benar terpakai', 'Jumlah pegawai', 'Warna aplikasi'], 1, 'Manfaat harus nyata dan terukur.'],
          ],
        ),
      ],
    },
  ],
});
