import { useReducer } from "react";
import {
  addNumToBoard,
  createInitialArray,
  hasFnishedGame,
  moveAndMerge,
  updateStorageBestScore,
} from "../helper";
const storegeScor = JSON.parse(localStorage.getItem("bestScore"));
const initialState = {
  boardNumbers: createInitialArray(16),
  score: 0,
  bestScore: {
    best33: storegeScor?.best33 || 0,
    best43: storegeScor?.best43 || 0,
    best44: storegeScor?.best44 || 0,
    best54: storegeScor?.best54 || 0,
    best55: storegeScor?.best55 || 0,
    best66: storegeScor?.best66 || 0,
    best77: storegeScor?.best77 || 0,
    best88: storegeScor?.best88 || 0,
    best99: storegeScor?.best99 || 0,
    best1010: storegeScor?.best1010 || 0,
  },
  hasFinish: false,
  boardSize: { row: 4, col: 4 },
};

function reducer(state, action) {
  switch (action.type) {
    case "move-right": {
      const copy = state.boardNumbers.slice();
      let updatedBoard = moveAndMerge(
        copy,
        "right",
        state.boardSize.col,
        state.boardSize.row,
      );
      // updatedBoard = merge(updatedBoard, "right", state.boardSize.col);
      // updatedBoard = mergeRight(updatedBoard, state.boardSize.col);

      // updatedBoard = moveRight(
      //   state.boardNumbers,
      //   state.boardSize.col,
      //   state.boardSize.row,
      //   updatedBoard,
      // );

      const myScore = updatedBoard.reduce(
        (initial, cur) => (cur > initial ? cur : initial),
        0,
      );
      const nameboard = `best${state.boardSize.row}${state.boardSize.col}`;
      const newbestScore = updateStorageBestScore(
        myScore,
        state.bestScore,
        state.boardSize.row,
        state.boardSize.col,
      );
      return {
        ...state,
        boardNumbers: updatedBoard,
        score: myScore,
        bestScore: { ...state.bestScore, [nameboard]: newbestScore },
        // hasFinish: hasFnishedGame(updatedBoard, state.boardSize.col),
      };
    }

    case "move-left": {
      const copy = state.boardNumbers.slice();
      let updatedBoard = moveAndMerge(
        copy,
        "left",
        state.boardSize.col,
        state.boardSize.row,
      );

      const myScore = updatedBoard.reduce(
        (initial, cur) => (cur > initial ? cur : initial),
        0,
      );
      const nameboard = `best${state.boardSize.row}${state.boardSize.col}`;
      const newbestScore = updateStorageBestScore(
        myScore,
        state.bestScore,
        state.boardSize.row,
        state.boardSize.col,
      );
      return {
        ...state,
        boardNumbers: updatedBoard,
        score: myScore,
        bestScore: { ...state.bestScore, [nameboard]: newbestScore },
        // hasFinish: hasFnishedGame(updatedBoard, state.boardSize.col),
      };
    }
    case "move-up": {
      const copy = state.boardNumbers.slice();
      let updatedBoard = moveAndMerge(
        copy,
        "up",
        state.boardSize.col,
        state.boardSize.row,
      );

      const myScore = updatedBoard.reduce(
        (initial, cur) => (cur > initial ? cur : initial),
        0,
      );
      const nameboard = `best${state.boardSize.row}${state.boardSize.col}`;
      const newbestScore = updateStorageBestScore(
        myScore,
        state.bestScore,
        state.boardSize.row,
        state.boardSize.col,
      );
      return {
        ...state,
        boardNumbers: updatedBoard,
        score: myScore,
        bestScore: { ...state.bestScore, [nameboard]: newbestScore },
        // hasFinish: hasFnishedGame(updatedBoard, state.boardSize.col),
      };
    }

    case "move-down": {
      const copy = state.boardNumbers.slice();
      let updatedBoard = moveAndMerge(
        copy,
        "down",
        state.boardSize.col,
        state.boardSize.row,
      );
      const myScore = updatedBoard.reduce(
        (initial, cur) => (cur > initial ? cur : initial),
        0,
      );
      const nameboard = `best${state.boardSize.row}${state.boardSize.col}`;
      const newbestScore = updateStorageBestScore(
        myScore,
        state.bestScore,
        state.boardSize.row,
        state.boardSize.col,
      );
      return {
        ...state,
        boardNumbers: updatedBoard,
        score: myScore,
        bestScore: { ...state.bestScore, [nameboard]: newbestScore },
        // hasFinish: hasFnishedGame(updatedBoard, state.boardSize.col),
      };
    }

    case "add-new-number": {
      const hasMatch =
        action.payload.filter((el, i) => el === state.boardNumbers[i])
          .length === state.boardNumbers.length
          ? true
          : false;

      if (hasMatch)
        return {
          ...state,
        };
      let updatedBoard2 = addNumToBoard(state.boardNumbers);
      return {
        ...state,
        boardNumbers: updatedBoard2,
        hasFinish: hasFnishedGame(updatedBoard2, state.boardSize.col),
      };
    }
    case "new-game": {
      return {
        ...state,
        boardNumbers: createInitialArray(
          state.boardSize.col * state.boardSize.row,
        ),
        score: 0,
      };
    }
    case "board-size": {
      const newRow = Number(action.payload.split("*")[0]);
      const newCol = Number(action.payload.split("*")[1]);

      return {
        ...state,
        boardSize: { row: newRow, col: newCol },
        boardNumbers: createInitialArray(newCol * newRow),
        score: 0,
      };
    }
  }
}

export default function useGameState() {
  const [state, dispatch] = useReducer(reducer, initialState);
  return { state, dispatch };
}
