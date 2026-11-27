import React, { useEffect, useState } from 'react';
import { Volume2, ArrowRight } from 'lucide-react';
import { ActiveMission } from '../types/game';
import { FractionVisual } from './FractionVisual';
import { sound } from '../utils/sound';

interface MemorizePhaseProps {
  mission: ActiveMission;
  onProceedToTravel: () => void;
}

export const MemorizePhase: React.FC<MemorizePhaseProps> = ({
  mission,
  onProceedToTravel,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(mission.level.memorizeSeconds);

  const buildSpokenScript = () => {
    const listText = mission.tasks.map((t) => t.spokenLabel).join(', dan ');
    return `Halo ${mission.playerName}, tolong belikan Emak di warung Bu RT: ${listText}. Hati-hati di jalan ya Nak!`;
  };

  useEffect(() => {
    sound.speakIndonesian(buildSpokenScript());
    return () => {
      sound.stopSpeech();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mission]);

  useEffect(() => {
    if (secondsLeft <= 0) {
      onProceedToTravel();
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [secondsLeft, onProceedToTravel]);

  const progressPct = Math.max(
    0,
    Math.min(100, (secondsLeft / mission.level.memorizeSeconds) * 100)
  );

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        {/* Header status row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-semibold text-emerald-700">
              Fase 1 dari 4 · {mission.level.name}
            </p>
            <h1 className="font-display mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Dengarkan &amp; Hafalkan Pesan Emak
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => sound.speakIndonesian(buildSpokenScript())}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50"
            >
              <Volume2 className="h-4 w-4 text-emerald-700" />
              <span>Bacakan Lagi</span>
            </button>
            <div className="rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-right">
              <span className="block text-[11px] font-semibold text-amber-800">
                Waktu Hafalan
              </span>
              <span className="font-mono-num text-lg font-bold text-amber-950">
                {secondsLeft} detik
              </span>
            </div>
          </div>
        </div>

        {/* Countdown bar */}
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full bg-emerald-600 transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Emak Dialogue + Shopping List */}
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
          <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-[#FBF9F5] p-5 text-center lg:col-span-4">
            <img
              src="/src/assets/images/emak_karakter_1795765790187.jpg"
              alt="Emak memberi daftar belanja"
              referrerPolicy="no-referrer"
              className="h-44 w-44 rounded-2xl border border-slate-200 object-cover"
            />
            <p className="mt-4 text-sm font-semibold text-slate-900">
              Pesan Emak untuk {mission.playerName}:
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              &ldquo;Ingat baik-baik ya Nak, berapa banyak bilangan bulatnya dan berapa bagian
              pecahannya!&rdquo;
            </p>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Daftar Belanjaan ({mission.tasks.length} Barang)
            </h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {mission.tasks.map((task, idx) => (
                <div
                  key={`${task.itemId}-${idx}`}
                  className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      {task.kind === 'fraction' ? 'Materi Pecahan' : 'Materi Bilangan Bulat'}
                    </p>
                    <p className="font-display mt-1 text-lg font-bold text-slate-900">
                      {task.displayLabel}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Dibaca: <span className="font-medium text-slate-800">{task.spokenLabel}</span>
                    </p>
                  </div>

                  <div className="shrink-0">
                    {task.kind === 'fraction' && task.targetFraction ? (
                      <FractionVisual
                        numerator={task.targetFraction.numerator}
                        denominator={task.targetFraction.denominator}
                        shape={task.shape}
                        accentColor={task.accentColor}
                        secondaryColor={task.secondaryColor}
                        size={76}
                      />
                    ) : (
                      <div className="flex h-16 w-16 flex-col items-center justify-center rounded-xl border border-amber-300 bg-amber-50">
                        <span className="font-mono-num text-2xl font-extrabold text-amber-900">
                          {task.targetWholeQty}
                        </span>
                        <span className="text-[11px] font-semibold text-amber-800">
                          {task.unit}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
              <p className="text-xs text-slate-600">
                Uang bekal dari Emak:{' '}
                <span className="font-mono-num font-bold text-slate-900">
                  Rp{mission.paidAmount.toLocaleString('id-ID')}
                </span>
              </p>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  onProceedToTravel();
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-emerald-800"
              >
                <span>Sudah Hafal, Berangkat!</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
