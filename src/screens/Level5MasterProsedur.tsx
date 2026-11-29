import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  ClipboardCheck,
  PenTool,
} from 'lucide-react';
import { ASSETS } from '../data/mpiData';
import { CharacterBubble } from '../components/CharacterBubble';
import { DragDropBoard, DragSourceItem, DropTargetSlot } from '../components/DragDropBoard';
import { ProcedureDraft } from '../types/game';
import { playTone } from '../utils/sound';

interface Level5Props {
  soundEnabled: boolean;
  draft: ProcedureDraft;
  onUpdateDraft: (draft: ProcedureDraft) => void;
  onBackDashboard: () => void;
  onComplete: (correctCount: number, totalAttempts: number, totalTasks: number) => void;
  onNextMission: () => void;
}

const ORDER_ITEMS: DragSourceItem[] = [
  { id: 'u3', label: 'Kemudian, tuangkan air keruh secara perlahan melalui bagian atas botol.' },
  { id: 'u1', label: 'Pertama, pastikan seluruh lapisan bahan penyaring sudah tersusun rapi di dalam botol.' },
  { id: 'u5', label: 'Terakhir, amati kejernihan air dan catat volume air yang berhasil tertampung.' },
  { id: 'u2', label: 'Selanjutnya, letakkan wadah penampung bersih tepat di bawah leher botol.' },
  { id: 'u4', label: 'Setelah itu, tunggu beberapa menit hingga air menetes melewati seluruh lapisan.' },
];

const ORDER_SLOTS: DropTargetSlot[] = [
  { id: 's1', title: 'Urutan 1 (Persiapan Alat)', acceptsItemId: 'u1' },
  { id: 's2', title: 'Urutan 2 (Penyiapan Penampung)', acceptsItemId: 'u2' },
  { id: 's3', title: 'Urutan 3 (Penuangan Air)', acceptsItemId: 'u3' },
  { id: 's4', title: 'Urutan 4 (Proses Filtrasi)', acceptsItemId: 'u4' },
  { id: 's5', title: 'Urutan 5 (Pengamatan Hasil)', acceptsItemId: 'u5' },
];

const LINGUISTIC_QUESTIONS = [
  {
    id: 'k1',
    title: 'Identifikasi Kata Kerja Perintah (Imperatif)',
    prompt: 'Manakah kelompok kata yang merupakan kata kerja perintah dalam teks prosedur?',
    options: [
      'Potonglah, masukkan, tuangkan',
      'Sungai, kerikil, botol plastik',
      'Keruh, bersih, sangat cepat',
    ],
    correct: 0,
    explain: 'Benar! Kata "potonglah", "masukkan", dan "tuangkan" memberi instruksi langsung kepada pembaca.',
  },
  {
    id: 'k2',
    title: 'Identifikasi Kata Kerja Tindakan (Verba Material)',
    prompt: 'Manakah kata kerja yang menunjukkan tindakan fisik yang dapat diamati?',
    options: [
      'Menyaring, mengukur, menyusun',
      'Indah, jernih, ramah',
      'Karena, meskipun, agar',
    ],
    correct: 0,
    explain: 'Tepat! "Menyaring", "mengukur", dan "menyusun" adalah aktivitas fisik nyata yang dilakukan.',
  },
  {
    id: 'k3',
    title: 'Identifikasi Konjungsi Temporal',
    prompt: 'Manakah pilihan yang berisi konjungsi temporal (kata hubung urutan waktu)?',
    options: [
      'Botol, pasir, arang',
      'Pertama, kemudian, setelah itu, terakhir',
      'Di dalam, pada bagian, menuju ke',
    ],
    correct: 1,
    explain: 'Hebat! "Pertama, kemudian, setelah itu, terakhir" menandai urutan kronologis langkah.',
  },
  {
    id: 'k4',
    title: 'Identifikasi Kalimat Urutan Kegiatan',
    prompt: 'Manakah kalimat yang paling tepat menunjukkan urutan kegiatan secara logis?',
    options: [
      'Air keruh di sungai berasal dari lumpur dan sampah rumah tangga.',
      'Setelah kapas terpasang di leher botol, masukkan arang aktif setebal 5 cm.',
      'Botol plastik bekas mudah ditemukan di sekitar lingkungan rumah.',
    ],
    correct: 1,
    explain: 'Benar sekali! Kalimat tersebut memadukan konjungsi temporal "Setelah", ukuran bahan, dan perintah "masukkan".',
  },
];

export const Level5MasterProsedur: React.FC<Level5Props> = ({
  soundEnabled,
  draft,
  onUpdateDraft,
  onBackDashboard,
  onComplete,
  onNextMission,
}) => {
  const [tab, setTab] = useState<'urutan' | 'kaidah' | 'menulis' | 'selesai'>('urutan');
  const [showMateri, setShowMateri] = useState(false);

  // Activity 1
  const [orderAssign, setOrderAssign] = useState<Record<string, string | null>>({});
  const [orderLocked, setOrderLocked] = useState<Record<string, boolean>>({});
  const [orderMsg, setOrderMsg] = useState(
    'Aktivitas 1: Seret 5 kalimat cara menggunakan alat penyaring air ke urutan langkah yang logis!'
  );

  // Activity 2
  const [lingSelected, setLingSelected] = useState<Record<string, number>>({});
  const [lingSolved, setLingSolved] = useState<Record<string, boolean>>({});
  const [lingMsg, setLingMsg] = useState(
    'Aktivitas 2: Identifikasi kaidah kebahasaan teks prosedur pada keempat soal di bawah ini!'
  );

  // Activity 3: Procedure Writing Validation
  const [checkedWriting, setCheckedWriting] = useState(false);

  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const totalTasks = 10; // 5 order + 4 linguistic + 1 writing completion

  const handleAssignOrder = (slotId: string, itemId: string) => {
    const slot = ORDER_SLOTS.find((s) => s.id === slotId);
    if (!slot || orderLocked[slotId]) return;

    setTotalAttempts((t) => t + 1);
    if (slot.acceptsItemId === itemId) {
      playTone('correct', soundEnabled);
      setOrderAssign((prev) => ({ ...prev, [slotId]: itemId }));
      setOrderLocked((prev) => ({ ...prev, [slotId]: true }));
      setCorrectCount((c) => c + 1);
      setOrderMsg('Tepat! Kalimat tersebut berada pada urutan logis yang benar.');
    } else {
      playTone('wrong', soundEnabled);
      setOrderMsg(
        'Urutan belum tepat. Perhatikan kata hubung "Pertama", "Selanjutnya", "Kemudian", "Setelah itu", dan "Terakhir"!'
      );
    }
  };

  const handleLingAnswer = (qId: string, optIdx: number) => {
    const q = LINGUISTIC_QUESTIONS.find((item) => item.id === qId);
    if (!q || lingSolved[qId]) return;

    setTotalAttempts((t) => t + 1);
    setLingSelected((prev) => ({ ...prev, [qId]: optIdx }));
    if (optIdx === q.correct) {
      playTone('correct', soundEnabled);
      setLingSolved((prev) => ({ ...prev, [qId]: true }));
      setCorrectCount((c) => c + 1);
      setLingMsg(q.explain);
    } else {
      playTone('wrong', soundEnabled);
      setLingMsg('Belum tepat. Coba cermati kembali fungsi jenis kata atau kalimat yang ditanyakan!');
    }
  };

  // Automated Linguistic & Structure Analyzer for Activity 3
  const analysis = useMemo(() => {
    const hasJudul = draft.judul.trim().length >= 8;
    const hasTujuan = draft.tujuan.trim().length >= 20;
    const alatLines = draft.alatBahan
      .split(/\n|,/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 3);
    const hasAlat = alatLines.length >= 4;

    const stepLines = draft.langkahLangkah
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => s.length >= 8);
    const hasSteps = stepLines.length >= 4;

    const fullStepsText = draft.langkahLangkah.toLowerCase();
    const hasImperative =
      /(potong|masukkan|tuangkan|susun|siapkan|lubangi|letakkan|tunggu|amati|ukur|bersihkan|cuci|saring|\w+lah\b|\w+kan\b)/.test(
        fullStepsText
      );
    const hasTemporal =
      /(pertama|kedua|ketiga|lalu|kemudian|selanjutnya|setelah itu|terakhir|berikutnya)/.test(
        fullStepsText
      );

    const passedCount = [
      hasJudul,
      hasTujuan,
      hasAlat,
      hasSteps,
      hasImperative,
      hasTemporal,
    ].filter(Boolean).length;

    return {
      hasJudul,
      hasTujuan,
      hasAlat,
      alatCount: alatLines.length,
      hasSteps,
      stepCount: stepLines.length,
      hasImperative,
      hasTemporal,
      passedCount,
      readyToSubmit: hasJudul && hasTujuan && hasAlat && hasSteps && hasImperative && hasTemporal,
    };
  }, [draft]);

  const handleFinishLevel5 = () => {
    setCheckedWriting(true);
    setTotalAttempts((t) => t + 1);
    if (!analysis.readyToSubmit) {
      playTone('wrong', soundEnabled);
      return;
    }
    playTone('levelUp', soundEnabled);
    onComplete(correctCount + 1, totalAttempts + 1, totalTasks);
    setTab('selesai');
  };

  const allOrderDone = Object.keys(orderLocked).length === ORDER_SLOTS.length;
  const allLingDone = Object.keys(lingSolved).length === LINGUISTIC_QUESTIONS.length;

  return (
    <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackDashboard}
            className="cursor-pointer flex items-center gap-1.5 rounded-xl border border-emerald-900/15 bg-white px-3.5 py-2 text-xs font-bold text-[#14532D] hover:bg-emerald-50"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Peta Misi</span>
          </button>
          <div>
            <div className="text-xs font-medium text-emerald-900/65">
              Level 5 · Bahasa Indonesia & Art · Reward 250 XP
            </div>
            <h1 className="font-display text-xl font-extrabold text-[#14532D] sm:text-2xl">
              Master Teks Prosedur
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowMateri((v) => !v)}
          className="cursor-pointer flex items-center gap-2 rounded-xl border border-emerald-900/15 bg-white px-3.5 py-2 text-xs font-bold text-[#14532D] hover:bg-emerald-50"
        >
          <BookOpen className="h-4 w-4 text-emerald-700" />
          <span>{showMateri ? 'Tutup Materi Kaidah' : 'Kaidah Kebahasaan'}</span>
        </button>
      </div>

      {/* Team strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-900/12 bg-white px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {[ASSETS.raka, ASSETS.naya, ASSETS.bimo].map((src, i) => (
              <img
                key={i}
                src={src}
                alt="Tim Green Innovator"
                referrerPolicy="no-referrer"
                className="h-9 w-9 rounded-full border-2 border-white object-cover object-top"
              />
            ))}
          </div>
          <span className="text-xs font-semibold text-[#14532D]">
            Raka, Naya, dan Bimo mendampingimu di Ruang Belajar Digital
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs font-bold">
          <span
            className={`rounded-lg px-2.5 py-1 ${
              tab === 'urutan' ? 'bg-[#14532D] text-white' : 'bg-[#F6FAF7] text-emerald-900/70'
            }`}
          >
            1. Urutan ({Object.keys(orderLocked).length}/5)
          </span>
          <span
            className={`rounded-lg px-2.5 py-1 ${
              tab === 'kaidah' ? 'bg-[#14532D] text-white' : 'bg-[#F6FAF7] text-emerald-900/70'
            }`}
          >
            2. Kaidah ({Object.keys(lingSolved).length}/4)
          </span>
          <span
            className={`rounded-lg px-2.5 py-1 ${
              tab === 'menulis' ? 'bg-[#14532D] text-white' : 'bg-[#F6FAF7] text-emerald-900/70'
            }`}
          >
            3. Menulis Teks
          </span>
        </div>
      </div>

      {showMateri && (
        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-sky-200 bg-sky-50/70 p-4 text-xs text-sky-950 sm:grid-cols-3">
          <div>
            <div className="font-bold">Kalimat Perintah</div>
            <p className="mt-1">
              Memberi instruksi langsung (contoh: <em>Potonglah bagian dasar botol!</em>).
            </p>
          </div>
          <div>
            <div className="font-bold">Kata Kerja Tindakan</div>
            <p className="mt-1">
              Aktivitas fisik yang dilakukan (contoh: <em>menyaring, mengukur, menyusun</em>).
            </p>
          </div>
          <div>
            <div className="font-bold">Konjungsi Temporal</div>
            <p className="mt-1">
              Penghubung urutan waktu (contoh: <em>pertama, kemudian, setelah itu, terakhir</em>).
            </p>
          </div>
        </div>
      )}

      {/* ACTIVITY 1: ORDER SENTENCES */}
      {tab === 'urutan' && (
        <div className="space-y-4">
          <CharacterBubble
            character="raka"
            mood={orderMsg.includes('belum') ? 'berpikir' : 'semangat'}
            tone={orderMsg.startsWith('Tepat') ? 'success' : orderMsg.includes('belum') ? 'warning' : 'neutral'}
            message={orderMsg}
          />

          <div className="rounded-2xl border border-emerald-900/12 bg-white p-5">
            <DragDropBoard
              items={ORDER_ITEMS}
              slots={ORDER_SLOTS}
              assignments={orderAssign}
              lockedCorrectSlots={orderLocked}
              onAssign={handleAssignOrder}
              sourceHeading="Kalimat Langkah Acak"
              targetHeading="Urutan Cara Menggunakan Alat"
            />

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                disabled={!allOrderDone}
                onClick={() => {
                  playTone('click', soundEnabled);
                  setTab('kaidah');
                }}
                className="cursor-pointer flex items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-sm font-bold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-emerald-950/20 disabled:text-emerald-950/45"
              >
                <span>Lanjut ke Aktivitas 2: Kaidah Kebahasaan</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ACTIVITY 2: LINGUISTIC RULES */}
      {tab === 'kaidah' && (
        <div className="space-y-4">
          <CharacterBubble
            character="naya"
            mood={lingMsg.startsWith('Belum') ? 'hati-hati' : 'semangat'}
            tone={lingMsg.startsWith('Belum') ? 'warning' : lingMsg.startsWith('Aktivitas') ? 'neutral' : 'success'}
            message={lingMsg}
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {LINGUISTIC_QUESTIONS.map((q) => {
              const solved = Boolean(lingSolved[q.id]);
              const selected = lingSelected[q.id];
              return (
                <div key={q.id} className="rounded-2xl border border-emerald-900/12 bg-white p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-sky-800">{q.title}</span>
                    {solved && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-[#14532D]">{q.prompt}</p>
                  <div className="mt-3 space-y-2">
                    {q.options.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        disabled={solved}
                        onClick={() => handleLingAnswer(q.id, idx)}
                        className={`cursor-pointer w-full rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                          solved && idx === q.correct
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                            : !solved && selected === idx && idx !== q.correct
                              ? 'border-orange-400 bg-orange-50 text-orange-950'
                              : 'border-emerald-900/12 bg-[#F6FAF7] hover:border-sky-400'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={!allLingDone}
              onClick={() => {
                playTone('click', soundEnabled);
                setTab('menulis');
              }}
              className="cursor-pointer flex items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-sm font-bold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-emerald-950/20 disabled:text-emerald-950/45"
            >
              <span>Lanjut ke Aktivitas 3: Menulis Teks Prosedur</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* ACTIVITY 3: WRITE PROCEDURE TEXT */}
      {tab === 'menulis' && (
        <div className="space-y-4">
          <CharacterBubble
            character="bimo"
            mood="semangat"
            tone={checkedWriting && !analysis.readyToSubmit ? 'warning' : 'neutral'}
            message={
              checkedWriting && !analysis.readyToSubmit
                ? 'Masih ada indikator kelengkapan yang belum terpenuhi. Perhatikan daftar periksa di sebelah kanan agar teks prosedurmu lengkap dan sesuai kaidah!'
                : 'Aktivitas 3: Tulislah teks prosedur pembuatan alat penyaring air sederhana secara lengkap di editor berikut. Sistem akan memeriksa struktur dan kaidah kebahasaanmu!'
            }
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Editor */}
            <div className="space-y-4 rounded-2xl border border-emerald-900/12 bg-white p-5 lg:col-span-7">
              <div className="flex items-center gap-2 font-display text-base font-extrabold text-[#14532D]">
                <PenTool className="h-4 w-4 text-[#EA580C]" />
                <span>Editor Teks Prosedur</span>
              </div>

              <div>
                <label htmlFor="tp-judul" className="block text-xs font-bold text-[#14532D]">
                  1. Judul Teks Prosedur
                </label>
                <input
                  id="tp-judul"
                  type="text"
                  value={draft.judul}
                  onChange={(e) => onUpdateDraft({ ...draft, judul: e.target.value })}
                  placeholder="Contoh: Cara Membuat Alat Penyaring Air Sederhana dari Botol Bekas"
                  className="mt-1 w-full rounded-xl border border-emerald-900/20 bg-[#F6FAF7] px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="tp-tujuan" className="block text-xs font-bold text-[#14532D]">
                  2. Tujuan
                </label>
                <textarea
                  id="tp-tujuan"
                  rows={3}
                  value={draft.tujuan}
                  onChange={(e) => onUpdateDraft({ ...draft, tujuan: e.target.value })}
                  placeholder="Tuliskan tujuan dan manfaat pembuatan alat penyaring air sederhana..."
                  className="mt-1 w-full rounded-xl border border-emerald-900/20 bg-[#F6FAF7] px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="tp-alat" className="block text-xs font-bold text-[#14532D]">
                  3. Alat dan Bahan (pisahkan per baris atau tanda koma, minimal 4)
                </label>
                <textarea
                  id="tp-alat"
                  rows={4}
                  value={draft.alatBahan}
                  onChange={(e) => onUpdateDraft({ ...draft, alatBahan: e.target.value })}
                  placeholder="Contoh:&#10;- 1 botol plastik bekas 1,5 liter&#10;- Kerikil secukupnya&#10;- Pasir kasar dan pasir halus&#10;- Arang aktif dan kapas bersih"
                  className="mt-1 w-full rounded-xl border border-emerald-900/20 bg-[#F6FAF7] px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="tp-langkah" className="block text-xs font-bold text-[#14532D]">
                  4. Langkah-langkah (tulis minimal 4 baris langkah dengan kalimat perintah & konjungsi temporal)
                </label>
                <textarea
                  id="tp-langkah"
                  rows={6}
                  value={draft.langkahLangkah}
                  onChange={(e) => onUpdateDraft({ ...draft, langkahLangkah: e.target.value })}
                  placeholder="Contoh:&#10;1. Pertama, potonglah bagian dasar botol plastik bekas dengan hati-hati.&#10;2. Selanjutnya, masukkan kapas bersih pada bagian leher botol terbalik.&#10;3. Kemudian, susun arang aktif, pasir halus, pasir kasar, dan kerikil secara berurutan.&#10;4. Terakhir, tuangkan air keruh perlahan dan tampung air hasil penyaringan."
                  className="mt-1 w-full rounded-xl border border-emerald-900/20 bg-[#F6FAF7] px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Automated Feedback & Teacher Assessment Area */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-emerald-900/12 bg-white p-5">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-display text-base font-extrabold text-[#14532D]">
                    <ClipboardCheck className="h-4 w-4 text-sky-700" />
                    <span>Pemeriksaan Otomatis</span>
                  </h3>
                  <span className="font-mono text-xs font-bold text-[#EA580C] tabular-nums">
                    {analysis.passedCount}/6 Kriteria
                  </span>
                </div>

                <ul className="mt-3 space-y-2 text-xs">
                  {[
                    { ok: analysis.hasJudul, label: 'Judul jelas dan informatif (≥ 8 huruf)' },
                    { ok: analysis.hasTujuan, label: 'Bagian Tujuan menjelaskan manfaat alat (≥ 20 huruf)' },
                    {
                      ok: analysis.hasAlat,
                      label: `Alat & Bahan rinci minimal 4 item (terdeteksi ${analysis.alatCount})`,
                    },
                    {
                      ok: analysis.hasSteps,
                      label: `Langkah-langkah minimal 4 tahapan (terdeteksi ${analysis.stepCount})`,
                    },
                    {
                      ok: analysis.hasImperative,
                      label: 'Menggunakan kata kerja perintah / tindakan (mis. potonglah, masukkan, tuangkan)',
                    },
                    {
                      ok: analysis.hasTemporal,
                      label: 'Menggunakan konjungsi temporal (mis. pertama, kemudian, selanjutnya, terakhir)',
                    },
                  ].map((item, idx) => (
                    <li
                      key={idx}
                      className={`flex items-start gap-2 rounded-xl border p-2.5 ${
                        item.ok
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                          : 'border-emerald-900/10 bg-[#F6FAF7] text-emerald-950/70'
                      }`}
                    >
                      {item.ok ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      )}
                      <span>{item.label}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={handleFinishLevel5}
                  className="cursor-pointer mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-5 py-3 text-sm font-bold text-white hover:bg-orange-600"
                >
                  <span>Periksa & Selesaikan Level 5 (250 XP)</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* Teacher Assessment Space */}
              <div className="rounded-2xl border border-emerald-900/12 bg-white p-5">
                <h3 className="text-sm font-extrabold text-[#14532D]">
                  Ruang Penilaian Guru (Ketepatan Isi & Kreativitas)
                </h3>
                <p className="mt-1 text-xs text-emerald-900/70">
                  Karena penilaian otomatis memeriksa struktur dan kata kunci kebahasaan, guru dapat
                  menambahkan skor kualitas isi dan catatan umpan balik di sini.
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <div>
                    <label htmlFor="teacher-score" className="block text-[11px] font-bold text-[#14532D]">
                      Nilai Guru (0–100)
                    </label>
                    <input
                      id="teacher-score"
                      type="number"
                      min={0}
                      max={100}
                      value={draft.teacherScore ?? ''}
                      onChange={(e) =>
                        onUpdateDraft({
                          ...draft,
                          teacherScore: e.target.value ? Number(e.target.value) : undefined,
                        })
                      }
                      placeholder="Opsional"
                      className="mt-1 w-full rounded-lg border border-emerald-900/20 px-2.5 py-1.5 font-mono text-xs"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="teacher-note" className="block text-[11px] font-bold text-[#14532D]">
                      Catatan Guru
                    </label>
                    <input
                      id="teacher-note"
                      type="text"
                      value={draft.teacherNote ?? ''}
                      onChange={(e) => onUpdateDraft({ ...draft, teacherNote: e.target.value })}
                      placeholder="Catatan umpan balik guru..."
                      className="mt-1 w-full rounded-lg border border-emerald-900/20 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LEVEL 5 COMPLETE */}
      {tab === 'selesai' && (
        <div className="rounded-3xl border border-emerald-300 bg-white p-6 sm:p-8">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-teal-100 text-teal-800">
              <Award className="h-9 w-9" />
            </div>
            <div className="flex-1">
              <div className="text-xs font-bold text-emerald-700">Level 5 Selesai!</div>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-[#14532D]">
                Selamat! Kamu Telah Menjadi Master Teks Prosedur!
              </h2>
              <p className="mt-1.5 text-sm text-emerald-950/80">
                Kamu meraih <span className="font-bold text-[#EA580C]">+250 XP</span> dan Lencana{' '}
                <span className="font-bold text-[#14532D]">Master Teks Prosedur</span>. Misi Akhir:
                Create Your Tutorial kini terbuka!
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onNextMission}
              className="cursor-pointer flex items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-sm font-bold text-white hover:bg-orange-600"
            >
              <span>Lanjut ke Misi Akhir: Create Your Tutorial</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onBackDashboard}
              className="cursor-pointer rounded-xl border border-emerald-900/15 bg-[#F6FAF7] px-5 py-3 text-sm font-bold text-[#14532D] hover:bg-emerald-100"
            >
              Kembali ke Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
