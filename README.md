# 🎯 Sudoku Game - React TypeScript

A modern, fully-featured Sudoku game built with React, TypeScript, and Vite. Experience the classic puzzle game with a clean, responsive interface and advanced features like pencil marking and smart highlighting.

## 🌟 Live Demo

🚀 **[Play Now](https://sudoku-faisaldrahman00.netlify.app/)** - Try the game online!

## ✨ Features

### 🎮 Game Mechanics

- **4 Difficulty Levels**: Very Easy, Easy, Normal, and Hard
- **Smart Sudoku Generator**: Creates valid, solvable puzzles for each difficulty
- **Real-time Validation**: Instant feedback on invalid moves
- **Win Detection**: Automatic puzzle completion detection with celebration overlay

### 🎨 User Interface

- **Responsive Design**: Perfect for desktop, tablet, and mobile devices
- **Modern UI**: Clean, intuitive interface with Tailwind CSS
- **Smart Highlighting**:
  - Row, column, and 3x3 box highlighting for selected cells
  - Same number highlighting across the entire grid
  - Visual feedback for better gameplay experience

### 📝 Advanced Tools

- **Pencil Marking Mode**: Add small notes (1-9) in cells for solving strategies
- **Dual Input Methods**: Click number pad or use keyboard input
- **Game Controls**: Delete, restart, and note toggle with intuitive icons
- **State Management**: Automatic save of progress and notes

### 🎯 Smart Features

- **Conflict Prevention**: Visual indicators for number conflicts
- **Progressive Enhancement**: Works on all screen sizes
- **Keyboard Support**: Full keyboard navigation and input
- **Accessibility**: ARIA labels and proper focus management

## 🛠️ Technology Stack

- **⚛️ React 19** - Latest React with modern hooks and features
- **🔷 TypeScript** - Full type safety for better development experience
- **⚡ Vite** - Lightning-fast build tool with HMR
- **🎨 Tailwind CSS** - Utility-first CSS framework for rapid styling
- **🎯 Lucide React** - Beautiful, customizable icons
- **📱 Responsive Design** - Mobile-first approach with breakpoint optimization

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd React-Sudoku
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🎮 How to Play

1. **Select Difficulty**: Choose from Very Easy, Easy, Normal, or Hard
2. **Select a Cell**: Click any empty cell to start playing
3. **Input Numbers**: Use the number pad or keyboard (1-9)
4. **Use Notes**: Toggle pencil mode to add small notes in cells
5. **Smart Hints**: Click cells with numbers to highlight all same numbers
6. **Win**: Complete the puzzle to see the victory celebration!

## 🎯 Game Rules

- Fill each row, column, and 3x3 box with numbers 1-9
- Each number must appear exactly once in each row, column, and box
- Use logical deduction and elimination strategies
- No guessing required - each puzzle has a unique solution

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── DifficultySelector.tsx
│   ├── GameControls.tsx
│   ├── NumberPad.tsx
│   ├── SudokuGrid.tsx
│   └── WinOverlay.tsx
├── utils/              # Utility functions
│   └── sudokuGenerator.ts
├── App.tsx             # Main application
└── main.tsx           # Entry point
```

## 🔧 Development

This project uses:

- **ESLint** - Code linting and formatting
- **Prettier** - Code formatting
- **TypeScript** - Static type checking
- **Vite** - Development server and build tool

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```
