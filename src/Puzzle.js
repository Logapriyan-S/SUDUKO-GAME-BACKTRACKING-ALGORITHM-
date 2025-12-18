import React from "react";
import "./App.css";

const Puzzle = ({ board, setBoard, initialBoard, solution, checkMode }) => {
  const handleChange = (row, col, value) => {
    if (initialBoard[row][col] !== 0) return;
    if (!/^[1-9]?$/.test(value)) return;
    setBoard((prev) => {
      const newBoard = prev.map((r) => [...r]);
      newBoard[row][col] = value === "" ? 0 : parseInt(value, 10);
      return newBoard;
    });
  };

  const getCellClass = (row, col, value) => {
    if (initialBoard[row][col] !== 0) return "fixed";
    if (value === 0) return "";
    if (!checkMode) return "";
    return value === solution[row][col] ? "correct" : "wrong";
  };

  return (
    <div className="board">
      {Array.isArray(board) && board.map((row, rIdx) => (
        <React.Fragment key={rIdx}>
          {Array.isArray(row) && row.map((cell, cIdx) => (
            <input
              key={`${rIdx}-${cIdx}`}
              type="text"
              maxLength={1}
              value={cell === 0 ? "" : cell}
              onChange={(e) => handleChange(rIdx, cIdx, e.target.value)}
              readOnly={initialBoard[rIdx][cIdx] !== 0}
              className={`sudoku-cell ${getCellClass(rIdx, cIdx, cell)}`}
            />
          ))}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Puzzle;