import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Play,
  ShieldAlert,
  Timer,
  Beaker,
} from 'lucide-react';
import { CharacterBubble } from '../components/CharacterBubble';
import { playTone } from '../utils/sound';

interface Level4Props {
  soundEnabled: boolean;
  onBackDashboard: () => void;
  onComplete: (correctCount: number, totalAttempts: number, totalTasks: number) => void;
  onNextLevel: () => void;
}

const SCENARIOS = [
  {
    id: 'uji-1',
    label: 'Uji Standar (500 ml)',
    initialMl: 500,
    collectedMl: 350,
    durationSec: 120, // 2 menit
    durationText: '2 menit',
  },
  {
    id: 'uji-2',
    label: 'Uji Tambahan (600 ml)',
    initialMl: 600,
    collectedMl: 420,
    durationSec: 150, // 2,5 menit
    durationText: '2 menit 30 detik',
  },
];

export const Level4WaterTesting: React.FC<Level4Props> = ({
  soundEnabled,
  onBackDashboard,
  onComplete,
  onNextLevel,
}) => {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const scenario = SCENARIOS[scenarioIdx];
  const autoDiff = scenario.initialMl - scenario.collectedMl;

  const [simState, setSimState] = useState<'idle' | 'running' | 'done'>('idle');
  const [progress, setProgress] = useState(0); // 0..1

  // Questions
  const [diffInput, setDiffInput] = useState('');
  const [diffSolved, setDiffSolved] = useState(false);
  const [q2Solved, setQ2Solved] = useState(false);
  const [q2Selected, setQ2Selected] = useState<number | null>(null);
  const [q3Solved, setQ3Solved] = useState(false);
  const [q3Selected, setQ3Selected] = useState<number | null>(null);

  const [nayaMsg, setNayaMsg] = useState(
    'Klik tombol "Jalankan Simulasi Penyaringan" untuk mengamati perubahan kejernihan air, volume tertampung, dan waktu penyaringan!'
  );
  const [nayaTone, setNayaTone] = useState<'neutral' | 'success' | 'warning' | 'info'>('neutral');
  const [completedScreen, setCompletedScreen] = useState(false);

  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const totalTasks = 3;

  useEffect(() => {
    if (simState !== 'running') return;
    let frame = 0;
    const totalFrames = 30;
    const timer = setInterval(() => {
      frame += 1;
      const p = Math.min(1, frame / totalFrames);
      setProgress(p);
      if (p >= 1) {
        clearInterval(timer);
        setSimState('done');
        setNayaTone('info');
        setNayaMsg(
          `Simulasi selesai dalam ${scenario.durationText}! Air awal ${scenario.initialMl} ml menghasilkan ${scenario.collectedMl} ml air yang tampak lebih jernih. Sekarang hitung selisihnya dan jawab pertanyaan analisis!`
        );
      }
    }, 90);
    return () => clearInterval(timer);
  }, [simState, scenario]);

  const handleStartSimulation = () => {
    playTone('water', soundEnabled);
    setProgress(0);
    setSimState('running');
  };

  const handleSwitchScenario = (idx: number) => {
    setScenarioIdx(idx);
    setSimState('idle');
    setProgress(0);
    setDiffInput('');
    setDiffSolved(false);
    setNayaTone('neutral');
    setNayaMsg('Skenario pengujian diganti. Jalankan simulasi untuk melihat datanya!');
  };

  const currentTopMl =
    simState === 'idle'
      ? scenario.initialMl
      : Math.round(scenario.initialMl * (1 - progress));
  const currentBottomMl =
    simState === 'idle' ? 0 : Math.round(scenario.collectedMl * progress);
  const currentElapsedSec = Math.round(scenario.durationSec * progress);
  const mins = String(Math.floor(currentElapsedSec / 60)).padStart(2, '0');
  const secs = String(currentElapsedSec % 60).padStart(2, '0');

  const checkDiffAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (diffSolved) return;
    const numeric = Number(diffInput.trim());
    setTotalAttempts((t) => t + 1);
    if (numeric === autoDiff) {
      playTone('correct', soundEnabled);
      setDiffSolved(true);
      setCorrectCount((c) => c + 1);
      setNayaTone('success');
      setNayaMsg(
        `Tepat! Selisih volume = ${scenario.initialMl} ml - ${scenario.collectedMl} ml = ${autoDiff} ml. Sebagian air tertahan dan membasahi pori-pori pasir, kerikil, arang, dan kapas.`
      );
    } else {
      playTone('wrong', soundEnabled);
      setNayaTone('warning');
      setNayaMsg(
        `Belum tepat. Kurangkan volume air awal (${scenario.initialMl} ml) dengan volume air tertampung (${scenario.collectedMl} ml).`
      );
    }
  };

  const handleAnswerQ2 = (idx: number) => {
    if (q2Solved) return;
    setTotalAttempts((t) => t + 1);
    setQ2Selected(idx);
    if (idx === 1) {
      playTone('correct', soundEnabled);
      setQ2Solved(true);
      setCorrectCount((c) => c + 1);
      setNayaTone('success');
      setNayaMsg(
        'Benar! Partikel lumpur dan kotoran kasar tertahan oleh lapisan penyaring sehingga air tampak lebih jernih dan berkurang baunya.'
      );
    } else {
      playTone('wrong', soundEnabled);
      setNayaTone('warning');
      setNayaMsg('Amati kembali dua wadah air sebelum dan sesudah penyaringan pada simulasi!');
    }
  };

  const handleAnswerQ3 = (idx: number) => {
    if (q3Solved) return;
    setTotalAttempts((t) => t + 1);
    setQ3Selected(idx);
    if (idx === 1) {
      playTone('correct', soundEnabled);
      setQ3Solved(true);
      setCorrectCount((c) => c + 1);
      setNayaTone('success');
      setNayaMsg(
        'Sangat tepat! Penyaringan sederhana belum menghilangkan kuman atau zat kimia terlarut, sehingga air belum tentu aman diminum tanpa pengolahan lebih lanjut.'
      );
    } else {
      playTone('wrong', soundEnabled);
      setNayaTone('warning');
      setNayaMsg(
        'Hati-hati! Baca kembali catatan keselamatan: air jernih secara kasat mata belum tentu bebas mikroorganisme berbahaya.'
      );
    }
  };

  const allQuestionsDone = diffSolved && q2Solved && q3Solved;

  const finishLevel = () => {
    playTone('levelUp', soundEnabled);
    onComplete(correctCount, totalAttempts, totalTasks);
    setCompletedScreen(true);
  };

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
              Level 4 · Science & Mathematics · Reward 200 XP
            </div>
            <h1 className="font-display text-xl font-extrabold text-[#14532D] sm:text-2xl">
              Water Testing: Pengujian & Perhitungan Filtrasi
            </h1>
          </div>
        </div>

        {/* Scenario Switcher */}
        <div className="flex items-center gap-1 rounded-xl bg-white p-1 border border-emerald-900/12">
          {SCENARIOS.map((sc, idx) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => handleSwitchScenario(idx)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                scenarioIdx === idx
                  ? 'bg-[#14532D] text-white'
                  : 'text-emerald-900/75 hover:bg-emerald-50'
              }`}
            >
              {sc.label}
            </button>
          ))}
        </div>
      </div>

      {!completedScreen ? (
        <>
          <CharacterBubble
            character="naya"
            mood={nayaTone === 'warning' ? 'hati-hati' : 'penasaran'}
            tone={nayaTone}
            message={nayaMsg}
          />

          {/* Interactive Lab Stage + Controls */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Beaker Visual Stage */}
            <div className="rounded-2xl border border-emerald-900/12 bg-white p-5 lg:col-span-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#14532D]">
                  <Beaker className="h-4 w-4 text-sky-700" />
                  <span>Simulasi Perbandingan Air & Volume</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-emerald-900/12 bg-[#F6FAF7] px-3 py-1.5 font-mono text-xs font-bold text-[#14532D] tabular-nums">
                  <Timer className="h-4 w-4 text-[#EA580C]" />
                  <span>Stopwatch: {mins}:{secs}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Beaker 1: Before */}
                <div className="flex flex-col items-center rounded-2xl border border-emerald-900/10 bg-[#F6FAF7] p-4">
                  <div className="text-xs font-bold text-amber-900">1. Air Sebelum Penyaringan</div>
                  <div className="mt-3 relative h-44 w-32 overflow-hidden rounded-b-2xl border-2 border-t-0 border-slate-500 bg-white">
                    {/* Measurement lines */}
                    <div className="pointer-events-none absolute inset-y-2 left-1 z-10 flex flex-col justify-between text-[9px] font-mono text-slate-600">
                      <span>600</span>
                      <span>400</span>
                      <span>200</span>
                    </div>
                    <div
                      className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-amber-800/85 to-amber-600/75 transition-all duration-100"
                      style={{ height: `${Math.min(100, (currentTopMl / 600) * 100)}%` }}
                    />
                  </div>
                  <div className="mt-2.5 font-mono text-sm font-bold text-[#11241A] tabular-nums">
                    {currentTopMl} ml
                  </div>
                  <div className="text-xs text-amber-900/80">Kondisi: Keruh Kecokelatan</div>
                </div>

                {/* Beaker 2: After */}
                <div className="flex flex-col items-center rounded-2xl border border-emerald-900/10 bg-[#F6FAF7] p-4">
                  <div className="text-xs font-bold text-sky-900">2. Air Sesudah Penyaringan</div>
                  <div className="mt-3 relative h-44 w-32 overflow-hidden rounded-b-2xl border-2 border-t-0 border-sky-700 bg-white">
                    <div className="pointer-events-none absolute inset-y-2 left-1 z-10 flex flex-col justify-between text-[9px] font-mono text-sky-900/70">
                      <span>600</span>
                      <span>400</span>
                      <span>200</span>
                    </div>
                    <div
                      className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-sky-400/80 to-sky-200/75 transition-all duration-100"
                      style={{ height: `${Math.min(100, (currentBottomMl / 600) * 100)}%` }}
                    />
                  </div>
                  <div className="mt-2.5 font-mono text-sm font-bold text-sky-800 tabular-nums">
                    {currentBottomMl} ml
                  </div>
                  <div className="text-xs text-sky-900/80">
                    {simState === 'done' ? 'Kondisi: Lebih Jernih' : 'Menunggu penyaringan'}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-emerald-950/75 tabular-nums">
                  Data uji: Awal <strong>{scenario.initialMl} ml</strong> · Tertampung{' '}
                  <strong>{scenario.collectedMl} ml</strong> · Waktu{' '}
                  <strong>{scenario.durationText}</strong>
                </div>
                <button
                  type="button"
                  disabled={simState === 'running'}
                  onClick={handleStartSimulation}
                  className="cursor-pointer flex items-center gap-2 rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-bold text-white hover:bg-orange-600 disabled:opacity-60"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>
                    {simState === 'running'
                      ? 'Menyaring Air...'
                      : simState === 'done'
                        ? 'Ulangi Simulasi'
                        : 'Jalankan Simulasi Penyaringan'}
                  </span>
                </button>
              </div>
            </div>

            {/* Right Panel: Automatic Calculator & Mandatory Safety Notice */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="rounded-2xl border border-emerald-900/12 bg-white p-5">
                <h2 className="font-display text-base font-extrabold text-[#14532D]">
                  Data Pengukuran & Perhitungan Otomatis
                </h2>
                <div className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between border-b border-emerald-900/10 pb-2">
                    <span className="text-emerald-900/75">Volume Air Awal</span>
                    <span className="font-mono font-bold tabular-nums">{scenario.initialMl} ml</span>
                  </div>
                  <div className="flex justify-between border-b border-emerald-900/10 pb-2">
                    <span className="text-emerald-900/75">Volume Air Tertampung</span>
                    <span className="font-mono font-bold tabular-nums">
                      {simState === 'done' ? `${scenario.collectedMl} ml` : '— ml'}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-emerald-900/10 pb-2">
                    <span className="text-emerald-900/75">Waktu Penyaringan</span>
                    <span className="font-mono font-bold tabular-nums">{scenario.durationText}</span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="font-bold text-[#14532D]">Selisih Volume (Otomatis)</span>
                    <span className="font-mono font-extrabold text-[#EA580C] tabular-nums">
                      {diffSolved ? `${autoDiff} ml` : 'Hitung di bawah'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Mandatory Safety Notice */}
              <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-amber-700" />
                  <div>
                    <h3 className="text-sm font-extrabold text-amber-950">
                      Catatan Keselamatan Wajib
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-amber-950/90">
                      Penyaringan sederhana hanya membantu mengurangi sebagian kotoran fisik dan
                      partikel. Air hasil penyaringan <strong>belum tentu aman untuk diminum</strong>{' '}
                      karena masih mungkin mengandung mikroorganisme dan zat berbahaya terlarut.
                      Jangan meminumnya tanpa proses pengolahan (misalnya perebusan/disinfeksi) dan
                      pengujian keamanan yang sesuai.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Analysis Questions */}
          <div className="space-y-4 rounded-2xl border border-emerald-900/12 bg-white p-5">
            <h2 className="font-display text-lg font-extrabold text-[#14532D]">
              Analisis Hasil Pengujian (Jawab setelah simulasi selesai)
            </h2>

            {/* Question 1: Math Input */}
            <form onSubmit={checkDiffAnswer} className="rounded-xl border border-emerald-900/12 bg-[#F6FAF7] p-4">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="diff-input" className="text-sm font-bold text-[#14532D]">
                  1. Berapa selisih volume air awal ({scenario.initialMl} ml) dan air yang
                  tertampung ({scenario.collectedMl} ml)?
                </label>
                {diffSolved && (
                  <span className="flex items-center gap-1 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Benar ({autoDiff} ml)</span>
                  </span>
                )}
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <input
                  id="diff-input"
                  type="number"
                  disabled={simState !== 'done' || diffSolved}
                  value={diffInput}
                  onChange={(e) => setDiffInput(e.target.value)}
                  placeholder="Masukkan angka (ml)"
                  className="w-48 rounded-xl border border-emerald-900/20 bg-white px-3.5 py-2 font-mono text-sm focus:border-emerald-600 focus:outline-none disabled:opacity-60"
                />
                <span className="text-sm font-bold text-emerald-900/70">ml</span>
                <button
                  type="submit"
                  disabled={simState !== 'done' || diffSolved || !diffInput}
                  className="cursor-pointer rounded-xl bg-[#14532D] px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Periksa Jawaban
                </button>
              </div>
            </form>

            {/* Question 2 */}
            <div className="rounded-xl border border-emerald-900/12 bg-[#F6FAF7] p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-[#14532D]">
                  2. Apa perubahan yang terlihat pada air sebelum dan sesudah melewati alat
                  penyaring?
                </p>
                {q2Solved && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
              </div>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {[
                  'Air menjadi lebih keruh dan penuh lumpur',
                  'Kekeruhan berkurang sehingga air tampak lebih jernih karena partikel tersaring',
                  'Air berubah warna menjadi biru tua secara permanen',
                ].map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={simState !== 'done' || q2Solved}
                    onClick={() => handleAnswerQ2(idx)}
                    className={`cursor-pointer rounded-xl border p-3 text-left text-xs font-semibold transition-colors ${
                      q2Solved && idx === 1
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                        : q2Selected === idx && idx !== 1
                          ? 'border-orange-400 bg-orange-50 text-orange-950'
                          : 'border-emerald-900/12 bg-white hover:border-sky-400'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Question 3 */}
            <div className="rounded-xl border border-emerald-900/12 bg-[#F6FAF7] p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-[#14532D]">
                  3. Apakah air hasil penyaringan sederhana sudah pasti aman untuk langsung diminum?
                </p>
                {q3Solved && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
              </div>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {[
                  'Ya, karena sudah terlihat jernih maka pasti bebas kuman.',
                  'Belum tentu aman, karena penyaringan sederhana hanya menyaring partikel fisik dan belum tentu menghilangkan mikroorganisme maupun zat kimia terlarut.',
                ].map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={simState !== 'done' || q3Solved}
                    onClick={() => handleAnswerQ3(idx)}
                    className={`cursor-pointer rounded-xl border p-3 text-left text-xs font-semibold transition-colors ${
                      q3Solved && idx === 1
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                        : q3Selected === idx && idx !== 1
                          ? 'border-orange-400 bg-orange-50 text-orange-950'
                          : 'border-emerald-900/12 bg-white hover:border-sky-400'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                disabled={!allQuestionsDone}
                onClick={finishLevel}
                className="cursor-pointer flex items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-sm font-bold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-emerald-950/20 disabled:text-emerald-950/45"
              >
                <span>Selesaikan Level 4 & Klaim 200 XP</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="rounded-3xl border border-emerald-300 bg-white p-6 sm:p-8">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-800">
              <Award className="h-9 w-9" />
            </div>
            <div className="flex-1">
              <div className="text-xs font-bold text-emerald-700">Level 4 Selesai!</div>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-[#14532D]">
                Hebat, Water Scientist! Data Pengujian & Keselamatanmu Akurat!
              </h2>
              <p className="mt-1.5 text-sm text-emerald-950/80">
                Kamu meraih <span className="font-bold text-[#EA580C]">+200 XP</span> dan Lencana{' '}
                <span className="font-bold text-[#14532D]">Water Scientist</span>. Kini saatnya
                menaklukkan tantangan utama Bahasa Indonesia di Level 5!
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onNextLevel}
              className="cursor-pointer flex items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-sm font-bold text-white hover:bg-orange-600"
            >
              <span>Lanjut ke Level 5: Master Teks Prosedur</span>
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
