// ======================================================
// BUDDY — the guided layer (redesign 2026-11-29).
// Picks in-app tools for a feeling, and works out "what's next" in the day.
// Only routes and copy that already exist in the app; no new faith content.
// ======================================================

import { TASKS_BY_PHASE, type Phase, type ChecklistTask } from './checklist';

export interface Tool { to: string; title: string; blurb: string; meta: string }

export const TOOLS = {
  breathe: { to: '/practice?open=breathe', title: 'Box breathing.', blurb: 'Slow the breath, and the mind follows.', meta: '2 min' },
  affirm: { to: '/practice?open=affirmations', title: 'Affirm and cope.', blurb: 'Your affirmations and a coping skill to try.', meta: '3 min' },
  camel: { to: '/faith/camel', title: 'Tie your camel.', blurb: 'Turn the fear into prep steps, hand the rest over.', meta: '1 min' },
  thought: { to: '/faith/thought-check', title: 'Thought check.', blurb: 'Name the trap, read the correction.', meta: '1 min' },
  dhikr: { to: '/faith/dhikr', title: 'Dhikr.', blurb: 'Tasbih counter with the core adhkar.', meta: 'Counter' },
  cards: { to: '/reflect/cards', title: 'Reframe cards.', blurb: 'Ready-made reframes for moments that keep coming back.', meta: '20 sec' },
  mercies: { to: '/faith/mercies', title: 'Mercies journal.', blurb: 'Times He came through. Pull one up.', meta: 'Hope' },
  gratitude: { to: '/reflect/gratitude', title: 'Gratitude journal.', blurb: 'Three things from today, and why one mattered.', meta: '2 min' },
  quran: { to: '/faith/quran', title: 'Today’s passage.', blurb: 'Today’s Qur’an passage and why it fits.', meta: '15 min' },
  present: { to: '/practice', title: 'Be present.', blurb: 'Observe an object, feel one body part.', meta: '1 min' },
  tawbah: { to: '/faith/tawbah', title: 'Tawbah reset.', blurb: 'Name it, regret it toward Allah, follow it with good.', meta: '1 min' },
} satisfies Record<string, Tool>;

const dua = (need: string): Tool => ({ to: `/faith/duas?need=${encodeURIComponent(need)}`, title: `A du’a for ${need.toLowerCase()}.`, blurb: 'From Du’a by need, with its source.', meta: 'Read' });

export const POSITIVE_MOODS = ['Calm', 'Grateful', 'Hopeful'];

const BY_MOOD: Record<string, Tool[]> = {
  Anxious: [TOOLS.breathe, TOOLS.camel, TOOLS.thought, dua('Anxiety')],
  Overwhelmed: [TOOLS.breathe, TOOLS.camel, dua('Distress'), TOOLS.present],
  Restless: [TOOLS.present, TOOLS.breathe, TOOLS.dhikr, dua('Patience')],
  Sad: [TOOLS.cards, TOOLS.mercies, dua('Broken Heart'), TOOLS.thought],
  Tired: [TOOLS.affirm, TOOLS.breathe, dua('Strength'), TOOLS.present],
  Calm: [TOOLS.gratitude, TOOLS.quran, TOOLS.dhikr],
  Grateful: [TOOLS.gratitude, TOOLS.dhikr, TOOLS.quran],
  Hopeful: [TOOLS.quran, TOOLS.mercies, TOOLS.gratitude],
};

export interface Suggestion { headline: string; sub: string; lead: Tool; more: Tool[] }

/** Lead with the body when it's strong (7+): thinking it through rarely works yet. */
export function suggestFor(mood: string, level: number): Suggestion {
  const list = BY_MOOD[mood] ?? BY_MOOD.Anxious;
  const positive = POSITIVE_MOODS.includes(mood);
  if (positive) {
    return { headline: 'Good. Let’s keep it.', sub: 'Anchor the feeling so it lasts.', lead: list[0], more: list.slice(1) };
  }
  if (level >= 7) {
    const rest = list.filter((t) => t !== TOOLS.breathe);
    return { headline: 'That’s a lot.', sub: 'Let’s bring your body down first.', lead: TOOLS.breathe, more: rest.slice(0, 3) };
  }
  return { headline: 'Thank you for naming it.', sub: 'Here’s what tends to help.', lead: list[0], more: list.slice(1, 4) };
}

export const PHASES: Phase[] = ['morning', 'afternoon', 'evening'];

export function phaseNow(d = new Date()): Phase {
  const h = d.getHours();
  return h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening';
}

export const ROUTINE_NAME: Record<Phase, string> = { morning: 'Morning reset', afternoon: 'Afternoon maintenance', evening: 'Evening wind-down' };

/** The next task in a phase that isn't done or skipped today. */
export function nextTask(phase: Phase, done: string[], skipped: string[]): ChecklistTask | undefined {
  return TASKS_BY_PHASE[phase].find((t) => !done.includes(t.id) && !skipped.includes(t.id));
}

export function greeting(phase: Phase): string {
  return phase === 'morning' ? 'Good morning.' : phase === 'afternoon' ? 'Good afternoon.' : 'Good evening.';
}
