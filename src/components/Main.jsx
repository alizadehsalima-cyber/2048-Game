import GameStatus from "./GameStats";
import Board from "./Board";
import ButtonsMove from "./ButtonsMove";
import { createInitialArray } from "../helper";
import { useEffect, useReducer, useState } from "react";
import useGameState from "../hooks/useGameState";

const initialboardNumbers = createInitialArray();

export default function Main() {
  // const [boardNumbers, setBoardNumbers] = useState(initialboardNumbers);

  //  const [score, setScore] = useState(0);
  const { state, dispatch } = useGameState();
  //   useEffect(
  //     function () {
  //
  //       // setScore(myScore);
  //     },
  //     [boardNumbers],
  //   );
  //console.log(state);

  return (
    <main className=" w-full flex flex-col gap-2">
      <GameStatus
        score={state.score}
        bestScore={state.bestScore}
        dispatch={dispatch}
      />
      <Board boardNumbers={state.boardNumbers} />
      <ButtonsMove boardNumbers={state.boardNumbers} dispatch={dispatch} />
    </main>
  );
}
