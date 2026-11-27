import React, { useState } from 'react';
import { Star, Trash2, ArrowLeft } from 'lucide-react';
import { LeaderboardEntry } from '../types/game';
import { LEVELS } from '../data/levels';

interface LeaderboardViewProps {
  entries: LeaderboardEntry[];
  onClearEntries: () => void;
  onBackHome: () => void;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({
  entries,
  onClearEntries,
  onBackHome,
}) => {
  const [filterLevel, setFilterLevel] = useState<number | 'all'>('all');

  const filtered = entries
    .filter((e) => (filterLevel === 'all' ? true : e.levelId === filterLevel))
    .sort((a, b) => b.score - a.score);

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <p className="text-xs font-semibold text-amber-700">
              Catatan Prestasi Siswa
            </p>
            <h1 className="font-display mt-1 text-2xl font-extrabold text-slate-900">
              Papan Skor Misi Warung Emak
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            {entries.length > 0 && (
              <button
                type="button"
                onClick={onClearEntries}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-800 hover:bg-red-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Hapus Skor</span>
              </button>
            )}
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kembali</span>
            </button>
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="mt-5 flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1.5">
          <button
            type="button"
            onClick={() => setFilterLevel('all')}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              filterLevel === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Semua Level
          </button>
          {LEVELS.map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              onClick={() => setFilterLevel(lvl.id)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                filterLevel === lvl.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Level {lvl.id}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-12 text-center">
            <p className="font-display text-base font-bold text-slate-800">
              Belum ada skor tercatat
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Selesaikan satu misi belanja Emak untuk mencatat skormu di papan ini.
            </p>
          </div>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                  <th className="py-3 pr-4">Peringkat</th>
                  <th className="py-3 pr-4">Nama Siswa</th>
                  <th className="py-3 pr-4">Level</th>
                  <th className="py-3 pr-4">Bintang</th>
                  <th className="py-3 text-right">Skor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((entry, idx) => (
                  <tr key={entry.id} className="hover:bg-slate-50/70">
                    <td className="font-mono-num py-3 pr-4 font-bold text-slate-700">
                      #{idx + 1}
                    </td>
                    <td className="py-3 pr-4 font-semibold text-slate-900">
                      {entry.playerName}
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-600">
                      {entry.levelName}
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className={`h-4 w-4 ${
                              s <= entry.stars
                                ? 'fill-amber-400 text-amber-500'
                                : 'fill-slate-100 text-slate-300'
                            }`}
                          />
                        ))}
                      </div>
                    </td>
                    <td className="font-mono-num py-3 text-right font-extrabold text-emerald-800">
                      {entry.score}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
};
