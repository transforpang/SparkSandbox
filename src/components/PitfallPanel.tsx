import React from 'react';
import { AlertTriangle, CheckCircle2, Eye, BookMarked } from 'lucide-react';
import type { PitfallItem } from '../types/sandbox';

interface PitfallPanelProps {
  pitfalls: PitfallItem[];
  readIds: string[];
  onMarkRead: (pitfallId: string) => void;
  onProjectToCanvas: (pitfall: PitfallItem) => void;
}

export const PitfallPanel: React.FC<PitfallPanelProps> = ({
  pitfalls,
  readIds,
  onMarkRead,
  onProjectToCanvas,
}) => {
  const tagStyle = (tag: PitfallItem['tag']) => {
    switch (tag) {
      case 'Tricky spot':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'Easy to mix up':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      default:
        return 'bg-sky-100 text-sky-800 border-sky-200';
    }
  };

  return (
    <section className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-4 sm:p-5 space-y-4">
      <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
        <div>
          <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            Mistakes to watch for
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Compare the mistake with the right way. Some have a button that shows it in the picture.
          </p>
        </div>
        <span className="text-xs font-bold text-slate-400 shrink-0">
          {readIds.length}/{pitfalls.length} read
        </span>
      </div>

      <div className="space-y-3.5">
        {pitfalls.map((pf) => {
          const isRead = readIds.includes(pf.id);
          return (
            <div
              key={pf.id}
              className={`p-4 rounded-2xl border transition space-y-3 ${
                isRead
                  ? 'bg-emerald-50/30 border-emerald-200'
                  : 'bg-[#FAF9F5] border-slate-200/80'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${tagStyle(pf.tag)}`}
                  >
                    {pf.tag}
                  </span>
                  <h4 className="font-bold text-sm text-slate-900 leading-snug">{pf.title}</h4>
                </div>
                {isRead && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
              </div>

              {/* 正反对比框 */}
              <div className="grid grid-cols-1 gap-2 text-xs">
                <div className="p-3 rounded-xl bg-rose-50/90 border border-rose-200/80 text-rose-950 leading-relaxed">
                  <span className="font-extrabold text-rose-700">❌ The mistake: </span>
                  {pf.wrongHabit}
                </div>
                <div className="p-3 rounded-xl bg-emerald-50/90 border border-emerald-200/80 text-emerald-950 leading-relaxed">
                  <span className="font-extrabold text-emerald-700">✅ The right way: </span>
                  {pf.rightUnderstanding}
                </div>
              </div>

              {/* 具体题目/生活实例 */}
              <div className="p-3 rounded-xl bg-white border border-slate-200/70 text-xs text-slate-700 leading-relaxed flex items-start gap-2">
                <BookMarked className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900">Example: </span>
                  {pf.exampleCase}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                {pf.demoParams && (
                  <button
                    type="button"
                    onClick={() => {
                      onProjectToCanvas(pf);
                      onMarkRead(pf.id);
                    }}
                    className="min-h-[40px] px-3.5 rounded-xl bg-sky-600 hover:bg-sky-700 active:scale-98 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-2xs"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Show me in the picture
                  </button>
                )}
                {!isRead && (
                  <button
                    type="button"
                    onClick={() => onMarkRead(pf.id)}
                    className="min-h-[40px] px-3.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold transition cursor-pointer"
                  >
                    ✅ I get it
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
