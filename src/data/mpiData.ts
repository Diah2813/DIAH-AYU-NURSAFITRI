import { BadgeInfo, CharacterId } from '../types/game';

export const ASSETS = {
  raka: '/src/assets/images/raka_innovator_1795923675655.jpg',
  naya: '/src/assets/images/naya_scientist_1795923675561.jpg',
  bimo: '/src/assets/images/bimo_engineer_1795923676828.jpg',
  valleyPolluted: '/src/assets/images/green_valley_polluted_1795923677173.jpg',
  valleyClean: '/src/assets/images/green_valley_clean_1795923677870.jpg',
  steamLab: '/src/assets/images/steam_lab_backdrop_1795923677630.jpg',
} as const;

export const CHARACTERS: Record<
  CharacterId,
  {
    name: string;
    role: string;
    avatar: string;
    accentColor: string;
    surfaceBg: string;
    description: string;
  }
> = {
  raka: {
    name: 'Raka',
    role: 'Green Innovator',
    avatar: ASSETS.raka,
    accentColor: 'text-emerald-800',
    surfaceBg: 'bg-emerald-50 border-emerald-200',
    description: 'Siswa kelas IX SMP yang peduli lingkungan, membawa kaca pembesar dan tas pengamatan.',
  },
  naya: {
    name: 'Naya',
    role: 'Ilmuwan Muda',
    avatar: ASSETS.naya,
    accentColor: 'text-sky-800',
    surfaceBg: 'bg-sky-50 border-sky-200',
    description: 'Ilmuwan muda yang menjelaskan prinsip sains filtrasi air dan mengawal pengujian kualitas air.',
  },
  bimo: {
    name: 'Bimo',
    role: 'Engineer Muda',
    avatar: ASSETS.bimo,
    accentColor: 'text-orange-800',
    surfaceBg: 'bg-orange-50 border-orange-200',
    description: 'Perancang teknik yang menantangmu merakit lapisan penyaring air secara tepat dan sistematis.',
  },
};

export const BADGE_LIST: BadgeInfo[] = [
  {
    id: 'detektif-air',
    name: 'Detektif Air',
    levelLabel: 'Level 1',
    description: 'Berhasil mengidentifikasi sumber pencemaran air dan menghubungkannya dengan solusi teknologi sederhana.',
    xpReward: 100,
    colorClass: 'text-sky-800 bg-sky-50 border-sky-200',
  },
  {
    id: 'ahli-lab',
    name: 'Ahli Laboratorium',
    levelLabel: 'Level 2',
    description: 'Menguasai fungsi 6 bahan penyaring air dan menyusun struktur teks prosedur dengan tepat.',
    xpReward: 150,
    colorClass: 'text-emerald-800 bg-emerald-50 border-emerald-200',
  },
  {
    id: 'junior-engineer',
    name: 'Junior Engineer',
    levelLabel: 'Level 3',
    description: 'Merancang susunan 5 lapisan botol penyaring air terbalik dan mengurutkan langkah pembuatannya.',
    xpReward: 200,
    colorClass: 'text-orange-800 bg-orange-50 border-orange-200',
  },
  {
    id: 'water-scientist',
    name: 'Water Scientist',
    levelLabel: 'Level 4',
    description: 'Menguji simulasi filtrasi, menghitung selisih volume air, dan memahami batas keamanan air hasil saringan.',
    xpReward: 200,
    colorClass: 'text-cyan-800 bg-cyan-50 border-cyan-200',
  },
  {
    id: 'master-prosedur',
    name: 'Master Teks Prosedur',
    levelLabel: 'Level 5',
    description: 'Mengidentifikasi kaidah kebahasaan serta menulis teks prosedur secara runtut, logis, dan sistematis.',
    xpReward: 250,
    colorClass: 'text-teal-800 bg-teal-50 border-teal-200',
  },
  {
    id: 'green-innovator',
    name: 'Green Innovator',
    levelLabel: 'Proyek Akhir',
    description: 'Menyelesaikan proyek pembuatan alat nyata, catatan pengujian, teks prosedur, dan rencana video tutorial.',
    xpReward: 300,
    colorClass: 'text-amber-800 bg-amber-50 border-amber-200',
  },
];

export const STEAM_INTEGRATION = [
  {
    letter: 'S',
    title: 'Science',
    desc: 'Memahami pencemaran air, prinsip kerja filtrasi mekanis dan adsorpsi, serta batasan keamanan air hasil penyaringan.',
  },
  {
    letter: 'T',
    title: 'Technology',
    desc: 'Menggunakan simulasi laboratorium digital interaktif serta memproduksi video tutorial pembuatan alat.',
  },
  {
    letter: 'E',
    title: 'Engineering',
    desc: 'Merancang, menyusun urutan lapisan bahan penyaring, dan menguji cara kerja alat penyaring air sederhana.',
  },
  {
    letter: 'A',
    title: 'Art',
    desc: 'Mendesain tata letak produk, penulisan teks prosedur yang komunikatif, serta penyajian video tutorial yang menarik.',
  },
  {
    letter: 'M',
    title: 'Mathematics',
    desc: 'Menghitung volume air awal, volume air tertampung, selisih volume air tertahan, serta waktu penyaringan.',
  },
];

export const MATERI_RINGKAS = [
  {
    title: '1. Pengertian dan Tujuan Teks Prosedur',
    points: [
      'Teks prosedur adalah teks yang berisi tujuan dan langkah-langkah sistematis untuk membuat, melakukan, atau menggunakan sesuatu.',
      'Tujuan teks prosedur adalah membantu pembaca memahami urutan kegiatan secara tepat, runtut, aman, dan memperoleh hasil yang diharapkan (misalnya membuat alat penyaring air sederhana).',
    ],
  },
  {
    title: '2. Struktur Teks Prosedur',
    points: [
      'Tujuan: Menjelaskan hasil akhir yang ingin dicapai atau manfaat kegiatan yang akan dilakukan.',
      'Alat dan Bahan: Memuat daftar perlengkapan serta takaran bahan yang dibutuhkan secara rinci (botol plastik bekas, kerikil, pasir kasar, pasir halus, arang aktif, kapas/kain bersih).',
      'Langkah-langkah: Urutan proses pengerjaan dari awal hingga akhir secara logis dan kronologis.',
      'Penutup (Opsional): Berisi simpulan, penegasan manfaat, atau catatan keselamatan penggunaan alat.',
    ],
  },
  {
    title: '3. Kaidah Kebahasaan Teks Prosedur',
    points: [
      'Kalimat Perintah (Imperatif): Kalimat yang berisi instruksi langsung, ditandai kata kerja berpartikel -lah atau kata dasar perintah (contoh: Potonglah botol plastik, Tuangkan air keruh secara perlahan).',
      'Kata Kerja Tindakan (Verba Material): Kata kerja yang menyatakan aktivitas fisik yang dapat diamati (contoh: memotong, menyusun, menyaring, mengukur, menuangkan).',
      'Konjungsi Temporal (Kata Hubung Waktu/Urutan): Menunjukkan urutan waktu kegiatan (contoh: pertama, lalu, kemudian, selanjutnya, setelah itu, terakhir).',
      'Kata Bilangan / Penanda Urutan & Keterangan Cara/Alat: Menjelaskan ukuran, jumlah bahan, serta cara pengerjaan yang akurat (contoh: 500 ml, setebal 5 cm, menggunakan gunting).',
    ],
  },
  {
    title: '4. Prinsip Sains Penyaringan Air Sederhana',
    points: [
      'Filtrasi bertingkat bekerja dari partikel besar ke partikel kecil: Kerikil menahan kotoran besar, pasir kasar menyaring partikel lebih besar, pasir halus menyaring partikel lebih kecil, arang aktif membantu mengurangi sebagian bau dan zat tertentu melalui adsorpsi, dan kapas/kain bersih menahan partikel halus serta menjaga lapisan tidak turun.',
      'Catatan Keselamatan: Penyaringan sederhana hanya membantu mengurangi kotoran fisik/partikel. Air hasil saringan BELUM TENTU aman diminum karena masih mungkin mengandung mikroorganisme dan zat terlarut berbahaya.',
    ],
  },
];

export const STORYBOARD_SUMMARY = [
  { no: 1, name: 'Opening Screen – Gerbang Petualangan', role: 'Pengenalan konteks pencemaran Desa Green Valley & tombol mulai, petunjuk, tentang MPI.' },
  { no: 2, name: 'Dashboard – Peta Misi Green Innovator', role: 'Peta 5 level bertahap + misi akhir, profil Raka, indikator XP, koin, progres, dan lencana.' },
  { no: 3, name: 'Level 1 – Detektif Air', role: 'Klik objek pencemar di sungai, kuis pemahaman masalah lingkungan, dan mencocokkan solusi.' },
  { no: 4, name: 'Level 2 – Laboratorium STEAM', role: 'Drag-and-drop 6 bahan penyaring dengan fungsinya & menyusun 3 bagian struktur teks prosedur.' },
  { no: 5, name: 'Level 3 – Engineer Challenge', role: 'Drag-and-drop merakit 5 lapisan botol penyaring terbalik + simulasi aliran air + urutan langkah.' },
  { no: 6, name: 'Level 4 – Water Testing', role: 'Simulasi penyaringan dengan gelas ukur & stopwatch, hitung selisih volume, analisis & peringatan keselamatan.' },
  { no: 7, name: 'Level 5 – Master Teks Prosedur', role: 'Urutkan langkah, identifikasi kaidah kebahasaan, serta menulis teks prosedur dengan pemeriksaan otomatis & rubrik guru.' },
  { no: 8, name: 'Final Mission – Create Your Tutorial', role: 'Checklist proyek alat nyata, catatan uji, tautan video tutorial 2–3 menit, dan simpan laporan proyek.' },
  { no: 9, name: 'Result Screen – Hasil Permainan', role: 'Rekap XP dinamis, persentase keberhasilan, 5+1 lencana, predikat akhir, dan rincian skor.' },
  { no: 10, name: 'Reflection and Closing', role: '4 pertanyaan refleksi bermakna, penyimpanan refleksi, dan sertifikat/pesan penutup Green Innovator.' },
];

export const LEVEL_META = [
  {
    num: 1,
    screen: 'level1' as const,
    title: 'Level 1 – Detektif Air',
    subtitle: 'Identifikasi Pencemaran & Solusi',
    xp: 100,
    badge: 'Detektif Air',
    steam: 'Science · Bahasa Indonesia',
    guide: 'Raka & Naya',
  },
  {
    num: 2,
    screen: 'level2' as const,
    title: 'Level 2 – Laboratorium STEAM',
    subtitle: 'Bahan Penyaring & Struktur Teks',
    xp: 150,
    badge: 'Ahli Laboratorium',
    steam: 'Science · Technology · Bahasa Indonesia',
    guide: 'Naya',
  },
  {
    num: 3,
    screen: 'level3' as const,
    title: 'Level 3 – Engineer Challenge',
    subtitle: 'Merancang Alat Penyaring Air',
    xp: 200,
    badge: 'Junior Engineer',
    steam: 'Engineering · Art',
    guide: 'Bimo',
  },
  {
    num: 4,
    screen: 'level4' as const,
    title: 'Level 4 – Water Testing',
    subtitle: 'Uji Kejernihan & Hitung Volume',
    xp: 200,
    badge: 'Water Scientist',
    steam: 'Science · Mathematics',
    guide: 'Naya',
  },
  {
    num: 5,
    screen: 'level5' as const,
    title: 'Level 5 – Master Teks Prosedur',
    subtitle: 'Kaidah Bahasa & Menulis Teks',
    xp: 250,
    badge: 'Master Teks Prosedur',
    steam: 'Bahasa Indonesia · Art',
    guide: 'Raka, Naya & Bimo',
  },
];
