import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Share2, Sparkles, X } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import { MindmapData, MindmapNode } from '../../types';
import { dailyForToday, readDaily, saveDaily, DailyState } from '../../lib/dailyInsight';
import { plain } from '../../lib/pathLogic';
import { SITE_URL } from '../../lib/site';
import { renderInsightCard } from '../../lib/shareCard';
import { localDay } from '../../lib/date';

interface Props { onOpen: (map: MindmapData, node: MindmapNode) => void }

/** Satu konsep dan satu pertanyaan singkat tiap hari. Menjawab ikut menjaga streak. */
export const DailyInsight: React.FC<Props> = ({ onOpen }) => {
  const { recordReview } = useUser();
  const daily = useMemo(dailyForToday, []);
  const [state, setState] = useState<DailyState | null>(readDaily);
  const [shared, setShared] = useState(false);
  if (!daily) return null;
  const { hit, question: q } = daily;
  const { node, map } = hit;
  const answeredText = state?.picked ?? null;
  const correctText = q.options[q.correctAnswerIndex];

  const answer = (i: number) => {
    if (state) return;
    const next: DailyState = { date: localDay(), picked: q.options[i], correct: i === q.correctAnswerIndex };
    saveDaily(next);
    setState(next);
    recordReview([node.id], 0);
  };

  const share = async () => {
    const text = `Wawasan hari ini di NODUS: ${plain(node.label)}. ${plain(node.summary)} Ayo coba pertanyaannya juga.`;
    try {
      const blob = await renderInsightCard({ topic: plain(map.topic), title: plain(node.label), summary: plain(node.summary), question: plain(q.question) });
      if (blob) {
        const file = new File([blob], 'wawasan-nodus.png', { type: 'image/png' });
        if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], text: `${text} ${SITE_URL}`, title: 'NODUS' }); return; }
      }
      if (navigator.share) await navigator.share({ title: 'NODUS', text, url: SITE_URL });
      else { await navigator.clipboard.writeText(`${text} ${SITE_URL}`); setShared(true); setTimeout(() => setShared(false), 2000); }
    } catch { /* dibatalkan atau tidak didukung */ }
  };

  return (
    <section aria-label="Wawasan hari ini" className="mt-2.5 rounded-2xl border border-[#E3A63A]/40 bg-white p-4 dark:border-[#E3A63A]/30 dark:bg-white/5">
      <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9A6410] dark:text-[#E9C06B]"><Sparkles className="h-3.5 w-3.5" />Wawasan hari ini · {plain(map.topic)}</p>
      <h2 className="mt-1.5 font-serif text-[18px] font-semibold leading-snug text-slate-900 dark:text-white">{plain(node.label)}</h2>
      <p className="mt-1 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">{plain(node.summary)}</p>

      <p className="mt-3 text-[14px] font-semibold leading-snug text-slate-900 dark:text-white">{plain(q.question)}</p>
      {!answeredText ? (
        <div className="mt-2 space-y-2">
          {q.options.map((o, i) => (
            <button key={o} onClick={() => answer(i)} className="w-full rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-3 text-left text-[13.5px] font-semibold text-slate-800 transition-colors hover:border-[#E3A63A] dark:border-white/10 dark:bg-white/5 dark:text-slate-100">{plain(o)}</button>
          ))}
        </div>
      ) : (
        <div className={`mt-2 rounded-xl p-3 ${state?.correct ? 'bg-emerald-50 dark:bg-emerald-500/10' : 'bg-[#FDF0D5] dark:bg-[#E3A63A]/10'}`}>
          <p className={`flex items-center gap-1.5 text-sm font-bold ${state?.correct ? 'text-emerald-800 dark:text-emerald-300' : 'text-[#7A4D0A] dark:text-[#E9C06B]'}`}>
            {state?.correct ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
            {state?.correct ? 'Jawabanmu tepat' : 'Belum tepat, ini jawabannya'}
          </p>
          <p className="mt-1 text-[13px] leading-relaxed text-slate-700 dark:text-slate-200"><span className="font-bold">{plain(correctText)}.</span> {plain(q.explanation)}</p>
          <p className="mt-1.5 text-[12px] text-slate-500 dark:text-slate-400">Pertanyaan baru muncul besok.</p>
        </div>
      )}

      <div className="mt-3 flex items-center gap-2">
        <button onClick={() => onOpen(map, node)} className="btn-ink flex-1 !py-2.5 text-sm">Pelajari konsep <ArrowRight className="ml-1 inline h-4 w-4" /></button>
        <button onClick={share} aria-label="Bagikan wawasan hari ini" className="flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-slate-200 px-3.5 text-sm font-bold text-slate-700 hover:border-[#E3A63A] dark:border-white/15 dark:text-slate-200"><Share2 className="h-4 w-4" />{shared ? 'Disalin' : 'Bagikan'}</button>
      </div>
    </section>
  );
};
