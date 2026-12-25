import type { ItemCategory, JLPTLevel, MasteryStage, SRSCard } from '../types/curriculum';

export type ReviewGrade = 1 | 2 | 3 | 4; // 1=Again, 2=Hard, 3=Good, 4=Easy

export const DAY_MS = 86_400_000;
const MIN_MS = 60_000;

export function createNewCard(params: {
  itemId: string;
  category: ItemCategory;
  level: JLPTLevel | 'KANA';
  front: string;
  reading?: string;
  back: string;
  subText?: string;
  isCustom?: boolean;
}): SRSCard {
  const id = `${params.category}:${params.itemId}`;
  return {
    id,
    itemId: params.itemId,
    category: params.category,
    level: params.level,
    front: params.front,
    reading: params.reading,
    back: params.back,
    subText: params.subText,
    ease: 2.5,
    interval: 0,
    reps: 0,
    lapses: 0,
    due: Date.now(),
    lastReviewed: null,
    lastQuality: null,
    isCustom: params.isCustom,
  };
}

/**
 * Pure SM-2 scheduling with intuitive short learning steps for new/lapsed cards.
 */
export function computeNextReview(card: SRSCard, grade: ReviewGrade, now = Date.now()): {
  nextCard: SRSCard;
  label: string;
  xpEarned: number;
} {
  let { ease, interval, reps, lapses } = card;
  let dueOffsetMs: number;
  let label: string;
  let xpEarned = 5;

  if (grade === 1) {
    // Again — relearn quickly
    reps = 0;
    lapses += 1;
    interval = 0;
    ease = Math.max(1.3, +(ease - 0.2).toFixed(2));
    dueOffsetMs = 10 * MIN_MS;
    label = '10m';
    xpEarned = 3;
  } else if (grade === 2) {
    // Hard
    ease = Math.max(1.3, +(ease - 0.15).toFixed(2));
    if (reps === 0) {
      interval = 0.5; // 12 hours
      dueOffsetMs = 12 * 60 * MIN_MS;
      label = '12h';
    } else {
      interval = Math.max(1, Math.round(interval * 1.2));
      dueOffsetMs = interval * DAY_MS;
      label = formatIntervalDays(interval);
    }
    reps += 1;
    xpEarned = 8;
  } else if (grade === 3) {
    // Good
    if (reps === 0) interval = 1;
    else if (reps === 1) interval = 4;
    else interval = Math.max(interval + 1, Math.round(interval * ease));
    reps += 1;
    dueOffsetMs = interval * DAY_MS;
    label = formatIntervalDays(interval);
    xpEarned = 12;
  } else {
    // Easy
    ease = Math.min(3.2, +(ease + 0.15).toFixed(2));
    if (reps === 0) interval = 4;
    else if (reps === 1) interval = 8;
    else interval = Math.max(interval + 2, Math.round(interval * ease * 1.3));
    reps += 1;
    dueOffsetMs = interval * DAY_MS;
    label = formatIntervalDays(interval);
    xpEarned = 15;
  }

  return {
    nextCard: {
      ...card,
      ease,
      interval,
      reps,
      lapses,
      due: now + dueOffsetMs,
      lastReviewed: now,
      lastQuality: grade,
    },
    label,
    xpEarned,
  };
}

export function previewIntervals(card: SRSCard): Record<ReviewGrade, string> {
  return {
    1: computeNextReview(card, 1).label,
    2: computeNextReview(card, 2).label,
    3: computeNextReview(card, 3).label,
    4: computeNextReview(card, 4).label,
  };
}

export function formatIntervalDays(days: number): string {
  if (days < 1) return `${Math.max(1, Math.round(days * 24))}h`;
  if (days < 30) return `${days}d`;
  if (days < 365) return `${Math.round((days / 30) * 10) / 10}mo`;
  return `${Math.round((days / 365) * 10) / 10}y`;
}

export function getMasteryStage(card: SRSCard | undefined): MasteryStage {
  if (!card || card.lastReviewed === null) return 'unseen';
  if (card.reps >= 4 && card.interval >= 14) return 'mastered';
  if (card.reps >= 2 && card.interval >= 3) return 'reviewing';
  return 'learning';
}

export function isCardDue(card: SRSCard, now = Date.now()): boolean {
  return card.due <= now;
}

export function getForecast(cards: Record<string, SRSCard>, days = 14): { date: string; label: string; count: number }[] {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const baseMs = now.getTime();
  const buckets = new Array<number>(days).fill(0);

  Object.values(cards).forEach((card) => {
    if (card.lastReviewed === null) return;
    const diffDays = Math.floor((card.due - baseMs) / DAY_MS);
    if (diffDays <= 0) {
      buckets[0] += 1;
    } else if (diffDays < days) {
      buckets[diffDays] += 1;
    }
  });

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return buckets.map((count, idx) => {
    const d = new Date(baseMs + idx * DAY_MS);
    const iso = d.toISOString().slice(0, 10);
    return {
      date: iso,
      label: idx === 0 ? 'Today' : idx === 1 ? 'Tmr' : weekdays[d.getDay()],
      count,
    };
  });
}

export function getLeechCards(cards: Record<string, SRSCard>): SRSCard[] {
  return Object.values(cards)
    .filter((c) => c.lapses >= 2 || (c.lastQuality === 1 && c.reps === 0))
    .sort((a, b) => b.lapses - a.lapses || b.ease - a.ease);
}
