import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum tentang proses, SOP, dan kontrol mutu untuk usaha kecil. Angka (menit, persen, rupiah) adalah
// ilustrasi hitung. Kerangka dikutip dengan penulis dan tahunnya, tanpa klaim afiliasi. Jalur ini tidak mencakup
// standar keamanan pangan, keselamatan kerja, atau sertifikasi yang diwajibkan peraturan; untuk itu rujuk
// peraturan yang berlaku dan pihak berwenang. Bukan nasihat hukum.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Psikologi']);

export const PROCESS_QUALITY_CURRICULUM = buildPath({
  id: 'curriculum-operasi-rapi-sop',
  topic: 'Operasi yang Rapi: Proses, SOP, dan Kontrol Mutu untuk Usaha Kecil',
  description:
    'Delapan pelajaran agar usahamu berjalan konsisten tanpa bergantung pada ingatan satu orang: memetakan proses, menulis SOP dan checklist satu halaman, menemukan hambatan, mengurangi pemborosan, mengendalikan mutu, melatih dan menyerahkan tugas, mengukur dan memperbaiki, serta menumbuhkan usaha tanpa menjadi kacau. Dengan hitungan ilustrasi.',
  stages: [
    {
      title: 'Melihat dan Menuliskan Proses',
      lessons: [
        lesson(
          'sp-1-peta', 'Peta Proses: Melihat Alur Kerja dari Pesanan sampai Diterima Pelanggan', 'Pemula', '6 min',
          'Proses adalah rangkaian langkah yang mengubah masukan menjadi hasil. Menggambarnya di kertas membuat langkah yang berulang, menunggu, atau sering salah terlihat.',
          'Peta Proses (Input - Langkah - Output)',
          'Seperti peta jalan: tanpa peta kamu hanya merasa macet, dengan peta kamu tahu di persimpangan mana antrean terjadi.',
          'Langkah membuat peta proses: (1) tentukan awal dan akhir proses, misalnya "pesanan masuk" sampai "barang diterima pelanggan"; (2) tulis setiap langkah sebagai kotak, urut, dengan siapa yang mengerjakan; (3) tandai tempat menunggu, serah-terima antarorang, dan langkah yang sering salah; (4) tanyakan pada orang yang mengerjakan, bukan hanya mengira-ngira, karena cara kerja sebenarnya sering berbeda dari yang dibayangkan pemilik. Contoh ilustrasi proses pesanan kedai: pesanan masuk, dicatat, bahan disiapkan, dimasak, dikemas, diserahkan. Setiap serah-terima antarorang adalah tempat informasi mudah hilang. Peta tidak harus rapi atau memakai simbol khusus; kertas dan pensil cukup.',
          'Proses x Kejujuran', 'Peta yang jujur menunjukkan bagaimana pekerjaan benar-benar berjalan, bukan bagaimana seharusnya. Selisih keduanya adalah bahan perbaikan.',
          'Pesanan yang Sering Tertukar (ilustrasi)', 'Pemilik kedai sering mendapat keluhan pesanan tertukar. Setelah memetakan alur dan menanyai pegawai, ia melihat pesanan dicatat di dua tempat berbeda lalu disalin ulang. Dengan satu catatan yang langsung dibawa ke dapur, pesanan tertukar menjadi jarang.',
          'Gambar alur apa adanya, lalu cari tempat sering salah.',
          ['Pilih satu proses penting dan tulis 5 sampai 8 langkahnya.', 'Tandai serah-terima dan tempat menunggu.', 'Tanyakan ke orang yang mengerjakan: bagian mana yang paling sering salah?'],
          {
            title: 'Dilema Keluhan Berulang', context: 'Pelanggan beberapa kali mengeluh pesanan terlambat dan salah.',
            dilemma: 'Apa langkah pertamamu?',
            choices: [
              ['Memetakan alur pesanan bersama orang yang mengerjakannya untuk menemukan langkah atau serah-terima yang bermasalah.', 'Kamu menemukan penyebab sebenarnya, bukan menyalahkan orang.', 'Masalah berulang biasanya berakar pada proses.'],
              ['Memarahi pegawai yang terakhir membuat kesalahan.', 'Kesalahan berulang karena prosesnya tidak berubah.', 'Menyalahkan orang jarang memperbaiki sistem.'],
              ['Menambah jumlah pegawai tanpa memeriksa alur.', 'Alur yang rusak tetap rusak, dan biaya naik.', 'Memperbaiki proses sering lebih murah daripada menambah orang.'],
            ],
          },
          [
            ['Peta proses berguna untuk...', ['Menghias dinding', 'Melihat langkah, serah-terima, dan tempat sering salah', 'Menambah pajak', 'Mengurangi pelanggan'], 1, 'Peta membuat alur kerja terlihat.'],
            ['Sumber informasi terbaik tentang cara kerja sebenarnya adalah...', ['Tebakan pemilik', 'Orang yang mengerjakan', 'Pesaing', 'Brosur'], 1, 'Pelaksana tahu praktik nyata.'],
          ],
        ),
        lesson(
          'sp-2-sop', 'SOP dan Checklist Satu Halaman: Menulis Agar Hasilnya Konsisten', 'Pemula', '6 min',
          'SOP yang baik pendek dan dipakai: siapa, kapan, langkah, dan standar hasil. Checklist menangkap langkah penting yang mudah terlupa saat sibuk.',
          'Prosedur Standar dan Checklist',
          'Seperti daftar periksa pilot sebelum terbang: bukan karena pilot bodoh, tetapi karena langkah penting tidak boleh bergantung pada ingatan.',
          'Standard Operating Procedure (SOP) adalah tulisan cara mengerjakan sesuatu dengan standar yang sama. Prinsip: satu proses satu halaman; mulai dari kata kerja ("Panaskan...", "Periksa..."); sebut standar hasil yang bisa diperiksa ("suhu tertentu", "foto sebelum dikirim"); tulis siapa yang bertanggung jawab; sertakan apa yang dilakukan bila ada masalah. Checklist adalah SOP yang disingkat menjadi kotak centang. Atul Gawande (The Checklist Manifesto, 2009) menggambarkan penggunaan checklist pada bidang seperti kedokteran dan penerbangan untuk mengurangi kesalahan pada langkah-langkah penting. SOP hanya berguna bila dipakai: libatkan pelaksana saat menulis, tempel di tempat kerja, dan perbarui. Untuk bidang yang diatur peraturan (keamanan pangan, keselamatan kerja, kesehatan), SOP internal tidak menggantikan kewajiban hukum; ikuti ketentuan yang berlaku.',
          'SOP x Kebebasan', 'SOP tidak mematikan kreativitas; ia membebaskan pikiran dari hal rutin agar tenaga berpikir dipakai untuk hal baru. Standar yang jelas juga membuat pegawai baru cepat percaya diri.',
          'Checklist Buka-Tutup Kedai (ilustrasi)', 'Pemilik sering lupa mengunci gas dan mematikan peralatan karena buru-buru. Ia membuat checklist tujuh butir untuk menutup kedai dan menempelnya di dekat pintu. Setelah dua minggu, tidak ada lagi langkah yang terlewat.',
          'Satu proses, satu halaman, dipakai di tempat kerja.',
          ['Pilih satu proses yang sering salah dan tulis checklist maksimal 10 butir.', 'Minta pelaksana membaca dan memperbaikinya.', 'Tempel di tempat kerja dan perbarui tiap bulan.'],
          {
            title: 'Dilema SOP Tebal', context: 'Kamu menulis SOP 30 halaman, tetapi tidak ada yang membacanya.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Meringkasnya menjadi checklist satu halaman untuk proses yang paling penting, ditulis bersama pelaksana dan ditempel di tempat kerja.', 'SOP dipakai karena singkat dan relevan.', 'SOP yang dipakai lebih berharga daripada yang lengkap tapi tidak dibaca.'],
              ['Mewajibkan semua orang membaca 30 halaman itu.', 'Tidak ada yang mengikuti.', 'Dokumen yang tidak praktis diabaikan.'],
              ['Membuang SOP dan mengandalkan ingatan.', 'Hasil tidak konsisten.', 'Ingatan tidak andal saat sibuk.'],
            ],
          },
          [
            ['SOP yang baik sebaiknya...', ['Sangat tebal', 'Singkat dan dipakai', 'Disembunyikan', 'Hanya untuk pemilik'], 1, 'Yang dipakai yang berguna.'],
            ['SOP internal untuk bidang yang diatur peraturan...', ['Menggantikan hukum', 'Tidak menggantikan kewajiban hukum', 'Selalu cukup', 'Tidak perlu'], 1, 'Peraturan yang berlaku tetap harus diikuti.'],
          ],
        ),
        lesson(
          'sp-3-hambatan', 'Hambatan Proses: Satu Tahap yang Menentukan Kecepatan Seluruhnya', 'Menengah', '7 min',
          'Kecepatan seluruh proses ditentukan tahap yang paling lambat. Mempercepat tahap lain tidak menambah hasil; perbaiki hambatannya dulu.',
          'Hambatan (Bottleneck)',
          'Seperti leher botol: sebesar apa pun badan botol, air hanya keluar sebesar lehernya.',
          'Gagasan hambatan dipopulerkan Eliyahu Goldratt (The Goal, 1984) lewat Theory of Constraints. Hitung waktu per tahap. Contoh ilustrasi tiga tahap per pesanan: persiapan 4 menit, memasak 6 menit, pengemasan 3 menit. Tahap paling lambat 6 menit, jadi kapasitas = 60 / 6 = 10 pesanan per jam. Mempercepat pengemasan dari 3 ke 2 menit tidak menambah kapasitas (tetap 10). Mempercepat memasak dari 6 ke 5 menit menaikkan kapasitas menjadi 60 / 5 = 12 pesanan per jam, tetapi sekarang tahap persiapan 4 menit mulai mendekati hambatan baru. Langkah: temukan hambatan, manfaatkan sepenuhnya (jangan sampai menunggu), sesuaikan tahap lain dengannya, baru perluas bila perlu. Angka ini sederhana; dalam kenyataan beberapa tahap bisa dikerjakan paralel oleh beberapa orang.',
          'Hambatan x Fokus', 'Berusaha memperbaiki semua hal sekaligus menyebar tenaga. Satu hambatan yang diperbaiki memberi hasil lebih besar daripada sepuluh perbaikan di tempat yang bukan hambatan.',
          'Dapur yang Selalu Antre (ilustrasi)', 'Pemilik membeli mesin pengemas yang lebih cepat, tetapi antrean tetap panjang karena hambatannya ada di kompor. Setelah menambah satu kompor, kapasitas naik. Pelajarannya: temukan hambatan sebelum membeli alat.',
          'Temukan tahap paling lambat dan perbaiki itu dulu.',
          ['Ukur waktu tiap tahap pada satu proses.', 'Hitung kapasitas = 60 menit / waktu tahap terlambat.', 'Cari cara mempercepat atau menambah kapasitas tahap itu saja.'],
          {
            title: 'Dilema Beli Alat Baru', context: 'Antrean pesanan panjang dan kamu tergoda membeli mesin pengemas yang lebih cepat, padahal pengemasan hanya 3 menit dari total yang dominan di memasak 6 menit.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Mengukur dulu tiap tahap, menemukan bahwa memasak adalah hambatan, dan menaruh perbaikan di sana.', 'Kapasitas benar-benar naik dengan biaya lebih tepat.', 'Perbaikan di hambatan menaikkan hasil seluruh proses.'],
              ['Membeli mesin pengemas karena terlihat canggih.', 'Antrean tetap sama dan uang terbuang.', 'Mempercepat tahap non-hambatan tidak menambah hasil.'],
              ['Memarahi pegawai agar bekerja lebih cepat.', 'Hambatan strukturalnya tidak hilang.', 'Masalah ada di proses, bukan semangat.'],
            ],
          },
          [
            ['Dengan tahap 4, 6, dan 3 menit, kapasitas per jam = ...', ['10', '12', '15', '20'], 0, '60 / 6 = 10 pesanan.'],
            ['Mempercepat tahap yang bukan hambatan akan...', ['Menaikkan kapasitas banyak', 'Tidak menaikkan kapasitas proses', 'Menurunkan biaya otomatis', 'Menambah hambatan'], 1, 'Kapasitas ditentukan tahap paling lambat.'],
          ],
        ),
      ],
    },
    {
      title: 'Mengurangi Pemborosan dan Menjaga Mutu',
      lessons: [
        lesson(
          'sp-4-boros', 'Pemborosan: Tujuh Tempat Uang dan Waktu Bocor', 'Menengah', '7 min',
          'Pemborosan adalah pekerjaan, bahan, atau waktu yang tidak menambah nilai bagi pelanggan. Mengenalnya membantu menemukan penghematan tanpa menurunkan mutu.',
          'Tujuh Pemborosan (Lean)',
          'Seperti keran bocor kecil: satu tetes tidak terasa, tetapi sebulan bisa menghabiskan satu tandon.',
          'Dalam pendekatan Lean yang dikembangkan di Toyota (Taiichi Ohno), pemborosan dikelompokkan, antara lain: produksi berlebih, menunggu, pengangkutan berlebih, proses berlebih, persediaan berlebih, gerakan tidak perlu, dan cacat. Contoh ilustrasi dapur: pembelian bahan Rp 20 juta per bulan, bahan terbuang 8% = Rp 1,6 juta. Dengan perencanaan stok dan porsi yang lebih baik, terbuang turun ke 5% = Rp 1,0 juta, hemat Rp 0,6 juta per bulan atau Rp 7,2 juta per tahun, dengan asumsi pembelian tetap. Langkah: amati proses, catat bentuk pemborosan, perkirakan nilainya dalam rupiah, lalu perbaiki yang terbesar dulu. Jangan mengurangi hal yang dilihat pelanggan sebagai nilai (misalnya mutu bahan) dan jangan mengorbankan keselamatan atau kepatuhan demi penghematan.',
          'Pemborosan x Kepekaan', 'Pemborosan sering tak terlihat karena sudah dianggap biasa. Menghitung nilainya dalam rupiah membuatnya sulit diabaikan.',
          'Bahan Terbuang yang Dicatat (ilustrasi)', 'Seorang pemilik mulai mencatat bahan yang dibuang setiap hari selama dua minggu dan melihat sebagian besar berasal dari satu menu yang jarang dipesan. Ia menyederhanakan menu dan menyesuaikan pembelian, sehingga bahan terbuang turun.',
          'Catat, hitung dalam rupiah, perbaiki yang terbesar.',
          ['Catat bahan atau waktu yang terbuang selama dua minggu.', 'Hitung nilainya dalam rupiah per bulan.', 'Pilih satu sumber terbesar dan rancang perbaikan.'],
          {
            title: 'Dilema Penghematan', context: 'Untuk menekan biaya, pegawai menyarankan mengganti bahan dengan yang murah meski mutu turun, padahal pemborosan terbesar ada pada bahan yang dibuang.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mengurangi pemborosan (bahan terbuang, menunggu) lebih dulu dan menjaga mutu yang dihargai pelanggan.', 'Biaya turun tanpa merugikan pelanggan.', 'Menyasar pemborosan, bukan nilai.'],
              ['Mengganti bahan dengan yang murah tanpa menguji reaksi pelanggan.', 'Pelanggan bisa pergi.', 'Memotong nilai bukan memotong pemborosan.'],
              ['Tidak melakukan apa-apa karena merasa sudah efisien.', 'Kebocoran tetap berlangsung.', 'Tanpa pengukuran, pemborosan tak terlihat.'],
            ],
          },
          [
            ['Bahan Rp 20 juta dengan 8% terbuang berarti...', ['Rp 0,8 juta', 'Rp 1,6 juta', 'Rp 2,4 juta', 'Rp 4 juta'], 1, '20 x 0,08 = 1,6 juta.'],
            ['Penghematan yang baik berfokus pada...', ['Mengurangi nilai bagi pelanggan', 'Mengurangi pemborosan', 'Menaikkan harga', 'Menghentikan pencatatan'], 1, 'Pemborosan tidak menambah nilai.'],
          ],
        ),
        lesson(
          'sp-5-mutu', 'Kontrol Mutu: Standar, Pemeriksaan, dan Menghitung Cacat', 'Menengah', '7 min',
          'Mutu yang konsisten dimulai dari standar yang jelas, pemeriksaan di titik penting, dan pencatatan cacat. Mencegah di awal biasanya lebih murah daripada memperbaiki di akhir.',
          'Standar, Pemeriksaan, Tingkat Cacat',
          'Seperti penjahit yang mengukur sebelum memotong: kesalahan di awal berlipat mahal bila baru ketahuan setelah jadi.',
          'Langkah: (1) tentukan standar mutu yang bisa diperiksa (ukuran, rasa, warna, kelengkapan); (2) tentukan titik pemeriksaan, sebaiknya dekat sumber masalah, bukan hanya di akhir; (3) catat setiap cacat dan penyebabnya; (4) hitung tingkat cacat. Contoh ilustrasi: dari 500 unit, 15 cacat = 3%. Bila biaya penanganan tiap retur Rp 25.000 (kirim ulang, penggantian, waktu), biaya cacat = 15 x 25.000 = Rp 375.000, belum termasuk kepercayaan pelanggan yang hilang. Bila penyebab terbanyak adalah satu langkah pengemasan, memperbaikinya lebih efektif daripada memeriksa semua unit. Pemeriksaan sampel (mengecek sebagian unit) dapat menghemat waktu, tetapi untuk hal yang menyangkut keselamatan konsumen periksa lebih ketat dan ikuti peraturan yang berlaku.',
          'Mutu x Kepercayaan', 'Pelanggan jarang mengingat seratus pesanan yang benar, tetapi mengingat satu yang salah. Konsistensi membangun reputasi lebih kuat daripada keunggulan sesekali.',
          'Cacat yang Ternyata Satu Sumber (ilustrasi)', 'Pemilik toko mencatat penyebab 15 retur selama sebulan dan menemukan 9 berasal dari kemasan yang kurang kuat. Setelah mengganti kemasan, retur turun menjadi 6 pada bulan berikutnya, tanpa menambah pemeriksa.',
          'Tetapkan standar, periksa di titik penting, hitung cacat.',
          ['Tulis tiga standar mutu yang bisa diperiksa untuk produkmu.', 'Catat cacat dan penyebabnya selama sebulan.', 'Hitung tingkat cacat dan biayanya.'],
          {
            title: 'Dilema Retur yang Berulang', context: 'Sebulan terakhir ada 15 retur dari 500 unit dan kamu bingung harus memperbaiki apa.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mencatat penyebab tiap retur, mencari penyebab terbanyak, dan memperbaiki langkah proses yang menyebabkannya.', 'Perbaikan tepat sasaran dan hasilnya terukur.', 'Data penyebab menunjukkan di mana mutu bocor.'],
              ['Meminta pegawai lebih teliti tanpa mengubah apa pun.', 'Penyebabnya tetap ada.', 'Imbauan tidak mengubah proses.'],
              ['Menganggap retur wajar dan mengabaikannya.', 'Biaya dan keluhan terus berulang.', 'Retur adalah sinyal perbaikan.'],
            ],
          },
          [
            ['15 cacat dari 500 unit adalah tingkat cacat...', ['1%', '3%', '5%', '15%'], 1, '15 / 500 = 3%.'],
            ['Pemeriksaan sebaiknya dilakukan...', ['Hanya di akhir', 'Di titik penting, dekat sumber masalah', 'Tidak pernah', 'Hanya oleh pemilik'], 1, 'Mencegah lebih murah daripada memperbaiki.'],
          ],
        ),
        lesson(
          'sp-6-latih', 'Melatih dan Menyerahkan Tugas: Usaha yang Tidak Bergantung pada Satu Orang', 'Pemula', '6 min',
          'Bila hanya satu orang yang tahu cara mengerjakan sesuatu, usahamu rapuh. Dokumentasikan, latih lebih dari satu orang, dan serahkan tugas dengan standar yang jelas.',
          'Pelatihan Silang dan Serah-Terima',
          'Seperti tim dengan pemain cadangan: pertandingan tetap berjalan meski satu pemain absen.',
          'Risiko ketergantungan pada satu orang (sering disebut risiko "orang kunci") nyata pada usaha kecil: bila ia sakit atau berhenti, proses terhenti. Langkah: (1) daftar tugas penting dan siapa yang bisa mengerjakannya; (2) tandai yang hanya bisa dikerjakan satu orang; (3) untuk tiap tugas itu, tulis SOP singkat dan latih satu orang cadangan (pelatihan silang); (4) saat menyerahkan tugas, jelaskan hasil yang diharapkan, standar, batas wewenang, dan kapan melapor; (5) beri umpan balik. Metode pelatihan yang sederhana: tunjukkan, kerjakan bersama, awasi, lalu lepas. Soal hubungan kerja, kontrak, dan hak pegawai mengikuti peraturan ketenagakerjaan yang berlaku; konsultasikan hal tersebut dengan pihak yang kompeten, jalur ini tidak membahasnya.',
          'Pelatihan x Ketahanan', 'Melatih orang lain bukan kehilangan kendali, melainkan membeli ketenangan. Pemilik yang bisa libur sehari tanpa usaha berhenti adalah pemilik yang usahanya tangguh.',
          'Hanya Satu yang Bisa Menggoreng (ilustrasi)', 'Di sebuah kedai, hanya satu juru masak yang tahu resep bumbu. Saat ia sakit tiga hari, kedai tutup. Setelah itu pemilik menulis resep standar dan melatih dua orang lain, sehingga kedai bisa tetap buka.',
          'Latih lebih dari satu orang untuk tugas penting.',
          ['Daftar lima tugas penting dan siapa yang bisa mengerjakannya.', 'Pilih satu tugas yang hanya satu orang bisa dan tulis SOP-nya.', 'Jadwalkan latihan untuk satu orang cadangan.'],
          {
            title: 'Dilema Orang Kunci', context: 'Satu pegawai memegang semua pengetahuan penting dan ia meminta cuti panjang.',
            dilemma: 'Apa yang kamu siapkan?',
            choices: [
              ['Meminta ia menuliskan langkah penting dan melatih satu orang cadangan sebelum cuti, lalu mengujinya.', 'Usaha tetap berjalan dan pegawai itu tenang cuti.', 'Pelatihan silang mengurangi ketergantungan.'],
              ['Menolak cuti agar usaha aman.', 'Hubungan kerja memburuk dan ketergantungan tetap.', 'Menekan orang bukan solusi struktural.'],
              ['Berharap tidak ada masalah selama ia cuti.', 'Usaha bisa terhenti.', 'Harapan bukan rencana.'],
            ],
          },
          [
            ['Pelatihan silang bertujuan agar...', ['Semua orang melakukan semuanya', 'Lebih dari satu orang bisa mengerjakan tugas penting', 'Pegawai dipecat', 'Tidak ada SOP'], 1, 'Mengurangi ketergantungan pada satu orang.'],
            ['Saat menyerahkan tugas, jelaskan...', ['Hanya nama tugas', 'Hasil, standar, wewenang, dan kapan melapor', 'Hanya tenggat', 'Tidak perlu'], 1, 'Kejelasan mengurangi salah paham.'],
          ],
        ),
      ],
    },
    {
      title: 'Mengukur, Memperbaiki, dan Bertumbuh',
      lessons: [
        lesson(
          'sp-7-ukur', 'Ukur dan Perbaiki: Metrik Sederhana dan Siklus PDCA', 'Menengah', '7 min',
          'Perbaikan berkelanjutan butuh angka sederhana yang dicek rutin dan siklus kecil: rencanakan, coba, periksa, tetapkan. Satu perubahan pada satu waktu.',
          'Metrik Operasional dan PDCA',
          'Seperti pelari yang mencatat waktu tiap latihan: tanpa catatan tidak tahu apakah latihan berhasil.',
          'Pilih tiga sampai lima metrik yang mewakili kesehatan operasi: waktu siklus (dari pesanan sampai terkirim), ketepatan waktu, tingkat cacat atau retur, dan biaya bahan terbuang. Contoh ilustrasi: dari 50 pesanan, 46 terkirim tepat waktu = 92%. Siklus PDCA (Plan-Do-Check-Act), dikaitkan dengan Walter Shewhart dan W. Edwards Deming: rencanakan perubahan kecil dan hasil yang diharapkan, coba dalam skala kecil, periksa angkanya, lalu tetapkan bila berhasil atau ubah bila tidak. Ubah satu hal pada satu waktu agar kamu tahu penyebab perubahan hasil. Hindari metrik yang terlalu banyak; pilih yang benar-benar kamu pakai untuk memutuskan. Waspadai ukuran yang bisa dimanipulasi (misalnya menghapus pesanan bermasalah dari hitungan).',
          'Ukuran x Kejujuran', 'Metrik yang dipakai untuk menyalahkan orang membuat orang menyembunyikan masalah. Pakai untuk belajar agar orang berani melaporkan kenyataan.',
          'Satu Perubahan per Minggu (ilustrasi)', 'Pemilik mencatat ketepatan waktu 92% dan ingin 96%. Ia mencoba satu perubahan, memisahkan area pengemasan, selama dua minggu, lalu memeriksa angkanya. Setelah naik, perubahan itu dijadikan standar, dan ia beralih ke masalah berikutnya.',
          'Satu metrik, satu perubahan, satu pemeriksaan.',
          ['Pilih tiga metrik operasi dan catat mingguan.', 'Rencanakan satu perubahan kecil dengan hasil yang diharapkan.', 'Periksa angka setelah dua minggu dan putuskan.'],
          {
            title: 'Dilema Banyak Perubahan Sekaligus', context: 'Kamu ingin memperbaiki lima hal di dapur dan mulai mengubah semuanya minggu ini.',
            dilemma: 'Bagaimana kamu melakukannya?',
            choices: [
              ['Mengubah satu hal pada satu waktu, mengukur dampaknya, lalu memutuskan menetapkan atau mengubah.', 'Kamu tahu perubahan mana yang berhasil.', 'Satu perubahan per siklus membuat penyebab jelas.'],
              ['Mengubah semuanya sekaligus.', 'Tak jelas mana yang berhasil dan tim kewalahan.', 'Banyak perubahan menyulitkan pembelajaran.'],
              ['Tidak mengubah apa pun karena takut gagal.', 'Masalah berlanjut.', 'Percobaan kecil mengurangi risiko.'],
            ],
          },
          [
            ['Siklus PDCA singkatan dari...', ['Plan, Do, Check, Act', 'Pay, Deliver, Collect, Audit', 'Pack, Dispatch, Count, Ask', 'Print, Design, Copy, Archive'], 0, 'Rencanakan, coba, periksa, tetapkan.'],
            ['46 dari 50 pesanan tepat waktu adalah...', ['86%', '90%', '92%', '96%'], 2, '46 / 50 = 92%.'],
          ],
        ),
        lesson(
          'sp-8-skala', 'Bertumbuh Tanpa Kacau: Rapikan Dulu, Baru Perbesar atau Otomatiskan', 'Mahir', '7 min',
          'Proses yang buruk menjadi lebih buruk bila diperbesar atau diotomatiskan. Stabilkan dan dokumentasikan dulu, baru tambah volume, orang, atau alat.',
          'Skala dan Otomasi',
          'Seperti memperlebar jalan yang berlubang: kendaraan lebih banyak justru membuat macet dan kerusakan lebih parah.',
          'Contoh ilustrasi: proses dengan tingkat salah 5%. Pada 100 pesanan per hari ada 5 kesalahan; saat volume naik menjadi 400 per hari, kesalahan menjadi 20 per hari, empat kali lipat, padahal tingkatnya sama. Karena itu, sebelum menambah volume, tekan tingkat kesalahan. Urutan yang sehat: (1) petakan proses; (2) tulis SOP dan stabilkan hasilnya; (3) ukur; (4) baru otomatiskan atau tambah kapasitas pada hambatan. Mengotomatiskan proses yang kacau hanya mempercepat kekacauan. Saat memilih alat (aplikasi kasir, pencatat stok, otomasi pesan), nilai apakah ia menyelesaikan hambatan yang sudah kamu ukur, berapa biaya total, dan apa yang terjadi bila alat itu bermasalah; hindari menyimpan data pelanggan di alat yang tidak kamu pahami keamanannya. Skala juga menuntut pembagian tugas yang jelas (lihat jalur Manajemen Proyek dan Kepemimpinan).',
          'Skala x Disiplin', 'Pertumbuhan menguji proses. Usaha yang tumbuh cepat tanpa fondasi proses sering runtuh karena kekacauan, bukan karena kurang pelanggan.',
          'Aplikasi Baru, Kekacauan yang Sama (ilustrasi)', 'Pemilik membeli aplikasi pesanan canggih, tetapi pesanan tetap salah karena data menu tidak seragam dan tidak ada SOP verifikasi. Setelah merapikan menu dan menulis alur verifikasi, aplikasi itu mulai berguna.',
          'Stabilkan proses dulu, baru perbesar atau otomatiskan.',
          ['Ukur tingkat kesalahan proses utamamu.', 'Perkirakan jumlah kesalahan bila volume naik empat kali.', 'Tulis hambatan yang akan kamu selesaikan sebelum membeli alat.'],
          {
            title: 'Dilema Ekspansi Cepat', context: 'Pesanan naik tajam dan kamu ingin segera menambah cabang, padahal tingkat salah pesanan masih 5% dan prosesnya belum tertulis.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menstabilkan dan menuliskan proses di satu lokasi, menekan tingkat salah, lalu melipatgandakannya dengan SOP dan pelatihan.', 'Cabang baru mengulang proses yang sudah terbukti.', 'Skala berhasil bila fondasi proses kuat.'],
              ['Membuka cabang segera dengan proses yang sama.', 'Kesalahan berlipat di dua tempat.', 'Skala memperbesar masalah yang belum diselesaikan.'],
              ['Menolak semua pertumbuhan.', 'Peluang hilang.', 'Pertumbuhan baik bila siap.'],
            ],
          },
          [
            ['Tingkat salah 5% pada 400 pesanan menghasilkan...', ['5 salah', '10 salah', '20 salah', '40 salah'], 2, '400 x 0,05 = 20.'],
            ['Mengotomatiskan proses yang kacau akan...', ['Memperbaikinya otomatis', 'Mempercepat kekacauan', 'Menghapus biaya', 'Menaikkan mutu pasti'], 1, 'Rapikan dulu sebelum otomasi.'],
          ],
        ),
      ],
    },
  ],
});
