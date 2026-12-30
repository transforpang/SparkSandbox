import type { RoadmapPreviewItem, TopicModule } from '../types/sandbox';
import { ENGLISH_MODULES } from './english/lessons';

/**
 * Lessons shown in the app. Only lessons that have been rewritten in English are listed here.
 * The original Chinese lessons are still in ./elementary, ./junior and ./quadratic-fountain.
 * To bring one back, rewrite it in ./english/lessons.ts and put its canvas text in English too.
 */
export const TOPIC_MODULES: TopicModule[] = ENGLISH_MODULES;

export const JUNIOR_HIGH_ROADMAP_PREVIEWS: RoadmapPreviewItem[] = [];
