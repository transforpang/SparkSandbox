import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileSpreadsheet,
  Lock,
  ShieldAlert,
  X,
} from 'lucide-react';
import {
  GRADE_METAS,
  type AllLearningProgress,
  type GradeId,
  type RoadmapPreviewItem,
  type TopicModule,
} from '../types/sandbox';

interface CurriculumSidebarProps {
  modules: TopicModule[];
  roadmapPreviews: RoadmapPreviewItem[];
  activeModule: TopicModule;
  allProgress: AllLearningProgress;
  onSelectModule: (moduleId: string) => void;
  onExportTotalReport: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const CurriculumSidebar: React.FC<CurriculumSidebarProps> = ({
  modules,
  roadmapPreviews,
  activeModule,
  allProgress,
  onSelectModule,
  onExportTotalReport,
  mobileOpen,
  onCloseMobile,
}) => {
  const [expandedGrades, setExpandedGrades] = useState<Record<GradeId, boolean>>({
    G1: true,
    G2: true,
    G3: true,
    G4: true,
    G5: true,
    G6: true,
    G7: true,
    G8: true,
    G9: true,
  });

  const [previewToast, setPreviewToast] = useState<RoadmapPreviewItem | null>(null);

  const toggleGrade = (gid: GradeId) => {
    setExpandedGrades((prev) => ({ ...prev, [gid]: !prev[gid] }));
  };

  // 统计已完整体验过至少 1 关或 1 题的模块数
  const studiedCount = modules.filter((m) => {
    const p = allProgress[m.id];
    return p && (p.solvedQuestIds.length > 0 || Object.keys(p.trapAttempts).length > 0);
  }).length;

  const sidebarBody = (
    <div className="h-full flex flex-col bg-white border-r border-slate-200/90 w-76 sm:w-80 select-none">
      {/* 顶部课程总览头 */}
      <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5 font-extrabold text-sm text-slate-900">
            <BookOpen className="w-4 h-4 text-sky-600" />
            <span>Math lessons</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {studiedCount} of {modules.length} lessons started
          </p>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="xl:hidden w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
          aria-label="Close the lesson list"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* 年级折叠目录树 */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {GRADE_METAS.map((gMeta) => {
          const gradeModules = modules.filter((m) => m.gradeId === gMeta.id);
          const gradePreviews = roadmapPreviews.filter((r) => r.gradeId === gMeta.id);
          if (gradeModules.length === 0 && gradePreviews.length === 0) return null;
          const isOpen = expandedGrades[gMeta.id];

          return (
            <div key={gMeta.id} className="rounded-2xl border border-slate-200/75 overflow-hidden bg-[#FAF9F5]">
              <button
                type="button"
                onClick={() => toggleGrade(gMeta.id)}
                className="w-full min-h-[42px] px-3 py-2 flex items-center justify-between text-left hover:bg-slate-100/70 transition cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="px-2 py-0.5 rounded-md text-[11px] font-extrabold text-white"
                    style={{ backgroundColor: gMeta.badgeColor }}
                  >
                    {gMeta.stage}
                  </span>
                  <span className="font-bold text-sm text-slate-800">{gMeta.label}</span>
                  <span className="text-[11px] text-slate-400">
                    ({gradeModules.length} {gradeModules.length === 1 ? 'lesson' : 'lessons'}{gradePreviews.length > 0 ? ` + ${gradePreviews.length} coming` : ''})
                  </span>
                </div>
                {isOpen ? (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {isOpen && (
                <div className="px-2 pb-2 space-y-1.5 bg-white pt-1.5 border-t border-slate-100">
                  {gradeModules.map((mod) => {
                    const active = mod.id === activeModule.id;
                    const prog = allProgress[mod.id];
                    const questsDone =
                      prog && prog.solvedQuestIds.length >= mod.quests.length && mod.quests.length > 0;
                    const trapsDone =
                      prog &&
                      mod.traps.length > 0 &&
                      mod.traps.every((t) => prog.trapAttempts[t.id]?.isNowSolved);
                    const hadTrapMistake =
                      prog && mod.traps.some((t) => prog.trapAttempts[t.id]?.fellIntoTrapOnFirstTry);

                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => {
                          onSelectModule(mod.id);
                          onCloseMobile();
                        }}
                        className={`w-full p-2.5 rounded-xl text-left transition cursor-pointer flex items-start justify-between gap-2 ${
                          active
                            ? 'bg-sky-600 text-white shadow-xs'
                            : 'hover:bg-slate-100 text-slate-700'
                        }`}
                      >
                        <div className="min-w-0">
                          <div
                            className={`text-[10px] font-medium truncate ${
                              active ? 'text-sky-100' : 'text-slate-400'
                            }`}
                          >
                            {mod.chapter}
                          </div>
                          <div className="font-bold text-xs leading-snug mt-0.5">{mod.title}</div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0 mt-1">
                          {hadTrapMistake && (
                            <span
                              title="Worth another look"
                              className={`p-0.5 rounded ${active ? 'text-amber-200' : 'text-rose-500'}`}
                            >
                              <ShieldAlert className="w-3.5 h-3.5" />
                            </span>
                          )}
                          {(questsDone || trapsDone) && (
                            <CheckCircle2
                              className={`w-4 h-4 ${active ? 'text-emerald-200' : 'text-emerald-500'}`}
                            />
                          )}
                        </div>
                      </button>
                    );
                  })}

                  {/* 初中待共建规划章节预告 */}
                  {gradePreviews.map((pre) => (
                    <button
                      key={pre.id}
                      type="button"
                      onClick={() => setPreviewToast(pre)}
                      className="w-full p-2.5 rounded-xl text-left bg-slate-50 hover:bg-amber-50/60 border border-dashed border-slate-200 transition cursor-pointer flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-[10px] text-slate-400 truncate">
                          {pre.chapter} · coming later
                        </div>
                        <div className="font-semibold text-xs text-slate-500 leading-snug mt-0.5">
                          {pre.title}
                        </div>
                      </div>
                      <Lock className="w-3.5 h-3.5 text-slate-300 shrink-0 mt-1" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 初中预告详情小气泡 */}
      {previewToast && (
        <div className="mx-3 mb-2 p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs space-y-1">
          <div className="flex items-center justify-between font-bold text-amber-950">
            <span>📌 Coming later</span>
            <button
              type="button"
              onClick={() => setPreviewToast(null)}
              className="text-amber-700 hover:text-amber-950 cursor-pointer"
            >
              Close
            </button>
          </div>
          <div className="font-semibold text-slate-800">{previewToast.title}</div>
          <div className="text-slate-600">Why it is hard: {previewToast.painPoint}</div>
          <div className="text-emerald-800">The plan: {previewToast.plannedPlay}</div>
        </div>
      )}

      {/* 底部一键导出跨年级总温习报告 */}
      <div className="p-3 border-t border-slate-100 bg-[#FAF9F5]">
        <button
          type="button"
          onClick={onExportTotalReport}
          className="w-full min-h-[44px] px-3 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-98 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition cursor-pointer"
        >
          <FileSpreadsheet className="w-4 h-4 text-amber-300" />
          Save a report on all lessons
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* 大屏桌面端左侧常驻目录树 */}
      <aside className="hidden xl:block shrink-0 sticky top-[61px] h-[calc(100vh-61px)]">
        {sidebarBody}
      </aside>

      {/* 平板与中小屏滑出抽屉目录 */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 xl:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/35 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full max-w-[88vw]">{sidebarBody}</div>
        </div>
      )}
    </>
  );
};
