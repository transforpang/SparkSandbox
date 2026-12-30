import React from 'react';
import { Sparkles, Volume2, VolumeX, Menu } from 'lucide-react';
import type { RhythmConfig, TopicModule } from '../types/sandbox';
import { StudyRhythmTimer } from './StudyRhythmTimer';

interface HeaderBarProps {
  activeModule: TopicModule;
  totalModulesCount: number;
  onOpenMobileCurriculum: () => void;
  muted: boolean;
  onToggleMute: () => void;
  secondsLeft: number;
  isPaused: boolean;
  rhythmConfig: RhythmConfig;
  onTogglePause: () => void;
  onResetStudy: () => void;
  onStartRestNow: () => void;
  onUpdateRhythmConfig: (next: RhythmConfig) => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  activeModule,
  totalModulesCount,
  onOpenMobileCurriculum,
  muted,
  onToggleMute,
  secondsLeft,
  isPaused,
  rhythmConfig,
  onTogglePause,
  onResetStudy,
  onStartRestNow,
  onUpdateRhythmConfig,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#F6F5F0]/92 backdrop-blur-md border-b border-slate-200/80 px-3 sm:px-6 py-2.5">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-2">
        {/* 左侧：平板/移动端选课抽屉按钮 + 品牌与当前章节 */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileCurriculum}
            className="xl:hidden min-h-[44px] px-3 rounded-xl bg-white hover:bg-sky-50 border border-slate-200/90 text-slate-800 text-xs font-extrabold flex items-center gap-1.5 shadow-2xs transition cursor-pointer shrink-0"
            title="Open the lesson list"
          >
            <Menu className="w-4 h-4 text-sky-600" />
            <span>Lessons ({totalModulesCount})</span>
          </button>

          <div className="hidden sm:flex w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white items-center justify-center shadow-sm shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-base sm:text-lg text-slate-900 truncate">
                SparkSandbox
              </h1>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold bg-sky-100 text-sky-800 truncate">
                {activeModule.grade} · {activeModule.chapter}
              </span>
            </div>
            <p className="text-xs text-slate-500 truncate hidden md:block">
              Try it → Watch for mistakes → Take the quiz → Print a review sheet
            </p>
          </div>
        </div>

        {/* 右侧：音效开关 + 身心节奏防沉迷番茄钟 */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleMute}
            className="min-h-[44px] min-w-[44px] rounded-full bg-white/90 hover:bg-white border border-slate-200/90 flex items-center justify-center text-slate-600 transition cursor-pointer shadow-xs"
            title={muted ? 'Turn sound on' : 'Turn sound off'}
            aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
          >
            {muted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <StudyRhythmTimer
            secondsLeft={secondsLeft}
            isPaused={isPaused}
            config={rhythmConfig}
            onTogglePause={onTogglePause}
            onResetStudy={onResetStudy}
            onStartRestNow={onStartRestNow}
            onUpdateConfig={onUpdateRhythmConfig}
          />
        </div>
      </div>
    </header>
  );
};
