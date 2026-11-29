import React, { useState } from 'react';
import { CHARACTERS } from '../data/mpiData';
import { CharacterId, ExpressionMood } from '../types/game';
import { UserCheck } from 'lucide-react';

interface CharacterBubbleProps {
  character: CharacterId;
  mood?: ExpressionMood;
  message: string;
  compact?: boolean;
  tone?: 'neutral' | 'success' | 'warning' | 'info';
}

const MOOD_LABEL: Record<ExpressionMood, string> = {
  semangat: 'Ekspresi: Bersemangat',
  penasaran: 'Ekspresi: Mengamati',
  bangga: 'Ekspresi: Bangga',
  'hati-hati': 'Ekspresi: Waspada',
  berpikir: 'Ekspresi: Menganalisis',
};

export const CharacterBubble: React.FC<CharacterBubbleProps> = ({
  character,
  mood = 'semangat',
  message,
  compact = false,
  tone = 'neutral',
}) => {
  const [imgError, setImgError] = useState(false);
  const info = CHARACTERS[character];

  const toneStyle =
    tone === 'success'
      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
      : tone === 'warning'
        ? 'bg-orange-50 border-orange-200 text-orange-950'
        : tone === 'info'
          ? 'bg-sky-50 border-sky-200 text-sky-950'
          : 'bg-white border-emerald-900/12 text-[#11241A]';

  return (
    <div
      className={`flex items-start gap-3.5 rounded-2xl border p-3.5 sm:p-4 transition-colors duration-200 ${toneStyle}`}
    >
      <div
        className={`relative shrink-0 overflow-hidden rounded-xl border border-emerald-900/15 bg-emerald-50 ${
          compact ? 'h-12 w-12' : 'h-16 w-16 sm:h-20 sm:w-20'
        }`}
      >
        {!imgError ? (
          <img
            src={info.avatar}
            alt={`${info.name} - ${info.role}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-emerald-100 to-sky-100 text-emerald-800">
            <UserCheck className="h-6 w-6" />
            <span className="mt-0.5 text-[10px] font-semibold">{info.name}</span>
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-emerald-900/70">
          <span className="font-bold text-[#14532D]">{info.name}</span>
          <span aria-hidden="true">·</span>
          <span>{info.role}</span>
          <span aria-hidden="true">·</span>
          <span className="text-emerald-800/75">{MOOD_LABEL[mood]}</span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed sm:text-[15px]">{message}</p>
      </div>
    </div>
  );
};
