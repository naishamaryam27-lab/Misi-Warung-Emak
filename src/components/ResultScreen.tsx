import React, { useEffect } from 'react';
import { RotateCcw, Trophy, Star, Home } from 'lucide-react';
import { ActiveMission, MissionScoreBreakdown } from '../types/game';
import { sound } from '../utils/sound';

interface ResultScreenProps {
  mission: ActiveMission;
  breakdown: MissionScoreBreakdown;
  onPlayAgain: () => void;
  onBackToMenu: () => void;
  onOpenLeaderboard: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  mission,
  breakdown,
  onPlayAgain,
  onBackToMenu,
  onOpenLeaderboard,
}) => {
  useEffect(() => {
    sound.victory();
  }, []);

  const titleByStars =
    breakdown.stars === 3
      ? 'Luar Biasa! Misi Sempurna!'
      : breakdown.stars === 2
      ? 'Bagus Sekali! Emak Senang!'
      : 'Terus Semangat Belajar!';

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`h-10 w-10 ${
                  s <= breakdown.stars
                    ? 'fill-amber-400 text-amber-500'
                    : 'fill-slate-100 text-slate-300'
                }`}
              />
            ))}
          </div>

          <p className="mt-3 text-xs font-semibold text-emerald-700">
            Misi Selesai · {mission.level.name} · {mission.playerName}
          </p>
          <h1 className="font-display mt-1 text-3xl font-extrabold text-slate-900">
            {titleByStars}
          </h1>

          <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-8 py-4">
            <span className="block text-xs font-semibold text-emerald-800">
              Total Skor Akhir
            </span>
            <span className="font-mono-num text-4xl font-extrabold text-emerald-950">
              {breakdown.totalScore}
            </span>
          </div>
        </div>

        {/* Score Breakdown Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Ketepatan Belanja</p>
            <p className="font-mono-num mt-1 text-xl font-bold text-slate-900">
              +{breakdown.shoppingAccuracyPoints}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              {breakdown.correctItemsCount}/{breakdown.totalItemsCount} barang tepat
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Perjalanan &amp; Kuis</p>
            <p className="font-mono-num mt-1 text-xl font-bold text-slate-900">
              +{breakdown.travelBonusPoints}
            </p>
            <p className="mt-1 text-xs text-slate-600">Bonus jalan &amp; pos kuis</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Matematika Kasir</p>
            <p className="font-mono-num mt-1 text-xl font-bold text-slate-900">
              +{breakdown.mathBonusPoints}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              {breakdown.correctMathCount}/{breakdown.totalMathCount} soal benar
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Daya Ingat Emak</p>
            <p className="font-mono-num mt-1 text-xl font-bold text-slate-900">
              +{breakdown.noPeekBonus}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              {breakdown.noPeekBonus > 0 ? 'Tanpa mengintip catatan' : 'Memakai catatan bantuan'}
            </p>
          </div>
        </div>

        {/* Character Celebration */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-[#FBF9F5] p-4">
          <div className="flex items-center gap-3.5">
            <img
              src="/src/assets/images/emak_karakter_1795765790187.jpg"
              alt="Emak senang"
              referrerPolicy="no-referrer"
              className="h-16 w-16 rounded-xl border border-slate-200 object-cover"
            />
            <div>
              <p className="font-display text-sm font-bold text-slate-900">
                Emak berkata:
              </p>
              <p className="text-xs text-slate-600">
                &ldquo;Terima kasih {mission.playerName}! Kamu makin pintar berhitung bilangan bulat dan
                pecahan.&rdquo;
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onPlayAgain}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-800"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Main Lagi</span>
            </button>
            <button
              type="button"
              onClick={onOpenLeaderboard}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              <Trophy className="h-4 w-4 text-amber-600" />
              <span>Papan Skor</span>
            </button>
            <button
              type="button"
              onClick={onBackToMenu}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              <Home className="h-4 w-4" />
              <span>Pilih Level</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
