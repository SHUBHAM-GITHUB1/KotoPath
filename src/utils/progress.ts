import type { JLPTLevel, MasteryStage, UserProfile } from '../types/curriculum';
import { getMasteryStage } from './srs';
import { daysBetweenISO, todayISO } from './kanaUtils';

export interface StageCounts {
  unseen: number;
  learning: number;
  reviewing: number;
  mastered: number;
  total: number;
}

export function emptyStageCounts(): StageCounts {
  return { unseen: 0, learning: 0, reviewing: 0, mastered: 0, total: 0 };
}

export function getItemStage(profile: UserProfile, category: 'kana' | 'kanji' | 'vocab' | 'grammar', itemId: string): MasteryStage {
  const key = `${category}:${itemId}`;
  const card = profile.cards[key];
  if (card && card.lastReviewed !== null) {
    return getMasteryStage(card);
  }
  if (profile.masteredManually[key]) {
    return 'mastered';
  }
  return 'unseen';
}

export function countStages(
  profile: UserProfile,
  category: 'kana' | 'kanji' | 'vocab' | 'grammar',
  ids: string[]
): StageCounts {
  const counts = emptyStageCounts();
  counts.total = ids.length;
  for (const id of ids) {
    const stage = getItemStage(profile, category, id);
    counts[stage] += 1;
  }
  return counts;
}

export function weightedPercent(c: StageCounts): number {
  if (c.total === 0) return 0;
  const pts = c.mastered * 1 + c.reviewing * 0.65 + c.learning * 0.25;
  return Math.round((pts / c.total) * 100);
}

export function computeStreak(profile: UserProfile): { current: number; activeToday: boolean } {
  const today = todayISO();
  const hasActivity = (date: string) => {
    const a = profile.activityByDate[date];
    return Boolean(a && (a.reviews > 0 || a.minutes > 0 || a.xp > 0));
  };
  const activeToday = hasActivity(today);
  let cursor = new Date(today + 'T00:00:00');
  if (!activeToday) {
    cursor.setDate(cursor.getDate() - 1);
  }
  let streak = 0;
  for (let i = 0; i < 400; i++) {
    const iso = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(cursor.getDate()).padStart(2, '0')}`;
    if (hasActivity(iso)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return { current: streak, activeToday };
}

export function computeTotals(profile: UserProfile): {
  totalReviews: number;
  totalCorrect: number;
  accuracy: number;
  totalMinutes: number;
  totalMastered: number;
  kanaMastered: number;
  kanjiMastered: number;
  vocabMastered: number;
  grammarMastered: number;
  activeDays: number;
} {
  let totalReviews = 0;
  let totalCorrect = 0;
  let totalMinutes = 0;
  let activeDays = 0;
  for (const a of Object.values(profile.activityByDate)) {
    totalReviews += a.reviews;
    totalCorrect += a.correct;
    totalMinutes += a.minutes;
    if (a.reviews > 0 || a.minutes > 0 || a.xp > 0) activeDays += 1;
  }

  const seenKeys = new Set<string>([...Object.keys(profile.cards), ...Object.keys(profile.masteredManually)]);
  let kanaMastered = 0;
  let kanjiMastered = 0;
  let vocabMastered = 0;
  let grammarMastered = 0;

  seenKeys.forEach((key) => {
    const [cat] = key.split(':');
    const card = profile.cards[key];
    const isMastered = (card && getMasteryStage(card) === 'mastered') || profile.masteredManually[key];
    if (!isMastered) return;
    if (cat === 'kana') kanaMastered += 1;
    else if (cat === 'kanji') kanjiMastered += 1;
    else if (cat === 'vocab') vocabMastered += 1;
    else if (cat === 'grammar') grammarMastered += 1;
  });

  const totalMastered = kanaMastered + kanjiMastered + vocabMastered + grammarMastered;
  const accuracy = totalReviews > 0 ? Math.round((totalCorrect / totalReviews) * 100) : 0;

  return {
    totalReviews,
    totalCorrect,
    accuracy,
    totalMinutes: Math.round(totalMinutes),
    totalMastered,
    kanaMastered,
    kanjiMastered,
    vocabMastered,
    grammarMastered,
    activeDays,
  };
}

export function buildHeatmapDays(profile: UserProfile, numDays = 112): {
  date: string;
  reviews: number;
  minutes: number;
  xp: number;
  intensity: 0 | 1 | 2 | 3 | 4;
}[] {
  const today = new Date(todayISO() + 'T00:00:00');
  const days: { date: string; reviews: number; minutes: number; xp: number; intensity: 0 | 1 | 2 | 3 | 4 }[] = [];
  for (let i = numDays - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const act = profile.activityByDate[iso];
    const xp = act?.xp ?? 0;
    const reviews = act?.reviews ?? 0;
    const minutes = act?.minutes ?? 0;
    let intensity: 0 | 1 | 2 | 3 | 4 = 0;
    if (xp >= 250 || reviews >= 40) intensity = 4;
    else if (xp >= 140 || reviews >= 22) intensity = 3;
    else if (xp >= 60 || reviews >= 10) intensity = 2;
    else if (xp > 0 || reviews > 0 || minutes > 0) intensity = 1;
    days.push({ date: iso, reviews, minutes, xp, intensity });
  }
  return days;
}

export function computePaceRecommendation(profile: UserProfile, remainingCoreItems: number): {
  daysLeft: number;
  itemsPerDay: number;
  status: 'on-track' | 'stretch' | 'urgent' | 'passed';
} {
  const daysLeft = daysBetweenISO(todayISO(), profile.goals.targetExamDate);
  if (daysLeft <= 0) return { daysLeft: 0, itemsPerDay: remainingCoreItems, status: 'passed' };
  const itemsPerDay = Math.max(0, Math.ceil(remainingCoreItems / Math.max(1, daysLeft)));
  const status = itemsPerDay <= 8 ? 'on-track' : itemsPerDay <= 20 ? 'stretch' : 'urgent';
  return { daysLeft, itemsPerDay, status };
}

export const JLPT_ORDER: JLPTLevel[] = ['N5', 'N4', 'N3', 'N2', 'N1'];

export function computeLearnerRank(xp: number): { title: string; jp: string; level: number; nextXp: number; pct: number } {
  const tiers = [
    { xp: 0, title: 'Beginner', jp: '初学者' },
    { xp: 150, title: 'Traveler', jp: '旅人' },
    { xp: 450, title: 'Apprentice', jp: '見習い' },
    { xp: 900, title: 'Scholar', jp: '学徒' },
    { xp: 1600, title: 'Reader', jp: '読書家' },
    { xp: 2600, title: 'Linguist', jp: '語学者' },
    { xp: 4000, title: 'Master', jp: '達人' },
    { xp: 6000, title: 'Grandmaster', jp: '師範' },
  ];
  let idx = 0;
  for (let i = 0; i < tiers.length; i++) {
    if (xp >= tiers[i].xp) idx = i;
  }
  const cur = tiers[idx];
  const next = tiers[idx + 1];
  const pct = next ? Math.min(100, Math.round(((xp - cur.xp) / (next.xp - cur.xp)) * 100)) : 100;
  return {
    title: cur.title,
    jp: cur.jp,
    level: idx + 1,
    nextXp: next?.xp ?? cur.xp,
    pct,
  };
}
