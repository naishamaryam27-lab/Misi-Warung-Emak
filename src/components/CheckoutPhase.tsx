import React, { useState } from 'react';
import { CheckCircle2, XCircle, HelpCircle, ArrowRight } from 'lucide-react';
import { ActiveMission, FractionValue } from '../types/game';
import { formatFraction, formatRupiah } from '../data/levels';
import { FractionVisual } from './FractionVisual';
import { sound } from '../utils/sound';

interface CheckoutPhaseProps {
  mission: ActiveMission;
  basket: Record<string, { wholeQty: number; fraction?: FractionValue }>;
  onCompleteCheckout: (correctMathCount: number, correctItemsCount: number) => void;
}

export function evaluateBasketAccuracy(
  mission: ActiveMission,
  basket: Record<string, { wholeQty: number; fraction?: FractionValue }>
): { correctItemsCount: number; itemResults: { name: string; expected: string; got: string; ok: boolean }[] } {
  let correctItemsCount = 0;
  const itemResults = mission.tasks.map((task) => {
    const entry = basket[task.itemId];
    if (task.kind === 'whole') {
      const gotQty = entry?.wholeQty ?? 0;
      const ok = gotQty === task.targetWholeQty;
      if (ok) correctItemsCount += 1;
      return {
        name: task.itemName,
        expected: `${task.targetWholeQty} ${task.unit}`,
        got: `${gotQty} ${task.unit}`,
        ok,
      };
    } else {
      const target = task.targetFraction!;
      const gotFrac = entry?.fraction ?? { numerator: 0, denominator: target.denominator };
      // Equivalent fractions (e.g. 2/4 == 1/2) are mathematically valid too!
      const ok =
        gotFrac.numerator > 0 &&
        gotFrac.numerator * target.denominator === target.numerator * gotFrac.denominator;
      if (ok) correctItemsCount += 1;
      return {
        name: task.itemName,
        expected: `${formatFraction(target)} ${task.unit}`,
        got: `${formatFraction(gotFrac)} ${task.unit}`,
        ok,
      };
    }
  });

  return { correctItemsCount, itemResults };
}

export const CheckoutPhase: React.FC<CheckoutPhaseProps> = ({
  mission,
  basket,
  onCompleteCheckout,
}) => {
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedValue, setSelectedValue] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [correctMathCount, setCorrectMathCount] = useState(0);

  const { correctItemsCount, itemResults } = evaluateBasketAccuracy(mission, basket);
  const currentQ = mission.checkoutQuestions[questionIdx];
  const isAnswered = selectedValue !== null;
  const isCorrect = isAnswered && selectedValue === currentQ.correctValue;

  const handleChooseOption = (val: string) => {
    if (isAnswered) return;
    setSelectedValue(val);
    if (val === currentQ.correctValue) {
      sound.correct();
      setCorrectMathCount((c) => c + 1);
    } else {
      sound.wrong();
    }
  };

  const handleNext = () => {
    sound.click();
    if (questionIdx + 1 < mission.checkoutQuestions.length) {
      setQuestionIdx((i) => i + 1);
      setSelectedValue(null);
      setShowHint(false);
    } else {
      onCompleteCheckout(correctMathCount, correctItemsCount);
    }
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Left: Basket Check & Bu RT */}
        <aside className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center gap-3.5 border-b border-slate-200 pb-4">
            <img
              src="/src/assets/images/bu_rt_warung_1795765790884.jpg"
              alt="Bu RT di meja kasir"
              referrerPolicy="no-referrer"
              className="h-16 w-16 shrink-0 rounded-xl border border-slate-200 object-cover"
            />
            <div>
              <p className="text-xs font-semibold text-emerald-700">
                Pemeriksaan Keranjang
              </p>
              <h2 className="font-display text-lg font-bold text-slate-900">
                {correctItemsCount} dari {mission.tasks.length} Barang Tepat
              </h2>
            </div>
          </div>

          <ul className="mt-4 divide-y divide-slate-100">
            {itemResults.map((res, idx) => (
              <li key={idx} className="flex items-center justify-between gap-2 py-2.5 text-xs">
                <div className="flex items-center gap-2">
                  {res.ok ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="h-4 w-4 shrink-0 text-red-600" />
                  )}
                  <span className="font-semibold text-slate-800">{res.name}</span>
                </div>
                <div className="text-right">
                  <span
                    className={`font-mono-num font-bold ${
                      res.ok ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {res.got}
                  </span>
                  {!res.ok && (
                    <span className="block text-[11px] text-slate-500">
                      Pesanan: {res.expected}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
            <div className="flex justify-between py-1">
              <span className="text-slate-600">Total Harga Belanja</span>
              <span className="font-mono-num font-bold text-slate-900">
                {formatRupiah(mission.totalBill)}
              </span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-600">Uang Dibayar</span>
              <span className="font-mono-num font-bold text-emerald-800">
                {formatRupiah(mission.paidAmount)}
              </span>
            </div>
          </div>
        </aside>

        {/* Right: Checkout Math Question */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <p className="text-xs font-semibold text-emerald-700">
                Fase 4 dari 4 · Soal Kasir {questionIdx + 1} dari {mission.checkoutQuestions.length}
              </p>
              <h1 className="font-display mt-1 text-2xl font-extrabold text-slate-900">
                Tantangan {currentQ.topic}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-900 hover:bg-sky-100"
            >
              <HelpCircle className="h-4 w-4" />
              <span>{showHint ? 'Tutup Bantuan' : 'Bantuan Visual'}</span>
            </button>
          </div>

          <p className="mt-5 text-base font-semibold leading-relaxed text-slate-900 sm:text-lg">
            {currentQ.prompt}
          </p>

          {/* Optional Interactive / Visual Aid */}
          {showHint && (
            <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50/70 p-4">
              <p className="text-xs font-semibold text-sky-900">{currentQ.hintText}</p>
              {currentQ.visualAid?.type === 'fraction_add' && (
                <div className="mt-3 flex flex-wrap items-center justify-center gap-4">
                  <FractionVisual
                    numerator={currentQ.visualAid.a.numerator}
                    denominator={currentQ.visualAid.a.denominator}
                    size={84}
                    accentColor="#0284C7"
                    secondaryColor="#E0F2FE"
                  />
                  {currentQ.visualAid.b.numerator > 0 && (
                    <>
                      <span className="font-mono-num text-2xl font-bold text-slate-700">
                        {currentQ.visualAid.op}
                      </span>
                      <FractionVisual
                        numerator={currentQ.visualAid.b.numerator}
                        denominator={currentQ.visualAid.b.denominator}
                        size={84}
                        accentColor="#D97706"
                        secondaryColor="#FEF3C7"
                      />
                    </>
                  )}
                </div>
              )}
              {currentQ.visualAid?.type === 'fraction_compare' && (
                <div className="mt-3 flex flex-wrap items-center justify-center gap-6">
                  <FractionVisual
                    numerator={currentQ.visualAid.a.numerator}
                    denominator={currentQ.visualAid.a.denominator}
                    size={88}
                    accentColor="#059669"
                  />
                  <span className="text-sm font-bold text-slate-600">dibanding</span>
                  <FractionVisual
                    numerator={currentQ.visualAid.b.numerator}
                    denominator={currentQ.visualAid.b.denominator}
                    size={88}
                    accentColor="#D97706"
                  />
                </div>
              )}
              {currentQ.visualAid?.type === 'money_change' && (
                <div className="mt-3 flex flex-col gap-1.5 rounded-lg bg-white p-3 text-xs font-mono-num text-slate-800">
                  <div className="flex justify-between">
                    <span>Uang Bayar:</span>
                    <span className="font-bold">{formatRupiah(currentQ.visualAid.paid)}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-1">
                    <span>Total Belanja (-):</span>
                    <span className="font-bold">{formatRupiah(currentQ.visualAid.total)}</span>
                  </div>
                  <div className="flex justify-between text-emerald-800">
                    <span>Sisa Kembalian:</span>
                    <span className="font-bold">?</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Answer Options */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {currentQ.options.map((opt) => {
              const chosen = selectedValue === opt.value;
              const correctOpt = opt.value === currentQ.correctValue;

              let btnStyle =
                'border-slate-300 bg-white text-slate-900 hover:border-emerald-600 hover:bg-emerald-50/50';
              if (isAnswered) {
                if (correctOpt) {
                  btnStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-600/20';
                } else if (chosen) {
                  btnStyle = 'border-red-500 bg-red-50 text-red-950';
                } else {
                  btnStyle = 'border-slate-200 bg-slate-50 text-slate-400';
                }
              }

              return (
                <button
                  key={opt.value}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleChooseOption(opt.value)}
                  className={`font-mono-num min-h-[52px] cursor-pointer rounded-xl border px-4 py-3 text-left text-base font-bold transition-colors disabled:cursor-default ${btnStyle}`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div
              className={`mt-6 rounded-xl border p-4 ${
                isCorrect
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                  : 'border-amber-300 bg-amber-50 text-amber-950'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                )}
                <div>
                  <p className="font-display text-sm font-bold">
                    {isCorrect ? 'Jawabanmu Tepat!' : 'Belum Tepat, Ayo Pelajari:'}
                  </p>
                  <p className="mt-1 text-sm">{currentQ.explanation}</p>
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
                >
                  <span>
                    {questionIdx + 1 < mission.checkoutQuestions.length
                      ? 'Lanjut Soal Berikutnya'
                      : 'Lihat Hasil Misi'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};
