export type ScreenId =
  | 'opening'
  | 'dashboard'
  | 'level1'
  | 'level2'
  | 'level3'
  | 'level4'
  | 'level5'
  | 'final_mission'
  | 'result'
  | 'reflection';

export type CharacterId = 'raka' | 'naya' | 'bimo';

export type ExpressionMood = 'semangat' | 'penasaran' | 'bangga' | 'hati-hati' | 'berpikir';

export interface LevelScoreRecord {
  completed: boolean;
  xpEarned: number;
  maxXp: number;
  correctCount: number;
  totalAttempts: number;
  totalTasks: number;
  badgeName: string;
}

export interface ProcedureDraft {
  judul: string;
  tujuan: string;
  alatBahan: string;
  langkahLangkah: string;
  teacherScore?: number;
  teacherNote?: string;
}

export interface FinalProjectData {
  checklist: {
    buatAlat: boolean;
    ujiAlat: boolean;
    catatHasil: boolean;
    tulisProsedur: boolean;
    buatVideo: boolean;
  };
  videoUrl: string;
  localVideoName?: string;
  testNotes: {
    volumeAwal: string;
    volumeAkhir: string;
    waktuMenit: string;
    kejernihan: string;
  };
  submitted: boolean;
}

export interface ReflectionAnswers {
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  saved: boolean;
  finished: boolean;
}

export interface GameState {
  playerName: string;
  soundEnabled: boolean;
  currentScreen: ScreenId;
  xp: number;
  coins: number;
  unlockedUpTo: number; // 1..6 (6 = Final Mission, 7 = Result/Reflection ready)
  badges: string[];
  levels: {
    level1: LevelScoreRecord;
    level2: LevelScoreRecord;
    level3: LevelScoreRecord;
    level4: LevelScoreRecord;
    level5: LevelScoreRecord;
  };
  procedureDraft: ProcedureDraft;
  finalProject: FinalProjectData;
  reflection: ReflectionAnswers;
}

export interface BadgeInfo {
  id: string;
  name: string;
  levelLabel: string;
  description: string;
  xpReward: number;
  colorClass: string;
}
