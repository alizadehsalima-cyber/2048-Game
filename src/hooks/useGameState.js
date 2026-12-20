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
  boardNumbers: createInitialArray(),
  score: 0,
  bestScore: 0,
  hasFinish: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "move-left": {
      let updatedBoard = moveLeft(state.boardNumbers);
      updatedBoard = mergeLeft(updatedBoard, state.boardNumbers.length);
      updatedBoard = moveLeft(state.boardNumbers, updatedBoard);
      const myScore = updatedBoard.reduce(
        (initial, cur) => (cur > initial ? cur : initial),
        0,
      );
      return {
        ...state,
        boardNumbers: updatedBoard,
        score: myScore,
        bestScore: myScore > state.bestScore ? myScore : state.bestScore,
        hasFinish: hasFnishedGame(updatedBoard),
      };
    }

    case "move-right": {
      let updatedBoard = moveRight(state.boardNumbers);

      updatedBoard = mergeRight(updatedBoard, state.boardNumbers.length);

      updatedBoard = moveRight(state.boardNumbers, updatedBoard);
      const myScore = updatedBoard.reduce(
        (initial, cur) => (cur > initial ? cur : initial),
        0,
      );
      return {
        ...state,
        boardNumbers: updatedBoard,
        score: myScore,
        bestScore: myScore > state.bestScore ? myScore : state.bestScore,
        hasFinish: hasFnishedGame(updatedBoard),
      };
    }
    case "move-up": {
      let updatedBoard = moveTop(state.boardNumbers);
      updatedBoard = mergeTop(updatedBoard);
      updatedBoard = moveTop(state.boardNumbers, updatedBoard);
      const myScore = updatedBoard.reduce(
        (initial, cur) => (cur > initial ? cur : initial),
        0,
      );
      return {
        ...state,
        boardNumbers: updatedBoard,
        score: myScore,
        bestScore: myScore > state.bestScore ? myScore : state.bestScore,
        hasFinish: hasFnishedGame(updatedBoard),
      };
    }

    case "move-down": {
      let updatedBoard = moveBottom(state.boardNumbers);
      updatedBoard = mergeBottom(updatedBoard);
      updatedBoard = moveBottom(state.boardNumbers, updatedBoard);
      const myScore = updatedBoard.reduce(
        (initial, cur) => (cur > initial ? cur : initial),
        0,
      );
      return {
        ...state,
        boardNumbers: updatedBoard,
        score: myScore,
        bestScore: myScore > state.bestScore ? myScore : state.bestScore,
        hasFinish: hasFnishedGame(updatedBoard),
      };
    }

    case "add-new-number": {
      let updatedBoard2 = addNumToBoard(state.boardNumbers);
      return { ...state, boardNumbers: updatedBoard2 };
    }
    case "new-game": {
      return { ...state, boardNumbers: createInitialArray(), score: 0 };
    }
  }
}

export default function useGameState() {
  const [state, dispatch] = useReducer(reducer, initialState);
  return { state, dispatch };
}
