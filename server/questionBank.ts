import type {
  ExamPresetId,
  PublicQuestionItem,
  QuestionStimulus,
  TeacherQuestionItem,
  TrackId,
} from '../src/data/questions.ts';

export const REMEDIAL_XI_NUMBERS = [2, 3, 4, 5, 18, 19, 20, 21, 22, 23, 24, 25, 28, 29, 30];
export const REMEDIAL_X_NUMBERS = [3, 5, 6, 7, 12, 13, 14, 18, 19, 20, 22, 23, 28, 29, 30];

const TRACK_LABELS: Record<TrackId, string> = {
  xi_soshum: 'Ekonomi Kelas XI Soshum',
  x_ekonomi: 'Ekonomi Kelas X',
};

const STIMULUS_XI_KETENAGAKERJAAN_1_3: QuestionStimulus = {
  title: 'Gambaran Ketenagakerjaan Indonesia, Agustus 2025',
  paragraphs: [
    'Menurut Badan Pusat Statistik (BPS), penduduk usia kerja (15 tahun ke atas) pada Agustus 2025 berjumlah 218,17 juta jiwa. Dari jumlah itu, sebanyak 154 juta jiwa termasuk angkatan kerja, yang terdiri atas penduduk yang bekerja dan penganggur. Dalam teori ketenagakerjaan, perekonomian dianggap mencapai tingkat penggunaan tenaga kerja penuh (full employment) apabila penganggur tidak melebihi empat persen.',
  ],
  table: {
    headers: ['Indikator', 'Jumlah (juta jiwa)'],
    rows: [
      ['Penduduk usia kerja', '218,17'],
      ['Angkatan kerja', '154'],
      ['Penduduk yang bekerja', '146,54'],
      ['Penganggur', '7,46'],
    ],
    caption: 'Tabel Data ketenagakerjaan Indonesia Agustus 2025 (sumber: BPS)',
  },
};

const STIMULUS_XI_DUA_DUNIA_6: QuestionStimulus = {
  title: 'Dua Dunia dalam Satu Kota',
  paragraphs: [
    'Reza tinggal di rumah megah di kawasan elite Jakarta Selatan. Pak Slamet, mantan petani dari Jawa Tengah yang merantau setelah sawahnya gagal panen dua tahun berturut-turut, mengantar pesanan makanan Reza. Uang yang Reza bayarkan untuk satu bungkus makanan hampir sama dengan penghasilan Pak Slamet seharian. Pak Slamet tinggal di kontrakan sempit dan belum mampu membayar uang sekolah anaknya bulan ini.',
  ],
  table: {
    headers: ['Wilayah', 'Rata-rata pendapatan rumah tangga per bulan'],
    rows: [
      ['Kota (perkotaan)', 'Rp4,8 juta'],
      ['Desa (pedesaan)', 'Rp2,1 juta'],
    ],
    caption: 'Tabel Perbandingan rata-rata pendapatan rumah tangga (ilustrasi berdasarkan pola data BPS)',
  },
};

const STIMULUS_XI_PENDUDUK_10: QuestionStimulus = {
  title: 'Penduduk dan Angkatan Kerja Indonesia',
  paragraphs: [
    'Jumlah penduduk Indonesia terus bertambah dengan laju rata-rata sekitar 1,3 persen per tahun. Sejalan dengan itu, jumlah angkatan kerja juga meningkat. Umumnya, laju pertumbuhan penduduk lebih besar daripada laju pertumbuhan lapangan kerja sehingga sebagian angkatan kerja tidak bekerja atau menganggur.',
  ],
  table: {
    headers: ['Tahun', 'Jumlah penduduk (juta jiwa)', 'Angkatan kerja (juta jiwa)'],
    rows: [
      ['2010', '237,6', '116,5'],
      ['2020', '270,2', '138,2'],
      ['2025 (Agustus)', '284,4', '154'],
    ],
    caption: 'Tabel Penduduk dan angkatan kerja Indonesia (sumber: BPS)',
  },
};

const STIMULUS_XI_STRUKTUR_11: QuestionStimulus = {
  title: 'Struktur Pekerja Indonesia, Agustus 2025',
  paragraphs: [
    'Pada Agustus 2025, penduduk bekerja pada kegiatan informal sebanyak 84,70 juta jiwa dan pada kegiatan formal sebanyak 61,84 juta jiwa. Penyerapan tenaga kerja belum sejalan dengan transformasi ekonomi: sektor formal dan modern, seperti manufaktur, jasa profesional, teknologi, dan keuangan, masih menyerap sedikit tenaga kerja meskipun kontribusinya besar terhadap PDB.',
  ],
  table: {
    headers: ['Kategori', 'Persentase penduduk bekerja'],
    rows: [
      ['Pekerja informal (84,70 juta jiwa)', '57,80%'],
      ['Pekerja formal (61,84 juta jiwa)', '42,20%'],
      ['Sektor pertanian', '28,15%'],
      ['Perdagangan besar dan eceran', '18,73%'],
      ['Industri manufaktur', '13,86%'],
    ],
    caption: 'Tabel Struktur pekerja Indonesia (sumber: BPS)',
  },
};

const STIMULUS_XI_PERSEBARAN_18: QuestionStimulus = {
  title: 'Persebaran Angkatan Kerja',
  paragraphs: [
    'Pada Agustus 2025, angkatan kerja di Pulau Jawa mencapai 91,2 juta jiwa atau sekitar 59% dari total angkatan kerja Indonesia (154 juta jiwa), padahal luas Pulau Jawa hanya sekitar 6,7% dari wilayah Indonesia. Banyak penduduk desa bermigrasi ke kota dengan harapan memperoleh pekerjaan formal yang jumlahnya terbatas.',
  ],
};

const STIMULUS_XI_ISIAN_26_28: QuestionStimulus = {
  title: 'Data Ketenagakerjaan Daerah B',
  table: {
    headers: ['ITEM', 'JUMLAH PENDUDUK (RIBUAN)'],
    rows: [
      ['Total penduduk usia kerja (15 tahun ke atas)', '1.500'],
      ['Angkatan kerja', '1.200'],
      ['Jumlah bekerja', '1.140'],
      ['Pengangguran terbuka', '60'],
    ],
  },
  rules: [
    'Isilah titik-titik di bawah ini dengan jawaban yang tepat',
    'Jawaban hanya diisi dengan satu kata atau angka',
    'Jawaban ditulis dengan menggunakan huruf kecil',
  ],
};

const STIMULUS_XI_ISIAN_KATA: QuestionStimulus = {
  rules: [
    'Isilah titik-titik di bawah ini dengan jawaban yang tepat',
    'Jawaban hanya diisi dengan satu kata atau angka',
    'Jawaban ditulis dengan menggunakan huruf kecil',
  ],
};

const STIMULUS_X_DESA_MAKMUR_1_2: QuestionStimulus = {
  title: 'Kasus Dana Desa Makmur',
  paragraphs: [
    'Desa Makmur, yang dikenal subur, memiliki dana desa terbatas sebesar Rp 500 juta tahun ini. Ada tiga proyek pembangunan mendesak yang diajukan oleh warga:',
    '1. Pembangunan Jalan Baru yang sangat dibutuhkan untuk mengangkut hasil pertanian biaya Rp 300 juta',
    '2. Perluasan Irigasi untuk meningkatkan hasil panen biaya Rp 250 juta',
    '3. Pembangunan Balai Desa yang modern untuk kegiatan sosial biaya Rp 200 juta',
    'Kepala desa dan perangkat harus memilih kombinasi proyek yang total biayanya tidak melebihi Rp 500 juta. Mereka memutuskan untuk memprioritaskan Jalan Baru dan Perluasan Irigasi.',
  ],
};

const STIMULUS_X_KEBUTUHAN_18_21: QuestionStimulus = {
  title: 'Kebutuhan Manusia',
  paragraphs: [
    'Kebutuhan manusia terus berkembang sehingga menjadi tidak terbatas, karena manusia memiliki sifat tidak puas atas pemenuhan kebutuhan hidupnya. Perkembangan kebutuhan dipengaruhi usia, pendidikan, kemajuan ilmu pengetahuan dan teknologi, tingkat pendapatan, jumlah penduduk, kondisi geografis, lingkungan sosial budaya, dan promosi (iklan). Sementara itu sumber daya terbatas sehingga timbul kelangkaan.',
  ],
};

const STIMULUS_X_TINDAKAN_22_23: QuestionStimulus = {
  title: 'Tindakan Ekonomi dan Kebutuhan Primer',
  paragraphs: [
    'Tindakan ekonomi adalah segala tindakan atau keputusan yang diambil individu, rumah tangga, perusahaan, atau pemerintah dalam upaya memenuhi kebutuhan atau keinginan melalui alokasi sumber daya yang terbatas. Kebutuhan primer adalah kebutuhan yang harus dipenuhi agar hidup layak; menurut ILO, kebutuhan primer adalah kebutuhan fisik minimal setiap masyarakat, baik masyarakat kaya maupun miskin. Kondisi geografis seperti iklim memengaruhi jenis kebutuhan, misalnya masyarakat di daerah panas membangun rumah dengan ventilasi banyak dan jendela besar.',
  ],
};

const STIMULUS_X_INFLASI_24_25: QuestionStimulus = {
  title: 'Inflasi dan Stabilitas Mata Uang',
  paragraphs: [
    'Inflasi muncul ketika terjadi kelebihan permintaan agregat di pasar makro. Nilai mata uang dalam negeri yang menguat terhadap mata uang asing menandakan perekonomian yang stabil. Data IMF: inflasi Venezuela sebesar 682% dan inflasi Sudan sebesar 54,6%.',
  ],
};

const STIMULUS_X_ISIAN_26_27: QuestionStimulus = {
  title: 'Usaha Katering Rani',
  paragraphs: [
    'Rani membuka usaha katering karena dorongan dari dalam dirinya untuk mencapai kepuasan. Setiap bulan ia lebih dahulu memenuhi kebutuhan yang harus dipenuhi agar hidupnya layak, seperti pangan, lalu menyusun daftar belanja berdasarkan tingkat kepentingannya. Ia juga menyusun anggaran belanja keluarga dengan memanfaatkan teori ekonomi dalam kehidupan sehari-hari.',
  ],
  rules: [
    'Isilah titik-titik di bawah ini dengan jawaban yang tepat',
    'Jawaban hanya diisi dengan satu kata atau angka',
    'Jawaban ditulis dengan menggunakan huruf kecil',
  ],
};

const STIMULUS_X_ISIAN_28_30: QuestionStimulus = {
  rules: [
    'Isilah titik-titik di bawah ini dengan jawaban yang tepat',
    'Jawaban hanya diisi dengan satu kata atau angka',
    'Jawaban ditulis dengan menggunakan huruf kecil',
  ],
};

export const ALL_ECONOMY_QUESTIONS: TeacherQuestionItem[] = [
  {
    uid: 'xi-1',
    track: 'xi_soshum',
    pdfNumber: 1,
    type: 'pg',
    selectCount: 1,
    topic: 'Ketenagakerjaan (Bukan Angkatan Kerja)',
    stimulus: STIMULUS_XI_KETENAGAKERJAAN_1_3,
    prompt: 'Berdasarkan Tabel, jumlah penduduk usia kerja yang termasuk bukan angkatan kerja adalah … .',
    options: [
      { id: 'A', text: '7,46 juta jiwa' },
      { id: 'B', text: '64,17 juta jiwa' },
      { id: 'C', text: '71,63 juta jiwa' },
      { id: 'D', text: '146,54 juta jiwa' },
      { id: 'E', text: '210,71 juta jiwa' },
    ],
    correctOptionIds: ['B'],
    rubricNote: 'Kunci: B. Bukan angkatan kerja = Penduduk usia kerja − Angkatan kerja = 218,17 − 154 = 64,17 juta jiwa.',
  },
  {
    uid: 'xi-2',
    track: 'xi_soshum',
    pdfNumber: 2,
    type: 'pg',
    selectCount: 1,
    topic: 'Ketenagakerjaan (TPAK / LFPR)',
    stimulus: STIMULUS_XI_KETENAGAKERJAAN_1_3,
    prompt:
      "The Labor Force Participation Rate (LFPR) or TPAK is calculated using the formula TPAK = \\frac{Angkatan\\ kerja}{Penduduk\\ usia\\ kerja} \\times 100%. Based on the table, Indonesia's LFPR in August 2025 is approximately … .",
    options: [
      { id: 'A', text: '4,84%' },
      { id: 'B', text: '29,41%' },
      { id: 'C', text: '67,17%' },
      { id: 'D', text: '70,59%' },
      { id: 'E', text: '105,09%' },
    ],
    correctOptionIds: ['D'],
    rubricNote: 'Kunci: D. TPAK = (154 / 218,17) × 100% ≈ 70,59%.',
  },
  {
    uid: 'xi-3',
    track: 'xi_soshum',
    pdfNumber: 3,
    type: 'pg',
    selectCount: 1,
    topic: 'Ketenagakerjaan (Full Employment)',
    stimulus: STIMULUS_XI_KETENAGAKERJAAN_1_3,
    prompt: 'Berdasarkan Teks dan Tabel, kesimpulan yang paling tepat mengenai kondisi ketenagakerjaan Indonesia adalah … .',
    options: [
      { id: 'A', text: 'Full employment telah tercapai karena sebagian besar angkatan kerja sudah bekerja' },
      { id: 'B', text: 'Full employment belum tercapai karena persentase penganggur terhadap angkatan kerja masih lebih dari empat persen' },
      { id: 'C', text: 'Full employment telah tercapai karena TPAK berada di atas 70%' },
      { id: 'D', text: 'Kondisi full employment tidak dapat dinilai karena jumlah penganggur tidak diketahui' },
      { id: 'E', text: 'Full employment telah tercapai karena jumlah penganggur lebih kecil daripada jumlah penduduk bukan angkatan kerja' },
    ],
    correctOptionIds: ['B'],
    rubricNote: 'Kunci: B. Tingkat pengangguran = 7,46 / 154 × 100% ≈ 4,84% (> 4%), sehingga full employment belum tercapai.',
  },
  {
    uid: 'xi-4',
    track: 'xi_soshum',
    pdfNumber: 4,
    type: 'pg',
    selectCount: 1,
    topic: 'Pendapatan Nasional (Income Approach)',
    prompt:
      'Look at the following economic data (in billions):\n• Labor wages: Rp 2.500,00\n• Land rent: Rp 1.200,00\n• Investment: Rp 3.000,00\n• Profit: Rp 1.800,00\n• Interest on capital: Rp 700,00\n• Consumption: Rp 2.800,00\n\nThe national income using the income approach is … .',
    options: [
      { id: 'A', text: 'Rp 5.500,00 billion' },
      { id: 'B', text: 'Rp 6.000,00 billion' },
      { id: 'C', text: 'Rp 6.200,00 billion' },
      { id: 'D', text: 'Rp 8.200,00 billion' },
      { id: 'E', text: 'Rp 12.000,00 billion' },
    ],
    correctOptionIds: ['C'],
    rubricNote: 'Kunci: C. Y = w + r + i + p = 2.500 + 1.200 + 700 + 1.800 = Rp 6.200,00.',
  },
  {
    uid: 'xi-5',
    track: 'xi_soshum',
    pdfNumber: 5,
    type: 'pg',
    selectCount: 1,
    topic: 'Pendapatan Nasional (NNI)',
    prompt:
      'Examine the following sequence of national income calculations:\n• Gross National Product (GNP): Rp 850.000,00\n• Depreciation: Rp 50.000,00\n• Indirect taxes: Rp 35.000,00\n• Transfer payments: Rp 15.000,00\n• Direct taxes: Rp 20.000,00\n\nBased on this data, the amount of Net National Income (NNI) is … .',
    options: [
      { id: 'A', text: 'Rp 800.000,00' },
      { id: 'B', text: 'Rp 785.000,00' },
      { id: 'C', text: 'Rp 765.000,00' },
      { id: 'D', text: 'Rp 750.000,00' },
      { id: 'E', text: 'Rp 730.000,00' },
    ],
    correctOptionIds: ['C'],
    rubricNote: 'Kunci: C. NNP = GNP − Penyusutan = 850.000 − 50.000 = 800.000; NNI = NNP − Pajak Tidak Langsung = 800.000 − 35.000 = Rp 765.000,00.',
  },
  {
    uid: 'xi-6',
    track: 'xi_soshum',
    pdfNumber: 6,
    type: 'pg',
    selectCount: 1,
    topic: 'Kesenjangan Pendapatan',
    stimulus: STIMULUS_XI_DUA_DUNIA_6,
    prompt:
      'Berdasarkan Tabel, rata-rata pendapatan rumah tangga di kota adalah sekitar … . pendapatan rumah tangga di desa, sehingga keluarga seperti Pak Slamet berisiko sulit mengakses pendidikan dan kesehatan.',
    options: [
      { id: 'A', text: '1,5 kali lipat' },
      { id: 'B', text: '2,3 kali lipat' },
      { id: 'C', text: '2,7 kali lipat' },
      { id: 'D', text: '3,2 kali lipat' },
      { id: 'E', text: '6,9 kali lipat' },
    ],
    correctOptionIds: ['B'],
    rubricNote: 'Kunci: B. Rasio pendapatan kota terhadap desa = 4,8 / 2,1 = 2,285... ≈ 2,3 kali lipat.',
  },
  {
    uid: 'xi-7',
    track: 'xi_soshum',
    pdfNumber: 7,
    type: 'pg',
    selectCount: 1,
    topic: 'Jenis Pengangguran',
    prompt:
      'Otomatisasi dan akal imitasi (Artificial Intelligence [AI]) pada sektor perbankan kini mulai mengambil alih tugas-tugas rutin yang sebelumnya dikerjakan oleh manusia. Fenomena ini memicu pemutusan hubungan kerja bagi karyawan yang keterampilannya tidak lagi sesuai dengan tuntutan industri baru yang berbasis literasi data dan teknologi tinggi. Berdasarkan teks tersebut, jenis pengangguran yang terjadi adalah pengangguran … .',
    options: [
      { id: 'A', text: 'siklis' },
      { id: 'B', text: 'friksional' },
      { id: 'C', text: 'musiman' },
      { id: 'D', text: 'struktural' },
      { id: 'E', text: 'teknologi' },
    ],
    correctOptionIds: ['D'],
    rubricNote: 'Kunci: D (struktural) — ketidaksesuaian keterampilan pekerja dengan perubahan struktur ekonomi dan tuntutan industri baru.',
  },
  {
    uid: 'xi-8',
    track: 'xi_soshum',
    pdfNumber: 8,
    type: 'pg',
    selectCount: 1,
    topic: 'Cara Mengatasi Pengangguran',
    prompt:
      'Perhatikan pernyataan-pernyataan berikut.\n1). Memindahkan tenaga kerja\n2). Mendirikan industri padat karya\n3). Menggalakkan program transmigrasi\n\nPernyataan-pernyataan tersebut merupakan kebijakan yang dapat dilakukan untuk mengatasi pengangguran … .',
    options: [
      { id: 'A', text: 'Siklis' },
      { id: 'B', text: 'Musiman' },
      { id: 'C', text: 'Friksional' },
      { id: 'D', text: 'Teknologi' },
      { id: 'E', text: 'Struktural' },
    ],
    correctOptionIds: ['E'],
    rubricNote: 'Kunci: E (Struktural). Memindahkan tenaga kerja, mendirikan industri padat karya, dan transmigrasi mengatasi pengangguran struktural.',
  },
  {
    uid: 'xi-9',
    track: 'xi_soshum',
    pdfNumber: 9,
    type: 'pg',
    selectCount: 1,
    topic: 'Solusi Pengangguran Siklis',
    prompt:
      'Tingkat pengangguran di Indonesia mengalami peningkatan. Salah satunya disebabkan oleh krisis global yang membuat sistem perekonomian dan kegiatan usaha tidak berjalan dengan maksimal. Namun, tentunya ada berbagai cara yang dapat dilakukan untuk mengurangi jumlah pengangguran. Cara yang dapat dilakukan sesuai kondisi tersebut adalah … .',
    options: [
      { id: 'A', text: 'membuka usaha berskala mikro dengan pinjaman modal dari bantuan pemerintah' },
      { id: 'B', text: 'meningkatkan keterampilan secara otodidak dengan belajar hal-hal baru' },
      { id: 'C', text: 'mengikuti berbagai kegiatan sosial pada organisasi kemasyarakatan' },
      { id: 'D', text: 'melamar pekerjaan di instansi pemerintah dan layanan publik' },
      { id: 'E', text: 'melanjutkan pendidikan ke jenjang yang lebih tinggi' },
    ],
    correctOptionIds: ['A'],
    rubricNote: 'Kunci: A. Membuka usaha berskala mikro dengan pinjaman modal bantuan pemerintah.',
  },
  {
    uid: 'xi-10',
    track: 'xi_soshum',
    pdfNumber: 10,
    type: 'pg_kompleks',
    selectCount: 3,
    topic: 'Ketenagakerjaan (PG Kompleks)',
    stimulus: STIMULUS_XI_PENDUDUK_10,
    prompt: 'Pernyataan yang sesuai dengan Teks dan Tabel serta konsep ketenagakerjaan adalah … . (Pilih TIGA jawaban yang benar)',
    options: [
      { id: 'A', text: 'Jumlah angkatan kerja Indonesia meningkat seiring bertambahnya jumlah penduduk.' },
      { id: 'B', text: 'Angkatan kerja bertambah sekitar 15,8 juta jiwa dari tahun 2020 ke tahun 2025.' },
      { id: 'C', text: 'Lapangan kerja umumnya tumbuh lebih cepat daripada penduduk sehingga pengangguran selalu menurun.' },
      { id: 'D', text: 'Penduduk usia kerja yang bersekolah atau mengurus rumah tangga termasuk bukan angkatan kerja.' },
      { id: 'E', text: 'Penduduk usia kerja di Indonesia adalah mereka yang berusia 0–14 tahun.' },
    ],
    correctOptionIds: ['A', 'B', 'D'],
    rubricNote: 'Kunci: A, B, D. (154 − 138,2 = 15,8 juta; usia kerja di Indonesia adalah 15 tahun ke atas).',
  },
  {
    uid: 'xi-11',
    track: 'xi_soshum',
    pdfNumber: 11,
    type: 'pg_kompleks',
    selectCount: 2,
    topic: 'Struktur Pekerja (PG Kompleks)',
    stimulus: STIMULUS_XI_STRUKTUR_11,
    prompt: 'Pernyataan yang sesuai dengan Teks dan Tabel adalah … . (Pilih DUA jawaban yang benar)',
    options: [
      { id: 'A', text: 'Pekerja informal lebih banyak daripada pekerja formal.' },
      { id: 'B', text: 'Jumlah pekerja formal dan informal lebih besar daripada jumlah angkatan kerja (154 juta jiwa).' },
      { id: 'C', text: 'Industri manufaktur menyerap tenaga kerja lebih banyak daripada sektor pertanian.' },
      { id: 'D', text: 'Penyerapan tenaga kerja sudah sejalan dengan transformasi ekonomi yang sedang berlangsung.' },
      { id: 'E', text: 'Sektor formal dan modern menyerap sedikit tenaga kerja meskipun kontribusinya besar terhadap PDB.' },
    ],
    correctOptionIds: ['A', 'E'],
    rubricNote: 'Kunci: A, E. Pekerja informal 57,80% (84,70 juta) > formal 42,20% (61,84 juta), dan sektor formal/modern masih menyerap sedikit tenaga kerja.',
  },
  {
    uid: 'xi-12',
    track: 'xi_soshum',
    pdfNumber: 12,
    type: 'pg_kompleks',
    selectCount: 3,
    topic: 'Jenis Pengangguran & Solusi (PG Kompleks)',
    stimulus: {
      title: 'Masalah Pengangguran di Kabupaten Sejahtera',
      paragraphs: [
        'Pemerintah Kabupaten Sejahtera menghadapi empat masalah: (1) resesi menurunkan daya beli masyarakat sehingga banyak perusahaan mengurangi pekerja; (2) pabrik tekstil mengganti banyak pekerja dengan mesin; (3) lulusan baru kesulitan memperoleh informasi lowongan kerja yang sesuai; dan (4) petani tidak memiliki pekerjaan setelah panen hingga musim tanam berikutnya.',
      ],
    },
    prompt: 'Pasangan jenis pengangguran dan solusi yang tepat untuk masalah di Kabupaten Sejahtera adalah … . (Pilih TIGA jawaban yang benar)',
    options: [
      { id: 'A', text: 'Siklis – meningkatkan daya beli masyarakat dan membuka proyek padat karya seperti pembangunan jalan dan irigasi.' },
      { id: 'B', text: 'Struktural – menyelenggarakan pendidikan dan pelatihan sebagai persiapan berkarir pada pekerjaan yang baru.' },
      { id: 'C', text: 'Friksional – menyediakan informasi lengkap tentang permintaan dan penawaran tenaga kerja.' },
      { id: 'D', text: 'Musiman – menghentikan seluruh kegiatan pertanian dan menutup lahan.' },
      { id: 'E', text: 'Terselubung – menambah jumlah karyawan agar produktivitas meningkat.' },
    ],
    correctOptionIds: ['A', 'B', 'C'],
    rubricNote: 'Kunci: A, B, C.',
  },
  {
    uid: 'xi-13',
    track: 'xi_soshum',
    pdfNumber: 13,
    type: 'pg_kompleks',
    selectCount: 4,
    topic: 'Pembangunan Ekonomi (PG Kompleks)',
    stimulus: {
      title: 'Rencana Pembangunan Negara Beta',
      paragraphs: [
        'Pemerintah Negara Beta menyusun rencana pembangunan ekonomi jangka panjang. Tim perencana diminta mengidentifikasi faktor-faktor yang memengaruhi keberhasilan pembangunan ekonomi sebelum menetapkan program prioritas.',
      ],
    },
    prompt: 'Factors influencing economic development that the planning team must consider include … . (Pilih EMPAT jawaban yang benar)',
    options: [
      { id: 'A', text: 'Human resources' },
      { id: 'B', text: 'Natural resources' },
      { id: 'C', text: 'Community culture' },
      { id: 'D', text: 'Number of national holidays' },
      { id: 'E', text: 'Science and technology' },
    ],
    correctOptionIds: ['A', 'B', 'C', 'E'],
    rubricNote: 'Kunci: A, B, C, E.',
  },
  {
    uid: 'xi-14',
    track: 'xi_soshum',
    pdfNumber: 14,
    type: 'pg_kompleks',
    selectCount: 4,
    topic: 'Kesenjangan Global (PG Kompleks)',
    stimulus: {
      title: 'Ketika 1% Menguasai Hampir Separuh Kekayaan Dunia',
      paragraphs: [
        'Dalam sebuah forum diskusi daring, Amara membagikan laporan global yang menyatakan bahwa segelintir orang terkaya di dunia menguasai hampir separuh kekayaan global, sementara separuh penduduk dunia dengan penghasilan terendah hanya memiliki sebagian kecil kekayaan. Amara menjelaskan bahwa fenomena ini terjadi karena kombinasi banyak faktor: warisan kekayaan antargenerasi, akses modal dan teknologi yang tidak merata, sistem perpajakan yang berbeda antarnegara, hingga globalisasi yang tidak selalu memberi manfaat setara bagi semua pihak.',
      ],
    },
    graph: { kind: 'inequality_xi14' },
    prompt: 'Berdasarkan Teks dan Gambar di atas, pernyataan yang benar adalah … . (Pilih EMPAT jawaban yang benar)',
    options: [
      { id: 'A', text: 'Warisan kekayaan antargenerasi merupakan salah satu penyebab kesenjangan global.' },
      { id: 'B', text: 'Akses modal dan teknologi yang tidak merata memperlebar kesenjangan global.' },
      { id: 'C', text: 'Perbedaan sistem perpajakan antarnegara ikut memengaruhi kesenjangan global.' },
      { id: 'D', text: 'Globalisasi selalu memberi manfaat yang setara bagi semua pihak.' },
      { id: 'E', text: 'Kelompok 1% terkaya menguasai proporsi kekayaan jauh lebih besar daripada 50% penduduk berpenghasilan terendah.' },
    ],
    correctOptionIds: ['A', 'B', 'C', 'E'],
    rubricNote: 'Kunci: A, B, C, E.',
  },
  {
    uid: 'xi-15',
    track: 'xi_soshum',
    pdfNumber: 15,
    type: 'pg_kompleks',
    selectCount: 2,
    topic: 'Pendapatan Nasional (PG Kompleks)',
    prompt:
      'Pendekatan pendapatan adalah metode perhitungan pendapatan nasional dengan cara menjumlahkan semua balas jasa yang diterima oleh pemilik faktor-faktor produksi. Komponen-komponen yang diperhitungkan dalam metode tersebut adalah … . (Pilih DUA jawaban yang benar)',
    options: [
      { id: 'A', text: 'Penanaman modal atau investasi' },
      { id: 'B', text: 'Pendapatan berupa upah atau gaji' },
      { id: 'C', text: 'Pendapatan dari usaha penyewa' },
      { id: 'D', text: 'Belanja yang dilakukan oleh pemerintah' },
      { id: 'E', text: 'Pengeluaran yang dilakukan oleh masyarakat' },
    ],
    correctOptionIds: ['B', 'C'],
    rubricNote: 'Kunci: B, C (upah/gaji dan sewa termasuk balas jasa faktor produksi).',
  },
  {
    uid: 'xi-16',
    track: 'xi_soshum',
    pdfNumber: 16,
    type: 'pg_kompleks',
    selectCount: 3,
    topic: 'Konsep Angkatan Kerja (PG Kompleks)',
    prompt:
      'Angkatan kerja adalah kelompok penduduk yang berusia produktif, aktif secara ekonomi dengan cara bekerja atau sedang mencari pekerjaan. Angkatan kerja mencerminkan sumber daya manusia yang siap berkontribusi dalam kegiatan ekonomi untuk menghasilkan barang dan jasa. Kelompok penduduk yang dikategorikan sebagai angkatan kerja adalah … . (Pilih TIGA jawaban yang benar)',
    options: [
      { id: 'A', text: 'Dewi seorang lulusan SMA dan mendaftarkan pekerjaan di sebuah perusahaan' },
      { id: 'B', text: 'Rafa adalah mahasiswa yang bekerja paruh waktu di sebuah kafe setiap akhir pekan' },
      { id: 'C', text: 'Ibu rumah tangga yang mengurus keluarga tanpa digaji dan tidak mencari pekerjaan' },
      { id: 'D', text: 'Seorang guru sekolah menengah yang mengajar sejak pukul 07.00 hingga 15.00 WIB' },
      { id: 'E', text: 'Kelompok usia produktif hanya terdiri atas orang yang sudah memiliki pekerjaan tetap' },
    ],
    correctOptionIds: ['A', 'B', 'D'],
    rubricNote: 'Kunci: A, B, D. Pencari kerja (Dewi), pekerja paruh waktu (Rafa), dan pekerja penuh (guru) termasuk angkatan kerja; ibu rumah tangga yang tidak bekerja/mencari kerja adalah bukan angkatan kerja.',
  },
  {
    uid: 'xi-17',
    track: 'xi_soshum',
    pdfNumber: 17,
    type: 'pg_kompleks',
    selectCount: 3,
    topic: 'Masalah Ketenagakerjaan (PG Kompleks)',
    prompt:
      'Penyebaran angkatan kerja di Indonesia tidak merata karena konsentrasi penduduk dan peluang kerja yang lebih banyak terdapat di Pulau Jawa dibandingkan dengan daerah lain. Hal ini menyebabkan banyak tenaga kerja yang terkonsentrasi di Jawa, sementara daerah-daerah lain, khususnya di Indonesia bagian timur, mengalami kekurangan tenaga kerja. Beberapa permasalahan yang dapat terjadi berkaitan dengan kondisi tersebut adalah … . (Pilih TIGA jawaban yang benar)',
    options: [
      { id: 'A', text: 'Persaingan kerja yang ketat di daerah dengan konsentrasi pekerja tinggi' },
      { id: 'B', text: 'Kesulitan pengusaha di daerah terpencil mendapatkan tenaga kerja yang terampil' },
      { id: 'C', text: 'Menurunnya angka partisipasi tenaga kerja di wilayah yang menjadi pusat industri' },
      { id: 'D', text: 'Peningkatan investasi asing di daerah asal karena upah tenaga kerja yang sangat rendah' },
      { id: 'E', text: 'Rendahnya mutu dan kualitas sumber daya manusia di daerah yang kekurangan tenaga kerja' },
    ],
    correctOptionIds: ['A', 'B', 'E'],
    rubricNote: 'Kunci: A, B, E.',
  },
  {
    uid: 'xi-18',
    track: 'xi_soshum',
    pdfNumber: 18,
    type: 'benar_salah',
    selectCount: 1,
    topic: 'Persebaran Tenaga Kerja (Benar/Salah)',
    stimulus: STIMULUS_XI_PERSEBARAN_18,
    prompt: 'Terkonsentrasinya angkatan kerja di Pulau Jawa menunjukkan adanya ketimpangan regional dalam distribusi tenaga kerja.',
    options: [
      { id: 'A', text: 'Benar' },
      { id: 'B', text: 'Salah' },
    ],
    correctOptionIds: ['A'],
    rubricNote: 'Kunci: Benar. 59% angkatan kerja terkonsentrasi di Pulau Jawa yang luasnya hanya 6,7%.',
  },
  {
    uid: 'xi-19',
    track: 'xi_soshum',
    pdfNumber: 19,
    type: 'benar_salah',
    selectCount: 1,
    topic: 'Setengah Menganggur (Benar/Salah)',
    stimulus: STIMULUS_XI_PERSEBARAN_18,
    prompt: 'Seorang pengemudi ojek daring bekerja 20 jam per minggu dan masih ingin menambah jam kerjanya. Ia termasuk setengah menganggur (underemployment) karena bekerja kurang dari 35 jam per minggu.',
    options: [
      { id: 'A', text: 'Benar' },
      { id: 'B', text: 'Salah' },
    ],
    correctOptionIds: ['A'],
    rubricNote: 'Kunci: Benar. Pekerja dengan jam kerja < 35 jam/minggu dan masih mencari/mau menambah pekerjaan disebut setengah menganggur.',
  },
  {
    uid: 'xi-20',
    track: 'xi_soshum',
    pdfNumber: 20,
    type: 'benar_salah',
    selectCount: 1,
    topic: 'Tingkat Pengangguran Terbuka (Benar/Salah)',
    stimulus: STIMULUS_XI_PERSEBARAN_18,
    prompt:
      'Angkatan kerja Kota Makmur berjumlah 2.000.000 orang, dengan 120.000 orang di antaranya penganggur terbuka. Dengan rumus TPT = \\frac{Penganggur\\ terbuka}{Angkatan\\ kerja} \\times 100%, tingkat pengangguran terbuka Kota Makmur adalah 6%.',
    options: [
      { id: 'A', text: 'Benar' },
      { id: 'B', text: 'Salah' },
    ],
    correctOptionIds: ['A'],
    rubricNote: 'Kunci: Benar. (120.000 / 2.000.000) × 100% = 6%.',
  },
  {
    uid: 'xi-21',
    track: 'xi_soshum',
    pdfNumber: 21,
    type: 'benar_salah',
    selectCount: 1,
    topic: 'Perencanaan Pembangunan / SPPN (Benar/Salah)',
    prompt:
      'One module states that economic development planning in Indonesia is part of the National Development Planning System (SPPN), which is governed by UU No. 25 Tahun 2005.',
    options: [
      { id: 'A', text: 'Benar' },
      { id: 'B', text: 'Salah' },
    ],
    correctOptionIds: ['B'],
    rubricNote: 'Kunci: Salah. Sistem Perencanaan Pembangunan Nasional (SPPN) diatur dalam UU No. 25 Tahun 2004, bukan tahun 2005.',
  },
  {
    uid: 'xi-22',
    track: 'xi_soshum',
    pdfNumber: 22,
    type: 'benar_salah',
    selectCount: 1,
    topic: 'Pertumbuhan vs Pembangunan Ekonomi (Benar/Salah)',
    prompt:
      'The GNP of Country X rises every year, but its economic structure remains traditional and the welfare of its people does not improve. Therefore, Country X is experiencing economic development.',
    options: [
      { id: 'A', text: 'Benar' },
      { id: 'B', text: 'Salah' },
    ],
    correctOptionIds: ['B'],
    rubricNote: 'Kunci: Salah. Kenaikan GNP tanpa perubahan struktur ekonomi dan peningkatan kesejahteraan hanyalah pertumbuhan ekonomi (economic growth), bukan pembangunan ekonomi.',
  },
  {
    uid: 'xi-23',
    track: 'xi_soshum',
    pdfNumber: 23,
    type: 'benar_salah',
    selectCount: 1,
    topic: 'Jenis Kemiskinan (Benar/Salah)',
    prompt:
      'Kemiskinan yang disebabkan oleh struktur sosial ekonomi yang tidak adil disebut kemiskinan struktural, sedangkan kemiskinan yang disebabkan oleh sikap malas dan rendahnya etos kerja disebut kemiskinan kultural.',
    options: [
      { id: 'A', text: 'Benar' },
      { id: 'B', text: 'Salah' },
    ],
    correctOptionIds: ['A'],
    rubricNote: 'Kunci: Benar. Kemiskinan struktural bersumber dari ketimpangan struktur sosial-ekonomi, sedangkan kultural dari faktor sikap/etos kerja.',
  },
  {
    uid: 'xi-24',
    track: 'xi_soshum',
    pdfNumber: 24,
    type: 'benar_salah',
    selectCount: 1,
    topic: 'Cyclical Unemployment (Benar/Salah)',
    prompt:
      'Unemployment that occurs because of a decline in overall economic activity, such as during a recession, is called cyclical unemployment.',
    options: [
      { id: 'A', text: 'Benar' },
      { id: 'B', text: 'Salah' },
    ],
    correctOptionIds: ['A'],
    rubricNote: 'Kunci: Benar. Pengangguran siklis terjadi akibat penurunan aktivitas ekonomi/resesi.',
  },
  {
    uid: 'xi-25',
    track: 'xi_soshum',
    pdfNumber: 25,
    type: 'benar_salah',
    selectCount: 1,
    topic: 'Expenditure Approach (Benar/Salah)',
    prompt:
      'Below, Y = C + G + I + (X - M) is the formula for calculating national income using the expenditure approach.',
    options: [
      { id: 'A', text: 'Benar' },
      { id: 'B', text: 'Salah' },
    ],
    correctOptionIds: ['A'],
    rubricNote: 'Kunci: Benar. Pendekatan pengeluaran menjumlahkan konsumsi (C), investasi (I), belanja pemerintah (G), dan ekspor neto (X − M).',
  },
  {
    uid: 'xi-26',
    track: 'xi_soshum',
    pdfNumber: 26,
    type: 'isian_singkat',
    selectCount: 1,
    topic: 'Isian Singkat #1 — TPAK',
    stimulus: STIMULUS_XI_ISIAN_26_28,
    prompt: 'Berapakah nilai Tingkat Partisipasi Angkatan Kerja (TPAK) daerah B … .',
    options: [],
    correctOptionIds: ['80'],
    acceptedAnswers: ['80', '80%'],
    unitHint: 'Angka dalam persen (tulis angka saja, misal: 80)',
    rubricNote: 'Kunci Rubrik: 80. TPAK = (Angkatan kerja / Penduduk usia kerja) × 100% = (1.200 / 1.500) × 100% = 80%.',
  },
  {
    uid: 'xi-27',
    track: 'xi_soshum',
    pdfNumber: 27,
    type: 'isian_singkat',
    selectCount: 1,
    topic: 'Isian Singkat #2 — TPT',
    stimulus: STIMULUS_XI_ISIAN_26_28,
    prompt: 'Berapakah nilai Tingkat Pengangguran Terbuka (TPT) daerah B … .',
    options: [],
    correctOptionIds: ['5'],
    acceptedAnswers: ['5', '5%'],
    unitHint: 'Angka dalam persen (tulis angka saja, misal: 5)',
    rubricNote: 'Kunci Rubrik: 5. TPT = (Pengangguran terbuka / Angkatan kerja) × 100% = (60 / 1.200) × 100% = 5%.',
  },
  {
    uid: 'xi-28',
    track: 'xi_soshum',
    pdfNumber: 28,
    type: 'isian_singkat',
    selectCount: 1,
    topic: 'Isian Singkat #3 — Bukan Angkatan Kerja',
    stimulus: STIMULUS_XI_ISIAN_26_28,
    prompt:
      'Jika jumlah penduduk usia kerja meningkat menjadi 200.000 jiwa dan TPAK dipertahankan 80%. Berapakah jumlah penduduk yang tergolong Bukan Angkatan Kerja … .',
    options: [],
    correctOptionIds: ['400'],
    acceptedAnswers: ['400', '40000', '40.000'],
    unitHint: 'Satu angka (sesuai kunci rubrik: 400; atau hitungan langsung 40.000)',
    rubricNote: 'Kunci Rubrik PDF: 400 (dalam ribuan, dari basis 2.000 ribuan × 20% = 400 ribuan; sistem juga menerima 40000 / 40.000 jika dihitung langsung dari 200.000 jiwa × 20%).',
  },
  {
    uid: 'xi-29',
    track: 'xi_soshum',
    pdfNumber: 29,
    type: 'isian_singkat',
    selectCount: 1,
    topic: 'Isian Singkat #4 — Jenis Pengangguran',
    stimulus: STIMULUS_XI_ISIAN_KATA,
    prompt:
      'Seorang lulusan D3 keperawatan bekerja sebagai sekretaris di sebuah perusahaan. Ia tidak dapat menjalankan fungsi kesekretariatan dengan baik karena pekerjaannya tidak sesuai dengan bakat dan kemampuannya. Kondisi ini disebut pengangguran … .',
    options: [],
    correctOptionIds: ['terselubung'],
    acceptedAnswers: ['terselubung'],
    unitHint: 'Satu kata huruf kecil',
    rubricNote: 'Kunci Rubrik: terselubung (pekerja yang bekerja tidak sesuai keahlian/produktivitas tidak optimal).',
  },
  {
    uid: 'xi-30',
    track: 'xi_soshum',
    pdfNumber: 30,
    type: 'isian_singkat',
    selectCount: 1,
    topic: 'Isian Singkat #5 — Jenis Kemiskinan',
    stimulus: STIMULUS_XI_ISIAN_KATA,
    prompt:
      'Pendapatan Pak Dodi sebenarnya sudah berada di atas garis kemiskinan, tetapi jauh lebih rendah dibandingkan tetangga di sekitarnya sehingga muncul kesenjangan. Kondisi ini disebut kemiskinan … .',
    options: [],
    correctOptionIds: ['relatif'],
    acceptedAnswers: ['relatif'],
    unitHint: 'Satu kata huruf kecil',
    rubricNote: 'Kunci Rubrik: relatif (kemiskinan yang diukur berdasarkan perbandingan ketimpangan dengan lingkungan sekitar).',
  },

  // Kelas X Ekonomi
  {
    uid: 'x-1',
    track: 'x_ekonomi',
    pdfNumber: 1,
    type: 'pg',
    selectCount: 1,
    topic: 'Biaya Peluang (Opportunity Cost)',
    stimulus: STIMULUS_X_DESA_MAKMUR_1_2,
    prompt:
      'Jika Kepala Desa Makmur memutuskan untuk membangun Jalan Baru sebesar Rp 300 juta dan Balai Desa sebesar Rp 200 Juta, manakah yang menjadi Biaya Peluangnya … .',
    options: [
      { id: 'A', text: 'Biaya pembangunan Balai Desa' },
      { id: 'B', text: 'Total dana yang dihabiskan Rp 500 juta' },
      { id: 'C', text: 'Peluang membangun Jalan Baru' },
      { id: 'D', text: 'Peluang meningkatkan hasil panen melalui Perluasan Irigasi' },
      { id: 'E', text: 'Semua salah' },
    ],
    correctOptionIds: ['D'],
    rubricNote: 'Kunci: D. Biaya peluang adalah alternatif terbaik yang dikorbankan (Perluasan Irigasi).',
  },
  {
    uid: 'x-2',
    track: 'x_ekonomi',
    pdfNumber: 2,
    type: 'pg',
    selectCount: 1,
    topic: 'Kelangkaan Sumber Daya',
    stimulus: STIMULUS_X_DESA_MAKMUR_1_2,
    prompt: 'Dalam kasus Desa Makmur, faktor yang berperan sebagai alat pemuas kebutuhan yang terbatas adalah … .',
    options: [
      { id: 'A', text: 'Hasil pertanian desa' },
      { id: 'B', text: 'Kebutuhan warga desa' },
      { id: 'C', text: 'Dana desa (Rp 500 juta)' },
      { id: 'D', text: 'Tenaga kerja yang tersedia' },
      { id: 'E', text: 'Pembangunan jalan raya' },
    ],
    correctOptionIds: ['C'],
    rubricNote: 'Kunci: C (Dana desa sebesar Rp 500 juta).',
  },
  {
    uid: 'x-3',
    track: 'x_ekonomi',
    pdfNumber: 3,
    type: 'pg',
    selectCount: 1,
    topic: 'Masalah Pokok Ekonomi',
    prompt:
      'Masalah pokok ekonomi klasik mencakup apa yang harus diproduksi, bagaimana cara memproduksi dan untuk siapa barang tersebut diproduksi. Dalam konteks perubahan iklim, perusahaan manufaktur harus mempertimbangkan dampak lingkungannya saat menentukan cara produksi. Jika sebuah perusahaan memutuskan untuk beralih menggunakan energi terbarukan yang lebih mahal, tetapi ramah lingkungan dalam proses produksinya, dampak apa yang kemungkinan besar akan terjadi pada jangka panjang terhadap perusahaan dan konsumen … .',
    options: [
      { id: 'A', text: 'Peningkatan kesadaran konsumen terhadap produk ramah lingkungan dan loyalitas merek' },
      { id: 'B', text: 'Pengurangan jumlah tenaga kerja karena otomatisasi proses produksi' },
      { id: 'C', text: 'Peningkatan harga produk dan berkurangnya daya beli konsumen' },
      { id: 'D', text: 'Penurunan biaya produksi dan peningkatan laba perusahaan' },
      { id: 'E', text: 'Penurunan kualitas produk karena bahan baku alternatif' },
    ],
    correctOptionIds: ['A'],
    rubricNote: 'Kunci: A. Pada jangka panjang, komitmen produksi ramah lingkungan meningkatkan kesadaran konsumen dan loyalitas merek.',
  },
  {
    uid: 'x-4',
    track: 'x_ekonomi',
    pdfNumber: 4,
    type: 'pg',
    selectCount: 1,
    topic: 'Circular Flow Diagram',
    prompt:
      "A diagram used to illustrate the relationships between economic actors, while also explaining the roles of economic actors in a country's economy, is called a … .",
    options: [
      { id: 'A', text: 'Indifference curve' },
      { id: 'B', text: 'Cash flow diagram' },
      { id: 'C', text: 'Circular flow diagram' },
      { id: 'D', text: 'Supply and demand curve' },
      { id: 'E', text: 'Supply and demand equilibrium' },
    ],
    correctOptionIds: ['C'],
    rubricNote: 'Kunci: C (Circular flow diagram).',
  },
  {
    uid: 'x-5',
    track: 'x_ekonomi',
    pdfNumber: 5,
    type: 'pg',
    selectCount: 1,
    topic: 'Fungsi Penawaran (Supply Function)',
    prompt:
      'At a price of Rp 20, the quantity of goods offered is 50 units, and when the price of goods is Rp 40, the quantity of goods offered is 90 units. The supply function is … .',
    options: [
      { id: 'A', text: 'P = -Q + 5' },
      { id: 'B', text: 'P = -0.5 Q - 5' },
      { id: 'C', text: 'P = -0.5 Q + 5' },
      { id: 'D', text: 'P = 0.5 Q - 5' },
      { id: 'E', text: 'P = 0.5 Q + 5' },
    ],
    correctOptionIds: ['D'],
    rubricNote: 'Kunci: D. (P − 20)/(40 − 20) = (Q − 50)/(90 − 50) ⇒ (P − 20)/20 = (Q − 50)/40 ⇒ 2P − 40 = Q − 50 ⇒ P = 0.5Q − 5.',
  },
  {
    uid: 'x-6',
    track: 'x_ekonomi',
    pdfNumber: 6,
    type: 'pg',
    selectCount: 1,
    topic: 'Keseimbangan Pasar (Market Equilibrium)',
    prompt:
      'If the demand function for a good is P = -\\frac{1}{2} Q + 15 and the supply function is P = \\frac{1}{2} Q - 5, determine the quantity and price at market equilibrium:\n1. the quantity of goods at market equilibrium is 20\n2. the quantity of goods at market equilibrium is 10\n3. the price of goods at market equilibrium is 5\n4. the price of goods at market equilibrium is 20\n\nWhich is the correct statement below?',
    options: [
      { id: 'A', text: '(1) and (3)' },
      { id: 'B', text: '(1) and (4)' },
      { id: 'C', text: '(2) and (3)' },
      { id: 'D', text: '(2) and (4)' },
      { id: 'E', text: '(3) and (1)' },
    ],
    correctOptionIds: ['A'],
    rubricNote: 'Kunci Rubrik: A. −0,5Q + 15 = 0,5Q − 5 ⇒ Q = 20 dan P = 0,5(20) − 5 = 5, sehingga pernyataan (1) dan (3) benar.',
  },
  {
    uid: 'x-7',
    track: 'x_ekonomi',
    pdfNumber: 7,
    type: 'pg',
    selectCount: 1,
    topic: 'Sejarah Pemikiran Ekonomi (Mazhab Neo-Klasik)',
    prompt:
      'Sejarah perkembangan pemikiran ekonomi mengalami pergeseran paradigma dari mazhab Klasik menuju mazhab Neo-Klasik pada akhir abad ke-19. Mazhab Klasik yang dipelopori oleh tokoh-tokoh awal berfokus pada teori nilai tenaga kerja dan penawaran barang. Sementara itu, mazhab Neo-Klasik lahir melalui revolusi marjinal yang menekankan analisis kepuasan marjinal dan keseimbangan pasar mikro. Tiga tokoh utama yang secara independen mempelopori pendekatan marjinal dalam mazhab Neo-Klasik ini berasal dari Inggris, Austria, dan Prancis. Perkembangan sejarah pemikiran ekonomi dikelompokkan berdasarkan mazhab atau aliran antara lain mazhab klasik dan neo klasik. Tokoh utama pelopor mazhab Neo-Klasik adalah … .',
    options: [
      { id: 'A', text: 'Frederich List' },
      { id: 'B', text: 'David Ricardo' },
      { id: 'C', text: 'William Staley Jevons' },
      { id: 'D', text: 'Karl Manger' },
      { id: 'E', text: 'Leon Wairas' },
    ],
    correctOptionIds: ['C'],
    rubricNote: 'Kunci Rubrik: C (William Stanley Jevons, pelopor revolusi marjinal mazhab Neo-Klasik di Inggris).',
  },
  {
    uid: 'x-8',
    track: 'x_ekonomi',
    pdfNumber: 8,
    type: 'pg',
    selectCount: 1,
    topic: 'Kegiatan Ekonomi Klasik',
    prompt:
      'Pandangan ekonomi klasik menekankan bahwa kelangsungan hidup suatu masyarakat sangat bergantung pada pemenuhan kebutuhan dasar melalui tiga pilar kegiatan ekonomi utama. Pemikir klasik berargumen bahwa fokus utama perekonomian adalah memastikan barang dan jasa diciptakan, disalurkan hingga sampai ke tangan pemakai, dan akhirnya dimanfaatkan untuk memenuhi kebutuhan hidup sehari-hari.\n\nThe main issue in classical economics focuses on the most fundamental economic activities that must be carried out by society in order to survive, namely … .',
    options: [
      { id: 'A', text: 'What' },
      { id: 'B', text: 'Productions' },
      { id: 'C', text: 'For Whom' },
      { id: 'D', text: 'Consumption' },
      { id: 'E', text: 'Distribution' },
    ],
    correctOptionIds: ['B'],
    rubricNote: 'Kunci Rubrik: B (Productions).',
  },
  {
    uid: 'x-9',
    track: 'x_ekonomi',
    pdfNumber: 9,
    type: 'pg',
    selectCount: 1,
    topic: 'Faktor Penentu Permintaan',
    prompt:
      'Di sebuah pusat perbelanjaan, volume penjualan barang konsumsi mengalami perubahan setiap periodenya. Manajer pemasaran mencatat bahwa jumlah barang yang ingin dibeli oleh konsumen tidak hanya dipengaruhi oleh tingkat harga barang itu sendiri. Besarnya pendapatan bulanan masyarakat dan perubahan tren atau minat konsumen sangat menentukan daya beli. Selain itu, naik turunnya harga barang substitusi maupun komplementer turut mempengaruhi keputusan konsumen dalam membeli produk tersebut. Permintaan adalah sejumlah barang dan atau jasa yang dibutuhkan atau diinginkan pada tingkat harga tertentu dan pada waktu tertentu. Permintaan dipengaruhi oleh … .',
    options: [
      { id: 'A', text: 'Pendapatan' },
      { id: 'B', text: 'Teknologi' },
      { id: 'C', text: 'Biaya produksi' },
      { id: 'D', text: 'Harga barang itu sendiri' },
      { id: 'E', text: 'Ekspektasi produsen' },
    ],
    correctOptionIds: ['A'],
    rubricNote: 'Kunci Rubrik: A (Pendapatan).',
  },
  {
    uid: 'x-10',
    track: 'x_ekonomi',
    pdfNumber: 10,
    type: 'pg_kompleks',
    selectCount: 3,
    topic: 'Prinsip Ekonomi Produksi (PG Kompleks)',
    prompt:
      'Sebuah usaha kecil memiliki modal terbatas untuk memproduksi beberapa jenis makanan ringan. Pemilik usaha harus menentukan cara penggunaan bahan baku dan tenaga kerja agar memperoleh keuntungan yang optimal. Apa keputusan yang mencerminkan penerapan prinsip ekonomi dalam kegiatan produksi … . (Pilih TIGA jawaban yang benar)',
    options: [
      { id: 'A', text: 'Memilih bahan baku berkualitas dengan harga terjangkau agar biaya produksi tetap efisien.' },
      { id: 'B', text: 'Meningkatkan jumlah produksi secara bertahap agar usaha dapat berkembang lebih cepat.' },
      { id: 'C', text: 'Mengatur penggunaan tenaga kerja secara efektif agar proses produksi berjalan lebih optimal.' },
      { id: 'D', text: 'Menambah variasi produk baru untuk menarik konsumen tanpa melakukan analisis biaya produksi.' },
      { id: 'E', text: 'Menentukan jumlah produksi yang sesuai dengan permintaan pasar agar barang tidak terbuang.' },
    ],
    correctOptionIds: ['A', 'C', 'E'],
    rubricNote: 'Kunci: A, C, E.',
  },
  {
    uid: 'x-11',
    track: 'x_ekonomi',
    pdfNumber: 11,
    type: 'pg_kompleks',
    selectCount: 3,
    topic: 'Dampak Kelangkaan (PG Kompleks)',
    prompt:
      'Jagung sebagai bahan baku pakan ternak mengalami kelangkaan sehingga mempengaruhi produksi pakan ternak. Kelangkaan jagung juga berpengaruh pada harga pokok produksi hingga harga jual kepada konsumen. Berdasarkan ilustrasi tersebut, apa akibat kelangkaan … . (Pilih TIGA jawaban yang benar)',
    options: [
      { id: 'A', text: 'Harga jual ayam di pasar cenderung meningkat akibat naiknya biaya produksi.' },
      { id: 'B', text: 'Seluruh peternak ayam memperoleh keuntungan besar akibat kelangkaan jagung.' },
      { id: 'C', text: 'Biaya produksi peternak ayam menurun karena pasokan pakan menjadi lebih banyak.' },
      { id: 'D', text: 'Jumlah produksi ayam dari peternak berpotensi menurun karena biaya pakan meningkat.' },
      { id: 'E', text: 'Biaya produksi peternak ayam meningkat karena harga pakan ternak menjadi lebih mahal.' },
    ],
    correctOptionIds: ['A', 'D', 'E'],
    rubricNote: 'Kunci: A, D, E.',
  },
  {
    uid: 'x-12',
    track: 'x_ekonomi',
    pdfNumber: 12,
    type: 'pg_kompleks',
    selectCount: 3,
    topic: 'Pasar Monopoli / Dampak bagi Konsumen (PG Kompleks)',
    prompt:
      'Di kompleks Perumahan Taman Anggrek hanya terdapat satu toko bangunan yang menyediakan kebutuhan warga sekitar. Pemilik toko menetapkan harga barang sesuai keinginannya tanpa memperhatikan kualitas barang dan pelayanan. Apa dampak negatif kondisi tersebut bagi konsumen … . (Pilih TIGA jawaban yang benar)',
    options: [
      { id: 'A', text: 'Konsumen memperoleh banyak pilihan produk karena persaingan usaha makin tinggi.' },
      { id: 'B', text: 'Konsumen dapat dengan mudah membandingkan harga barang dengan toko lain di sekitar.' },
      { id: 'C', text: 'Konsumen tidak memiliki kebebasan memilih toko lain yang menawarkan harga lebih murah.' },
      { id: 'D', text: 'Konsumen harus membeli barang dengan harga lebih tinggi karena tidak memiliki pilihan lain.' },
      { id: 'E', text: 'Konsumen berpotensi memperoleh barang berkualitas rendah dan pelayanan kurang baik.' },
    ],
    correctOptionIds: ['C', 'D', 'E'],
    rubricNote: 'Kunci: C, D, E. Pada pasar monopoli lokal tanpa pesaing, konsumen kehilangan kebebasan memilih, terbebani harga tinggi, serta rentan mendapat kualitas dan layanan rendah.',
  },
  {
    uid: 'x-13',
    track: 'x_ekonomi',
    pdfNumber: 13,
    type: 'pg_kompleks',
    selectCount: 3,
    topic: 'Literasi Keuangan Sekolah (PG Kompleks)',
    prompt:
      'Sekelompok murid merancang program literasi keuangan sederhana di sekolah. Program tersebut bertujuan membantu murid memahami cara mengelola uang saku secara lebih bijak. Apa program yang paling tepat untuk mendukung peningkatan literasi keuangan murid … . (Pilih TIGA jawaban yang benar)',
    options: [
      { id: 'A', text: 'Menyusun panduan sederhana tentang cara membuat anggaran keuangan bagi murid sekolah.' },
      { id: 'B', text: 'Mengadakan kegiatan bazar sekolah untuk memperkenalkan berbagai produk konsumsi murid.' },
      { id: 'C', text: 'Mengadakan kegiatan simulasi pengelolaan uang saku agar murid belajar mengambil keputusan.' },
      { id: 'D', text: 'Memuat kampanye pentingnya menabung sejak dini melalui media poster dan presentasi kelas.' },
      { id: 'E', text: 'Mengajak murid mengenal berbagai jenis produk keuangan yang ditawarkan lembaga keuangan.' },
    ],
    correctOptionIds: ['A', 'C', 'D'],
    rubricNote: 'Kunci: A, C, D. Panduan anggaran, simulasi pengelolaan uang saku, dan kampanye menabung langsung melatih pengelolaan uang saku murid.',
  },
  {
    uid: 'x-14',
    track: 'x_ekonomi',
    pdfNumber: 14,
    type: 'pg_kompleks',
    selectCount: 3,
    topic: 'Strategi Literasi Keuangan Pelajar (PG Kompleks)',
    prompt:
      'Negara berkomitmen untuk meningkatkan literasi keuangan di kalangan pelajar dengan menerapkan strategi yang efektif. Kondisi ini dilakukan untuk menanamkan pemahaman tentang pengelolaan keuangan sejak usia dini. Berdasarkan ilustrasi tersebut, apa langkah yang tepat untuk menanamkan pemahaman literasi keuangan pada pelajar … . (Pilih TIGA jawaban yang benar)',
    options: [
      { id: 'A', text: 'Menerapkan kurikulum sekolah yang memuat materi pengelolaan keuangan dalam kegiatan pembelajaran.' },
      { id: 'B', text: 'Menyediakan kegiatan praktik menabung di sekolah melalui kerja sama dengan lembaga keuangan.' },
      { id: 'C', text: 'Memperbanyak kegiatan promosi produk keuangan agar murid mengenal berbagai layanan perbankan.' },
      { id: 'D', text: 'Menyelenggarakan program edukasi pengelolaan uang saku bagi murid melalui kegiatan sekolah.' },
      { id: 'E', text: 'Memberikan bantuan dana pendidikan kepada murid agar kebutuhan belajar dapat terpenuhi.' },
    ],
    correctOptionIds: ['A', 'B', 'D'],
    rubricNote: 'Kunci: A, B, D. Kurikulum pengelolaan keuangan, praktik menabung, dan edukasi pengelolaan uang saku merupakan langkah langsung menanamkan literasi keuangan.',
  },
  {
    uid: 'x-15',
    track: 'x_ekonomi',
    pdfNumber: 15,
    type: 'pg_kompleks',
    selectCount: 3,
    topic: 'Dampak Impor Baju Bekas (PG Kompleks)',
    prompt:
      'Impor baju bekas ke Indonesia mengalami peningkatan signifikan dalam beberapa tahun terakhir. Pada 2021 jumlah impor baju bekas hanya sekitar 7 ton, kemudian meningkat menjadi 12 ton pada 2022 dan 2023. Akan tetapi, pada 2024 terjadi lonjakan hingga mencapai 3.600 ton. Sementara itu, hingga Agustus 2025 jumlah impor baju bekas yang masuk ke Indonesia mencapai sekitar 1.800 ton. Apa dampak peningkatan impor tersebut dari segi penawaran dan permintaan dalam negeri … . (Pilih TIGA jawaban yang benar)',
    options: [
      { id: 'A', text: 'Menurunnya kualitas produk dalam negeri' },
      { id: 'B', text: 'Menurunnya penawaran produk dalam negeri' },
      { id: 'C', text: 'Menurunnya permintaan konsumen dalam negeri' },
      { id: 'D', text: 'Menurunnya harga pakaian di pasar dalam negeri' },
      { id: 'E', text: 'Menurunnya jumlah pengangguran dan lapangan kerja' },
    ],
    correctOptionIds: ['B', 'C', 'D'],
    rubricNote: 'Kunci: B, C, D.',
  },
  {
    uid: 'x-16',
    track: 'x_ekonomi',
    pdfNumber: 16,
    type: 'pg_kompleks',
    selectCount: 2,
    topic: 'Analisis Data Penjualan (PG Kompleks)',
    prompt:
      'Penjualan sepeda motor domestik negara A pada Desember 2025 mencapai 534.379 unit. Perolehan ini naik 12,39% secara bulanan dibandingkan November 2025 dan naik 1,8% dibandingkan Desember 2024. Secara lebih terperinci, sepeda motor automatik masih mendominasi penjualan pada Desember 2025 dengan komposisi 89,64%. Sementara itu, underbone atau sepeda motor bebek berkontribusi sebesar 5,16%. Berdasarkan wacana tersebut, manakah kesimpulan yang tepat … . (Pilih DUA jawaban yang benar)',
    options: [
      { id: 'A', text: 'Pendapatan masyarakat meningkat pada Desember 2025' },
      { id: 'B', text: 'Promosi sepeda motor automatik sangat gencar di media sosial' },
      { id: 'C', text: 'Masyarakat lebih memilih membeli sepeda motor dengan harga termurah' },
      { id: 'D', text: 'Sepeda motor automatik lebih diminati oleh masyarakat dibandingkan jenis lainnya' },
      { id: 'E', text: 'Penjualan sepeda motor pada Desember 2025 meningkat dibandingkan bulan sebelumnya' },
    ],
    correctOptionIds: ['D', 'E'],
    rubricNote: 'Kunci: D, E.',
  },
  {
    uid: 'x-17',
    track: 'x_ekonomi',
    pdfNumber: 17,
    type: 'pg_kompleks',
    selectCount: 3,
    topic: 'Investasi Pasar Modal (PG Kompleks)',
    prompt:
      'Maya ingin berinvestasi di pasar modal. Dia memiliki dua pilihan investasi utama, yaitu saham dan obligasi. Maya tidak ingin mengambil risiko yang terlalu tinggi.\n1) Investasi dalam saham perusahaan teknologi terkemuka yang telah tumbuh pesat dalam beberapa tahun terakhir. Akan tetapi, berisiko karena fluktuasi pasar yang tinggi.\n2) Investasi dalam obligasi pemerintah dengan tingkat bunga tetap yang relatif rendah. Akan tetapi potensi pertumbuhannya tidak sebesar saham.\n\nPertimbangan yang paling relevan bagi Maya untuk memilih investasi yang sesuai dengan profilnya adalah … . (Pilih TIGA jawaban yang benar)',
    options: [
      { id: 'A', text: 'Tingkat risiko yang siap ditanggung sesuai profil investasinya' },
      { id: 'B', text: 'Saran teman atau influencer mengenai investasi yang sedang naik' },
      { id: 'C', text: 'Tren saham perusahaan populer yang banyak dibicarakan di media' },
      { id: 'D', text: 'Potensi imbal hasil atau keuntungan dari masing-masing jenis investasi' },
      { id: 'E', text: 'Jangka waktu investasi yang sesuai dengan kebutuhan keuangan' },
    ],
    correctOptionIds: ['A', 'D', 'E'],
    rubricNote: 'Kunci: A, D, E.',
  },
  {
    uid: 'x-18',
    track: 'x_ekonomi',
    pdfNumber: 18,
    type: 'benar_salah',
    selectCount: 1,
    topic: 'Sifat Kebutuhan Manusia (Benar/Salah)',
    stimulus: STIMULUS_X_KEBUTUHAN_18_21,
    prompt: 'Kebutuhan manusia tidak terbatas karena manusia memiliki sifat tidak pernah puas atas pemenuhan kebutuhan hidupnya.',
    options: [
      { id: 'A', text: 'Benar' },
      { id: 'B', text: 'Salah' },
    ],
    correctOptionIds: ['A'],
    rubricNote: 'Kunci: Benar. Sesuai teks, sifat manusia yang tidak pernah puas membuat kebutuhan terus berkembang dan tidak terbatas.',
  },
  {
    uid: 'x-19',
    track: 'x_ekonomi',
    pdfNumber: 19,
    type: 'benar_salah',
    selectCount: 1,
    topic: 'Faktor Usia & Kebutuhan (Benar/Salah)',
    stimulus: STIMULUS_X_KEBUTUHAN_18_21,
    prompt: 'Usia tidak memengaruhi kebutuhan sehingga anak-anak dan lansia pasti memerlukan jenis makanan yang sama.',
    options: [
      { id: 'A', text: 'Benar' },
      { id: 'B', text: 'Salah' },
    ],
    correctOptionIds: ['B'],
    rubricNote: 'Kunci: Salah. Usia memengaruhi jenis kebutuhan manusia, termasuk kebutuhan makanan anak-anak dan lansia yang berbeda.',
  },
  {
    uid: 'x-20',
    track: 'x_ekonomi',
    pdfNumber: 20,
    type: 'benar_salah',
    selectCount: 1,
    topic: 'Faktor Pendidikan & Konsumsi (Benar/Salah)',
    stimulus: STIMULUS_X_KEBUTUHAN_18_21,
    prompt: 'Orang yang lebih terdidik berpeluang memiliki pengetahuan yang lebih baik tentang barang dan jasa sehingga lebih baik dalam membuat keputusan konsumsi.',
    options: [
      { id: 'A', text: 'Benar' },
      { id: 'B', text: 'Salah' },
    ],
    correctOptionIds: ['A'],
    rubricNote: 'Kunci: Benar. Tingkat pendidikan memengaruhi wawasan terhadap barang/jasa dan kualitas keputusan konsumsi.',
  },
  {
    uid: 'x-21',
    track: 'x_ekonomi',
    pdfNumber: 21,
    type: 'benar_salah',
    selectCount: 1,
    topic: 'Kepadatan Penduduk & Harga (Benar/Salah)',
    stimulus: STIMULUS_X_KEBUTUHAN_18_21,
    prompt: 'Di daerah yang padat penduduk, persaingan memperoleh sumber daya dan barang menurun sehingga harga cenderung turun.',
    options: [
      { id: 'A', text: 'Benar' },
      { id: 'B', text: 'Salah' },
    ],
    correctOptionIds: ['B'],
    rubricNote: 'Kunci: Salah. Di daerah padat penduduk, permintaan dan persaingan memperoleh sumber daya justru meningkat sehingga harga cenderung naik.',
  },
  {
    uid: 'x-22',
    track: 'x_ekonomi',
    pdfNumber: 22,
    type: 'benar_salah',
    selectCount: 1,
    topic: 'Pengaruh Kondisi Geografis (Benar/Salah)',
    stimulus: STIMULUS_X_TINDAKAN_22_23,
    prompt: 'Masyarakat di daerah panas membangun rumah dengan ventilasi banyak dan jendela besar; hal ini contoh pengaruh kondisi geografis terhadap kebutuhan.',
    options: [
      { id: 'A', text: 'Benar' },
      { id: 'B', text: 'Salah' },
    ],
    correctOptionIds: ['A'],
    rubricNote: 'Kunci: Benar. Kondisi geografis dan iklim memengaruhi bentuk kebutuhan tempat tinggal.',
  },
  {
    uid: 'x-23',
    track: 'x_ekonomi',
    pdfNumber: 23,
    type: 'benar_salah',
    selectCount: 1,
    topic: 'Pelaku Tindakan Ekonomi (Benar/Salah)',
    stimulus: STIMULUS_X_TINDAKAN_22_23,
    prompt: 'Economic activities are carried out only by companies, not by individuals or households.',
    options: [
      { id: 'A', text: 'Benar' },
      { id: 'B', text: 'Salah' },
    ],
    correctOptionIds: ['B'],
    rubricNote: 'Kunci: Salah. Tindakan ekonomi dilakukan oleh individu, rumah tangga, perusahaan, maupun pemerintah.',
  },
  {
    uid: 'x-24',
    track: 'x_ekonomi',
    pdfNumber: 24,
    type: 'benar_salah',
    selectCount: 1,
    topic: 'Definisi Inflasi (Benar/Salah)',
    stimulus: STIMULUS_X_INFLASI_24_25,
    prompt: 'Inflation is characterized by a general and sustained rise in the prices of goods.',
    options: [
      { id: 'A', text: 'Benar' },
      { id: 'B', text: 'Salah' },
    ],
    correctOptionIds: ['A'],
    rubricNote: 'Kunci: Benar.',
  },
  {
    uid: 'x-25',
    track: 'x_ekonomi',
    pdfNumber: 25,
    type: 'benar_salah',
    selectCount: 1,
    topic: 'Stabilitas Mata Uang (Benar/Salah)',
    stimulus: STIMULUS_X_INFLASI_24_25,
    prompt: 'Menguatnya nilai mata uang dalam negeri terhadap mata uang asing menandakan keadaan ekonomi yang tidak stabil.',
    options: [
      { id: 'A', text: 'Benar' },
      { id: 'B', text: 'Salah' },
    ],
    correctOptionIds: ['B'],
    rubricNote: 'Kunci: Salah. Menguatnya nilai mata uang dalam negeri terhadap mata uang asing menandakan perekonomian yang stabil.',
  },
  {
    uid: 'x-26',
    track: 'x_ekonomi',
    pdfNumber: 26,
    type: 'isian_singkat',
    selectCount: 1,
    topic: 'Isian Singkat #1 — Skala Prioritas',
    stimulus: STIMULUS_X_ISIAN_26_27,
    prompt: 'Dalam kegiatan konsumsi, Rani menerapkan prinsip ekonomi dengan membuat daftar belanja berdasarkan tingkat kepentingannya, yaitu menyusun skala … .',
    options: [],
    correctOptionIds: ['prioritas'],
    acceptedAnswers: ['prioritas'],
    unitHint: 'Satu kata huruf kecil',
    rubricNote: 'Kunci Rubrik: prioritas.',
  },
  {
    uid: 'x-27',
    track: 'x_ekonomi',
    pdfNumber: 27,
    type: 'isian_singkat',
    selectCount: 1,
    topic: 'Isian Singkat #2 — Kebutuhan Primer',
    stimulus: STIMULUS_X_ISIAN_26_27,
    prompt: 'Kebutuhan yang harus dipenuhi manusia agar hidup layak, seperti pangan yang lebih dahulu dipenuhi Rani, disebut kebutuhan … .',
    options: [],
    correctOptionIds: ['primer'],
    acceptedAnswers: ['primer'],
    unitHint: 'Satu kata huruf kecil',
    rubricNote: 'Kunci Rubrik: primer.',
  },
  {
    uid: 'x-28',
    track: 'x_ekonomi',
    pdfNumber: 28,
    type: 'isian_singkat',
    selectCount: 1,
    topic: 'Isian Singkat #3 — Equilibrium Price (Pe)',
    stimulus: STIMULUS_X_ISIAN_28_30,
    prompt:
      'It is known that an orange seller has an orange supply function of Qs = 3 + 2P and an orange consumer has a demand function of Qd = 6 - P. Determine the equilibrium price (Pe) is … . Rupiah',
    options: [],
    correctOptionIds: ['1'],
    acceptedAnswers: ['1'],
    unitHint: 'Satu angka (contoh: 1)',
    rubricNote: 'Kunci Rubrik: 1. Syarat keseimbangan Qd = Qs ⇒ 6 − P = 3 + 2P ⇒ 3 = 3P ⇒ Pe = 1.',
  },
  {
    uid: 'x-29',
    track: 'x_ekonomi',
    pdfNumber: 29,
    type: 'isian_singkat',
    selectCount: 1,
    topic: 'Isian Singkat #4 — Equilibrium Quantity (Qe)',
    stimulus: STIMULUS_X_ISIAN_28_30,
    prompt:
      'It is known that an orange seller has an orange supply function of Qs = 3 + 2P and an orange consumer has a demand function of Qd = 6 - P. Determine the equilibrium quantity (Qe) is … . Units',
    options: [],
    correctOptionIds: ['5'],
    acceptedAnswers: ['5'],
    unitHint: 'Satu angka (contoh: 5)',
    rubricNote: 'Kunci Rubrik: 5. Substitusi Pe = 1 ke Qd = 6 − 1 = 5 (atau Qs = 3 + 2(1) = 5).',
  },
  {
    uid: 'x-30',
    track: 'x_ekonomi',
    pdfNumber: 30,
    type: 'isian_singkat',
    selectCount: 1,
    topic: 'Isian Singkat #5 — Sistem Ekonomi',
    stimulus: STIMULUS_X_ISIAN_28_30,
    prompt:
      'Sistem ekonomi ini merupakan gabungan dari dua sistem ekstrem, di mana mekanisme pasar masih berjalan tetapi negara memiliki peran signifikan sebagai regulator dan menguasai cabang-cabang produksi yang penting bagi hajat hidup orang banyak (seperti BUMN di Indonesia). Sistem ekonomi ini menggambarkan sistem ekonomi … .',
    options: [],
    correctOptionIds: ['campuran'],
    acceptedAnswers: ['campuran'],
    unitHint: 'Satu kata huruf kecil',
    rubricNote: 'Kunci Rubrik: campuran (gabungan sistem ekonomi pasar dan sistem ekonomi komando).',
  },
];

export function getTeacherQuestionsForPreset(presetId: ExamPresetId): TeacherQuestionItem[] {
  if (presetId === 'remedial_xi_soshum') {
    return ALL_ECONOMY_QUESTIONS.filter(
      (q) => q.track === 'xi_soshum' && REMEDIAL_XI_NUMBERS.includes(q.pdfNumber)
    );
  }
  return ALL_ECONOMY_QUESTIONS.filter(
    (q) => q.track === 'x_ekonomi' && REMEDIAL_X_NUMBERS.includes(q.pdfNumber)
  );
}

export function toPublicQuestion(q: TeacherQuestionItem): PublicQuestionItem {
  return {
    uid: q.uid,
    track: q.track,
    type: q.type,
    selectCount: q.selectCount,
    topic: q.topic,
    stimulus: q.stimulus,
    prompt: q.prompt,
    options: q.options,
    unitHint: q.unitHint,
    graph: q.graph,
  };
}

function normalizeShortAnswer(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, ' ');
}

function isShortAnswerCorrect(q: TeacherQuestionItem, rawValue: string): boolean {
  const normalized = normalizeShortAnswer(rawValue);
  if (!normalized) return false;
  const accepted = q.acceptedAnswers ?? q.correctOptionIds.map((c) => c.toLowerCase());
  return accepted.some((ans) => ans.toLowerCase() === normalized);
}

export interface GradeDetail {
  no: number;
  trackLabel: string;
  pdfNumber?: number;
  topic: string;
  prompt: string;
  studentAnswer: string;
  correctAnswer?: string;
  rubricNote?: string;
  status: 'Benar' | 'Sebagian' | 'Salah' | 'Kosong';
}

export interface GradeOutput {
  score: number;
  earnedPoints: number;
  totalQuestions: number;
  status: 'LULUS' | 'BELUM LULUS' | 'DISKUALIFIKASI';
  details: GradeDetail[];
}

const QUESTION_BY_UID = new Map<string, TeacherQuestionItem>(
  ALL_ECONOMY_QUESTIONS.map((q) => [q.uid, q])
);

export function gradeExamSubmission(params: {
  presetId: ExamPresetId;
  orderedUids?: string[];
  answers: Record<string, string[]>;
  disqualified?: boolean;
  includeAnswerKey: boolean;
}): GradeOutput {
  const presetQuestions = getTeacherQuestionsForPreset(params.presetId);
  const allowedUids = new Set(presetQuestions.map((q) => q.uid));

  let orderedQuestions = presetQuestions;
  if (Array.isArray(params.orderedUids) && params.orderedUids.length > 0) {
    const seenUids = new Set<string>();
    const picked = params.orderedUids
      .filter((uid) => {
        if (!allowedUids.has(uid) || seenUids.has(uid)) return false;
        seenUids.add(uid);
        return true;
      })
      .map((uid) => QUESTION_BY_UID.get(uid))
      .filter((q): q is TeacherQuestionItem => Boolean(q));
    if (picked.length === presetQuestions.length) {
      orderedQuestions = picked;
    }
  }

  let earned = 0;
  const details: GradeDetail[] = orderedQuestions.map((q, idx) => {
    const rawPicked = Array.isArray(params.answers?.[q.uid]) ? params.answers[q.uid] : [];
    const picked = rawPicked.map((v) => String(v));

    let pickedText = '(Kosong)';
    let correctText = '';
    let status: GradeDetail['status'] = 'Salah';

    if (q.type === 'isian_singkat') {
      const typed = (picked[0] ?? '').trim();
      pickedText = typed ? typed : '(Kosong)';
      correctText = q.correctOptionIds[0] ?? '';
      if (!typed) {
        status = 'Kosong';
      } else if (isShortAnswerCorrect(q, typed)) {
        status = 'Benar';
        earned += 1;
      }
    } else {
      pickedText =
        picked.length === 0
          ? '(Kosong)'
          : picked.map((id) => q.options.find((o) => o.id === id)?.text ?? id).join(' | ');
      correctText = q.correctOptionIds
        .map((id) => {
          const optText = q.options.find((o) => o.id === id)?.text ?? id;
          return q.type === 'benar_salah' ? optText : `${id}. ${optText}`;
        })
        .join(' | ');

      if (picked.length === 0) {
        status = 'Kosong';
      } else if (q.type === 'pg_kompleks') {
        const hasWrong = picked.some((id) => !q.correctOptionIds.includes(id));
        if (!hasWrong) {
          const hits = picked.filter((id) => q.correctOptionIds.includes(id)).length;
          earned += hits / q.correctOptionIds.length;
          status = hits === q.correctOptionIds.length ? 'Benar' : 'Sebagian';
        }
      } else if (picked.length === 1 && picked[0] === q.correctOptionIds[0]) {
        status = 'Benar';
        earned += 1;
      }
    }

    return {
      no: idx + 1,
      trackLabel: TRACK_LABELS[q.track],
      topic: q.topic,
      prompt: q.prompt,
      studentAnswer: pickedText,
      ...(params.includeAnswerKey
        ? {
            pdfNumber: q.pdfNumber,
            correctAnswer: correctText,
            rubricNote: q.rubricNote,
          }
        : {}),
      status,
    };
  });

  const totalQuestions = orderedQuestions.length;
  const score = params.disqualified
    ? 0
    : totalQuestions > 0
    ? Math.round((earned / totalQuestions) * 100)
    : 0;
  const earnedPoints = params.disqualified ? 0 : Number(earned.toFixed(2));
  const finalStatus: GradeOutput['status'] = params.disqualified
    ? 'DISKUALIFIKASI'
    : score >= 78
    ? 'LULUS'
    : 'BELUM LULUS';

  return {
    score,
    earnedPoints,
    totalQuestions,
    status: finalStatus,
    details,
  };
}
