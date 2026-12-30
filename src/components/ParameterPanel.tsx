import React from 'react';
import { Minus, Plus, RotateCcw, WandSparkles } from 'lucide-react';
import type { ParamControl, PresetItem } from '../types/sandbox';

interface ParameterPanelProps {
  paramsMeta: ParamControl[];
  values: Record<string, number>;
  presets: PresetItem[];
  onChange: (key: string, value: number) => void;
  onApplyPreset: (preset: PresetItem) => void;
  onReset: () => void;
}

export const ParameterPanel: React.FC<ParameterPanelProps> = ({
  paramsMeta,
  values,
  presets,
  onChange,
  onApplyPreset,
  onReset,
}) => {
  const clampAndRound = (val: number, min: number, max: number, step: number) => {
    const clamped = Math.min(max, Math.max(min, val));
    const decimals = step.toString().includes('.') ? step.toString().split('.')[1].length : 0;
    return Number(clamped.toFixed(decimals));
  };

  return (
    <section className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-extrabold text-base text-slate-900">Controls</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Move a slider or tap + and −. Watch the picture change.
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="min-h-[40px] px-3 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-97 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer shrink-0"
          title="Start this one over"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* 参数大滑块列表（专为桌面与平板手指触控优化） */}
      <div className="space-y-3.5">
        {paramsMeta.map((ctrl) => {
          const current = values[ctrl.key] ?? ctrl.defaultValue;
          const decimals = ctrl.step < 1 ? 1 : 0;
          const formattedVal =
            (current > 0 && ctrl.min < 0 ? '+' : '') + current.toFixed(decimals) + (ctrl.unit ?? '');

          return (
            <div
              key={ctrl.key}
              className="p-3.5 rounded-2xl bg-[#F9F9F6] border border-slate-200/70 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-8 h-8 rounded-xl text-white font-serif italic font-bold text-base flex items-center justify-center shadow-xs shrink-0"
                    style={{ backgroundColor: ctrl.color }}
                  >
                    {ctrl.symbol}
                  </span>
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-slate-800 truncate">{ctrl.label}</div>
                    <div className="text-[11px] text-slate-500 leading-snug">{ctrl.description}</div>
                  </div>
                </div>

                <span
                  className="px-2.5 py-1 rounded-lg font-mono font-bold text-sm bg-white border border-slate-200/80 shrink-0"
                  style={{ color: ctrl.color }}
                >
                  {formattedVal}
                </span>
              </div>

              {/* 44px+ 触控热区：左减号步进 + 大圆头滑块 + 右加号步进 */}
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onChange(
                      ctrl.key,
                      clampAndRound(current - ctrl.step, ctrl.min, ctrl.max, ctrl.step)
                    )
                  }
                  disabled={current <= ctrl.min}
                  className="w-11 h-11 rounded-xl bg-white hover:bg-slate-100 active:scale-95 disabled:opacity-35 border border-slate-200 flex items-center justify-center text-slate-700 transition cursor-pointer shrink-0 shadow-2xs"
                  aria-label={`Less: ${ctrl.label}`}
                >
                  <Minus className="w-4 h-4" />
                </button>

                <div className="flex-1 px-1 flex flex-col justify-center">
                  <input
                    type="range"
                    min={ctrl.min}
                    max={ctrl.max}
                    step={ctrl.step}
                    value={current}
                    onChange={(e) => onChange(ctrl.key, parseFloat(e.target.value))}
                    className="sandbox-slider"
                    style={{ '--slider-color': ctrl.color } as React.CSSProperties}
                    aria-label={ctrl.label}
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1 px-0.5">
                    <span>{ctrl.min}</span>
                    <span>{ctrl.min < 0 ? `+${ctrl.max}` : ctrl.max}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onChange(
                      ctrl.key,
                      clampAndRound(current + ctrl.step, ctrl.min, ctrl.max, ctrl.step)
                    )
                  }
                  disabled={current >= ctrl.max}
                  className="w-11 h-11 rounded-xl bg-white hover:bg-slate-100 active:scale-95 disabled:opacity-35 border border-slate-200 flex items-center justify-center text-slate-700 transition cursor-pointer shrink-0 shadow-2xs"
                  aria-label={`More: ${ctrl.label}`}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* 预设趣味场景快捷体验 */}
      {presets.length > 0 && (
        <div className="pt-2 border-t border-slate-100">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600 mb-2.5">
            <WandSparkles className="w-3.5 h-3.5 text-amber-500" />
            Quick examples
          </div>
          <div className="grid grid-cols-2 gap-2">
            {presets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => onApplyPreset(preset)}
                className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-50 hover:bg-sky-50 hover:border-sky-200 active:scale-98 border border-slate-200/80 text-left text-xs font-semibold text-slate-700 flex items-center gap-2 transition cursor-pointer"
              >
                <span className="text-base shrink-0">{preset.emoji}</span>
                <span className="truncate">{preset.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
