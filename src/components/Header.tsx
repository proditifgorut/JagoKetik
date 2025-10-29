import React from 'react';
import { Keyboard, Sun, Moon } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const { language, setLanguage, theme, setTheme, t } = useAppContext();

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg relative">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-center space-x-3">
          <Keyboard className="w-8 h-8" />
          <h1 className="text-3xl md:text-4xl font-bold">{t('headerTitle')}</h1>
        </div>
        <p className="text-center mt-2 text-indigo-100 text-sm md:text-base">
          {t('headerSubtitle')}
        </p>
      </div>
      <div className="absolute top-4 right-4 flex items-center gap-4">
        <div className="flex items-center bg-black bg-opacity-20 rounded-full p-1">
          <button
            onClick={() => setLanguage('en')}
            className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors ${language === 'en' ? 'bg-white text-indigo-600' : 'text-white'}`}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage('id')}
            className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors ${language === 'id' ? 'bg-white text-indigo-600' : 'text-white'}`}
          >
            ID
          </button>
        </div>
        <motion.button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-black bg-opacity-20 text-white hover:bg-opacity-30 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </motion.button>
      </div>
    </header>
  );
};

export default Header;
