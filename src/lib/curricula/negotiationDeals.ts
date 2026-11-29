import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum tentang negosiasi yang jujur, bukan nasihat hukum, dan bukan panduan menipu atau menekan pihak
// lain. Angka (harga, biaya, bunga) adalah ilustrasi hitung. Kerangka yang disebut berasal dari buku dan riset
// yang dikutip dengan penulis dan tahunnya; tidak ada klaim afiliasi dengan penulis atau institusi mana pun.
// Kesepakatan bernilai besar sebaiknya ditinjau penasihat hukum.
const lesson = makeLesson('Psikologi', ['Psikologi', 'Bisnis']);

export const DEALS_CURRICULUM = buildPath({
  id: 'curriculum-negosiasi-kesepakatan',
  topic: 'Negosiasi Harga dan Kesepakatan: Menang Tanpa Merusak Hubungan',
  description:
    'Delapan pelajaran negosiasi praktis untuk pemilik usaha: kepentingan di balik posisi, persiapan dan alternatif terbaik, kekuatan penawaran pertama, mendengar dan bertanya, konsesi yang tidak gratis, menghadapi taktik keras, menjaga hubungan jangka panjang, dan menutup dengan dokumen yang jelas. Jujur dan beretika, dengan contoh hitung ilustrasi.',
  stages: [
    {
      title: 'Fondasi dan Persiapan',
      lessons: [
        lesson(
          'ng-1-kepentingan', 'Kepentingan di Balik Posisi: Negosiasi Bukan Perang', 'Pemula', '6 min',
          'Posisi adalah apa yang diminta; kepentingan adalah alasan di baliknya. Menggali kepentingan membuka kesepakatan yang tidak terlihat bila hanya berdebat soal harga.',
          'Posisi vs Kepentingan',
          'Dua anak berebut satu jeruk. Satu butuh kulitnya untuk kue, satu butuh isinya untuk jus. Bila mereka hanya berdebat soal jeruk, mereka membagi dua; bila mereka bertanya alasan, keduanya mendapat semua yang dibutuhkan.',
          'Roger Fisher dan William Ury (Getting to Yes, 1981) menganjurkan memisahkan orang dari masalah, berfokus pada kepentingan bukan posisi, mencari pilihan yang menguntungkan kedua pihak, dan memakai kriteria objektif. Posisi biasanya berupa angka atau tuntutan; kepentingan berupa kebutuhan, kekhawatiran, dan tujuan di baliknya. Pemasok yang meminta harga tinggi mungkin sebenarnya khawatir soal kepastian pembayaran. Bila kamu tahu kepentingannya, kamu bisa menawarkan jaminan pembayaran sebagai ganti harga. Negosiasi yang baik menghasilkan nilai bersama, bukan sekadar membagi nilai yang ada.',
          'Negosiasi x Hubungan', 'Pihak lawan hari ini bisa menjadi mitra besok. Cara kamu menawar membentuk reputasi yang mengikutimu.',
          'Dua Jeruk dan Satu Kesepakatan (ilustrasi)', 'Seorang pemilik kedai menawar harga biji kopi. Pemasok bertahan pada harganya. Setelah bertanya, ia tahu pemasok sering terlambat dibayar pembeli lain. Ia menawarkan pembayaran lebih cepat dengan harga sedikit lebih rendah, dan keduanya puas.',
          'Tanyakan "mengapa" sebelum berdebat soal angka.',
          ['Tulis posisi dan tiga kemungkinan kepentingan pihak lain pada negosiasi berikutnya.', 'Tulis kepentinganmu sendiri selain harga.', 'Siapkan tiga pertanyaan untuk menggali kepentingan mereka.'],
          {
            title: 'Dilema Tawar Harga', context: 'Pemasok bertahan pada harga tinggi dan tidak mau turun sedikit pun.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menanyakan apa yang paling penting baginya, lalu mencari tukar-menukar selain harga, seperti kepastian pesanan atau pembayaran.', 'Kamu menemukan nilai tambahan bagi kedua pihak.', 'Kepentingan sering terbuka dalam percakapan.'],
              ['Mengancam pindah ke pemasok lain.', 'Hubungan memburuk dan peluang tersembunyi tertutup.', 'Ancaman jarang menggali kepentingan.'],
              ['Menyerah dan menerima harga tinggi.', 'Kamu kehilangan ruang tawar.', 'Menyerah bukan negosiasi.'],
            ],
          },
          [
            ['Perbedaan posisi dan kepentingan adalah...', ['Sama saja', 'Posisi adalah tuntutan, kepentingan adalah alasan di baliknya', 'Posisi lebih penting', 'Kepentingan selalu uang'], 1, 'Menggali kepentingan membuka pilihan baru.'],
            ['Buku Getting to Yes (1981) ditulis oleh...', ['Daniel Kahneman', 'Roger Fisher dan William Ury', 'Warren Buffett', 'Adam Smith'], 1, 'Fisher dan Ury dari Harvard Negotiation Project.'],
          ],
        ),
        lesson(
          'ng-2-persiapan', 'Persiapan: Alternatif Terbaik, Batas, dan Zona Kesepakatan', 'Menengah', '7 min',
          'Kekuatan tawar datang dari persiapan, terutama alternatif terbaik bila tidak ada kesepakatan (BATNA). Tahu batasmu mencegahmu menerima kesepakatan yang merugikan.',
          'BATNA dan ZOPA',
          'Seperti pergi membeli mobil dengan tahu pilihan lain sudah ada di tangan: kamu tidak gugup karena bisa pergi bila harganya tidak masuk akal.',
          'BATNA (Best Alternative to a Negotiated Agreement) adalah pilihan terbaikmu bila negosiasi gagal; ia menentukan titik tolakmu. Titik reservasi adalah batas terburuk yang masih kamu terima; ZOPA adalah rentang kesepakatan yang mungkin antara batas kedua pihak. Contoh ilustrasi: pemasok minimal mau Rp 40.000 per unit, pembelimu maksimal Rp 50.000. ZOPA berada di Rp 40.000 sampai Rp 50.000. Bila alternatif pembeli adalah pemasok lain Rp 48.000 plus biaya pindah Rp 1.000, batas efektifnya Rp 49.000. Perbaiki BATNA sebelum bernegosiasi, misalnya mencari pemasok kedua, karena itu meningkatkan kekuatanmu. Tulis target, batas, dan tukar-menukar yang siap kamu tawarkan.',
          'Persiapan x Keyakinan', 'Orang yang punya alternatif kuat lebih tenang dan lebih jelas. Ketenangan itu terbaca oleh pihak lawan dan mempengaruhi hasil.',
          'Pergi dengan Tenang (ilustrasi)', 'Seorang pemilik usaha menawar sewa tempat dengan dua alternatif lokasi lain sudah ia survei. Saat pemilik minta harga tinggi, ia santai menyebut alternatifnya dan akhirnya mendapat harga yang lebih masuk akal.',
          'Perbaiki alternatifmu sebelum menawar.',
          ['Tulis BATNA untuk negosiasi terdekatmu.', 'Tentukan target, batas, dan tiga hal yang bisa kamu tukar.', 'Perkirakan BATNA dan batas pihak lawan.'],
          {
            title: 'Dilema Tanpa Alternatif', context: 'Kamu akan menawar dengan satu-satunya pemasok yang kamu kenal dan belum punya pilihan lain.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Mencari pemasok alternatif dulu, walau hanya sebagai pembanding, sebelum menawar.', 'Posisi tawarmu menguat.', 'Alternatif meningkatkan BATNA.'],
              ['Menawar langsung dan berharap beruntung.', 'Kamu bergantung pada kebaikan pihak lain.', 'Tanpa alternatif, daya tawarmu lemah.'],
              ['Berpura-pura punya alternatif yang tidak ada.', 'Kebohongan bisa terbongkar dan merusak kepercayaan.', 'Berbohong bukan strategi yang beretika.'],
            ],
          },
          [
            ['BATNA adalah...', ['Harga tertinggi', 'Alternatif terbaik bila tidak tercapai kesepakatan', 'Nama kontrak', 'Jenis pajak'], 1, 'Pilihan terbaikmu bila negosiasi gagal.'],
            ['Pemasok minimal Rp 40.000, pembeli maksimal Rp 50.000. Zona kesepakatan adalah...', ['Rp 0 sampai Rp 40.000', 'Rp 40.000 sampai Rp 50.000', 'Di atas Rp 50.000', 'Tidak ada'], 1, 'ZOPA berada di antara batas kedua pihak.'],
          ],
        ),
        lesson(
          'ng-3-jangkar', 'Penawaran Pertama dan Efek Jangkar', 'Menengah', '7 min',
          'Angka pertama yang disebut cenderung menarik hasil akhir ke arahnya. Memahami efek jangkar membantumu menyebut angka pertama dengan percaya diri dan tidak terseret oleh angka lawan.',
          'Efek Jangkar',
          'Jangkar kapal menentukan seberapa jauh kapal bergeser; angka pertama dalam negosiasi menentukan seberapa jauh percakapan bergerak.',
          'Amos Tversky dan Daniel Kahneman (1974) menunjukkan bahwa angka awal yang tidak relevan pun dapat memengaruhi perkiraan orang. Galinsky dan Mussweiler (2001) menemukan bahwa penawar pertama dalam negosiasi sering memperoleh hasil lebih baik, terutama bila ia siap dengan informasi. Praktiknya: sebut angka pertama yang ambisius namun dapat dipertahankan dengan alasan, bukan angka mengada-ada yang merusak kredibilitas. Bila lawan menjangkar tinggi, jangan tawar dari angka itu; ajukan kriteria objektif atau jangkar tandingan dengan alasan. Hasil riset bersifat kecenderungan, bukan hukum, dan tergantung konteks.',
          'Jangkar x Bias Kognitif', 'Kita merasa keputusan kita rasional padahal angka yang baru kita dengar mewarnainya. Mengetahui bias tidak menghapusnya tetapi membantumu menyadarinya.',
          'Angka Pertama (ilustrasi)', 'Pembeli dan penjual lampu hias bernegosiasi. Penjual menyebut harga dengan alasan bahan dan pengerjaan, dan angka itu menjadi pusat tawar-menawar. Pembeli yang tidak punya referensi harga akhirnya mendekati angka itu.',
          'Siapkan informasi harga agar kamu berani menyebut angka pertama dengan alasan.',
          ['Riset tiga harga pembanding sebelum menawar.', 'Tulis angka pertama yang ambisius namun dapat dibela.', 'Siapkan jawaban bila lawan menyebut angka yang jauh dari yang kamu harapkan.'],
          {
            title: 'Dilema Angka Pertama', context: 'Calon pelanggan bertanya berapa harga jasamu sebelum kamu tahu anggarannya.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Menyebut harga yang ambisius berdasarkan nilai dan data pembanding, dengan alasan yang jelas.', 'Kamu menjangkar percakapan secara kredibel.', 'Angka beralasan lebih tahan uji.'],
              ['Menyebut harga sangat rendah agar menarik.', 'Kamu menurunkan jangkar dirimu sendiri.', 'Harga rendah sulit dinaikkan.'],
              ['Menolak menyebut harga.', 'Kamu kehilangan kesempatan menjangkar.', 'Percakapan tanpa angka tidak bergerak.'],
            ],
          },
          [
            ['Efek jangkar berarti...', ['Angka awal memengaruhi hasil akhir', 'Kapal berlabuh', 'Harga selalu turun', 'Tawaran pertama selalu salah'], 0, 'Angka pertama cenderung menarik hasil ke arahnya.'],
            ['Angka pertama yang baik adalah yang...', ['Asal sebut', 'Ambisius namun bisa dibela dengan alasan', 'Selalu paling rendah', 'Tidak disebut'], 1, 'Kredibilitas menjaga hubungan.'],
          ],
        ),
      ],
    },
    {
      title: 'Dalam Perundingan',
      lessons: [
        lesson(
          'ng-4-dengar', 'Mendengar dan Bertanya: Empati Taktis', 'Menengah', '7 min',
          'Negosiator yang baik lebih banyak mendengar dan bertanya daripada berbicara. Pertanyaan terbuka dan merangkum perasaan lawan membuat informasi penting muncul.',
          'Pertanyaan Terkalibrasi',
          'Seperti dokter yang bertanya lebih dulu sebelum meresepkan, negosiator menggali dulu baru menawarkan.',
          'Chris Voss (Never Split the Difference, 2016) menganjurkan empati taktis: memahami sudut pandang lawan dan menyebutkannya (labeling), misalnya "sepertinya Anda khawatir soal ketepatan waktu". Ia juga menganjurkan pertanyaan terkalibrasi yang diawali "bagaimana" atau "apa", misalnya "bagaimana saya bisa memenuhi ini?", yang mengajak lawan memecahkan masalah. Teknik ini bukan manipulasi bila dipakai tulus untuk memahami; tujuannya mengumpulkan informasi dan membangun kepercayaan. Hindari pertanyaan yang bisa dijawab "ya" atau "tidak" bila kamu ingin informasi, dan beri jeda untuk jawaban. Bukti ilmiah teknik-teknik ini terbatas dan banyak berasal dari pengalaman; gunakan sebagai alat, bukan jaminan.',
          'Mendengar x Kepercayaan', 'Orang yang merasa didengar lebih mudah bekerja sama. Kepercayaan itu sering lebih berharga daripada diskon beberapa persen.',
          'Satu Kalimat yang Membuka (ilustrasi)', 'Seorang pembeli grosir yang keras menawar tiba-tiba melunak ketika pemilik kedai berkata, "Sepertinya Anda tidak ingin pengiriman terlambat lagi." Pembeli menceritakan kekecewaan lamanya, dan mereka mencari jadwal pengiriman yang disepakati bersama.',
          'Rangkum apa yang kamu dengar sebelum menjawab.',
          ['Latih tiga pertanyaan "bagaimana" atau "apa" untuk negosiasi berikutnya.', 'Rangkum tiap pernyataan lawan dengan kata-katamu sebelum menjawab.', 'Beri jeda dua detik setelah bertanya.'],
          {
            title: 'Dilema Lawan yang Marah', context: 'Pelanggan besar marah soal keterlambatan dan menuntut potongan harga.',
            dilemma: 'Apa langkah pertamamu?',
            choices: [
              ['Mendengarkan, menyebutkan kekhawatirannya dengan tenang, lalu bertanya bagaimana solusi yang menurutnya adil.', 'Emosi mereda dan kamu mendapat informasi.', 'Didengar membuat orang lebih terbuka.'],
              ['Langsung membela diri.', 'Konflik meningkat.', 'Pembelaan dini menutup percakapan.'],
              ['Langsung memberi potongan besar.', 'Kamu memberi konsesi tanpa imbalan.', 'Konsesi gratis memicu tuntutan lanjutan.'],
            ],
          },
          [
            ['Pertanyaan terkalibrasi biasanya diawali kata...', ['Apakah', 'Bagaimana atau apa', 'Mengapa tidak', 'Benarkah'], 1, 'Pertanyaan terbuka mengajak lawan memecahkan masalah.'],
            ['Empati taktis berarti...', ['Berpura-pura sedih', 'Memahami dan menyebutkan sudut pandang lawan secara tulus', 'Mengalah selalu', 'Mengabaikan perasaan'], 1, 'Tujuannya memahami dan membangun kepercayaan.'],
          ],
        ),
        lesson(
          'ng-5-konsesi', 'Konsesi dan Tukar-Menukar: Jangan Memberi Gratis', 'Menengah', '8 min',
          'Setiap konsesi seharusnya ditukar dengan sesuatu. Dalam negosiasi multi-isu, kamu bisa menukar hal yang murah bagimu tetapi berharga bagi lawan.',
          'Logrolling',
          'Seperti tukar-menukar kartu: kamu menyerahkan kartu yang tidak kamu butuhkan dan mendapat kartu yang kamu inginkan, sehingga dua-duanya lebih baik.',
          'Dalam negosiasi dengan beberapa isu (harga, volume, termin pembayaran, pengiriman), kedua pihak biasanya menilai isu secara berbeda. Menukar isu yang kurang penting bagimu dengan yang lebih penting memperbesar nilai bersama (disebut logrolling). Contoh ilustrasi: pesanan 1.000 unit Rp 45.000 = Rp 45 juta. Mengundur pembayaran dari 15 menjadi 45 hari (30 hari lebih lama) pada biaya dana 12% setahun bernilai sekitar Rp 45 juta x 12% x 30/365, yaitu Rp 444 ribu bagimu sebagai penerima. Pertimbangkan itu sebelum menyetujui. Berikan konsesi kecil dan makin mengecil, ucapkan secara bersyarat ("bila Anda ..., maka kami ...") dan catat setiap tukar-menukar.',
          'Konsesi x Kebiasaan', 'Konsesi yang diberikan tanpa imbalan mengajarkan lawan bahwa menekan itu berhasil. Pola yang kamu tunjukkan hari ini ikut membentuk negosiasi berikutnya.',
          'Termin yang Bernilai (ilustrasi)', 'Seorang pemasok mau menurunkan harga sedikit, tetapi pembeli menukar dengan pembayaran lebih cepat. Bagi pemasok, uang tunai lebih cepat lebih berharga daripada diskon kecil, sehingga keduanya untung.',
          'Selalu minta sesuatu ketika memberi sesuatu.',
          ['Tulis lima isu dalam negosiasimu dan beri nilai mana yang lebih penting bagimu dan bagi lawan.', 'Siapkan tiga tukar-menukar bersyarat.', 'Hitung nilai uang dari tiap isu non-harga seperti termin.'],
          {
            title: 'Dilema Minta Diskon', context: 'Pembeli meminta diskon tambahan tanpa menawarkan apa pun.',
            dilemma: 'Bagaimana kamu menjawab?',
            choices: [
              ['Menawarkan diskon bersyarat, misalnya bila volume dinaikkan atau pembayaran dipercepat.', 'Kamu menukar nilai dengan nilai.', 'Konsesi bersyarat menjaga margin.'],
              ['Menyetujui agar cepat selesai.', 'Margin menyusut dan pola buruk terbentuk.', 'Konsesi gratis mengundang tuntutan lagi.'],
              ['Menolak tegas tanpa alternatif.', 'Kamu menutup kemungkinan kesepakatan.', 'Tawarkan syarat, bukan penolakan mentah.'],
            ],
          },
          [
            ['Konsesi sebaiknya diberikan...', ['Gratis', 'Secara bersyarat dengan imbalan', 'Tanpa dicatat', 'Sebesar mungkin'], 1, 'Imbalan menjaga keseimbangan.'],
            ['Mengundurkan pembayaran 30 hari pada Rp 45 juta dengan biaya dana 12% setahun bernilai sekitar...', ['Rp 44 ribu', 'Rp 444 ribu', 'Rp 4,4 juta', 'Rp 44 juta'], 1, '45 juta x 12% x 30/365 = Rp 444 ribu.'],
          ],
        ),
        lesson(
          'ng-6-taktik', 'Menghadapi Taktik Keras Tanpa Ikut Kotor', 'Mahir', '7 min',
          'Sebagian lawan memakai taktik tekanan: tenggat palsu, polisi baik dan polisi jahat, tuntutan kecil bertubi-tubi, atau mengancam pergi. Kenali taktiknya dan tanggapi dengan tenang dan jujur.',
          'Mengenali Taktik',
          'Seperti pemain catur yang mengenali jebakan standar: begitu pola dikenali, jebakan kehilangan kekuatan.',
          'Taktik yang umum: tenggat palsu atau mendesak ("tawaran hanya hari ini"), polisi baik dan polisi jahat (satu menekan, satu melunak), nibbling (meminta tambahan kecil di akhir), mengancam pergi, dan mengejutkan dengan permintaan di luar rencana. Tanggapan: tenang dan jangan terburu-buru, verifikasi klaim tenggat, minta waktu untuk berpikir, alihkan ke kriteria objektif, dan beri tahu secara sopan bahwa kamu menyadari pola itu bila perlu. Kamu tidak perlu menyamai taktik kotor; berbohong atau mengancam dapat melanggar etika dan bahkan hukum. Bila tekanan tidak berhenti, pergi dari negosiasi adalah hakmu, itulah fungsi BATNA.',
          'Taktik x Etika', 'Reputasi jujur adalah aset jangka panjang. Menang sekali dengan tipu daya bisa membuatmu kehilangan semua negosiasi berikutnya.',
          'Hanya Hari Ini (ilustrasi)', 'Seorang agen menyuruh pembeli menandatangani hari itu juga karena banyak peminat. Pembeli meminta waktu satu hari untuk memeriksa dokumen. Ternyata tawaran itu masih tersedia keesokan harinya.',
          'Minta waktu setiap kali ditekan untuk cepat.',
          ['Tulis tiga taktik tekanan dan jawaban tenangmu.', 'Latih kalimat "saya perlu waktu untuk mempertimbangkan".', 'Tentukan kapan kamu akan pergi dari negosiasi.'],
          {
            title: 'Dilema Tenggat Mendadak', context: 'Lawan menyatakan tawaran berakhir hari ini dan meminta keputusan sekarang.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Meminta waktu secukupnya, memverifikasi tenggat, dan memutuskan berdasarkan hitungan, bukan desakan.', 'Kamu menjaga keputusan tetap rasional.', 'Tenggat palsu sering dipakai untuk menekan.'],
              ['Menyetujui agar tidak kehilangan.', 'Kamu mungkin menerima syarat buruk.', 'Takut kehilangan menggerakkan keputusan buruk.'],
              ['Membalas dengan ancaman.', 'Situasi memburuk dan etika dilanggar.', 'Ancaman bukan jawaban yang sehat.'],
            ],
          },
          [
            ['Tenggat mendadak sebaiknya...', ['Diterima tanpa pikir', 'Diverifikasi sambil meminta waktu', 'Dibalas dengan kebohongan', 'Diabaikan seluruhnya'], 1, 'Desakan sering dipakai untuk menekan.'],
            ['Bila tekanan terus berlanjut, kamu bisa...', ['Wajib setuju', 'Pergi dari negosiasi bila syarat tidak sesuai', 'Berbohong balik', 'Mengancam'], 1, 'BATNA memberimu hak untuk pergi.'],
          ],
        ),
      ],
    },
    {
      title: 'Hubungan dan Penutupan',
      lessons: [
        lesson(
          'ng-7-hubungan', 'Negosiasi dengan Mitra Jangka Panjang', 'Menengah', '7 min',
          'Pada pemasok atau pelanggan yang akan terus kamu temui, memeras sampai habis merugikan di masa depan. Cari kesepakatan yang berkelanjutan bagi kedua pihak.',
          'Permainan Berulang',
          'Hubungan jangka panjang seperti berkebun: panen sekarang boleh, tetapi mencabut akarnya berarti tidak ada panen tahun depan.',
          'Dalam permainan yang berulang, reputasi dan kepercayaan bernilai besar. Teori permainan menunjukkan bahwa kerja sama lebih mungkin bertahan bila kedua pihak tahu mereka akan berinteraksi lagi (Robert Axelrod, The Evolution of Cooperation, 1984). Praktiknya: cari kesepakatan yang adil, bagi informasi yang relevan, hargai komitmen, dan tinjau kesepakatan secara berkala. Jangan memanfaatkan kelemahan sesaat lawan dengan cara yang akan merusak hubungan. Pada saat yang sama, tetaplah tegas pada batasmu; kemurahan hati tidak sama dengan menyerah. Bila pihak lain berulang kali ingkar, pertimbangkan alternatif.',
          'Kepercayaan x Waktu', 'Kepercayaan dibangun lambat dan hilang cepat. Satu perlakuan tidak adil bisa mengubah hubungan bertahun-tahun.',
          'Tahun Sulit, Tahun Setia (ilustrasi)', 'Pemasok bahan baku mempertahankan harga ketika pasar naik demi pelanggan lamanya. Saat pelanggan lama itu mendapat pesanan besar, ia memberi prioritas kepada pemasoknya.',
          'Perlakukan lawan negosiasi hari ini sebagai mitra seumur hidup.',
          ['Daftar mitra utama yang akan kamu temui lagi.', 'Tulis satu cara memperkuat kepercayaan dengan tiap mitra.', 'Jadwalkan tinjauan kesepakatan tahunan.'],
          {
            title: 'Dilema Memanfaatkan Kelemahan', context: 'Pemasok langgananmu sedang kesulitan kas dan kamu bisa menekan harga jauh lebih rendah.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Mencari kesepakatan yang adil, misalnya pembayaran lebih cepat dengan harga yang masuk akal, sehingga hubungan tetap sehat.', 'Kamu mendapat harga baik dan kesetiaan.', 'Kerja sama berulang menuntut keadilan.'],
              ['Menekan harga sebanyak mungkin.', 'Kamu bisa kehilangan pemasok terbaikmu.', 'Mengeksploitasi merusak kepercayaan.'],
              ['Membayar harga penuh tanpa menawar.', 'Kamu mengabaikan kepentinganmu sendiri.', 'Adil bukan berarti mengalah.'],
            ],
          },
          [
            ['Pada hubungan jangka panjang, yang sebaiknya dijaga adalah...', ['Hanya harga terendah', 'Kepercayaan dan keadilan', 'Kerahasiaan semua informasi', 'Tekanan'], 1, 'Kerja sama berkelanjutan memerlukan kepercayaan.'],
            ['Buku The Evolution of Cooperation (1984) ditulis oleh...', ['Robert Axelrod', 'Roger Fisher', 'Chris Voss', 'Adam Grant'], 0, 'Axelrod meneliti kerja sama dalam permainan berulang.'],
          ],
        ),
        lesson(
          'ng-8-tutup', 'Menutup Kesepakatan: Tulis, Cek, dan Jaga Etika', 'Mahir', '7 min',
          'Kesepakatan baru berguna bila jelas dan tertulis. Tutup dengan merangkum syarat, memastikan pemahaman bersama, dan menuangkannya ke dokumen yang ditinjau.',
          'Dokumentasi dan Etika',
          'Kesepakatan lisan seperti pesan di pasir: indah saat dibuat, hilang saat ombak datang. Tuliskan di batu.',
          'Setelah sepakat, rangkum: harga, jumlah, jadwal, cara pembayaran, standar mutu, konsekuensi keterlambatan, dan cara menyelesaikan sengketa. Minta kedua pihak mengonfirmasi tertulis. Untuk nilai besar, minta penasihat hukum meninjau sebelum tanda tangan; kontrak yang sah dan jelas melindungi kedua pihak. Hindari klaim palsu, menyembunyikan informasi penting yang wajib disampaikan, atau tekanan yang melanggar hukum; selain tidak etis, ini dapat membatalkan kesepakatan dan berujung tuntutan. Setelah selesai, tinjau apa yang berhasil dan tidak untuk perundingan berikutnya.',
          'Penutupan x Kejelasan', 'Banyak sengketa berawal dari dua pihak yang mengira mereka sepakat tentang hal yang sama padahal tidak. Menuliskannya memaksa kejelasan.',
          'Kita Kira Sama (ilustrasi)', 'Pembeli dan penjual sepakat "pengiriman minggu depan", pembeli mengira tiba minggu depan, penjual mengira berangkat minggu depan. Karena tidak tertulis, mereka bersengketa dan hubungan retak.',
          'Rangkum tertulis dan minta konfirmasi sebelum berpisah.',
          ['Buat templat ringkasan kesepakatan satu halaman.', 'Kirim ringkasan ke lawan dalam 24 jam setelah sepakat.', 'Catat pelajaran dari tiap negosiasi.'],
          {
            title: 'Dilema Sepakat Lisan', context: 'Kalian sudah sepakat lisan dan lawan berkata tidak perlu ditulis karena sudah saling percaya.',
            dilemma: 'Apa yang kamu lakukan?',
            choices: [
              ['Dengan sopan menuliskan ringkasan syarat dan meminta konfirmasi, karena itu melindungi kedua pihak.', 'Kamu menghindari salah paham.', 'Tertulis bukan tanda tidak percaya.'],
              ['Mengikuti saja karena tidak enak.', 'Salah paham bisa muncul nanti.', 'Kesepakatan lisan sulit dibuktikan.'],
              ['Menolak bekerja sama tanpa kontrak panjang.', 'Kamu bisa kehilangan peluang yang wajar.', 'Cukup ringkasan yang jelas untuk nilai kecil.'],
            ],
          },
          [
            ['Setelah sepakat, langkah yang baik adalah...', ['Menyimpan dalam ingatan', 'Merangkum tertulis dan meminta konfirmasi', 'Menghindari lawan', 'Mengubah syarat diam-diam'], 1, 'Tulisan mencegah salah paham.'],
            ['Kesepakatan bernilai besar sebaiknya...', ['Tanpa tinjauan', 'Ditinjau penasihat hukum', 'Dirahasiakan dari mitra', 'Dilisankan'], 1, 'Tinjauan hukum melindungi kedua pihak.'],
          ],
        ),
      ],
    },
  ],
});
