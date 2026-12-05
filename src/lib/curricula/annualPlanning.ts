import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum perencanaan target dan anggaran tahunan untuk usaha kecil. Angka adalah ilustrasi hitung.
// Bukan nasihat akuntansi, pajak, atau investasi. Sebagian tumpang tindih dengan jalur akuntansi manajemen;
// jalur ini fokus pada kebiasaan merencanakan dan meninjau dari sudut pandang pemilik.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Keuangan']);

export const ANNUAL_PLANNING_CURRICULUM = buildPath({
  id: 'curriculum-target-anggaran-tahunan',
  topic: 'Target dan Anggaran Tahunan: Merencanakan, Meninjau, Menyesuaikan',
  description:
    'Delapan pelajaran menyusun rencana setahun yang realistis: dari tujuan ke target, target dari bawah ke atas, anggaran biaya, musiman, skenario, rutinitas peninjauan, membaca selisih, dan dana cadangan serta revisi tanpa menyerah.',
  stages: [
    {
      title: 'Target yang Masuk Akal',
      lessons: [
        lesson(
          'pt-1-tujuan', 'Dari Tujuan ke Target: Ukuran yang Jelas', 'Pemula', '6 min',
          'Tujuan tanpa angka sulit diukur. Ubah keinginanmu menjadi target dengan angka, batas waktu, dan pemilik.',
          'Tujuan dan Target Terukur',
          'Seperti tujuan perjalanan: "ke Bali" belum cukup; kamu perlu tanggal, anggaran, dan jalurnya.',
          'Ubah "ingin lebih besar" menjadi target: apa yang diukur, berapa, kapan, dan siapa yang bertanggung jawab. Contoh: "omzet Rp 20 juta per bulan pada bulan ke-6, dipantau pemilik." Batasi jumlahnya: tiga sampai lima target utama lebih efektif daripada dua puluh. Pilih target yang tidak hanya omzet; tambahkan ukuran laba atau kas dan pelanggan.',
          'Target x Fokus', 'Target yang terlalu banyak sama dengan tidak ada target. Fokus membuat tindakan jelas.',
          'Seribu Keinginan, Nol Ukuran (ilustrasi)', 'Seorang pemilik punya daftar panjang keinginan tanpa angka. Setelah memilih lima target terukur, rapat mingguannya jadi lebih terarah.',
          'Sedikit target, jelas, terukur, ada pemilik.',
          ['Tulis tiga sampai lima target tahun ini.', 'Beri angka, tenggat, dan pemilik.', 'Sertakan satu target laba atau kas.'],
          {
            title: 'Dilema Terlalu Banyak Target', context: 'Kamu menulis dua puluh target untuk tahun depan.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memilih tiga sampai lima target terpenting, dengan angka dan tenggat yang jelas.', 'Perhatian terfokus dan kemajuan terukur.', 'Fokus menciptakan tindakan.'],
              ['Mengejar semua sekaligus.', 'Energi tersebar dan tidak ada yang tuntas.', 'Terlalu banyak target melemahkan.'],
              ['Tidak menetapkan target.', 'Tidak ada arah ukur.', 'Target membantu arah.'],
            ],
          },
          [
            ['Target yang baik memiliki...', ['Hanya semangat', 'Angka, tenggat, dan pemilik', 'Banyak kata', 'Tanpa waktu'], 1, 'Terukur dan bertanggung jawab.'],
            ['Jumlah target utama yang efektif adalah...', ['3 sampai 5', '20', '50', '0'], 0, 'Fokus lebih penting.'],
          ],
        ),
        lesson(
          'pt-2-bawahatas', 'Target dari Bawah ke Atas: Pelanggan x Frekuensi x Harga', 'Menengah', '7 min',
          'Target omzet lebih masuk akal bila dibangun dari komponennya: jumlah pelanggan, seberapa sering membeli, dan nilai tiap pembelian.',
          'Target Bottom-up',
          'Seperti menghitung kapasitas bus: jumlah kursi x jumlah perjalanan, bukan sekadar menebak jumlah penumpang.',
          'Rumus dasar: omzet = pelanggan aktif x frekuensi beli x nilai per pembelian. Ilustrasi: 200 pelanggan aktif x 2 kali per bulan x Rp 50.000 = Rp 20 juta per bulan, atau Rp 240 juta setahun. Dari rumus ini kamu tahu tuasnya: tambah pelanggan, tingkatkan frekuensi, atau naikkan nilai belanja. Uji apakah kapasitasmu (stok, waktu, tim) mampu memenuhi angka itu.',
          'Target x Realisme', 'Angka yang dibangun dari tuas lebih bisa ditindaklanjuti daripada angka yang ditebak.',
          'Target Tanpa Jalan (ilustrasi)', 'Pemilik menargetkan omzet naik dua kali lipat tanpa tahu dari mana. Setelah memecahnya menjadi pelanggan, frekuensi, dan nilai belanja, ia melihat tuas mana yang paling realistis.',
          'Pecah target menjadi tuas yang bisa digerakkan.',
          ['Hitung pelanggan aktif, frekuensi, dan nilai belanja saat ini.', 'Pilih satu tuas untuk digerakkan.', 'Cek kapasitas memenuhinya.'],
          {
            title: 'Dilema Target Dua Kali Lipat', context: 'Kamu ingin omzet naik dua kali lipat tahun depan tanpa rincian.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memecah target menjadi pelanggan, frekuensi, dan nilai belanja, lalu menilai tuas yang realistis dan kapasitasmu.', 'Targetmu punya jalan yang jelas.', 'Tuas membuat target bisa dikerjakan.'],
              ['Menuliskan angkanya saja.', 'Tidak ada rencana mencapainya.', 'Angka tanpa jalan.'],
              ['Menurunkan target tanpa alasan.', 'Kamu tidak belajar dari datamu.', 'Gunakan data.'],
            ],
          },
          [
            ['200 pelanggan x 2 kali x Rp 50.000 = ...', ['Rp 2 juta', 'Rp 20 juta', 'Rp 200 juta', 'Rp 5 juta'], 1, '200 x 2 x 50.000 = 20.000.000.'],
            ['Omzet bulanan Rp 20 juta berarti setahun...', ['Rp 120 juta', 'Rp 240 juta', 'Rp 20 juta', 'Rp 2,4 juta'], 1, '20 x 12 = 240.'],
          ],
        ),
        lesson(
          'pt-3-anggaran', 'Anggaran Biaya: Tetap, Variabel, dan Titik Impas', 'Menengah', '7 min',
          'Pisahkan biaya tetap dan variabel agar tahu omzet minimum untuk tidak rugi, lalu susun anggaran bulanan.',
          'Anggaran dan Titik Impas',
          'Seperti menghitung biaya perjalanan: tarif tol tetap, bensin tergantung jarak.',
          'Biaya tetap (sewa, gaji tetap, cicilan) tidak berubah dengan penjualan; biaya variabel (bahan, kemasan, komisi) naik turun. Ilustrasi: biaya tetap Rp 8 juta per bulan, biaya variabel 60% dari omzet berarti margin kontribusi 40%. Titik impas omzet = 8 juta / 0,4 = Rp 20 juta per bulan. Susun anggaran tiap pos, lalu bandingkan dengan target omzet dan lihat apakah ada ruang laba.',
          'Anggaran x Disiplin', 'Anggaran bukan pengekang, tetapi peta pengeluaran yang membuat keputusan lebih tenang.',
          'Sewa Besar, Impas Tinggi (ilustrasi)', 'Pemilik menyewa tempat yang besar. Setelah dihitung, titik impasnya jauh di atas penjualan sekarang. Ia memilih tempat lebih kecil sampai penjualannya naik.',
          'Hitung titik impas sebelum menambah biaya tetap.',
          ['Pisahkan biaya tetap dan variabel.', 'Hitung titik impas bulanan.', 'Bandingkan dengan target omzet.'],
          {
            title: 'Dilema Biaya Tetap Baru', context: 'Kamu ingin menyewa tempat lebih besar yang menambah biaya tetap Rp 4 juta per bulan.',
            dilemma: 'Bagaimana kamu memutuskan?',
            choices: [
              ['Menghitung titik impas baru dan memastikan target omzet realistis untuk mencapainya.', 'Keputusan berdasarkan angka.', 'Biaya tetap menaikkan titik impas.'],
              ['Menyewa karena merasa perlu.', 'Titik impas bisa terlalu tinggi.', 'Hitung dulu.'],
              ['Menolak tanpa menghitung.', 'Peluang tumbuh bisa terlewat.', 'Hitung agar tahu.'],
            ],
          },
          [
            ['Biaya tetap 8 juta, margin kontribusi 40%. Titik impas omzet...', ['8 juta', '20 juta', '32 juta', '3,2 juta'], 1, '8/0,4 = 20.'],
            ['Sewa termasuk biaya...', ['Variabel', 'Tetap', 'Tidak ada', 'Komisi'], 1, 'Sewa tidak berubah dengan penjualan.'],
          ],
          'breakeven',
        ),
      ],
    },
    {
      title: 'Menghadapi Ketidakpastian',
      lessons: [
        lesson(
          'pt-4-musiman', 'Musiman: Rencanakan Puncak dan Lembah', 'Menengah', '6 min',
          'Banyak usaha punya bulan ramai dan sepi. Sebarkan anggaran dan siapkan kas untuk bulan sepi, dari catatan tahun sebelumnya.',
          'Pola Musiman',
          'Seperti petani yang menyimpan hasil panen untuk musim paceklik.',
          'Lihat penjualan bulanan 12 bulan terakhir dan tandai bulan ramai dan sepi. Rencanakan stok dan tenaga untuk puncak, dan siapkan kas atau biaya fleksibel untuk lembah. Jangan memperlakukan satu tahun sebagai rata-rata datar. Bila data kurang dari setahun, mulailah mencatat dan gunakan perkiraan konservatif.',
          'Musiman x Kas', 'Banyak usaha tampak rugi di bulan sepi karena lupa menabung dari bulan ramai.',
          'Panen Sekali Setahun (ilustrasi)', 'Seorang pemilik menghabiskan laba bulan ramai, lalu kesulitan membayar sewa di bulan sepi. Setelah menyisihkan sebagian laba bulan ramai, bulan sepinya lebih tenang.',
          'Catat pola, sisihkan di bulan ramai.',
          ['Gambar grafik penjualan 12 bulan.', 'Tandai puncak dan lembah.', 'Sisihkan sebagian laba bulan ramai.'],
          {
            title: 'Dilema Bulan Ramai', context: 'Penjualan bulan ramai sangat tinggi dan kamu tergoda menghabiskan labanya.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menyisihkan sebagian untuk menutup biaya bulan sepi dan menyiapkan stok puncak berikutnya.', 'Kas lebih stabil sepanjang tahun.', 'Pola musiman perlu dipersiapkan.'],
              ['Menghabiskan semuanya.', 'Bulan sepi bisa kehabisan kas.', 'Jangan lupa lembah.'],
              ['Mengabaikan pola musiman.', 'Perencanaan meleset.', 'Catat dan gunakan polanya.'],
            ],
          },
          [
            ['Perencanaan musiman dimulai dari...', ['Tebakan', 'Penjualan bulanan sebelumnya', 'Warna logo', 'Pesaing saja'], 1, 'Data pola membantu.'],
            ['Laba bulan ramai sebaiknya...', ['Dihabiskan', 'Sebagian disisihkan untuk bulan sepi', 'Disembunyikan', 'Dibuang'], 1, 'Kas stabil sepanjang tahun.'],
          ],
        ),
        lesson(
          'pt-5-skenario', 'Tiga Skenario: Dasar, Baik, dan Buruk', 'Menengah', '6 min',
          'Rencana tunggal rapuh. Siapkan skenario dasar, baik, dan buruk agar kamu punya tindakan siap saat kenyataan berbeda.',
          'Perencanaan Skenario',
          'Seperti prakiraan cuaca: kamu membawa payung walau peluang hujan hanya sebagian.',
          'Ilustrasi: omzet dasar Rp 100 juta per kuartal. Skenario baik +20% = Rp 120 juta. Skenario buruk -20% = Rp 80 juta. Untuk tiap skenario, tulis apa yang kamu lakukan: bila buruk, tunda pengeluaran apa dan pangkas biaya mana; bila baik, tambah stok atau tenaga apa. Tetapkan pemicu: angka tertentu yang membuat rencana cadangan dijalankan.',
          'Skenario x Kesiapan', 'Bukan tentang meramal, tetapi tentang tidak terkejut.',
          'Rencana yang Hanya Mengenal Hari Cerah (ilustrasi)', 'Pemilik hanya punya satu rencana optimis. Saat penjualan turun, ia panik dan mengambil keputusan tergesa-gesa. Setelah menyiapkan skenario buruk dan pemicunya, ia bertindak lebih tenang.',
          'Siapkan tindakan untuk tiap skenario dan pemicunya.',
          ['Tulis tiga skenario omzet.', 'Daftar tindakan untuk skenario buruk dan baik.', 'Tetapkan angka pemicu.'],
          {
            title: 'Dilema Hanya Satu Rencana', context: 'Rencanamu hanya berlaku bila penjualan sesuai target.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menambah skenario buruk dan baik, lengkap dengan tindakan dan angka pemicu.', 'Kamu lebih siap menghadapi perubahan.', 'Skenario mengurangi kejutan.'],
              ['Tetap satu rencana optimis.', 'Kamu rentan terkejut.', 'Rencana tunggal rapuh.'],
              ['Meramal angka paling pasti.', 'Tidak ada yang bisa memastikannya.', 'Bersiap lebih baik daripada meramal.'],
            ],
          },
          [
            ['Dasar 100 juta, skenario buruk -20% menjadi...', ['120 juta', '80 juta', '20 juta', '100 juta'], 1, '100 x 0,8 = 80.'],
            ['Tujuan perencanaan skenario adalah...', ['Meramal pasti', 'Siap menghadapi beberapa kemungkinan', 'Menunda keputusan', 'Menghindari data'], 1, 'Kesiapan, bukan ramalan.'],
          ],
          'stress',
        ),
        lesson(
          'pt-6-rutin', 'Rutinitas Peninjauan: Mingguan dan Bulanan', 'Pemula', '6 min',
          'Rencana hanya hidup bila ditinjau rutin. Sediakan waktu singkat tetap untuk melihat angka dan memutuskan tindakan.',
          'Ritme Peninjauan',
          'Seperti kontrol berkala ke dokter gigi: kecil dan teratur lebih murah daripada darurat.',
          'Mingguan (30 menit): omzet, kas, pesanan tertunda, satu tindakan prioritas. Bulanan (1 jam): bandingkan target dan kenyataan, biaya per pos, dan perbarui prakiraan. Gunakan satu halaman ringkasan dengan sedikit angka kunci. Akhiri tiap peninjauan dengan keputusan: apa yang dihentikan, dilanjutkan, dan dicoba.',
          'Rutinitas x Kebiasaan', 'Rutinitas kecil yang konsisten mengalahkan peninjauan besar yang jarang.',
          'Laporan yang Tidak Pernah Dibuka (ilustrasi)', 'Pemilik membuat laporan rinci tetapi tidak pernah meninjaunya. Setelah beralih ke ringkasan satu halaman tiap minggu, ia benar-benar menggunakannya.',
          'Ringkas, rutin, dan akhiri dengan keputusan.',
          ['Jadwalkan 30 menit tiap minggu.', 'Buat ringkasan satu halaman.', 'Akhiri dengan tiga keputusan.'],
          {
            title: 'Dilema Laporan Rumit', context: 'Laporan bulananmu sangat rinci tetapi jarang kamu buka.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menyederhanakan menjadi ringkasan satu halaman dengan angka kunci dan meninjaunya terjadwal.', 'Peninjauan benar-benar terjadi.', 'Sederhana dan rutin.'],
              ['Menambah detail lagi.', 'Makin tidak dibuka.', 'Kerumitan menghalangi.'],
              ['Berhenti membuat laporan.', 'Kamu kehilangan arah.', 'Peninjauan tetap perlu.'],
            ],
          },
          [
            ['Peninjauan yang efektif adalah yang...', ['Rinci dan jarang', 'Singkat dan rutin', 'Tanpa keputusan', 'Tanpa angka'], 1, 'Konsistensi penting.'],
            ['Peninjauan sebaiknya berakhir dengan...', ['Keluhan', 'Keputusan tindakan', 'Tidak ada', 'Laporan baru'], 1, 'Tujuannya bertindak.'],
          ],
        ),
      ],
    },
    {
      title: 'Selisih dan Penyesuaian',
      lessons: [
        lesson(
          'pt-7-selisih', 'Membaca Selisih: Mengapa Kenyataan Berbeda dari Rencana?', 'Menengah', '6 min',
          'Selisih antara rencana dan kenyataan adalah bahan belajar. Cari penyebabnya sebelum menyalahkan atau mengubah rencana.',
          'Analisis Selisih',
          'Seperti navigasi yang menghitung ulang rute: selisih dari rute awal menunjukkan apa yang perlu disesuaikan.',
          'Hitung selisih = kenyataan - rencana, dan persentasenya = selisih / rencana. Ilustrasi: target Rp 100 juta, kenyataan Rp 85 juta, selisih -15 juta atau -15%. Tanyakan: apakah volume pelanggan, frekuensi, atau nilai belanja yang meleset? Apakah target tidak realistis, atau pelaksanaan kurang? Pisahkan penyebab yang bisa dikendalikan dari yang tidak.',
          'Selisih x Belajar', 'Menyalahkan orang tanpa memeriksa data menutup pembelajaran.',
          'Kuartal yang Meleset (ilustrasi)', 'Penjualan kuartal meleset 15%. Setelah dipecah, ternyata jumlah pelanggan sesuai, tetapi nilai belanja turun karena promosi diskon. Ia lalu mengubah pendekatan promosi.',
          'Pecah selisih menjadi komponen penyebab.',
          ['Hitung selisih dan persentasenya.', 'Pecah menjadi pelanggan, frekuensi, nilai belanja.', 'Tulis satu pelajaran dan satu tindakan.'],
          {
            title: 'Dilema Target Meleset', context: 'Penjualan kuartal ini 15% di bawah target.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memecah selisih menjadi komponen untuk menemukan penyebabnya, lalu menyesuaikan tindakan.', 'Kamu belajar dan memperbaiki yang tepat.', 'Selisih adalah petunjuk.'],
              ['Menyalahkan tim tanpa data.', 'Penyebab asli tetap tersembunyi.', 'Periksa data dulu.'],
              ['Menurunkan target tanpa menganalisis.', 'Kamu tidak belajar.', 'Cari penyebab.'],
            ],
          },
          [
            ['Target 100 juta, kenyataan 85 juta. Selisih persentasenya...', ['-85%', '-15%', '+15%', '-1,5%'], 1, '(85-100)/100 = -15%.'],
            ['Analisis selisih bertujuan...', ['Mencari kambing hitam', 'Belajar penyebabnya', 'Menyembunyikan data', 'Mengubah angka'], 1, 'Belajar dan menyesuaikan.'],
          ],
        ),
        lesson(
          'pt-8-cadangan', 'Dana Cadangan dan Revisi Tanpa Menyerah', 'Mahir', '6 min',
          'Sisihkan dana cadangan beberapa bulan biaya tetap, dan revisi rencana di tengah tahun dengan alasan jelas, bukan karena menyerah.',
          'Cadangan dan Revisi Rencana',
          'Seperti ban serep dan peta yang diperbarui: kamu tetap menuju tujuan walau jalan berubah.',
          'Dana cadangan: target awal tiga bulan biaya tetap. Ilustrasi: 3 x Rp 8 juta = Rp 24 juta. Kumpulkan bertahap dan simpan terpisah dari kas operasional. Revisi rencana: lakukan di titik tertentu (misalnya tengah tahun atau saat pemicu skenario tercapai), catat alasan perubahan, dan pertahankan tujuan jangka panjang. Jangan mengubah target tiap kali tersendat.',
          'Cadangan x Ketahanan', 'Cadangan memberi waktu berpikir saat badai, dan revisi yang disiplin menjaga arah.',
          'Badai Tanpa Ban Serep (ilustrasi)', 'Penjualan sempat turun dua bulan. Karena ada cadangan, pemilik tidak panik menjual stok dengan rugi, dan bisa memperbaiki strategi.',
          'Kumpulkan cadangan, revisi terencana dengan alasan.',
          ['Hitung target cadangan tiga bulan biaya tetap.', 'Sisihkan bertahap tiap bulan.', 'Jadwalkan revisi tengah tahun.'],
          {
            title: 'Dilema Revisi di Tengah Jalan', context: 'Dua bulan penjualan turun dan kamu tergoda membuang seluruh rencana.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menggunakan skenario dan cadangan, menganalisis penyebab, lalu merevisi rencana dengan alasan yang dicatat.', 'Arah terjaga dan penyesuaian terukur.', 'Revisi disiplin, bukan menyerah.'],
              ['Membuang seluruh rencana.', 'Kamu kehilangan arah.', 'Jangan menyerah pada rencana.'],
              ['Memaksakan rencana lama tanpa mengubah apa pun.', 'Kenyataan berbeda dan rencana tidak relevan.', 'Revisi perlu bila data berubah.'],
            ],
          },
          [
            ['Cadangan 3 bulan biaya tetap Rp 8 juta adalah...', ['Rp 8 juta', 'Rp 24 juta', 'Rp 11 juta', 'Rp 3 juta'], 1, '3 x 8 = 24.'],
            ['Revisi rencana sebaiknya...', ['Tanpa alasan', 'Dengan alasan dan terjadwal', 'Setiap hari', 'Tidak pernah'], 1, 'Disiplin dan tercatat.'],
          ],
        ),
      ],
    },
  ],
});
