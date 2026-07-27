// Database Soal Accounting Survivor: Mission Concept
// Sesuai Kurikulum Merdeka - Dasar-Dasar Akuntansi dan Keuangan Lembaga (AKL) Kelas X SMK

const GAME_QUESTIONS = {
  level1: [
    {
      id: "A1",
      topic: "Pengertian Akuntansi",
      question: "Secara umum, apa definisi yang paling tepat dari Akuntansi?",
      options: [
        "Proses menghitung uang tunai yang ada di brankas perusahaan",
        "Sistem informasi yang mengidentifikasi, mencatat, dan mengomunikasikan informasi keuangan",
        "Aktivitas menjual produk barang dan jasa kepada konsumen",
        "Tindakan membayar pajak tepat waktu kepada pemerintah"
      ],
      correctIndex: 1,
      explanation: "Akuntansi adalah sistem informasi yang mengidentifikasi, mencatat, dan mengomunikasikan transaksi keuangan organisasi kepada pihak yang berkepentingan."
    },
    {
      id: "A2",
      topic: "Fungsi Akuntansi",
      question: "Sebutkan salah satu fungsi utama akuntansi bagi sebuah perusahaan!",
      options: [
        "Menyediakan informasi keuangan untuk pengambilan keputusan bisnis",
        "Menentukan harga jual barang secara langsung tanpa analisis",
        "Menggantikan peran manajer operasional dalam toko",
        "Menghapus utang perusahaan secara otomatis"
      ],
      correctIndex: 0,
      explanation: "Fungsi utama akuntansi adalah menyediakan informasi keuangan kuantitatif yang relevan sebagai bahan pertimbangan pengambilan keputusan."
    },
    {
      id: "A3",
      topic: "Tujuan Akuntansi",
      question: "Mengapa akuntansi sering dijuluki sebagai 'Bahasa Bisnis' (Language of Business)?",
      options: [
        "Karena hanya boleh ditulis dalam bahasa asing",
        "Karena akuntansi merupakan sarana menyampaikan informasi keuangan bisnis kepada para pemangku kepentingan",
        "Karena hanya digunakan oleh pengusaha besar",
        "Karena berisi istilah-istilah gaul dalam dunia ekonomi"
      ],
      correctIndex: 1,
      explanation: "Akuntansi disebut bahasa bisnis karena mengomunikasikan keadaan dan hasil kinerja keuangan perusahaan kepada pihak internal maupun eksternal."
    },
    {
      id: "A4",
      topic: "Transaksi Keuangan",
      question: "Manakah kejadian berikut yang merupakan transaksi keuangan yang HARUS dicatat dalam akuntansi?",
      options: [
        "Wawancara penerimaan pegawai baru",
        "Pembayaran sewa gedung toko tunai sebesar Rp5.000.000",
        "Rencana pemilik perusahaan membuka cabang bulan depan",
        "Pemberian penawaran harga barang kepada calon pelanggan"
      ],
      correctIndex: 1,
      explanation: "Transaksi keuangan adalah kejadian ekonomi yang mempengaruhi posisi keuangan perusahaan dan nilainya dapat diukur dengan satuan uang."
    },
    {
      id: "A5",
      topic: "Proses Akuntansi",
      question: "Urutan tahapan awal dalam siklus akuntansi yang benar adalah...",
      options: [
        "Laporan Keuangan ➔ Bukti Transaksi ➔ Jurnal Umum",
        "Bukti Transaksi ➔ Analisis & Pencatatan Jurnal ➔ Buku Besar",
        "Buku Besar ➔ Bukti Transaksi ➔ Jurnal Umum",
        "Jurnal Penutup ➔ Bukti Transaksi ➔ Neraca Saldo"
      ],
      correctIndex: 1,
      explanation: "Tahapan awal dimulai dari mengumpulkan Bukti Transaksi, menganalisis dan mencatat dalam Jurnal, kemudian melakukan posting ke Buku Besar."
    }
  ],

  level2: [
    {
      id: "B1",
      topic: "Pengguna Informasi",
      question: "Investor dan Kreditur merupakan contoh pengguna informasi akuntansi kelompok...",
      options: [
        "Pengguna Internal",
        "Pengguna Eksternal",
        "Pengguna Khusus",
        "Pengguna Operasional"
      ],
      correctIndex: 1,
      explanation: "Investor dan Kreditur berada di luar struktur organisasi perusahaan (eksternal), yang membutuhkan laporan keuangan untuk menilai investasi dan kelayakan kredit."
    },
    {
      id: "B2",
      topic: "Profesi Akuntansi",
      question: "Seorang akuntan independen yang memberikan jasa pemeriksaan (audit) laporan keuangan kepada publik bekerja di...",
      options: [
        "Kantor Pelayanan Pajak (KPP)",
        "Kantor Akuntan Publik (KAP)",
        "BUMN atau BUMD",
        "Departemen Keuangan Sekolah"
      ],
      correctIndex: 1,
      explanation: "Akuntan Publik menawarkan jasa profesional audit independen, konsultasi pajak, dan penyusunan sistem melalui Kantor Akuntan Publik (KAP)."
    },
    {
      id: "B3",
      topic: "Manfaat Bagi Manajer",
      question: "Mengapa manajer perusahaan membutuhkan informasi laporan keuangan?",
      options: [
        "Untuk menghitung jumlah dividen yang akan diambil pribadi",
        "Untuk merencanakan, mengendalikan operasional, dan mengevaluasi kinerja perusahaan",
        "Untuk mempublikasikannya ke media sosial",
        "Untuk menentukan besarnya pajak bunga bank lawan"
      ],
      correctIndex: 1,
      explanation: "Manajer (pengguna internal) membutuhkan laporan keuangan sebagai alat perencanaan operasional, pengawasan biaya, dan evaluasi pencapaian target."
    },
    {
      id: "B4",
      topic: "Bidang Profesi",
      question: "Akuntan yang bertugas mendidik siswa/mahasiswa dan melakukan penelitian dalam bidang akuntansi disebut...",
      options: [
        "Akuntan Pemerintah",
        "Akuntan Pendidik",
        "Akuntan Intern",
        "Akuntan Pajak"
      ],
      correctIndex: 1,
      explanation: "Akuntan Pendidik berfokus pada pengajaran, riset, dan pengembangan kurikulum ilmu akuntansi di lembaga pendidikan."
    },
    {
      id: "B5",
      topic: "Pengguna Eksternal - Pemerintah",
      question: "Pemerintah memerlukan informasi akuntansi dari perusahaan terutama untuk kepentingan...",
      options: [
        "Menentukan jumlah direksi baru",
        "Penetapan besarnya pajak terutang dan ketaatan regulasi",
        "Mengambil alih kepemilikan saham perusahaan",
        "Menentukan harga jual barang di pasar"
      ],
      correctIndex: 1,
      explanation: "Dinas Perpajakan dan instansi Pemerintah membutuhkan laporan keuangan untuk menghitung kewajiban pajak terutang secara adil dan akurat."
    }
  ],

  level3: [
    {
      id: "C1",
      topic: "Konsep Going Concern",
      question: "Konsep dasar akuntansi 'Going Concern' (Kelangsungan Usaha) mengasumsikan bahwa...",
      options: [
        "Perusahaan akan segera dilikuidasi / dibubarkan dalam waktu 1 bulan",
        "Perusahaan didirikan untuk beroperasi secara terus-menerus dalam jangka waktu tidak terbatas",
        "Perusahaan hanya boleh menggunakan dana dari pinjaman bank",
        "Seluruh transaksi harus dilunasi secara tunai seketika"
      ],
      correctIndex: 1,
      explanation: "Asumsi Going Concern menyatakan bahwa perusahaan dianggap akan terus berlanjut usahanya di masa depan dan tidak bermaksud dibubarkan."
    },
    {
      id: "C2",
      topic: "Konsep Business Entity",
      question: "Prinsip Kesatuan Usaha (Business Entity Concept) menegaskan bahwa...",
      options: [
        "Keuangan perusahaan dan keuangan pribadi pemilik harus dipisahkan secara tegas",
        "Semua kekayaan pribadi pemilik otomatis menjadi milik perusahaan",
        "Utang pribadi pemilik dapat dibayar menggunakan uang kas perusahaan",
        "Perusahaan dan pemilik adalah satu kesatuan hukum yang tidak bisa dipisah"
      ],
      correctIndex: 0,
      explanation: "Prinsip Kesatuan Usaha mewajibkan pemisahan tegas antara transaksi/pembukuan perusahaan dengan keuangan pribadi pemilik."
    },
    {
      id: "C3",
      topic: "Konsep Monetary Unit",
      question: "Fungsi dari asumsi Pengukuran dengan Uang (Money Measurement Concept) adalah...",
      options: [
        "Semua data transaksi harus dinyatakan dan dinilai dengan satuan mata uang (misal: Rupiah)",
        "Perusahaan hanya boleh menjual barang berbentuk koin uang",
        "Keterampilan dan keramahan karyawan harus ditulis dalam rupiah di neraca",
        "Laporan keuangan tidak perlu mencantumkan nominal angka"
      ],
      correctIndex: 0,
      explanation: "Akuntansi hanya mencatat transaksi yang dapat diukur dan dinilai secara kuantitatif dengan satuan mata uang (monetary unit)."
    },
    {
      id: "C4",
      topic: "Bidang Akuntansi",
      question: "Bidang akuntansi yang berfokus pada perencanaan, penetapan, dan pengendalian biaya produksi barang/jasa disebut...",
      options: [
        "Akuntansi Keuangan (Financial Accounting)",
        "Akuntansi Biaya (Cost Accounting)",
        "Akuntansi Pemerintahan (Governmental Accounting)",
        "Akuntansi Syariah"
      ],
      correctIndex: 1,
      explanation: "Akuntansi Biaya bertugas menganalisis, mencatat, dan mengendalikan biaya-biaya yang dikeluarkan selama proses produksi."
    },
    {
      id: "C5",
      topic: "Periode Akuntansi",
      question: "Prinsip Periode Akuntansi (Time Period Concept) bertujuan untuk...",
      options: [
        "Membagi kehidupan ekonomi perusahaan ke dalam periode waktu berkala (misal: bulanan/tahunan) untuk pelaporan",
        "Menunda pembuatan laporan keuangan hingga perusahaan tutup",
        "Mengharuskan perusahaan membuat laporan setiap jam",
        "Membatasi usia berdirinya perusahaan maksimal 1 tahun"
      ],
      correctIndex: 0,
      explanation: "Periode akuntansi membagi laporan kegiatan usaha dalam rentang waktu tertentu (seperti 1 tahun buku) agar kinerja dapat dievaluasi secara teratur."
    }
  ],

  finalBoss: {
    title: "FINAL BOSS: CASUS SUPREME",
    caseTitle: "Studi Kasus Evaluasi Investasi Toko Sembako Jaya",
    scenario: "Toko Sembako Jaya merupakan UMKM yang bergerak di bidang perdagangan. Pada akhir periode, toko ini mencatatkan laba bersih sebesar Rp20.000.000. Bapak Budi, seorang calon investor, bermaksud menginvestasikan modal sebesar Rp100.000.000 ke toko tersebut.\n\nNamun, Pak Budi ragu hanya melihat angka laba Rp20.000.000 saja.",
    question: "Sebagai calon Akuntan Profesional, analisis dan jelaskan:\n1. Informasi keuangan apa saja yang dibutuhkan Pak Budi sebelum mengambil keputusan?\n2. Konsep dasar akuntansi apa saja yang menjadi acuan Pak Budi dalam menilai laporan toko tersebut?",
    rubricKey: [
      "1. Laporan Posisi Keuangan (Neraca) untuk melihat Aset, Utang (Liabilitas), dan Ekuitas.",
      "2. Laporan Laba Rugi untuk menganalisis pendapatan vs beban secara detail.",
      "3. Laporan Arus Kas untuk memastikan ketersediaan likuiditas/uang tunai riil.",
      "4. Penerapan Konsep Business Entity (memastikan kas toko tidak bercampur dana pribadi pemilik).",
      "5. Penerapan Konsep Going Concern (prospek kelangsungan usaha toko di masa mendatang)."
    ]
  }
};

const MYSTERY_BOX_ITEMS = [
  { id: 1, name: "Bonus Points!", points: 20, desc: "Selamat! Tim kamu mendapatkan +20 Poin langsung!", type: "bonus", icon: "🎁" },
  { id: 2, name: "Double Points Next!", points: 0, desc: "Mantap! Poin jawaban benar pada soal berikutnya dikalikan 2!", type: "double", icon: "⚡" },
  { id: 3, name: "Curi Poin Lawan!", points: 15, desc: "Pilih 1 tim lawan dan curi 15 poin milik mereka!", type: "steal", icon: "🥷" },
  { id: 4, name: "Zonk / Minus Points!", points: -10, desc: "Aduh! Poin tim berkurang 10 poin akibat denda pajak!", type: "minus", icon: "💣" },
  { id: 5, name: "Lucky Chance Card!", points: 0, desc: "Tim kamu mendapatkan 1 Kartu Strategi tambahan!", type: "card", icon: "🃏" }
];

const SPIN_WHEEL_SLICES = [
  { text: "+10 Poin", value: 10, color: "#10b981", type: "add" },
  { text: "+20 Poin", value: 20, color: "#3b82f6", type: "add" },
  { text: "+30 Poin", value: 30, color: "#8b5cf6", type: "add" },
  { text: "Double Score", value: 2, color: "#f59e0b", type: "multiply" },
  { text: "Lose Turn", value: 0, color: "#ef4444", type: "lose" },
  { text: "+15 Poin", value: 15, color: "#06b6d4", type: "add" }
];
