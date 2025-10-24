import { useState } from 'react';

import DifficultySelector from './components/DifficultySelector';
import GameControls from './components/GameControls';
import NumberPad from './components/NumberPad';
import SudokuGrid from './components/SudokuGrid';
import {
  type Difficulty,
  generateSudoku,
  type SudokuBoard,
} from './utils/sudokuGenerator';

function App() {
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const [currentBoard, setCurrentBoard] = useState<SudokuBoard>(() =>
    generateSudoku(difficulty)
  );
  const [selectedCell, setSelectedCell] = useState<{
    row: number;
    col: number;
  } | null>(null);
  const [numberPadInput, setNumberPadInput] = useState<
    { number: number } | { clear: true } | null
  >(null);
  const [isNoteMode, setIsNoteMode] = useState(false);
  const [isPuzzleComplete, setIsPuzzleComplete] = useState(false);
  // Notes structure: notes[row][col] = Set of numbers (1-9)
  const [notes, setNotes] = useState<Set<number>[][]>(() =>
    Array(9)
      .fill(null)
      .map(() =>
        Array(9)
          .fill(null)
          .map(() => new Set<number>())
      )
  );

  const handleNewGame = (newDifficulty: Difficulty) => {
    setDifficulty(newDifficulty);
    setCurrentBoard(generateSudoku(newDifficulty));
    setSelectedCell(null); // Reset selected cell
    setIsPuzzleComplete(false); // Reset completion state
    // Clear all notes
    setNotes(
      Array(9)
        .fill(null)
        .map(() =>
          Array(9)
            .fill(null)
            .map(() => new Set<number>())
        )
    );
  };

  const handleCellSelect = (cell: { row: number; col: number } | null) => {
    setSelectedCell(cell);
  };

  const handleBoardChange = (newBoard: SudokuBoard) => {
    setCurrentBoard(newBoard);
  };

  const handleNumberPadSelect = (number: number) => {
    if (!selectedCell) return;
    const { row, col } = selectedCell;

    if (isNoteMode) {
      // Handle note mode - clear existing number first, then toggle note
      if (currentBoard[row][col] !== null) {
        const newBoard = [...currentBoard];
        newBoard[row][col] = null;
        setCurrentBoard(newBoard);
      }

      const newNotes = [...notes];
      const cellNotes = new Set(newNotes[row][col]);

      if (cellNotes.has(number)) {
        cellNotes.delete(number);
      } else {
        cellNotes.add(number);
      }

      newNotes[row][col] = cellNotes;
      setNotes(newNotes);
    } else {
      // Handle normal mode - clear existing notes first, then set number
      if (notes[row][col] && notes[row][col].size > 0) {
        const newNotes = [...notes];
        newNotes[row][col] = new Set<number>();
        setNotes(newNotes);
      }

      setNumberPadInput({ number });
      // Reset after a short delay to allow component to process
      setTimeout(() => setNumberPadInput(null), 100);
    }
  };

  const handleDeleteSelected = () => {
    if (!selectedCell) return;
    const { row, col } = selectedCell;

    // Always clear both number and notes when deleting
    const newBoard = [...currentBoard];
    newBoard[row][col] = null;
    setCurrentBoard(newBoard);

    const newNotes = [...notes];
    newNotes[row][col] = new Set<number>();
    setNotes(newNotes);
  };

  const handleRestartSameDifficulty = () => {
    setCurrentBoard(generateSudoku(difficulty));
    setSelectedCell(null);
    setIsPuzzleComplete(false); // Reset completion state
    // Clear all notes
    setNotes(
      Array(9)
        .fill(null)
        .map(() =>
          Array(9)
            .fill(null)
            .map(() => new Set<number>())
        )
    );
  };

  const handleNoteToggle = () => {
    setIsNoteMode(!isNoteMode);
  };

  const handlePuzzleComplete = (isComplete: boolean) => {
    setIsPuzzleComplete(isComplete);
  };

  return (
    <div
      className="flex flex-col p-2 sm:p-4"
      style={{
        width: 'min(100vw, 56.25vh)', // Ambil yang terkecil antara lebar penuh atau constraint aspect ratio
        height: '100vh', // Selalu gunakan tinggi penuh viewport
        margin: '0 auto',
        overflow: 'hidden', // Pastikan tidak ada scroll
      }}
    >
      {/* Main game area */}
      <div className="flex flex-1 flex-col items-center justify-center gap-3 sm:gap-4 md:gap-6">
        {/* Difficulty Selector */}
        <DifficultySelector
          currentDifficulty={difficulty}
          onDifficultyChange={handleNewGame}
        />

        <div className="flex w-full shrink-0 justify-center">
          <SudokuGrid
            initialBoard={currentBoard}
            onCellSelect={handleCellSelect}
            onBoardChange={handleBoardChange}
            numberPadInput={numberPadInput}
            notes={notes}
            isNoteMode={isNoteMode}
            onNotesChange={setNotes}
            onPuzzleComplete={handlePuzzleComplete}
          />
        </div>

        <div className="flex w-full shrink-0 flex-col items-center gap-3 sm:gap-4">
          <GameControls
            onDelete={handleDeleteSelected}
            onRestart={handleRestartSameDifficulty}
            onNoteToggle={handleNoteToggle}
            isNoteMode={isNoteMode}
            disabled={!selectedCell || isPuzzleComplete}
          />

          <NumberPad
            onNumberSelect={handleNumberPadSelect}
            selectedCell={selectedCell}
            disabled={isPuzzleComplete}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
