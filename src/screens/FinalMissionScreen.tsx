import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Video,
  FileText,
  Download,
  ExternalLink,
  Award,
} from 'lucide-react';
import { CharacterBubble } from '../components/CharacterBubble';
import { FinalProjectData, ProcedureDraft } from '../types/game';
import { playTone } from '../utils/sound';

interface FinalMissionProps {
  soundEnabled: boolean;
  playerName: string;
  project: FinalProjectData;
  procedureDraft: ProcedureDraft;
  onUpdateProject: (proj: FinalProjectData) => void;
  onSubmitProject: () => void;
  onBackDashboard: () => void;
  onGoResult: () => void;
}

const CHECKLIST_ITEMS: { key: keyof FinalProjectData['checklist']; label: string }[] = [
  { key: 'buatAlat', label: '1. Membuat alat penyaring air sederhana menggunakan bahan yang tersedia.' },
  { key: 'ujiAlat', label: '2. Menguji cara kerja alat penyaring air secara langsung.' },
  { key: 'catatHasil', label: '3. Mencatat hasil pengujian (volume awal, tertampung, waktu, kejernihan).' },
  { key: 'tulisProsedur', label: '4. Menulis teks prosedur lengkap di Level 5 atau di buku catatan.' },
  { key: 'buatVideo', label: '5. Membuat video tutorial berdurasi 2–3 menit sesuai struktur.' },
];

const VIDEO_OUTLINE = [
  'Pembukaan dan tujuan pembuatan alat penyaring air',
  'Penjelasan alat dan bahan yang digunakan',
  'Langkah-langkah pembuatan alat secara runtut',
  'Demonstrasi penggunaan alat saat menyaring air keruh',
  'Penyampaian hasil pengujian volume dan kejernihan (serta catatan keselamatan)',
  'Kesimpulan dan ajakan menjaga kebersihan lingkungan',
];

export const FinalMissionScreen: React.FC<FinalMissionProps> = ({
  soundEnabled,
  playerName,
  project,
  procedureDraft,
  onUpdateProject,
  onSubmitProject,
  onBackDashboard,
  onGoResult,
}) => {
  const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');

  const checkedCount = Object.values(project.checklist).filter(Boolean).length;
  const allChecked = checkedCount === CHECKLIST_ITEMS.length;

  const isValidUrl = (val: string) => {
    if (!val.trim()) return false;
    try {
      const parsed = new URL(val.trim());
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const toggleCheck = (key: keyof FinalProjectData['checklist']) => {
    playTone('click', soundEnabled);
    onUpdateProject({
      ...project,
      checklist: {
        ...project.checklist,
        [key]: !project.checklist[key],
      },
    });
  };

  const handleLocalPreview = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (localPreviewUrl) URL.revokeObjectURL(localPreviewUrl);
    const url = URL.createObjectURL(file);
    setLocalPreviewUrl(url);
    onUpdateProject({
      ...project,
      localVideoName: file.name,
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allChecked) {
      playTone('wrong', soundEnabled);
      setStatusMessage('Pastikan seluruh 5 tugas proyek pada daftar periksa sudah kamu selesaikan dan centang.');
      return;
    }
    if (!isValidUrl(project.videoUrl)) {
      playTone('wrong', soundEnabled);
      setStatusMessage(
        'Masukkan tautan video tutorial yang valid (diawali https://...) dari Google Drive, YouTube, atau platform kelas.'
      );
      return;
    }
    playTone('levelUp', soundEnabled);
    onSubmitProject();
    setStatusMessage('Hasil proyek berhasil disimpan! Bonus +300 XP dan Lencana Green Innovator telah diberikan.');
  };

  const handleDownloadSummary = () => {
    const lines = [
      'LAPORAN PROYEK GREEN INNOVATION: TEKNOLOGI PENJERNIH AIR',
      `Nama Peserta Didik: ${playerName}`,
      '',
      '=== 1. TEKS PROSEDUR ===',
      `Judul: ${procedureDraft.judul || '-'}`,
      `Tujuan: ${procedureDraft.tujuan || '-'}`,
      `Alat dan Bahan:\n${procedureDraft.alatBahan || '-'}`,
      `Langkah-langkah:\n${procedureDraft.langkahLangkah || '-'}`,
      '',
      '=== 2. CATATAN HASIL PENGUJIAN NYATA ===',
      `Volume Air Awal: ${project.testNotes.volumeAwal || '-'} ml`,
      `Volume Air Tertampung: ${project.testNotes.volumeAkhir || '-'} ml`,
      `Waktu Penyaringan: ${project.testNotes.waktuMenit || '-'} menit`,
      `Pengamatan Kejernihan: ${project.testNotes.kejernihan || '-'}`,
      '',
      '=== 3. TAUTAN VIDEO TUTORIAL ===',
      `URL Video: ${project.videoUrl || '-'}`,
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Proyek_Green_Innovator_${playerName.replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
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
              Layar 8 · Final Mission · Bonus 300 XP
            </div>
            <h1 className="font-display text-xl font-extrabold text-[#14532D] sm:text-2xl">
              Create Your Tutorial: Studio Mini Proyek Nyata
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDownloadSummary}
          className="cursor-pointer flex items-center gap-2 rounded-xl border border-emerald-900/15 bg-white px-3.5 py-2 text-xs font-bold text-[#14532D] hover:bg-emerald-50"
        >
          <Download className="h-4 w-4 text-emerald-700" />
          <span>Unduh Laporan (.txt)</span>
        </button>
      </div>

      <CharacterBubble
        character="raka"
        mood={project.submitted ? 'bangga' : 'semangat'}
        tone={project.submitted ? 'success' : statusMessage ? 'warning' : 'neutral'}
        message={
          statusMessage ||
          'Ini adalah misi puncakmu! Buat alat penyaring air secara nyata, uji cara kerjanya, rekam video tutorial 2–3 menit, lalu simpan laporan dan tautan videomu di bawah ini.'
        }
      />

      <form onSubmit={handleSave} className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Checklist + Video Outline */}
        <div className="space-y-4 lg:col-span-6">
          <div className="rounded-2xl border border-emerald-900/12 bg-white p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-extrabold text-[#14532D]">
                Daftar Tugas Proyek ({checkedCount}/5)
              </h2>
              <Video className="h-5 w-5 text-[#EA580C]" />
            </div>

            <div className="mt-3 space-y-2.5">
              {CHECKLIST_ITEMS.map((item) => {
                const checked = project.checklist[item.key];
                return (
                  <label
                    key={item.key}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-xs font-semibold transition-colors ${
                      checked
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                        : 'border-emerald-900/12 bg-[#F6FAF7] text-[#11241A] hover:bg-emerald-50/40'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCheck(item.key)}
                      className="mt-0.5 h-4 w-4 accent-[#14532D]"
                    />
                    <span className="leading-relaxed">{item.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-900/12 bg-white p-5">
            <h3 className="font-display text-base font-extrabold text-[#14532D]">
              Struktur Isi Video Tutorial (2–3 Menit)
            </h3>
            <ol className="mt-3 space-y-1.5 text-xs text-emerald-950/85">
              {VIDEO_OUTLINE.map((line, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-mono font-bold text-[#EA580C]">{i + 1}.</span>
                  <span>{line}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Right: Real Test Data, Video Link, Local Preview, Save */}
        <div className="space-y-4 lg:col-span-6">
          <div className="rounded-2xl border border-emerald-900/12 bg-white p-5">
            <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-[#14532D]">
              <FileText className="h-4 w-4 text-sky-700" />
              <span>Catatan Hasil Pengujian Alat Nyata</span>
            </h2>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label htmlFor="real-v1" className="block text-xs font-bold text-[#14532D]">
                  Volume Awal (ml)
                </label>
                <input
                  id="real-v1"
                  type="number"
                  value={project.testNotes.volumeAwal}
                  onChange={(e) =>
                    onUpdateProject({
                      ...project,
                      testNotes: { ...project.testNotes, volumeAwal: e.target.value },
                    })
                  }
                  placeholder="500"
                  className="mt-1 w-full rounded-xl border border-emerald-900/20 bg-[#F6FAF7] px-3 py-2 font-mono text-xs"
                />
              </div>
              <div>
                <label htmlFor="real-v2" className="block text-xs font-bold text-[#14532D]">
                  Tertampung (ml)
                </label>
                <input
                  id="real-v2"
                  type="number"
                  value={project.testNotes.volumeAkhir}
                  onChange={(e) =>
                    onUpdateProject({
                      ...project,
                      testNotes: { ...project.testNotes, volumeAkhir: e.target.value },
                    })
                  }
                  placeholder="350"
                  className="mt-1 w-full rounded-xl border border-emerald-900/20 bg-[#F6FAF7] px-3 py-2 font-mono text-xs"
                />
              </div>
              <div>
                <label htmlFor="real-time" className="block text-xs font-bold text-[#14532D]">
                  Waktu (menit)
                </label>
                <input
                  id="real-time"
                  type="text"
                  value={project.testNotes.waktuMenit}
                  onChange={(e) =>
                    onUpdateProject({
                      ...project,
                      testNotes: { ...project.testNotes, waktuMenit: e.target.value },
                    })
                  }
                  placeholder="2"
                  className="mt-1 w-full rounded-xl border border-emerald-900/20 bg-[#F6FAF7] px-3 py-2 font-mono text-xs"
                />
              </div>
            </div>

            <div className="mt-3">
              <label htmlFor="real-clarity" className="block text-xs font-bold text-[#14532D]">
                Pengamatan Perubahan Kejernihan Air
              </label>
              <input
                id="real-clarity"
                type="text"
                value={project.testNotes.kejernihan}
                onChange={(e) =>
                  onUpdateProject({
                    ...project,
                    testNotes: { ...project.testNotes, kejernihan: e.target.value },
                  })
                }
                placeholder="Contoh: Air berubah dari cokelat keruh menjadi jauh lebih jernih dan tidak berbau lumpur."
                className="mt-1 w-full rounded-xl border border-emerald-900/20 bg-[#F6FAF7] px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-900/12 bg-white p-5">
            <h2 className="font-display text-base font-extrabold text-[#14532D]">
              Pengumpulan Tautan Video Tutorial
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-emerald-900/70">
              Unggah videomu ke Google Drive kelas atau YouTube (Unlisted), lalu tempelkan tautannya
              di bawah ini agar dapat diperiksa oleh guru.
            </p>

            <div className="mt-3">
              <label htmlFor="video-url" className="block text-xs font-bold text-[#14532D]">
                Tautan Video Tutorial (Wajib diawali https://)
              </label>
              <div className="mt-1 flex gap-2">
                <input
                  id="video-url"
                  type="url"
                  value={project.videoUrl}
                  onChange={(e) => onUpdateProject({ ...project, videoUrl: e.target.value })}
                  placeholder="https://drive.google.com/..."
                  className="flex-1 rounded-xl border border-emerald-900/20 bg-[#F6FAF7] px-3.5 py-2.5 text-xs focus:border-emerald-600 focus:bg-white focus:outline-none"
                />
                {isValidUrl(project.videoUrl) && (
                  <a
                    href={project.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 rounded-xl border border-sky-200 bg-sky-50 px-3 text-xs font-bold text-sky-800 hover:bg-sky-100"
                  >
                    <span>Buka</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Honest Local Preview (no fake server upload) */}
            <div className="mt-4 rounded-xl border border-dashed border-emerald-900/20 bg-[#F6FAF7] p-3.5">
              <label htmlFor="local-video-preview" className="block text-xs font-bold text-[#14532D]">
                Pratinjau Berkas Video di Perangkat (Opsional)
              </label>
              <p className="mt-0.5 text-[11px] text-emerald-900/70">
                Aplikasi web ini berjalan lokal di browser tanpa server penyimpanan video cloud.
                Pilih berkas video jika ingin memutar pratinjau sebelum mengunggah ke tautan di atas.
              </p>
              <input
                id="local-video-preview"
                type="file"
                accept="video/*"
                onChange={handleLocalPreview}
                className="mt-2 block w-full text-xs text-emerald-900 file:mr-3 file:rounded-lg file:border-0 file:bg-[#14532D] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-emerald-800"
              />
              {localPreviewUrl && (
                <video
                  src={localPreviewUrl}
                  controls
                  className="mt-3 aspect-video w-full rounded-xl border border-emerald-900/15 bg-black"
                />
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="cursor-pointer flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-5 py-3 text-sm font-bold text-white hover:bg-orange-600"
              >
                {project.submitted ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Perbarui Hasil Proyek</span>
                  </>
                ) : (
                  <>
                    <Award className="h-4 w-4" />
                    <span>Simpan Hasil Proyek (+300 XP)</span>
                  </>
                )}
              </button>

              {project.submitted && (
                <button
                  type="button"
                  onClick={onGoResult}
                  className="cursor-pointer flex items-center gap-2 rounded-xl bg-[#14532D] px-5 py-3 text-sm font-bold text-white hover:bg-emerald-800"
                >
                  <span>Lihat Hasil Permainan</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
