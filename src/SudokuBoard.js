import React from "react";

function SudokuBoard({ board, onChange, initialBoard }) {
  // function to check if current value is valid
  const isValid = (board, row, col, value) => {
    if (value === "") return true;

    for (let x = 0; x < 9; x++) {
      if (x !== col && board[row][x] === value) return false;
      if (x !== row && board[x][col] === value) return false;
    }

    const startRow = row - (row % 3);
    const startCol = col - (col % 3);

    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (
          (startRow + i !== row || startCol + j !== col) &&
          board[startRow + i][startCol + j] === value
        ) {
          return false;
        }
      }
    }
    return true;
  };

  return (
    <div className="sudoku-board">
      {board.map((row, rowIndex) => (
        <div key={rowIndex} className="row">
          {row.map((cell, colIndex) => {
            let className = "cell";
            if (rowIndex % 3 === 2 && rowIndex !== 8) className += " border-bottom";
            if (colIndex % 3 === 2 && colIndex !== 8) className += " border-right";
            if (initialBoard[rowIndex][colIndex] !== 0) className += " fixed";

            const isWrong = cell !== "" && !isValid(board, rowIndex, colIndex, cell);
            if (isWrong) className += " wrong";

            return (
              <input
                key={colIndex}
                type="text"
                maxLength="1"
                value={cell}
                disabled={initialBoard[rowIndex][colIndex] !== 0}
                onChange={(e) => onChange(rowIndex, colIndex, e.target.value)}
                className={className}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default SudokuBoard;
