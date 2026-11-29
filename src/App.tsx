import { useEffect, useState } from 'react';
import { GameState, ProcedureDraft, ReflectionAnswers, ScreenId, FinalProjectData } from './types/game';
import { TopNav } from './components/TopNav';
import {
  MateriModal,
  PetunjukModal,
  ProfilModal,
  TentangMpiModal,
} from './components/Modals';
import { OpeningScreen } from './screens/OpeningScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { Level1DetektifAir } from './screens/Level1DetektifAir';
import { Level2LabSteam } from './screens/Level2LabSteam';
import { Level3EngineerChallenge } from './screens/Level3EngineerChallenge';
import { Level4WaterTesting } from './screens/Level4WaterTesting';
import { Level5MasterProsedur } from './screens/Level5MasterProsedur';
import { FinalMissionScreen } from './screens/FinalMissionScreen';
import { ResultScreen } from './screens/ResultScreen';
import { ReflectionScreen } from './screens/ReflectionScreen';

const STORAGE_KEY = 'green_innovation_mpi_v1';

function createInitialState(): GameState {
  return {
    playerName: 'Green Innovator',
    soundEnabled: true,
    currentScreen: 'opening',
    xp: 0,
    coins: 0,
    unlockedUpTo: 1,
    badges: [],
    levels: {
      level1: {
        completed: false,
        xpEarned: 0,
        maxXp: 100,
        correctCount: 0,
        totalAttempts: 0,
        totalTasks: 10,
        badgeName: 'Detektif Air',
      },
      level2: {
        completed: false,
        xpEarned: 0,
        maxXp: 150,
        correctCount: 0,
        totalAttempts: 0,
        totalTasks: 9,
        badgeName: 'Ahli Laboratorium',
      },
      level3: {
        completed: false,
        xpEarned: 0,
        maxXp: 200,
        correctCount: 0,
        totalAttempts: 0,
        totalTasks: 10,
        badgeName: 'Junior Engineer',
      },
      level4: {
        completed: false,
        xpEarned: 0,
        maxXp: 200,
        correctCount: 0,
        totalAttempts: 0,
        totalTasks: 3,
        badgeName: 'Water Scientist',
      },
      level5: {
        completed: false,
        xpEarned: 0,
        maxXp: 250,
        correctCount: 0,
        totalAttempts: 0,
        totalTasks: 10,
        badgeName: 'Master Teks Prosedur',
      },
    },
    procedureDraft: {
      judul: '',
      tujuan: '',
      alatBahan: '',
      langkahLangkah: '',
    },
    finalProject: {
      checklist: {
        buatAlat: false,
        ujiAlat: false,
        catatHasil: false,
        tulisProsedur: false,
        buatVideo: false,
      },
      videoUrl: '',
      testNotes: {
        volumeAwal: '',
        volumeAkhir: '',
        waktuMenit: '',
        kejernihan: '',
      },
      submitted: false,
    },
    reflection: {
      q1: '',
      q2: '',
      q3: '',
      q4: '',
      saved: false,
      finished: false,
    },
  };
}

function loadSavedState(): GameState {
  if (typeof window === 'undefined') return createInitialState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<GameState>;
    return {
      ...createInitialState(),
      ...parsed,
      levels: {
        ...createInitialState().levels,
        ...(parsed.levels || {}),
      },
      procedureDraft: {
        ...createInitialState().procedureDraft,
        ...(parsed.procedureDraft || {}),
      },
      finalProject: {
        ...createInitialState().finalProject,
        ...(parsed.finalProject || {}),
      },
      reflection: {
        ...createInitialState().reflection,
        ...(parsed.reflection || {}),
      },
    };
  } catch {
    return createInitialState();
  }
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>(() => loadSavedState());
  const [activeModal, setActiveModal] = useState<
    null | 'materi' | 'petunjuk' | 'tentang' | 'profil'
  >(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [gameState]);

  const navigateTo = (screen: ScreenId) => {
    setGameState((prev) => ({ ...prev, currentScreen: screen }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartAdventure = (name: string) => {
    setGameState((prev) => ({
      ...prev,
      playerName: name,
      currentScreen: 'dashboard',
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteLevel = (
    levelNum: 1 | 2 | 3 | 4 | 5,
    correctCount: number,
    totalAttempts: number,
    totalTasks: number
  ) => {
    setGameState((prev) => {
      const key = `level${levelNum}` as keyof GameState['levels'];
      const currentRecord = prev.levels[key];
      const wasCompleted = currentRecord.completed;
      const xpGain = wasCompleted ? 0 : currentRecord.maxXp;
      const coinGain = wasCompleted ? 0 : Math.round(currentRecord.maxXp / 2);

      const nextBadges = prev.badges.includes(currentRecord.badgeName)
        ? prev.badges
        : [...prev.badges, currentRecord.badgeName];

      return {
        ...prev,
        xp: prev.xp + xpGain,
        coins: prev.coins + coinGain,
        unlockedUpTo: Math.max(prev.unlockedUpTo, levelNum + 1),
        badges: nextBadges,
        levels: {
          ...prev.levels,
          [key]: {
            ...currentRecord,
            completed: true,
            xpEarned: currentRecord.maxXp,
            correctCount: Math.max(currentRecord.correctCount, correctCount),
            totalAttempts: Math.max(currentRecord.totalAttempts, totalAttempts),
            totalTasks,
          },
        },
      };
    });
  };

  const handleSubmitFinalProject = () => {
    setGameState((prev) => {
      const already = prev.finalProject.submitted;
      const badgeName = 'Green Innovator';
      const nextBadges = prev.badges.includes(badgeName)
        ? prev.badges
        : [...prev.badges, badgeName];

      return {
        ...prev,
        xp: prev.xp + (already ? 0 : 300),
        coins: prev.coins + (already ? 0 : 150),
        unlockedUpTo: Math.max(prev.unlockedUpTo, 7),
        badges: nextBadges,
        finalProject: {
          ...prev.finalProject,
          submitted: true,
        },
      };
    });
  };

  const handleResetGame = () => {
    const fresh = createInitialState();
    setGameState({ ...fresh, currentScreen: 'dashboard' });
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const hasProgress = gameState.xp > 0 || gameState.unlockedUpTo > 1;

  return (
    <div className="min-h-screen bg-[#F6FAF7] text-[#11241A]">
      {gameState.currentScreen !== 'opening' && (
        <TopNav
          currentScreen={gameState.currentScreen}
          xp={gameState.xp}
          onNavigate={navigateTo}
          onOpenModal={setActiveModal}
        />
      )}

      <main className="pb-12">
        {gameState.currentScreen === 'opening' && (
          <OpeningScreen
            playerName={gameState.playerName}
            hasProgress={hasProgress}
            onStart={handleStartAdventure}
            onOpenPetunjuk={() => setActiveModal('petunjuk')}
            onOpenTentang={() => setActiveModal('tentang')}
          />
        )}

        {gameState.currentScreen === 'dashboard' && (
          <DashboardScreen
            gameState={gameState}
            onSelectScreen={navigateTo}
            onOpenModal={setActiveModal}
          />
        )}

        {gameState.currentScreen === 'level1' && (
          <Level1DetektifAir
            soundEnabled={gameState.soundEnabled}
            isAlreadyCompleted={gameState.levels.level1.completed}
            onBackDashboard={() => navigateTo('dashboard')}
            onComplete={(c, a, t) => handleCompleteLevel(1, c, a, t)}
            onNextLevel={() => navigateTo('level2')}
          />
        )}

        {gameState.currentScreen === 'level2' && (
          <Level2LabSteam
            soundEnabled={gameState.soundEnabled}
            onBackDashboard={() => navigateTo('dashboard')}
            onComplete={(c, a, t) => handleCompleteLevel(2, c, a, t)}
            onNextLevel={() => navigateTo('level3')}
          />
        )}

        {gameState.currentScreen === 'level3' && (
          <Level3EngineerChallenge
            soundEnabled={gameState.soundEnabled}
            onBackDashboard={() => navigateTo('dashboard')}
            onComplete={(c, a, t) => handleCompleteLevel(3, c, a, t)}
            onNextLevel={() => navigateTo('level4')}
          />
        )}

        {gameState.currentScreen === 'level4' && (
          <Level4WaterTesting
            soundEnabled={gameState.soundEnabled}
            onBackDashboard={() => navigateTo('dashboard')}
            onComplete={(c, a, t) => handleCompleteLevel(4, c, a, t)}
            onNextLevel={() => navigateTo('level5')}
          />
        )}

        {gameState.currentScreen === 'level5' && (
          <Level5MasterProsedur
            soundEnabled={gameState.soundEnabled}
            draft={gameState.procedureDraft}
            onUpdateDraft={(draft: ProcedureDraft) =>
              setGameState((prev) => ({ ...prev, procedureDraft: draft }))
            }
            onBackDashboard={() => navigateTo('dashboard')}
            onComplete={(c, a, t) => handleCompleteLevel(5, c, a, t)}
            onNextMission={() => navigateTo('final_mission')}
          />
        )}

        {gameState.currentScreen === 'final_mission' && (
          <FinalMissionScreen
            soundEnabled={gameState.soundEnabled}
            playerName={gameState.playerName}
            project={gameState.finalProject}
            procedureDraft={gameState.procedureDraft}
            onUpdateProject={(proj: FinalProjectData) =>
              setGameState((prev) => ({ ...prev, finalProject: proj }))
            }
            onSubmitProject={handleSubmitFinalProject}
            onBackDashboard={() => navigateTo('dashboard')}
            onGoResult={() => navigateTo('result')}
          />
        )}

        {gameState.currentScreen === 'result' && (
          <ResultScreen
            gameState={gameState}
            onBackDashboard={() => navigateTo('dashboard')}
            onGoReflection={() => navigateTo('reflection')}
            onResetGame={handleResetGame}
          />
        )}

        {gameState.currentScreen === 'reflection' && (
          <ReflectionScreen
            soundEnabled={gameState.soundEnabled}
            playerName={gameState.playerName}
            xp={gameState.xp}
            reflection={gameState.reflection}
            onUpdateReflection={(refl: ReflectionAnswers) =>
              setGameState((prev) => ({ ...prev, reflection: refl }))
            }
            onBackDashboard={() => navigateTo('dashboard')}
          />
        )}
      </main>

      {/* Modals */}
      {activeModal === 'petunjuk' && <PetunjukModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'materi' && <MateriModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'tentang' && <TentangMpiModal onClose={() => setActiveModal(null)} />}
      {activeModal === 'profil' && (
        <ProfilModal
          gameState={gameState}
          onUpdateName={(name) => setGameState((prev) => ({ ...prev, playerName: name }))}
          onToggleSound={() =>
            setGameState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
          }
          onResetGame={handleResetGame}
          onClose={() => setActiveModal(null)}
        />
      )}
    </div>
  );
}
