import React from 'react';
import { ScreenId } from '../types/game';

interface TopNavProps {
  currentScreen: ScreenId;
  xp: number;
  onNavigate: (screen: ScreenId) => void;
  onOpenModal: (modal: 'materi' | 'petunjuk' | 'tentang' | 'profil') => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentScreen,
  xp,
  onNavigate,
  onOpenModal,
}) => {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-emerald-900/10 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-6">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('opening')}
          className="cursor-pointer font-display text-lg font-extrabold tracking-tight text-[#14532D] whitespace-nowrap shrink-0 hover:text-emerald-700 transition-colors"
        >
          Green Innovation
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-emerald-950/75">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className={`cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#14532D] ${
              currentScreen === 'dashboard' ? 'font-bold text-[#14532D] underline underline-offset-4' : ''
            }`}
          >
            Peta Misi
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('materi')}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#14532D]"
          >
            Materi
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('petunjuk')}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#14532D]"
          >
            Petunjuk
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('profil')}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-[#14532D]"
          >
            Profil
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('result')}
            className="cursor-pointer rounded-lg bg-[#EA580C] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-orange-700 whitespace-nowrap shrink-0 tabular-nums"
          >
            Hasil · {xp} XP
          </button>
        </div>
      </div>

      {/* Compact single-row mobile quick nav */}
      <div className="flex items-center justify-around border-t border-emerald-900/10 bg-[#F6FAF7] px-2 py-1.5 text-xs font-semibold text-[#14532D] md:hidden">
        <button type="button" onClick={() => onNavigate('dashboard')} className="px-2 py-1 whitespace-nowrap">
          Peta Misi
        </button>
        <button type="button" onClick={() => onOpenModal('materi')} className="px-2 py-1 whitespace-nowrap">
          Materi
        </button>
        <button type="button" onClick={() => onOpenModal('petunjuk')} className="px-2 py-1 whitespace-nowrap">
          Petunjuk
        </button>
        <button type="button" onClick={() => onOpenModal('profil')} className="px-2 py-1 whitespace-nowrap">
          Profil
        </button>
      </div>
    </header>
  );
};
