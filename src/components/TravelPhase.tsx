import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowDown, FastForward, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { ActiveMission, RoadQuizGate } from '../types/game';
import { FractionVisual, NumberLineVisual } from './FractionVisual';
import { sound } from '../utils/sound';

interface TravelPhaseProps {
  mission: ActiveMission;
  onArriveAtWarung: (travelBonusPoints: number) => void;
}

interface RoadEntity {
  id: string;
  lane: 0 | 1 | 2;
  xPercent: number; // 0..100 from left to right
  type: 'dog' | 'friend' | 'gate';
  gateData?: RoadQuizGate;
  resolved?: boolean;
}

export const TravelPhase: React.FC<TravelPhaseProps> = ({
  mission,
  onArriveAtWarung,
}) => {
  const [playerLane, setPlayerLane] = useState<0 | 1 | 2>(1);
  const [distanceMeters, setDistanceMeters] = useState(0);
  const [travelBonus, setTravelBonus] = useState(100);
  const [holdSeconds, setHoldSeconds] = useState(0);
  const [statusMessage, setStatusMessage] = useState(
    'Jalan terus ke Warung Bu RT! Hindari anjing dan teman, atau lewati Gerbang Kuis.'
  );
  const [statusTone, setStatusTone] = useState<'neutral' | 'warn' | 'good'>('neutral');
  const [activeGate, setActiveGate] = useState<RoadQuizGate | null>(null);
  const [gateFeedback, setGateFeedback] = useState<{
    isCorrect: boolean;
    text: string;
  } | null>(null);

  const [entities, setEntities] = useState<RoadEntity[]>([]);
  const playerLaneRef = useRef<0 | 1 | 2>(1);
  const holdRef = useRef(0);
  const activeGateRef = useRef<RoadQuizGate | null>(null);
  const nextGateIndexRef = useRef(0);
  const arrivedRef = useRef(false);

  useEffect(() => {
    playerLaneRef.current = playerLane;
  }, [playerLane]);

  useEffect(() => {
    holdRef.current = holdSeconds;
  }, [holdSeconds]);

  useEffect(() => {
    activeGateRef.current = activeGate;
  }, [activeGate]);

  // Keyboard controls (Arrow Up/Down or W/S)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeGateRef.current) return;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        setPlayerLane((prev) => (prev > 0 ? ((prev - 1) as 0 | 1 | 2) : 0));
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        setPlayerLane((prev) => (prev < 2 ? ((prev + 1) as 0 | 1 | 2) : 2));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Hold timer countdown when stopped by friend
  useEffect(() => {
    if (holdSeconds <= 0) return;
    const t = window.setInterval(() => {
      setHoldSeconds((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [holdSeconds]);

  // Spawn road obstacles and quiz gates
  useEffect(() => {
    const spawnInterval = window.setInterval(() => {
      if (activeGateRef.current || holdRef.current > 0 || arrivedRef.current) return;

      setEntities((prev) => {
        if (prev.length >= 4) return prev;
        const lane = Math.floor(Math.random() * 3) as 0 | 1 | 2;
        const shouldSpawnGate =
          nextGateIndexRef.current < mission.roadGates.length && Math.random() < 0.34;

        if (shouldSpawnGate) {
          const gate = mission.roadGates[nextGateIndexRef.current];
          nextGateIndexRef.current += 1;
          return [
            ...prev,
            {
              id: `ent-${Date.now()}-${Math.random()}`,
              lane,
              xPercent: 98,
              type: 'gate',
              gateData: gate,
            },
          ];
        }

        const type: 'dog' | 'friend' = Math.random() < 0.55 ? 'dog' : 'friend';
        return [
          ...prev,
          {
            id: `ent-${Date.now()}-${Math.random()}`,
            lane,
            xPercent: 98,
            type,
          },
        ];
      });
    }, 1500);

    return () => window.clearInterval(spawnInterval);
  }, [mission.roadGates]);

  // Main 60ms road tick
  useEffect(() => {
    const tick = window.setInterval(() => {
      if (activeGateRef.current || arrivedRef.current) return;

      const isHeld = holdRef.current > 0;

      if (!isHeld) {
        setDistanceMeters((prev) => {
          const next = prev + 1.25 * mission.level.obstacleSpeed;
          if (next >= mission.level.roadLength && !arrivedRef.current) {
            arrivedRef.current = true;
            sound.correct();
            window.setTimeout(() => {
              onArriveAtWarung(travelBonus);
            }, 450);
          }
          return Math.min(mission.level.roadLength, next);
        });
      }

      setEntities((prev) => {
        const updated: RoadEntity[] = [];
        for (const ent of prev) {
          const nextX = isHeld ? ent.xPercent : ent.xPercent - 2.3 * mission.level.obstacleSpeed;
          if (nextX < -8) continue;

          // Collision check with player around xPercent 12..22
          if (!ent.resolved && nextX >= 11 && nextX <= 22 && ent.lane === playerLaneRef.current) {
            ent.resolved = true;
            if (ent.type === 'dog') {
              sound.dogBark();
              setDistanceMeters((d) => Math.max(0, d - 12));
              setTravelBonus((b) => Math.max(0, b - 15));
              setStatusTone('warn');
              setStatusMessage('Guk! Ketemu anjing galak! Kamu kaget dan mundur 12 meter.');
            } else if (ent.type === 'friend') {
              sound.friendPause();
              setHoldSeconds(3);
              setStatusTone('warn');
              setStatusMessage('Ketemu teman main kelereng! Tertahan ngobrol 3 detik.');
            } else if (ent.type === 'gate' && ent.gateData) {
              sound.click();
              setActiveGate(ent.gateData);
              setGateFeedback(null);
            }
          }

          updated.push({ ...ent, xPercent: nextX });
        }
        return updated;
      });
    }, 65);

    return () => window.clearInterval(tick);
  }, [mission.level.obstacleSpeed, mission.level.roadLength, onArriveAtWarung, travelBonus]);

  const handleSprint = () => {
    if (holdSeconds > 0 || activeGate || arrivedRef.current) return;
    sound.click();
    setDistanceMeters((prev) => {
      const next = Math.min(mission.level.roadLength, prev + 8);
      if (next >= mission.level.roadLength && !arrivedRef.current) {
        arrivedRef.current = true;
        sound.correct();
        window.setTimeout(() => {
          onArriveAtWarung(travelBonus);
        }, 400);
      }
      return next;
    });
  };

  const handleAnswerGate = (optIndex: number) => {
    if (!activeGate || gateFeedback) return;
    const isCorrect = optIndex === activeGate.correctIndex;
    if (isCorrect) {
      sound.correct();
      setTravelBonus((b) => b + 150);
      setDistanceMeters((d) => Math.min(mission.level.roadLength, d + 18));
      setStatusTone('good');
      setStatusMessage('Benar! Bonus +150 poin dan melaju +18 meter lebih cepat!');
      setGateFeedback({
        isCorrect: true,
        text: `Hebat! ${activeGate.explanation}`,
      });
    } else {
      sound.wrong();
      setStatusTone('warn');
      setStatusMessage('Belum tepat, tetap semangat jalan ke warung!');
      setGateFeedback({
        isCorrect: false,
        text: `Catatan: ${activeGate.explanation}`,
      });
    }
  };

  const closeGate = () => {
    setActiveGate(null);
    setGateFeedback(null);
  };

  const progressPct = Math.round((distanceMeters / mission.level.roadLength) * 100);

  return (
    <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        {/* HUD Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-semibold text-emerald-700">
              Fase 2 dari 4 · Perjalanan ke Warung Bu RT
            </p>
            <h1 className="font-display mt-0.5 text-xl font-extrabold text-slate-900 sm:text-2xl">
              Antar {mission.playerName} Menuju Warung
            </h1>
          </div>

          <div className="flex items-center gap-4 text-sm">
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2">
              <span className="block text-[11px] font-medium text-slate-500">Jarak Tempuh</span>
              <span className="font-mono-num font-bold text-slate-900">
                {Math.round(distanceMeters)} / {mission.level.roadLength} m
              </span>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2">
              <span className="block text-[11px] font-medium text-emerald-700">Bonus Jalan</span>
              <span className="font-mono-num font-bold text-emerald-900">+{travelBonus}</span>
            </div>
          </div>
        </div>

        {/* Distance Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-xs font-semibold text-slate-600">
            <span>Rumah Emak</span>
            <span className="font-mono-num">{progressPct}%</span>
            <span>Warung Bu RT</span>
          </div>
          <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full bg-emerald-600 transition-all duration-150"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Status Alert Bar (Non-hue-only: icon + explicit text) */}
        <div
          className={`mt-4 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium ${
            statusTone === 'warn'
              ? 'border-amber-300 bg-amber-50 text-amber-950'
              : statusTone === 'good'
              ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
              : 'border-slate-200 bg-slate-50 text-slate-700'
          }`}
        >
          <div className="flex items-center gap-2.5">
            {statusTone === 'warn' ? (
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" />
            ) : statusTone === 'good' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
            ) : null}
            <span>{statusMessage}</span>
          </div>
          {holdSeconds > 0 && (
            <span className="font-mono-num shrink-0 rounded-md bg-amber-200 px-2.5 py-1 text-xs font-bold text-amber-950">
              Tunggu {holdSeconds}s
            </span>
          )}
        </div>

        {/* 2D Interactive 3-Lane Road Stage */}
        <div className="relative mt-5 overflow-hidden rounded-2xl border border-slate-300 bg-[#E8F0E5]">
          <img
            src="/src/assets/images/latar_jalan_desa_1795765791477.jpg"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none h-24 w-full object-cover object-center opacity-85"
          />

          {/* 3 Road Lanes */}
          <div className="relative divide-y divide-dashed divide-slate-400/70 bg-[#64748B]/20">
            {[0, 1, 2].map((laneIdx) => {
              const isPlayerHere = playerLane === laneIdx;
              const laneEntities = entities.filter((e) => e.lane === laneIdx);
              return (
                <div
                  key={laneIdx}
                  onClick={() => {
                    if (!activeGate) setPlayerLane(laneIdx as 0 | 1 | 2);
                  }}
                  className={`relative flex h-20 cursor-pointer items-center transition-colors ${
                    isPlayerHere ? 'bg-emerald-50/40' : 'hover:bg-white/25'
                  }`}
                >
                  <span className="ml-3 text-[11px] font-semibold text-slate-500">
                    Jalur {laneIdx + 1}
                  </span>

                  {/* Player Avatar */}
                  {isPlayerHere && (
                    <div
                      className="absolute left-[14%] z-20 flex items-center gap-2 transition-transform duration-150"
                      style={{ transform: holdSeconds > 0 ? 'scale(0.95)' : 'scale(1)' }}
                    >
                      <img
                        src="/src/assets/images/anak_sd_karakter_1795765790404.jpg"
                        alt={mission.playerName}
                        referrerPolicy="no-referrer"
                        className="h-14 w-14 rounded-xl border-2 border-emerald-700 bg-white object-cover shadow-md"
                      />
                    </div>
                  )}

                  {/* Obstacles & Bonus Quiz Gates */}
                  {laneEntities.map((ent) => (
                    <div
                      key={ent.id}
                      style={{ left: `${ent.xPercent}%` }}
                      className="absolute z-10 -translate-x-1/2 transition-none"
                    >
                      {ent.type === 'dog' && (
                        <div className="flex flex-col items-center rounded-xl border border-red-300 bg-red-50 px-2.5 py-1.5 shadow-sm">
                          <span className="text-lg leading-none" aria-hidden="true">
                            🐕
                          </span>
                          <span className="mt-0.5 text-[10px] font-bold text-red-900">
                            Anjing
                          </span>
                        </div>
                      )}
                      {ent.type === 'friend' && (
                        <div className="flex flex-col items-center rounded-xl border border-amber-300 bg-amber-50 px-2.5 py-1.5 shadow-sm">
                          <span className="text-lg leading-none" aria-hidden="true">
                            🧒
                          </span>
                          <span className="mt-0.5 text-[10px] font-bold text-amber-900">
                            Teman
                          </span>
                        </div>
                      )}
                      {ent.type === 'gate' && (
                        <div className="flex flex-col items-center rounded-xl border-2 border-sky-600 bg-sky-50 px-3 py-1.5 shadow-sm">
                          <span className="text-base leading-none font-extrabold text-sky-800">
                            ?
                          </span>
                          <span className="mt-0.5 text-[10px] font-bold text-sky-900">
                            Kuis +150
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        {/* Touch & Mouse Controls */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            Tips: Klik jalur jalan, tekan tombol Panah Atas/Bawah, atau gunakan tombol kendali.
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPlayerLane((p) => (p > 0 ? ((p - 1) as 0 | 1 | 2) : 0))}
              disabled={playerLane === 0 || Boolean(activeGate)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ArrowUp className="h-4 w-4" />
              <span>Naik Jalur</span>
            </button>
            <button
              type="button"
              onClick={handleSprint}
              disabled={holdSeconds > 0 || Boolean(activeGate)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FastForward className="h-4 w-4" />
              <span>Lari Cepat</span>
            </button>
            <button
              type="button"
              onClick={() => setPlayerLane((p) => (p < 2 ? ((p + 1) as 0 | 1 | 2) : 2))}
              disabled={playerLane === 2 || Boolean(activeGate)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ArrowDown className="h-4 w-4" />
              <span>Turun Jalur</span>
            </button>
          </div>
        </div>
      </div>

      {/* Road Quiz Bonus Gate Modal */}
      {activeGate && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <p className="text-xs font-semibold text-sky-700">
              Pos Kuis Jalan · {activeGate.topic}
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-slate-900">
              {activeGate.prompt}
            </h2>

            {activeGate.visualType === 'fraction' && activeGate.visualFraction && (
              <div className="mt-4 flex justify-center rounded-xl border border-slate-200 bg-slate-50 p-4">
                <FractionVisual
                  numerator={activeGate.visualFraction.numerator}
                  denominator={activeGate.visualFraction.denominator}
                  size={104}
                />
              </div>
            )}

            {activeGate.visualType === 'numberline' && activeGate.visualNumberLine && (
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
                <NumberLineVisual
                  min={activeGate.visualNumberLine.min}
                  max={activeGate.visualNumberLine.max}
                  highlight={activeGate.visualNumberLine.highlight}
                  missing={activeGate.visualNumberLine.missing}
                />
              </div>
            )}

            <div className="mt-5 grid grid-cols-3 gap-3">
              {activeGate.options.map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  disabled={Boolean(gateFeedback)}
                  onClick={() => handleAnswerGate(idx)}
                  className="font-mono-num min-h-[48px] cursor-pointer rounded-xl border border-slate-300 bg-white px-3 py-3 text-base font-bold text-slate-900 transition-colors hover:border-sky-600 hover:bg-sky-50 disabled:cursor-default"
                >
                  {opt}
                </button>
              ))}
            </div>

            {gateFeedback && (
              <div
                className={`mt-5 rounded-xl border p-4 text-sm ${
                  gateFeedback.isCorrect
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                    : 'border-amber-300 bg-amber-50 text-amber-950'
                }`}
              >
                <p className="font-medium">{gateFeedback.text}</p>
                <button
                  type="button"
                  onClick={closeGate}
                  className="mt-3 cursor-pointer rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
                >
                  Lanjut Berjalan
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
};
