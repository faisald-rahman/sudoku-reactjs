import { Trophy } from 'lucide-react';
import React from 'react';

interface WinOverlayProps {
  isVisible: boolean;
}

const WinOverlay: React.FC<WinOverlayProps> = ({ isVisible }) => {
  if (!isVisible) return null;

  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-[rgba(0,0,0,0.5)]">
      <div className="flex flex-col items-center justify-center rounded-lg bg-white p-6 shadow-xl">
        <Trophy
          size={64}
          className="mb-4 text-yellow-500"
          fill="currentColor"
        />
        <h2 className="text-2xl font-bold text-gray-800">Congratulations!</h2>
        <p className="mt-2 text-gray-600">You solved the puzzle!</p>
      </div>
    </div>
  );
};

export default WinOverlay;
