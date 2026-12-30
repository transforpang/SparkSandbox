import React, { useState, useRef, useEffect } from 'react';
import { Clock, Pause, Play, RotateCcw, Coffee, SlidersHorizontal, ShieldCheck } from 'lucide-react';
import type { RhythmConfig } from '../types/sandbox';

interface StudyRhythmTimerProps {
  secondsLeft: number;
  isPaused: boolean;
  config: RhythmConfig;
  onTogglePause: () => void;
  onResetStudy: () => void;
  onStartRestNow: () => void;
  onUpdateConfig: (next: RhythmConfig) => void;
}

export const StudyRhythmTimer: React.FC<StudyRhythmTimerProps> = ({
  secondsLeft,
  isPaused,
  config,
  onTogglePause,
  onResetStudy,
  onStartRestNow,
  onUpdateConfig,
}) => {
  const [openPopover, setOpenPopover] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpenPopover(false);
      }
    };
    if (openPopover) {
      document.addEventListener('mousedown', handleOutside);
      document.addEventListener('touchstart', handleOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [openPopover]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const isNearRest = secondsLeft <= 60;

  return (
    <div className="relative" ref={containerRef}>
      {/* 顶部角落轻巧不打扰的胶囊按钮（44px 触控友好高度） */}
      <button
        type="button"
        onClick={() => setOpenPopover((prev) => !prev)}
        className={`min-h-[44px] px-3.5 py-1.5 rounded-full border flex items-center gap-2.5 text-sm font-medium transition-all cursor-pointer select-none shadow-xs ${
          isNearRest
            ? 'bg-amber-50 border-amber-300 text-amber-900'
            : 'bg-white/90 hover:bg-white border-slate-200/90 text-slate-700'
        }`}
        title="Study and break timer"
      >
        <span
          className={`w-2.5 h-2.5 rounded-full ${
            isPaused
              ? 'bg-slate-400'
              : isNearRest
                ? 'bg-amber-500 animate-ping'
                : 'bg-emerald-500 animate-pulse'
          }`}
        />
        <Clock className="w-4 h-4 text-slate-500 shrink-0" />
        <span className="hidden sm:inline text-slate-500 text-xs">Break in</span>
        <span className="font-mono font-semibold text-sm tracking-tight">{formattedTime}</span>
      </button>

      {/* 展开的家长/孩子节奏控制面板 */}
      {openPopover && (
        <div className="absolute right-0 mt-2 w-80 sm:w-88 rounded-2xl bg-white border border-slate-200 shadow-xl p-4 z-40 text-slate-800">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-sm text-slate-800 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Study and break timer
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Learn for {config.studyMinutes} minutes, then rest for {config.restMinutes}
              </p>
            </div>
          </div>

          {/* 快捷控制按钮 */}
          <div className="grid grid-cols-3 gap-2 my-3.5">
            <button
              type="button"
              onClick={onTogglePause}
              className="min-h-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-97 text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              {isPaused ? <Play className="w-4 h-4 text-emerald-600" /> : <Pause className="w-4 h-4" />}
              {isPaused ? 'Resume' : 'Pause'}
            </button>
            <button
              type="button"
              onClick={onResetStudy}
              className="min-h-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-97 text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Restart
            </button>
            <button
              type="button"
              onClick={() => {
                setOpenPopover(false);
                onStartRestNow();
              }}
              className="min-h-[44px] rounded-xl bg-emerald-50 hover:bg-emerald-100 active:scale-97 text-emerald-800 border border-emerald-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Coffee className="w-4 h-4 text-emerald-600" />
              Break now
            </button>
          </div>

          {/* 家长自定义设置区 */}
          <div className="pt-3 border-t border-slate-100 space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              For parents
            </div>

            <div>
              <div className="flex justify-between text-xs text-slate-600 mb-1.5">
                <span>Study time</span>
                <span className="font-semibold text-slate-800">{config.studyMinutes} min</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {[15, 20, 25, 30].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => onUpdateConfig({ ...config, studyMinutes: m })}
                    className={`min-h-[38px] rounded-lg text-xs font-medium transition cursor-pointer ${
                      config.studyMinutes === m
                        ? 'bg-sky-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {m} min
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs text-slate-600 mb-1.5">
                <span>Break time</span>
                <span className="font-semibold text-slate-800">{config.restMinutes} min</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {[3, 5, 10].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => onUpdateConfig({ ...config, restMinutes: m })}
                    className={`min-h-[38px] rounded-lg text-xs font-medium transition cursor-pointer ${
                      config.restMinutes === m
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {m} min
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center justify-between pt-1 cursor-pointer select-none">
              <span className="text-xs text-slate-600">Lock the screen during breaks (no skip button)</span>
              <input
                type="checkbox"
                checked={config.strictRest}
                onChange={(e) => onUpdateConfig({ ...config, strictRest: e.target.checked })}
                className="w-4 h-4 accent-emerald-600 rounded cursor-pointer"
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
};
