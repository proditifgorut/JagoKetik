import React from 'react';
import { motion } from 'framer-motion';
import { LevelConfig } from '../types';
import { Target, TrendingUp } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';

interface LevelCardProps {
  level: LevelConfig;
  onSelect: () => void;
  index: number;
}

const LevelCard: React.FC<LevelCardProps> = ({ level, onSelect, index }) => {
  const { language, t } = useAppContext();

  return (
    <motion.div
      className="bg-white dark:bg-dark-card rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className={`h-2 bg-gradient-to-r ${level.color}`} />
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">{level.name}</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm h-10">{level.description[language]}</p>
        
        <div className="space-y-3 mb-6">
          <div className="flex items-center text-gray-700 dark:text-gray-300">
            <TrendingUp className="w-5 h-5 mr-3 text-indigo-600" />
            <span className="text-sm">{t('targetWPM')}: <strong>{level.targetWPM} WPM</strong></span>
          </div>
          <div className="flex items-center text-gray-700 dark:text-gray-300">
            <Target className="w-5 h-5 mr-3 text-indigo-600" />
            <span className="text-sm">{t('targetAccuracy')}: <strong>{level.targetAccuracy}%</strong></span>
          </div>
        </div>
        
        <button
          onClick={onSelect}
          className={`w-full py-3 px-4 bg-gradient-to-r ${level.color} text-white font-semibold rounded-lg hover:opacity-90 transition-opacity duration-200`}
        >
          {t('startPractice')}
        </button>
      </div>
    </motion.div>
  );
};

export default LevelCard;
