import React from 'react';
import {
  Lock,
  CheckCircle2,
  ArrowRight,
  Award,
  Coins,
  Sparkles,
  BookOpen,
  HelpCircle,
  User,
  Video,
  Trophy,
  MessageSquareHeart,
} from 'lucide-react';
import { ASSETS, BADGE_LIST, LEVEL_META } from '../data/mpiData';
import { GameState, ScreenId } from '../types/game';

interface DashboardScreenProps {
  gameState: GameState;
  onSelectScreen: (screen: ScreenId) => void;
  onOpenModal: (modal: 'materi' | 'petunjuk' | 'tentang' | 'profil') => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  gameState,
  onSelectScreen,
  onOpenModal,
}) => {
  const completedLevelsCount = Object.values(gameState.levels).filter((l) => l.completed).length;
  const totalMilestones = 6; // 5 levels + final mission
  const completedMilestones =
    completedLevelsCount + (gameState.finalProject.submitted ? 1 : 0);
  const progressPercent = Math.round((completedMilestones / totalMilestones) * 100);

  const getRankLabel = () => {
    if (progressPercent >= 90) return 'Master Green Innovator';
    if (progressPercent >= 65) return 'Junior Engineer Aktif';
    if (progressPercent >= 30) return 'Peneliti Muda Green Valley';
    return 'Calon Green Innovator';
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
      {/* Top Hero Profile & Progress Strip */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Raka Profile Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-emerald-900/12 bg-white p-5 lg:col-span-5">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-emerald-900/15 bg-emerald-50 sm:h-20 sm:w-20">
              <img
                src={ASSETS.raka}
                alt="Raka - Green Innovator"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-medium text-emerald-900/65">
                Green Innovator · Kelas IX SMP
              </div>
              <h2 className="truncate font-display text-xl font-extrabold text-[#14532D]">
                {gameState.playerName}
              </h2>
              <div className="mt-0.5 text-xs font-semibold text-sky-800">{getRankLabel()}</div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-emerald-900/10 pt-4">
            <div>
              <div className="flex items-center gap-1 text-xs text-emerald-900/65">
                <Sparkles className="h-3.5 w-3.5 text-[#EA580C]" />
                <span>Total XP</span>
              </div>
              <div className="mt-0.5 font-mono text-lg font-bold text-[#14532D] tabular-nums">
                {gameState.xp}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1 text-xs text-emerald-900/65">
                <Coins className="h-3.5 w-3.5 text-amber-600" />
                <span>Koin Eco</span>
              </div>
              <div className="mt-0.5 font-mono text-lg font-bold text-[#14532D] tabular-nums">
                {gameState.coins}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1 text-xs text-emerald-900/65">
                <Award className="h-3.5 w-3.5 text-sky-700" />
                <span>Lencana</span>
              </div>
              <div className="mt-0.5 font-mono text-lg font-bold text-[#14532D] tabular-nums">
                {gameState.badges.length}/{BADGE_LIST.length}
              </div>
            </div>
          </div>
        </div>

        {/* Adventure Progress & Quick Functional Buttons */}
        <div className="flex flex-col justify-between rounded-2xl border border-emerald-900/12 bg-white p-5 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h1 className="font-display text-xl font-extrabold text-[#14532D] sm:text-2xl">
                  Peta Misi Desa Green Valley
                </h1>
                <p className="mt-1 text-sm text-emerald-950/75">
                  Selesaikan misi secara bertahap untuk menjernihkan sungai dan menyusun teks
                  prosedur terbaikmu.
                </p>
              </div>
              <span className="font-mono text-lg font-bold text-[#EA580C] tabular-nums">
                {progressPercent}%
              </span>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-emerald-950/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-sky-500 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="mt-1.5 flex justify-between text-xs text-emerald-900/65 tabular-nums">
              <span>{completedMilestones} dari 6 misi utama selesai</span>
              <span>Maksimal 1.200 XP</span>
            </div>
          </div>

          {/* Functional Quick Actions */}
          <div className="mt-5 flex flex-wrap gap-2.5 border-t border-emerald-900/10 pt-4">
            <button
              type="button"
              onClick={() => onOpenModal('materi')}
              className="cursor-pointer flex items-center gap-2 rounded-xl border border-emerald-900/15 bg-[#F6FAF7] px-3.5 py-2 text-xs font-bold text-[#14532D] hover:bg-emerald-100/70"
            >
              <BookOpen className="h-4 w-4 text-emerald-700" />
              <span>Buka Materi</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('petunjuk')}
              className="cursor-pointer flex items-center gap-2 rounded-xl border border-emerald-900/15 bg-[#F6FAF7] px-3.5 py-2 text-xs font-bold text-[#14532D] hover:bg-emerald-100/70"
            >
              <HelpCircle className="h-4 w-4 text-sky-700" />
              <span>Petunjuk Bermain</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('profil')}
              className="cursor-pointer flex items-center gap-2 rounded-xl border border-emerald-900/15 bg-[#F6FAF7] px-3.5 py-2 text-xs font-bold text-[#14532D] hover:bg-emerald-100/70"
            >
              <User className="h-4 w-4 text-orange-700" />
              <span>Profil & Lencana</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('tentang')}
              className="cursor-pointer flex items-center gap-2 rounded-xl border border-emerald-900/15 bg-[#F6FAF7] px-3.5 py-2 text-xs font-bold text-[#14532D] hover:bg-emerald-100/70"
            >
              <span>Rancangan Guru & STEAM</span>
            </button>
          </div>
        </div>
      </div>

      {/* 5 Adventure Levels Map */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-extrabold text-[#14532D]">
            Jalur Tantangan (Level 1 – Level 5)
          </h2>
          <span className="text-xs font-medium text-emerald-900/65">
            Level terbuka berurutan setelah level sebelumnya selesai
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {LEVEL_META.map((lvl) => {
            const key = `level${lvl.num}` as keyof GameState['levels'];
            const record = gameState.levels[key];
            const isUnlocked = lvl.num <= gameState.unlockedUpTo;
            const isCompleted = record.completed;

            return (
              <div
                key={lvl.num}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-all duration-150 ${
                  isCompleted
                    ? 'border-emerald-300 bg-white'
                    : isUnlocked
                      ? 'border-orange-300 bg-white shadow-sm'
                      : 'border-emerald-900/10 bg-[#EEF4F0] opacity-80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="text-emerald-900/70">{lvl.steam}</span>
                    {isCompleted ? (
                      <span className="flex items-center gap-1 font-bold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Selesai</span>
                      </span>
                    ) : isUnlocked ? (
                      <span className="font-bold text-[#EA580C]">Siap Dimainkan</span>
                    ) : (
                      <span className="flex items-center gap-1 text-emerald-950/55">
                        <Lock className="h-3.5 w-3.5" />
                        <span>Terkunci</span>
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-lg font-extrabold text-[#14532D]">
                    {lvl.title}
                  </h3>
                  <p className="mt-1 text-sm text-emerald-950/75">{lvl.subtitle}</p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-emerald-900/70">
                    <span>Pemandu: {lvl.guide}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono font-semibold text-[#EA580C] tabular-nums">
                      +{lvl.xp} XP
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Lencana: {lvl.badge}</span>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-emerald-900/10">
                  {isUnlocked ? (
                    <button
                      type="button"
                      onClick={() => onSelectScreen(lvl.screen)}
                      className={`cursor-pointer flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                        isCompleted
                          ? 'border border-emerald-700/25 bg-emerald-50 text-[#14532D] hover:bg-emerald-100'
                          : 'bg-[#EA580C] text-white hover:bg-orange-600'
                      }`}
                    >
                      <span>{isCompleted ? 'Mainkan Ulang' : 'Mulai Misi'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <div className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-900/10 bg-white/60 px-4 py-2.5 text-xs font-semibold text-emerald-950/55">
                      <Lock className="h-3.5 w-3.5" />
                      <span>Selesaikan Level {lvl.num - 1} dahulu</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Layar 8: Final Mission Card */}
          <div
            className={`flex flex-col justify-between rounded-2xl border p-5 ${
              gameState.finalProject.submitted
                ? 'border-emerald-300 bg-white'
                : gameState.unlockedUpTo >= 6
                  ? 'border-sky-300 bg-white shadow-sm'
                  : 'border-emerald-900/10 bg-[#EEF4F0] opacity-80'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <span className="text-sky-800">Proyek Nyata STEAM</span>
                {gameState.finalProject.submitted ? (
                  <span className="flex items-center gap-1 font-bold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Tersimpan</span>
                  </span>
                ) : gameState.unlockedUpTo >= 6 ? (
                  <span className="font-bold text-sky-700">Terbuka</span>
                ) : (
                  <span className="flex items-center gap-1 text-emerald-950/55">
                    <Lock className="h-3.5 w-3.5" />
                    <span>Terkunci</span>
                  </span>
                )}
              </div>

              <h3 className="mt-2 font-display text-lg font-extrabold text-[#14532D]">
                Misi Akhir – Create Your Tutorial
              </h3>
              <p className="mt-1 text-sm text-emerald-950/75">
                Buat alat penyaring air nyata, catat uji coba, dan kumpulkan tautan video tutorial.
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-2 text-xs text-emerald-900/70">
                <span>Pemandu: Raka</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono font-semibold text-[#EA580C] tabular-nums">
                  +300 XP Bonus
                </span>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-emerald-900/10">
              {gameState.unlockedUpTo >= 6 ? (
                <button
                  type="button"
                  onClick={() => onSelectScreen('final_mission')}
                  className="cursor-pointer flex w-full items-center justify-center gap-2 rounded-xl bg-sky-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-sky-800"
                >
                  <Video className="h-4 w-4" />
                  <span>{gameState.finalProject.submitted ? 'Lihat Proyek' : 'Buka Misi Akhir'}</span>
                </button>
              ) : (
                <div className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-900/10 bg-white/60 px-4 py-2.5 text-xs font-semibold text-emerald-950/55">
                  <Lock className="h-3.5 w-3.5" />
                  <span>Selesaikan Level 5 dahulu</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Result Screen & Reflection Screen Shortcuts */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => onSelectScreen('result')}
          className="cursor-pointer flex items-center justify-between rounded-2xl border border-emerald-900/12 bg-white p-5 text-left transition-colors hover:border-emerald-700/35 hover:bg-emerald-50/40"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-base font-bold text-[#14532D]">
                Layar Hasil Permainan & Rekap Nilai
              </div>
              <div className="text-xs text-emerald-900/70">
                Lihat total XP, persentase keberhasilan, lencana, dan rincian skor setiap level.
              </div>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-emerald-800" />
        </button>

        <button
          type="button"
          onClick={() => onSelectScreen('reflection')}
          className="cursor-pointer flex items-center justify-between rounded-2xl border border-emerald-900/12 bg-white p-5 text-left transition-colors hover:border-emerald-700/35 hover:bg-emerald-50/40"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
              <MessageSquareHeart className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-base font-bold text-[#14532D]">
                Refleksi Akhir & Sertifikat Green Innovator
              </div>
              <div className="text-xs text-emerald-900/70">
                Jawab 4 pertanyaan refleksi lingkungan dan selesaikan petualangan Green Valley.
              </div>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-emerald-800" />
        </button>
      </div>
    </div>
  );
};
