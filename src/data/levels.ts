import { LevelConfig } from '../types';

export const levels: LevelConfig[] = [
  {
    id: 'beginner',
    name: 'Beginner',
    description: {
      en: 'Perfect for those just starting their typing journey',
      id: 'Sempurna bagi mereka yang baru memulai perjalanan mengetik',
    },
    targetWPM: 20,
    targetAccuracy: 85,
    color: 'from-green-400 to-green-600',
  },
  {
    id: 'intermediate',
    name: 'Intermediate',
    description: {
      en: 'Build confidence with moderate difficulty texts',
      id: 'Bangun kepercayaan diri dengan teks tingkat menengah',
    },
    targetWPM: 40,
    targetAccuracy: 90,
    color: 'from-blue-400 to-blue-600',
  },
  {
    id: 'advanced',
    name: 'Advanced',
    description: {
      en: 'Challenge yourself with complex sentences',
      id: 'Tantang diri Anda dengan kalimat yang kompleks',
    },
    targetWPM: 60,
    targetAccuracy: 93,
    color: 'from-purple-400 to-purple-600',
  },
  {
    id: 'expert',
    name: 'Expert',
    description: {
      en: 'Master level for professional typists',
      id: 'Tingkat master untuk juru ketik profesional',
    },
    targetWPM: 80,
    targetAccuracy: 95,
    color: 'from-red-400 to-red-600',
  },
];
