import { useEffect, useRef, useState } from 'react';

import { isPuzzleSolved, type SudokuBoard } from '../utils/sudokuGenerator';
import WinOverlay from './WinOverlay';

interface SudokuGridProps {
  initialBoard?: SudokuBoard;
  onCellSelect?: (selectedCell: { row: number; col: number } | null) => void;
  onBoardChange?: (board: SudokuBoard) => void;
  numberPadInput?: { number: number } | { clear: true } | null;
  notes?: Set<number>[][];
  isNoteMode?: boolean;
  onNotesChange?: (notes: Set<number>[][]) => void;
  onPuzzleComplete?: (isComplete: boolean) => void;
}

const SudokuGrid: React.FC<SudokuGridProps> = ({
  initialBoard,
  onCellSelect,
  onBoardChange,
  numberPadInput,
  notes,
  isNoteMode = false,
  onNotesChange,
  onPuzzleComplete,
}) => {
  // Initialize empty 9x9 Sudoku board
  const createEmptyBoard = (): SudokuBoard => {
    return Array(9)
      .fill(null)
      .map(() => Array(9).fill(null));
  };

  const [board, setBoard] = useState<SudokuBoard>(
    initialBoard || createEmptyBoard()
  );

  // Track which cells are from initial puzzle (read-only)
  const [initialCells, setInitialCells] = useState<boolean[][]>(() => {
    const initial = initialBoard || createEmptyBoard();
    return initial.map(row => row.map(cell => cell !== null));
  });

  // Track selected cell for highlighting
  const [selectedCell, setSelectedCell] = useState<{
    row: number;
    col: number;
  } | null>(null);

  // Track if puzzle is solved
  const [isPuzzleComplete, setIsPuzzleComplete] = useState(false);

  // Track the last initial board to detect new puzzles
  const lastInitialBoardRef = useRef<SudokuBoard | null>(null);

  // Update board when initialBoard prop changes (only for new puzzles)
  useEffect(() => {
    if (initialBoard) {
      setBoard(initialBoard);

      // Check if this is a genuinely new puzzle by comparing with last initial board
      const isNewPuzzle =
        !lastInitialBoardRef.current ||
        JSON.stringify(initialBoard) !==
          JSON.stringify(lastInitialBoardRef.current);

      if (isNewPuzzle) {
        setInitialCells(
          initialBoard.map(row => row.map(cell => cell !== null))
        );
        lastInitialBoardRef.current = initialBoard;
        setIsPuzzleComplete(false); // Reset completion state for new puzzle
        setSelectedCell(null); // Reset selected cell for new puzzle
        onCellSelect?.(null); // Notify parent about cell deselection
      }
    }
  }, [initialBoard, onCellSelect]);

  // Check if puzzle is completed whenever board changes
  useEffect(() => {
    const isComplete = isPuzzleSolved(board);
    setIsPuzzleComplete(isComplete);
    onPuzzleComplete?.(isComplete);
  }, [board, onPuzzleComplete]);

  const handleCellClick = (row: number, col: number) => {
    const newSelectedCell = { row, col };
    setSelectedCell(newSelectedCell);
    onCellSelect?.(newSelectedCell);
  };

  const handleKeyDown = (
    row: number,
    col: number,
    event: React.KeyboardEvent<HTMLDivElement>
  ) => {
    const key = event.key;

    // Don't allow editing initial puzzle cells
    if (initialCells[row][col]) {
      // Only allow navigation keys for initial cells
      if (
        key !== 'Tab' &&
        key !== 'ArrowUp' &&
        key !== 'ArrowDown' &&
        key !== 'ArrowLeft' &&
        key !== 'ArrowRight'
      ) {
        event.preventDefault();
      }
      return;
    }

    // Handle number keys 1-9
    if (key >= '1' && key <= '9') {
      event.preventDefault(); // Prevent default input behavior
      const number = parseInt(key);

      if (isNoteMode) {
        // In note mode, clear existing number first, then toggle the note
        if (board[row][col] !== null) {
          const newBoard = [...board];
          newBoard[row][col] = null;
          setBoard(newBoard);
          onBoardChange?.(newBoard);
        }

        if (notes) {
          const newNotes = [...notes];
          const cellNotes = newNotes[row][col] || new Set<number>();
          const updatedCellNotes = new Set(cellNotes);

          if (updatedCellNotes.has(number)) {
            updatedCellNotes.delete(number);
          } else {
            updatedCellNotes.add(number);
          }

          newNotes[row][col] = updatedCellNotes;
          onNotesChange?.(newNotes);
        }
      } else {
        // In normal mode, clear existing notes first, then set the number
        if (notes && notes[row][col] && notes[row][col].size > 0) {
          const newNotes = [...notes];
          newNotes[row][col] = new Set<number>();
          onNotesChange?.(newNotes);
        }

        const newBoard = [...board];
        newBoard[row][col] = number;
        setBoard(newBoard);
        onBoardChange?.(newBoard);
      }
    }
    // Handle backspace or delete to clear cell
    else if (key === 'Backspace' || key === 'Delete') {
      event.preventDefault();

      // Always clear both number and notes when deleting
      const newBoard = [...board];
      newBoard[row][col] = null;
      setBoard(newBoard);
      onBoardChange?.(newBoard);

      if (notes) {
        const newNotes = [...notes];
        newNotes[row][col] = new Set<number>();
        onNotesChange?.(newNotes);
      }
    }
    // Prevent other keys from being entered
    else if (
      key !== 'Tab' &&
      key !== 'ArrowUp' &&
      key !== 'ArrowDown' &&
      key !== 'ArrowLeft' &&
      key !== 'ArrowRight'
    ) {
      event.preventDefault();
    }
  };

  // Handle number pad input from parent (only in normal mode, not note mode)
  useEffect(() => {
    if (
      !numberPadInput ||
      !selectedCell ||
      initialCells[selectedCell.row][selectedCell.col] ||
      isNoteMode
    ) {
      return;
    }

    const newBoard = [...board];

    if ('number' in numberPadInput) {
      newBoard[selectedCell.row][selectedCell.col] = numberPadInput.number;
    } else if ('clear' in numberPadInput) {
      newBoard[selectedCell.row][selectedCell.col] = null;
    }

    setBoard(newBoard);
    onBoardChange?.(newBoard);
  }, [
    numberPadInput,
    selectedCell,
    initialCells,
    board,
    onBoardChange,
    isNoteMode,
  ]);

  const isInSameSubGrid = (row: number, col: number): boolean => {
    if (!selectedCell) return false;
    const selectedSubGridRow = Math.floor(selectedCell.row / 3);
    const selectedSubGridCol = Math.floor(selectedCell.col / 3);
    const currentSubGridRow = Math.floor(row / 3);
    const currentSubGridCol = Math.floor(col / 3);

    return (
      selectedSubGridRow === currentSubGridRow &&
      selectedSubGridCol === currentSubGridCol
    );
  };

  const isSelectedCell = (row: number, col: number): boolean => {
    if (!selectedCell) return false;
    return selectedCell.row === row && selectedCell.col === col;
  };

  const hasSameNumber = (row: number, col: number): boolean => {
    if (!selectedCell) return false;
    const selectedCellValue = board[selectedCell.row][selectedCell.col];
    const currentCellValue = board[row][col];
    return (
      selectedCellValue !== null &&
      currentCellValue !== null &&
      selectedCellValue === currentCellValue &&
      !isSelectedCell(row, col)
    );
  };

  const getCellBackgroundClass = (row: number, col: number): string => {
    if (isSelectedCell(row, col)) {
      return 'bg-blue-300'; // Selected cell
    }
    if (hasSameNumber(row, col)) {
      return 'bg-yellow-200'; // Same number highlight
    }
    if (
      selectedCell &&
      (selectedCell.row === row || selectedCell.col === col)
    ) {
      return 'bg-blue-100'; // Row/Column highlight
    }
    if (isInSameSubGrid(row, col) && selectedCell) {
      return 'bg-blue-50'; // Sub-grid highlight
    }
    if (initialCells[row][col]) {
      return 'bg-gray-200'; // Initial puzzle numbers
    }
    // User input cells
    const cell = board[row][col];
    return `focus:bg-blue-50 ${cell ? 'bg-gray-50' : 'bg-white'}`;
  };

  const getCellTextClass = (row: number, col: number): string => {
    const cell = board[row][col];
    const isHighlighted =
      selectedCell &&
      (selectedCell.row === row ||
        selectedCell.col === col ||
        isInSameSubGrid(row, col));

    if (initialCells[row][col]) {
      // Initial puzzle numbers - special styling for same number
      if (hasSameNumber(row, col)) {
        return 'font-bold text-yellow-800';
      }
      // Initial puzzle numbers - always dark regardless of highlight
      return 'font-bold text-gray-900';
    }

    // User input cells
    if (hasSameNumber(row, col)) {
      // Same number highlight for user input
      return 'font-bold text-yellow-800';
    }
    if (isHighlighted) {
      // When highlighted, use darker blue for better contrast
      return cell ? 'text-blue-800' : 'text-blue-700';
    } else {
      // Normal state - different colors for filled vs empty cells
      return cell ? 'text-blue-600' : 'text-gray-500';
    }
  };

  const getCellCursorClass = (row: number, col: number): string => {
    if (initialCells[row][col]) {
      // Non-editable cells - default cursor
      return 'cursor-default';
    }
    // Editable cells - pointer cursor (hand symbol)
    return 'cursor-pointer';
  };

  const getCellBorderClass = (row: number, col: number): string => {
    let borderClass = 'border-gray-400';

    // Thick borders for 3x3 sub-grids
    if (row % 3 === 0 && row !== 0)
      borderClass += ' border-t-2 border-t-gray-800';
    if (col % 3 === 0 && col !== 0)
      borderClass += ' border-l-2 border-l-gray-800';
    if (row === 8) borderClass += ' border-b-2 border-b-gray-800';
    if (col === 8) borderClass += ' border-r-2 border-r-gray-800';
    if (row === 0) borderClass += ' border-t-2 border-t-gray-800';
    if (col === 0) borderClass += ' border-l-2 border-l-gray-800';

    return borderClass;
  };

  return (
    <div className="flex w-full items-center justify-center">
      <div className="relative aspect-square w-full">
        <div className="grid h-full w-full grid-cols-9 gap-0 rounded-lg bg-white p-2 shadow-xl sm:p-4">
          {board.map((row, rowIndex) =>
            row.map((_, colIndex) => {
              const cellValue = board[rowIndex][colIndex];
              const cellNotes = notes?.[rowIndex]?.[colIndex];
              const hasNotes = cellNotes && cellNotes.size > 0;

              return (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  onClick={() => handleCellClick(rowIndex, colIndex)}
                  onKeyDown={e => handleKeyDown(rowIndex, colIndex, e)}
                  tabIndex={0}
                  className={`aspect-square border text-center text-sm font-semibold outline-none focus:outline-none sm:text-lg ${getCellBorderClass(rowIndex, colIndex)} ${getCellBackgroundClass(rowIndex, colIndex)} ${getCellTextClass(rowIndex, colIndex)} ${getCellCursorClass(rowIndex, colIndex)} ${hasNotes && cellValue === null ? 'p-0.5' : 'flex items-center justify-center'}`}
                >
                  {cellValue !== null ? (
                    cellValue
                  ) : hasNotes ? (
                    <div className="grid h-full w-full grid-cols-3 gap-0 text-xs">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
                        <div
                          key={num}
                          className="flex items-center justify-center text-[0.6rem] leading-none text-gray-600 sm:text-xs"
                        >
                          {cellNotes.has(num) ? num : ''}
                        </div>
                      ))}
                    </div>
                  ) : (
                    ''
                  )}
                </div>
              );
            })
          )}
        </div>
        <WinOverlay isVisible={isPuzzleComplete} />
      </div>
    </div>
  );
};

export default SudokuGrid;
