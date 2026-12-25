import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type {
  AppStore,
  ExamAttempt,
  ItemCategory,
  JLPTLevel,
  LevelPack,
  ProfileGoals,
  RouteView,
  SRSCard,
  ScaffoldPrefs,
  UserProfile,
} from '../types/curriculum';
import { KANA_DATA, MILESTONES, loadAllLevelPacks, loadLevelPack } from '../data';
import { createProfile, loadStore, saveStore } from '../utils/storage';
import { computeNextReview, createNewCard, type ReviewGrade } from '../utils/srs';
import { computeStreak, computeTotals } from '../utils/progress';
import { todayISO } from '../utils/kanaUtils';

export interface ToastItem {
  id: string;
  message: string;
  tone: 'info' | 'success' | 'accent';
}

interface AppContextValue {
  store: AppStore;
  profile: UserProfile;
  route: RouteView;
  routeParam: string | null;
  navigate: (view: RouteView, param?: string | null) => void;
  levels: Partial<Record<JLPTLevel, LevelPack>>;
  levelsLoadedAll: boolean;
  ensureLevelLoaded: (level: JLPTLevel) => Promise<LevelPack>;
  ensureAllLevelsLoaded: () => Promise<Record<JLPTLevel, LevelPack>>;
  updatePrefs: (patch: Partial<ScaffoldPrefs>) => void;
  updateGoals: (patch: Partial<ProfileGoals>) => void;
  completeOnboarding: (level: JLPTLevel, name?: string) => void;
  enqueueCard: (card: {
    itemId: string;
    category: ItemCategory;
    level: JLPTLevel | 'KANA';
    front: string;
    reading?: string;
    back: string;
    subText?: string;
    isCustom?: boolean;
  }, silent?: boolean) => void;
  reviewCard: (cardId: string, grade: ReviewGrade) => { label: string; xpEarned: number };
  toggleMastered: (category: ItemCategory, itemId: string, meta?: { level: JLPTLevel | 'KANA'; front: string; reading?: string; back: string }) => void;
  removeCustomCard: (cardId: string) => void;
  recordStudyMinutes: (minutes: number, xpBonus?: number) => void;
  completeReading: (readingId: string, score: number) => void;
  recordExamAttempt: (attempt: ExamAttempt) => void;
  createAndSwitchProfile: (name: string, avatarChar: string, level: JLPTLevel) => void;
  switchProfile: (profileId: string) => void;
  deleteProfile: (profileId: string) => void;
  importProfile: (imported: UserProfile) => void;
  resetActiveProfile: () => void;
  toasts: ToastItem[];
  pushToast: (message: string, tone?: ToastItem['tone']) => void;
  dismissToast: (id: string) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  dueCount: number;
  streakInfo: { current: number; activeToday: boolean };
  totals: ReturnType<typeof computeTotals>;
}

const AppContext = createContext<AppContextValue | null>(null);

const VALID_VIEWS = new Set<RouteView>([
  'dashboard', 'roadmap', 'kana', 'kanji', 'vocab', 'grammar', 'reader', 'review', 'exam', 'progress', 'settings',
]);

function parseHash(): { view: RouteView; param: string | null } {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { view: 'dashboard', param: null };
  const [viewPart, paramPart] = raw.split('?');
  const view = VALID_VIEWS.has(viewPart as RouteView) ? (viewPart as RouteView) : 'dashboard';
  return { view, param: paramPart ? decodeURIComponent(paramPart) : null };
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [store, setStore] = useState<AppStore>(() => loadStore());
  const [routeState, setRouteState] = useState<{ view: RouteView; param: string | null }>(() => parseHash());
  const [levels, setLevels] = useState<Partial<Record<JLPTLevel, LevelPack>>>({});
  const [levelsLoadedAll, setLevelsLoadedAll] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const toastCounter = useRef(0);

  const profile = useMemo(
    () => store.profiles.find((p) => p.id === store.activeProfileId) || store.profiles[0],
    [store]
  );

  // Persist to localStorage safely
  useEffect(() => {
    saveStore(store);
  }, [store]);

  // Apply theme & JP scale to root
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', profile.prefs.theme === 'dark');
    root.style.setProperty('--jp-scale', String(profile.prefs.jpScale));
  }, [profile.prefs.theme, profile.prefs.jpScale]);

  // Hash navigation sync
  useEffect(() => {
    const onHash = () => setRouteState(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Global keyboard shortcut for Search (Ctrl/Cmd+K or /)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((o) => !o);
      } else if (e.key === '/' && !isInput && !searchOpen) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen]);

  const navigate = useCallback((view: RouteView, param: string | null = null) => {
    const hash = param ? `#${view}?${encodeURIComponent(param)}` : `#${view}`;
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    }
    setRouteState({ view, param });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const pushToast = useCallback((message: string, tone: ToastItem['tone'] = 'info') => {
    const id = `t_${++toastCounter.current}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const ensureLevelLoaded = useCallback(async (level: JLPTLevel): Promise<LevelPack> => {
    const pack = await loadLevelPack(level);
    setLevels((prev) => (prev[level] ? prev : { ...prev, [level]: pack }));
    return pack;
  }, []);

  const ensureAllLevelsLoaded = useCallback(async () => {
    const all = await loadAllLevelPacks();
    setLevels(all);
    setLevelsLoadedAll(true);
    return all;
  }, []);

  // Preload active level immediately, then quietly warm remaining packs for analytics/search
  useEffect(() => {
    void ensureLevelLoaded(profile.currentLevel);
    const id = window.setTimeout(() => {
      void ensureAllLevelsLoaded();
    }, 600);
    return () => window.clearTimeout(id);
  }, [profile.currentLevel, ensureLevelLoaded, ensureAllLevelsLoaded]);

  const mutateProfile = useCallback((fn: (p: UserProfile) => UserProfile) => {
    setStore((prev) => {
      const profiles = prev.profiles.map((p) => {
        if (p.id !== prev.activeProfileId) return p;
        const updated = fn(p);
        // Auto-unlock newly satisfied Hanko milestones
        const totals = computeTotals(updated);
        const streak = computeStreak(updated).current;
        const nextLongest = Math.max(updated.longestStreak, streak);
        const nextMilestones = { ...updated.unlockedMilestones };
        for (const m of MILESTONES) {
          if (!nextMilestones[m.id] && m.check({ ...updated, streak, longestStreak: nextLongest }, totals.totalReviews, totals.totalMastered, totals.kanaMastered, totals.kanjiMastered, totals.grammarMastered)) {
            nextMilestones[m.id] = new Date().toISOString();
          }
        }
        return { ...updated, streak, longestStreak: nextLongest, unlockedMilestones: nextMilestones };
      });
      return { ...prev, profiles };
    });
  }, []);

  const updatePrefs = useCallback((patch: Partial<ScaffoldPrefs>) => {
    mutateProfile((p) => ({ ...p, prefs: { ...p.prefs, ...patch } }));
  }, [mutateProfile]);

  const updateGoals = useCallback((patch: Partial<ProfileGoals>) => {
    mutateProfile((p) => ({ ...p, goals: { ...p.goals, ...patch } }));
  }, [mutateProfile]);

  const completeOnboarding = useCallback((level: JLPTLevel, name?: string) => {
    mutateProfile((p) => {
      const seededCards: Record<string, SRSCard> = { ...p.cards };
      // Seed 5 friendly starter cards so learners can immediately experience SRS
      if (Object.keys(seededCards).length === 0) {
        const starters = KANA_DATA.filter((k) => k.script === 'hiragana' && k.row === 'a');
        for (const k of starters) {
          const c = createNewCard({
            itemId: k.id,
            category: 'kana',
            level: 'KANA',
            front: k.char,
            reading: k.romaji,
            back: `${k.romaji.toUpperCase()} — ${k.exampleWord.jp} (${k.exampleWord.meaning})`,
            subText: k.mnemonic,
          });
          seededCards[c.id] = c;
        }
      }
      return {
        ...p,
        name: name?.trim() || p.name,
        currentLevel: level,
        onboardingCompleted: true,
        cards: seededCards,
      };
    });
    pushToast(`Welcome! Starting your path at JLPT ${level}.`, 'success');
  }, [mutateProfile, pushToast]);

  const enqueueCard = useCallback<AppContextValue['enqueueCard']>((cardInput, silent = false) => {
    const id = `${cardInput.category}:${cardInput.itemId}`;
    let existed = false;
    mutateProfile((p) => {
      if (p.cards[id]) {
        existed = true;
        return p;
      }
      const nextCard = createNewCard(cardInput);
      return {
        ...p,
        cards: { ...p.cards, [id]: nextCard },
        customDecks: cardInput.isCustom ? [...p.customDecks, nextCard] : p.customDecks,
      };
    });
    if (!silent) {
      pushToast(existed ? 'Already in your SRS review deck.' : `Added "${cardInput.front}" to SRS queue.`, existed ? 'info' : 'success');
    }
  }, [mutateProfile, pushToast]);

  const reviewCard = useCallback((cardId: string, grade: ReviewGrade) => {
    let result = { label: '1d', xpEarned: 10 };
    mutateProfile((p) => {
      const card = p.cards[cardId];
      if (!card) return p;
      const isNew = card.lastReviewed === null;
      const computed = computeNextReview(card, grade);
      result = { label: computed.label, xpEarned: computed.xpEarned };
      const today = todayISO();
      const prevAct = p.activityByDate[today] ?? { date: today, reviews: 0, correct: 0, newItems: 0, minutes: 0, xp: 0 };
      return {
        ...p,
        xp: p.xp + computed.xpEarned,
        lastStudyDate: today,
        cards: { ...p.cards, [cardId]: computed.nextCard },
        activityByDate: {
          ...p.activityByDate,
          [today]: {
            ...prevAct,
            reviews: prevAct.reviews + 1,
            correct: prevAct.correct + (grade >= 3 ? 1 : 0),
            newItems: prevAct.newItems + (isNew ? 1 : 0),
            xp: prevAct.xp + computed.xpEarned,
          },
        },
      };
    });
    return result;
  }, [mutateProfile]);

  const toggleMastered = useCallback((category: ItemCategory, itemId: string, meta?: { level: JLPTLevel | 'KANA'; front: string; reading?: string; back: string }) => {
    const key = `${category}:${itemId}`;
    let nowMastered = false;
    mutateProfile((p) => {
      const current = Boolean(p.masteredManually[key]);
      nowMastered = !current;
      const nextMastered = { ...p.masteredManually };
      if (nowMastered) nextMastered[key] = true;
      else delete nextMastered[key];
      const today = todayISO();
      const prevAct = p.activityByDate[today] ?? { date: today, reviews: 0, correct: 0, newItems: 0, minutes: 0, xp: 0 };
      const nextCards = { ...p.cards };
      if (nowMastered && meta && !nextCards[key]) {
        nextCards[key] = createNewCard({
          itemId,
          category,
          level: meta.level,
          front: meta.front,
          reading: meta.reading,
          back: meta.back,
        });
      }
      return {
        ...p,
        xp: p.xp + (nowMastered ? 10 : 0),
        lastStudyDate: nowMastered ? today : p.lastStudyDate,
        masteredManually: nextMastered,
        cards: nextCards,
        activityByDate: nowMastered
          ? { ...p.activityByDate, [today]: { ...prevAct, xp: prevAct.xp + 10 } }
          : p.activityByDate,
      };
    });
    pushToast(nowMastered ? 'Marked mastered (+10 XP)!' : 'Removed mastered mark.', nowMastered ? 'success' : 'info');
  }, [mutateProfile, pushToast]);

  const removeCustomCard = useCallback((cardId: string) => {
    mutateProfile((p) => {
      const nextCards = { ...p.cards };
      delete nextCards[cardId];
      return {
        ...p,
        cards: nextCards,
        customDecks: p.customDecks.filter((c) => c.id !== cardId),
      };
    });
    pushToast('Removed custom card.', 'info');
  }, [mutateProfile, pushToast]);

  const recordStudyMinutes = useCallback((minutes: number, xpBonus = 0) => {
    if (minutes <= 0 && xpBonus <= 0) return;
    mutateProfile((p) => {
      const today = todayISO();
      const prevAct = p.activityByDate[today] ?? { date: today, reviews: 0, correct: 0, newItems: 0, minutes: 0, xp: 0 };
      return {
        ...p,
        xp: p.xp + xpBonus,
        lastStudyDate: today,
        activityByDate: {
          ...p.activityByDate,
          [today]: {
            ...prevAct,
            minutes: +(prevAct.minutes + minutes).toFixed(1),
            xp: prevAct.xp + xpBonus,
          },
        },
      };
    });
  }, [mutateProfile]);

  const completeReading = useCallback((readingId: string, score: number) => {
    mutateProfile((p) => {
      const today = todayISO();
      const prevAct = p.activityByDate[today] ?? { date: today, reviews: 0, correct: 0, newItems: 0, minutes: 0, xp: 0 };
      const xpGain = 25;
      return {
        ...p,
        xp: p.xp + xpGain,
        lastStudyDate: today,
        completedReadings: {
          ...p.completedReadings,
          [readingId]: { score, completedAt: new Date().toISOString() },
        },
        activityByDate: {
          ...p.activityByDate,
          [today]: { ...prevAct, minutes: +(prevAct.minutes + 2).toFixed(1), xp: prevAct.xp + xpGain },
        },
      };
    });
    pushToast('Reading completed (+25 XP)!', 'success');
  }, [mutateProfile, pushToast]);

  const recordExamAttempt = useCallback((attempt: ExamAttempt) => {
    mutateProfile((p) => {
      const today = todayISO();
      const prevAct = p.activityByDate[today] ?? { date: today, reviews: 0, correct: 0, newItems: 0, minutes: 0, xp: 0 };
      const xpGain = 40 + Math.round(attempt.score * 0.6);
      const mins = Math.max(1, Math.round(attempt.durationSec / 60));
      return {
        ...p,
        xp: p.xp + xpGain,
        lastStudyDate: today,
        examHistory: [attempt, ...p.examHistory].slice(0, 30),
        activityByDate: {
          ...p.activityByDate,
          [today]: {
            ...prevAct,
            reviews: prevAct.reviews + attempt.total,
            correct: prevAct.correct + attempt.correct,
            minutes: +(prevAct.minutes + mins).toFixed(1),
            xp: prevAct.xp + xpGain,
          },
        },
      };
    });
    pushToast(`Mock Exam logged — ${attempt.score}%!`, attempt.score >= 70 ? 'success' : 'accent');
  }, [mutateProfile, pushToast]);

  const createAndSwitchProfile = useCallback((name: string, avatarChar: string, level: JLPTLevel) => {
    const p = createProfile(name, avatarChar, level);
    p.onboardingCompleted = true;
    setStore((prev) => ({
      ...prev,
      activeProfileId: p.id,
      profiles: [...prev.profiles, p],
    }));
    pushToast(`Switched to profile "${p.name}".`, 'success');
  }, [pushToast]);

  const switchProfile = useCallback((profileId: string) => {
    setStore((prev) => (prev.profiles.some((p) => p.id === profileId) ? { ...prev, activeProfileId: profileId } : prev));
    pushToast('Profile switched.', 'info');
  }, [pushToast]);

  const deleteProfile = useCallback((profileId: string) => {
    setStore((prev) => {
      if (prev.profiles.length <= 1) return prev;
      const next = prev.profiles.filter((p) => p.id !== profileId);
      const active = prev.activeProfileId === profileId ? next[0].id : prev.activeProfileId;
      return { ...prev, profiles: next, activeProfileId: active };
    });
    pushToast('Profile deleted.', 'info');
  }, [pushToast]);

  const importProfile = useCallback((imported: UserProfile) => {
    setStore((prev) => ({
      ...prev,
      activeProfileId: imported.id,
      profiles: [...prev.profiles, imported],
    }));
    pushToast(`Imported profile "${imported.name}"!`, 'success');
  }, [pushToast]);

  const resetActiveProfile = useCallback(() => {
    setStore((prev) => {
      const profiles = prev.profiles.map((p) => {
        if (p.id !== prev.activeProfileId) return p;
        const fresh = createProfile(p.name, p.avatarChar, p.currentLevel);
        return { ...fresh, id: p.id, onboardingCompleted: true, prefs: p.prefs };
      });
      return { ...prev, profiles };
    });
    pushToast('Active profile progress reset.', 'info');
  }, [pushToast]);

  const dueCount = useMemo(() => {
    const now = Date.now();
    return Object.values(profile.cards).filter((c) => c.due <= now).length;
  }, [profile.cards]);

  const streakInfo = useMemo(() => computeStreak(profile), [profile]);
  const totals = useMemo(() => computeTotals(profile), [profile]);

  const value = useMemo<AppContextValue>(
    () => ({
      store, profile, route: routeState.view, routeParam: routeState.param, navigate,
      levels, levelsLoadedAll, ensureLevelLoaded, ensureAllLevelsLoaded,
      updatePrefs, updateGoals, completeOnboarding, enqueueCard, reviewCard,
      toggleMastered, removeCustomCard, recordStudyMinutes, completeReading, recordExamAttempt,
      createAndSwitchProfile, switchProfile, deleteProfile, importProfile, resetActiveProfile,
      toasts, pushToast, dismissToast, searchOpen, setSearchOpen, dueCount, streakInfo, totals,
    }),
    [
      store, profile, routeState, navigate, levels, levelsLoadedAll, ensureLevelLoaded, ensureAllLevelsLoaded,
      updatePrefs, updateGoals, completeOnboarding, enqueueCard, reviewCard, toggleMastered, removeCustomCard,
      recordStudyMinutes, completeReading, recordExamAttempt, createAndSwitchProfile, switchProfile, deleteProfile,
      importProfile, resetActiveProfile, toasts, pushToast, dismissToast, searchOpen, dueCount, streakInfo, totals,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
