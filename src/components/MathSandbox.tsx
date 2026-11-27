import React, { useState } from 'react';
import { RotateCcw, ArrowLeft } from 'lucide-react';
import { FractionShape } from '../types/game';
import { fractionToWords } from '../data/levels';
import { FractionVisual, NumberLineVisual } from './FractionVisual';
import { sound } from '../utils/sound';

interface MathSandboxProps {
  onBackHome: () => void;
}

export const MathSandbox: React.FC<MathSandboxProps> = ({ onBackHome }) => {
  const [activeTab, setActiveTab] = useState<'fraction' | 'integer'>('fraction');

  // Fraction Explorer State
  const [shape, setShape] = useState<FractionShape>('circle');
  const [numA, setNumA] = useState(1);
  const [den, setDen] = useState(4);
  const [numB, setNumB] = useState(2);

  // Integer Number Line Explorer State
  const [startInt, setStartInt] = useState(0);
  const [jumpDelta, setJumpDelta] = useState(3);

  const clampedNumA = Math.min(den, numA);
  const clampedNumB = Math.min(den, numB);
  const sumNum = clampedNumA + clampedNumB;

  const targetInt = Math.max(-10, Math.min(10, startInt + jumpDelta));

  const comparisonSymbol =
    clampedNumA > clampedNumB ? '>' : clampedNumA < clampedNumB ? '<' : '=';

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-sky-700">
            Laboratorium Interaktif · Kelas 3 SD
          </p>
          <h1 className="font-display mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Lab Eksplorasi Pecahan &amp; Bilangan Bulat
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 rounded-xl bg-slate-200/70 p-1">
            <button
              type="button"
              onClick={() => {
                sound.click();
                setActiveTab('fraction');
              }}
              className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-bold whitespace-nowrap transition-colors ${
                activeTab === 'fraction'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Eksplorasi Pecahan
            </button>
            <button
              type="button"
              onClick={() => {
                sound.click();
                setActiveTab('integer');
              }}
              className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-bold whitespace-nowrap transition-colors ${
                activeTab === 'integer'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Garis Bilangan Bulat
            </button>
          </div>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali</span>
          </button>
        </div>
      </div>

      {activeTab === 'fraction' ? (
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
          {/* Left Stage */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Papan Visual Pecahan Konkret
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Klik langsung potongan kue/batang di bawah ini untuk mengubah pembilang!
            </p>

            <div className="mt-6 grid gap-6 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:grid-cols-2">
              <div className="flex flex-col items-center">
                <span className="text-xs font-semibold text-emerald-800">Pecahan Pertama (A)</span>
                <div className="mt-3">
                  <FractionVisual
                    numerator={clampedNumA}
                    denominator={den}
                    shape={shape}
                    size={132}
                    accentColor="#059669"
                    secondaryColor="#D1FAE5"
                    interactive
                    onChangeNumerator={(n) => {
                      sound.addItem();
                      setNumA(n);
                    }}
                  />
                </div>
                <p className="mt-2 text-xs font-medium text-slate-600">
                  Dibaca:{' '}
                  <strong className="text-slate-900">
                    {clampedNumA === 0
                      ? 'nol bagian'
                      : fractionToWords({ numerator: clampedNumA, denominator: den })}
                  </strong>
                </p>
              </div>

              <div className="flex flex-col items-center">
                <span className="text-xs font-semibold text-amber-800">Pecahan Kedua (B)</span>
                <div className="mt-3">
                  <FractionVisual
                    numerator={clampedNumB}
                    denominator={den}
                    shape={shape}
                    size={132}
                    accentColor="#D97706"
                    secondaryColor="#FEF3C7"
                    interactive
                    onChangeNumerator={(n) => {
                      sound.addItem();
                      setNumB(n);
                    }}
                  />
                </div>
                <p className="mt-2 text-xs font-medium text-slate-600">
                  Dibaca:{' '}
                  <strong className="text-slate-900">
                    {clampedNumB === 0
                      ? 'nol bagian'
                      : fractionToWords({ numerator: clampedNumB, denominator: den })}
                  </strong>
                </p>
              </div>
            </div>

            {/* Live Comparison & Addition Readout */}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-semibold text-slate-500">Perbandingan Nilai</p>
                <p className="font-mono-num mt-1.5 text-2xl font-extrabold text-slate-900">
                  {clampedNumA}/{den} {comparisonSymbol} {clampedNumB}/{den}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  {comparisonSymbol === '>'
                    ? 'Pecahan A lebih besar dari Pecahan B.'
                    : comparisonSymbol === '<'
                    ? 'Pecahan A lebih kecil dari Pecahan B.'
                    : 'Kedua pecahan bernilai sama besar.'}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-semibold text-slate-500">
                  Penjumlahan Penyebut Sama
                </p>
                <p className="font-mono-num mt-1.5 text-2xl font-extrabold text-emerald-800">
                  {clampedNumA}/{den} + {clampedNumB}/{den} = {sumNum}/{den}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Penyebut tetap ({den}), hanya pembilang dijumlahkan ({clampedNumA} + {clampedNumB}).
                </p>
              </div>
            </div>
          </section>

          {/* Right Control Deck */}
          <aside className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Kendali Pecahan
            </h2>

            <div className="mt-5 space-y-5">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Bentuk Benda Warung
                </label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'circle', label: 'Kue Bulat' },
                      { id: 'bar', label: 'Batang Cokelat' },
                      { id: 'bag', label: 'Takaran Kg' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setShape(item.id)}
                      className={`cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        shape === item.id
                          ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>Penyebut (Jumlah Semua Potongan)</span>
                  <span className="font-mono-num text-slate-900">{den} bagian</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={8}
                  value={den}
                  onChange={(e) => setDen(Number(e.target.value))}
                  className="mt-2 w-full accent-emerald-700"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>Pembilang A (Bagian Diambil)</span>
                  <span className="font-mono-num text-emerald-800">{clampedNumA} bagian</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={den}
                  value={clampedNumA}
                  onChange={(e) => setNumA(Number(e.target.value))}
                  className="mt-2 w-full accent-emerald-700"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>Pembilang B (Pembanding)</span>
                  <span className="font-mono-num text-amber-800">{clampedNumB} bagian</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={den}
                  value={clampedNumB}
                  onChange={(e) => setNumB(Number(e.target.value))}
                  className="mt-2 w-full accent-amber-600"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setShape('circle');
                  setDen(4);
                  setNumA(1);
                  setNumB(2);
                }}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Atur Ulang ke 1/4 &amp; 2/4</span>
              </button>
            </div>
          </aside>
        </div>
      ) : (
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
          {/* Integer Number Line Stage */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-8">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Garis Bilangan Bulat (-10 sampai 10)
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Bilangan bulat positif berada di sebelah kanan 0, dan bilangan bulat negatif di sebelah kiri 0.
            </p>

            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
              <NumberLineVisual
                min={-10}
                max={10}
                step={1}
                highlight={targetInt}
                onSelectValue={(val) => {
                  sound.click();
                  setStartInt(val);
                  setJumpDelta(0);
                }}
              />
            </div>

            <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
              <p className="text-xs font-semibold text-emerald-800">Kalimat Matematika</p>
              <p className="font-mono-num mt-1 text-2xl font-extrabold text-emerald-950">
                {startInt} {jumpDelta >= 0 ? `+ ${jumpDelta}` : `- ${Math.abs(jumpDelta)}`} = {targetInt}
              </p>
              <p className="mt-1 text-xs text-emerald-900">
                Mulai dari titik <strong>{startInt}</strong>, lalu melangkah{' '}
                <strong>
                  {jumpDelta >= 0
                    ? `${jumpDelta} langkah ke kanan`
                    : `${Math.abs(jumpDelta)} langkah ke kiri`}
                </strong>{' '}
                mencapai titik <strong>{targetInt}</strong>.
              </p>
            </div>
          </section>

          <aside className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Kontrol Langkah Bilangan
            </h2>

            <div className="mt-5 space-y-5">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>Titik Awal</span>
                  <span className="font-mono-num text-slate-900">{startInt}</span>
                </div>
                <input
                  type="range"
                  min={-6}
                  max={6}
                  value={startInt}
                  onChange={(e) => setStartInt(Number(e.target.value))}
                  className="mt-2 w-full accent-emerald-700"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>Loncatan (+ Kanan / - Kiri)</span>
                  <span className="font-mono-num text-sky-800">
                    {jumpDelta >= 0 ? `+${jumpDelta}` : jumpDelta}
                  </span>
                </div>
                <input
                  type="range"
                  min={-6}
                  max={6}
                  value={jumpDelta}
                  onChange={(e) => setJumpDelta(Number(e.target.value))}
                  className="mt-2 w-full accent-sky-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                {[-3, -1, 1, 3].map((stepVal) => (
                  <button
                    key={stepVal}
                    type="button"
                    onClick={() => {
                      sound.click();
                      setJumpDelta((d) => Math.max(-8, Math.min(8, d + stepVal)));
                    }}
                    className="font-mono-num cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50"
                  >
                    {stepVal > 0 ? `+${stepVal} Kanan` : `${stepVal} Kiri`}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setStartInt(0);
                  setJumpDelta(3);
                }}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Garis Bilangan</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
};
