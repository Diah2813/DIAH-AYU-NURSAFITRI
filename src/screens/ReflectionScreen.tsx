import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Printer, Save, Sparkles } from 'lucide-react';
import { ASSETS } from '../data/mpiData';
import { ReflectionAnswers } from '../types/game';
import { playTone } from '../utils/sound';

interface ReflectionScreenProps {
  soundEnabled: boolean;
  playerName: string;
  xp: number;
  reflection: ReflectionAnswers;
  onUpdateReflection: (refl: ReflectionAnswers) => void;
  onBackDashboard: () => void;
}

const REFLECTION_QUESTIONS = [
  {
    key: 'q1' as const,
    label: '1. Apa hal baru yang kamu pelajari dari permainan ini?',
    placeholder: 'Tuliskan pemahaman barumu tentang teks prosedur maupun teknologi penyaring air...',
  },
  {
    key: 'q2' as const,
    label: '2. Mengapa langkah-langkah dalam teks prosedur harus disusun secara runtut?',
    placeholder: 'Jelaskan akibatnya jika urutan langkah tidak runtut atau terbalik...',
  },
  {
    key: 'q3' as const,
    label: '3. Bagaimana teknologi sederhana dapat membantu mengatasi permasalahan lingkungan?',
    placeholder: 'Berikan pendapatmu berdasarkan eksperimen penyaring air di Green Valley...',
  },
  {
    key: 'q4' as const,
    label: '4. Apa yang akan kamu lakukan untuk menjaga kebersihan air?',
    placeholder: 'Tuliskan komitmen tindakan nyatamu di rumah dan sekolah...',
  },
];

export const ReflectionScreen: React.FC<ReflectionScreenProps> = ({
  soundEnabled,
  playerName,
  xp,
  reflection,
  onUpdateReflection,
  onBackDashboard,
}) => {
  const [statusNotice, setStatusNotice] = useState('');

  const allFilled =
    reflection.q1.trim().length >= 5 &&
    reflection.q2.trim().length >= 5 &&
    reflection.q3.trim().length >= 5 &&
    reflection.q4.trim().length >= 5;

  const handleSaveReflection = () => {
    playTone('correct', soundEnabled);
    onUpdateReflection({ ...reflection, saved: true });
    setStatusNotice('Refleksi berhasil disimpan ke perangkat ini.');
  };

  const handleFinish = () => {
    if (!allFilled) {
      playTone('wrong', soundEnabled);
      setStatusNotice('Lengkapi keempat pertanyaan refleksi terlebih dahulu sebelum menyelesaikan petualangan.');
      return;
    }
    playTone('levelUp', soundEnabled);
    onUpdateReflection({ ...reflection, saved: true, finished: true });
    setStatusNotice('');
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
      {/* Clean Village Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-emerald-900/15 bg-[#14532D] shadow-md">
        <img
          src={ASSETS.valleyClean}
          alt="Desa Green Valley dengan sungai yang bersih dan jernih"
          referrerPolicy="no-referrer"
          className="h-56 w-full object-cover sm:h-72"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A2616]/90 via-[#0A2616]/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
          <div className="text-xs font-semibold text-emerald-200">
            Layar 10 · Refleksi & Penutup Petualangan
          </div>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
            Desa Green Valley Kembali Asri dan Jernih!
          </h1>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-white/90 sm:text-sm">
            Raka, Naya, dan Bimo berterima kasih atas kontribusimu. Sebelum menutup misi, tuliskan
            refleksi belajarmu di bawah ini.
          </p>
        </div>
      </div>

      {/* Three Characters Appreciation */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          {
            src: ASSETS.raka,
            name: 'Raka · Green Innovator',
            quote: 'Terima kasih sudah peduli pada sungai desa kami!',
          },
          {
            src: ASSETS.naya,
            name: 'Naya · Ilmuwan Muda',
            quote: 'Teruskan kebiasaan berpikir ilmiah dan menjaga air bersih.',
          },
          {
            src: ASSETS.bimo,
            name: 'Bimo · Engineer Muda',
            quote: 'Karya penyaring airmu menginspirasi warga Green Valley!',
          },
        ].map((char) => (
          <div
            key={char.name}
            className="flex items-center gap-3 rounded-2xl border border-emerald-900/12 bg-white p-3.5"
          >
            <img
              src={char.src}
              alt={char.name}
              referrerPolicy="no-referrer"
              className="h-14 w-14 shrink-0 rounded-xl object-cover object-top"
            />
            <div>
              <div className="text-xs font-extrabold text-[#14532D]">{char.name}</div>
              <p className="mt-0.5 text-xs text-emerald-950/80">“{char.quote}”</p>
            </div>
          </div>
        ))}
      </div>

      {/* Reflection Questions Form */}
      <div className="rounded-2xl border border-emerald-900/12 bg-white p-5 sm:p-6">
        <h2 className="font-display text-lg font-extrabold text-[#14532D]">
          Refleksi Pembelajaran Bahasa Indonesia & STEAM
        </h2>

        <div className="mt-4 space-y-4">
          {REFLECTION_QUESTIONS.map((q) => (
            <div key={q.key}>
              <label htmlFor={q.key} className="block text-sm font-bold text-[#14532D]">
                {q.label}
              </label>
              <textarea
                id={q.key}
                rows={3}
                value={reflection[q.key]}
                onChange={(e) =>
                  onUpdateReflection({
                    ...reflection,
                    [q.key]: e.target.value,
                    saved: false,
                  })
                }
                placeholder={q.placeholder}
                className="mt-1.5 w-full rounded-xl border border-emerald-900/20 bg-[#F6FAF7] px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:bg-white focus:outline-none"
              />
            </div>
          ))}
        </div>

        {statusNotice && (
          <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-xs font-semibold text-sky-950">
            {statusNotice}
          </div>
        )}

        <div className="no-print mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-emerald-900/10 pt-4">
          <button
            type="button"
            onClick={onBackDashboard}
            className="cursor-pointer flex items-center gap-2 rounded-xl border border-emerald-900/15 bg-[#F6FAF7] px-4 py-2.5 text-xs font-bold text-[#14532D] hover:bg-emerald-100"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Dashboard</span>
          </button>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleSaveReflection}
              className="cursor-pointer flex items-center gap-2 rounded-xl border border-emerald-700/30 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-[#14532D] hover:bg-emerald-100"
            >
              <Save className="h-4 w-4" />
              <span>{reflection.saved ? 'Refleksi Tersimpan' : 'Simpan Refleksi'}</span>
            </button>
            <button
              type="button"
              onClick={handleFinish}
              className="cursor-pointer flex items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-2.5 text-xs font-bold text-white hover:bg-orange-600"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Selesai</span>
            </button>
          </div>
        </div>
      </div>

      {/* Closing Certificate & Official Closing Message */}
      {reflection.finished && (
        <div className="rounded-3xl border-2 border-emerald-500 bg-gradient-to-br from-emerald-50 via-white to-sky-50 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#14532D] text-white">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <div className="text-xs font-bold text-emerald-700">
                  Sertifikat Penyelesaian MPI · Bahasa Indonesia Kelas IX
                </div>
                <h3 className="font-display text-xl font-extrabold text-[#14532D]">
                  {playerName} · Total Perolehan {xp} XP
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="no-print cursor-pointer flex items-center gap-2 rounded-xl border border-emerald-900/20 bg-white px-4 py-2 text-xs font-bold text-[#14532D] hover:bg-emerald-50"
            >
              <Printer className="h-4 w-4" />
              <span>Cetak / Simpan PDF</span>
            </button>
          </div>

          <p className="mt-4 rounded-2xl border border-emerald-900/10 bg-white/90 p-4 text-sm font-medium leading-relaxed text-[#14532D] sm:text-base">
            “Selamat, Green Innovator! Kamu telah membuktikan bahwa pengetahuan, kreativitas, dan
            teknologi dapat digunakan untuk menjaga lingkungan. Mulailah dari langkah sederhana
            untuk masa depan bumi yang lebih baik!”
          </p>
        </div>
      )}
    </div>
  );
};
