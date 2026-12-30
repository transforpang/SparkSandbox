import React, { useState, useEffect, useCallback } from 'react';
import { Gamepad2, AlertTriangle, ShieldCheck, Award } from 'lucide-react';
import { JUNIOR_HIGH_ROADMAP_PREVIEWS, TOPIC_MODULES } from './modules/registry';
import type {
  AllLearningProgress,
  PitfallItem,
  PresetItem,
  RhythmConfig,
  TopicModule,
  TrapQuestion,
} from './types/sandbox';
import { HeaderBar } from './components/HeaderBar';
import { CurriculumSidebar } from './components/CurriculumSidebar';
import { ParameterPanel } from './components/ParameterPanel';
import { QuestCardPanel } from './components/QuestCardPanel';
import { PitfallPanel } from './components/PitfallPanel';
import { TrapQuizPanel } from './components/TrapQuizPanel';
import { LearningReportPanel } from './components/LearningReportPanel';
import { RestOverlay } from './components/RestOverlay';
import { soundEngine } from './utils/sound';
import {
  createEmptyModuleProgress,
  loadAllProgress,
  loadLearnerName,
  saveAllProgress,
  saveLearnerName,
} from './utils/storage';
import {
  exportAllStudiedSummaryHtml,
  exportModuleHtmlReport,
  exportModuleMarkdownReport,
} from './utils/reportExporter';

type LearningStepTab = 'explore' | 'pitfalls' | 'traps' | 'report';

function getInitialParamsForModule(
  mod: TopicModule,
  questId: string | null
): Record<string, number> {
  const quest = mod.quests.find((q) => q.id === questId);
  if (quest) {
    return { ...quest.initialParams };
  }
  const defaults: Record<string, number> = {};
  mod.params.forEach((p) => {
    defaults[p.key] = p.defaultValue;
  });
  return defaults;
}

export const App: React.FC = () => {
  const [activeModuleId, setActiveModuleId] = useState<string>(TOPIC_MODULES[0].id);
  const activeModule =
    TOPIC_MODULES.find((m) => m.id === activeModuleId) ?? TOPIC_MODULES[0];

  const [allProgress, setAllProgress] = useState<AllLearningProgress>(() => loadAllProgress());
  const [learnerName, setLearnerName] = useState<string>(() => loadLearnerName());

  const firstQuestId = activeModule.quests[0]?.id ?? null;
  const [activeQuestId, setActiveQuestId] = useState<string | null>(firstQuestId);
  const [activeTab, setActiveTab] = useState<LearningStepTab>('explore');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  const [params, setParams] = useState<Record<string, number>>(() =>
    getInitialParamsForModule(activeModule, firstQuestId)
  );
  const [lastChangedKey, setLastChangedKey] = useState<string | null>(null);
  const [presetNote, setPresetNote] = useState<string | null>(null);
  const [muted, setMuted] = useState<boolean>(false);

  // 防沉迷番茄钟状态
  const [rhythmConfig, setRhythmConfig] = useState<RhythmConfig>({
    studyMinutes: 20,
    restMinutes: 5,
    strictRest: false,
  });
  const [rhythmPhase, setRhythmPhase] = useState<'studying' | 'resting'>('studying');
  const [studySecondsLeft, setStudySecondsLeft] = useState<number>(20 * 60);
  const [restSecondsLeft, setRestSecondsLeft] = useState<number>(5 * 60);
  const [isTimerPaused, setIsTimerPaused] = useState<boolean>(false);

  const currentModuleProgress =
    allProgress[activeModule.id] ?? createEmptyModuleProgress();
  const solvedIds = currentModuleProgress.solvedQuestIds;
  const activeQuest = activeModule.quests.find((q) => q.id === activeQuestId) ?? null;
  const isCurrentQuestSolved = activeQuest ? solvedIds.includes(activeQuest.id) : false;

  // 持久化学习进度
  useEffect(() => {
    saveAllProgress(allProgress);
  }, [allProgress]);

  const handleChangeLearnerName = (name: string) => {
    setLearnerName(name);
    saveLearnerName(name);
  };

  // 更新当前知识点的进度辅助函数
  const updateModuleProgress = useCallback(
    (
      modId: string,
      updater: (prev: typeof currentModuleProgress) => typeof currentModuleProgress
    ) => {
      setAllProgress((prevAll) => {
        const base = prevAll[modId] ?? createEmptyModuleProgress();
        const updated = updater(base);
        return {
          ...prevAll,
          [modId]: { ...updated, updatedAt: new Date().toISOString() },
        };
      });
    },
    []
  );

  // 切换知识点模块
  const handleSelectModule = (id: string) => {
    const nextMod = TOPIC_MODULES.find((m) => m.id === id);
    if (!nextMod) return;
    const nextFirstQuest = nextMod.quests[0]?.id ?? null;
    setActiveModuleId(id);
    setActiveQuestId(nextFirstQuest);
    setActiveTab('explore');
    setParams(getInitialParamsForModule(nextMod, nextFirstQuest));
    setLastChangedKey(null);
    setPresetNote(null);
  };

  // 切换探究小关卡或进入自由探索模式
  const handleSelectQuest = (questId: string | null) => {
    setActiveQuestId(questId);
    setPresetNote(null);
    setLastChangedKey(null);
    if (questId !== null) {
      const targetQuest = activeModule.quests.find((q) => q.id === questId);
      if (targetQuest && !solvedIds.includes(questId)) {
        setParams({ ...targetQuest.initialParams });
      }
    }
  };

  // 参数变更并实时判定探究关卡是否达成
  const handleParamChange = useCallback(
    (key: string, value: number) => {
      setPresetNote(null);
      setLastChangedKey(key);
      setParams((prev) => {
        const next = { ...prev, [key]: value };
        if (
          activeQuest &&
          !solvedIds.includes(activeQuest.id) &&
          activeQuest.checkSuccess(next)
        ) {
          updateModuleProgress(activeModule.id, (prog) => ({
            ...prog,
            solvedQuestIds: prog.solvedQuestIds.includes(activeQuest.id)
              ? prog.solvedQuestIds
              : [...prog.solvedQuestIds, activeQuest.id],
          }));
          soundEngine.playSuccessChime();
        }
        return next;
      });
    },
    [activeQuest, solvedIds, activeModule.id, updateModuleProgress]
  );

  const handleApplyPreset = (preset: PresetItem) => {
    setActiveQuestId(null);
    setParams({ ...preset.values });
    setLastChangedKey(null);
    setPresetNote(preset.note);
  };

  const handleResetParams = () => {
    setPresetNote(null);
    setLastChangedKey(null);
    if (activeQuest) {
      updateModuleProgress(activeModule.id, (prog) => ({
        ...prog,
        solvedQuestIds: prog.solvedQuestIds.filter((id) => id !== activeQuest.id),
      }));
      setParams({ ...activeQuest.initialParams });
    } else {
      setParams(getInitialParamsForModule(activeModule, null));
    }
  };

  // 易错点阅读与画布投射
  const handleMarkPitfallRead = (pitfallId: string) => {
    updateModuleProgress(activeModule.id, (prog) => ({
      ...prog,
      readPitfallIds: prog.readPitfallIds.includes(pitfallId)
        ? prog.readPitfallIds
        : [...prog.readPitfallIds, pitfallId],
    }));
  };

  const handleProjectPitfallToCanvas = (pitfall: PitfallItem) => {
    if (!pitfall.demoParams) return;
    setActiveQuestId(null);
    setParams({ ...pitfall.demoParams });
    setPresetNote(pitfall.demoNote ?? `📖 Example: ${pitfall.title}`);
    soundEngine.playLaunchPop();
  };

  // 陷阱题作答与首次错因记录
  const handleSelectTrapOption = (trap: TrapQuestion, optionId: string) => {
    const opt = trap.options.find((o) => o.id === optionId);
    if (!opt) return;

    if (opt.isCorrect) {
      soundEngine.playSuccessChime();
    } else {
      soundEngine.playLaunchPop();
    }

    updateModuleProgress(activeModule.id, (prog) => {
      const existing = prog.trapAttempts[trap.id];
      if (!existing) {
        return {
          ...prog,
          trapAttempts: {
            ...prog.trapAttempts,
            [trap.id]: {
              questionId: trap.id,
              firstOptionId: optionId,
              latestOptionId: optionId,
              fellIntoTrapOnFirstTry: !opt.isCorrect,
              isNowSolved: opt.isCorrect,
              attemptCount: 1,
            },
          },
        };
      }
      return {
        ...prog,
        trapAttempts: {
          ...prog.trapAttempts,
          [trap.id]: {
            ...existing,
            latestOptionId: optionId,
            isNowSolved: existing.isNowSolved || opt.isCorrect,
            attemptCount: existing.attemptCount + 1,
          },
        },
      };
    });
  };

  const handleDemoTrapOnCanvas = (demoParams: Record<string, number>, title: string) => {
    setActiveQuestId(null);
    setParams({ ...demoParams });
    setPresetNote(`🔎 The picture now shows “${title}”. Look for clues!`);
    soundEngine.playLaunchPop();
  };

  // 番茄钟计时循环
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (rhythmPhase === 'studying') {
        if (isTimerPaused) return;
        setStudySecondsLeft((prev) => {
          if (prev <= 1) {
            setRhythmPhase('resting');
            setRestSecondsLeft(rhythmConfig.restMinutes * 60);
            soundEngine.playRestBell();
            return 0;
          }
          return prev - 1;
        });
      } else {
        setRestSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [rhythmPhase, isTimerPaused, rhythmConfig.restMinutes]);

  const handleUpdateRhythmConfig = (next: RhythmConfig) => {
    const studyChanged = next.studyMinutes !== rhythmConfig.studyMinutes;
    setRhythmConfig(next);
    if (studyChanged && rhythmPhase === 'studying') {
      setStudySecondsLeft(next.studyMinutes * 60);
    }
  };

  const handleStartRestNow = () => {
    setRhythmPhase('resting');
    setRestSecondsLeft(rhythmConfig.restMinutes * 60);
    soundEngine.playRestBell();
  };

  const handleFinishRest = () => {
    setRhythmPhase('studying');
    setStudySecondsLeft(rhythmConfig.studyMinutes * 60);
    setIsTimerPaused(false);
  };

  const handleToggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.muted = next;
      return next;
    });
  };

  const CanvasComponent = activeModule.CanvasComponent;
  const solvedTrapsCount = activeModule.traps.filter(
    (t) => currentModuleProgress.trapAttempts[t.id]?.isNowSolved
  ).length;

  const STEP_TABS: {
    id: LearningStepTab;
    label: string;
    badge: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'explore',
      label: '1. Try it',
      badge: `${solvedIds.length}/${activeModule.quests.length}`,
      icon: Gamepad2,
    },
    {
      id: 'pitfalls',
      label: '2. Watch out',
      badge: `${activeModule.pitfalls.length} tips`,
      icon: AlertTriangle,
    },
    {
      id: 'traps',
      label: '3. Quiz',
      badge: `${solvedTrapsCount}/${activeModule.traps.length}`,
      icon: ShieldCheck,
    },
    {
      id: 'report',
      label: '4. Results',
      badge: 'Save',
      icon: Award,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-slate-800">
      <HeaderBar
        activeModule={activeModule}
        totalModulesCount={TOPIC_MODULES.length}
        onOpenMobileCurriculum={() => setMobileSidebarOpen(true)}
        muted={muted}
        onToggleMute={handleToggleMute}
        secondsLeft={studySecondsLeft}
        isPaused={isTimerPaused}
        rhythmConfig={rhythmConfig}
        onTogglePause={() => setIsTimerPaused((p) => !p)}
        onResetStudy={() => setStudySecondsLeft(rhythmConfig.studyMinutes * 60)}
        onStartRestNow={handleStartRestNow}
        onUpdateRhythmConfig={handleUpdateRhythmConfig}
      />

      <div className="flex-1 flex max-w-[1440px] w-full mx-auto">
        {/* 左侧：1～9 年级课本目录树（大屏常驻，平板与小屏抽屉滑出） */}
        <CurriculumSidebar
          modules={TOPIC_MODULES}
          roadmapPreviews={JUNIOR_HIGH_ROADMAP_PREVIEWS}
          activeModule={activeModule}
          allProgress={allProgress}
          onSelectModule={handleSelectModule}
          onExportTotalReport={() =>
            exportAllStudiedSummaryHtml(TOPIC_MODULES, allProgress, learnerName)
          }
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        {/* 右侧主沙盒工作台 */}
        <main className="flex-1 min-w-0 px-3 sm:px-6 py-4 sm:py-6">
          <div className="mb-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-sky-700 mb-1">
              <span>{activeModule.subject}</span>
              <span>•</span>
              <span>{activeModule.grade}</span>
              <span>•</span>
              <span>{activeModule.chapter}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {activeModule.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">{activeModule.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
            {/* 左栏/上方：动态交互画布（在任何学习步骤下都保持可见，随时联动验证！） */}
            <div className="lg:col-span-7 space-y-4">
              <CanvasComponent
                params={params}
                onParamChange={handleParamChange}
                activeQuest={activeTab === 'explore' ? activeQuest : null}
                isQuestSolved={isCurrentQuestSolved}
                lastChangedKey={lastChangedKey}
                presetNote={presetNote}
              />

              {/* 当切换到避坑或陷阱挑战标签时，画布下方依然提供参数控制台方便孩子自己动手验证 */}
              {activeTab !== 'explore' && (
                <ParameterPanel
                  paramsMeta={activeModule.params}
                  values={params}
                  presets={activeModule.presets}
                  onChange={handleParamChange}
                  onApplyPreset={handleApplyPreset}
                  onReset={handleResetParams}
                />
              )}
            </div>

            {/* 右栏/下方：四步完整学习闭环面板 */}
            <div className="lg:col-span-5 space-y-4">
              {/* 四步闭环导航条（44px+ 平板触控友好） */}
              <div className="bg-white p-1.5 rounded-2xl border border-slate-200/90 shadow-2xs grid grid-cols-4 gap-1">
                {STEP_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`min-h-[46px] px-1.5 py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 text-center transition cursor-pointer ${
                        active
                          ? 'bg-sky-600 text-white shadow-xs'
                          : 'hover:bg-slate-100 text-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-1 text-[11px] sm:text-xs font-extrabold">
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </div>
                      <span
                        className={`text-[10px] font-semibold ${
                          active ? 'text-sky-100' : 'text-slate-400'
                        }`}
                      >
                        {tab.badge}
                      </span>
                    </button>
                  );
                })}
              </div>

              {activeTab === 'explore' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
                  <QuestCardPanel
                    quests={activeModule.quests}
                    activeQuestId={activeQuestId}
                    solvedIds={solvedIds}
                    params={params}
                    onSelectQuest={handleSelectQuest}
                  />
                  <ParameterPanel
                    paramsMeta={activeModule.params}
                    values={params}
                    presets={activeModule.presets}
                    onChange={handleParamChange}
                    onApplyPreset={handleApplyPreset}
                    onReset={handleResetParams}
                  />
                </div>
              )}

              {activeTab === 'pitfalls' && (
                <PitfallPanel
                  pitfalls={activeModule.pitfalls}
                  readIds={currentModuleProgress.readPitfallIds}
                  onMarkRead={handleMarkPitfallRead}
                  onProjectToCanvas={handleProjectPitfallToCanvas}
                />
              )}

              {activeTab === 'traps' && (
                <TrapQuizPanel
                  traps={activeModule.traps}
                  attempts={currentModuleProgress.trapAttempts}
                  onSelectOption={handleSelectTrapOption}
                  onDemoQuestionOnCanvas={handleDemoTrapOnCanvas}
                />
              )}

              {activeTab === 'report' && (
                <LearningReportPanel
                  module={activeModule}
                  progress={currentModuleProgress}
                  learnerName={learnerName}
                  onChangeLearnerName={handleChangeLearnerName}
                  onExportHtml={() =>
                    exportModuleHtmlReport(activeModule, currentModuleProgress, learnerName)
                  }
                  onExportMarkdown={() =>
                    exportModuleMarkdownReport(activeModule, currentModuleProgress, learnerName)
                  }
                  onExportTotalHtml={() =>
                    exportAllStudiedSummaryHtml(TOPIC_MODULES, allProgress, learnerName)
                  }
                />
              )}
            </div>
          </div>
        </main>
      </div>

      <footer className="py-3 px-4 text-center text-xs text-slate-400 border-t border-slate-200/60">
        SparkSandbox in English · based on SparkSandbox by fyzm-zhang (MIT License)
      </footer>

      {rhythmPhase === 'resting' && (
        <RestOverlay
          restSecondsLeft={restSecondsLeft}
          strictRest={rhythmConfig.strictRest}
          onFinishRest={handleFinishRest}
        />
      )}
    </div>
  );
};

export default App;
