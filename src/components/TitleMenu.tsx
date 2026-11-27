import React from 'react';
import { Play, Compass, Trophy } from 'lucide-react';
import { LevelConfig } from '../types/game';
import { LEVELS } from '../data/levels';

interface TitleMenuProps {
  playerName: string;
  onChangePlayerName: (name: string) => void;
  selectedLevelId: number;
  onSelectLevel: (id: number) => void;
  onStartMission: (level: LevelConfig) => void;
  onOpenSandbox: () => void;
  onOpenLeaderboard: () => void;
}

export const TitleMenu: React.FC<TitleMenuProps> = ({
  playerName,
  onChangePlayerName,
  selectedLevelId,
  onSelectLevel,
  onStartMission,
  onOpenSandbox,
  onOpenLeaderboard,
}) => {
  const selectedLevel = LEVELS.find((l) => l.id === selectedLevelId) ?? LEVELS[0];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
      {/* Hero Split */}
      <section className="grid items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-6">
          <div>
            <p className="text-xs font-semibold text-emerald-700">
              Matematika Kelas 3 SD · Bilangan Bulat &amp; Pecahan
            </p>
            <h1 className="font-display text-balance mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Disuruh Emak ke Warung Bu RT
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Hafalkan pesan belanja Emak, hindari rintangan di jalan desa, pilih pecahan kue dan
              jumlah barang yang tepat, lalu hitung kembalian di kasir Bu RT.
            </p>

            {/* Player Name Form */}
            <div className="mt-6">
              <label
                htmlFor="player-name-input"
                className="block text-sm font-semibold text-slate-800"
              >
                Nama Panggilanmu
              </label>
              <input
                id="player-name-input"
                type="text"
                maxLength={24}
                value={playerName}
                onChange={(e) => onChangePlayerName(e.target.value)}
                placeholder="Contoh: Bima, Sari, Raka..."
                className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-base font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={() => onStartMission(selectedLevel)}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Mulai {selectedLevel.name.split('·')[0].trim()}</span>
            </button>
            <button
              type="button"
              onClick={onOpenSandbox}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50"
            >
              <Compass className="h-4 w-4 text-sky-700" />
              <span>Latihan Lab Pecahan</span>
            </button>
            <button
              type="button"
              onClick={onOpenLeaderboard}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50"
            >
              <Trophy className="h-4 w-4 text-amber-600" />
              <span>Papan Skor</span>
            </button>
          </div>
        </div>

        {/* Hero Visual Backdrop */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-emerald-900 lg:col-span-6">
          <img
            src="/src/assets/images/latar_jalan_desa_1795765791477.jpg"
            alt="Jalan desa cerah dari rumah Emak menuju Warung Bu RT"
            referrerPolicy="no-referrer"
            className="h-64 w-full object-cover sm:h-80 lg:h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end gap-4 p-5 sm:p-6">
            <img
              src="/src/assets/images/emak_karakter_1795765790187.jpg"
              alt="Ilustrasi Emak membawa keranjang belanja"
              referrerPolicy="no-referrer"
              className="h-20 w-20 shrink-0 rounded-xl border-2 border-white/80 bg-amber-50 object-cover shadow-md sm:h-24 sm:w-24"
            />
            <div className="text-white">
              <p className="text-xs font-semibold text-emerald-300">
                Pesan Emak Hari Ini
              </p>
              <p className="font-display mt-0.5 text-lg font-bold leading-snug sm:text-xl">
                &ldquo;Jangan lupa bawa catatan, hati-hati di jalan, dan hitung kembaliannya ya!&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Level Selection Grid */}
      <section className="mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Pilih Tingkat Tantangan
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Sesuaikan level dengan kemampuan berhitung bilangan bulat dan pecahanmu.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500">
            5 Level Tersedia · Kurikulum Kelas 3 SD
          </span>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {LEVELS.map((lvl) => {
            const isSelected = lvl.id === selectedLevelId;
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => onSelectLevel(lvl.id)}
                className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                  isSelected
                    ? 'border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-600/20'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                }`}
              >
                <div>
                  <div className="text-xs font-semibold text-slate-500">
                    <span>{lvl.difficultyLabel}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono-num">{lvl.itemCount} barang</span>
                  </div>
                  <h3 className="font-display mt-2 text-lg font-bold text-slate-900">
                    {lvl.name}
                  </h3>
                  <p className="mt-2 text-xs font-semibold text-emerald-800">
                    {lvl.topicSummary}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {lvl.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200/80 pt-3 text-xs font-semibold">
                  <span className={isSelected ? 'text-emerald-700' : 'text-slate-600'}>
                    {isSelected ? 'Terpilih' : 'Pilih Level'}
                  </span>
                  <span className="font-mono-num text-slate-500">
                    {lvl.memorizeSeconds}s hafal
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
};
