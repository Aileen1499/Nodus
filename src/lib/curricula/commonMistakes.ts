import { buildPath } from '../curriculumBuilder';
import { makeLesson } from './lessonHelper';

// Edukasi umum tentang pola kesalahan yang sering terjadi pada usaha kecil, ditulis sebagai pola generik dan contoh
// rekaan (ilustrasi). Tidak menyebut perusahaan, tokoh, atau kasus nyata, dan tidak menyalahkan siapa pun. Angka
// adalah ilustrasi hitung. Bukan nasihat bisnis, hukum, atau keuangan yang disesuaikan dengan keadaanmu.
const lesson = makeLesson('Bisnis', ['Bisnis', 'Psikologi']);

export const COMMON_MISTAKES_CURRICULUM = buildPath({
  id: 'curriculum-kesalahan-umum-usaha-kecil',
  topic: 'Kesalahan Umum Usaha Kecil: Mengenali Pola Sebelum Terlambat',
  description:
    'Delapan pelajaran tentang pola kesalahan yang sering terjadi: uang bercampur, harga tanpa hitungan, ekspansi terlalu cepat, mengabaikan kas, pelanggan yang tidak jelas, ketergantungan pada satu pihak, pemilik sebagai penghambat, dan sulit memutuskan lanjut atau berhenti. Semua contoh rekaan, tanpa menyebut kasus nyata.',
  stages: [
    {
      title: 'Uang dan Harga',
      lessons: [
        lesson(
          'pk-1-campur', 'Uang Usaha dan Uang Pribadi Bercampur', 'Pemula', '6 min',
          'Tanpa pemisahan, kamu tidak tahu apakah usaha benar-benar untung. Gaji pemilik adalah biaya, bukan laba.',
          'Pemisahan Keuangan dan Gaji Pemilik',
          'Seperti satu dompet untuk belanja rumah dan modal dagang: kamu tidak pernah tahu mana yang sebenarnya hasil.',
          'Ilustrasi: laba tampak Rp 6 juta per bulan, tetapi pemilik tidak menggaji dirinya. Bila pekerjaan yang sama layak digaji Rp 5 juta, laba sebenarnya sekitar Rp 1 juta. Pisahkan rekening, tetapkan gaji pemilik tetap, dan ambil uang hanya sebesar gaji itu, ditambah pembagian laba yang disepakati. Pola ini keliru karena nyaman dan sederhana di awal, tetapi menutupi kenyataan.',
          'Pemisahan x Kejujuran', 'Angka yang jujur lebih penting daripada angka yang membuat tenang.',
          'Laba Semu (ilustrasi)', 'Pemilik merasa untung karena selalu ada uang, padahal ia mengambil tanpa catatan. Setelah menetapkan gaji dan memisahkan rekening, ia melihat usahanya nyaris impas.',
          'Pisahkan rekening dan tetapkan gaji pemilik.',
          ['Buka rekening usaha terpisah.', 'Tetapkan gaji pemilik per bulan.', 'Catat semua pengambilan di luar gaji.'],
          {
            title: 'Dilema Mengambil Uang Usaha', context: 'Kamu butuh uang pribadi dan uang usaha ada di rekening yang sama.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Mengambil sebagai gaji atau pinjaman yang dicatat, dan memisahkan rekening ke depan.', 'Angka usaha tetap jelas.', 'Catat setiap pengambilan.'],
              ['Mengambil tanpa catatan.', 'Laba menjadi kabur.', 'Jangan campur.'],
              ['Menghentikan semua pencatatan.', 'Kamu kehilangan arah.', 'Catat.'],
            ],
          },
          [
            ['Laba 6 juta dikurangi gaji layak 5 juta = ...', ['Rp 11 juta', 'Rp 1 juta', 'Rp 5 juta', 'Rp 6 juta'], 1, '6 - 5.'],
            ['Gaji pemilik sebaiknya dianggap...', ['Laba', 'Biaya usaha', 'Pajak', 'Hadiah'], 1, 'Biaya.'],
          ],
        ),
        lesson(
          'pk-2-harga', 'Harga Berdasarkan Tebakan atau Meniru', 'Pemula', '6 min',
          'Harga yang ditetapkan tanpa hitungan sering menutupi kerugian. Hitung biaya penuh dan pahami nilai bagi pelanggan.',
          'Harga Tanpa Hitungan',
          'Seperti menentukan tarif ojek tanpa tahu bensin: rame, tetapi bisa tekor.',
          'Pola: menyamakan dengan pesaing, menurunkan harga saat sepi, atau menaikkan tanpa alasan. Perbaikan: hitung biaya per unit (bahan, tenaga, biaya usaha), tentukan margin target, dan uji respons pelanggan. Ilustrasi: biaya penuh Rp 35.000, harga Rp 40.000 tampak untung Rp 5.000, tetapi setelah biaya sewa dan promosi yang dibagi per unit Rp 7.000, sebenarnya rugi Rp 2.000 per unit.',
          'Harga x Hitungan', 'Menjual banyak dengan rugi hanya mempercepat kerugian.',
          'Laris tetapi Rugi (ilustrasi)', 'Seorang penjual senang karena pesanan ramai. Setelah menghitung biaya penuh, ia menyadari tiap penjualan merugi dan menyesuaikan harga.',
          'Hitung biaya penuh sebelum menetapkan harga.',
          ['Hitung biaya penuh per unit.', 'Tentukan margin target.', 'Uji harga baru pada sebagian pelanggan.'],
          {
            title: 'Dilema Turunkan Harga', context: 'Penjualan sepi dan kamu tergoda menurunkan harga di bawah biaya penuh.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menghitung biaya penuh dan mencari cara lain (nilai tambah, promosi terarah) sebelum menurunkan harga.', 'Kamu menjaga laba.', 'Hitung dulu.'],
              ['Menurunkan harga di bawah biaya.', 'Rugi tiap penjualan.', 'Berbahaya.'],
              ['Tidak melakukan apa pun.', 'Penjualan tetap sepi.', 'Ambil tindakan terukur.'],
            ],
          },
          [
            ['Harga 40.000 dan biaya penuh 42.000 berarti per unit...', ['Untung 2.000', 'Rugi 2.000', 'Impas', 'Untung 40.000'], 1, '40.000 - 42.000.'],
            ['Harga sebaiknya ditentukan dari...', ['Tebakan', 'Biaya penuh dan margin target', 'Pesaing saja', 'Mood'], 1, 'Hitungan.'],
          ],
          'pricing',
        ),
        lesson(
          'pk-3-ekspansi', 'Ekspansi Terlalu Cepat', 'Menengah', '7 min',
          'Menambah cabang atau produk sebelum fondasi kuat menambah biaya tetap lebih cepat daripada penjualan.',
          'Biaya Tetap dan Ekspansi',
          'Seperti menambah lantai rumah di atas fondasi yang belum kokoh.',
          'Ilustrasi: cabang baru menambah biaya tetap Rp 8 juta per bulan. Penjualan baru Rp 10 juta dengan margin kontribusi 40% memberi Rp 4 juta, sehingga rugi Rp 4 juta per bulan sampai penjualan naik. Sebelum ekspansi: pastikan usaha utama stabil dan bisa berjalan tanpa kehadiranmu, hitung titik impas cabang baru, siapkan kas untuk bulan-bulan awal, dan uji dalam skala kecil dulu.',
          'Ekspansi x Kas', 'Banyak ekspansi gagal bukan karena idenya buruk, tetapi karena kas habis sebelum cabang baru impas.',
          'Cabang Kedua yang Menguras Kas (ilustrasi)', 'Pemilik membuka cabang kedua karena yang pertama laris. Penjualan cabang baru lambat dan biayanya besar, sehingga cabang pertama pun kekurangan modal.',
          'Hitung titik impas dan siapkan kas sebelum menambah.',
          ['Hitung biaya tetap tambahan.', 'Hitung titik impas cabang baru.', 'Siapkan kas untuk beberapa bulan awal.'],
          {
            title: 'Dilema Buka Cabang', context: 'Usahamu laris dan kamu tergoda membuka cabang baru segera.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memastikan usaha utama stabil, menghitung titik impas dan kebutuhan kas, lalu menguji dalam skala kecil.', 'Risiko terukur.', 'Siap dulu.'],
              ['Membuka segera karena momentum.', 'Kas bisa habis.', 'Terlalu tergesa.'],
              ['Tidak pernah berkembang.', 'Peluang hilang.', 'Berkembanglah dengan hitungan.'],
            ],
          },
          [
            ['Penjualan baru 10 juta x margin 40% = kontribusi...', ['Rp 4 juta', 'Rp 8 juta', 'Rp 10 juta', 'Rp 40 juta'], 0, '10 x 0,4.'],
            ['Kontribusi 4 juta dikurangi biaya tetap 8 juta = ...', ['Untung 4 juta', 'Rugi 4 juta', 'Impas', 'Untung 12 juta'], 1, '4 - 8.'],
          ],
          'breakeven',
        ),
      ],
    },
    {
      title: 'Kas dan Pelanggan',
      lessons: [
        lesson(
          'pk-4-kas', 'Mengabaikan Kas karena Fokus pada Laba', 'Menengah', '6 min',
          'Laba di atas kertas bukan uang di tangan. Piutang dan stok bisa menahan kas hingga usaha kehabisan uang walau tampak untung.',
          'Kas versus Laba',
          'Seperti punya banyak janji bayaran tetapi belum bisa belanja: untung di catatan, kosong di dompet.',
          'Ilustrasi: laba Rp 5 juta, tetapi piutang naik Rp 8 juta dan stok naik Rp 2 juta. Kas dari operasi kira-kira 5 - 8 - 2 = Rp -5 juta. Perbaikan: pantau kas mingguan, buat prakiraan beberapa minggu ke depan, percepat penagihan, batasi stok, dan sisihkan cadangan.',
          'Kas x Ketahanan', 'Usaha jarang bangkrut karena rugi di atas kertas, tetapi karena kehabisan kas.',
          'Untung Besar, Kas Kosong (ilustrasi)', 'Pemilik bangga dengan laba, tetapi tidak bisa membayar pemasok karena banyak penjualan belum dibayar. Setelah memantau kas mingguan, ia mempercepat penagihan.',
          'Pantau kas, bukan hanya laba.',
          ['Hitung selisih laba dan kas bulan lalu.', 'Buat prakiraan kas 8 minggu.', 'Percepat satu penagihan besar.'],
          {
            title: 'Dilema Laba Tinggi', context: 'Laba bulan ini tinggi tetapi rekeningmu hampir kosong.',
            dilemma: 'Apa yang kamu periksa?',
            choices: [
              ['Piutang, stok, dan cicilan yang menahan kas, lalu menyesuaikan penagihan dan pembelian.', 'Kamu menemukan penyebab sebenarnya.', 'Laba bukan kas.'],
              ['Mengabaikan karena labanya tinggi.', 'Kas bisa habis.', 'Pantau kas.'],
              ['Menambah pengeluaran pribadi.', 'Kas makin tipis.', 'Hati-hati.'],
            ],
          },
          [
            ['Laba 5, piutang naik 8, stok naik 2. Kas operasi kira-kira...', ['15', '-5', '5', '1'], 1, '5 - 8 - 2.'],
            ['Usaha sering gagal karena kehabisan...', ['Ide', 'Kas', 'Warna', 'Nama'], 1, 'Kas.'],
          ],
          'cashflow',
        ),
        lesson(
          'pk-5-pelanggan', 'Menjual ke Semua Orang, Tidak Menjangkau Siapa Pun', 'Menengah', '6 min',
          'Tanpa pelanggan yang jelas, pesan dan produk menjadi kabur. Fokus pada satu kelompok membuatmu lebih mudah dipilih.',
          'Pelanggan yang Jelas',
          'Seperti panah yang tidak diarahkan: banyak tenaga, tidak ada sasaran.',
          'Pola: menawarkan semua hal kepada semua orang. Perbaikan: pilih satu kelompok pelanggan yang paling cocok dan paling mau membayar, pahami masalahnya, dan rancang penawaran, pesan, dan saluran untuk mereka. Uji dengan percakapan langsung dan penjualan kecil, lalu perluas bertahap.',
          'Fokus x Pesan', 'Pesan yang bagus untuk semua orang biasanya tidak menyentuh siapa pun.',
          'Iklan untuk Semua (ilustrasi)', 'Pemilik beriklan ke seluruh kota dengan pesan umum dan hasilnya kecil. Setelah memfokuskan pada satu kelompok dengan pesan khusus, respons meningkat.',
          'Pilih satu kelompok, pahami, lalu sasar.',
          ['Tulis profil pelanggan paling cocok.', 'Wawancarai lima orang dari kelompok itu.', 'Sesuaikan pesan untuk mereka.'],
          {
            title: 'Dilema Semua Orang', context: 'Kamu ingin iklanmu menarik semua orang agar peluangnya besar.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Memilih satu kelompok yang paling cocok dan menyusun pesan khusus untuk mereka.', 'Pesan lebih tajam dan efektif.', 'Fokus.'],
              ['Pesan umum untuk semua orang.', 'Tidak menyentuh siapa pun.', 'Terlalu luas.'],
              ['Tidak beriklan.', 'Sulit dikenal.', 'Fokus, bukan diam.'],
            ],
          },
          [
            ['Pelanggan yang jelas membantu...', ['Mengaburkan pesan', 'Menajamkan pesan', 'Menambah biaya saja', 'Tidak ada'], 1, 'Pesan tajam.'],
            ['Pemahaman pelanggan didapat dari...', ['Tebakan', 'Percakapan langsung', 'Warna', 'Nama'], 1, 'Dengarkan.'],
          ],
        ),
        lesson(
          'pk-6-satu', 'Bergantung pada Satu Pelanggan, Pemasok, atau Kanal', 'Menengah', '6 min',
          'Satu pihak yang sangat dominan membuat usahamu rentan. Hitung konsentrasi dan sebarkan secara bertahap.',
          'Konsentrasi dan Ketergantungan',
          'Seperti satu kaki penyangga meja: efisien, sampai kaki itu patah.',
          'Hitung persentase omzet dari pelanggan atau kanal terbesar, dan persentase pembelian dari pemasok terbesar. Ilustrasi: Rp 7 juta dari omzet Rp 10 juta berasal dari satu pelanggan berarti 70%. Kurangi ketergantungan dengan menambah pelanggan atau kanal, menyiapkan pemasok cadangan, dan menyepakati syarat tertulis. Jangan memutus pihak besar mendadak; sebarkan secara bertahap.',
          'Ketergantungan x Risiko', 'Pihak dominan bisa mengubah syarat sepihak karena tahu kamu sulit pergi.',
          'Satu Pesanan Besar yang Hilang (ilustrasi)', 'Seorang pemasok kecil mengandalkan satu pelanggan besar. Ketika pesanannya berhenti, usahanya goyah. Setelah itu ia membangun beberapa pelanggan.',
          'Hitung konsentrasi dan sebarkan bertahap.',
          ['Hitung persen omzet per pelanggan.', 'Hitung persen pembelian per pemasok.', 'Tentukan satu langkah penyebaran.'],
          {
            title: 'Dilema Pelanggan Dominan', context: 'Satu pelanggan menyumbang 70% omzet dan mulai menuntut syarat lebih berat.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Bernegosiasi dengan data sambil membangun pelanggan lain secara bertahap.', 'Posisi tawar membaik.', 'Sebarkan.'],
              ['Menuruti semua tuntutan.', 'Ketergantungan makin dalam.', 'Berbahaya.'],
              ['Memutus mendadak.', 'Omzet anjlok.', 'Bertahap.'],
            ],
          },
          [
            ['7 juta dari 10 juta = ...', ['7%', '70%', '17%', '0,7%'], 1, '7/10.'],
            ['Ketergantungan tinggi pada satu pihak berarti...', ['Aman', 'Rentan', 'Untung pasti', 'Tidak berpengaruh'], 1, 'Risiko.'],
          ],
        ),
      ],
    },
    {
      title: 'Pemilik dan Keputusan',
      lessons: [
        lesson(
          'pk-7-pemilik', 'Pemilik sebagai Penghambat', 'Mahir', '6 min',
          'Bila semua keputusan dan pekerjaan penting bergantung padamu, usaha tidak bisa tumbuh dan rapuh saat kamu berhalangan.',
          'Delegasi dan Sistem',
          'Seperti toko yang hanya buka bila pemiliknya hadir: tidak bisa lebih besar dari satu orang.',
          'Tanda: kamu terlibat di semua hal kecil, tim menunggu persetujuanmu, dan usaha berhenti bila kamu sakit. Perbaikan: tulis prosedur, delegasikan tugas dengan standar yang jelas, tetapkan keputusan yang boleh diambil tim, dan periksa hasil, bukan setiap langkah. Mulai dari tugas rutin berisiko rendah. Hal yang menyangkut hubungan kerja dikonsultasikan dengan advokat atau konsultan.',
          'Pemilik x Sistem', 'Usaha yang sehat bisa berjalan beberapa hari tanpa pemiliknya.',
          'Tidak Bisa Cuti (ilustrasi)', 'Pemilik tidak pernah cuti karena tidak ada yang bisa menggantikannya. Setelah menulis prosedur dan melatih satu orang, ia bisa pergi beberapa hari dengan tenang.',
          'Tulis prosedur, delegasikan bertahap, periksa hasil.',
          ['Daftar tugas yang hanya kamu bisa.', 'Tulis prosedur satu tugas.', 'Delegasikan dan periksa hasilnya.'],
          {
            title: 'Dilema Semua Harus Lewat Saya', context: 'Tim selalu menunggu persetujuanmu untuk hal-hal kecil.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menetapkan batas keputusan yang boleh diambil tim dan membuat prosedur tertulis.', 'Tim lebih mandiri dan kamu lebih leluasa.', 'Beri batas dan standar.'],
              ['Tetap memutuskan semuanya.', 'Menjadi penghambat.', 'Tidak berkembang.'],
              ['Menyerahkan semuanya tanpa standar.', 'Mutu bisa turun.', 'Perlu standar.'],
            ],
          },
          [
            ['Usaha yang sehat...', ['Berhenti tanpa pemilik', 'Bisa berjalan beberapa hari tanpa pemilik', 'Tidak punya prosedur', 'Tidak punya tim'], 1, 'Sistem.'],
            ['Mendelegasikan sebaiknya dimulai dari tugas...', ['Berisiko tinggi', 'Rutin berisiko rendah', 'Paling rumit', 'Rahasia'], 1, 'Mulai aman.'],
          ],
        ),
        lesson(
          'pk-8-berhenti', 'Kapan Lanjut, Kapan Mengubah, Kapan Berhenti', 'Mahir', '7 min',
          'Menyerah terlalu cepat dan bertahan terlalu lama sama-sama kesalahan. Putuskan dengan melihat ke depan, bukan pada uang yang sudah keluar.',
          'Biaya Hangus dan Keputusan ke Depan',
          'Seperti kereta yang salah jalur: bila tujuanmu berbeda, makin jauh jalan makin mahal kembali.',
          'Biaya yang sudah dikeluarkan dan tidak bisa kembali (biaya hangus) tidak seharusnya menentukan keputusan. Yang relevan: pendapatan dan biaya ke depan. Ilustrasi: modal Rp 20 juta sudah habis (hangus). Bila usaha ke depan menghasilkan kontribusi Rp 3 juta per bulan dan biaya tambahan Rp 2 juta per bulan, lanjut masih masuk akal; bila kontribusi Rp 1 juta dan biaya Rp 2 juta, rugi tiap bulan. Tetapkan tolok ukur dan tenggat sebelumnya, uji perubahan (harga, pelanggan, produk), dan konsultasikan dengan orang yang kamu percaya. Berhenti dengan baik juga keberhasilan: selesaikan kewajiban dan pelajari.',
          'Keputusan x Emosi', 'Rasa sayang dan rasa malu membuat orang bertahan pada yang jelas tidak berhasil.',
          'Sudah Terlanjur Banyak (ilustrasi)', 'Pemilik terus menyuntik modal karena merasa sayang pada uang yang sudah keluar. Setelah menetapkan tolok ukur dan melihat hasilnya, ia memutuskan mengubah arah.',
          'Putuskan dari angka ke depan, bukan dari yang sudah hangus.',
          ['Tetapkan tolok ukur dan tenggat.', 'Hitung kontribusi dan biaya ke depan.', 'Diskusikan dengan orang tepercaya.'],
          {
            title: 'Dilema Sudah Terlanjur', context: 'Kamu sudah menghabiskan banyak modal dan hasilnya belum sesuai.',
            dilemma: 'Apa langkahmu?',
            choices: [
              ['Menilai kontribusi dan biaya ke depan terhadap tolok ukur yang ditetapkan, lalu memutuskan lanjut, ubah, atau berhenti.', 'Keputusan berdasar masa depan.', 'Biaya hangus tidak menentukan.'],
              ['Terus menambah modal karena sayang.', 'Kerugian membesar.', 'Hindari.'],
              ['Berhenti tanpa menghitung.', 'Bisa terlalu cepat.', 'Hitung dulu.'],
            ],
          },
          [
            ['Kontribusi 1 juta dan biaya 2 juta per bulan. Hasilnya...', ['Untung 1 juta', 'Rugi 1 juta', 'Impas', 'Untung 3 juta'], 1, '1 - 2.'],
            ['Biaya hangus sebaiknya...', ['Menentukan keputusan', 'Tidak menentukan keputusan ke depan', 'Dihapus dari ingatan', 'Dinaikkan'], 1, 'Lihat ke depan.'],
          ],
        ),
      ],
    },
  ],
});
