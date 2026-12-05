import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum membaca laporan keuangan sederhana usaha kecil. Angka adalah ilustrasi hitung. Bukan nasihat akuntansi,
// pajak, atau investasi; jalur ini tidak menilai saham atau perusahaan tertentu dan tidak menyebut standar atau tarif.
const lesson = makeLesson('Keuangan', ['Keuangan', 'Data & Analitik']);

export const FINANCIAL_STATEMENTS_CURRICULUM = buildPath({
  id: 'curriculum-membaca-laporan-keuangan',
  topic: 'Membaca Laporan Keuangan Sederhana',
  description:
    'Delapan pelajaran membaca tiga laporan utama tanpa rumit: laba rugi, neraca, arus kas, lalu rasio dasar, likuiditas, utang, dan cara mengajukan pertanyaan kritis pada angka. Cocok untuk pemilik usaha kecil dan siapa pun yang ingin tidak buta angka.',
  stages: [
    {
      title: 'Tiga Laporan Utama',
      lessons: [
        lesson(
          'lk-1-tiga', 'Tiga Laporan: Laba Rugi, Neraca, Arus Kas', 'Pemula', '6 min',
          'Tiga laporan menjawab tiga pertanyaan berbeda: untung atau rugi, apa yang dimiliki dan ditanggung, dan ke mana uang tunai bergerak.',
          'Tiga Laporan Keuangan',
          'Seperti pemeriksaan kesehatan: ada tes untuk kinerja (laba rugi), kondisi tubuh saat ini (neraca), dan aliran darah (arus kas).',
          'Laba rugi: pendapatan dikurangi biaya selama periode tertentu. Neraca: potret pada satu tanggal berisi aset, kewajiban, dan ekuitas. Arus kas: uang tunai masuk dan keluar selama periode. Ketiganya saling terkait; membaca satu saja bisa menyesatkan. Penyusunan resmi mengikuti standar dan aturan yang berlaku, jadi untuk laporan formal, tanyakan akuntan.',
          'Laporan x Data', 'Angka bukan kebenaran sendiri; ia jawaban atas pertanyaan tertentu. Pilih laporan sesuai pertanyaanmu.',
          'Untung tetapi Kehabisan Uang (ilustrasi)', 'Seorang pemilik melihat laba rugi yang positif, tetapi tidak sanggup membayar pemasok. Setelah membuka arus kas, ia melihat uangnya tertahan di piutang dan stok.',
          'Satu laporan tidak cukup; baca ketiganya bersama.',
          ['Tulis tiga pertanyaan yang dijawab masing-masing laporan.', 'Siapkan ketiganya untuk bulan lalu.', 'Cari satu hal yang terlihat di satu laporan tetapi tidak di lainnya.'],
          {
            title: 'Dilema Laba Positif', context: 'Laba rugimu positif, tetapi rekening usaha menipis.',
            dilemma: 'Apa yang kamu periksa?',
            choices: [
              ['Membuka arus kas dan neraca untuk melihat ke mana uang tertahan.', 'Kamu menemukan penyebab sebenarnya.', 'Laba bukan uang tunai.'],
              ['Puas karena laba positif dan tidak memeriksa lagi.', 'Kekurangan kas bisa muncul tiba-tiba.', 'Satu laporan tidak cukup.'],
              ['Menyalahkan pegawai tanpa data.', 'Penyebab sebenarnya tetap tersembunyi.', 'Periksa angkanya dulu.'],
            ],
          },
          [
            ['Laporan yang menunjukkan untung atau rugi periode tertentu adalah...', ['Neraca', 'Laba rugi', 'Arus kas', 'Daftar harga'], 1, 'Laba rugi mengukur kinerja periode.'],
            ['Neraca adalah potret...', ['Satu periode panjang', 'Pada satu tanggal tertentu', 'Hanya biaya', 'Hanya kas'], 1, 'Ia menunjukkan posisi pada satu titik waktu.'],
          ],
        ),
        lesson(
          'lk-2-labarugi', 'Membaca Laba Rugi: dari Omzet sampai Laba Bersih', 'Pemula', '6 min',
          'Baca dari atas ke bawah: pendapatan, harga pokok, laba kotor, biaya operasi, lalu laba bersih. Tiap baris punya cerita.',
          'Struktur Laba Rugi',
          'Seperti air yang mengalir ke bawah melalui beberapa saringan: yang tersisa di ujung adalah laba bersih.',
          'Ilustrasi: pendapatan Rp 50 juta, harga pokok Rp 30 juta, laba kotor Rp 20 juta (40%). Biaya operasi Rp 12 juta, laba bersih Rp 8 juta. Pertanyaan yang baik: apakah harga pokok naik lebih cepat dari pendapatan? Biaya mana yang paling besar? Adakah biaya satu kali yang mengubah gambaran? Bandingkan dengan periode sebelumnya.',
          'Laba Rugi x Margin', 'Laba kotor menunjukkan sehat tidaknya inti dagangan; laba bersih menunjukkan sehat tidaknya seluruh usaha.',
          'Laba Kotor Besar, Laba Bersih Tipis (ilustrasi)', 'Pemilik melihat dagangannya laris dan laba kotor tinggi, tetapi biaya sewa dan promosi menghabiskannya. Ia lalu meninjau biaya operasi, bukan harga jual.',
          'Baca per baris dan bandingkan dengan periode lalu.',
          ['Susun laba rugi bulan lalu.', 'Tandai tiga biaya terbesar.', 'Bandingkan dengan bulan sebelumnya.'],
          {
            title: 'Dilema Laba Tipis', context: 'Laba kotormu sehat, tetapi laba bersih sangat kecil.',
            dilemma: 'Di mana kamu mencari masalah?',
            choices: [
              ['Di biaya operasi: mana yang naik atau tidak memberi hasil.', 'Kamu menemukan kebocoran yang bisa diperbaiki.', 'Laba kotor sehat berarti masalah ada di bawahnya.'],
              ['Langsung menaikkan harga tanpa menganalisis.', 'Mungkin pelanggan pergi dan masalah tetap.', 'Analisis dulu.'],
              ['Menghentikan pencatatan.', 'Kamu kehilangan arah.', 'Catatan justru dibutuhkan.'],
            ],
          },
          [
            ['Pendapatan 50 juta, harga pokok 30 juta, maka laba kotor...', ['10 juta', '20 juta', '30 juta', '80 juta'], 1, '50 - 30 = 20.'],
            ['Laba bersih dengan laba kotor 20 juta dan biaya operasi 12 juta adalah...', ['32 juta', '8 juta', '12 juta', '20 juta'], 1, '20 - 12 = 8.'],
          ],
        ),
        lesson(
          'lk-3-neraca', 'Membaca Neraca: Apa yang Dimiliki, Apa yang Ditanggung', 'Menengah', '6 min',
          'Neraca selalu seimbang: aset sama dengan kewajiban ditambah ekuitas. Ia menunjukkan siapa yang membiayai apa yang kamu miliki.',
          'Aset, Kewajiban, Ekuitas',
          'Seperti rumah: nilai rumah (aset) dibiayai sebagian oleh cicilan (kewajiban) dan sebagian oleh uangmu sendiri (ekuitas).',
          'Aset: kas, piutang, stok, peralatan. Kewajiban: utang pemasok, pinjaman. Ekuitas: modal dan laba yang ditahan. Ilustrasi: aset Rp 100 juta = kewajiban Rp 40 juta + ekuitas Rp 60 juta. Perhatikan susunan: seberapa banyak aset berupa piutang dan stok yang belum jadi uang, dan seberapa banyak kewajiban jatuh tempo dekat. Nilai pada neraca adalah catatan akuntansi, belum tentu harga jual.',
          'Neraca x Risiko', 'Neraca menunjukkan kerentanan: banyak kewajiban jangka pendek dibanding kas adalah tanda perlu waspada.',
          'Aset Besar, Kas Kecil (ilustrasi)', 'Sebuah usaha tampak besar karena banyak stok dan peralatan, tetapi kasnya tipis. Saat pemasok menagih bersamaan, ia kesulitan.',
          'Lihat komposisinya, bukan hanya totalnya.',
          ['Susun neraca sederhana usahamu.', 'Hitung porsi kas, piutang, dan stok.', 'Daftar kewajiban yang jatuh tempo dalam 3 bulan.'],
          {
            title: 'Dilema Neraca Gemuk', context: 'Asetmu besar, tetapi sebagian besar berupa stok lambat laku.',
            dilemma: 'Bagaimana kamu menilainya?',
            choices: [
              ['Melihat seberapa cepat stok jadi uang dan kewajiban mana yang jatuh tempo lebih dulu.', 'Kamu menilai kesiapan kas yang sebenarnya.', 'Komposisi aset penting.'],
              ['Merasa aman karena total aset besar.', 'Kas bisa kurang saat tagihan datang.', 'Total aset bukan kas.'],
              ['Menjual semua stok dengan rugi besar.', 'Kamu bisa merugi tanpa perlu.', 'Tindakan perlu terukur.'],
            ],
          },
          [
            ['Persamaan neraca adalah...', ['Aset = kewajiban + ekuitas', 'Aset = laba', 'Kas = laba', 'Ekuitas = biaya'], 0, 'Neraca selalu seimbang.'],
            ['Aset 100 dan kewajiban 40 berarti ekuitas...', ['40', '60', '100', '140'], 1, '100 - 40 = 60.'],
          ],
        ),
      ],
    },
    {
      title: 'Kas dan Rasio',
      lessons: [
        lesson(
          'lk-4-aruskas', 'Laba Bukan Kas: Membaca Arus Kas', 'Menengah', '6 min',
          'Laba dihitung dengan prinsip pencatatan, kas dihitung dari uang yang benar-benar bergerak. Selisih sering datang dari piutang, stok, dan cicilan.',
          'Arus Kas Operasi',
          'Seperti gaji yang sudah menjadi hakmu tetapi belum ditransfer: kamu merasa kaya, tetapi dompet belum terisi.',
          'Ilustrasi: laba Rp 8 juta, tetapi piutang naik Rp 5 juta dan stok naik Rp 2 juta. Kas dari operasi kira-kira 8 - 5 - 2 = Rp 1 juta. Kenaikan piutang dan stok mengikat kas; kenaikan utang pemasok melepasnya sementara. Pantau arus kas operasi, investasi (beli peralatan), dan pendanaan (pinjaman, setoran modal) secara terpisah.',
          'Arus Kas x Ketahanan', 'Usaha jarang bangkrut karena rugi di atas kertas, tetapi karena kehabisan kas.',
          'Pesanan Besar yang Menyedot Kas (ilustrasi)', 'Penjualan melonjak dan laba naik, tetapi pelanggan membayar lama dan stok dibeli di muka. Pemilik baru sadar kasnya tersedot saat gaji jatuh tempo.',
          'Selisih laba dan kas adalah petunjuk, bukan misteri.',
          ['Hitung selisih laba dan kas bulan lalu.', 'Cari penyebab: piutang, stok, cicilan.', 'Pantau tiga jenis arus kas.'],
          {
            title: 'Dilema Laba Naik, Kas Turun', context: 'Laba naik tiga bulan berturut-turut, tetapi kas turun terus.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memeriksa kenaikan piutang dan stok, serta mempercepat penagihan dan mengatur pembelian.', 'Kas tertahan dilepas dan risiko berkurang.', 'Laba tidak sama dengan kas.'],
              ['Mengabaikan karena laba naik.', 'Kekurangan kas bisa mendadak.', 'Kas perlu dipantau.'],
              ['Menaikkan pengambilan pribadi karena laba besar.', 'Kas makin tipis.', 'Laba belum tentu tersedia.'],
            ],
          },
          [
            ['Laba 8, piutang naik 5, stok naik 2. Kas operasi kira-kira...', ['15', '1', '8', '5'], 1, '8 - 5 - 2 = 1.'],
            ['Kenaikan piutang cenderung...', ['Menambah kas', 'Mengikat kas', 'Tidak berpengaruh', 'Menghapus utang'], 1, 'Penjualan belum dibayar belum menjadi uang.'],
          ],
          'cashflow',
        ),
        lesson(
          'lk-5-margin', 'Rasio Margin: Mengukur Kesehatan Laba', 'Menengah', '6 min',
          'Rasio mengubah angka besar menjadi perbandingan yang bisa dibandingkan antarperiode atau antarusaha. Margin kotor dan bersih adalah yang paling dasar.',
          'Margin Kotor dan Bersih',
          'Seperti persentase nilai ujian: angkanya membuat dua ujian berbeda bisa dibandingkan.',
          'Margin kotor = laba kotor / pendapatan. Margin bersih = laba bersih / pendapatan. Ilustrasi: 20/50 = 40% dan 8/50 = 16%. Pantau perubahan antarperiode: margin kotor turun berarti harga pokok atau diskon bermasalah; margin bersih turun padahal margin kotor tetap berarti biaya operasi membengkak. Bandingkan dengan usaha sejenis dengan hati-hati, karena norma tiap jenis usaha berbeda.',
          'Rasio x Perbandingan', 'Rasio tidak punya arti tanpa pembanding: periode lalu atau usaha serupa.',
          'Margin yang Diam-diam Turun (ilustrasi)', 'Omzet naik, tetapi margin bersih turun dari 16% ke 11% karena biaya iklan membengkak. Tanpa rasio, kenaikan omzet menutupi masalahnya.',
          'Pantau margin, bukan hanya omzet.',
          ['Hitung margin kotor dan bersih 3 bulan terakhir.', 'Cari penyebab bila turun.', 'Tetapkan margin target.'],
          {
            title: 'Dilema Omzet Naik', context: 'Omzet naik 20%, tetapi margin bersih turun.',
            dilemma: 'Bagaimana kamu menilai?',
            choices: [
              ['Memeriksa penyebab turunnya margin sebelum menganggap kenaikan omzet sebagai kemenangan.', 'Kamu menemukan biaya yang bocor.', 'Omzet bukan laba.'],
              ['Merayakan omzet dan mengabaikan margin.', 'Labamu bisa terkikis.', 'Margin menunjukkan kualitas pertumbuhan.'],
              ['Menghentikan penjualan.', 'Kamu kehilangan pendapatan.', 'Perbaiki, bukan berhenti.'],
            ],
          },
          [
            ['Margin bersih 8 dari pendapatan 50 adalah...', ['8%', '16%', '40%', '50%'], 1, '8/50 = 16%.'],
            ['Margin kotor tetap tetapi margin bersih turun berarti...', ['Harga pokok naik', 'Biaya operasi membengkak', 'Pendapatan nol', 'Tidak ada arti'], 1, 'Selisihnya ada di biaya operasi.'],
          ],
          'margin',
        ),
        lesson(
          'lk-6-likuiditas', 'Likuiditas: Mampukah Membayar yang Jatuh Tempo?', 'Menengah', '6 min',
          'Likuiditas menilai kemampuan membayar kewajiban jangka pendek. Rasio lancar membandingkan aset lancar dengan kewajiban lancar.',
          'Rasio Lancar',
          'Seperti membandingkan tabungan yang bisa dipakai bulan ini dengan tagihan bulan ini.',
          'Rasio lancar = aset lancar / kewajiban lancar. Ilustrasi: aset lancar Rp 60 juta dan kewajiban lancar Rp 40 juta menghasilkan 1,5. Di atas 1 umumnya berarti ada cukup aset jangka pendek, tetapi lihat isinya: bila sebagian besar adalah stok lambat laku, kemampuan bayar sebenarnya lebih rendah. Tidak ada angka ajaib yang cocok untuk semua usaha.',
          'Likuiditas x Ketenangan', 'Usaha sehat bisa jatuh karena tagihan bertumpuk di waktu yang buruk.',
          'Rasio Bagus, Kas Kosong (ilustrasi)', 'Rasio lancar terlihat 1,8, tetapi sebagian besar adalah stok yang sulit dijual cepat. Saat tagihan datang, kasnya tidak cukup.',
          'Lihat isi aset lancar, bukan hanya rasionya.',
          ['Hitung rasio lancar usahamu.', 'Pisahkan kas dan piutang dari stok.', 'Tetapkan batas kas minimum.'],
          {
            title: 'Dilema Rasio yang Menenangkan', context: 'Rasio lancarmu 1,8, tetapi kasmu kecil.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Memeriksa komposisi aset lancar dan menyiapkan kas atau tempo tagihan yang lebih aman.', 'Kamu bersiap menghadapi tagihan.', 'Isi aset menentukan kemampuan bayar.'],
              ['Tenang karena rasio di atas 1.', 'Kas bisa tidak cukup.', 'Rasio bisa menipu bila isinya lambat cair.'],
              ['Mengabaikan rasio.', 'Kamu kehilangan peringatan dini.', 'Rasio tetap berguna.'],
            ],
          },
          [
            ['Aset lancar 60 dan kewajiban lancar 40 memberi rasio...', ['0,67', '1,5', '2,5', '20'], 1, '60/40 = 1,5.'],
            ['Rasio lancar sebaiknya dibaca bersama...', ['Warna laporan', 'Isi aset lancar', 'Nama usaha', 'Logo'], 1, 'Stok lambat laku tidak sama dengan kas.'],
          ],
        ),
      ],
    },
    {
      title: 'Utang dan Pertanyaan Kritis',
      lessons: [
        lesson(
          'lk-7-utang', 'Utang dan Ekuitas: Seberapa Berat Bebannya?', 'Mahir', '6 min',
          'Utang bisa membantu tumbuh, tetapi menambah risiko. Rasio utang terhadap ekuitas dan kemampuan membayar bunga menunjukkan bebannya.',
          'Rasio Utang dan Kemampuan Bayar',
          'Seperti cicilan rumah: terlalu besar dibanding penghasilan membuat hidup tidak tenang.',
          'Rasio utang terhadap ekuitas = total utang / ekuitas. Ilustrasi: 40/60 = sekitar 0,67. Nilai yang wajar berbeda tiap jenis usaha. Lebih penting: apakah arus kas rutin cukup untuk membayar cicilan dan bunga dengan nyaman? Perhatikan juga apakah utang dipakai untuk aset yang menghasilkan, atau menutupi kerugian rutin.',
          'Utang x Risiko', 'Utang memperbesar hasil ketika usaha baik dan memperbesar kerugian ketika usaha buruk.',
          'Cicilan yang Menekan (ilustrasi)', 'Pemilik meminjam untuk ekspansi, tetapi penjualan tidak naik secepat perkiraan. Cicilan menyedot hampir seluruh kas, sehingga ia harus memangkas pengeluaran lain.',
          'Utang aman bila arus kas nyaman membayarnya.',
          ['Hitung total cicilan bulanan dibanding kas operasi.', 'Hitung rasio utang terhadap ekuitas.', 'Uji skenario penjualan turun 20%.'],
          {
            title: 'Dilema Pinjaman Tambahan', context: 'Kamu ditawari pinjaman tambahan untuk ekspansi, padahal cicilan sekarang sudah cukup besar.',
            dilemma: 'Bagaimana kamu memutuskan?',
            choices: [
              ['Menguji apakah arus kas tetap nyaman bila penjualan turun, lalu memutuskan.', 'Kamu mengukur risiko sebelum menambah beban.', 'Uji skenario terburuk.'],
              ['Mengambil karena tawaran menarik.', 'Cicilan bisa menekan kas.', 'Tawaran bukan alasan.'],
              ['Menolak semua utang selamanya.', 'Kamu mungkin melewatkan peluang sehat.', 'Utang perlu dinilai, bukan ditakuti.'],
            ],
          },
          [
            ['Utang 40 dan ekuitas 60 memberi rasio kira-kira...', ['0,67', '1,5', '2', '100'], 0, '40/60 sekitar 0,67.'],
            ['Pertanyaan penting soal utang adalah...', ['Warna kontrak', 'Apakah arus kas nyaman membayarnya', 'Nama pemberi', 'Panjang dokumen'], 1, 'Kemampuan bayar menentukan.'],
          ],
        ),
        lesson(
          'lk-8-kritis', 'Bertanya Kritis pada Angka: Tren, Konteks, dan Tanda Waspada', 'Mahir', '7 min',
          'Angka tunggal tidak berarti banyak. Lihat tren, bandingkan, dan tanyakan penjelasan. Jalur ini untuk memahami, bukan menilai saham atau menyarankan investasi.',
          'Tren dan Pertanyaan Kritis',
          'Seperti dokter yang melihat riwayat tekanan darah, bukan satu kali ukur.',
          'Tanyakan: bagaimana tren 3 sampai 5 periode? Apa penyebab perubahan besar? Apakah ada biaya satu kali atau pendapatan sekali? Apakah angka dihitung dengan cara yang sama? Contoh tanda waspada (ilustrasi): omzet naik 20% tetapi margin bersih turun dari 10% ke 7,5%; piutang naik jauh lebih cepat dari penjualan; kas operasi negatif berkali-kali walau laba positif. Tanda waspada adalah alasan bertanya, bukan vonis. Untuk keputusan investasi atau pinjaman besar, tanyakan akuntan atau penasihat keuangan berlisensi.',
          'Angka x Etika', 'Laporan bisa dipoles. Pertanyaan yang baik dan sikap jujur pada angka sendiri melindungi dari salah keputusan.',
          'Laporan yang Terlalu Rapi (ilustrasi)', 'Seorang pemilik sadar labanya selalu persis sesuai target. Ia menelusuri dan menemukan pencatatan yang sering disesuaikan di akhir bulan, lalu menertibkan pencatatan agar angka mencerminkan kenyataan.',
          'Bandingkan, tanyakan, dan jangan memoles angka sendiri.',
          ['Susun tren 6 bulan untuk tiga angka kunci.', 'Tulis tiga pertanyaan untuk setiap lonjakan.', 'Jangan menyesuaikan angka agar tampak bagus.'],
          {
            title: 'Dilema Angka yang Tampak Buruk', context: 'Sebelum bertemu calon pemberi pinjaman, kamu tergoda memoles angka agar tampak lebih baik.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menyajikan angka apa adanya dengan penjelasan dan rencana perbaikan.', 'Kamu dipercaya dan terhindar dari masalah hukum.', 'Kejujuran melindungi.'],
              ['Memoles angka agar tampak bagus.', 'Berisiko hukum dan merusak kepercayaan.', 'Memalsukan angka berbahaya.'],
              ['Menghindari pertemuan.', 'Kamu kehilangan kesempatan.', 'Hadapi dengan jujur.'],
            ],
          },
          [
            ['Omzet naik 20% tetapi margin bersih turun merupakan...', ['Alasan untuk bertanya', 'Vonis pasti', 'Tanda sukses', 'Tidak penting'], 0, 'Tanda waspada mengajak menyelidiki.'],
            ['Tren sebaiknya dilihat dari...', ['Satu angka', 'Beberapa periode', 'Perasaan', 'Tebakan'], 1, 'Pola lebih informatif daripada satu titik.'],
          ],
        ),
      ],
    },
  ],
});
