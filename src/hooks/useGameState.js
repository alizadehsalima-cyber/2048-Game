import { useReducer } from "react";
import {
  addNumToBoard,
  createInitialArray,
  hasFnishedGame,
  mergeBottom,
  mergeLeft,
  mergeRight,
  mergeTop,
  moveBottom,
  moveLeft,
  moveRight,
  moveTop,
} from "../helper";

const initialState = {
  boardNumbers: createInitialArray(16),
  score: 0,
  bestScore: Number(localStorage.getItem("bestScore")) || 0,
  hasFinish: false,
  boardSize: { row: 4, col: 4 },
};

function reducer(state, action) {
  switch (action.type) {
    case "move-right": {
      let updatedBoard = moveRight(
        state.boardNumbers,
        state.boardSize.col,
        state.boardSize.row,
      );

      updatedBoard = mergeRight(updatedBoard, state.boardSize.col);

      updatedBoard = moveRight(
        state.boardNumbers,
        state.boardSize.col,
        state.boardSize.row,
        updatedBoard,
      );
      const myScore = updatedBoard.reduce(
        (initial, cur) => (cur > initial ? cur : initial),
        0,
      );
      return {
        ...state,
        boardNumbers: updatedBoard,
        score: myScore,
        bestScore: myScore > state.bestScore ? myScore : state.bestScore,
        hasFinish: hasFnishedGame(updatedBoard, state.boardSize.col),
      };
    }

    case "move-left": {
      let updatedBoard = moveLeft(
        state.boardNumbers,
        state.boardSize.col,
        state.boardSize.row,
      );
      updatedBoard = mergeLeft(
        updatedBoard,
        state.boardSize.col,
        state.boardSize.row,
      );
      updatedBoard = moveLeft(
        state.boardNumbers,
        state.boardSize.col,
        state.boardSize.row,
        updatedBoard,
      );
      const myScore = updatedBoard.reduce(
        (initial, cur) => (cur > initial ? cur : initial),
        0,
      );
      return {
        ...state,
        boardNumbers: updatedBoard,
        score: myScore,
        bestScore: myScore > state.bestScore ? myScore : state.bestScore,
        hasFinish: hasFnishedGame(updatedBoard, state.boardSize.col),
      };
    }
    case "move-up": {
      let updatedBoard = moveTop(state.boardNumbers, state.boardSize.col);
      updatedBoard = mergeTop(updatedBoard, state.boardSize.col);
      updatedBoard = moveTop(
        state.boardNumbers,
        state.boardSize.col,
        updatedBoard,
      );
      const myScore = updatedBoard.reduce(
        (initial, cur) => (cur > initial ? cur : initial),
        0,
      );
      return {
        ...state,
        boardNumbers: updatedBoard,
        score: myScore,
        bestScore: myScore > state.bestScore ? myScore : state.bestScore,
        hasFinish: hasFnishedGame(updatedBoard, state.boardSize.col),
      };
    }

    case "move-down": {
      let updatedBoard = moveBottom(state.boardNumbers, state.boardSize.col);
      updatedBoard = mergeBottom(updatedBoard, state.boardSize.col);
      updatedBoard = moveBottom(
        state.boardNumbers,
        state.boardSize.col,
        updatedBoard,
      );
      const myScore = updatedBoard.reduce(
        (initial, cur) => (cur > initial ? cur : initial),
        0,
      );
      return {
        ...state,
        boardNumbers: updatedBoard,
        score: myScore,
        bestScore: myScore > state.bestScore ? myScore : state.bestScore,
        hasFinish: hasFnishedGame(updatedBoard, state.boardSize.col),
      };
    }

    case "add-new-number": {
      let updatedBoard2 = addNumToBoard(state.boardNumbers);
      return { ...state, boardNumbers: updatedBoard2 };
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
