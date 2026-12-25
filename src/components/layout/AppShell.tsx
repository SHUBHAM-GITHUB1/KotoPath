import { useState } from 'react';
import type { ReactNode } from 'react';
import {
  BarChart3,
  BookOpen,
  Compass,
  Flame,
  GraduationCap,
  Home,
  Languages,
  Layers,
  Menu,
  Moon,
  PenTool,
  Search,
  Settings,
  Sparkles,
  Sun,
  Type,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { RouteView } from '../../types/curriculum';
import { FocusTimer } from './FocusTimer';

interface NavItem {
  id: RouteView;
  label: string;
  jp: string;
  icon: typeof Home;
  badge?: number;
}

export function AppShell({ children }: { children: ReactNode }) {
  const {
    profile,
    route,
    navigate,
    dueCount,
    streakInfo,
    updatePrefs,
    setSearchOpen,
  } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryNav: NavItem[] = [
    { id: 'dashboard', label: 'Today', jp: '今日', icon: Home },
    { id: 'roadmap', label: 'N5–N1 Path', jp: '道程', icon: Compass },
    { id: 'review', label: 'SRS Review', jp: '復習', icon: Layers, badge: dueCount > 0 ? dueCount : undefined },
    { id: 'kana', label: 'Kana Lab', jp: '仮名', icon: Type },
    { id: 'kanji', label: 'Kanji Studio', jp: '漢字', icon: PenTool },
    { id: 'vocab', label: 'Vocabulary', jp: '語彙', icon: Languages },
    { id: 'grammar', label: 'Grammar & Labs', jp: '文法', icon: Sparkles },
    { id: 'reader', label: 'Immersion Reader', jp: '読解', icon: BookOpen },
    { id: 'exam', label: 'Mock Exams', jp: '模擬', icon: GraduationCap },
    { id: 'progress', label: 'Progress Tracker', jp: '記録', icon: BarChart3 },
    { id: 'settings', label: 'Profiles & Settings', jp: '設定', icon: Settings },
  ];

  const mobileTabs: NavItem[] = [
    { id: 'dashboard', label: 'Today', jp: '今日', icon: Home },
    { id: 'review', label: 'Review', jp: '復習', icon: Layers, badge: dueCount > 0 ? dueCount : undefined },
    { id: 'kanji', label: 'Kanji', jp: '漢字', icon: PenTool },
    { id: 'grammar', label: 'Grammar', jp: '文法', icon: Sparkles },
    { id: 'progress', label: 'Progress', jp: '記録', icon: BarChart3 },
  ];

  const handleNav = (id: RouteView) => {
    navigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-dvh flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 bg-surface/95 backdrop-blur border-r border-line z-30">
        <div className="px-5 py-5 flex items-center gap-3 border-b border-line">
          <button
            type="button"
            onClick={() => handleNav('dashboard')}
            className="flex items-center gap-3 text-left cursor-pointer group"
          >
            <span className="w-10 h-10 rounded-xl bg-torii text-white flex items-center justify-center jp-serif font-bold text-xl shadow-sm group-hover:scale-105 transition-transform">
              道
            </span>
            <div>
              <p className="font-extrabold text-base tracking-tight text-ink leading-none">KotoPath</p>
              <p className="text-[11px] font-medium text-ink-soft jp-text mt-1">言葉道 · N5 → N1</p>
            </div>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Primary navigation">
          {primaryNav.map((item) => {
            const active = route === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-torii/10 text-torii font-semibold'
                    : 'text-ink-muted hover:bg-surface-2 hover:text-ink'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span className="flex-1 text-left truncate">{item.label}</span>
                {item.badge !== undefined ? (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-torii text-white">
                    {item.badge}
                  </span>
                ) : (
                  <span className="text-[10px] jp-text text-ink-soft">{item.jp}</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Active profile card */}
        <div className="p-3 border-t border-line">
          <button
            type="button"
            onClick={() => handleNav('settings')}
            className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-surface-2 hover:bg-line/50 transition-colors cursor-pointer text-left"
          >
            <span className="w-9 h-9 rounded-full bg-surface border border-line flex items-center justify-center jp-serif font-bold text-torii">
              {profile.avatarChar}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-ink truncate">{profile.name}</p>
              <p className="text-[11px] font-mono text-ink-soft">
                JLPT {profile.currentLevel} · {profile.xp} XP
              </p>
            </div>
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        {/* Top Sticky Header */}
        <header className="sticky top-0 z-20 bg-washi/90 backdrop-blur-md border-b border-line px-4 lg:px-8 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-1 rounded-xl hover:bg-surface-2 text-ink cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => handleNav('dashboard')}
              className="lg:hidden flex items-center gap-2 cursor-pointer"
            >
              <span className="w-8 h-8 rounded-lg bg-torii text-white flex items-center justify-center jp-serif font-bold text-base">
                道
              </span>
              <span className="font-bold text-sm text-ink hidden sm:inline">KotoPath</span>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-line bg-surface hover:bg-surface-2 text-ink-soft text-sm transition-colors cursor-pointer sm:w-56 md:w-72"
            >
              <Search className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline flex-1 text-left truncate">Search kanji, vocab, grammar...</span>
              <kbd className="hidden md:inline text-[10px] font-mono px-1.5 py-0.5 rounded bg-surface-2 border border-line text-ink-soft">
                Ctrl K
              </kbd>
            </button>
          </div>

          {/* Right Quick Scaffold & Session Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <FocusTimer />

            <button
              type="button"
              onClick={() => updatePrefs({ showFurigana: !profile.prefs.showFurigana })}
              title="Toggle Furigana readings"
              className={`hidden sm:inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                profile.prefs.showFurigana
                  ? 'border-torii/40 bg-torii/10 text-torii'
                  : 'border-line bg-surface text-ink-soft hover:text-ink'
              }`}
            >
              <span className="jp-text">ふり</span>
            </button>

            <button
              type="button"
              onClick={() => updatePrefs({ showRomaji: !profile.prefs.showRomaji })}
              title="Toggle Romaji pronunciation hints"
              className={`hidden md:inline-flex items-center px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                profile.prefs.showRomaji
                  ? 'border-aizome/40 bg-aizome/10 text-aizome'
                  : 'border-line bg-surface text-ink-soft hover:text-ink'
              }`}
            >
              Aa
            </button>

            <button
              type="button"
              onClick={() => handleNav('progress')}
              title="Daily streak"
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-mono font-semibold cursor-pointer ${
                streakInfo.activeToday
                  ? 'border-torii/40 bg-torii/10 text-torii'
                  : 'border-line bg-surface text-ink-muted'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>{streakInfo.current}</span>
            </button>

            <button
              type="button"
              onClick={() => updatePrefs({ theme: profile.prefs.theme === 'dark' ? 'light' : 'dark' })}
              aria-label="Toggle dark mode"
              title="Switch Washi Light / Sumi Dark"
              className="p-2 rounded-lg border border-line bg-surface hover:bg-surface-2 text-ink-muted hover:text-ink transition-colors cursor-pointer"
            >
              {profile.prefs.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Tab Bar */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface/95 backdrop-blur-md border-t border-line px-1 py-1.5 flex items-center justify-around"
        aria-label="Mobile quick navigation"
      >
        {mobileTabs.map((item) => {
          const active = route === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`relative flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-medium cursor-pointer transition-colors ${
                active ? 'text-torii font-semibold' : 'text-ink-soft'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span className="absolute top-0 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-torii text-white text-[10px] font-mono flex items-center justify-center">
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Mobile Slide-Out Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/45 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[82vw] bg-surface h-full flex flex-col border-r border-line shadow-xl animate-page">
            <div className="p-4 flex items-center justify-between border-b border-line">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-torii text-white flex items-center justify-center jp-serif font-bold text-lg">
                  道
                </span>
                <div>
                  <p className="font-bold text-sm text-ink">KotoPath</p>
                  <p className="text-[11px] text-ink-soft jp-text">言葉道 · N5 → N1</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-lg text-ink-muted hover:bg-surface-2 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-1">
              {primaryNav.map((item) => {
                const Icon = item.icon;
                const active = route === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium cursor-pointer ${
                      active ? 'bg-torii/10 text-torii font-semibold' : 'text-ink-muted hover:bg-surface-2'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="flex-1 text-left">{item.label}</span>
                    <span className="text-[10px] jp-text text-ink-soft">{item.jp}</span>
                  </button>
                );
              })}
            </div>
            <div className="p-3 border-t border-line flex gap-2">
              <button
                type="button"
                onClick={() => updatePrefs({ showFurigana: !profile.prefs.showFurigana })}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                  profile.prefs.showFurigana ? 'border-torii/40 bg-torii/10 text-torii' : 'border-line text-ink-muted'
                }`}
              >
                Furigana {profile.prefs.showFurigana ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                onClick={() => updatePrefs({ showRomaji: !profile.prefs.showRomaji })}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                  profile.prefs.showRomaji ? 'border-aizome/40 bg-aizome/10 text-aizome' : 'border-line text-ink-muted'
                }`}
              >
                Romaji {profile.prefs.showRomaji ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
