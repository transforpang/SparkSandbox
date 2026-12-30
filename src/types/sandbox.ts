import type React from 'react';

export type GradeId = 'G1' | 'G2' | 'G3' | 'G4' | 'G5' | 'G6' | 'G7' | 'G8' | 'G9';

export interface GradeMeta {
  id: GradeId;
  label: string;
  stage: 'Elementary' | 'Middle school';
  badgeColor: string;
}

export const GRADE_METAS: GradeMeta[] = [
  { id: 'G1', label: 'Grade 1', stage: 'Elementary', badgeColor: '#0284c7' },
  { id: 'G2', label: 'Grade 2', stage: 'Elementary', badgeColor: '#0d9488' },
  { id: 'G3', label: 'Grade 3', stage: 'Elementary', badgeColor: '#059669' },
  { id: 'G4', label: 'Grade 4', stage: 'Elementary', badgeColor: '#d97706' },
  { id: 'G5', label: 'Grade 5', stage: 'Elementary', badgeColor: '#ea580c' },
  { id: 'G6', label: 'Grade 6', stage: 'Elementary', badgeColor: '#e11d48' },
  { id: 'G7', label: 'Grade 7', stage: 'Middle school', badgeColor: '#7c3aed' },
  { id: 'G8', label: 'Grade 8', stage: 'Middle school', badgeColor: '#4f46e5' },
  { id: 'G9', label: 'Grade 9', stage: 'Middle school', badgeColor: '#2563eb' },
];

/**
 * 单个可调参数滑块的定义
 */
export interface ParamControl {
  key: string;
  symbol: string;
  label: string;
  description: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  color: string;
  unit?: string;
}

/**
 * 一键体验的预设趣味场景
 */
export interface PresetItem {
  id: string;
  label: string;
  emoji: string;
  values: Record<string, number>;
  note: string;
}

/**
 * 引导式游戏化闯关任务
 */
export interface QuestChallenge {
  id: string;
  level: number;
  title: string;
  story: string;
  goalHint: string;
  /** 切换至该关卡时的起始参数，确保孩子需要亲自动手探究才能过关 */
  initialParams: Record<string, number>;
  /** 实时判定当前参数是否达成挑战 */
  checkSuccess: (params: Record<string, number>) => boolean;
  /** 根据当前参数的实时脚手架温和提示 */
  liveProgressHint: (params: Record<string, number>) => string;
  /** 通关后的正向鼓励语 */
  encouragement: string;
  /** 通关后点破窗户纸的一句大白话原理解析 */
  plainExplanation: string;
}

/**
 * 易错难点与易混淆点对比实例条目
 */
export interface PitfallItem {
  id: string;
  tag: 'Common mistake' | 'Easy to mix up' | 'Tricky spot' | '易错点' | '易混淆' | '高频陷阱';
  title: string;
  /** 孩子们常犯的错误直觉或混淆写法 */
  wrongHabit: string;
  /** 正确的本质理解 */
  rightUnderstanding: string;
  /** 具体题目或生活对比实例 */
  exampleCase: string;
  /** 可选：点击“投射到画布观察”时自动设置的参数 */
  demoParams?: Record<string, number>;
  demoNote?: string;
}

/**
 * 陷阱闯关题的单个选项（每个错误选项均绑定专属错因诊断）
 */
export interface TrapOption {
  id: string;
  label: string;
  isCorrect: boolean;
  /** 错误选项对应的陷阱名称，如“起点非零陷阱”、“漏乘第二项陷阱” */
  trapTag?: string;
  /** 根据孩子所选答案给出的针对性温柔解答 */
  diagnosis: string;
}

/**
 * 游戏化陷阱诊断题
 */
export interface TrapQuestion {
  id: string;
  title: string;
  /** 带有迷惑性的题目情境描述 */
  question: string;
  /** 可选：点击“在画布重现本题”联动展示的参数 */
  demoParams?: Record<string, number>;
  options: TrapOption[];
  /** 本题防坑一句话锦囊 */
  shieldTip: string;
}

/**
 * 传入每个知识点可视化画布的通用属性
 */
export interface TopicCanvasProps {
  params: Record<string, number>;
  onParamChange: (key: string, value: number) => void;
  activeQuest: QuestChallenge | null;
  isQuestSolved: boolean;
  lastChangedKey: string | null;
  presetNote: string | null;
}

/**
 * 知识点模块插件标准契约
 */
export interface TopicModule {
  id: string;
  gradeId: GradeId;
  subject: string;
  grade: string;
  chapter: string;
  title: string;
  subtitle: string;
  params: ParamControl[];
  presets: PresetItem[];
  quests: QuestChallenge[];
  pitfalls: PitfallItem[];
  traps: TrapQuestion[];
  summaryPoints: string[];
  CanvasComponent: React.ComponentType<TopicCanvasProps>;
}

/**
 * 初中待认领路线图预告条目（用于在目录导航树中展示全景规划）
 */
export interface RoadmapPreviewItem {
  id: string;
  gradeId: GradeId;
  chapter: string;
  title: string;
  painPoint: string;
  plannedPlay: string;
}

/**
 * 孩子在单道陷阱题上的真实作答轨迹（保留首次踩坑记录以便生成复盘报告）
 */
export interface TrapAttemptRecord {
  questionId: string;
  firstOptionId: string;
  latestOptionId: string;
  fellIntoTrapOnFirstTry: boolean;
  isNowSolved: boolean;
  attemptCount: number;
}

/**
 * 孩子在单个知识点模块下的完整学习记录
 */
export interface ModuleLearningProgress {
  solvedQuestIds: string[];
  readPitfallIds: string[];
  trapAttempts: Record<string, TrapAttemptRecord>;
  updatedAt: string;
}

export type AllLearningProgress = Record<string, ModuleLearningProgress>;

/**
 * 学习-休息防沉迷计时配置
 */
export interface RhythmConfig {
  studyMinutes: number;
  restMinutes: number;
  strictRest: boolean;
}
