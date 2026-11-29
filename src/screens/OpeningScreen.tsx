import React, { useState } from 'react';
import { ASSETS, CHARACTERS } from '../data/mpiData';
import { Play, HelpCircle, Info, Droplets } from 'lucide-react';

interface OpeningScreenProps {
  playerName: string;
  hasProgress: boolean;
  onStart: (name: string) => void;
  onOpenPetunjuk: () => void;
  onOpenTentang: () => void;
}

export const OpeningScreen: React.FC<OpeningScreenProps> = ({
  playerName,
  hasProgress,
  onStart,
  onOpenPetunjuk,
  onOpenTentang,
}) => {
  const [nameInput, setNameInput] = useState(
    playerName === 'Green Innovator' ? '' : playerName
  );
  const [bgError, setBgError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart(nameInput.trim() || playerName || 'Green Innovator');
  };

  return (
    <div className="min-h-screen bg-[#F6FAF7] text-[#11241A]">
      {/* Hero Stage 16:9 Friendly Desktop & Responsive Mobile */}
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
        <div className="relative overflow-hidden rounded-3xl border border-emerald-900/15 bg-[#14532D] shadow-lg">
          {/* Backdrop Illustration */}
          <div className="relative min-h-[360px] sm:min-h-[430px] lg:min-h-[480px]">
            {!bgError ? (
              <img
                src={ASSETS.valleyPolluted}
                alt="Desa Green Valley dengan sungai yang tercemar"
                referrerPolicy="no-referrer"
                onError={() => setBgError(true)}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-teal-800 to-sky-900" />
            )}

            {/* Measured contrast scrim */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B2617]/92 via-[#0B2617]/78 to-[#0B2617]/45" />

            {/* Subtle animated water shimmer bar at bottom edge */}
            <div
              aria-hidden="true"
              className="animate-gentle-ripple pointer-events-none absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-sky-400/50 via-emerald-300/60 to-sky-400/50"
            />

            <div className="relative z-10 grid grid-cols-1 items-stretch gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
              {/* Left Column: Title, Narration & CTA */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-emerald-200">
                    <span>Bahasa Indonesia Kelas IX SMP</span>
                    <span aria-hidden="true">·</span>
                    <span>Teks Prosedur</span>
                    <span aria-hidden="true">·</span>
                    <span>Pendekatan STEAM</span>
                  </div>

                  <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                    GREEN INNOVATION: TEKNOLOGI PENJERNIH AIR
                  </h1>

                  <p className="mt-2.5 text-base font-semibold text-emerald-200 sm:text-lg">
                    Petualangan Green Innovator: Belajar Teks Prosedur melalui Tantangan STEAM
                  </p>

                  <div className="mt-5 rounded-2xl border border-white/15 bg-white/10 p-4 text-sm leading-relaxed text-white/95 backdrop-blur-xs sm:text-[15px]">
                    “Selamat datang, Green Innovator! Desa Green Valley sedang menghadapi masalah
                    pencemaran air. Maukah kamu membantu menemukan solusi melalui teknologi penyaring
                    air sederhana? Selesaikan lima misi dan buktikan bahwa kamu adalah Green
                    Innovator sejati!”
                  </div>
                </div>

                {/* Form Name & Primary Action */}
                <form onSubmit={handleSubmit} className="mt-6 space-y-3">
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                    <label htmlFor="opening-name" className="sr-only">
                      Nama Peserta Didik
                    </label>
                    <input
                      id="opening-name"
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      maxLength={40}
                      placeholder="Tulis nama panggilanmu (opsional)"
                      className="h-12 flex-1 rounded-xl border border-white/25 bg-white/95 px-4 text-sm font-medium text-[#11241A] placeholder:text-emerald-950/50 focus:border-orange-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="cursor-pointer flex h-12 items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 text-sm font-extrabold tracking-wide text-white shadow-md transition-all duration-150 hover:bg-orange-500 active:scale-[0.99] whitespace-nowrap shrink-0"
                    >
                      <Play className="h-4 w-4 fill-current" />
                      <span>{hasProgress ? 'LANJUTKAN PETUALANGAN' : 'MULAI PETUALANGAN'}</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={onOpenPetunjuk}
                      className="cursor-pointer flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
                    >
                      <HelpCircle className="h-4 w-4" />
                      <span>PETUNJUK</span>
                    </button>
                    <button
                      type="button"
                      onClick={onOpenTentang}
                      className="cursor-pointer flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
                    >
                      <Info className="h-4 w-4" />
                      <span>TENTANG MPI</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Right Column: Three Consistent 3D Cartoon Characters */}
              <div className="flex flex-col justify-end lg:col-span-5">
                <div className="rounded-2xl border border-white/15 bg-white/95 p-4 shadow-md">
                  <div className="mb-3 flex items-center justify-between text-xs font-bold text-[#14532D]">
                    <span>Tim Petualang Desa Green Valley</span>
                    <Droplets className="h-4 w-4 text-sky-600" />
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {(['raka', 'naya', 'bimo'] as const).map((charKey, idx) => {
                      const c = CHARACTERS[charKey];
                      return (
                        <div
                          key={charKey}
                          className="flex flex-col items-center rounded-xl border border-emerald-900/10 bg-[#F6FAF7] p-2 text-center"
                        >
                          <div
                            className={`aspect-square w-full overflow-hidden rounded-lg border border-emerald-900/10 bg-white ${
                              idx === 0 ? 'animate-float-sway' : ''
                            }`}
                          >
                            <img
                              src={c.avatar}
                              alt={`${c.name} - ${c.role}`}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                          <div className="mt-2 text-xs font-extrabold text-[#14532D]">{c.name}</div>
                          <div className="text-[11px] font-medium text-emerald-900/70">{c.role}</div>
                        </div>
                      );
                    })}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-emerald-950/75">
                    Raka, Naya, dan Bimo akan memandumu memahami Teks Prosedur sambil merancang
                    penjernih air melalui tantangan Science, Technology, Engineering, Art, & Math.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-column overview strip below hero */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-emerald-900/10 bg-white p-4">
            <div className="text-xs font-medium text-emerald-900/65">Tahapan Permainan</div>
            <div className="mt-1 font-display text-xl font-bold text-[#14532D] tabular-nums">
              5 Level + Proyek
            </div>
          </div>
          <div className="rounded-2xl border border-emerald-900/10 bg-white p-4">
            <div className="text-xs font-medium text-emerald-900/65">Total Hadiah XP</div>
            <div className="mt-1 font-display text-xl font-bold text-[#EA580C] tabular-nums">
              1.200 XP
            </div>
          </div>
          <div className="rounded-2xl border border-emerald-900/10 bg-white p-4">
            <div className="text-xs font-medium text-emerald-900/65">Koleksi Lencana</div>
            <div className="mt-1 font-display text-xl font-bold text-sky-700 tabular-nums">
              6 Lencana
            </div>
          </div>
          <div className="rounded-2xl border border-emerald-900/10 bg-white p-4">
            <div className="text-xs font-medium text-emerald-900/65">Produk Akhir</div>
            <div className="mt-1 font-display text-xl font-bold text-[#14532D]">
              Alat, Teks, Video
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
