import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Search,
  BookOpen,
  Award,
} from 'lucide-react';
import { ASSETS } from '../data/mpiData';
import { CharacterBubble } from '../components/CharacterBubble';
import { DragDropBoard, DragSourceItem, DropTargetSlot } from '../components/DragDropBoard';
import { playTone } from '../utils/sound';

interface Level1Props {
  soundEnabled: boolean;
  isAlreadyCompleted: boolean;
  onBackDashboard: () => void;
  onComplete: (correctCount: number, totalAttempts: number, totalTasks: number) => void;
  onNextLevel: () => void;
}

const HOTSPOTS = [
  {
    id: 'plastik',
    label: 'Sampah Plastik & Kaleng',
    x: '17%',
    y: '76%',
    explanation:
      'Sampah plastik dan kaleng di bantaran sungai sulit terurai dan menyumbat aliran air serta mencemari ekosistem sungai.',
  },
  {
    id: 'styrofoam',
    label: 'Limbah Kemasan Rumah Tangga',
    x: '33%',
    y: '68%',
    explanation:
      'Kemasan bekas dan sampah rumah tangga yang dibuang sembarangan melepaskan zat sisa dan kotoran yang membuat air berbau dan keruh.',
  },
  {
    id: 'keruh',
    label: 'Air Sungai Keruh Berlumpur',
    x: '56%',
    y: '64%',
    explanation:
      'Partikel lumpur, tanah, dan kotoran tersuspensi membuat air berubah warna kecokelatan sehingga tidak layak digunakan langsung oleh warga.',
  },
  {
    id: 'aliran',
    label: 'Limbah Aktivitas Warga',
    x: '44%',
    y: '46%',
    explanation:
      'Sisa aktivitas mencuci dan limbah pemukiman dari hulu membawa zat kimia dan kotoran ke sungai Desa Green Valley.',
  },
];

const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    question: 'Apa yang dimaksud dengan pencemaran air berdasarkan pengamatan sungai Green Valley?',
    options: [
      'Masuknya zat, sampah, atau komponen lain ke dalam air sehingga kualitas air menurun dan tidak layak digunakan.',
      'Proses penguapan air sungai karena terkena sinar matahari yang terik pada siang hari.',
      'Mengalirnya air jernih dari pegunungan menuju sawah milik warga desa.',
    ],
    correctIndex: 0,
    explanation:
      'Benar! Pencemaran air terjadi ketika limbah, sampah, atau partikel asing masuk ke badan air sehingga menurunkan mutu air bagi makhluk hidup.',
    hint: 'Coba ingat kembali dampak sampah plastik, limbah warga, dan lumpur terhadap kualitas air sungai.',
  },
  {
    id: 'q2',
    question: 'Mengapa kita perlu menjaga kebersihan sungai dan tidak membuang sampah sembarangan?',
    options: [
      'Agar ikan di sungai bisa memakan sampah plastik sebagai makanan tambahan.',
      'Karena sungai bersih menjaga kesehatan warga, kelestarian ekosistem, dan ketersediaan air layak pakai.',
      'Supaya air sungai berubah menjadi lebih keruh dan tidak tembus cahaya matahari.',
    ],
    correctIndex: 1,
    explanation:
      'Tepat sekali! Sungai yang bersih melindungi kesehatan masyarakat serta menjaga tumbuhan dan hewan air tetap hidup sehat.',
    hint: 'Pikirkan hubungan antara sungai yang bersih dan kesehatan warga desa.',
  },
  {
    id: 'q3',
    question:
      'Bagaimana hubungan masalah air keruh dengan pembelajaran Teks Prosedur pembuatan alat penyaring air?',
    options: [
      'Teks prosedur berisi dongeng fiksi tentang sungai di desa terpencil.',
      'Teks prosedur memberikan panduan langkah sistematis agar warga dapat membuat penyaring air sederhana secara tepat dan aman.',
      'Teks prosedur hanya berisi daftar harga bahan bangunan di toko.',
    ],
    correctIndex: 1,
    explanation:
      'Hebat! Teks prosedur menjembatani masalah lingkungan dengan solusi teknologi sederhana melalui urutan langkah kerja yang jelas dan mudah diikuti.',
    hint: 'Ingat fungsi utama teks prosedur: memandu pembaca melakukan atau membuat sesuatu secara runtut.',
  },
];

const MATCH_ITEMS: DragSourceItem[] = [
  { id: 'sol-edukasi', label: 'Edukasi & larangan buang sampah ke sungai' },
  { id: 'sol-filter', label: 'Membuat penyaring air sederhana berlapis' },
  { id: 'sol-prosedur', label: 'Menulis teks prosedur yang runtut bagi warga' },
];

const MATCH_SLOTS: DropTargetSlot[] = [
  {
    id: 'prob-1',
    title: 'Masalah 1: Air sungai keruh penuh partikel kotoran fisik',
    subtitle: 'Butuh teknologi sederhana untuk menyaring lumpur dan partikel',
    acceptsItemId: 'sol-filter',
  },
  {
    id: 'prob-2',
    title: 'Masalah 2: Warga belum tahu cara merakit alat penyaring dengan benar',
    subtitle: 'Butuh panduan tertulis yang jelas dan sistematis',
    acceptsItemId: 'sol-prosedur',
  },
  {
    id: 'prob-3',
    title: 'Masalah 3: Kebiasaan membuang sampah plastik di bantaran sungai',
    subtitle: 'Butuh pencegahan di sumber pencemaran',
    acceptsItemId: 'sol-edukasi',
  },
];

export const Level1DetektifAir: React.FC<Level1Props> = ({
  soundEnabled,
  isAlreadyCompleted,
  onBackDashboard,
  onComplete,
  onNextLevel,
}) => {
  const [step, setStep] = useState<'observasi' | 'kuis' | 'cocokkan' | 'selesai'>('observasi');
  const [showMateri, setShowMateri] = useState(false);

  // Step 1: Hotspots
  const [foundSpots, setFoundSpots] = useState<string[]>([]);
  const [activeSpotNote, setActiveSpotNote] = useState<string>(
    'Klik 4 titik penyebab pencemaran langsung pada gambar sungai di atas!'
  );

  // Step 2: Quiz
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSolved, setQuizSolved] = useState<Record<string, boolean>>({});
  const [quizFeedback, setQuizFeedback] = useState<string>('');

  // Step 3: Matching
  const [matchAssignments, setMatchAssignments] = useState<Record<string, string | null>>({});
  const [matchLocked, setMatchLocked] = useState<Record<string, boolean>>({});
  const [matchFeedback, setMatchFeedback] = useState<string>(
    'Pasangkan setiap masalah pencemaran dengan solusi yang paling tepat!'
  );

  // Accuracy tracking
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);

  const totalTasks = 10; // 4 spots + 3 quiz + 3 matches

  const handleSpotClick = (spot: (typeof HOTSPOTS)[number]) => {
    if (!foundSpots.includes(spot.id)) {
      playTone('correct', soundEnabled);
      setFoundSpots((prev) => [...prev, spot.id]);
      setCorrectCount((c) => c + 1);
      setTotalAttempts((t) => t + 1);
    } else {
      playTone('click', soundEnabled);
    }
    setActiveSpotNote(`${spot.label}: ${spot.explanation}`);
  };

  const handleAnswerQuiz = (qId: string, optionIdx: number) => {
    const q = QUIZ_QUESTIONS.find((item) => item.id === qId);
    if (!q || quizSolved[qId]) return;

    setTotalAttempts((t) => t + 1);
    setQuizAnswers((prev) => ({ ...prev, [qId]: optionIdx }));

    if (optionIdx === q.correctIndex) {
      playTone('correct', soundEnabled);
      setQuizSolved((prev) => ({ ...prev, [qId]: true }));
      setCorrectCount((c) => c + 1);
      setQuizFeedback(q.explanation);
    } else {
      playTone('wrong', soundEnabled);
      setQuizFeedback(`Belum tepat. Petunjuk: ${q.hint}`);
    }
  };

  const handleAssignMatch = (slotId: string, itemId: string) => {
    const slot = MATCH_SLOTS.find((s) => s.id === slotId);
    if (!slot || matchLocked[slotId]) return;

    setTotalAttempts((t) => t + 1);
    if (slot.acceptsItemId === itemId) {
      playTone('correct', soundEnabled);
      const nextAssignments = { ...matchAssignments, [slotId]: itemId };
      const nextLocked = { ...matchLocked, [slotId]: true };
      setMatchAssignments(nextAssignments);
      setMatchLocked(nextLocked);
      setCorrectCount((c) => c + 1);
      setMatchFeedback('Hebat! Kamu berhasil menemukan masalah pencemaran air dan solusinya!');

      if (Object.keys(nextLocked).length === MATCH_SLOTS.length) {
        playTone('levelUp', soundEnabled);
        const finalCorrect = correctCount + 1;
        const finalAttempts = totalAttempts + 1;
        onComplete(finalCorrect, finalAttempts, totalTasks);
        setTimeout(() => setStep('selesai'), 450);
      }
    } else {
      playTone('wrong', soundEnabled);
      setMatchFeedback(
        'Pasangan belum cocok. Perhatikan kebutuhan spesifik masalahnya—apakah menyaring air, panduan tertulis, atau pencegahan sampah?'
      );
    }
  };

  const allQuizSolved = QUIZ_QUESTIONS.every((q) => quizSolved[q.id]);

  return (
    <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
      {/* Header Bar */}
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
              Level 1 · Science & Bahasa Indonesia · Reward 100 XP
            </div>
            <h1 className="font-display text-xl font-extrabold text-[#14532D] sm:text-2xl">
              Detektif Air: Investigasi Pencemaran Sungai
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowMateri((v) => !v)}
          className="cursor-pointer flex items-center gap-2 rounded-xl border border-emerald-900/15 bg-white px-3.5 py-2 text-xs font-bold text-[#14532D] hover:bg-emerald-50"
        >
          <BookOpen className="h-4 w-4 text-emerald-700" />
          <span>{showMateri ? 'Tutup Materi' : 'Baca Materi Singkat'}</span>
        </button>
      </div>

      {showMateri && (
        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-emerald-900/12 bg-white p-5 sm:grid-cols-2">
          <div>
            <h3 className="text-sm font-bold text-[#14532D]">Pengertian & Penyebab Pencemaran Air</h3>
            <p className="mt-1 text-xs leading-relaxed text-emerald-950/80">
              Pencemaran air adalah masuknya makhluk hidup, zat, energi, atau komponen lain ke dalam
              air akibat aktivitas manusia atau alam sehingga kualitas air turun dan tidak berfungsi
              sesuai peruntukannya. Penyebab umum meliputi sampah plastik, limbah rumah tangga, dan
              sedimen lumpur.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#14532D]">Hubungan dengan Teknologi & Teks Prosedur</h3>
            <p className="mt-1 text-xs leading-relaxed text-emerald-950/80">
              Menjaga kebersihan lingkungan dimulai dari tidak membuang limbah ke sungai dan
              menerapkan teknologi penjernih air sederhana. Agar alat dapat dibuat oleh semua warga
              secara tepat, langkah pembuatannya dituangkan ke dalam Teks Prosedur.
            </p>
          </div>
        </div>
      )}

      {/* Stage Stepper */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
        <span
          className={`rounded-lg px-3 py-1.5 ${
            step === 'observasi' ? 'bg-[#14532D] text-white' : 'bg-white text-emerald-900/70 border border-emerald-900/10'
          }`}
        >
          1. Investigasi Sungai ({foundSpots.length}/4)
        </span>
        <span
          className={`rounded-lg px-3 py-1.5 ${
            step === 'kuis' ? 'bg-[#14532D] text-white' : 'bg-white text-emerald-900/70 border border-emerald-900/10'
          }`}
        >
          2. Analisis Masalah ({Object.keys(quizSolved).length}/3)
        </span>
        <span
          className={`rounded-lg px-3 py-1.5 ${
            step === 'cocokkan' ? 'bg-[#14532D] text-white' : 'bg-white text-emerald-900/70 border border-emerald-900/10'
          }`}
        >
          3. Cocokkan Solusi ({Object.keys(matchLocked).length}/3)
        </span>
      </div>

      {/* STEP 1: OBSERVATION */}
      {step === 'observasi' && (
        <div className="space-y-4">
          <CharacterBubble
            character="raka"
            mood="penasaran"
            message={`Halo ${isAlreadyCompleted ? 'kembali' : 'Detektif Air'}! Amati sungai Desa Green Valley di bawah ini. Temukan dan klik 4 objek penyebab pencemaran air pada gambar!`}
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Interactive River Image */}
            <div className="relative overflow-hidden rounded-2xl border border-emerald-900/15 bg-slate-900 lg:col-span-8">
              <div className="relative aspect-video w-full">
                <img
                  src={ASSETS.valleyPolluted}
                  alt="Sungai Green Valley yang tercemar sampah"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />

                {HOTSPOTS.map((spot, idx) => {
                  const isFound = foundSpots.includes(spot.id);
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => handleSpotClick(spot)}
                      style={{ left: spot.x, top: spot.y }}
                      aria-label={`Periksa ${spot.label}`}
                      className={`cursor-pointer absolute -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border-2 font-mono text-xs font-extrabold shadow-lg transition-transform duration-150 hover:scale-110 ${
                        isFound
                          ? 'border-white bg-emerald-600 text-white'
                          : 'border-white bg-[#EA580C] text-white'
                      }`}
                    >
                      {isFound ? <CheckCircle2 className="h-5 w-5" /> : <Search className="h-4 w-4" />}
                      <span className="sr-only">Titik {idx + 1}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Observation Log */}
            <div className="flex flex-col justify-between rounded-2xl border border-emerald-900/12 bg-white p-5 lg:col-span-4">
              <div>
                <h2 className="font-display text-base font-extrabold text-[#14532D]">
                  Catatan Temuan ({foundSpots.length} / 4)
                </h2>
                <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50/70 p-3.5 text-xs leading-relaxed text-sky-950">
                  {activeSpotNote}
                </div>

                <ul className="mt-4 space-y-2">
                  {HOTSPOTS.map((spot) => {
                    const isFound = foundSpots.includes(spot.id);
                    return (
                      <li
                        key={spot.id}
                        className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold ${
                          isFound
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                            : 'border-emerald-900/10 bg-[#F6FAF7] text-emerald-950/55'
                        }`}
                      >
                        {isFound ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        ) : (
                          <Search className="h-3.5 w-3.5 shrink-0 text-emerald-900/40" />
                        )}
                        <span>{isFound ? spot.label : 'Belum ditemukan — klik ikon pada gambar'}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <button
                type="button"
                disabled={foundSpots.length < 4}
                onClick={() => {
                  playTone('click', soundEnabled);
                  setStep('kuis');
                }}
                className="cursor-pointer mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-emerald-950/20 disabled:text-emerald-950/45"
              >
                <span>Lanjut ke Analisis Masalah</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: MULTIPLE CHOICE QUIZ */}
      {step === 'kuis' && (
        <div className="space-y-4">
          <CharacterBubble
            character="naya"
            mood="berpikir"
            tone={quizFeedback.startsWith('Belum') ? 'warning' : quizFeedback ? 'success' : 'neutral'}
            message={
              quizFeedback ||
              'Bagus! Sekarang jawab 3 pertanyaan di bawah ini untuk memastikan pemahamanmu tentang pencemaran air dan teks prosedur.'
            }
          />

          <div className="space-y-4">
            {QUIZ_QUESTIONS.map((q, qIdx) => {
              const solved = Boolean(quizSolved[q.id]);
              const selected = quizAnswers[q.id];

              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-emerald-900/12 bg-white p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-bold text-[#14532D] sm:text-base">
                      {qIdx + 1}. {q.question}
                    </h3>
                    {solved && (
                      <span className="flex shrink-0 items-center gap-1 text-xs font-bold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Benar</span>
                      </span>
                    )}
                  </div>

                  <div className="mt-3 space-y-2">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = selected === oIdx;
                      const isCorrectOption = solved && oIdx === q.correctIndex;
                      const isWrongSelected = !solved && isSelected && oIdx !== q.correctIndex;

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={solved}
                          onClick={() => handleAnswerQuiz(q.id, oIdx)}
                          className={`cursor-pointer flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                            isCorrectOption
                              ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-950'
                              : isWrongSelected
                                ? 'border-orange-400 bg-orange-50 text-orange-950'
                                : 'border-emerald-900/12 bg-[#F6FAF7] hover:border-sky-400 hover:bg-sky-50/60'
                          }`}
                        >
                          <span className="font-mono text-xs font-bold text-emerald-900/65">
                            {String.fromCharCode(65 + oIdx)}.
                          </span>
                          <span className="flex-1">{opt}</span>
                          {isWrongSelected && <AlertCircle className="h-4 w-4 shrink-0 text-orange-600" />}
                          {isCorrectOption && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={!allQuizSolved}
              onClick={() => {
                playTone('click', soundEnabled);
                setStep('cocokkan');
              }}
              className="cursor-pointer flex items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-sm font-bold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-emerald-950/20 disabled:text-emerald-950/45"
            >
              <span>Lanjut ke Tantangan Pencocokan</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: MATCH PROBLEM & SOLUTION */}
      {step === 'cocokkan' && (
        <div className="space-y-4">
          <CharacterBubble
            character="raka"
            mood="semangat"
            tone={matchFeedback.includes('Hebat') ? 'success' : matchFeedback.includes('Belum') ? 'warning' : 'neutral'}
            message={matchFeedback}
          />

          <div className="rounded-2xl border border-emerald-900/12 bg-white p-5">
            <DragDropBoard
              items={MATCH_ITEMS}
              slots={MATCH_SLOTS}
              assignments={matchAssignments}
              lockedCorrectSlots={matchLocked}
              onAssign={handleAssignMatch}
              sourceHeading="Solusi yang Tersedia"
              targetHeading="Masalah Pencemaran di Green Valley"
            />
          </div>
        </div>
      )}

      {/* STEP 4: LEVEL COMPLETE */}
      {step === 'selesai' && (
        <div className="rounded-3xl border border-emerald-300 bg-white p-6 sm:p-8">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
              <Award className="h-9 w-9" />
            </div>
            <div className="flex-1">
              <div className="text-xs font-bold text-emerald-700">Level 1 Selesai!</div>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-[#14532D]">
                Hebat! Kamu berhasil menemukan masalah pencemaran air!
              </h2>
              <p className="mt-1.5 text-sm text-emerald-950/80">
                Kamu telah meraih <span className="font-bold text-[#EA580C]">+100 XP</span> dan
                Lencana <span className="font-bold text-[#14532D]">Detektif Air</span>. Level 2:
                Laboratorium STEAM kini telah terbuka!
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onNextLevel}
              className="cursor-pointer flex items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-sm font-bold text-white hover:bg-orange-600"
            >
              <span>Lanjut ke Level 2: Laboratorium STEAM</span>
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
