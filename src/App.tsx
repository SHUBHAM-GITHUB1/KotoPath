import { Suspense, lazy } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AppShell } from './components/layout/AppShell';
import { GlobalSearch } from './components/layout/GlobalSearch';
import { OnboardingModal } from './components/layout/OnboardingModal';
import { ToastContainer } from './components/common/ToastContainer';

// Route-level code splitting for ultra-fast initial load
const DashboardView = lazy(() => import('./components/views/DashboardView').then((m) => ({ default: m.DashboardView })));
const RoadmapView = lazy(() => import('./components/views/RoadmapView').then((m) => ({ default: m.RoadmapView })));
const KanaStudioView = lazy(() => import('./components/views/KanaStudioView').then((m) => ({ default: m.KanaStudioView })));
const KanjiStudioView = lazy(() => import('./components/views/KanjiStudioView').then((m) => ({ default: m.KanjiStudioView })));
const VocabStudioView = lazy(() => import('./components/views/VocabStudioView').then((m) => ({ default: m.VocabStudioView })));
const GrammarStudioView = lazy(() => import('./components/views/GrammarStudioView').then((m) => ({ default: m.GrammarStudioView })));
const ReaderView = lazy(() => import('./components/views/ReaderView').then((m) => ({ default: m.ReaderView })));
const ReviewView = lazy(() => import('./components/views/ReviewView').then((m) => ({ default: m.ReviewView })));
const ExamView = lazy(() => import('./components/views/ExamView').then((m) => ({ default: m.ExamView })));
const ProgressView = lazy(() => import('./components/views/ProgressView').then((m) => ({ default: m.ProgressView })));
const SettingsView = lazy(() => import('./components/views/SettingsView').then((m) => ({ default: m.SettingsView })));

function ViewFallback() {
  return (
    <div className="space-y-4 animate-pulse py-4" aria-label="Loading view">
      <div className="h-8 w-56 rounded-xl bg-surface-2" />
      <div className="h-44 w-full rounded-2xl bg-surface-2" />
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="h-32 rounded-2xl bg-surface-2" />
        <div className="h-32 rounded-2xl bg-surface-2" />
        <div className="h-32 rounded-2xl bg-surface-2" />
      </div>
    </div>
  );
}

function RouterContent() {
  const { route } = useApp();
  switch (route) {
    case 'dashboard': return <DashboardView />;
    case 'roadmap': return <RoadmapView />;
    case 'kana': return <KanaStudioView />;
    case 'kanji': return <KanjiStudioView />;
    case 'vocab': return <VocabStudioView />;
    case 'grammar': return <GrammarStudioView />;
    case 'reader': return <ReaderView />;
    case 'review': return <ReviewView />;
    case 'exam': return <ExamView />;
    case 'progress': return <ProgressView />;
    case 'settings': return <SettingsView />;
  }
}

export function App() {
  return (
    <AppProvider>
      <AppShell>
        <Suspense fallback={<ViewFallback />}>
          <RouterContent />
        </Suspense>
      </AppShell>
      <GlobalSearch />
      <OnboardingModal />
      <ToastContainer />
    </AppProvider>
  );
}

export default App;
