import type { AppStore, JLPTLevel, UserProfile } from '../types/curriculum';
import { todayISO } from './kanaUtils';

const STORAGE_KEY = 'kotopath_store_v1';
const SCHEMA_VERSION = 1;

function futureDateISO(monthsAhead: number): string {
  const d = new Date();
  d.setMonth(d.getMonth() + monthsAhead);
  return d.toISOString().slice(0, 10);
}

export function createProfile(name: string, avatarChar = '道', currentLevel: JLPTLevel = 'N5'): UserProfile {
  return {
    id: `prof_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: name.trim() || 'Learner',
    avatarChar,
    createdAt: new Date().toISOString(),
    onboardingCompleted: false,
    currentLevel,
    xp: 0,
    streak: 0,
    longestStreak: 0,
    lastStudyDate: null,
    cards: {},
    completedReadings: {},
    masteredManually: {},
    examHistory: [],
    activityByDate: {},
    goals: {
      dailyReviews: 25,
      dailyMinutes: 20,
      targetLevel: currentLevel === 'N5' ? 'N4' : 'N1',
      targetExamDate: futureDateISO(6),
      newCardsPerDay: 12,
    },
    prefs: {
      showFurigana: true,
      showRomaji: true,
      showEnglish: true,
      showPitchAccent: true,
      jpScale: 1,
      theme: 'light',
      autoPlayAudio: false,
    },
    customDecks: [],
    unlockedMilestones: {},
  };
}

export function createDefaultStore(): AppStore {
  const starter = createProfile('Learner', '道', 'N5');
  return {
    version: SCHEMA_VERSION,
    activeProfileId: starter.id,
    profiles: [starter],
  };
}

export function loadStore(): AppStore {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultStore();
    const parsed = JSON.parse(raw) as Partial<AppStore>;
    if (!parsed.profiles || !Array.isArray(parsed.profiles) || parsed.profiles.length === 0) {
      return createDefaultStore();
    }
    const profiles = parsed.profiles.map((p) => {
      const base = createProfile(p.name || 'Learner', p.avatarChar || '道', p.currentLevel || 'N5');
      return {
        ...base,
        ...p,
        goals: { ...base.goals, ...p.goals },
        prefs: { ...base.prefs, ...p.prefs },
      };
    });
    const activeExists = profiles.some((p) => p.id === parsed.activeProfileId);
    return {
      version: SCHEMA_VERSION,
      activeProfileId: activeExists ? parsed.activeProfileId! : profiles[0].id,
      profiles,
    };
  } catch {
    return createDefaultStore();
  }
}

export function saveStore(store: AppStore): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    return true;
  } catch {
    return false;
  }
}

export function exportProfileJSON(profile: UserProfile): string {
  return JSON.stringify(
    {
      app: 'KotoPath',
      exportedAt: new Date().toISOString(),
      schemaVersion: SCHEMA_VERSION,
      profile,
    },
    null,
    2
  );
}

export function importProfileJSON(raw: string): { ok: true; profile: UserProfile } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(raw) as { app?: string; profile?: Partial<UserProfile> };
    if (parsed.app !== 'KotoPath' || !parsed.profile || typeof parsed.profile.name !== 'string') {
      return { ok: false, error: 'Invalid backup file. Please choose a KotoPath JSON export.' };
    }
    const base = createProfile(parsed.profile.name, parsed.profile.avatarChar || '道', parsed.profile.currentLevel || 'N5');
    return {
      ok: true,
      profile: {
        ...base,
        ...parsed.profile,
        id: `prof_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        goals: { ...base.goals, ...(parsed.profile.goals || {}) },
        prefs: { ...base.prefs, ...(parsed.profile.prefs || {}) },
      },
    };
  } catch {
    return { ok: false, error: 'Could not parse JSON file.' };
  }
}

export function getTodayActivity(profile: UserProfile) {
  const today = todayISO();
  return (
    profile.activityByDate[today] ?? {
      date: today,
      reviews: 0,
      correct: 0,
      newItems: 0,
      minutes: 0,
      xp: 0,
    }
  );
}
