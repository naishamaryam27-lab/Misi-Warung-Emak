import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { GameScreen } from '../types/game';

interface TopBarProps {
  currentScreen: GameScreen;
  onNavigate: (screen: GameScreen) => void;
  onOpenGuide: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentScreen,
  onNavigate,
  onOpenGuide,
  isMuted,
  onToggleMute,
}) => {
  const isPlayingMission =
    currentScreen === 'MEMORIZE' ||
    currentScreen === 'TRAVEL' ||
    currentScreen === 'SHOPPING' ||
    currentScreen === 'CHECKOUT';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('TITLE_MENU')}
          className="font-display cursor-pointer text-left text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600"
        >
          Misi Warung Emak
        </button>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => onNavigate('TITLE_MENU')}
            className={`cursor-pointer whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
              currentScreen === 'TITLE_MENU'
                ? 'border-emerald-600 text-slate-900 font-semibold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Beranda
          </button>
          <button
            type="button"
            onClick={() => onNavigate('SANDBOX')}
            className={`cursor-pointer whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
              currentScreen === 'SANDBOX'
                ? 'border-emerald-600 text-slate-900 font-semibold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Lab Pecahan
          </button>
          <button
            type="button"
            onClick={() => onNavigate('LEADERBOARD')}
            className={`cursor-pointer whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
              currentScreen === 'LEADERBOARD'
                ? 'border-emerald-600 text-slate-900 font-semibold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Papan Skor
          </button>
          <button
            type="button"
            onClick={onOpenGuide}
            className="cursor-pointer whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 transition-colors hover:text-slate-900"
          >
            Panduan
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          {isPlayingMission ? (
            <button
              type="button"
              onClick={onToggleMute}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              <span>{isMuted ? 'Suara Mati' : 'Suara Aktif'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleMute}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-emerald-800"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              <span>{isMuted ? 'Aktifkan Suara' : 'Suara Aktif'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Navigasi seluler"
        className="flex md:hidden items-center justify-around border-t border-slate-100 px-3 py-2 text-xs font-medium text-slate-600"
      >
        <button
          type="button"
          onClick={() => onNavigate('TITLE_MENU')}
          className={`whitespace-nowrap shrink-0 px-2 py-1 ${
            currentScreen === 'TITLE_MENU' ? 'font-bold text-emerald-700' : ''
          }`}
        >
          Beranda
        </button>
        <button
          type="button"
          onClick={() => onNavigate('SANDBOX')}
          className={`whitespace-nowrap shrink-0 px-2 py-1 ${
            currentScreen === 'SANDBOX' ? 'font-bold text-emerald-700' : ''
          }`}
        >
          Lab Pecahan
        </button>
        <button
          type="button"
          onClick={() => onNavigate('LEADERBOARD')}
          className={`whitespace-nowrap shrink-0 px-2 py-1 ${
            currentScreen === 'LEADERBOARD' ? 'font-bold text-emerald-700' : ''
          }`}
        >
          Papan Skor
        </button>
        <button
          type="button"
          onClick={onOpenGuide}
          className="whitespace-nowrap shrink-0 px-2 py-1"
        >
          Panduan
        </button>
      </nav>
    </header>
  );
};
