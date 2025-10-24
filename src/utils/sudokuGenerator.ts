export type SudokuBoard = (number | null)[][];
export type Difficulty = 'veryeasy' | 'easy' | 'normal' | 'hard';

// Helper function to shuffle an array
const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Check if a number is valid in a specific position
const isValidMove = (
  board: SudokuBoard,
  row: number,
  col: number,
  num: number
): boolean => {
  // Check row
  for (let i = 0; i < 9; i++) {
    if (board[row][i] === num) return false;
  }

  // Check column
  for (let i = 0; i < 9; i++) {
    if (board[i][col] === num) return false;
  }

  // Check 3x3 sub-grid
  const subGridRow = Math.floor(row / 3) * 3;
  const subGridCol = Math.floor(col / 3) * 3;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[subGridRow + i][subGridCol + j] === num) return false;
    }
  }

  return true;
};

// Generate a complete valid Sudoku board (simplified)
const generateCompleteSudoku = (): SudokuBoard => {
  // Start with a valid base pattern
  const baseBoard: SudokuBoard = [
    [5, 3, 4, 6, 7, 8, 9, 1, 2],
    [6, 7, 2, 1, 9, 5, 3, 4, 8],
    [1, 9, 8, 3, 4, 2, 5, 6, 7],
    [8, 5, 9, 7, 6, 1, 4, 2, 3],
    [4, 2, 6, 8, 5, 3, 7, 9, 1],
    [7, 1, 3, 9, 2, 4, 8, 5, 6],
    [9, 6, 1, 5, 3, 7, 2, 8, 4],
    [2, 8, 7, 4, 1, 9, 6, 3, 5],
    [3, 4, 5, 2, 8, 6, 1, 7, 9],
  ];

  // Apply random transformations to create variation
  const board = baseBoard.map(row => [...row]);

  // Random number swapping to create variation
  const swapNumbers = () => {
    const availableNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    const shuffled = shuffleArray(availableNumbers);
    const num1 = shuffled[0];
    const num2 = shuffled[1];

    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        if (board[i][j] === num1) board[i][j] = num2;
        else if (board[i][j] === num2) board[i][j] = num1;
      }
    }
  };

  // Random row swapping within same 3x3 block group
  const swapRows = () => {
    const blockGroup = Math.floor(Math.random() * 3); // 0, 1, or 2
    const row1 = blockGroup * 3 + Math.floor(Math.random() * 3);
    const row2 = blockGroup * 3 + Math.floor(Math.random() * 3);

    if (row1 !== row2) {
      [board[row1], board[row2]] = [board[row2], board[row1]];
    }
  };

  // Random column swapping within same 3x3 block group
  const swapColumns = () => {
    const blockGroup = Math.floor(Math.random() * 3); // 0, 1, or 2
    const col1 = blockGroup * 3 + Math.floor(Math.random() * 3);
    const col2 = blockGroup * 3 + Math.floor(Math.random() * 3);

    if (col1 !== col2) {
      for (let i = 0; i < 9; i++) {
        [board[i][col1], board[i][col2]] = [board[i][col2], board[i][col1]];
      }
    }
  };

  // Apply multiple random transformations
  for (let i = 0; i < 3; i++) {
    swapNumbers();
    swapRows();
    swapColumns();
  }

  return board;
};

// Remove numbers from the board based on difficulty (simplified version)
const removeNumbers = (
  board: SudokuBoard,
  difficulty: Difficulty
): SudokuBoard => {
  const puzzle = board.map(row => [...row]);

  // Number of cells to remove based on difficulty
  const cellsToRemove = {
    veryeasy: 20, // Remove 25 numbers (56 remaining)
    easy: 35, // Remove 35 numbers (46 remaining)
    normal: 45, // Remove 45 numbers (36 remaining)
    hard: 55, // Remove 55 numbers (26 remaining)
  };

  const toRemove = cellsToRemove[difficulty];

  // Create array of all positions
  const positions: [number, number][] = [];
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      positions.push([row, col]);
    }
  }

  // Shuffle positions randomly
  const shuffledPositions = shuffleArray(positions);

  // Remove numbers from random positions
  for (let i = 0; i < toRemove && i < shuffledPositions.length; i++) {
    const [row, col] = shuffledPositions[i];
    puzzle[row][col] = null;
  }

  return puzzle;
};

// Main function to generate Sudoku puzzle
export const generateSudoku = (
  difficulty: Difficulty = 'normal'
): SudokuBoard => {
  const completeSudoku = generateCompleteSudoku();
  const puzzle = removeNumbers(completeSudoku, difficulty);

  // Debug logging
  console.log(
    `Generated ${difficulty} puzzle with`,
    puzzle.flat().filter(cell => cell !== null).length,
    'filled cells'
  );

  return puzzle;
};

// Validate if the current board state is valid
export const validateSudoku = (board: SudokuBoard): boolean => {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const num = board[row][col];
      if (num !== null) {
        // Temporarily remove the number to check if it's valid in this position
        board[row][col] = null;
        const isValid = isValidMove(board, row, col, num);
        board[row][col] = num;

        if (!isValid) return false;
      }
    }
  }
  return true;
};

// Check if the Sudoku is completely solved
export const isSudokuComplete = (board: SudokuBoard): boolean => {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === null) return false;
    }
  }
  return validateSudoku(board);
};

// Get hint - find a random empty cell and provide a valid number
export const getHint = (
  board: SudokuBoard
): { row: number; col: number; value: number } | null => {
  const emptyCells: { row: number; col: number }[] = [];

  // Find all empty cells
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === null) {
        emptyCells.push({ row, col });
      }
    }
  }

  if (emptyCells.length === 0) return null;

  // Pick a random empty cell
  const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];

  // Find a valid value for this cell (simplified - just find first valid number)
  for (let num = 1; num <= 9; num++) {
    if (isValidMove(board, randomCell.row, randomCell.col, num)) {
      return {
        row: randomCell.row,
        col: randomCell.col,
        value: num,
      };
    }
  }

  return null;
};

// Check if the puzzle is solved
export const isPuzzleSolved = (board: SudokuBoard): boolean => {
  // Check if all cells are filled
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === null) {
        return false;
      }
    }
  }

  // Check if all numbers are valid
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const num = board[row][col];
      if (num !== null) {
        // Temporarily clear the cell to check validity
        const tempBoard = board.map(r => [...r]);
        tempBoard[row][col] = null;
        if (!isValidMove(tempBoard, row, col, num)) {
          return false;
        }
      }
    }
  }

  return true;
};
