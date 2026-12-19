import GameStatus from "./GameStats";
import Board from "./Board";
import ButtonsMove from "./ButtonsMove";
import { createInitialArray } from "../helper";
import { useEffect, useState } from "react";

const initialboardNumbers = createInitialArray();

export default function Main() {
  const [boardNumbers, setBoardNumbers] = useState(initialboardNumbers);

  const [score, setScore] = useState(0);

  //   useEffect(
  //     function () {
  //       const myScore = boardNumbers.reduce(
  //         (initial, cur) => (cur > initial ? cur : initial),
  //         0,
  //       );
  //       // setScore(myScore);
  //     },
  //     [boardNumbers],
  //   );
  //   console.log(1);

  return (
    <main className=" w-full flex flex-col gap-2">
      <GameStatus score={score} />
      <Board boardNumbers={boardNumbers} />
      <ButtonsMove
        boardNumbers={boardNumbers}
        setBoardNumbers={setBoardNumbers}
      />
    </main>
  );
}
