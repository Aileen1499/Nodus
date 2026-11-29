import type { LessonSpec } from '../curriculumBuilder';

export type Choice = [text: string, consequence: string, explanation: string];
export type Q = [q: string, options: string[], answer: number, why: string];

type DomainType = LessonSpec['domain'];

/** Pembuat pelajaran ringkas: pilihan pertama pada skenario selalu jawaban terbaik. */
export const makeLesson = (domain: DomainType, crossDomains: DomainType[]) => (
  id: string, label: string, level: LessonSpec['level'], time: string,
  summary: string, model: string, analogy: string, insight: string,
  cross: string, crossInsight: string, who: string, story: string, takeaway: string,
  actions: [string, string, string],
  scenario: { title: string; context: string; dilemma: string; choices: [Choice, Choice, Choice] },
  quiz: [Q, Q],
  tool?: LessonSpec['tool'],
): LessonSpec => ({
  id, label, domain, summary, model, analogy, insight,
  cross: { text: cross, domains: crossDomains, insight: crossInsight },
  story: { who, story, takeaway }, actions, level, time,
  ...(tool ? { tool } : {}),
  scenario: {
    ...scenario,
    choices: scenario.choices.map(([text, consequence, explanation], i) => ({ text, consequence, explanation, ...(i === 0 ? { best: true } : {}) })),
  },
  quiz: quiz.map(([q, options, answer, why]) => ({ q, options, answer, why })),
});
