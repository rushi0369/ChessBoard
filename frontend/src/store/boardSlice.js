import { createSlice } from "@reduxjs/toolkit";

const BOARD_SIZE = 8;

function createInitialBoard() {
  const squares = [];
  let idCounter = 0;
  for (let rowIndex = 0; rowIndex < BOARD_SIZE; rowIndex += 1) {
    const row = [];
    for (let colIndex = 0; colIndex < BOARD_SIZE; colIndex += 1) {
      const isWhite = (rowIndex + colIndex) % 2 === 0;
      const defaultColor = isWhite ? "white" : "black";
      row.push({
        id: String(idCounter++),
        defaultColor,
        currentColor: defaultColor,
      });
    }
    squares.push(row);
  }
  return squares;
}

const initialState = {
  squares: createInitialBoard(),
};

const boardSlice = createSlice({
  name: "board",
  initialState,
  reducers: {
    squareClicked(state, action) {
      const squareId = action.payload;
      for (let rowIndex = 0; rowIndex < state.squares.length; rowIndex += 1) {
        const row = state.squares[rowIndex];
        for (let colIndex = 0; colIndex < row.length; colIndex += 1) {
          const square = row[colIndex];
          if (square.id === squareId) {
            square.currentColor =
              square.defaultColor === "white" ? "yellow" : "red";
            return;
          }
        }
      }
    },
    resetBoard(state) {
      state.squares = createInitialBoard();
    },
  },
});

export const { squareClicked, resetBoard } = boardSlice.actions;
export default boardSlice.reducer;
