import React, { useState } from 'react';
import {
  Trophy,
  Award,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { ASSETS, BADGE_LIST, LEVEL_META } from '../data/mpiData';
import { GameState } from '../types/game';
import { CharacterBubble } from '../components/CharacterBubble';

interface ResultScreenProps {
  gameState: GameState;
  onBackDashboard: () => void;
  onGoReflection: () => void;
  onResetGame: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  gameState,
  onBackDashboard,
  onGoReflection,
  onResetGame,
}) => {
  const [showDetail, setShowDetail] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const levelEntries = LEVEL_META.map((meta) => {
    const key = `level${meta.num}` as keyof GameState['levels'];
    return {
      meta,
      record: gameState.levels[key],
    };
  });

  const totalCorrect = levelEntries.reduce((acc, item) => acc + item.record.correctCount, 0);
  const totalAttempts = levelEntries.reduce((acc, item) => acc + item.record.totalAttempts, 0);
  const completedCount =
    levelEntries.filter((i) => i.record.completed).length +
    (gameState.finalProject.submitted ? 1 : 0);

  // Calculate genuine percentage score (0-100) from XP earned (60%) + accuracy (40%)
  const xpRatio = Math.min(1, gameState.xp / 1200);
  const accuracyRatio = totalAttempts > 0 ? Math.min(1, totalCorrect / totalAttempts) : 0;
  const rawPercent =
    completedCount === 0 && totalAttempts === 0
      ? 0
      : Math.round((xpRatio * 0.65 + accuracyRatio * 0.35) * 100);
  const successPercent = Math.min(100, Math.max(0, rawPercent));

  const getPredicate = (score: number) => {
    if (score >= 90) return 'Master Green Innovator';
    if (score >= 80) return 'Expert Green Innovator';
    if (score >= 70) return 'Junior Green Innovator';
    return 'Keep Learning';
  };

  const predicate = getPredicate(successPercent);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
      {/* Victory & Score Hero */}
      <div className="rounded-3xl border border-emerald-900/12 bg-white p-6 sm:p-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="flex flex-col items-center text-center lg:col-span-4">
            <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-100 to-orange-100 text-[#EA580C] shadow-xs">
              <Trophy className="h-12 w-12" />
            </div>
            <div className="mt-3 text-xs font-semibold text-emerald-900/65">
              Predikat Akhir · {gameState.playerName}
            </div>
            <h1 className="mt-1 font-display text-2xl font-extrabold text-[#14532D]">
              {predicate}
            </h1>
            <div className="mt-1 text-xs font-medium text-emerald-900/70">
              {completedCount} dari 6 misi diselesaikan
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-8">
            <div className="rounded-2xl border border-emerald-900/10 bg-[#F6FAF7] p-4">
              <div className="text-xs font-medium text-emerald-900/65">Total XP</div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-[#EA580C] tabular-nums">
                {gameState.xp}
              </div>
              <div className="text-[11px] text-emerald-900/60 tabular-nums">dari 1.200 XP</div>
            </div>

            <div className="rounded-2xl border border-emerald-900/10 bg-[#F6FAF7] p-4">
              <div className="text-xs font-medium text-emerald-900/65">Jawaban Benar</div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-[#14532D] tabular-nums">
                {totalCorrect}
              </div>
              <div className="text-[11px] text-emerald-900/60 tabular-nums">
                dari {totalAttempts} percobaan
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-900/10 bg-[#F6FAF7] p-4">
              <div className="text-xs font-medium text-emerald-900/65">Keberhasilan</div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-sky-700 tabular-nums">
                {successPercent}%
              </div>
              <div className="text-[11px] text-emerald-900/60">Skor terhitung otomatis</div>
            </div>

            <div className="rounded-2xl border border-emerald-900/10 bg-[#F6FAF7] p-4">
              <div className="text-xs font-medium text-emerald-900/65">Lencana</div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-[#14532D] tabular-nums">
                {gameState.badges.length}/{BADGE_LIST.length}
              </div>
              <div className="text-[11px] text-emerald-900/60">Lencana diperoleh</div>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <CharacterBubble
            character="raka"
            mood={successPercent >= 70 ? 'bangga' : 'semangat'}
            tone={successPercent >= 70 ? 'success' : 'info'}
            message={
              completedCount === 6
                ? `Selamat ${gameState.playerName}! Kamu meraih predikat ${predicate} dengan skor ${successPercent}% dan mengumpulkan ${gameState.xp} XP. Lanjutkan ke Layar Refleksi untuk menutup petualanganmu!`
                : `Bagus ${gameState.playerName}! Progresmu saat ini ${successPercent}% (${predicate}). Kamu dapat melanjutkan level yang tersisa dari Dashboard atau melihat rincian pencapaian di bawah ini.`
            }
          />
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-emerald-900/10 pt-5">
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setShowDetail((v) => !v)}
              className="cursor-pointer flex items-center gap-2 rounded-xl border border-emerald-900/15 bg-[#F6FAF7] px-4 py-2.5 text-xs font-bold text-[#14532D] hover:bg-emerald-100"
            >
              {showDetail ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              <span>{showDetail ? 'Tutup Detail Hasil' : 'Lihat Detail Hasil'}</span>
            </button>

            <button
              type="button"
              onClick={() => setConfirmReset((v) => !v)}
              className="cursor-pointer flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-bold text-red-800 hover:bg-red-100"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Ulangi Permainan</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onBackDashboard}
              className="cursor-pointer flex items-center gap-2 rounded-xl border border-emerald-900/15 bg-white px-4 py-2.5 text-xs font-bold text-[#14532D] hover:bg-emerald-50"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Dashboard</span>
            </button>
            <button
              type="button"
              onClick={onGoReflection}
              className="cursor-pointer flex items-center gap-2 rounded-xl bg-[#EA580C] px-5 py-2.5 text-xs font-bold text-white hover:bg-orange-600"
            >
              <span>Lanjut ke Refleksi Akhir</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {confirmReset && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-xs">
            <span className="font-bold text-red-900">
              Konfirmasi: Mengulang permainan akan mengatur ulang seluruh XP, lencana, dan progres level ke awal.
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
                  setConfirmReset(false);
                  onResetGame();
                }}
                className="cursor-pointer rounded-lg bg-red-700 px-3 py-1.5 font-bold text-white hover:bg-red-800"
              >
                Ya, Ulangi Sekarang
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Earned Badges Grid */}
      <div className="rounded-2xl border border-emerald-900/12 bg-white p-5">
        <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-extrabold text-[#14532D]">
          <Award className="h-5 w-5 text-[#EA580C]" />
          <span>Rekap Lencana Green Innovator</span>
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {BADGE_LIST.map((b) => {
            const has = gameState.badges.includes(b.name);
            return (
              <div
                key={b.id}
                className={`flex items-start gap-3 rounded-xl border p-3.5 ${
                  has ? 'border-emerald-300 bg-emerald-50/60' : 'border-emerald-900/10 bg-[#F6FAF7] opacity-65'
                }`}
              >
                {has ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <Lock className="mt-0.5 h-5 w-5 shrink-0 text-emerald-900/40" />
                )}
                <div>
                  <div className="text-xs font-medium text-emerald-900/65">
                    {b.levelLabel} · {b.xpReward} XP
                  </div>
                  <div className="text-sm font-bold text-[#14532D]">{b.name}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Expandable Detailed Breakdown */}
      {showDetail && (
        <div className="space-y-4 rounded-2xl border border-emerald-900/12 bg-white p-5">
          <h2 className="font-display text-lg font-extrabold text-[#14532D]">
            Rekap Nilai Setiap Level & Detail Aktivitas
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-emerald-900/15 text-emerald-900/65">
                  <th className="py-2.5 pr-4 font-bold">Misi</th>
                  <th className="py-2.5 pr-4 font-bold">Status</th>
                  <th className="py-2.5 pr-4 font-bold">Jawaban Benar</th>
                  <th className="py-2.5 pr-4 font-bold">Total Percobaan</th>
                  <th className="py-2.5 font-bold">XP Diperoleh</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-900/10 tabular-nums">
                {levelEntries.map(({ meta, record }) => (
                  <tr key={meta.num}>
                    <td className="py-3 pr-4 font-bold text-[#14532D]">{meta.title}</td>
                    <td className="py-3 pr-4">
                      {record.completed ? 'Selesai' : 'Belum Selesai'}
                    </td>
                    <td className="py-3 pr-4 font-mono">{record.correctCount}</td>
                    <td className="py-3 pr-4 font-mono">{record.totalAttempts}</td>
                    <td className="py-3 font-mono font-bold text-[#EA580C]">
                      {record.xpEarned} / {record.maxXp} XP
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="py-3 pr-4 font-bold text-[#14532D]">
                    Proyek Akhir – Create Your Tutorial
                  </td>
                  <td className="py-3 pr-4">
                    {gameState.finalProject.submitted ? 'Selesai' : 'Belum Selesai'}
                  </td>
                  <td className="py-3 pr-4 font-mono">
                    {Object.values(gameState.finalProject.checklist).filter(Boolean).length}/5 tugas
                  </td>
                  <td className="py-3 pr-4 font-mono">—</td>
                  <td className="py-3 font-mono font-bold text-[#EA580C]">
                    {gameState.finalProject.submitted ? '300 / 300 XP' : '0 / 300 XP'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {gameState.procedureDraft.judul && (
            <div className="rounded-xl border border-emerald-900/12 bg-[#F6FAF7] p-4 text-xs">
              <div className="font-bold text-[#14532D]">
                Teks Prosedur Karya {gameState.playerName}: {gameState.procedureDraft.judul}
              </div>
              <p className="mt-1 text-emerald-950/80">
                <strong>Tujuan:</strong> {gameState.procedureDraft.tujuan}
              </p>
              {gameState.procedureDraft.teacherScore !== undefined && (
                <p className="mt-1 font-semibold text-sky-900">
                  Nilai Guru: {gameState.procedureDraft.teacherScore}/100{' '}
                  {gameState.procedureDraft.teacherNote
                    ? `— "${gameState.procedureDraft.teacherNote}"`
                    : ''}
                </p>
              )}
            </div>
          )}

          {/* Predicate Guide */}
          <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
            <div className="rounded-lg border border-emerald-900/10 p-2.5">
              <span className="font-mono font-bold">90–100</span>: Master Green Innovator
            </div>
            <div className="rounded-lg border border-emerald-900/10 p-2.5">
              <span className="font-mono font-bold">80–89</span>: Expert Green Innovator
            </div>
            <div className="rounded-lg border border-emerald-900/10 p-2.5">
              <span className="font-mono font-bold">70–79</span>: Junior Green Innovator
            </div>
            <div className="rounded-lg border border-emerald-900/10 p-2.5">
              <span className="font-mono font-bold">&lt; 70</span>: Keep Learning
            </div>
          </div>
        </div>
      )}

      {/* Visual Team Celebration Strip */}
      <div className="grid grid-cols-3 gap-3 rounded-2xl border border-emerald-900/10 bg-white p-4">
        {[
          { src: ASSETS.raka, name: 'Raka', line: 'Bangga melihat kerja kerasmu!' },
          { src: ASSETS.naya, name: 'Naya', line: 'Data uji & ketelitianmu hebat!' },
          { src: ASSETS.bimo, name: 'Bimo', line: 'Rancanganmu siap dipakai warga!' },
        ].map((c) => (
          <div key={c.name} className="flex items-center gap-3">
            <img
              src={c.src}
              alt={c.name}
              referrerPolicy="no-referrer"
              className="h-12 w-12 shrink-0 rounded-xl object-cover object-top"
            />
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#14532D]">{c.name}</div>
              <div className="truncate text-[11px] text-emerald-900/70">{c.line}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
