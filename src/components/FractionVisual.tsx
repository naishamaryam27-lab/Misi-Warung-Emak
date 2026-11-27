import React from 'react';
import { FractionShape } from '../types/game';

interface FractionVisualProps {
  numerator: number;
  denominator: number;
  shape?: FractionShape;
  accentColor?: string;
  secondaryColor?: string;
  size?: number;
  interactive?: boolean;
  onChangeNumerator?: (nextNum: number) => void;
  label?: string;
}

export const FractionVisual: React.FC<FractionVisualProps> = ({
  numerator,
  denominator,
  shape = 'circle',
  accentColor = '#059669',
  secondaryColor = '#D1FAE5',
  size = 116,
  interactive = false,
  onChangeNumerator,
  label,
}) => {
  const safeDen = Math.max(2, Math.min(8, denominator));
  const safeNum = Math.max(0, Math.min(safeDen, numerator));

  const handleSegmentClick = (index: number) => {
    if (!interactive || !onChangeNumerator) return;
    // Clicking an already-filled last segment toggles it off, otherwise sets numerator to index + 1
    if (index + 1 === safeNum) {
      onChangeNumerator(index);
    } else {
      onChangeNumerator(index + 1);
    }
  };

  if (shape === 'bar') {
    const barWidth = Math.max(128, size * 1.35);
    const barHeight = 46;
    const segWidth = barWidth / safeDen;
    return (
      <div className="inline-flex flex-col items-center gap-1.5">
        <svg
          width={barWidth}
          height={barHeight}
          viewBox={`0 0 ${barWidth} ${barHeight}`}
          role={interactive ? 'group' : 'img'}
          aria-label={label ?? `Pecahan ${safeNum} per ${safeDen}`}
          className="overflow-visible"
        >
          {Array.from({ length: safeDen }).map((_, idx) => {
            const filled = idx < safeNum;
            return (
              <rect
                key={idx}
                x={idx * segWidth + 1}
                y={2}
                width={segWidth - 2}
                height={barHeight - 4}
                rx={6}
                fill={filled ? accentColor : '#F8FAFC'}
                stroke={filled ? accentColor : '#CBD5E1'}
                strokeWidth={2}
                onClick={() => handleSegmentClick(idx)}
                className={
                  interactive
                    ? 'cursor-pointer transition-transform duration-150 hover:opacity-90'
                    : ''
                }
              />
            );
          })}
        </svg>
        <span className="font-mono-num text-sm font-semibold text-slate-800">
          {safeNum}/{safeDen}
        </span>
      </div>
    );
  }

  if (shape === 'bag') {
    const w = size;
    const h = size;
    const fillRatio = safeNum / safeDen;
    const maxFillH = 56;
    const fillH = maxFillH * fillRatio;
    return (
      <div className="inline-flex flex-col items-center gap-1.5">
        <svg
          width={w}
          height={h}
          viewBox="0 0 100 100"
          role="img"
          aria-label={label ?? `Timbangan ${safeNum} per ${safeDen} kg`}
        >
          {/* Measuring Jar / Sack outline */}
          <rect
            x="24"
            y="18"
            width="52"
            height="68"
            rx="10"
            fill="#FFFFFF"
            stroke="#94A3B8"
            strokeWidth="2.5"
          />
          {/* Top tie/cap */}
          <rect x="34" y="10" width="32" height="10" rx="4" fill="#CBD5E1" />
          {/* Fill */}
          <clipPath id={`jar-clip-${w}-${safeDen}`}>
            <rect x="27" y="24" width="46" height="58" rx="7" />
          </clipPath>
          <g clipPath={`url(#jar-clip-${w}-${safeDen})`}>
            <rect
              x="27"
              y={82 - fillH}
              width="46"
              height={fillH}
              fill={accentColor}
              opacity={0.88}
            />
          </g>
          {/* Tick marks for denominator */}
          {Array.from({ length: safeDen - 1 }).map((_, idx) => {
            const y = 82 - ((idx + 1) / safeDen) * maxFillH;
            return (
              <line
                key={idx}
                x1="27"
                y1={y}
                x2="42"
                y2={y}
                stroke="#334155"
                strokeWidth="1.5"
                strokeDasharray="2 2"
              />
            );
          })}
          {/* Interactive clickable horizontal bands */}
          {interactive &&
            Array.from({ length: safeDen }).map((_, idx) => {
              const bandH = maxFillH / safeDen;
              const bandY = 82 - (idx + 1) * bandH;
              return (
                <rect
                  key={`click-${idx}`}
                  x="24"
                  y={bandY}
                  width="52"
                  height={bandH}
                  fill="transparent"
                  className="cursor-pointer"
                  onClick={() => handleSegmentClick(idx)}
                />
              );
            })}
        </svg>
        <span className="font-mono-num text-sm font-semibold text-slate-800">
          {safeNum}/{safeDen} kg
        </span>
      </div>
    );
  }

  // Default circular pie/kue slice representation
  const cx = 50;
  const cy = 50;
  const r = 42;

  const polarToCartesian = (angleDeg: number) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  };

  return (
    <div className="inline-flex flex-col items-center gap-1.5">
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        role={interactive ? 'group' : 'img'}
        aria-label={label ?? `Pecahan ${safeNum} per ${safeDen}`}
      >
        {/* Outer plate */}
        <circle cx={cx} cy={cy} r={r + 4} fill={secondaryColor} opacity={0.45} />
        {Array.from({ length: safeDen }).map((_, idx) => {
          const startAngle = (idx * 360) / safeDen;
          const endAngle = ((idx + 1) * 360) / safeDen;
          const start = polarToCartesian(startAngle);
          const end = polarToCartesian(endAngle);
          const largeArc = endAngle - startAngle > 180 ? 1 : 0;
          const d = [
            `M ${cx} ${cy}`,
            `L ${start.x} ${start.y}`,
            `A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`,
            'Z',
          ].join(' ');
          const filled = idx < safeNum;
          return (
            <path
              key={idx}
              d={d}
              fill={filled ? accentColor : '#FFFFFF'}
              stroke="#334155"
              strokeWidth={1.8}
              strokeLinejoin="round"
              onClick={() => handleSegmentClick(idx)}
              className={
                interactive
                  ? 'cursor-pointer transition-opacity duration-150 hover:opacity-85'
                  : ''
              }
            />
          );
        })}
      </svg>
      <span className="font-mono-num text-sm font-semibold text-slate-800">
        {safeNum}/{safeDen}
      </span>
    </div>
  );
};

interface NumberLineVisualProps {
  min: number;
  max: number;
  step?: number;
  highlight?: number;
  missing?: number;
  onSelectValue?: (val: number) => void;
}

export const NumberLineVisual: React.FC<NumberLineVisualProps> = ({
  min,
  max,
  step = 1,
  highlight,
  missing,
  onSelectValue,
}) => {
  const ticks: number[] = [];
  const actualStep = max - min > 12 ? Math.max(step, 2) : step;
  for (let v = min; v <= max; v += actualStep) {
    ticks.push(v);
  }

  return (
    <div className="w-full overflow-x-auto py-2">
      <div className="min-w-[320px] px-3">
        <div className="relative flex items-center justify-between pt-4 pb-2">
          <div className="absolute left-2 right-2 top-[26px] h-0.5 bg-slate-300" />
          {ticks.map((val) => {
            const isHighlighted = highlight === val;
            const isMissing = missing === val;
            return (
              <button
                key={val}
                type="button"
                disabled={!onSelectValue}
                onClick={() => onSelectValue?.(val)}
                className={`relative z-10 flex flex-col items-center gap-1.5 ${
                  onSelectValue ? 'cursor-pointer' : 'cursor-default'
                }`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full border-2 text-xs font-semibold transition-transform ${
                    isHighlighted
                      ? 'scale-110 border-emerald-700 bg-emerald-600 text-white'
                      : isMissing
                      ? 'border-amber-600 bg-amber-100 text-amber-900'
                      : val === 0
                      ? 'border-sky-600 bg-sky-50 text-sky-900'
                      : 'border-slate-400 bg-white text-slate-700'
                  }`}
                >
                  {isMissing ? '?' : ''}
                </span>
                <span
                  className={`font-mono-num text-xs font-semibold ${
                    isHighlighted
                      ? 'text-emerald-700'
                      : isMissing
                      ? 'text-amber-700'
                      : 'text-slate-700'
                  }`}
                >
                  {isMissing ? '?' : val}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
