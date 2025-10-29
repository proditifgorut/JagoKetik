import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header';
import LevelSelection from './components/LevelSelection';
import TypingTest from './components/TypingTest';
import Results from './components/Results';
import { LevelConfig, TypingStats } from './types';

type Screen = 'levels' | 'test' | 'results';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.5,
};

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('levels');
  const [selectedLevel, setSelectedLevel] = useState<LevelConfig | null>(null);
  const [stats, setStats] = useState<TypingStats | null>(null);

  const handleSelectLevel = (level: LevelConfig) => {
    setSelectedLevel(level);
    setCurrentScreen('test');
  };

  const handleComplete = (typingStats: TypingStats) => {
    setStats(typingStats);
    setCurrentScreen('results');
  };

  const handleRetry = () => {
    setCurrentScreen('test');
  };

  const handleBackToLevels = () => {
    setCurrentScreen('levels');
    setSelectedLevel(null);
    setStats(null);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'levels':
        return (
          <motion.div key="levels" initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}>
            <LevelSelection onSelectLevel={handleSelectLevel} />
          </motion.div>
        );
      case 'test':
        return (
          selectedLevel && (
            <motion.div key="test" initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}>
              <TypingTest level={selectedLevel} onComplete={handleComplete} onBack={handleBackToLevels} />
            </motion.div>
          )
        );
      case 'results':
        return (
          selectedLevel && stats && (
            <motion.div key="results" initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}>
              <Results stats={stats} level={selectedLevel} onRetry={handleRetry} onBackToLevels={handleBackToLevels} />
            </motion.div>
          )
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <AnimatePresence mode="wait">{renderScreen()}</AnimatePresence>
      </main>
    </div>
  );
}

export default App;
