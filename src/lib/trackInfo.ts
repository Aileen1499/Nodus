import type { MindmapData } from '../types';
import { plain } from './pathLogic';

const ORDER = ['Pemula', 'Menengah', 'Mahir'] as const;
type Level = (typeof ORDER)[number];

export interface TrackInfo {
  lessons: number;
  /** Tingkat dominan dari data pelajaran, mis. "Mayoritas Menengah"; rentang bila seimbang; null bila tidak ada data. */
  level: string | null;
}

/** Ringkasan jalur yang diturunkan dari datanya sendiri, jadi selalu cocok dengan isi sebenarnya. */
export const trackInfo = (map: MindmapData): TrackInfo => {
  const counts = [0, 0, 0];
  map.nodes.forEach((n) => {
    const i = ORDER.indexOf(n.microContent?.difficulty as Level);
    if (i >= 0) counts[i] += 1;
  });
  const total = counts[0] + counts[1] + counts[2];
  if (total === 0) return { lessons: map.nodes.length, level: null };
  const max = Math.max(...counts);
  const top = counts.map((c, i) => (c === max ? i : -1)).filter((i) => i >= 0);
  if (top.length === 1) return { lessons: map.nodes.length, level: `Mayoritas ${ORDER[top[0]]}` };
  const present = counts.map((c, i) => (c > 0 ? i : -1)).filter((i) => i >= 0);
  return { lessons: map.nodes.length, level: `${ORDER[present[0]]}–${ORDER[present[present.length - 1]]}` };
};

/** Cocokkan kata pencarian dengan nama jalur, judul lengkapnya, dan judul pelajaran di dalamnya (tanpa memedulikan huruf besar). */
export const matchesTrack = (query: string, label: string, topic: string, lessonTitles = ''): boolean => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const hay = `${label} ${plain(topic)} ${lessonTitles}`.toLowerCase();
  return words.every((w) => hay.includes(w));
};
