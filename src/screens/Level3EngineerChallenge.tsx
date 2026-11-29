import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Droplets,
  GripVertical,
  Play,
  Wrench,
} from 'lucide-react';
import { CharacterBubble } from '../components/CharacterBubble';
import { DragDropBoard, DragSourceItem, DropTargetSlot } from '../components/DragDropBoard';
import { playTone } from '../utils/sound';

interface Level3Props {
  soundEnabled: boolean;
  onBackDashboard: () => void;
  onComplete: (correctCount: number, totalAttempts: number, totalTasks: number) => void;
  onNextLevel: () => void;
}

interface LayerSpec {
  slotId: string;
  orderNum: number;
  positionLabel: string;
  acceptsId: string;
  name: string;
  fillColor: string;
  textColor: string;
  hint: string;
}

const BOTTLE_LAYERS: LayerSpec[] = [
  {
    slotId: 'layer-1',
    orderNum: 1,
    positionLabel: 'Lapisan 1 (Paling Atas)',
    acceptsId: 'kerikil',
    name: 'Kerikil',
    fillColor: 'bg-slate-400',
    textColor: 'text-slate-950',
    hint: 'Lapisan paling atas harus menahan sampah daun dan kotoran berukuran besar terlebih dahulu.',
  },
  {
    slotId: 'layer-2',
    orderNum: 2,
    positionLabel: 'Lapisan 2',
    acceptsId: 'pasir-kasar',
    name: 'Pasir Kasar',
    fillColor: 'bg-amber-600',
    textColor: 'text-white',
    hint: 'Di bawah kerikil, kita butuh bahan berbutir cukup besar untuk menyaring partikel sedang.',
  },
  {
    slotId: 'layer-3',
    orderNum: 3,
    positionLabel: 'Lapisan 3',
    acceptsId: 'pasir-halus',
    name: 'Pasir Halus',
    fillColor: 'bg-amber-300',
    textColor: 'text-amber-950',
    hint: 'Lapisan tengah menyaring partikel halus yang lolos dari pasir kasar.',
  },
  {
    slotId: 'layer-4',
    orderNum: 4,
    positionLabel: 'Lapisan 4',
    acceptsId: 'arang',
    name: 'Arang Aktif',
    fillColor: 'bg-slate-800',
    textColor: 'text-white',
    hint: 'Sebelum kapas di leher botol, letakkan bahan penyerap bau dan zat tertentu melalui adsorpsi.',
  },
  {
    slotId: 'layer-5',
    orderNum: 5,
    positionLabel: 'Lapisan 5 (Leher Botol)',
    acceptsId: 'kapas',
    name: 'Kapas / Kain Bersih',
    fillColor: 'bg-white border-sky-300',
    textColor: 'text-slate-900',
    hint: 'Bagian leher botol memerlukan penahan lembut agar lapisan di atas tidak ikut jatuh ke penampung.',
  },
];

// Shuffled material tray
const TRAY_MATERIALS = [
  { id: 'arang', label: 'Arang Aktif', desc: 'Menyerap bau & zat tertentu' },
  { id: 'kerikil', label: 'Kerikil', desc: 'Menyaring kotoran besar' },
  { id: 'kapas', label: 'Kapas / Kain Bersih', desc: 'Penahan akhir di leher botol' },
  { id: 'pasir-halus', label: 'Pasir Halus', desc: 'Menyaring partikel kecil' },
  { id: 'pasir-kasar', label: 'Pasir Kasar', desc: 'Menyaring partikel lebih besar' },
];

const STEP_ITEMS: DragSourceItem[] = [
  { id: 'st-3', label: 'Masukkan kapas atau kain bersih pada bagian leher botol sebagai penahan.' },
  { id: 'st-1', label: 'Siapkan botol plastik bekas, lalu potong bagian dasar botol dengan hati-hati.' },
  { id: 'st-5', label: 'Tuangkan air keruh perlahan dari atas dan tampung hasil saringan di wadah.' },
  { id: 'st-2', label: 'Lubangi tutup botol atau lepas tutupnya, lalu balik posisi botol.' },
  { id: 'st-4', label: 'Susun arang aktif, pasir halus, pasir kasar, dan kerikil secara berurutan ke atas.' },
];

const STEP_SLOTS: DropTargetSlot[] = [
  { id: 'ord-1', title: 'Langkah 1 (Persiapan Wadah)', acceptsItemId: 'st-1' },
  { id: 'ord-2', title: 'Langkah 2 (Posisi Terbalik)', acceptsItemId: 'st-2' },
  { id: 'ord-3', title: 'Langkah 3 (Lapisan Penahan Bawah)', acceptsItemId: 'st-3' },
  { id: 'ord-4', title: 'Langkah 4 (Susunan Media Filter)', acceptsItemId: 'st-4' },
  { id: 'ord-5', title: 'Langkah 5 (Pengujian Aliran)', acceptsItemId: 'st-5' },
];

export const Level3EngineerChallenge: React.FC<Level3Props> = ({
  soundEnabled,
  onBackDashboard,
  onComplete,
  onNextLevel,
}) => {
  const [phase, setPhase] = useState<'rakit' | 'langkah' | 'selesai'>('rakit');
  const [placedLayers, setPlacedLayers] = useState<Record<string, string>>({});
  const [selectedMatId, setSelectedMatId] = useState<string | null>(null);
  const [draggingMat, setDraggingMat] = useState<(typeof TRAY_MATERIALS)[number] | null>(null);
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null);
  const [hoveredSlotId, setHoveredSlotId] = useState<string | null>(null);
  const [bimoMsg, setBimoMsg] = useState(
    'Ayo rancang penyaring air terbalik! Seret atau ketuk bahan dari baki ke posisi lapisan yang benar dari atas menuju leher botol.'
  );
  const [bimoTone, setBimoTone] = useState<'neutral' | 'success' | 'warning'>('neutral');
  const [waterRunning, setWaterRunning] = useState(false);
  const [waterDone, setWaterDone] = useState(false);

  // Phase 2: step ordering
  const [stepAssign, setStepAssign] = useState<Record<string, string | null>>({});
  const [stepLocked, setStepLocked] = useState<Record<string, boolean>>({});
  const [stepMsg, setStepMsg] = useState(
    'Mantap! Sekarang susun urutan langkah pembuatan alat penyaring air secara logis dari awal sampai akhir.'
  );

  const [correctCount, setCorrectCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const totalTasks = 10; // 5 layers + 5 steps

  const slotRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const movedRef = useRef(false);

  const usedMatIds = new Set(Object.values(placedLayers));
  const allLayersInstalled = Object.keys(placedLayers).length === BOTTLE_LAYERS.length;

  const tryPlaceLayer = (slotId: string, matId: string) => {
    const spec = BOTTLE_LAYERS.find((l) => l.slotId === slotId);
    if (!spec || placedLayers[slotId]) return;

    setTotalAttempts((t) => t + 1);
    if (spec.acceptsId === matId) {
      playTone('correct', soundEnabled);
      setPlacedLayers((prev) => ({ ...prev, [slotId]: matId }));
      setCorrectCount((c) => c + 1);
      setBimoTone('success');
      setBimoMsg(`Tepat! ${spec.name} terpasang pada ${spec.positionLabel}.`);
      setSelectedMatId(null);
    } else {
      playTone('wrong', soundEnabled);
      setBimoTone('warning');
      setBimoMsg(`Posisi belum tepat. Petunjuk Bimo: ${spec.hint}`);
    }
  };

  const findSlotAtPoint = (x: number, y: number): string | null => {
    for (const layer of BOTTLE_LAYERS) {
      const el = slotRefs.current[layer.slotId];
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) {
        return layer.slotId;
      }
    }
    return null;
  };

  const handlePointerDown = (e: React.PointerEvent, mat: (typeof TRAY_MATERIALS)[number]) => {
    if (usedMatIds.has(mat.id)) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragStart.current = { x: e.clientX, y: e.clientY };
    movedRef.current = false;
    setDraggingMat(mat);
    setDragPos({ x: e.clientX, y: e.clientY });
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingMat || !dragStart.current) return;
    if (
      Math.abs(e.clientX - dragStart.current.x) > 5 ||
      Math.abs(e.clientY - dragStart.current.y) > 5
    ) {
      movedRef.current = true;
    }
    setDragPos({ x: e.clientX, y: e.clientY });
    if (movedRef.current) {
      setHoveredSlotId(findSlotAtPoint(e.clientX, e.clientY));
    }
  };

  const handlePointerUp = (e: React.PointerEvent, mat: (typeof TRAY_MATERIALS)[number]) => {
    if (!draggingMat) return;
    if (movedRef.current) {
      const target = findSlotAtPoint(e.clientX, e.clientY);
      if (target) tryPlaceLayer(target, mat.id);
    } else {
      setSelectedMatId((prev) => (prev === mat.id ? null : mat.id));
    }
    setDraggingMat(null);
    setDragPos(null);
    setHoveredSlotId(null);
    dragStart.current = null;
    movedRef.current = false;
  };

  const runWaterFlow = () => {
    if (!allLayersInstalled || waterRunning) return;
    playTone('water', soundEnabled);
    setWaterRunning(true);
    setBimoTone('success');
    setBimoMsg('Lihat! Air keruh perlahan melewati setiap lapisan dan keluar jauh lebih jernih di wadah penampung.');
    setTimeout(() => {
      setWaterRunning(false);
      setWaterDone(true);
    }, 2600);
  };

  const handleAssignStep = (slotId: string, itemId: string) => {
    const slot = STEP_SLOTS.find((s) => s.id === slotId);
    if (!slot || stepLocked[slotId]) return;

    setTotalAttempts((t) => t + 1);
    if (slot.acceptsItemId === itemId) {
      playTone('correct', soundEnabled);
      const nextLocked = { ...stepLocked, [slotId]: true };
      setStepAssign((prev) => ({ ...prev, [slotId]: itemId }));
      setStepLocked(nextLocked);
      setCorrectCount((c) => c + 1);
      setStepMsg('Bagus! Urutan langkah pembuatan alat ini sangat logis dan sistematis.');

      if (Object.keys(nextLocked).length === STEP_SLOTS.length) {
        playTone('levelUp', soundEnabled);
        onComplete(correctCount + 1, totalAttempts + 1, totalTasks);
        setTimeout(() => setPhase('selesai'), 450);
      }
    } else {
      playTone('wrong', soundEnabled);
      setStepMsg(
        'Urutan langkah belum tepat. Pikirkan proses dari persiapan botol -> membalik botol -> memasang penahan bawah -> menyusun bahan ke atas -> menuangkan air.'
      );
    }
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
              Level 3 · Engineering & Art · Reward 200 XP
            </div>
            <h1 className="font-display text-xl font-extrabold text-[#14532D] sm:text-2xl">
              Engineer Challenge: Rakit Alat Penyaring Air
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-[#14532D]">
          <Wrench className="h-4 w-4 text-[#EA580C]" />
          <span>{Object.keys(placedLayers).length}/5 Lapisan Terpasang</span>
        </div>
      </div>

      {/* Phase 1: Assemble the Inverted Bottle */}
      {phase === 'rakit' && (
        <div className="space-y-4">
          <CharacterBubble
            character="bimo"
            mood={bimoTone === 'warning' ? 'berpikir' : bimoTone === 'success' ? 'bangga' : 'semangat'}
            tone={bimoTone}
            message={bimoMsg}
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left/Top Stage: Inverted Bottle Cross-Section */}
            <div className="rounded-2xl border border-emerald-900/12 bg-white p-5 lg:col-span-7">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-display text-base font-extrabold text-[#14532D]">
                  Simulasi Botol Penyaring Terbalik
                </h2>
                <span className="text-xs font-medium text-emerald-900/65">
                  Arah aliran air: Atas ↓ Bawah
                </span>
              </div>

              <div className="mx-auto flex max-w-md flex-col items-center">
                {/* Top Water Pouring Indicator */}
                <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-amber-800">
                  <Droplets className="h-4 w-4 text-amber-700" />
                  <span>Air Keruh Dituang dari Atas</span>
                </div>

                {/* Inverted Bottle Body */}
                <div className="relative w-full rounded-t-2xl rounded-b-[40px] border-4 border-sky-700/70 bg-sky-50/40 p-3 shadow-inner">
                  {waterRunning && (
                    <div
                      aria-hidden="true"
                      className="animate-water-flow pointer-events-none absolute inset-x-4 top-2 bottom-2 rounded-xl bg-gradient-to-b from-amber-600/35 via-sky-400/30 to-sky-200/45"
                    />
                  )}

                  <div className="relative z-10 space-y-2">
                    {BOTTLE_LAYERS.map((layer) => {
                      const installedId = placedLayers[layer.slotId];
                      const isHovered = hoveredSlotId === layer.slotId;

                      return (
                        <button
                          key={layer.slotId}
                          ref={(el) => {
                            slotRefs.current[layer.slotId] = el;
                          }}
                          type="button"
                          onClick={() => {
                            if (selectedMatId) tryPlaceLayer(layer.slotId, selectedMatId);
                          }}
                          className={`flex min-h-[54px] w-full items-center justify-between rounded-xl border-2 px-4 py-2 text-left transition-all duration-150 ${
                            installedId
                              ? `${layer.fillColor} ${layer.textColor} border-transparent shadow-xs`
                              : isHovered
                                ? 'border-orange-500 bg-orange-50 ring-2 ring-orange-400/40'
                                : selectedMatId
                                  ? 'cursor-pointer border-dashed border-orange-400 bg-orange-50/40 hover:bg-orange-50'
                                  : 'border-dashed border-sky-700/35 bg-white/85'
                          }`}
                        >
                          <div>
                            <div className="text-[11px] font-semibold opacity-80">
                              {layer.positionLabel}
                            </div>
                            <div className="text-sm font-bold">
                              {installedId ? layer.name : 'Kosong — Letakkan bahan di sini'}
                            </div>
                          </div>
                          {installedId && <CheckCircle2 className="h-5 w-5 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bottle Neck */}
                <div className="h-7 w-16 border-x-4 border-b-4 border-sky-700/70 bg-sky-100/70 flex items-center justify-center">
                  {(waterRunning || waterDone) && (
                    <div className="h-4 w-2 rounded-full bg-sky-500 animate-bounce" />
                  )}
                </div>

                {/* Catch Beaker */}
                <div className="mt-2 relative flex h-20 w-44 flex-col justify-end overflow-hidden rounded-b-2xl border-2 border-t-0 border-sky-800/50 bg-white">
                  <div
                    className={`w-full transition-all duration-1000 ${
                      waterDone
                        ? 'h-14 bg-sky-300/80'
                        : waterRunning
                          ? 'h-9 bg-sky-300/70'
                          : 'h-2 bg-slate-100'
                    }`}
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-sky-950">
                    {waterDone
                      ? 'Air Tertampung Lebih Jernih'
                      : waterRunning
                        ? 'Menyaring air...'
                        : 'Wadah Penampung'}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Workbench: Material Tray + Simulation Control */}
            <div className="flex flex-col justify-between rounded-2xl border border-emerald-900/12 bg-white p-5 lg:col-span-5">
              <div>
                <h2 className="font-display text-base font-extrabold text-[#14532D]">
                  Meja Kerja Bahan Penyaring
                </h2>
                <p className="mt-1 text-xs text-emerald-900/70">
                  Seret bahan ke posisi botol di sebelah kiri (atau ketuk bahan lalu ketuk lapisan
                  botol).
                </p>

                <div className="mt-4 space-y-2.5">
                  {TRAY_MATERIALS.map((mat) => {
                    const isUsed = usedMatIds.has(mat.id);
                    const isSelected = selectedMatId === mat.id;
                    return (
                      <button
                        key={mat.id}
                        type="button"
                        disabled={isUsed}
                        onPointerDown={(e) => handlePointerDown(e, mat)}
                        onPointerMove={handlePointerMove}
                        onPointerUp={(e) => handlePointerUp(e, mat)}
                        style={{ touchAction: 'none' }}
                        className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-all ${
                          isUsed
                            ? 'cursor-default border-emerald-200 bg-emerald-50/50 text-emerald-900/45 line-through'
                            : isSelected
                              ? 'cursor-pointer border-orange-500 bg-orange-50 ring-2 ring-orange-400/40'
                              : 'cursor-grab border-emerald-900/15 bg-[#F6FAF7] hover:border-sky-500 hover:bg-sky-50/60 active:cursor-grabbing'
                        }`}
                      >
                        <GripVertical className="h-4 w-4 shrink-0 text-emerald-900/45" />
                        <div>
                          <div className="text-sm font-bold text-[#14532D]">{mat.label}</div>
                          <div className="text-xs text-emerald-900/70">{mat.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-emerald-900/10 pt-4">
                <button
                  type="button"
                  disabled={!allLayersInstalled || waterRunning}
                  onClick={runWaterFlow}
                  className="cursor-pointer flex w-full items-center justify-center gap-2 rounded-xl bg-sky-700 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-sky-800 disabled:cursor-not-allowed disabled:bg-emerald-950/20 disabled:text-emerald-950/45"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>
                    {waterRunning ? 'Air Sedang Mengalir...' : 'Jalankan Simulasi Aliran Air'}
                  </span>
                </button>

                {waterDone && (
                  <button
                    type="button"
                    onClick={() => {
                      playTone('click', soundEnabled);
                      setPhase('langkah');
                    }}
                    className="cursor-pointer flex w-full items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-4 py-3 text-sm font-bold text-white hover:bg-orange-600"
                  >
                    <span>Tantangan Tambahan: Urutkan Langkah Pembuatan</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Phase 2: Order Fabrication Steps */}
      {phase === 'langkah' && (
        <div className="space-y-4">
          <CharacterBubble
            character="bimo"
            mood={stepMsg.includes('Belum') || stepMsg.includes('belum') ? 'berpikir' : 'semangat'}
            tone={stepMsg.startsWith('Bagus') ? 'success' : stepMsg.includes('belum') ? 'warning' : 'neutral'}
            message={stepMsg}
          />

          <div className="rounded-2xl border border-emerald-900/12 bg-white p-5">
            <DragDropBoard
              items={STEP_ITEMS}
              slots={STEP_SLOTS}
              assignments={stepAssign}
              lockedCorrectSlots={stepLocked}
              onAssign={handleAssignStep}
              sourceHeading="Daftar Langkah Acak"
              targetHeading="Urutan Pembuatan Alat Penyaring Air"
            />
          </div>
        </div>
      )}

      {/* Phase 3: Complete */}
      {phase === 'selesai' && (
        <div className="rounded-3xl border border-emerald-300 bg-white p-6 sm:p-8">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-orange-700">
              <Award className="h-9 w-9" />
            </div>
            <div className="flex-1">
              <div className="text-xs font-bold text-emerald-700">Level 3 Selesai!</div>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-[#14532D]">
                Luar Biasa! Rancangan Alat Penyaring Airmu Berhasil!
              </h2>
              <p className="mt-1.5 text-sm text-emerald-950/80">
                Kamu meraih <span className="font-bold text-[#EA580C]">+200 XP</span> dan Lencana{' '}
                <span className="font-bold text-[#14532D]">Junior Engineer</span>. Sekarang mari
                kita uji hasilnya secara ilmiah dan matematis di Level 4!
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onNextLevel}
              className="cursor-pointer flex items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-sm font-bold text-white hover:bg-orange-600"
            >
              <span>Lanjut ke Level 4: Water Testing</span>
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

      {/* Floating drag ghost */}
      {draggingMat && dragPos && movedRef.current && (
        <div
          style={{
            position: 'fixed',
            left: dragPos.x,
            top: dragPos.y,
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            zIndex: 60,
          }}
          className="rounded-xl border border-orange-500 bg-white px-4 py-2 text-sm font-bold text-[#14532D] shadow-lg"
        >
          {draggingMat.label}
        </div>
      )}
    </div>
  );
};
