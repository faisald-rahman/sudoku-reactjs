import React from 'react';

import { type Difficulty } from '../utils/sudokuGenerator';

interface DifficultySelectorProps {
  currentDifficulty: Difficulty;
  onDifficultyChange: (difficulty: Difficulty) => void;
}

const DifficultySelector: React.FC<DifficultySelectorProps> = ({
  currentDifficulty,
  onDifficultyChange,
}) => {
  return (
    <div className="flex shrink-0 justify-center gap-2 sm:gap-4">
      <button
        onClick={() => onDifficultyChange('veryeasy')}
        className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors sm:px-6 sm:py-2 sm:text-base ${
          currentDifficulty === 'veryeasy'
            ? 'bg-emerald-500 text-white'
            : 'border-2 border-emerald-500 bg-white text-emerald-500 hover:bg-emerald-50'
        }`}
      >
        Very Easy
      </button>
      <button
        onClick={() => onDifficultyChange('easy')}
        className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors sm:px-6 sm:py-2 sm:text-base ${
          currentDifficulty === 'easy'
            ? 'bg-green-500 text-white'
            : 'border-2 border-green-500 bg-white text-green-500 hover:bg-green-50'
        }`}
      >
        Easy
      </button>
      <button
        onClick={() => onDifficultyChange('normal')}
        className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors sm:px-6 sm:py-2 sm:text-base ${
          currentDifficulty === 'normal'
            ? 'bg-blue-500 text-white'
            : 'border-2 border-blue-500 bg-white text-blue-500 hover:bg-blue-50'
        }`}
      >
        Normal
      </button>
      <button
        onClick={() => onDifficultyChange('hard')}
        className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors sm:px-6 sm:py-2 sm:text-base ${
          currentDifficulty === 'hard'
            ? 'bg-red-500 text-white'
            : 'border-2 border-red-500 bg-white text-red-500 hover:bg-red-50'
        }`}
      >
        Hard
      </button>
    </div>
  );
};

export default DifficultySelector;
