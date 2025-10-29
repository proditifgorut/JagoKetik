import React from 'react';
import { LevelConfig } from '../types';
import LevelCard from './LevelCard';
import { levels } from '../data/levels';
import { useAppContext } from '../contexts/AppContext';

interface LevelSelectionProps {
  onSelectLevel: (level: LevelConfig) => void;
}

const LevelSelection: React.FC<LevelSelectionProps> = ({ onSelectLevel }) => {
  const { t } = useAppContext();
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-3">
          {t('levelSelectionTitle')}
        </h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          {t('levelSelectionSubtitle')}
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {levels.map((level, index) => (
          <LevelCard
            key={level.id}
            level={level}
            onSelect={() => onSelectLevel(level)}
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

export default LevelSelection;
