import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, BookOpen } from 'lucide-react';
import { ASSETS } from '../data/mpiData';
import { CharacterBubble } from '../components/CharacterBubble';
import { DragDropBoard, DragSourceItem, DropTargetSlot } from '../components/DragDropBoard';
import { playTone } from '../utils/sound';

interface Level2Props {
  soundEnabled: boolean;
  onBackDashboard: () => void;
  onComplete: (correctCount: number, totalAttempts: number, totalTasks: number) => void;
  onNextLevel: () => void;
}

const MATERIALS_GALLERY = [
  { id: 'botol', name: 'Botol Plastik Bekas', role: 'Wadah penyaring air yang dipotong bagian bawahnya' },
  { id: 'kerikil', name: 'Kerikil', role: 'Membantu menyaring kotoran berukuran besar' },
  { id: 'pasir-kasar', name: 'Pasir Kasar', role: 'Membantu menyaring partikel yang lebih besar' },
  { id: 'pasir-halus', name: 'Pasir Halus', role: 'Membantu menyaring partikel lebih kecil' },
  { id: 'arang', name: 'Arang Aktif', role: 'Membantu mengurangi sebagian bau dan zat tertentu melalui adsorpsi' },
  { id: 'kapas', name: 'Kapas / Kain Bersih', role: 'Menahan partikel dan membantu menjaga lapisan penyaring' },
];

const MATERIAL_ITEMS: DragSourceItem[] = [
  { id: 'kerikil', label: 'Kerikil' },
  { id: 'pasir-kasar', label: 'Pasir kasar' },
  { id: 'pasir-halus', label: 'Pasir halus' },
  { id: 'arang', label: 'Arang aktif' },
  { id: 'kapas', label: 'Kapas / kain bersih' },
  { id: 'botol', label: 'Botol plastik bekas' },
];

const MATERIAL_SLOTS: DropTargetSlot[] = [
  {
    id: 'fn-kerikil',
    title: 'Membantu menyaring kotoran berukuran besar',
    subtitle: 'Lapisan berpori besar di bagian paling atas',
    acceptsItemId: 'kerikil',
  },
  {
    id: 'fn-pasir-kasar',
    title: 'Membantu menyaring partikel yang lebih besar',
    subtitle: 'Menahan butiran kotoran sedang setelah kerikil',
    acceptsItemId: 'pasir-kasar',
  },
  {
    id: 'fn-pasir-halus',
    title: 'Membantu menyaring partikel lebih kecil',
    subtitle: 'Celah antarbutirannya sangat rapat',
    acceptsItemId: 'pasir-halus',
  },
  {
    id: 'fn-arang',
    title: 'Membantu mengurangi sebagian bau dan zat tertentu melalui adsorpsi',
    subtitle: 'Memiliki pori mikroskopis pengikat bau',
    acceptsItemId: 'arang',
  },
  {
    id: 'fn-kapas',
    title: 'Menahan partikel dan membantu menjaga lapisan penyaring',
    subtitle: 'Diletakkan pada bagian leher botol',
    acceptsItemId: 'kapas',
  },
  {
    id: 'fn-botol',
    title: 'Wadah utama tempat seluruh lapisan bahan penyaring disusun terbalik',
    subtitle: 'Memanfaatkan barang bekas agar ramah lingkungan',
    acceptsItemId: 'botol',
  },
];

const STRUCTURE_ITEMS: DragSourceItem[] = [
  {
    id: 'bagian-langkah',
    label: '1) Potong bagian dasar botol. 2) Masukkan kapas, arang aktif, pasir halus, pasir kasar, lalu kerikil.',
    hint: 'Berisi urutan tindakan yang harus dilakukan',
  },
  {
    id: 'bagian-tujuan',
    label: 'Membuat alat penyaring air sederhana untuk mengurangi kekeruhan air sungai bagi warga desa.',
    hint: 'Menjelaskan hasil atau sasaran kegiatan',
  },
  {
    id: 'bagian-alat',
    label: 'Botol plastik bekas 1,5 L, kerikil, pasir kasar, pasir halus, arang aktif, kapas/kain bersih, gunting.',
    hint: 'Memuat daftar perlengkapan dan bahan',
  },
];

const STRUCTURE_SLOTS: DropTargetSlot[] = [
  {
    id: 'str-1',
    title: 'Bagian 1: TUJUAN',
    subtitle: 'Menjelaskan maksud dan hasil yang ingin dicapai',
    acceptsItemId: 'bagian-tujuan',
  },
  {
    id: 'str-2',
    title: 'Bagian 2: ALAT DAN BAHAN',
    subtitle: 'Merinci perlengkapan serta material yang digunakan',
    acceptsItemId: 'bagian-alat',
  },
  {
    id: 'str-3',
    title: 'Bagian 3: LANGKAH-LANGKAH',
    subtitle: 'Menjelaskan tahapan pengerjaan secara berurutan',
    acceptsItemId: 'bagian-langkah',
  },
];

function renderMaterialSvg(id: string) {
  switch (id) {
    case 'botol':
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10">
          <path d="M18 6h12v5l4 5v24a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3V16l4-5V6z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <line x1="14" y1="24" x2="34" y2="24" stroke="#0369A1" strokeWidth="1.5" strokeDasharray="3 2" />
        </svg>
      );
    case 'kerikil':
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10">
          <ellipse cx="16" cy="28" rx="8" ry="6" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />
          <ellipse cx="30" cy="30" rx="9" ry="6" fill="#CBD5E1" stroke="#475569" strokeWidth="1.5" />
          <ellipse cx="23" cy="20" rx="8" ry="5.5" fill="#64748B" stroke="#334155" strokeWidth="1.5" />
        </svg>
      );
    case 'pasir-kasar':
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10">
          <path d="M8 34c4-12 28-12 32 0H8z" fill="#D97706" opacity="0.85" />
          <circle cx="17" cy="29" r="2" fill="#78350F" />
          <circle cx="24" cy="26" r="2.2" fill="#92400E" />
          <circle cx="31" cy="30" r="2" fill="#78350F" />
          <circle cx="22" cy="31" r="1.8" fill="#B45309" />
        </svg>
      );
    case 'pasir-halus':
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10">
          <path d="M8 35c5-14 27-14 32 0H8z" fill="#FCD34D" stroke="#D97706" strokeWidth="1.5" />
          <circle cx="18" cy="30" r="1" fill="#B45309" />
          <circle cx="24" cy="28" r="1" fill="#B45309" />
          <circle cx="29" cy="31" r="1" fill="#B45309" />
        </svg>
      );
    case 'arang':
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10">
          <polygon points="12,33 16,18 27,16 34,26 28,35" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
          <polygon points="22,22 30,14 38,22 33,31" fill="#334155" stroke="#0F172A" strokeWidth="1.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" className="h-10 w-10">
          <circle cx="18" cy="26" r="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx="28" cy="24" r="9" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx="24" cy="30" r="7" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
        </svg>
      );
  }
}

export const Level2LabSteam: React.FC<Level2Props> = ({
  soundEnabled,
  onBackDashboard,
  onComplete,
  onNextLevel,
}) => {
  const [activity, setActivity] = useState<'bahan' | 'struktur' | 'selesai'>('bahan');
  const [showMateri, setShowMateri] = useState(false);

  // Drag & Drop 1
  const [matAssign, setMatAssign] = useState<Record<string, string | null>>({});
  const [matLocked, setMatLocked] = useState<Record<string, boolean>>({});
  const [matFeedback, setMatFeedback] = useState(
    'Seret nama bahan penyaring air ke fungsi yang sesuai di sebelah kanan!'
  );

  // Drag & Drop 2
  const [strAssign, setStrAssign] = useState<Record<string, string | null>>({});
  const [strLocked, setStrLocked] = useState<Record<string, boolean>>({});
  const [strFeedback, setStrFeedback] = useState(
    'Sekarang susun contoh bagian teks berikut ke dalam urutan struktur Teks Prosedur yang tepat!'
  );

  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const totalTasks = 9; // 6 materials + 3 structures

  const handleAssignMaterial = (slotId: string, itemId: string) => {
    const slot = MATERIAL_SLOTS.find((s) => s.id === slotId);
    if (!slot || matLocked[slotId]) return;

    setTotalAttempts((t) => t + 1);
    if (slot.acceptsItemId === itemId) {
      playTone('correct', soundEnabled);
      setMatAssign((prev) => ({ ...prev, [slotId]: itemId }));
      setMatLocked((prev) => ({ ...prev, [slotId]: true }));
      setCorrectCount((c) => c + 1);
      setMatFeedback(
        `Tepat! ${MATERIAL_ITEMS.find((i) => i.id === itemId)?.label} cocok dengan fungsi tersebut.`
      );
    } else {
      playTone('wrong', soundEnabled);
      setMatFeedback(
        'Belum tepat! Cek kembali galeri bahan di atas: kerikil untuk kotoran besar, arang aktif untuk bau/zat melalui adsorpsi, dan kapas di leher botol.'
      );
    }
  };

  const handleAssignStructure = (slotId: string, itemId: string) => {
    const slot = STRUCTURE_SLOTS.find((s) => s.id === slotId);
    if (!slot || strLocked[slotId]) return;

    setTotalAttempts((t) => t + 1);
    if (slot.acceptsItemId === itemId) {
      playTone('correct', soundEnabled);
      const nextLocked = { ...strLocked, [slotId]: true };
      setStrAssign((prev) => ({ ...prev, [slotId]: itemId }));
      setStrLocked(nextLocked);
      setCorrectCount((c) => c + 1);
      setStrFeedback('Benar sekali! Struktur teks prosedur tersusun logis dan runtut.');

      if (Object.keys(nextLocked).length === STRUCTURE_SLOTS.length) {
        playTone('levelUp', soundEnabled);
        onComplete(correctCount + 1, totalAttempts + 1, totalTasks);
        setTimeout(() => setActivity('selesai'), 450);
      }
    } else {
      playTone('wrong', soundEnabled);
      setStrFeedback(
        'Belum sesuai. Ingat urutan struktur teks prosedur: Tujuan (mengapa dibuat) -> Alat dan Bahan (daftar benda) -> Langkah-langkah (tahapan kerja).'
      );
    }
  };

  const allMaterialsDone = Object.keys(matLocked).length === MATERIAL_SLOTS.length;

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
              Level 2 · Science, Technology & Bahasa Indonesia · Reward 150 XP
            </div>
            <h1 className="font-display text-xl font-extrabold text-[#14532D] sm:text-2xl">
              Laboratorium STEAM: Bahan & Struktur Teks Prosedur
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowMateri((v) => !v)}
          className="cursor-pointer flex items-center gap-2 rounded-xl border border-emerald-900/15 bg-white px-3.5 py-2 text-xs font-bold text-[#14532D] hover:bg-emerald-50"
        >
          <BookOpen className="h-4 w-4 text-emerald-700" />
          <span>{showMateri ? 'Tutup Materi' : 'Materi Struktur Teks'}</span>
        </button>
      </div>

      {/* Lab Banner + Material Gallery */}
      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-emerald-900/12 bg-white p-4 lg:grid-cols-12">
        <div className="relative overflow-hidden rounded-xl lg:col-span-4">
          <img
            src={ASSETS.steamLab}
            alt="Laboratorium STEAM Green Valley"
            referrerPolicy="no-referrer"
            className="h-40 w-full object-cover lg:h-full"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-xs font-bold text-white">
            Laboratorium Pengenalan Bahan Penyaring
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-8">
          {MATERIALS_GALLERY.map((m) => (
            <div
              key={m.id}
              className="flex flex-col items-start rounded-xl border border-emerald-900/10 bg-[#F6FAF7] p-3"
            >
              {renderMaterialSvg(m.id)}
              <div className="mt-1.5 text-xs font-extrabold text-[#14532D]">{m.name}</div>
              <div className="mt-0.5 text-[11px] leading-snug text-emerald-950/75">{m.role}</div>
            </div>
          ))}
        </div>
      </div>

      {showMateri && (
        <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 text-xs leading-relaxed text-sky-950">
          <p className="font-bold">Struktur Teks Prosedur (Bahasa Indonesia Kelas IX):</p>
          <p className="mt-1">
            1) <strong>Tujuan</strong>: menjelaskan maksud pembuatan/penggunaan alat. 2){' '}
            <strong>Alat dan Bahan</strong>: merinci perlengkapan yang diperlukan beserta ukurannya.
            3) <strong>Langkah-langkah</strong>: urutan tindakan logis dari awal sampai selesai.
          </p>
        </div>
      )}

      {/* Activity Tabs */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
        <span
          className={`rounded-lg px-3 py-1.5 ${
            activity === 'bahan' ? 'bg-[#14532D] text-white' : 'bg-white text-emerald-900/70 border border-emerald-900/10'
          }`}
        >
          Aktivitas 1: Cocokkan Bahan & Fungsi ({Object.keys(matLocked).length}/6)
        </span>
        <span
          className={`rounded-lg px-3 py-1.5 ${
            activity === 'struktur' ? 'bg-[#14532D] text-white' : 'bg-white text-emerald-900/70 border border-emerald-900/10'
          }`}
        >
          Aktivitas 2: Susun Struktur Teks Prosedur ({Object.keys(strLocked).length}/3)
        </span>
      </div>

      {activity === 'bahan' && (
        <div className="space-y-4">
          <CharacterBubble
            character="naya"
            mood={matFeedback.startsWith('Belum') ? 'hati-hati' : 'semangat'}
            tone={matFeedback.startsWith('Tepat') ? 'success' : matFeedback.startsWith('Belum') ? 'warning' : 'neutral'}
            message={matFeedback}
          />

          <div className="rounded-2xl border border-emerald-900/12 bg-white p-5">
            <DragDropBoard
              items={MATERIAL_ITEMS}
              slots={MATERIAL_SLOTS}
              assignments={matAssign}
              lockedCorrectSlots={matLocked}
              onAssign={handleAssignMaterial}
              sourceHeading="Bahan Penyaring Air"
              targetHeading="Fungsi dalam Penyaringan"
            />

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                disabled={!allMaterialsDone}
                onClick={() => {
                  playTone('click', soundEnabled);
                  setActivity('struktur');
                }}
                className="cursor-pointer flex items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-sm font-bold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-emerald-950/20 disabled:text-emerald-950/45"
              >
                <span>Lanjut ke Aktivitas 2: Struktur Teks Prosedur</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {activity === 'struktur' && (
        <div className="space-y-4">
          <CharacterBubble
            character="naya"
            mood={strFeedback.startsWith('Belum') ? 'berpikir' : 'semangat'}
            tone={strFeedback.startsWith('Benar') ? 'success' : strFeedback.startsWith('Belum') ? 'warning' : 'neutral'}
            message={strFeedback}
          />

          <div className="rounded-2xl border border-emerald-900/12 bg-white p-5">
            <DragDropBoard
              items={STRUCTURE_ITEMS}
              slots={STRUCTURE_SLOTS}
              assignments={strAssign}
              lockedCorrectSlots={strLocked}
              onAssign={handleAssignStructure}
              sourceHeading="Potongan Teks Prosedur"
              targetHeading="Urutan Struktur Teks Prosedur"
            />
          </div>
        </div>
      )}

      {activity === 'selesai' && (
        <div className="rounded-3xl border border-emerald-300 bg-white p-6 sm:p-8">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <Award className="h-9 w-9" />
            </div>
            <div className="flex-1">
              <div className="text-xs font-bold text-emerald-700">Level 2 Selesai!</div>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-[#14532D]">
                Keren! Kamu kini menguasai fungsi bahan dan struktur teks prosedur!
              </h2>
              <p className="mt-1.5 text-sm text-emerald-950/80">
                Kamu meraih <span className="font-bold text-[#EA580C]">+150 XP</span> dan Lencana{' '}
                <span className="font-bold text-[#14532D]">Ahli Laboratorium</span>. Saatnya merakit
                alat penyaring bersama Bimo di Level 3!
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onNextLevel}
              className="cursor-pointer flex items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-sm font-bold text-white hover:bg-orange-600"
            >
              <span>Lanjut ke Level 3: Engineer Challenge</span>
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
