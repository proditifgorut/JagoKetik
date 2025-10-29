import React from 'react';
import { TypingStats, LevelConfig } from '../types';
import { Trophy, Target, TrendingUp, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import { formatTime } from '../utils/time';

interface ResultsProps {
  stats: TypingStats;
  level: LevelConfig;
  onRetry: () => void;
  onBackToLevels: () => void;
}

const Results: React.FC<ResultsProps> = ({ stats, level, onRetry, onBackToLevels }) => {
  const { t } = useAppContext();
  const passed = stats.wpm >= level.targetWPM && stats.accuracy >= level.targetAccuracy;
  const timeFormatted = formatTime(stats.timeElapsed);

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="bg-white dark:bg-dark-card rounded-xl shadow-lg p-6 md:p-10">
        <div className="text-center mb-8">
          {passed ? (
            <>
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/50 rounded-full mb-4">
                <Trophy className="w-10 h-10 text-green-600 dark:text-green-400" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-green-600 dark:text-green-400 mb-2">
                {t('congratulations')}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">{t('passedLevel', { levelName: level.name })}</p>
            </>
          ) : (
            <>
              <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-100 dark:bg-orange-900/50 rounded-full mb-4">
                <Target className="w-10 h-10 text-orange-600 dark:text-orange-400" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                {t('keepPracticing')}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">{t('gettingBetter')}</p>
            </>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/50 dark:to-indigo-900/70 rounded-lg p-6">
            <div className="flex items-center mb-3">
              <TrendingUp className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mr-2" />
              <span className="text-gray-700 dark:text-gray-300 font-medium">{t('wordsPerMinute')}</span>
            </div>
            <div className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">{stats.wpm}</div>
            <div className={`flex items-center text-sm ${stats.wpm >= level.targetWPM ? 'text-green-600 dark:text-green-400' : 'text-orange-600 dark:text-orange-400'}`}>
              {stats.wpm >= level.targetWPM ? <CheckCircle className="w-4 h-4 mr-1" /> : <XCircle className="w-4 h-4 mr-1" />}
              <span>{t('target')}: {level.targetWPM} WPM</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/50 dark:to-green-900/70 rounded-lg p-6">
            <div className="flex items-center mb-3">
              <Target className="w-6 h-6 text-green-600 dark:text-green-400 mr-2" />
              <span className="text-gray-700 dark:text-gray-300 font-medium">{t('accuracy')}</span>
            </div>
            <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">{stats.accuracy}%</div>
            <div className={`flex items-center text-sm ${stats.accuracy >= level.targetAccuracy ? 'text-green-600 dark:text-green-400' : 'text-orange-600 dark:text-orange-400'}`}>
              {stats.accuracy >= level.targetAccuracy ? <CheckCircle className="w-4 h-4 mr-1" /> : <XCircle className="w-4 h-4 mr-1" />}
              <span>{t('target')}: {level.targetAccuracy}%</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/50 dark:to-purple-900/70 rounded-lg p-6">
            <div className="flex items-center mb-3">
              <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400 mr-2" />
              <span className="text-gray-700 dark:text-gray-300 font-medium">{t('timeTaken')}</span>
            </div>
            <div className="text-4xl font-bold text-purple-600 dark:text-purple-400">{timeFormatted}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{t('totalChars')}: {stats.totalChars}</div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/50 dark:to-blue-900/70 rounded-lg p-6">
            <div className="flex items-center mb-3">
              <CheckCircle className="w-6 h-6 text-blue-600 dark:text-blue-400 mr-2" />
              <span className="text-gray-700 dark:text-gray-300 font-medium">{t('correctIncorrect')}</span>
            </div>
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">{stats.correctChars} / {stats.incorrectChars}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{t('charsTyped')}</div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button onClick={onRetry} className={`flex-1 py-4 px-6 bg-gradient-to-r ${level.color} text-white font-semibold rounded-lg hover:opacity-90 transition-opacity`}>
            {t('tryAgain')}
          </button>
          <button onClick={onBackToLevels} className="flex-1 py-4 px-6 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 transition-colors">
            {t('backToLevels')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;
