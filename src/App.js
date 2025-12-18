import React, { useState, useEffect } from "react";
import "./App.css";
import Puzzle from "./Puzzle";

// All puzzles in a single array
const allPuzzles = [
  // Easy Puzzles
  [[5,3,0,0,7,0,0,0,0],[6,0,0,1,9,5,0,0,0],[0,9,8,0,0,0,0,6,0],[8,0,0,0,6,0,0,0,3],[4,0,0,8,0,3,0,0,1],[7,0,0,0,2,0,0,0,6],[0,6,0,0,0,0,2,8,0],[0,0,0,4,1,9,0,0,5],[0,0,0,0,8,0,0,7,9]],
  // Medium Puzzles
  [[0,0,0,0,0,0,0,1,2],[0,0,0,0,3,5,0,0,0],[0,0,6,0,1,9,0,8,0],[0,1,0,0,0,0,0,0,0],[0,0,8,5,0,0,0,0,0],[3,4,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]],
  // Hard Puzzles
  [[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]]
];

// Sudoku solver function
function solveSudoku(board) {
  const findEmpty = () => {
    for (let i = 0; i < 9; i++)
      for (let j = 0; j < 9; j++)
        if (board[i][j] === 0) return [i, j];
    return null;
  };

  const isValid = (num, pos) => {
    const [row, col] = pos;
    if (board[row].includes(num)) return false;
    for (let i = 0; i < 9; i++) if (board[i][col] === num) return false;
    const boxRow = Math.floor(row / 3) * 3;
    const boxCol = Math.floor(col / 3) * 3;
    for (let i = boxRow; i < boxRow + 3; i++)
      for (let j = boxCol; j < boxCol + 3; j++)
        if (board[i][j] === num) return false;
    return true;
  };

  const solve = () => {
    const empty = findEmpty();
    if (!empty) return true;
    const [row, col] = empty;
    for (let num = 1; num <= 9; num++) {
      if (isValid(num, [row, col])) {
        board[row][col] = num;
        if (solve()) return true;
        board[row][col] = 0;
      }
    }
    return false;
  };
  solve();
  return board;
}

const buildZeroBoard = () =>
  Array.from({ length: 9 }, () => Array.from({ length: 9 }, () => 0));

function App() {
  const [board, setBoard] = useState(buildZeroBoard());
  const [initialBoard, setInitialBoard] = useState(buildZeroBoard());
  const [solution, setSolution] = useState(buildZeroBoard());
  const [checkMode, setCheckMode] = useState(false);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(0);

  const startNewGame = () => {
    const randomPuzzle = allPuzzles[Math.floor(Math.random() * allPuzzles.length)];
    const puzzleCopy = randomPuzzle.map((r) => [...r]);
    const solvedBoard = solveSudoku(puzzleCopy);

    setInitialBoard(randomPuzzle.map((r) => [...r]));
    setBoard(randomPuzzle.map((r) => [...r]));
    setSolution(solvedBoard);
    setTimer(0);
    setScore(0);
    setCheckMode(false);
  };

  const restartGame = () => {
    setBoard(initialBoard.map((r) => [...r]));
    setTimer(0);
    setScore(0);
    setCheckMode(false);
  };

  const giveHint = () => {
    if (!solution || solution.length !== 9) return;
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        if (board[i][j] === 0) {
          setBoard((prev) => {
            const newBoard = prev.map((row) => [...row]);
            newBoard[i][j] = solution[i][j];
            return newBoard;
          });
          setScore((s) => s - 5);
          return;
        }
      }
    }
  };

  const checkSolution = () => {
    let isCorrect = true;
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        if (board[i][j] !== solution[i][j]) {
          isCorrect = false;
          break;
        }
      }
      if (!isCorrect) break;
    }
    
    setCheckMode(true);

    if (isCorrect) {
      alert("Congratulations! You solved the puzzle correctly!");
      setScore((s) => s + 100);
    } else {
      alert("Keep trying! There are some wrong answers.");
    }
  };

  const solveWithAnimation = () => {
    if (!solution || solution.length !== 9) return;
    let delay = 0;
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        if (initialBoard[i][j] === 0) {
          delay += 100;
          setTimeout(() => {
            setBoard((prev) => {
              const newBoard = prev.map((row) => [...row]);
              newBoard[i][j] = solution[i][j];
              return newBoard;
            });
          }, delay);
        }
      }
    }
  };

  useEffect(() => {
    const interval = setInterval(() => setTimer((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="game-container">
      <div className="title">Sudoku (Backtracking Algorithm)</div>
      <div className="sidebar">
        <button onClick={startNewGame}>New Game</button>
        <button onClick={restartGame}>Restart</button>
        <button onClick={giveHint}>Hint</button>
        <button
          onClick={checkSolution}
          disabled={board.flat().includes(0)}
        >
          Check
        </button>
        <button onClick={solveWithAnimation}>Solve</button>
        
        <div className="score">⭐ Score: {score}</div>
        <div className="timer">⏱ {timer}s</div>
      </div>
      <div className="board-container">
        <Puzzle
          board={board}
          setBoard={setBoard}
          initialBoard={initialBoard}
          solution={solution}
          checkMode={checkMode}
        />
      </div>
    </div>
  );
}
export default App;