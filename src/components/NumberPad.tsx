interface NumberPadProps {
  onNumberSelect: (number: number) => void;
  selectedCell: { row: number; col: number } | null;
  disabled?: boolean;
}

const NumberPad: React.FC<NumberPadProps> = ({
  onNumberSelect,
  selectedCell,
  disabled = false,
}) => {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  const handleNumberClick = (number: number) => {
    if (!disabled && selectedCell) {
      onNumberSelect(number);
    }
  };

  return (
    <div className="flex w-full justify-center px-2">
      {/* Number buttons - Always 1 row (9 buttons) */}
      <div className="flex w-full max-w-full gap-1 md:gap-2">
        {numbers.map(number => (
          <button
            key={number}
            onClick={() => handleNumberClick(number)}
            disabled={disabled || !selectedCell}
            className={`h-8 min-w-0 flex-1 rounded px-1 text-xs font-bold transition-all duration-200 sm:h-10 sm:px-2 sm:text-sm md:h-14 md:px-3 md:text-lg lg:h-16 lg:text-xl ${
              disabled || !selectedCell
                ? 'cursor-not-allowed bg-gray-200 text-gray-400'
                : 'cursor-pointer bg-blue-500 text-white shadow-md hover:bg-blue-600 hover:shadow-lg active:scale-95 active:bg-blue-700'
            }`}
          >
            {number}
          </button>
        ))}
      </div>
    </div>
  );
};

export default NumberPad;
