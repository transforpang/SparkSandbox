import type { AllLearningProgress, ModuleLearningProgress } from '../types/sandbox';

const STORAGE_KEY = 'spark_sandbox_learning_progress_v2';
const LEARNER_NAME_KEY = 'spark_sandbox_learner_name';

export function createEmptyModuleProgress(): ModuleLearningProgress {
  return {
    solvedQuestIds: [],
    readPitfallIds: [],
    trapAttempts: {},
    updatedAt: new Date().toISOString(),
  };
}

export function loadAllProgress(): AllLearningProgress {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as AllLearningProgress;
  } catch {
    return {};
  }
}

export function saveAllProgress(progress: AllLearningProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // 忽略隐私模式配额异常
  }
}

export function loadLearnerName(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(LEARNER_NAME_KEY) ?? '';
  } catch {
    return '';
  }
}

export function saveLearnerName(name: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LEARNER_NAME_KEY, name);
  } catch {
    // Storage can be blocked or full. The name is optional, so keep going.
  }
}
