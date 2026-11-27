import { useEffect, useState } from 'react';
import {
  ActiveMission,
  FractionValue,
  GameScreen,
  LeaderboardEntry,
  LevelConfig,
  MissionScoreBreakdown,
} from './types/game';
import { LEVELS, createMission } from './data/levels';
import { sound } from './utils/sound';
import { TopBar } from './components/TopBar';
import { TitleMenu } from './components/TitleMenu';
import { MemorizePhase } from './components/MemorizePhase';
import { TravelPhase } from './components/TravelPhase';
import { ShoppingPhase } from './components/ShoppingPhase';
import { CheckoutPhase } from './components/CheckoutPhase';
import { ResultScreen } from './components/ResultScreen';
import { MathSandbox } from './components/MathSandbox';
import { LeaderboardView } from './components/LeaderboardView';
import { GuideModal } from './components/GuideModal';

const STORAGE_LEADERBOARD_KEY = 'misi_warung_emak_leaderboard_v1';
const STORAGE_PLAYER_KEY = 'misi_warung_emak_player_v1';

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('TITLE_MENU');
  const [playerName, setPlayerName] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_PLAYER_KEY) ?? 'Bima';
    } catch {
      return 'Bima';
    }
  });
  const [selectedLevelId, setSelectedLevelId] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [guideOpen, setGuideOpen] = useState<boolean>(false);

  const [mission, setMission] = useState<ActiveMission | null>(null);
  const [travelBonusPoints, setTravelBonusPoints] = useState<number>(0);
  const [basket, setBasket] = useState<
    Record<string, { wholeQty: number; fraction?: FractionValue }>
  >({});
  const [usedPeek, setUsedPeek] = useState<boolean>(false);
  const [scoreBreakdown, setScoreBreakdown] = useState<MissionScoreBreakdown | null>(null);

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_LEADERBOARD_KEY);
      if (raw) {
        return JSON.parse(raw) as LeaderboardEntry[];
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PLAYER_KEY, playerName);
    } catch {
      // ignore storage errors
    }
  }, [playerName]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LEADERBOARD_KEY, JSON.stringify(leaderboard));
    } catch {
      // ignore storage errors
    }
  }, [leaderboard]);

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    sound.setMuted(next);
  };

  const handleNavigate = (target: GameScreen) => {
    sound.stopSpeech();
    sound.click();
    setScreen(target);
  };

  const handleStartMission = (level: LevelConfig) => {
    sound.click();
    const newMission = createMission(level, playerName);
    setMission(newMission);
    setTravelBonusPoints(0);
    setBasket({});
    setUsedPeek(false);
    setScoreBreakdown(null);
    setScreen('MEMORIZE');
  };

  const handleArriveAtWarung = (earnedTravelBonus: number) => {
    setTravelBonusPoints(earnedTravelBonus);
    setScreen('SHOPPING');
  };

  const handleFinishShopping = (
    finalBasket: Record<string, { wholeQty: number; fraction?: FractionValue }>,
    didPeek: boolean
  ) => {
    setBasket(finalBasket);
    setUsedPeek(didPeek);
    setScreen('CHECKOUT');
  };

  const handleCompleteCheckout = (
    correctMathCount: number,
    correctItemsCount: number
  ) => {
    if (!mission) return;

    const totalItemsCount = mission.tasks.length;
    const totalMathCount = mission.checkoutQuestions.length;

    const shoppingAccuracyPoints = correctItemsCount * 150;
    const mathBonusPoints = correctMathCount * 200;
    const noPeekBonus = !usedPeek && correctItemsCount === totalItemsCount ? 100 : 0;
    const totalScore =
      shoppingAccuracyPoints + travelBonusPoints + mathBonusPoints + noPeekBonus;

    const accuracyRatio =
      (correctItemsCount + correctMathCount) / (totalItemsCount + totalMathCount);
    const stars: 1 | 2 | 3 = accuracyRatio >= 0.85 ? 3 : accuracyRatio >= 0.5 ? 2 : 1;

    const breakdown: MissionScoreBreakdown = {
      shoppingAccuracyPoints,
      travelBonusPoints,
      mathBonusPoints,
      noPeekBonus,
      totalScore,
      stars,
      correctItemsCount,
      totalItemsCount,
      correctMathCount,
      totalMathCount,
    };

    setScoreBreakdown(breakdown);

    const entry: LeaderboardEntry = {
      id: `score-${Date.now()}`,
      playerName: mission.playerName,
      levelId: mission.level.id,
      levelName: mission.level.name,
      score: totalScore,
      stars,
      dateIso: new Date().toISOString(),
    };

    setLeaderboard((prev) => [entry, ...prev].slice(0, 50));
    setScreen('RESULT');
  };

  const handlePlayAgain = () => {
    const level =
      mission?.level ?? LEVELS.find((l) => l.id === selectedLevelId) ?? LEVELS[0];
    handleStartMission(level);
  };

  return (
    <div className="min-h-screen bg-[#F7F8F5] text-[#1E293B]">
      <TopBar
        currentScreen={screen}
        onNavigate={handleNavigate}
        onOpenGuide={() => {
          sound.click();
          setGuideOpen(true);
        }}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />

      {screen === 'TITLE_MENU' && (
        <TitleMenu
          playerName={playerName}
          onChangePlayerName={setPlayerName}
          selectedLevelId={selectedLevelId}
          onSelectLevel={(id) => {
            sound.click();
            setSelectedLevelId(id);
          }}
          onStartMission={handleStartMission}
          onOpenSandbox={() => handleNavigate('SANDBOX')}
          onOpenLeaderboard={() => handleNavigate('LEADERBOARD')}
        />
      )}

      {screen === 'MEMORIZE' && mission && (
        <MemorizePhase
          mission={mission}
          onProceedToTravel={() => setScreen('TRAVEL')}
        />
      )}

      {screen === 'TRAVEL' && mission && (
        <TravelPhase
          mission={mission}
          onArriveAtWarung={handleArriveAtWarung}
        />
      )}

      {screen === 'SHOPPING' && mission && (
        <ShoppingPhase
          mission={mission}
          onFinishShopping={handleFinishShopping}
        />
      )}

      {screen === 'CHECKOUT' && mission && (
        <CheckoutPhase
          mission={mission}
          basket={basket}
          onCompleteCheckout={handleCompleteCheckout}
        />
      )}

      {screen === 'RESULT' && mission && scoreBreakdown && (
        <ResultScreen
          mission={mission}
          breakdown={scoreBreakdown}
          onPlayAgain={handlePlayAgain}
          onBackToMenu={() => handleNavigate('TITLE_MENU')}
          onOpenLeaderboard={() => handleNavigate('LEADERBOARD')}
        />
      )}

      {screen === 'SANDBOX' && (
        <MathSandbox onBackHome={() => handleNavigate('TITLE_MENU')} />
      )}

      {screen === 'LEADERBOARD' && (
        <LeaderboardView
          entries={leaderboard}
          onClearEntries={() => {
            sound.click();
            setLeaderboard([]);
          }}
          onBackHome={() => handleNavigate('TITLE_MENU')}
        />
      )}

      <GuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  );
}
