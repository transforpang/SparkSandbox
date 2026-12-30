import React, { useState } from 'react';
import { Eye, GlassWater, Sparkles, CheckCircle2, ArrowRight, Lock } from 'lucide-react';

interface RestOverlayProps {
  restSecondsLeft: number;
  strictRest: boolean;
  onFinishRest: () => void;
}

const REST_ACTIVITIES = [
  {
    id: 'look-far',
    icon: Eye,
    title: 'Look far away',
    desc: 'Look out a window at something far away for 20 seconds. It helps your eyes relax.',
  },
  {
    id: 'drink-water',
    icon: GlassWater,
    title: 'Drink some water',
    desc: 'Get up and pour yourself a glass of water.',
  },
  {
    id: 'stretch-body',
    icon: Sparkles,
    title: 'Stand up and stretch',
    desc: 'Reach both hands up high. Then roll your shoulders.',
  },
];

export const RestOverlay: React.FC<RestOverlayProps> = ({
  restSecondsLeft,
  strictRest,
  onFinishRest,
}) => {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [parentUnlockTapCount, setParentUnlockTapCount] = useState(0);

  const mins = Math.floor(restSecondsLeft / 60);
  const secs = restSecondsLeft % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleParentEmergencyUnlock = () => {
    const next = parentUnlockTapCount + 1;
    if (next >= 3) {
      onFinishRest();
    } else {
      setParentUnlockTapCount(next);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-[#E6F4EA] via-[#EDF7F2] to-[#E3F2FD] flex items-center justify-center p-4 sm:p-8 overflow-y-auto">
      <div className="max-w-2xl w-full bg-white/85 backdrop-blur-md border border-emerald-200/80 rounded-3xl shadow-2xl p-6 sm:p-9 text-center">
        {/* 呼吸律动护眼圆环 */}
        <div className="relative mx-auto w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center mb-5">
          <div className="absolute inset-0 rounded-full bg-emerald-200/60 animate-breathe" />
          <div className="relative w-22 h-22 sm:w-24 sm:h-24 rounded-full bg-emerald-600 text-white flex flex-col items-center justify-center shadow-md">
            <span className="text-[11px] opacity-85">Eye break</span>
            <span className="font-mono font-bold text-xl sm:text-2xl tracking-tight">
              {formatted}
            </span>
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
          Nice work! Time to rest your eyes 🌿
        </h2>
        <p className="text-sm sm:text-base text-emerald-800/80 mt-2 max-w-lg mx-auto">
          Try these 3 things during your break. Tap each one when you finish.
        </p>

        {/* 三张可点击打卡的微行动卡片（大尺寸触控友好） */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-6 text-left">
          {REST_ACTIVITIES.map((act) => {
            const Icon = act.icon;
            const done = checkedIds.includes(act.id);
            return (
              <button
                key={act.id}
                type="button"
                onClick={() => toggleItem(act.id)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer select-none flex flex-col justify-between min-h-[132px] ${
                  done
                    ? 'bg-emerald-100/90 border-emerald-400 shadow-xs'
                    : 'bg-white/90 hover:bg-white border-emerald-100 hover:border-emerald-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
                    <Icon className="w-5 h-5" />
                  </span>
                  <CheckCircle2
                    className={`w-5 h-5 transition ${
                      done ? 'text-emerald-600 scale-110' : 'text-slate-300'
                    }`}
                  />
                </div>
                <div>
                  <div className="font-bold text-sm text-emerald-950">{act.title}</div>
                  <div className="text-xs text-slate-600 mt-1 leading-relaxed">{act.desc}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* 底部操作区：区分温和提醒与家长强制护眼模式 */}
        <div className="mt-7 pt-5 border-t border-emerald-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          {restSecondsLeft <= 0 ? (
            <button
              type="button"
              onClick={onFinishRest}
              className="w-full sm:w-auto mx-auto min-h-[48px] px-8 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"
            >
              Break is over. Back to math!
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : !strictRest ? (
            <>
              <span className="text-xs text-emerald-800/70">
                {checkedIds.length} of 3 done
              </span>
              <button
                type="button"
                onClick={onFinishRest}
                className="min-h-[44px] px-5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold transition cursor-pointer"
              >
                I am done. Go back now
              </button>
            </>
          ) : (
            <>
              <span className="text-xs text-emerald-800/75 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" />
                The break is locked until the timer ends
              </span>
              <button
                type="button"
                onClick={handleParentEmergencyUnlock}
                className="min-h-[38px] px-3 rounded-lg text-[11px] text-slate-400 hover:text-slate-600 transition cursor-pointer"
              >
                {parentUnlockTapCount === 0
                  ? 'Parent: tap 3 times to unlock'
                  : `Tap ${3 - parentUnlockTapCount} more to unlock`}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
