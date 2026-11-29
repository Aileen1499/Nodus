import type { QuizQuestion } from '../types';
import { allNodes, IndexedNode } from './nodeIndex';
import { isLessonPlanLocked } from './plans';
import { shuffleQuestion } from './shuffle';
import { localDay } from './date';

const KEY = 'nodus_daily_v1';

export interface DailyState { date: string; picked: string; correct: boolean }

// Hash sederhana dan stabil: tanggal yang sama selalu memilih konsep yang sama untuk semua orang.
const hash = (s: string): number => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
};

/** Konsep hari ini: dari jalur terkurasi, bukan pelajaran terkunci paket, dan punya soal. Hanya soal pilihan ganda berisi 2+ opsi. */
export const pickDaily = (date: string): { hit: IndexedNode; question: QuizQuestion } | null => {
  const pool = allNodes()
    .filter(({ map, node }) =>
      map.id.startsWith('curriculum-') && node.level > 0 && node.id !== map.rootId &&
      node.quiz.length > 0 && node.quiz[0].options.length >= 2 && !isLessonPlanLocked(map, node, false))
    .sort((a, b) => a.node.id.localeCompare(b.node.id));
  if (pool.length === 0) return null;
  const hit = pool[hash(date) % pool.length];
  return { hit, question: hit.node.quiz[0] };
};

export const dailyForToday = (): { hit: IndexedNode; question: QuizQuestion } | null => {
  const d = pickDaily(localDay());
  return d ? { hit: d.hit, question: shuffleQuestion(d.question) } : null;
};

export const readDaily = (): DailyState | null => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as DailyState;
    return v && v.date === localDay() && typeof v.picked === 'string' ? v : null;
  } catch { return null; }
};

export const saveDaily = (s: DailyState): void => {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* penyimpanan tidak tersedia */ }
};
