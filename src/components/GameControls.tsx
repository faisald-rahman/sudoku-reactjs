import { Edit3, RotateCw, Trash2 } from 'lucide-react';
import React from 'react';

interface GameControlsProps {
  onDelete: () => void;
  onRestart: () => void;
  onNoteToggle: () => void;
  isNoteMode: boolean;
  disabled?: boolean;
}

const GameControls: React.FC<GameControlsProps> = ({
  onDelete,
  onRestart,
  onNoteToggle,
  isNoteMode,
  disabled = false,
}) => {
  return (
    <div className="flex gap-2 md:gap-3 lg:gap-4">
      <button
        onClick={onNoteToggle}
        disabled={disabled}
        className={`inline-flex items-center justify-center rounded-md p-2 text-sm font-medium transition-colors md:p-3 lg:p-4 ${
          disabled
            ? 'cursor-not-allowed bg-gray-200 text-gray-400'
            : isNoteMode
              ? 'bg-purple-500 text-white hover:bg-purple-600'
              : 'bg-gray-300 text-gray-600 hover:bg-gray-400'
        }`}
        aria-label={isNoteMode ? 'Turn off note mode' : 'Turn on note mode'}
      >
        <Edit3 size={18} className="md:h-6 md:w-6 lg:h-8 lg:w-8" />
      </button>

      <button
        onClick={onDelete}
        disabled={disabled}
        className={`inline-flex items-center justify-center rounded-md p-2 text-sm font-medium transition-colors md:p-3 lg:p-4 ${
          disabled
            ? 'cursor-not-allowed bg-gray-200 text-gray-400'
            : 'bg-yellow-500 text-white hover:bg-yellow-600'
        }`}
        aria-label="Delete selected cell"
      >
        <Trash2 size={18} className="md:h-6 md:w-6 lg:h-8 lg:w-8" />
      </button>

      <button
        onClick={onRestart}
        disabled={disabled}
        className={`inline-flex items-center justify-center rounded-md p-2 text-sm font-medium transition-colors md:p-3 lg:p-4 ${
          disabled
            ? 'cursor-not-allowed bg-gray-200 text-gray-400'
            : 'bg-green-500 text-white hover:bg-green-600'
        }`}
        aria-label="Restart game"
      >
        <RotateCw size={18} className="md:h-6 md:w-6 lg:h-8 lg:w-8" />
      </button>
    </div>
  );
};

export default GameControls;
