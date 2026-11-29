import React, { useState } from 'react';
import {
  X,
  BookOpen,
  Compass,
  Info,
  Award,
  Volume2,
  VolumeX,
  RotateCcw,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import {
  BADGE_LIST,
  MATERI_RINGKAS,
  STEAM_INTEGRATION,
  STORYBOARD_SUMMARY,
} from '../data/mpiData';
import { GameState } from '../types/game';

interface ModalWrapperProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

const ModalWrapper: React.FC<ModalWrapperProps> = ({ title, onClose, children }) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1D13]/60 p-4 backdrop-blur-xs"
    role="dialog"
    aria-modal="true"
  >
    <div className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-emerald-900/15 bg-white shadow-xl">
      <div className="flex items-center justify-between border-b border-emerald-900/10 px-5 py-4">
        <h3 className="font-display text-lg font-bold text-[#14532D] sm:text-xl">{title}</h3>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup jendela"
          className="cursor-pointer rounded-lg border border-emerald-900/15 p-1.5 text-emerald-900/70 hover:bg-emerald-50 hover:text-[#14532D]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="overflow-y-auto p-5 sm:p-6">{children}</div>
    </div>
  </div>
);

export const PetunjukModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <ModalWrapper title="Petunjuk Penggunaan MPI" onClose={onClose}>
    <div className="space-y-4 text-sm leading-relaxed text-[#11241A]">
      <div className="flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50/70 p-4">
        <Compass className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" />
        <div>
          <p className="font-bold text-sky-950">Alur Petualangan 5 Level + Misi Akhir</p>
          <p className="mt-1 text-sky-900/85">
            Kamu berperan sebagai Green Innovator yang membantu Desa Green Valley mengatasi pencemaran air. Selesaikan Level 1 sampai Level 5 secara berurutan untuk membuka Misi Akhir dan mendapatkan gelar Master Green Innovator.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-900/12 p-4">
          <p className="font-bold text-[#14532D]">1. Cara Bermain Drag-and-Drop</p>
          <p className="mt-1 text-emerald-950/80">
            Pada laptop, seret kartu menggunakan mouse ke kotak tujuan. Pada layar sentuh (HP/tablet), kamu dapat menyeret kartu dengan jari atau mengetuk kartu terlebih dahulu lalu mengetuk kotak tujuan.
          </p>
        </div>
        <div className="rounded-xl border border-emerald-900/12 p-4">
          <p className="font-bold text-[#14532D]">2. Sistem XP, Koin, & Lencana</p>
          <p className="mt-1 text-emerald-950/80">
            Setiap aktivitas yang diselesaikan memberi XP dan koin eco. Jika jawaban masih keliru, baca petunjuk dari Raka, Naya, atau Bimo lalu perbaiki jawabanmu.
          </p>
        </div>
        <div className="rounded-xl border border-emerald-900/12 p-4">
          <p className="font-bold text-[#14532D]">3. Penyimpanan Progres Otomatis</p>
          <p className="mt-1 text-emerald-950/80">
            Seluruh kemajuan permainan, teks prosedur yang kamu tulis, dan jawaban refleksi tersimpan otomatis di peramban perangkat ini selama tidak di-reset.
          </p>
        </div>
        <div className="rounded-xl border border-emerald-900/12 p-4">
          <p className="font-bold text-[#14532D]">4. Keselamatan Eksperimen</p>
          <p className="mt-1 text-emerald-950/80">
            Air hasil alat penyaring sederhana hanya membantu menyaring partikel kotoran fisik. Jangan langsung diminum tanpa perebusan dan pengujian keamanan yang sesuai.
          </p>
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer rounded-xl bg-[#14532D] px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-800"
        >
          Saya Mengerti
        </button>
      </div>
    </div>
  </ModalWrapper>
);

export const MateriModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <ModalWrapper title="Ringkasan Materi: Teks Prosedur & Filtrasi Air" onClose={onClose}>
    <div className="space-y-4">
      {MATERI_RINGKAS.map((section) => (
        <div key={section.title} className="rounded-xl border border-emerald-900/12 bg-[#F6FAF7] p-4">
          <div className="flex items-center gap-2 font-bold text-[#14532D]">
            <BookOpen className="h-4 w-4 shrink-0 text-emerald-700" />
            <span>{section.title}</span>
          </div>
          <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#11241A]">
            {section.points.map((pt, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </ModalWrapper>
);

export const TentangMpiModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [tab, setTab] = useState<'identitas' | 'steam' | 'storyboard'>('identitas');

  return (
    <ModalWrapper title="Tentang MPI & Rancangan Pembelajaran" onClose={onClose}>
      <div className="mb-4 flex flex-wrap gap-1.5 rounded-xl bg-[#F0F7F3] p-1">
        <button
          type="button"
          onClick={() => setTab('identitas')}
          className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
            tab === 'identitas' ? 'bg-white text-[#14532D] shadow-xs' : 'text-emerald-900/70 hover:text-[#14532D]'
          }`}
        >
          Identitas Media
        </button>
        <button
          type="button"
          onClick={() => setTab('steam')}
          className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
            tab === 'steam' ? 'bg-white text-[#14532D] shadow-xs' : 'text-emerald-900/70 hover:text-[#14532D]'
          }`}
        >
          Pendekatan STEAM
        </button>
        <button
          type="button"
          onClick={() => setTab('storyboard')}
          className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
            tab === 'storyboard' ? 'bg-white text-[#14532D] shadow-xs' : 'text-emerald-900/70 hover:text-[#14532D]'
          }`}
        >
          Storyboard 10 Layar
        </button>
      </div>

      {tab === 'identitas' && (
        <div className="space-y-4 text-sm text-[#11241A]">
          <div className="flex items-start gap-3 rounded-xl border border-emerald-900/12 bg-[#F6FAF7] p-4">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#14532D]" />
            <div>
              <p className="font-bold text-[#14532D]">Green Innovation: Teknologi Penjernih Air</p>
              <p className="mt-1 text-emerald-950/80">
                Petualangan Green Innovator: Belajar Teks Prosedur melalui Tantangan STEAM.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-900/12 p-3.5">
              <div className="text-xs font-medium text-emerald-900/65">Mata Pelajaran & Jenjang</div>
              <div className="mt-1 font-bold text-[#14532D]">Bahasa Indonesia · SMP Kelas IX</div>
            </div>
            <div className="rounded-xl border border-emerald-900/12 p-3.5">
              <div className="text-xs font-medium text-emerald-900/65">Materi Pokok & Model</div>
              <div className="mt-1 font-bold text-[#14532D]">Teks Prosedur · Game-Based Learning</div>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-900/12 p-4">
            <p className="font-bold text-[#14532D]">Tujuan Pembelajaran</p>
            <ul className="mt-2 grid grid-cols-1 gap-1.5 text-xs leading-relaxed text-emerald-950/85 sm:grid-cols-2">
              <li>1. Memahami pengertian dan tujuan teks prosedur.</li>
              <li>2. Mengidentifikasi struktur teks prosedur.</li>
              <li>3. Mengidentifikasi kaidah kebahasaan teks prosedur.</li>
              <li>4. Mengenali penerapan teks prosedur dalam kehidupan.</li>
              <li>5. Memahami urutan langkah pembuatan alat penyaring air.</li>
              <li>6. Menghitung kebutuhan bahan & analisis hasil pengujian.</li>
              <li>7. Menulis teks prosedur secara runtut dan logis.</li>
              <li>8. Menumbuhkan sikap kreatif, kritis, dan peduli lingkungan.</li>
            </ul>
          </div>
        </div>
      )}

      {tab === 'steam' && (
        <div className="space-y-2.5">
          {STEAM_INTEGRATION.map((item) => (
            <div
              key={item.letter}
              className="flex items-start gap-3.5 rounded-xl border border-emerald-900/12 p-3.5"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#14532D] font-display text-base font-extrabold text-white">
                {item.letter}
              </div>
              <div>
                <div className="text-sm font-bold text-[#14532D]">{item.title}</div>
                <p className="mt-0.5 text-xs leading-relaxed text-emerald-950/80">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'storyboard' && (
        <div className="space-y-2">
          {STORYBOARD_SUMMARY.map((row) => (
            <div
              key={row.no}
              className="flex items-start gap-3 rounded-xl border border-emerald-900/10 bg-[#F6FAF7] p-3 text-xs"
            >
              <span className="font-mono font-bold text-[#EA580C] tabular-nums">
                {String(row.no).padStart(2, '0')}.
              </span>
              <div>
                <div className="font-bold text-[#14532D]">{row.name}</div>
                <div className="mt-0.5 text-emerald-950/75">{row.role}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </ModalWrapper>
  );
};

interface ProfilModalProps {
  gameState: GameState;
  onUpdateName: (name: string) => void;
  onToggleSound: () => void;
  onResetGame: () => void;
  onClose: () => void;
}

export const ProfilModal: React.FC<ProfilModalProps> = ({
  gameState,
  onUpdateName,
  onToggleSound,
  onResetGame,
  onClose,
}) => {
  const [nameInput, setNameInput] = useState(gameState.playerName);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim() || 'Green Innovator';
    onUpdateName(cleaned);
  };

  return (
    <ModalWrapper title="Profil & Koleksi Lencana Green Innovator" onClose={onClose}>
      <div className="space-y-5">
        <form onSubmit={handleSaveName} className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor="player-name-input" className="block text-xs font-bold text-[#14532D]">
              Nama Peserta Didik
            </label>
            <input
              id="player-name-input"
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              maxLength={40}
              className="mt-1 w-full rounded-xl border border-emerald-900/20 px-3.5 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              placeholder="Masukkan namamu"
            />
          </div>
          <button
            type="submit"
            className="cursor-pointer rounded-xl bg-[#14532D] px-4 py-2 text-sm font-bold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            Simpan Nama
          </button>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-900/12 bg-[#F6FAF7] p-3.5 text-sm">
          <div>
            <span className="font-bold text-[#14532D]">Efek Suara Permainan</span>
            <p className="text-xs text-emerald-900/70">Suara umpan balik jawaban dan simulasi air</p>
          </div>
          <button
            type="button"
            onClick={onToggleSound}
            className="cursor-pointer flex items-center gap-2 rounded-xl border border-emerald-900/15 bg-white px-3.5 py-2 text-xs font-bold text-[#14532D] hover:bg-emerald-50"
          >
            {gameState.soundEnabled ? (
              <>
                <Volume2 className="h-4 w-4 text-emerald-700" />
                <span>Suara Aktif</span>
              </>
            ) : (
              <>
                <VolumeX className="h-4 w-4 text-emerald-900/50" />
                <span>Suara Nonaktif</span>
              </>
            )}
          </button>
        </div>

        <div>
          <h4 className="mb-2.5 flex items-center gap-2 text-sm font-bold text-[#14532D]">
            <Award className="h-4 w-4 text-[#EA580C]" />
            <span>Daftar Lencana ({gameState.badges.length} / {BADGE_LIST.length})</span>
          </h4>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {BADGE_LIST.map((badge) => {
              const earned = gameState.badges.includes(badge.name);
              return (
                <div
                  key={badge.id}
                  className={`flex items-start gap-3 rounded-xl border p-3 ${
                    earned
                      ? 'border-emerald-300 bg-emerald-50/70'
                      : 'border-emerald-900/10 bg-white opacity-70'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {earned ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    ) : (
                      <Lock className="h-5 w-5 text-emerald-900/40" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-emerald-900/65">
                      {badge.levelLabel} · {badge.xpReward} XP
                    </div>
                    <div className="text-sm font-bold text-[#14532D]">{badge.name}</div>
                    <p className="mt-0.5 text-xs text-emerald-950/75">{badge.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border-t border-emerald-900/10 pt-4">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="cursor-pointer flex items-center gap-2 text-xs font-bold text-red-700 hover:text-red-800"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Ulangi Permainan dari Awal</span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-xs">
              <span className="font-semibold text-red-900">
                Yakin ingin menghapus semua XP, lencana, dan progres level?
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="cursor-pointer rounded-lg border border-red-200 bg-white px-3 py-1.5 font-bold text-red-900"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetGame();
                    setConfirmReset(false);
                    onClose();
                  }}
                  className="cursor-pointer rounded-lg bg-red-700 px-3 py-1.5 font-bold text-white hover:bg-red-800"
                >
                  Ya, Reset Progres
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </ModalWrapper>
  );
};
