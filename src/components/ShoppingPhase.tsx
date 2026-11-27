import React, { useEffect, useState } from 'react';
import { Eye, Minus, Plus, ShoppingBasket, Check } from 'lucide-react';
import { ActiveMission, FractionValue, WarungCatalogItem } from '../types/game';
import { WARUNG_CATALOG, formatFraction, formatRupiah } from '../data/levels';
import { FractionVisual } from './FractionVisual';
import { sound } from '../utils/sound';

interface ShoppingPhaseProps {
  mission: ActiveMission;
  onFinishShopping: (
    basket: Record<string, { wholeQty: number; fraction?: FractionValue }>,
    usedPeek: boolean
  ) => void;
}

export const ShoppingPhase: React.FC<ShoppingPhaseProps> = ({
  mission,
  onFinishShopping,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(mission.level.shoppingSeconds);
  const [usedPeek, setUsedPeek] = useState(false);
  const [showPeekModal, setShowPeekModal] = useState(false);

  // Store user's selected quantities in the basket
  const [basket, setBasket] = useState<
    Record<string, { wholeQty: number; fraction?: FractionValue }>
  >(() => {
    const init: Record<string, { wholeQty: number; fraction?: FractionValue }> = {};
    WARUNG_CATALOG.forEach((item) => {
      if (item.kind === 'whole') {
        init[item.id] = { wholeQty: 0 };
      } else {
        // Check if this item is a task on Level 1-2 to prefill denominator cleanly; on Level 3-5 student can adjust denominator too
        const matchingTask = mission.tasks.find((t) => t.itemId === item.id);
        const den =
          mission.level.id <= 2 && matchingTask?.targetFraction
            ? matchingTask.targetFraction.denominator
            : item.defaultDenominator ?? 4;
        init[item.id] = {
          wholeQty: 0,
          fraction: { numerator: 0, denominator: den },
        };
      }
    });
    return init;
  });

  useEffect(() => {
    if (secondsLeft <= 0) {
      onFinishShopping(basket, usedPeek);
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft]);

  const updateWhole = (item: WarungCatalogItem, delta: number) => {
    sound.addItem();
    setBasket((prev) => {
      const current = prev[item.id]?.wholeQty ?? 0;
      const next = Math.max(0, Math.min(item.maxWholeQty ?? 12, current + delta));
      return {
        ...prev,
        [item.id]: { wholeQty: next },
      };
    });
  };

  const updateFraction = (item: WarungCatalogItem, nextNumerator: number, nextDenominator?: number) => {
    sound.addItem();
    setBasket((prev) => {
      const currFrac = prev[item.id]?.fraction ?? {
        numerator: 0,
        denominator: item.defaultDenominator ?? 4,
      };
      const den = nextDenominator ?? currFrac.denominator;
      const num = Math.max(0, Math.min(den, nextNumerator));
      return {
        ...prev,
        [item.id]: {
          wholeQty: num > 0 ? 1 : 0,
          fraction: { numerator: num, denominator: den },
        },
      };
    });
  };

  const selectedItems = WARUNG_CATALOG.filter((item) => {
    const entry = basket[item.id];
    if (!entry) return false;
    return item.kind === 'whole'
      ? entry.wholeQty > 0
      : (entry.fraction?.numerator ?? 0) > 0;
  });

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Left Zone: Warung Shelf */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <p className="text-xs font-semibold text-emerald-700">
                Fase 3 dari 4 · Warung Bu RT
              </p>
              <h1 className="font-display mt-0.5 text-2xl font-extrabold text-slate-900">
                Pilih Barang Pesanan Emak
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setUsedPeek(true);
                  setShowPeekModal(true);
                }}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3.5 py-2 text-xs font-semibold text-sky-900 hover:bg-sky-100"
              >
                <Eye className="h-4 w-4" />
                <span>{usedPeek ? 'Lihat Catatan Lagi' : 'Intip Catatan Emak'}</span>
              </button>
              <div
                className={`rounded-lg border px-3.5 py-2 text-right ${
                  secondsLeft <= 15
                    ? 'border-red-300 bg-red-50 text-red-900'
                    : 'border-slate-200 bg-slate-50 text-slate-900'
                }`}
              >
                <span className="block text-[11px] font-medium opacity-80">Sisa Waktu</span>
                <span className="font-mono-num text-base font-bold">{secondsLeft}s</span>
              </div>
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-600">
            Untuk barang pecahan, klik potongan gambar atau tombol tambah/kurang agar jumlahnya
            sama persis dengan pesan Emak.
          </p>

          {/* Catalog Shelf Grid */}
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {WARUNG_CATALOG.map((item) => {
              const entry = basket[item.id];
              const isSelected =
                item.kind === 'whole'
                  ? (entry?.wholeQty ?? 0) > 0
                  : (entry?.fraction?.numerator ?? 0) > 0;

              return (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50/40'
                      : 'border-slate-200 bg-slate-50/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-semibold text-slate-500">
                        {item.kind === 'whole' ? 'Bilangan Bulat' : 'Pecahan'} ·{' '}
                        <span className="font-mono-num">
                          {formatRupiah(item.pricePerUnit)}/{item.unit}
                        </span>
                      </p>
                      <h2 className="font-display mt-0.5 text-lg font-bold text-slate-900">
                        {item.name}
                      </h2>
                    </div>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                        <Check className="h-3.5 w-3.5" />
                        Di Keranjang
                      </span>
                    )}
                  </div>

                  {/* Interactive Controls */}
                  {item.kind === 'whole' ? (
                    <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3">
                      <button
                        type="button"
                        aria-label={`Kurangi ${item.name}`}
                        onClick={() => updateWhole(item, -1)}
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <div className="text-center">
                        <span className="font-mono-num text-2xl font-extrabold text-slate-900">
                          {entry?.wholeQty ?? 0}
                        </span>
                        <span className="ml-1.5 text-xs font-semibold text-slate-600">
                          {item.unit}
                        </span>
                      </div>
                      <button
                        type="button"
                        aria-label={`Tambah ${item.name}`}
                        onClick={() => updateWhole(item, 1)}
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg bg-emerald-700 text-white hover:bg-emerald-800"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="mt-3 flex flex-col items-center rounded-xl border border-slate-200 bg-white p-3">
                      <FractionVisual
                        numerator={entry?.fraction?.numerator ?? 0}
                        denominator={entry?.fraction?.denominator ?? 4}
                        shape={item.shape}
                        accentColor={item.accentColor}
                        secondaryColor={item.secondaryColor}
                        size={96}
                        interactive
                        onChangeNumerator={(n) => updateFraction(item, n)}
                      />

                      {/* Denominator selector */}
                      <div className="mt-2.5 flex w-full items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                        <span className="text-[11px] font-semibold text-slate-500">
                          Bagi potongan:
                        </span>
                        <div className="flex items-center gap-1">
                          {[2, 3, 4, 5, 6].map((den) => {
                            const activeDen = entry?.fraction?.denominator ?? 4;
                            return (
                              <button
                                key={den}
                                type="button"
                                onClick={() =>
                                  updateFraction(
                                    item,
                                    Math.min(den, entry?.fraction?.numerator ?? 0),
                                    den
                                  )
                                }
                                className={`font-mono-num h-7 min-w-[28px] cursor-pointer rounded-md text-xs font-bold transition-colors ${
                                  activeDen === den
                                    ? 'bg-slate-900 text-white'
                                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                }`}
                              >
                                /{den}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Right Zone: Bu RT & Shopping Basket */}
        <aside className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:sticky lg:top-20 lg:col-span-4">
          <div className="flex items-center gap-3.5 border-b border-slate-200 pb-4">
            <img
              src="/src/assets/images/bu_rt_warung_1795765790884.jpg"
              alt="Bu RT Penjaga Warung"
              referrerPolicy="no-referrer"
              className="h-16 w-16 shrink-0 rounded-xl border border-slate-200 object-cover"
            />
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Keranjang Belanja
              </h2>
              <p className="text-xs text-slate-600">
                Bu RT siap menghitung belanjaanmu ({mission.tasks.length} pesan Emak).
              </p>
            </div>
          </div>

          <div className="mt-4 min-h-[160px]">
            {selectedItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center">
                <ShoppingBasket className="h-8 w-8 text-slate-400" />
                <p className="mt-2 text-xs font-medium text-slate-600">
                  Keranjang masih kosong. Ambil barang dari rak di sebelah kiri!
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {selectedItems.map((item) => {
                  const entry = basket[item.id];
                  const qtyLabel =
                    item.kind === 'whole'
                      ? `${entry.wholeQty} ${item.unit}`
                      : `${formatFraction(entry.fraction!)} ${item.unit}`;
                  return (
                    <li key={item.id} className="flex items-center justify-between py-2.5 text-sm">
                      <span className="font-semibold text-slate-800">{item.name}</span>
                      <span className="font-mono-num font-bold text-emerald-800">{qtyLabel}</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="mt-5 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={() => {
                sound.click();
                onFinishShopping(basket, usedPeek);
              }}
              className="w-full cursor-pointer rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-800"
            >
              Bayar di Kasir Bu RT
            </button>
          </div>
        </aside>
      </div>

      {/* Peek Note Modal */}
      {showPeekModal && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Catatan Pesanan Emak
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Cocokkan barang di rak dengan daftar ini ya!
            </p>
            <ul className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50 px-4">
              {mission.tasks.map((t, i) => (
                <li key={i} className="flex items-center justify-between py-3 text-sm">
                  <span className="font-semibold text-slate-800">{t.itemName}</span>
                  <span className="font-mono-num font-bold text-emerald-800">
                    {t.kind === 'whole'
                      ? `${t.targetWholeQty} ${t.unit}`
                      : `${formatFraction(t.targetFraction!)} ${t.unit}`}
                  </span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setShowPeekModal(false)}
              className="mt-5 w-full cursor-pointer rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
            >
              Tutup Catatan
            </button>
          </div>
        </div>
      )}
    </main>
  );
};
