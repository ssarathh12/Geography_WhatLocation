import {useEffect, useState} from 'react';
import {CheckCircle2, RotateCcw, XCircle, ArrowRight} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {EARTH_CHALLENGE_QUESTIONS} from '../data/geographyData';
import {trackEvent} from '../utils/analytics';

const STORAGE_KEY = 'whatlocation_best_score_v1';

export function EarthChallengeSection() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [isComplete, setIsComplete] = useState<boolean>(false);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? Number(saved) : 0;
    } catch {
      return 0;
    }
  });

  const currentQuestion = EARTH_CHALLENGE_QUESTIONS[currentIndex];
  const chosenOptionId = selectedAnswers[currentQuestion.id];
  const chosenOption = currentQuestion.options.find((o) => o.id === chosenOptionId);

  const totalCorrect = EARTH_CHALLENGE_QUESTIONS.reduce((acc, q) => {
    const picked = selectedAnswers[q.id];
    const match = q.options.find((o) => o.id === picked && o.isCorrect);
    return acc + (match ? 1 : 0);
  }, 0);

  useEffect(() => {
    if (!isComplete) return;
    trackEvent('complete_earth_challenge', {
      score: totalCorrect,
      total: EARTH_CHALLENGE_QUESTIONS.length,
    });
    if (totalCorrect > bestScore) {
      setBestScore(totalCorrect);
      try {
        localStorage.setItem(STORAGE_KEY, String(totalCorrect));
      } catch {
        // Ignore storage write errors in private mode
      }
    }
  }, [isComplete, totalCorrect, bestScore]);

  const handleSelectOption = (optionId: string, isCorrect: boolean) => {
    if (chosenOptionId) return; // Lock answer once chosen
    setSelectedAnswers((prev) => ({...prev, [currentQuestion.id]: optionId}));
    trackEvent('answer_challenge_question', {
      question_id: currentQuestion.id,
      is_correct: isCorrect,
    });
  };

  const handleNext = () => {
    if (currentIndex + 1 < EARTH_CHALLENGE_QUESTIONS.length) {
      setCurrentIndex((i) => i + 1);
    } else {
      setIsComplete(true);
    }
  };

  const handleRestart = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setIsComplete(false);
  };

  const rankTitle =
    totalCorrect === 5
      ? 'Planetary Strategist'
      : totalCorrect >= 3
        ? 'Field Cartographer'
        : 'Map Apprentice';

  return (
    <section id="challenge" className="py-16 lg:py-24 bg-[#071426] text-white border-b border-[#1E3A5F]">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#38BDF8] mb-2">
              Interactive Field Check
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white tracking-tight">
              Do You Read the Planet—or Just the Screen?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#CBD5E1] max-w-2xl leading-relaxed">
              Five rapid scenarios testing whether you spot the hidden terrain, wind, and water physics running beneath modern life.
            </p>
          </div>

          {bestScore > 0 && (
            <div className="text-left sm:text-right shrink-0">
              <p className="text-xs text-[#94A3B8]">Personal Best</p>
              <p className="font-mono tabular-nums text-lg font-semibold text-[#38BDF8]">
                {bestScore} / {EARTH_CHALLENGE_QUESTIONS.length}
              </p>
            </div>
          )}
        </div>

        <div className="bg-[#0C213D] border border-[#1E3A5F] rounded-xl p-6 sm:p-10">
          {!isComplete ? (
            <div>
              {/* Step Progress Bar */}
              <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-[#1E3A5F]">
                <div className="flex items-center gap-2 text-xs font-mono text-[#94A3B8]">
                  <span>
                    Question {currentIndex + 1} of {EARTH_CHALLENGE_QUESTIONS.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#38BDF8]">{currentQuestion.pillar}</span>
                </div>

                <div className="w-32 h-1.5 bg-[#1E3A5F] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#38BDF8] transition-all duration-300"
                    style={{
                      width: `${((currentIndex + 1) / EARTH_CHALLENGE_QUESTIONS.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestion.id}
                  initial={{opacity: 0, x: 10}}
                  animate={{opacity: 1, x: 0}}
                  exit={{opacity: 0, x: -10}}
                  transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                >
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white leading-snug mb-6">
                    {currentQuestion.prompt}
                  </h3>

                  <div className="space-y-3">
                    {currentQuestion.options.map((option) => {
                      const isPicked = chosenOptionId === option.id;
                      const showReveal = Boolean(chosenOptionId);

                      let classes =
                        'bg-[#071426]/80 border-[#1E3A5F] text-[#E2E8F0] hover:border-[#38BDF8]';
                      if (showReveal && option.isCorrect) {
                        classes = 'bg-[#064E3B]/70 border-[#10B981] text-white';
                      } else if (isPicked && !option.isCorrect) {
                        classes = 'bg-[#7F1D1D]/70 border-[#EF4444] text-white';
                      }

                      return (
                        <button
                          key={option.id}
                          type="button"
                          disabled={Boolean(chosenOptionId)}
                          onClick={() => handleSelectOption(option.id, option.isCorrect)}
                          className={`w-full text-left px-5 py-4 rounded-lg border text-sm sm:text-base transition-colors flex items-center justify-between gap-4 cursor-pointer disabled:cursor-default ${classes}`}
                        >
                          <span>{option.label}</span>
                          {showReveal && option.isCorrect && (
                            <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" aria-hidden="true" />
                          )}
                          {isPicked && !option.isCorrect && (
                            <XCircle className="w-5 h-5 text-[#EF4444] shrink-0" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {chosenOption && (
                    <motion.div
                      initial={{opacity: 0, y: 6}}
                      animate={{opacity: 1, y: 0}}
                      transition={{duration: 0.2}}
                      className="mt-6 pt-5 border-t border-[#1E3A5F] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <p className="text-sm text-[#CBD5E1] leading-relaxed max-w-2xl">
                        {currentQuestion.takeaway}
                      </p>

                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#071426] bg-[#38BDF8] rounded-lg hover:bg-[#7DD3FC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {currentIndex + 1 < EARTH_CHALLENGE_QUESTIONS.length
                          ? 'Next Scenario'
                          : 'See Field Rank'}
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          ) : (
            <motion.div
              initial={{opacity: 0, scale: 0.98}}
              animate={{opacity: 1, scale: 1}}
              transition={{duration: 0.22}}
              className="text-center py-6 space-y-5"
            >
              <p className="text-xs font-mono uppercase tracking-wider text-[#38BDF8]">
                Challenge Complete
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
                {rankTitle}
              </h3>
              <p className="font-mono tabular-nums text-2xl text-[#F59E0B] font-semibold">
                {totalCorrect} / {EARTH_CHALLENGE_QUESTIONS.length} Connected Truths Mastered
              </p>
              <p className="text-sm sm:text-base text-[#CBD5E1] max-w-xl mx-auto leading-relaxed">
                Every supply chain, city water tap, and historical empire runs on the same planetary physics. Follow WhatLocation on LinkedIn or revisit the simulator above to explore more mechanisms.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#071426] bg-[#38BDF8] rounded-lg hover:bg-[#7DD3FC] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  Play Again
                </button>
                <a
                  href="#engine"
                  className="px-5 py-2.5 text-sm font-medium text-white border border-[#1E3A5F] rounded-lg hover:bg-[#1E3A5F]/50 transition-colors"
                >
                  Return to Simulator
                </a>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
