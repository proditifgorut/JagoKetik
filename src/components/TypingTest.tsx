import React, { useState, useEffect, useRef } from 'react';
import { LevelConfig, TypingStats } from '../types';
import { getRandomText } from '../data/texts';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { formatTime } from '../utils/time';

interface TypingTestProps {
  level: LevelConfig;
  onComplete: (stats: TypingStats) => void;
  onBack: () => void;
}

const TypingTest: React.FC<TypingTestProps> = ({ level, onComplete, onBack }) => {
  const { language, t } = useAppContext();
  const [phase, setPhase] = useState<'preview' | 'typing'>('preview');
  const [text, setText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [estimatedTime, setEstimatedTime] = useState(0); // in seconds
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const resetTest = () => {
    const newText = getRandomText(level.id, language);
    setText(newText);
    
    const words = newText.length / 5; // Average word length is 5 chars
    const estMinutes = words / level.targetWPM;
    setEstimatedTime(Math.ceil(estMinutes * 60));

    setUserInput('');
    setStartTime(null);
    setTimeElapsed(0);
    setPhase('preview');
  };

  useEffect(() => {
    resetTest();
  }, [level, language]);

  useEffect(() => {
    if (phase === 'typing' && startTime) {
      const interval = setInterval(() => {
        setTimeElapsed(Date.now() - startTime);
      }, 100);
      return () => clearInterval(interval);
    }
  }, [phase, startTime]);

  useEffect(() => {
    if (phase === 'typing' && userInput.length === text.length && text.length > 0) {
      handleComplete();
    }
  }, [phase, userInput, text]);

  const handleStartTest = () => {
    setPhase('typing');
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    if (!startTime) {
      setStartTime(Date.now());
    }
    setUserInput(value);
  };

  const calculateStats = (): TypingStats => {
    const timeInMinutes = timeElapsed / 60000;
    let correctChars = 0;
    let incorrectChars = 0;

    for (let i = 0; i < userInput.length; i++) {
      if (userInput[i] === text[i]) correctChars++;
      else incorrectChars++;
    }

    const totalChars = userInput.length;
    const accuracy = totalChars > 0 ? (correctChars / totalChars) * 100 : 0;
    const wordsTyped = text.length / 5; // Use full text length for final WPM
    const wpm = timeInMinutes > 0 ? wordsTyped / timeInMinutes : 0;

    return {
      wpm: Math.round(wpm),
      accuracy: Math.round(accuracy * 10) / 10,
      correctChars,
      incorrectChars,
      totalChars: text.length,
      timeElapsed,
    };
  };

  const handleComplete = () => {
    const stats = calculateStats();
    onComplete(stats);
  };

  const renderText = () => {
    return text.split('').map((char, index) => {
      let className = 'text-gray-400 dark:text-gray-500';
      if (index < userInput.length) {
        className = userInput[index] === char ? 'text-green-600 bg-green-50 dark:bg-green-900/50 dark:text-green-400' : 'text-red-600 bg-red-50 dark:bg-red-900/50 dark:text-red-400';
      } else if (index === userInput.length) {
        className = 'text-gray-800 dark:text-gray-200 bg-blue-100 dark:bg-blue-800/50 animate-pulse';
      }
      return <span key={index} className={`${className} transition-colors duration-100`}>{char}</span>;
    });
  };
  
  const currentWPM = timeElapsed > 0 ? Math.round((userInput.length / 5) / (timeElapsed / 60000)) : 0;
  const progress = text.length > 0 ? (userInput.length / text.length) * 100 : 0;

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="bg-white dark:bg-dark-card rounded-xl shadow-lg p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <button onClick={onBack} className="flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" />
            <span className="font-medium">{t('back')}</span>
          </button>
          <div className={`px-4 py-2 bg-gradient-to-r ${level.color} text-white rounded-full font-bold`}>{level.name}</div>
        </div>

        <AnimatePresence mode="wait">
          {phase === 'preview' ? (
            <motion.div key="preview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <h3 className="text-xl font-bold mb-4 text-center text-gray-700 dark:text-gray-300">{t('textPreviewTitle')}</h3>
              <div className="bg-gray-50 dark:bg-dark-bg rounded-lg p-6 mb-6 min-h-[200px] font-mono text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                {text}
              </div>
              <div className="text-center text-gray-600 dark:text-gray-400 mb-6">
                {t('estCompletionTime')}: <strong>{formatTime(estimatedTime * 1000)}</strong>
              </div>
              <div className="flex justify-center">
                <button onClick={handleStartTest} className={`px-8 py-3 bg-gradient-to-r ${level.color} text-white font-semibold rounded-lg hover:opacity-90 transition-opacity`}>
                  {t('startTest')}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-indigo-50 dark:bg-indigo-900/50 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t('wpm')}</div>
                  <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{currentWPM}</div>
                </div>
                <div className="bg-green-50 dark:bg-green-900/50 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t('accuracy')}</div>
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">{calculateStats().accuracy}%</div>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/50 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t('time')}</div>
                  <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{formatTime(timeElapsed)}</div>
                </div>
              </div>

              <div className="mb-4">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className={`h-2 rounded-full bg-gradient-to-r ${level.color} transition-all duration-300`} style={{ width: `${progress}%` }} />
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-dark-bg rounded-lg p-6 mb-6 min-h-[200px] font-mono text-lg leading-relaxed select-none">
                {renderText()}
              </div>

              <textarea
                ref={inputRef}
                value={userInput}
                onChange={handleInputChange}
                className="w-full p-4 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-indigo-500 focus:outline-none font-mono text-lg resize-none bg-white dark:bg-dark-bg text-gray-800 dark:text-gray-200"
                rows={4}
                placeholder={t('startTypingPlaceholder')}
              />

              <div className="flex justify-between items-center mt-4">
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {t('estCompletionTime')}: {formatTime(estimatedTime * 1000)}
                </div>
                <button onClick={resetTest} className="flex items-center px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                  <RotateCcw className="w-5 h-5 mr-2" />
                  {t('newText')}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TypingTest;
