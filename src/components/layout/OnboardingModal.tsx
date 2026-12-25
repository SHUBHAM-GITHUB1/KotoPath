import { useState } from 'react';
import { ArrowRight, Check, Compass, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { JLPTLevel } from '../../types/curriculum';
import { LEVEL_BLUEPRINTS } from '../../data';
import { JLPT_ORDER } from '../../utils/progress';

const PLACEMENT_QUIZ: { q: string; options: string[]; answer: number; level: JLPTLevel }[] = [
  { q: 'What sound does the Hiragana 「あ」 make?', options: ['a (as in father)', 'i (as in see)', 'e (as in pet)', 'o (as in go)'], answer: 0, level: 'N5' },
  { q: 'Choose the right particle: 図書館（　）本を読みます。', options: ['に', 'で', 'を', 'が'], answer: 1, level: 'N4' },
  { q: 'Meaning of 「〜たことがある」:', options: ['Want to do', 'Must do', 'Have done before', 'Started doing'], answer: 2, level: 'N3' },
  { q: 'Meaning of 「〜おかげで」:', options: ['Even though', 'Thanks to (positive cause)', 'Because of (blame)', 'While doing'], answer: 1, level: 'N2' },
  { q: 'Best fit: 市場の急変により、方針転換（　）。', options: ['を余儀なくされた', 'かたわら', 'にほかならず', 'ともあろうものが'], answer: 0, level: 'N1' },
];

export function OnboardingModal() {
  const { profile, completeOnboarding, navigate } = useApp();
  const [step, setStep] = useState<'welcome' | 'pick' | 'quiz'>('welcome');
  const [name, setName] = useState(profile.name === 'Learner' ? '' : profile.name);
  const [selectedLevel, setSelectedLevel] = useState<JLPTLevel>('N5');
  const [quizIdx, setQuizIdx] = useState(0);
  const [score, setScore] = useState(0);

  if (profile.onboardingCompleted) return null;

  const handleStart = (level: JLPTLevel, goToKana = false) => {
    completeOnboarding(level, name.trim() || 'Learner');
    if (goToKana) navigate('kana');
  };

  const handleQuizAnswer = (idx: number) => {
    const isCorrect = idx === PLACEMENT_QUIZ[quizIdx].answer;
    const nextScore = score + (isCorrect ? 1 : 0);
    if (quizIdx + 1 < PLACEMENT_QUIZ.length) {
      setScore(nextScore);
      setQuizIdx(quizIdx + 1);
    } else {
      const placed: JLPTLevel = nextScore >= 5 ? 'N1' : nextScore === 4 ? 'N2' : nextScore === 3 ? 'N3' : nextScore === 2 ? 'N4' : 'N5';
      setSelectedLevel(placed);
      completeOnboarding(placed, name.trim() || 'Learner');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Welcome to KotoPath"
        className="w-full max-w-2xl bg-surface border border-line rounded-3xl shadow-2xl p-6 sm:p-8 max-h-[92vh] overflow-y-auto animate-page"
      >
        {step === 'welcome' && (
          <div className="space-y-6">
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 rounded-2xl bg-torii text-white flex items-center justify-center jp-serif font-bold text-2xl shadow-md">
                道
              </span>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
                  Welcome to KotoPath
                </h1>
                <p className="text-sm text-ink-soft jp-text">言葉道 · Visual Japanese from zero to JLPT N1</p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Learn Japanese visually through radical breakdowns, pitch-accent graphs, color-coded sentence anatomy, spatial particle diagrams, audio immersion, and an adaptive SM-2 progress tracker. No account needed — everything stays saved locally on your device.
            </p>

            <div>
              <label htmlFor="learner-name" className="block text-xs font-semibold uppercase tracking-wider text-ink-soft mb-1.5">
                What should we call you?
              </label>
              <input
                id="learner-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Yuki, Sam, Maya..."
                className="w-full px-4 py-2.5 rounded-xl border border-line bg-surface-2 text-ink placeholder:text-ink-soft text-sm focus:outline-none focus:border-torii"
              />
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => handleStart('N5', true)}
                className="p-4 rounded-2xl border-2 border-torii bg-torii/5 hover:bg-torii/10 text-left transition-colors cursor-pointer group"
              >
                <span className="text-xs font-mono font-semibold text-torii">COMPLETE BEGINNER</span>
                <p className="font-bold text-ink mt-1">Start from Zero</p>
                <p className="text-xs text-ink-muted mt-1">Begin with visual Hiragana & audio.</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-torii mt-3">
                  Open Kana Lab <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => setStep('quiz')}
                className="p-4 rounded-2xl border border-line bg-surface hover:border-aizome hover:bg-aizome/5 text-left transition-colors cursor-pointer group"
              >
                <Compass className="w-4 h-4 text-aizome" />
                <p className="font-bold text-ink mt-1.5">Quick Placement</p>
                <p className="text-xs text-ink-muted mt-1">5 quick questions to find your JLPT tier.</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-aizome mt-3">
                  Take 30s check <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => setStep('pick')}
                className="p-4 rounded-2xl border border-line bg-surface hover:border-matcha hover:bg-matcha/5 text-left transition-colors cursor-pointer group"
              >
                <Sparkles className="w-4 h-4 text-matcha" />
                <p className="font-bold text-ink mt-1.5">Pick My Level</p>
                <p className="text-xs text-ink-muted mt-1">Jump straight into N5, N4, N3, N2, or N1.</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-matcha mt-3">
                  Choose tier <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </div>
        )}

        {step === 'pick' && (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-ink">Choose your current JLPT level</h2>
              <p className="text-sm text-ink-muted mt-1">You can always switch or study any level at any time.</p>
            </div>
            <div className="space-y-2.5">
              {JLPT_ORDER.map((lvl) => {
                const bp = LEVEL_BLUEPRINTS[lvl];
                const active = selectedLevel === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSelectedLevel(lvl)}
                    className={`w-full flex items-center gap-4 p-3.5 rounded-2xl border text-left transition-colors cursor-pointer ${
                      active ? 'border-torii bg-torii/5' : 'border-line hover:bg-surface-2'
                    }`}
                  >
                    <span
                      className="w-12 h-10 rounded-xl font-mono font-bold text-sm flex items-center justify-center text-white shrink-0"
                      style={{ backgroundColor: bp.color }}
                    >
                      {lvl}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm text-ink">{bp.title} <span className="text-xs font-normal text-ink-soft">· {bp.cefr}</span></p>
                      <p className="text-xs text-ink-muted truncate">{bp.subtitle}</p>
                    </div>
                    {active && <Check className="w-5 h-5 text-torii shrink-0" />}
                  </button>
                );
              })}
            </div>
            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep('welcome')}
                className="px-4 py-2 rounded-xl text-sm font-medium text-ink-muted hover:bg-surface-2 cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => handleStart(selectedLevel)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-torii hover:bg-torii-hover text-white text-sm font-semibold cursor-pointer"
              >
                Begin at {selectedLevel} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 'quiz' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold text-aizome">
                PLACEMENT CHECK · {quizIdx + 1} / {PLACEMENT_QUIZ.length}
              </span>
              <button
                type="button"
                onClick={() => setStep('welcome')}
                className="text-xs font-medium text-ink-soft hover:text-ink cursor-pointer"
              >
                Cancel
              </button>
            </div>
            <div className="h-1.5 w-full rounded-full bg-surface-2 overflow-hidden">
              <div
                className="h-full bg-aizome transition-all duration-300"
                style={{ width: `${((quizIdx + 1) / PLACEMENT_QUIZ.length) * 100}%` }}
              />
            </div>
            <h2 className="text-lg font-bold text-ink jp-text">{PLACEMENT_QUIZ[quizIdx].q}</h2>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {PLACEMENT_QUIZ[quizIdx].options.map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleQuizAnswer(idx)}
                  className="p-3.5 rounded-xl border border-line bg-surface hover:border-aizome hover:bg-aizome/5 text-left text-sm font-medium text-ink jp-text transition-colors cursor-pointer"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
