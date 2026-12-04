import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum tentang riset pasar dan validasi pelanggan skala usaha kecil. Angka (responden, rupiah, persen)
// adalah ilustrasi hitung, bukan data pasar nyata. Kerangka dikutip dengan penulis dan tahunnya. Riset yang
// mengumpulkan data pribadi tunduk pada aturan pelindungan data yang berlaku; konsultasikan bila skalanya besar.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Psikologi']);

export const MARKET_RESEARCH_CURRICULUM = buildPath({
  id: 'curriculum-riset-validasi-pelanggan',
  topic: 'Riset Pasar dan Validasi Pelanggan: Uji Dulu Sebelum Menghabiskan Modal',
  description:
    'Delapan pelajaran untuk memastikan ada orang yang benar-benar mau membeli: merumuskan pertanyaan riset, wawancara pelanggan yang jujur, survei yang tidak menyesatkan, memperkirakan ukuran pasar, membaca pesaing dan alternatif, uji minat murah, menafsirkan hasil tanpa menipu diri, dan etika riset. Dengan hitungan ilustrasi.',
  stages: [
    {
      title: 'Bertanya yang Benar',
      lessons: [
        lesson(
          'rp-1-pertanyaan', 'Mulai dari Keputusan: Riset Apa yang Benar-Benar Kamu Butuhkan?', 'Pemula', '6 min',
          'Riset yang baik dimulai dari keputusan yang akan berubah karenanya. Tulis keputusan, hipotesis, dan hasil apa yang akan mengubah langkahmu sebelum bertanya kepada siapa pun.',
          'Pertanyaan Keputusan dan Hipotesis',
          'Seperti memeriksa kesehatan: kamu tidak melakukan semua tes, hanya yang hasilnya mengubah tindakan dokter.',
          'Langkah: (1) tulis keputusan yang akan diambil, misalnya "membuka layanan antar atau tidak"; (2) tulis hipotesis yang bisa salah, misalnya "paling sedikit 30% pelanggan tetap mau membayar ongkos antar"; (3) tentukan sebelum riset apa hasil yang berarti lanjut, ubah, atau berhenti; (4) pilih cara paling murah yang cukup menjawabnya. Riset tanpa keputusan menghasilkan laporan menarik yang tidak dipakai. Prinsip ini dekat dengan pengembangan berbasis hipotesis dalam metode Lean Startup (Eric Ries, 2011), tetapi tidak bergantung padanya. Ingat: riset mengurangi ketidakpastian, tidak menghilangkannya.',
          'Riset x Keberanian', 'Menulis kriteria berhenti sebelum riset melindungi dari kebiasaan menafsirkan hasil agar sesuai keinginan.',
          'Layanan Antar yang Diuji Dulu (ilustrasi)', 'Pemilik kedai ingin membuka layanan antar. Ia menulis hipotesis dan batasnya: bila kurang dari 30% pelanggan tetap mau membayar ongkos, ia tidak melanjutkan. Hasil survei kecil menunjukkan 18%, sehingga ia menunda dan mencoba penjemputan di tempat.',
          'Tulis keputusan, hipotesis, dan batas hasil sebelum riset.',
          ['Tulis satu keputusan yang sedang kamu pertimbangkan.', 'Rumuskan hipotesis yang bisa salah dan angka batasnya.', 'Pilih cara riset termurah yang cukup.'],
          {
            title: 'Dilema Riset Tanpa Arah', context: 'Kamu ingin "meneliti pasar" tetapi belum tahu keputusan apa yang akan diambil.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menulis dulu keputusan, hipotesis, dan hasil yang akan mengubah langkahmu, baru memilih cara riset.', 'Riset terarah dan hasilnya langsung dipakai.', 'Keputusan yang jelas menentukan riset yang perlu.'],
              ['Mengumpulkan data sebanyak mungkin dulu.', 'Banyak data, sedikit kegunaan.', 'Data tanpa pertanyaan sulit dipakai.'],
              ['Meniru riset pesaing tanpa tujuan sendiri.', 'Hasil mungkin tidak relevan.', 'Konteks usahamu berbeda.'],
            ],
          },
          [
            ['Riset yang baik dimulai dari...', ['Kuesioner panjang', 'Keputusan yang akan berubah karenanya', 'Laporan tebal', 'Biaya besar'], 1, 'Tujuan keputusan mengarahkan riset.'],
            ['Batas hasil sebaiknya ditulis...', ['Setelah melihat hasil', 'Sebelum riset', 'Tidak perlu', 'Kepada pesaing'], 1, 'Agar hasil tidak ditafsirkan sesuka hati.'],
          ],
        ),
        lesson(
          'rp-2-wawancara', 'Wawancara Pelanggan: Tanya Apa yang Mereka Lakukan, Bukan Apa yang Mereka Pikir', 'Menengah', '7 min',
          'Orang sopan dan suka menyenangkan, sehingga pertanyaan "apakah kamu akan membeli?" menghasilkan jawaban baik yang tidak bisa diandalkan. Tanyakan perilaku nyata di masa lalu.',
          'Wawancara Berbasis Perilaku',
          'Seperti bertanya pada temanmu "apakah kamu akan rajin olahraga?": hampir semua menjawab ya. Tanya "kapan terakhir kamu berolahraga?" dan kamu tahu kenyataannya.',
          'Rob Fitzpatrick (The Mom Test, 2013) menyarankan pertanyaan yang tetap menghasilkan kebenaran meski ditanyakan kepada ibumu: (1) bicarakan hidup mereka, bukan idemu; (2) tanyakan kejadian nyata di masa lalu ("ceritakan terakhir kali kamu mengalami masalah ini"); (3) hindari pertanyaan pemandu dan hipotetis ("apakah kamu akan memakai...?"); (4) gali apa yang sudah mereka coba dan berapa yang sudah dikeluarkan untuk masalah itu; (5) dengarkan lebih banyak daripada bicara; (6) catat kata-kata mereka. Sinyal kuat: mereka sudah membayar, mencoba cara lain, atau meluangkan waktu untuk masalah itu. Sinyal lemah: pujian sopan ("ide bagus!"). Wawancara 8 sampai 10 orang yang sesuai sasaran sering sudah memunculkan pola, tetapi ini patokan, bukan jaminan.',
          'Wawancara x Kerendahan Hati', 'Mudah jatuh cinta pada ide sendiri lalu mendengar hanya yang menyenangkan. Wawancara yang baik bisa terasa tidak nyaman karena kenyataannya tidak seperti harapan.',
          'Pujian yang Tidak Berarti (ilustrasi)', 'Seorang pengrajin bertanya kepada 10 teman apakah mereka akan membeli produknya, dan semua bilang ya. Ketika ia bertanya kapan terakhir mereka membeli barang serupa dan berapa harganya, hanya dua yang pernah, dan harganya jauh di bawah rencananya.',
          'Tanya kejadian nyata, bukan janji masa depan.',
          ['Tulis lima pertanyaan tentang perilaku masa lalu pelanggan.', 'Wawancarai tiga orang sasaran, dengarkan lebih banyak.', 'Catat kata-kata mereka dan perilaku yang sudah terjadi.'],
          {
            title: 'Dilema Jawaban Manis', context: 'Semua orang yang kamu tanya bilang idemu bagus dan akan membeli.',
            dilemma: 'Bagaimana kamu menafsirkan?',
            choices: [
              ['Mencari bukti perilaku nyata (sudah membayar, sudah mencoba alternatif, mau pra-pesan) dan menganggap pujian saja sebagai sinyal lemah.', 'Kamu membedakan minat nyata dari sopan santun.', 'Tindakan lebih jujur daripada kata-kata.'],
              ['Menganggap semuanya pasti membeli.', 'Kamu bisa menyiapkan stok yang tak terjual.', 'Janji hipotetis tidak selalu menjadi pembelian.'],
              ['Berhenti percaya pada semua pelanggan.', 'Kamu kehilangan sumber belajar.', 'Cari perilaku nyata, jangan berhenti bertanya.'],
            ],
          },
          [
            ['Pertanyaan yang lebih jujur adalah...', ['"Apakah kamu akan membeli ini?"', '"Kapan terakhir kamu mengalami masalah ini dan apa yang kamu lakukan?"', '"Apakah idemu bagus?"', '"Kamu suka tidak?"'], 1, 'Perilaku nyata lebih dapat diandalkan.'],
            ['Sinyal minat yang kuat adalah...', ['Pujian sopan', 'Sudah membayar atau mencoba cara lain', 'Senyuman', 'Mengangguk'], 1, 'Komitmen nyata lebih berarti.'],
          ],
        ),
        lesson(
          'rp-3-survei', 'Survei yang Tidak Menyesatkan: Pertanyaan, Sampel, dan Ketelitian', 'Menengah', '7 min',
          'Survei bisa menyesatkan lewat pertanyaan yang memandu, sampel yang bias, atau kesimpulan berlebihan dari responden sedikit. Rancang dengan hati-hati dan ketahui batas ketelitiannya.',
          'Desain Survei dan Galat Sampel',
          'Seperti menimbang beras dengan mengambil segenggam: hasilnya baik bila segenggam itu mewakili karungnya.',
          'Prinsip: (1) pertanyaan netral dan satu hal per pertanyaan ("Seberapa puas dengan harga dan layanan?" menggabungkan dua hal); (2) hindari pertanyaan memandu ("Setujukah bahwa produk kami sangat berkualitas?"); (3) pilihan jawaban lengkap dan tidak tumpang tindih; (4) pendek, dengan pertanyaan terpenting lebih dulu; (5) uji coba pada beberapa orang. Soal sampel: survei hanya mewakili bila respondennya mewakili. Teman dan pengikut media sosial biasanya sampel nyaman (convenience sample) yang cenderung bias. Ketelitian untuk sampel acak sederhana kira-kira 1,96 x akar dari (0,5 x 0,5 / n): untuk 100 responden sekitar plus minus 9,8 poin persentase, untuk 400 responden sekitar plus minus 4,9. Artinya hasil "40%" dari 100 orang bisa berarti kira-kira 30% sampai 50%. Rumus ini hanya berlaku untuk sampel acak; sampel nyaman bisa meleset lebih jauh dan tidak terselamatkan oleh jumlah.',
          'Survei x Skeptisisme', 'Angka persen terlihat pasti, padahal bergantung pada siapa yang ditanya dan bagaimana. Tanyakan: siapa respondennya dan berapa banyak?',
          '60% Setuju dari 20 Orang (ilustrasi)', 'Pemilik toko menyurvei 20 pelanggan setia dan 60% setuju dengan harga baru. Ia hampir menerapkan harga itu ke semua pelanggan. Setelah memikirkan sampelnya (hanya pelanggan setia, hanya 20 orang), ia menguji harga baru pada satu minggu dahulu.',
          'Pertanyakan sampel dan jumlah sebelum percaya angkanya.',
          ['Tulis ulang satu pertanyaan survei yang memandu menjadi netral.', 'Hitung ketelitian untuk n = 100 dan n = 400.', 'Tulis siapa saja yang mungkin tidak terwakili.'],
          {
            title: 'Dilema Survei Kecil', context: 'Survei 25 pengikut media sosialmu menunjukkan 70% mau membeli produk baru.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menganggapnya sinyal awal saja, menyadari sampelnya kecil dan bias, lalu menguji dengan pra-pesan atau uji kecil.', 'Keputusan didasarkan pada bukti yang lebih kuat.', 'Sampel nyaman kecil tidak mewakili pasar.'],
              ['Memproduksi dalam jumlah besar karena 70% terdengar tinggi.', 'Stok bisa tidak terjual.', 'Persen dari sampel kecil dan bias menyesatkan.'],
              ['Mengabaikan hasilnya sepenuhnya.', 'Kamu kehilangan sinyal awal.', 'Sinyal lemah tetap bisa dipakai untuk menyusun uji berikutnya.'],
            ],
          },
          [
            ['Pertanyaan survei yang baik...', ['Memandu jawaban', 'Netral dan satu hal', 'Selalu panjang', 'Ganda makna'], 1, 'Netral dan jelas menghindari bias.'],
            ['Ketelitian sekitar untuk 400 responden acak adalah...', ['plus minus 9,8', 'plus minus 4,9', 'plus minus 1', 'plus minus 20'], 1, '1,96 x 0,5 / 20 = 0,049.'],
          ],
        ),
      ],
    },
    {
      title: 'Membaca Pasar',
      lessons: [
        lesson(
          'rp-4-ukuran', 'Ukuran Pasar dari Bawah ke Atas: Hitung Pelanggan, Bukan Persen Pasar', 'Menengah', '7 min',
          'Klaim "pasar kita triliunan" jarang berguna. Hitung dari bawah: berapa pelanggan yang bisa dijangkau, berapa yang membeli, dan berapa nilai per pelanggan.',
          'Perhitungan Pasar Bottom-Up',
          'Seperti menghitung penghasilan warung dari jumlah pembeli per hari dikali belanja rata-rata, bukan dari "jika 1% penduduk kota membeli".',
          'Pendekatan atas ke bawah ("pasar 100 triliun, kita ambil 1%") mudah tetapi menyesatkan karena persennya ditebak. Pendekatan bawah ke atas menghitung dari unit yang bisa diverifikasi: jumlah calon pelanggan yang bisa dijangkau x tingkat pembelian x nilai per pelanggan. Istilah TAM (total pasar), SAM (bagian yang bisa dilayani), dan SOM (bagian yang realistis direbut) sering dipakai, dan nilainya perlu dihitung dari data yang bisa dicek. Contoh ilustrasi: 2.000 kedai di area yang bisa kamu jangkau x Rp 150.000 per bulan x 12 = Rp 3,6 miliar per tahun potensi. Bila realistis meraih 5% = Rp 180 juta per tahun. Angka-angka ini ilustrasi; sumber data jumlah kedai harus kamu cari sendiri (misalnya data resmi atau survei lapangan) dan nilai per pelanggan harus diuji dengan pelanggan nyata.',
          'Pasar x Kejujuran', 'Angka pasar sering dipakai untuk membuat rencana tampak besar. Hitungan bawah ke atas memaksa kamu menunjukkan dari mana setiap angka berasal.',
          'Dari "Pasar Triliunan" ke Daftar Kedai (ilustrasi)', 'Seorang pendiri menulis "pasar 50 triliun". Setelah menghitung kedai di tiga kota yang benar-benar bisa ia kunjungi dan harga yang mau dibayar, ia mendapatkan angka jauh lebih kecil tetapi bisa diuji dan dipakai merencanakan penjualan.',
          'Hitung dari pelanggan yang bisa dijangkau, bukan dari persen tebakan.',
          ['Tulis sasaran pelangganmu dan berapa yang bisa dijangkau.', 'Kalikan dengan tingkat pembelian dan nilai per pelanggan.', 'Catat sumber setiap angka.'],
          {
            title: 'Dilema Angka Pasar Besar', context: 'Rekanmu ingin menulis di proposal "pasar kita 100 triliun, kita ambil 1%".',
            dilemma: 'Apa saranmu?',
            choices: [
              ['Menghitung bawah ke atas dari pelanggan yang bisa dijangkau dan menuliskan sumber serta asumsi tiap angka.', 'Proposal lebih kredibel dan bisa diuji.', 'Angka yang bisa ditelusuri lebih dipercaya.'],
              ['Memakai angka 1% karena terdengar kecil dan aman.', 'Angka itu tebakan tanpa dasar.', '1% dari angka besar tetap tebakan.'],
              ['Menghapus semua angka pasar.', 'Rencana kehilangan dasar.', 'Hitungan yang jujur tetap berguna.'],
            ],
          },
          [
            ['2.000 kedai x Rp 150.000 x 12 = ...', ['Rp 360 juta', 'Rp 3,6 miliar', 'Rp 36 miliar', 'Rp 1,8 miliar'], 1, '2.000 x 150.000 = 300 juta per bulan; x 12 = 3,6 miliar.'],
            ['Pendekatan bawah ke atas menghitung dari...', ['Persen tebakan', 'Unit pelanggan yang bisa dijangkau', 'Pesaing besar', 'Kenaikan harga'], 1, 'Unit yang bisa diverifikasi.'],
          ],
        ),
        lesson(
          'rp-5-pesaing', 'Pesaing dan Alternatif: Termasuk "Tidak Membeli Apa-Apa"', 'Menengah', '6 min',
          'Pesaingmu bukan hanya usaha yang menjual hal serupa, tetapi semua cara pelanggan memecahkan masalah yang sama, termasuk cara manual dan tidak berbuat apa-apa.',
          'Peta Pesaing dan Alternatif',
          'Seperti pesaing kedai kopi: bukan hanya kedai lain, tetapi juga kopi sachet di rumah dan membawa termos dari rumah.',
          'Langkah: (1) tulis masalah yang dipecahkan pelanggan (pekerjaan yang ingin diselesaikan, lihat jalur Pemasaran); (2) daftar semua cara mereka menyelesaikannya sekarang: pesaing langsung, alternatif tidak langsung, cara manual, dan tidak berbuat apa-apa; (3) bandingkan pada hal yang dipedulikan pelanggan (harga, kecepatan, kemudahan, kepercayaan), bukan hanya fitur; (4) cari celah yang belum dilayani; (5) gunakan hanya informasi yang tersedia untuk umum dan jujur: situs, harga yang dipajang, ulasan publik, dan wawancara pelanggan. Jangan menyamar, meminta informasi rahasia, atau melanggar aturan platform. Ulasan pelanggan pesaing sering menunjukkan keluhan yang bisa menjadi peluangmu, tetapi jangan menyalin produk atau merek mereka.',
          'Pesaing x Perspektif Pelanggan', 'Pelanggan membandingkan pilihan, bukan kategori. Memahami apa yang mereka tinggalkan saat memilihmu menunjukkan nilai nyata produkmu.',
          'Pesaing yang Ternyata Aplikasi Catatan (ilustrasi)', 'Pembuat alat pencatat stok mengira pesaingnya hanya aplikasi sejenis. Wawancara pelanggan menunjukkan sebagian besar memakai buku tulis dan WhatsApp. Ia menyesuaikan pesan penjualan: lebih mudah daripada buku tulis dan tidak perlu belajar sistem rumit.',
          'Petakan semua cara pelanggan memecahkan masalah, termasuk manual.',
          ['Tulis lima cara pelanggan memecahkan masalah itu sekarang.', 'Bandingkan pada tiga hal yang dipedulikan pelanggan.', 'Cari satu celah yang belum dilayani.'],
          {
            title: 'Dilema Pesaing yang Tidak Ada', context: 'Kamu merasa "belum ada pesaing" untuk idemu.',
            dilemma: 'Bagaimana kamu menyikapinya?',
            choices: [
              ['Mencari cara pelanggan menyelesaikan masalah itu sekarang, termasuk cara manual dan tidak berbuat apa-apa, lalu menilai apakah ada yang cukup puas.', 'Kamu melihat pesaing sebenarnya dan kesediaan membayar.', 'Selalu ada alternatif, termasuk tidak membeli.'],
              ['Menyimpulkan pasar sepi sehingga pasti besar.', 'Mungkin tidak ada yang peduli pada masalah itu.', 'Tidak ada pesaing bisa berarti tidak ada permintaan.'],
              ['Menyamar sebagai pelanggan untuk memata-matai pesaing.', 'Risiko etika dan reputasi.', 'Gunakan informasi publik dan jujur.'],
            ],
          },
          [
            ['Pesaing mencakup...', ['Hanya usaha sejenis', 'Semua cara pelanggan memecahkan masalah termasuk tidak berbuat apa-apa', 'Hanya perusahaan besar', 'Tidak ada'], 1, 'Alternatif sama pentingnya dengan pesaing langsung.'],
            ['Informasi pesaing sebaiknya dikumpulkan dari...', ['Penyamaran dan rahasia', 'Sumber publik dan jujur', 'Peretasan', 'Tebakan'], 1, 'Etis dan sah.'],
          ],
        ),
        lesson(
          'rp-6-uji', 'Uji Minat Murah: Pra-Pesan, Halaman Pendaftaran, dan Prototipe', 'Menengah', '7 min',
          'Sebelum membangun penuh, ukur apakah orang mengambil tindakan nyata: mendaftar, memesan di muka, atau mencoba prototipe. Tetapkan batas keberhasilan sebelum uji.',
          'Uji Minat dan Metrik Konversi',
          'Seperti mencoba satu menu di pojok pasar sebelum membuka restoran: biayanya kecil, tapi pelajarannya nyata.',
          'Cara uji murah: halaman pendaftaran yang menjelaskan tawaran, pra-pesan terbatas, prototipe kasar yang dicoba langsung, atau penjualan manual pertama (kamu mengerjakan sendiri dulu). Ukur tindakan: berapa yang mendaftar, memesan, atau membayar. Contoh ilustrasi: 200 pengunjung halaman, 14 mendaftar = 7%. Tentukan sebelum uji berapa yang berarti berhasil (misalnya minimal 5%) agar tidak menafsirkan sesuka hati. Perhatikan sumber pengunjung: pengunjung dari teman dekat tidak mewakili pasar. Bila kamu menerima pembayaran di muka, jelaskan dengan jujur apa yang dijual, kapan diserahkan, dan kebijakan pengembalian dana, dan tepati; ketentuan perlindungan konsumen berlaku. Konsultasikan bila nilainya besar.',
          'Uji x Kecepatan Belajar', 'Uji kecil yang cepat lebih berharga daripada rencana sempurna yang lama. Gagal murah di awal lebih baik daripada gagal mahal di akhir.',
          'Pra-Pesan Sepuluh Porsi (ilustrasi)', 'Pemilik katering menawarkan menu baru lewat pra-pesan terbatas 10 porsi. Delapan terjual dalam dua hari, melampaui batas 5 yang ia tetapkan, sehingga ia mulai memproduksi rutin dalam skala kecil.',
          'Ukur tindakan nyata dan tetapkan batas sebelum uji.',
          ['Rancang satu uji minat yang bisa dilakukan minggu ini.', 'Tulis batas keberhasilan sebelum menjalankannya.', 'Catat sumber pengunjung atau pembeli.'],
          {
            title: 'Dilema Hasil Pas-pasan', context: 'Ujimu menghasilkan 4% pendaftar, sedikit di bawah batas 5% yang kamu tetapkan.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menghormati batas yang sudah kamu tetapkan, mencari tahu penyebabnya (tawaran, harga, sumber pengunjung), lalu menguji perbaikan kecil.', 'Kamu belajar tanpa menipu diri.', 'Batas yang ditetapkan lebih dulu menjaga kejujuran.'],
              ['Menurunkan batas menjadi 4% agar dianggap berhasil.', 'Kamu mengatur ulang tujuan agar cocok dengan hasil.', 'Menggeser tiang gawang merusak uji.'],
              ['Membatalkan seluruh ide.', 'Satu uji kecil tidak menyimpulkan segalanya.', 'Pelajari dulu penyebab hasilnya.'],
            ],
          },
          [
            ['14 pendaftar dari 200 pengunjung = ...', ['3%', '5%', '7%', '14%'], 2, '14 / 200 = 7%.'],
            ['Batas keberhasilan uji sebaiknya...', ['Ditetapkan sebelum uji', 'Ditetapkan setelah lihat hasil', 'Tidak perlu', 'Diubah-ubah'], 0, 'Agar hasil tidak ditafsirkan sesuka hati.'],
          ],
        ),
      ],
    },
    {
      title: 'Menafsirkan dan Bertindak',
      lessons: [
        lesson(
          'rp-7-tafsir', 'Menafsirkan Hasil Tanpa Menipu Diri: Kata, Waktu, dan Uang', 'Mahir', '7 min',
          'Bukti minat bertingkat: perkataan paling lemah, lalu waktu yang diluangkan, lalu uang yang dibayarkan. Waspadai kecenderungan hanya mendengar yang mendukung idemu.',
          'Hierarki Bukti dan Bias Konfirmasi',
          'Seperti menilai keseriusan pembeli rumah: yang hanya berkata "bagus" berbeda dari yang datang tiga kali dan membayar tanda jadi.',
          'Urutan kekuatan bukti (dari lemah ke kuat): pujian atau janji, kesediaan memberi waktu (wawancara lanjutan, uji coba), kesediaan memberi reputasi (memperkenalkan ke orang lain), dan kesediaan memberi uang. Bias konfirmasi (confirmation bias) adalah kecenderungan mencari dan mengingat bukti yang mendukung keyakinan sendiri. Cara melawannya: tulis hipotesis dan batas sebelum riset, cari alasan yang bisa membuktikanmu salah, minta orang lain menilai datamu, pisahkan catatan fakta dari tafsiranmu, dan hitung juga yang menolak, bukan hanya yang setuju. Perhatikan juga ukuran sampel dan siapa yang menanggapi (yang bersemangat lebih mungkin menjawab). Hasil yang ambigu adalah hasil yang sah; jangan memaksa kesimpulan.',
          'Tafsir x Disiplin', 'Pendiri yang jatuh cinta pada idenya sering menjadi pendengar paling bias. Menyerahkan data untuk dinilai orang lain adalah kebiasaan murah yang menyelamatkan modal.',
          'Dua Puluh Orang Bilang "Menarik" (ilustrasi)', 'Seorang pendiri mendengar 20 orang berkata ide aplikasinya menarik, tetapi tidak ada yang mau menjadwalkan uji coba atau membayar. Ia menyimpulkan minat lemah dan mengubah tawaran sebelum menghabiskan modal membangun.',
          'Beri bobot pada waktu dan uang, bukan hanya perkataan.',
          ['Daftar bukti minatmu dan beri peringkat: kata, waktu, atau uang.', 'Minta satu orang menilai catatan risetmu.', 'Tulis satu hasil yang akan membuktikanmu salah.'],
          {
            title: 'Dilema Antusiasme Tanpa Tindakan', context: 'Banyak orang antusias, tetapi tidak ada yang mau pra-pesan atau menjadwalkan uji coba.',
            dilemma: 'Apa tafsirmu?',
            choices: [
              ['Menganggapnya sinyal minat lemah, menyelidiki mengapa tidak ada tindakan, dan mengubah tawaran atau pembeli sasaran sebelum berinvestasi besar.', 'Kamu menghindari investasi pada minat semu.', 'Bukti tindakan lebih kuat daripada perkataan.'],
              ['Menganggap antusiasme sebagai bukti permintaan dan memproduksi besar.', 'Modal bisa terbuang.', 'Antusiasme bukan pembelian.'],
              ['Menyalahkan orang yang tidak bertindak.', 'Kamu tidak belajar.', 'Cari penyebab, bukan kambing hitam.'],
            ],
          },
          [
            ['Bukti minat paling kuat adalah...', ['Pujian', 'Uang yang dibayarkan', 'Anggukan', 'Senyuman'], 1, 'Komitmen finansial nyata.'],
            ['Bias konfirmasi adalah...', ['Mencari bukti yang mendukung keyakinan sendiri', 'Menghitung ulang', 'Menolak data', 'Mengubah harga'], 0, 'Kecenderungan memilih bukti yang cocok dengan keyakinan.'],
          ],
        ),
        lesson(
          'rp-8-etika', 'Etika Riset dan Mengubah Temuan Menjadi Keputusan', 'Menengah', '6 min',
          'Hormati responden: minta izin, jaga kerahasiaan, dan jangan menjebak. Lalu ringkas temuan di satu halaman dan putuskan: lanjut, ubah, atau berhenti.',
          'Etika Riset dan Laporan Keputusan',
          'Seperti dokter yang menjaga rahasia pasien: orang berbagi karena percaya kamu menjaganya.',
          'Etika dasar: (1) jelaskan tujuan dan minta persetujuan sebelum mewawancarai atau merekam; (2) kumpulkan data pribadi seperlunya dan simpan dengan aman; anonimkan saat melaporkan; (3) jangan menjual produk berkedok riset atau menjanjikan hal yang tidak bisa dipenuhi; (4) bila memberi insentif, sebutkan dengan jelas; (5) ikuti aturan pelindungan data yang berlaku dan aturan platform; konsultasikan bila skalanya besar atau menyangkut anak-anak atau data sensitif. Setelah itu rangkum satu halaman: pertanyaan keputusan, apa yang dilakukan, jumlah dan siapa respondennya, temuan utama dengan kutipan nyata, tingkat keyakinan, keputusan (lanjut, ubah, atau berhenti), dan langkah berikutnya. Berhenti karena data adalah hasil riset yang berhasil, karena kamu menghemat modal.',
          'Etika x Kepercayaan', 'Responden yang diperlakukan dengan hormat lebih mungkin kembali menjadi pelanggan dan penyebar rekomendasi.',
          'Ringkasan Satu Halaman yang Menyelamatkan Modal (ilustrasi)', 'Setelah 12 wawancara dan satu uji pra-pesan, pemilik menulis ringkasan: hanya 2 dari 12 pernah membayar solusi serupa dan pra-pesan mencapai 2%. Ia memutuskan mengubah sasaran ke segmen lain dan menghemat modal produksi besar.',
          'Hormati responden, ringkas, lalu putuskan.',
          ['Tulis kalimat persetujuan singkat untuk wawancara.', 'Buat ringkasan satu halaman dari risetmu.', 'Tulis keputusan dan langkah berikutnya.'],
          {
            title: 'Dilema Riset Berkedok Jualan', context: 'Kamu ingin menelepon calon pelanggan dengan alasan "riset", padahal tujuan utamanya menjual.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menjelaskan terus terang tujuannya: bila untuk riset, benar-benar bertanya dan tidak menjual; bila untuk menjual, katakan itu dengan jelas.', 'Kepercayaan terjaga dan data lebih jujur.', 'Berterus terang menjaga etika.'],
              ['Berpura-pura riset untuk membuka pintu penjualan.', 'Kepercayaan rusak.', 'Berkedok riset adalah penipuan halus.'],
              ['Merekam percakapan tanpa memberi tahu.', 'Melanggar kepercayaan dan mungkin aturan.', 'Minta persetujuan terlebih dahulu.'],
            ],
          },
          [
            ['Sebelum merekam wawancara sebaiknya...', ['Tidak perlu memberi tahu', 'Meminta persetujuan', 'Menyembunyikan alat', 'Membayar diam-diam'], 1, 'Persetujuan menghormati responden.'],
            ['Berhenti karena data menunjukkan minat rendah adalah...', ['Kegagalan', 'Hasil riset yang berhasil karena menghemat modal', 'Hal memalukan', 'Tidak boleh'], 1, 'Riset yang baik bisa membuatmu menghindari kerugian.'],
          ],
        ),
      ],
    },
  ],
});
