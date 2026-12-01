import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum tentang komunikasi bisnis. Angka (nilai penjualan, tinggi batang grafik) adalah ilustrasi hitung.
// Kerangka dikutip dengan penulis dan tahunnya, tanpa klaim afiliasi; sebagian merupakan kebiasaan praktik,
// bukan hasil riset, dan diberi catatan bila demikian. Contoh pesan dan naskah adalah contoh gaya, bukan templat
// hukum; dokumen yang mengikat secara hukum perlu ditinjau penasihat hukum.
const lesson = makeLesson('Komunikasi', ['Komunikasi', 'Bisnis']);

export const COMMUNICATION_CURRICULUM = buildPath({
  id: 'curriculum-komunikasi-bisnis',
  topic: 'Komunikasi Bisnis: Menulis, Presentasi, dan Umpan Balik yang Jelas',
  description:
    'Delapan pelajaran agar pesanmu dipahami dan ditindaklanjuti: menentukan tujuan dan pendengar, prinsip piramida (jawaban dulu), menulis email yang efektif, laporan dan proposal satu halaman, bercerita dengan data tanpa menyesatkan, presentasi yang fokus, memberi umpan balik, dan menyampaikan kabar sulit. Dengan contoh sebelum dan sesudah serta hitungan ilustrasi.',
  stages: [
    {
      title: 'Pesan yang Jelas',
      lessons: [
        lesson(
          'kb-1-tujuan', 'Mulai dari Tujuan dan Pendengar: Apa yang Harus Mereka Lakukan?', 'Pemula', '6 min',
          'Sebelum menulis atau berbicara, jawab dua pertanyaan: apa yang kuinginkan mereka ketahui atau lakukan, dan siapa mereka. Pesan tanpa tujuan jelas hampir selalu bertele-tele.',
          'Tujuan, Pendengar, Tindakan',
          'Komunikasi seperti memberi petunjuk arah: sebelum bicara kamu perlu tahu ke mana orang itu harus pergi dan seberapa paham ia terhadap daerahnya.',
          'Tentukan satu kalimat tujuan: "setelah membaca ini, pembaca akan ... ". Tuliskan siapa pendengarmu, apa yang sudah mereka tahu, apa yang mereka pedulikan, dan seberapa banyak waktu mereka. Pimpinan sibuk perlu kesimpulan dan keputusan; rekan teknis mungkin perlu rincian. Satu pesan sebaiknya memiliki satu tujuan utama; bila ada banyak, pisahkan. Uji dengan pertanyaan "lalu apa?": jika pembaca bisa bertanya "jadi saya harus apa?" setelah membaca, pesanmu belum selesai. Ini praktik umum yang telah diajarkan dalam banyak pelatihan penulisan bisnis, bukan hasil satu penelitian tertentu.',
          'Komunikasi x Empati', 'Pesan yang baik ditulis dari sudut pandang pembaca. Pertanyaan utamanya bukan "apa yang ingin kukatakan" tetapi "apa yang mereka perlukan untuk bertindak".',
          'Dua Pesan kepada Atasan (ilustrasi)', 'Seorang staf mengirim tiga paragraf latar belakang tanpa menyatakan permintaannya. Staf lain menulis "Mohon persetujuan anggaran Rp 5 juta untuk perbaikan mesin sebelum Jumat; alasan di bawah." Pesan kedua langsung ditanggapi.',
          'Nyatakan tujuan dan tindakan yang kamu minta di awal.',
          ['Tulis tujuan satu kalimat untuk pesan berikutnya.', 'Tulis siapa pembacanya dan apa yang mereka pedulikan.', 'Setelah menulis, tanyakan: apakah pembaca tahu apa yang harus dilakukan?'],
          {
            title: 'Dilema Pesan Panjang', context: 'Kamu ingin menjelaskan semua latar belakang sebelum menyampaikan permintaanmu kepada atasan yang sangat sibuk.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menyatakan permintaan dan batas waktu di awal, lalu menaruh latar belakang secukupnya di bawahnya.', 'Atasan bisa memutuskan dengan cepat.', 'Tujuan di depan menghemat waktu pembaca.'],
              ['Menulis semua latar belakang dahulu baru permintaan.', 'Permintaan bisa terlewat.', 'Pembaca sibuk mungkin berhenti membaca.'],
              ['Mengirim pesan singkat tanpa konteks apa pun.', 'Atasan tidak bisa memutuskan.', 'Konteks pendukung tetap diperlukan.'],
            ],
          },
          [
            ['Sebelum menulis, hal pertama yang perlu ditentukan adalah...', ['Font', 'Tujuan dan pendengar', 'Panjang kalimat', 'Warna'], 1, 'Tujuan dan pendengar mengarahkan semua pilihan lain.'],
            ['Pesan sebaiknya memiliki...', ['Banyak tujuan sekaligus', 'Satu tujuan utama', 'Tanpa tujuan', 'Tujuan tersembunyi'], 1, 'Satu tujuan membuat pesan fokus.'],
          ],
        ),
        lesson(
          'kb-2-piramida', 'Prinsip Piramida: Kesimpulan Dulu, Alasan Menyusul', 'Menengah', '7 min',
          'Pembaca sibuk membutuhkan jawaban lebih dulu. Susun pesan dengan kesimpulan di puncak, didukung beberapa alasan, lalu bukti.',
          'Prinsip Piramida',
          'Seperti berita yang baik: judul dan paragraf pertama sudah memberi gambaran utama, sisanya untuk yang ingin mendalami.',
          'Barbara Minto (The Pyramid Principle, 1987) menganjurkan menyusun gagasan dari atas ke bawah: jawaban atau rekomendasi di puncak, ditopang oleh tiga atau empat argumen utama, masing-masing didukung data. Praktik serupa dikenal dalam komunikasi militer dan jurnalistik sebagai "inti di awal" (BLUF, bottom line up front). Susun argumen yang saling bebas dan tidak tumpang tindih, urutkan berdasarkan logika atau pentingnya, dan pastikan setiap tingkat menjawab pertanyaan "mengapa" atau "bagaimana" dari tingkat di atasnya. Struktur ini membantu pembaca memahami dengan cepat dan membantu penulis menemukan lubang dalam logikanya. Untuk cerita atau kabar sulit, urutan lain kadang lebih cocok.',
          'Struktur x Pemikiran', 'Menyusun piramida memaksa penulis memeriksa apakah ia benar-benar punya kesimpulan. Banyak tulisan membingungkan karena pikirannya belum selesai.',
          'Rekomendasi di Baris Pertama (ilustrasi)', 'Seorang analis memulai laporan dengan "Kami merekomendasikan tidak membuka cabang baru tahun ini karena tiga alasan: ..." Direktur langsung paham dan bisa menanggapi, sementara rincian tersedia bagi yang ingin memeriksanya.',
          'Tulis kesimpulan di kalimat pertama, lalu tiga alasan.',
          ['Tulis kesimpulan pesanmu dalam satu kalimat.', 'Tulis tiga alasan utama yang tidak saling tumpang tindih.', 'Susun ulang tulisanmu mengikuti piramida itu.'],
          {
            title: 'Dilema Kronologis', context: 'Kamu terbiasa menceritakan kejadian berurutan sebelum sampai pada rekomendasi.',
            dilemma: 'Bagaimana kamu menyusun laporan bagi pimpinan?',
            choices: [
              ['Memulai dengan rekomendasi, lalu menjelaskan alasan utama, dan menaruh kronologi di lampiran.', 'Pimpinan cepat memahami dan bisa menggali yang perlu.', 'Jawaban dulu menghemat waktu pembaca.'],
              ['Menceritakan kronologi dari awal.', 'Pimpinan harus menebak intinya.', 'Urutan waktu bukan urutan kepentingan.'],
              ['Menghilangkan alasan agar singkat.', 'Rekomendasi sulit dipercaya.', 'Alasan diperlukan untuk meyakinkan.'],
            ],
          },
          [
            ['Dalam prinsip piramida, bagian puncak berisi...', ['Lampiran', 'Kesimpulan atau rekomendasi', 'Daftar pustaka', 'Judul slide'], 1, 'Jawaban diletakkan di atas lalu didukung alasan.'],
            ['BLUF berarti...', ['Menulis tanpa struktur', 'Inti di awal', 'Menunda kesimpulan', 'Menulis panjang'], 1, 'Bottom line up front: inti lebih dulu.'],
          ],
        ),
        lesson(
          'kb-3-email', 'Menulis Email dan Pesan Kerja yang Ditindaklanjuti', 'Pemula', '6 min',
          'Email yang baik memiliki subjek yang spesifik, satu permintaan jelas, batas waktu, dan konteks seperlunya. Dengan itu, penerima tahu persis apa yang harus mereka lakukan.',
          'Subjek, Permintaan, Batas Waktu',
          'Email seperti label di kotak paket: dari label saja penerima harus tahu isi, tujuan, dan kapan harus ditangani.',
          'Subjek yang spesifik ("Persetujuan anggaran perbaikan mesin, batas Jumat") lebih berguna daripada "Mohon bantuan". Mulai dengan permintaan atau kesimpulan, sebutkan siapa yang diminta melakukan apa dan kapan, lalu beri konteks ringkas. Bila ada beberapa permintaan, beri nomor. Gunakan paragraf pendek, hindari lampiran yang tidak dijelaskan, dan periksa nada: pesan tertulis mudah terbaca lebih keras dari maksudmu. Tinjau ulang sebelum mengirim, terutama penerima, lampiran, dan angka. Untuk topik emosional atau rumit, percakapan langsung sering lebih baik daripada pesan tertulis. Jaga kerahasiaan: jangan meneruskan informasi sensitif tanpa izin dan hati-hati dengan fitur membalas ke semua.',
          'Email x Rasa Hormat', 'Pesan yang jelas menghormati waktu penerima. Penerima yang paham apa yang diminta lebih cepat menolong.',
          'Sebelum dan Sesudah (ilustrasi)', 'Sebelum: "Halo, mau tanya soal pengiriman kemarin." Sesudah: "Pesanan #123 belum tiba, jadwalnya kemarin. Mohon konfirmasi posisi barang dan perkiraan tiba sebelum pukul 15.00 hari ini." Penerima dapat langsung menindaklanjuti.',
          'Subjek spesifik, satu permintaan, batas waktu.',
          ['Tulis ulang satu email lamamu dengan struktur permintaan di awal.', 'Pastikan subjek memuat topik dan batas waktu.', 'Baca ulang nada sebelum mengirim.'],
          {
            title: 'Dilema Balas ke Semua', context: 'Kamu hendak membalas email yang dikirim ke banyak orang dengan komentar yang hanya relevan bagi pengirim.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Membalas hanya ke pengirim bila isinya tidak relevan bagi yang lain.', 'Kamu menghormati perhatian orang lain.', 'Pesan yang tak relevan mengganggu banyak orang.'],
              ['Membalas ke semua agar transparan.', 'Kotak masuk banyak orang penuh.', 'Transparansi tidak berarti semua perlu tahu.'],
              ['Tidak membalas sama sekali.', 'Pengirim tidak mendapat kejelasan.', 'Balasan singkat tetap bermanfaat.'],
            ],
          },
          [
            ['Subjek email yang baik...', ['Umum seperti "Halo"', 'Spesifik dan memuat topik serta batas waktu', 'Kosong', 'Sangat panjang'], 1, 'Subjek spesifik memudahkan penerima memprioritaskan.'],
            ['Email dengan beberapa permintaan sebaiknya...', ['Dicampur dalam satu paragraf', 'Diberi nomor', 'Ditulis dalam lampiran saja', 'Dikirim terpisah tanpa tautan'], 1, 'Penomoran membuat tiap permintaan jelas.'],
          ],
        ),
        lesson(
          'kb-4-laporan', 'Laporan dan Proposal Satu Halaman: Ringkasan, Opsi, Rekomendasi', 'Menengah', '7 min',
          'Banyak keputusan bisa dibantu satu halaman: masalah, opsi yang dipertimbangkan, rekomendasi, biaya dan risiko, serta langkah berikutnya. Lampiran menampung rincian bagi yang ingin memeriksa.',
          'Ringkasan Eksekutif',
          'Dokumen satu halaman seperti kartu pasien: dokter bisa memutuskan cepat, dan rekam medis lengkap tersedia bagi yang butuh.',
          'Struktur yang umum dipakai: (1) konteks dan masalah dalam dua atau tiga kalimat, (2) dua atau tiga opsi dengan kelebihan dan kekurangan, (3) rekomendasi dan alasannya, (4) biaya, manfaat, dan risiko dengan asumsi yang disebutkan, (5) langkah berikutnya, penanggung jawab, dan tenggat, (6) lampiran. Cantumkan sumber angka dan beri label bila ada perkiraan. Bedakan fakta dari pendapat. Berikan keputusan yang diminta di bagian atas, misalnya "Keputusan diperlukan: setujui opsi B sebelum 15 Desember." Satu halaman bukan berarti dangkal; ia memaksa kamu memilih apa yang benar-benar penting.',
          'Ringkas x Keberanian', 'Meringkas berarti berani memilih. Banyak laporan panjang menutupi ketidakjelasan tentang apa yang sebenarnya direkomendasikan.',
          'Keputusan dalam Lima Menit (ilustrasi)', 'Sebuah tim menyerahkan proposal satu halaman dengan tiga opsi, rekomendasi, dan biaya. Pimpinan memutuskan dalam rapat singkat, sementara lampiran dipakai bagian keuangan untuk memeriksa angka.',
          'Sajikan keputusan yang diminta di bagian paling atas.',
          ['Tulis proposal satu halaman untuk satu keputusan nyata.', 'Cantumkan dua opsi alternatif dan alasan menolaknya.', 'Tulis keputusan yang diminta dan tenggatnya di bagian atas.'],
          {
            title: 'Dilema Hanya Satu Opsi', context: 'Kamu hanya menyajikan rekomendasimu tanpa alternatif agar tampak yakin.',
            dilemma: 'Apakah itu cukup?',
            choices: [
              ['Menyertakan dua alternatif dan alasan tidak memilihnya, agar pimpinan melihat bahwa kamu telah menimbang.', 'Rekomendasimu lebih kredibel.', 'Pembaca ingin tahu bahwa pilihan lain sudah dipertimbangkan.'],
              ['Hanya menyajikan satu opsi.', 'Pembaca curiga ada yang disembunyikan.', 'Tanpa pembanding, rekomendasi sulit dinilai.'],
              ['Menyajikan lima opsi tanpa rekomendasi.', 'Pembaca bingung.', 'Pembaca butuh arahan.'],
            ],
          },
          [
            ['Bagian yang sebaiknya ada di dekat atas proposal adalah...', ['Lampiran', 'Keputusan yang diminta dan rekomendasi', 'Riwayat perusahaan', 'Ucapan terima kasih'], 1, 'Pembaca perlu tahu apa yang diminta segera.'],
            ['Angka perkiraan dalam laporan sebaiknya...', ['Disamarkan sebagai fakta', 'Diberi label dan asumsinya disebutkan', 'Dihapus', 'Dibulatkan tanpa catatan'], 1, 'Keterbukaan asumsi menjaga kepercayaan.'],
          ],
        ),
      ],
    },
    {
      title: 'Menyampaikan dengan Meyakinkan',
      lessons: [
        lesson(
          'kb-5-data', 'Bercerita dengan Data Tanpa Menyesatkan', 'Menengah', '7 min',
          'Grafik yang baik menyampaikan satu pesan dengan jujur. Sumbu terpotong, skala yang berubah, atau hiasan berlebihan dapat menyesatkan pembaca, walau tidak disengaja.',
          'Satu Grafik, Satu Pesan',
          'Grafik seperti peta: bila skalanya dipelintir, orang tiba di tempat yang salah dengan penuh keyakinan.',
          'Mulailah dari pesan, lalu pilih grafik yang menunjukkannya: garis untuk tren, batang untuk perbandingan, dan tabel untuk angka yang perlu dibaca persis. Beri judul yang menyatakan kesimpulan ("Penjualan naik 2% pada kuartal ini"), bukan sekadar nama data. Edward Tufte (The Visual Display of Quantitative Information, 1983) menekankan integritas grafis dan menyebut ukuran visual yang tidak sebanding dengan data sebagai distorsi. Contoh ilustrasi: penjualan Rp 100 juta menjadi Rp 102 juta, naik 2%. Bila sumbu batang dipotong dan dimulai dari Rp 98 juta, tinggi batang menjadi 2 dan 4, sehingga terlihat naik 100%. Untuk batang, mulailah sumbu dari nol; garis boleh tidak dari nol asal jelas diberi label. Kurangi hiasan, beri label langsung, dan sebutkan sumber data.',
          'Data x Kejujuran', 'Pembaca mempercayai grafikmu tanpa memeriksa skalanya. Itu tanggung jawab yang perlu dijaga.',
          'Kenaikan 2 Persen yang Tampak Dua Kali Lipat (ilustrasi)', 'Sebuah slide menampilkan dua batang dengan sumbu dimulai dari Rp 98 juta sehingga kenaikan kecil tampak dramatis. Seorang peserta menanyakan sumbunya, dan presentasi kehilangan kredibilitas. Versi dengan sumbu dari nol dan judul "naik 2%" justru lebih dipercaya.',
          'Mulai sumbu batang dari nol dan beri judul berupa kesimpulan.',
          ['Ambil satu grafik lamamu dan periksa sumbunya.', 'Tulis ulang judulnya sebagai kalimat kesimpulan.', 'Hapus hiasan yang tidak membawa informasi.'],
          {
            title: 'Dilema Grafik Dramatis', context: 'Kamu ingin kenaikan kecil terlihat besar agar presentasimu lebih berkesan.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menyajikan grafik yang jujur dengan sumbu batang dari nol, dan menyampaikan makna kenaikan itu dengan kata-kata.', 'Kamu menjaga kredibilitas.', 'Distorsi grafis merusak kepercayaan.'],
              ['Memotong sumbu agar tampak besar.', 'Jika ketahuan, kepercayaanmu runtuh.', 'Visual menyesatkan mudah terbongkar.'],
              ['Tidak menampilkan grafik apa pun.', 'Kamu kehilangan alat bantu pemahaman.', 'Grafik jujur justru membantu.'],
            ],
          },
          [
            ['Penjualan Rp 100 juta menjadi Rp 102 juta. Kenaikannya...', ['2%', '20%', '102%', '0,2%'], 0, '(102 - 100) / 100 = 2%.'],
            ['Untuk grafik batang, sumbu vertikal sebaiknya...', ['Dimulai dari nol', 'Dimulai dari angka acak', 'Dihilangkan', 'Dipotong agar dramatis'], 0, 'Batang yang dipotong melebih-lebihkan perbedaan.'],
          ],
        ),
        lesson(
          'kb-6-presentasi', 'Presentasi yang Fokus: Satu Pesan, Struktur, dan Latihan', 'Menengah', '7 min',
          'Presentasi yang baik memiliki satu pesan utama, alur yang mudah diikuti, slide yang menunjang bukan menggantikan pembicara, dan latihan yang cukup.',
          'Pesan Utama dan Alur',
          'Presentasi seperti perjalanan dengan pemandu: pemandu menentukan rute dan titik berhenti, slide hanyalah papan petunjuknya.',
          'Mulai dari pertanyaan: apa satu hal yang harus diingat pendengar? Susun alur sederhana: pembukaan yang menyatakan masalah atau tujuan, tiga poin utama, dan penutup dengan ajakan atau keputusan. Slide sebaiknya mendukung, bukan membacakan semuanya; satu gagasan per slide dan teks sesedikit mungkin adalah panduan praktis, bukan aturan mutlak. Latih dengan suara keras, ukur waktu, dan siapkan jawaban untuk tiga pertanyaan tersulit. Saat tanya jawab, dengarkan sampai selesai, ulangi pertanyaan bila perlu, dan akui bila belum tahu jawabannya serta janjikan tindak lanjut. Kecemasan berbicara umum terjadi; latihan dan persiapan membantu menguranginya.',
          'Presentasi x Kecemasan', 'Persiapan mengurangi ketidakpastian, sumber utama kecemasan. Mengetahui kalimat pembuka dan penutup saja sudah menenangkan banyak orang.',
          'Tiga Pertanyaan Tersulit (ilustrasi)', 'Seorang pemilik usaha menyiapkan jawaban untuk tiga pertanyaan tersulit sebelum presentasi kepada calon pemberi pinjaman. Saat pertanyaan itu muncul, ia menjawab tenang dan datanya siap.',
          'Siapkan pesan utama dan jawaban pertanyaan tersulit.',
          ['Tulis satu pesan utama presentasimu.', 'Latih dengan suara keras dan catat waktunya.', 'Siapkan jawaban untuk tiga pertanyaan tersulit.'],
          {
            title: 'Dilema Slide Penuh Teks', context: 'Slide-mu penuh paragraf agar tidak ada yang terlewat.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menyederhanakan slide menjadi satu gagasan per slide dan menaruh rincian di dokumen pendukung.', 'Pendengar fokus padamu dan pesannya.', 'Slide penuh teks sering diabaikan atau dibaca bersama-sama.'],
              ['Mempertahankan semua teks.', 'Pendengar membaca alih-alih mendengarkan.', 'Teks dan suara bersaing.'],
              ['Menghapus semua slide dan tanpa persiapan.', 'Kamu kehilangan struktur.', 'Persiapan tetap penting.'],
            ],
          },
          [
            ['Pertanyaan pertama dalam menyusun presentasi adalah...', ['Berapa banyak slide', 'Apa satu hal yang harus diingat pendengar', 'Warna tema', 'Jenis font'], 1, 'Pesan utama mengarahkan struktur.'],
            ['Bila tidak tahu jawaban saat tanya jawab, sebaiknya...', ['Mengarang jawaban', 'Mengakui dan menjanjikan tindak lanjut', 'Mengabaikan pertanyaan', 'Menyalahkan penanya'], 1, 'Kejujuran menjaga kredibilitas.'],
          ],
        ),
      ],
    },
    {
      title: 'Percakapan Sulit',
      lessons: [
        lesson(
          'kb-7-umpan', 'Memberi dan Menerima Umpan Balik yang Berguna', 'Menengah', '7 min',
          'Umpan balik yang baik spesifik, berfokus pada perilaku dan dampaknya, dan disampaikan dengan niat membantu. Menerimanya dengan terbuka sama pentingnya.',
          'Situasi-Perilaku-Dampak',
          'Umpan balik seperti memberi tahu pengemudi bahwa lampu belakangnya mati: kamu menyebutkan fakta dan akibatnya, bukan menghakimi orangnya.',
          'Model Situasi, Perilaku, Dampak (SBI) dikembangkan oleh Center for Creative Leadership: sebut situasinya ("dalam rapat tadi pagi"), perilaku yang teramati ("kamu memotong Rani dua kali"), dan dampaknya ("ia berhenti menyampaikan idenya"). Hindari tafsiran tentang watak ("kamu tidak sopan"). Kim Scott (Radical Candor, 2017) menyarankan memadukan kepedulian pribadi dengan kesediaan menyampaikan hal yang sulit secara langsung. Sampaikan segera dan secara pribadi untuk koreksi, dan pujilah di depan umum bila pantas. Akhiri dengan pertanyaan atau langkah berikutnya. Saat menerima umpan balik, dengarkan dulu, tanyakan contoh, ucapkan terima kasih, dan putuskan kemudian apa yang akan dilakukan.',
          'Umpan Balik x Keamanan Psikologis', 'Orang menerima koreksi lebih baik bila yakin bahwa niatmu membantu. Hubungan yang baik menjadi dasar umpan balik yang jujur.',
          'Dari Penilaian ke Fakta (ilustrasi)', 'Seorang manajer mengganti "presentasimu berantakan" dengan "pada slide tiga, angka penjualan tidak sesuai dengan tabel, sehingga peserta ragu pada datanya." Stafnya memperbaikinya tanpa merasa diserang.',
          'Sebut situasi, perilaku, dan dampak, bukan watak.',
          ['Tulis satu umpan balik dengan format SBI.', 'Pilih waktu dan tempat yang pribadi untuk menyampaikannya.', 'Latih menerima umpan balik: dengar, tanya contoh, ucapkan terima kasih.'],
          {
            title: 'Dilema Mengkritik di Depan Umum', context: 'Rekan melakukan kesalahan dalam rapat dan kamu tergoda mengoreksinya di depan semua orang.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menunda dan menyampaikannya secara pribadi dengan format SBI, kecuali ada risiko yang mendesak.', 'Rekan tidak dipermalukan dan lebih terbuka.', 'Koreksi pribadi menjaga martabat.'],
              ['Mengoreksi seketika di depan semua orang.', 'Rekan merasa dipermalukan.', 'Rasa malu menghambat belajar.'],
              ['Tidak pernah menyampaikan.', 'Masalah terus berulang.', 'Umpan balik tetap diperlukan.'],
            ],
          },
          [
            ['Dalam model SBI, huruf B berarti...', ['Biaya', 'Perilaku (Behavior)', 'Bonus', 'Batas'], 1, 'Situasi, Perilaku, Dampak.'],
            ['Umpan balik yang baik berfokus pada...', ['Watak orang', 'Perilaku teramati dan dampaknya', 'Tebakan niat', 'Gosip'], 1, 'Fakta teramati lebih mudah diterima dan ditindaklanjuti.'],
          ],
        ),
        lesson(
          'kb-8-kabar', 'Menyampaikan Kabar Buruk dan Mengatakan Tidak dengan Hormat', 'Mahir', '7 min',
          'Kabar buruk yang disampaikan lebih awal, jelas, dan disertai rencana lebih mudah dikelola daripada yang ditunda. Mengatakan tidak dengan hormat menjaga hubungan sekaligus batasmu.',
          'Kabar Buruk Lebih Awal',
          'Kabar buruk seperti air yang bocor: lebih mudah ditambal saat masih menetes daripada setelah membanjiri ruangan.',
          'Prinsip praktis: sampaikan secepatnya begitu faktanya jelas, nyatakan apa yang terjadi tanpa membela diri berlebihan, akui dampaknya, jelaskan apa yang sedang atau akan dilakukan, dan tawarkan langkah berikutnya beserta tenggat. Jangan menutupi, jangan menyalahkan orang lain, dan jangan menjanjikan hasil yang tidak pasti. Untuk mengatakan tidak: ucapkan dengan jelas dan sopan, sebutkan alasan singkat bila perlu, dan tawarkan alternatif bila ada ("saya belum bisa minggu ini, tetapi bisa Selasa depan"). Untuk kabar yang berdampak hukum atau keuangan besar, atau menyangkut kerahasiaan atau pihak ketiga, konsultasikan dengan penasihat sebelum mengumumkan.',
          'Kabar Buruk x Kepercayaan', 'Orang lebih memaafkan masalah daripada ketidakjujuran. Cara kamu menyampaikan kabar buruk membangun atau merusak kepercayaan jangka panjang.',
          'Keterlambatan Dilaporkan Sejak Hari Pertama (ilustrasi)', 'Seorang pemasok memberi tahu pelanggan bahwa pengiriman akan terlambat tiga hari begitu ia mengetahuinya, lengkap dengan rencana dan tanggal baru. Pelanggan menyesuaikan jadwal dan tetap bekerja sama.',
          'Sampaikan kabar buruk lebih awal dengan rencana.',
          ['Tulis kerangka pesan kabar buruk: fakta, dampak, rencana, tenggat.', 'Latih kalimat menolak yang sopan disertai alternatif.', 'Tentukan kabar buruk yang sedang kamu tunda dan jadwalkan penyampaiannya.'],
          {
            title: 'Dilema Menunda Kabar', context: 'Proyek terlambat dan kamu berharap bisa mengejar sebelum memberi tahu klien.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Memberi tahu klien sekarang dengan fakta, dampak, rencana pemulihan, dan tanggal baru yang realistis.', 'Klien punya waktu menyesuaikan dan kepercayaan terjaga.', 'Kabar buruk lebih baik datang dari kamu dan lebih awal.'],
              ['Menunggu sampai benar-benar tidak bisa dihindari.', 'Klien terkejut dan marah.', 'Penundaan menambah kerugian dan menurunkan kepercayaan.'],
              ['Menyalahkan pihak lain tanpa bukti.', 'Hubungan memburuk.', 'Menyalahkan mengalihkan dari penyelesaian.'],
            ],
          },
          [
            ['Kabar buruk sebaiknya disampaikan...', ['Selambat mungkin', 'Lebih awal dengan rencana tindak lanjut', 'Tanpa penjelasan', 'Lewat pihak ketiga'], 1, 'Penyampaian dini memberi waktu bagi semua pihak.'],
            ['Cara mengatakan tidak yang baik...', ['Menghindar', 'Jelas, sopan, dan menawarkan alternatif bila ada', 'Kasar', 'Berbohong'], 1, 'Jelas dan sopan menjaga hubungan dan batas.'],
          ],
        ),
      ],
    },
  ],
});
