import GameStatus from "./GameStats";
import Board from "./Board";
import ButtonsMove from "./ButtonsMove";
import { useEffect } from "react";
import useGameState from "../hooks/useGameState";
import toast from "react-hot-toast";
import ReactConfetti from "react-confetti";
import { highScore } from "../data";
import SelectSize from "./SelectSize";
import { useGameContext } from "../hooks/useGameContext";

export default function Main() {
  //const { state, dispatch } = useGameState();
  const { hasFinish, score, dispatch } = useGameContext();
  useEffect(
    function () {
      if (hasFinish) {
        toast(
          () => (
            <div className="font-outFit ">
              <h3 className="text-lg text-gray-600 font-bold"> Game Over! </h3>
              <p className="text-sm text-gray-600">
                No more moves available. Your board is full! You lost! Try again
              </p>
            </div>
          ),
          {
            icon: "🥲",
            duration: 6000,
            style: {
              border: "1px solid #f47b57",
              backgroundColor: "var(--color-bg-toast-over)",
            },
          },
        );
      }
    },
    [hasFinish],
  );

  useEffect(
    function () {
      if (score >= highScore) {
        toast(
          () => (
            <div className="font-outFit ">
              <h3 className="text-lg text-gray-600 font-extrabold">
                2048 Unlocked!
              </h3>
              <p className="text-sm text-gray-600">
                Congratulations! You've reached the legendary 2048 tile. You're
                a true number master!
                <br />
                Keep going or start a new game?
              </p>
            </div>
          ),
          {
            icon: "🏆",
            duration: 10000,
            style: {
              border: "1px solid #43e553",
              backgroundColor: "#e5f3e6",
            },
          },
        );
      }
    },
    [score],
  );

  return (
    <main className=" w-full h-fit max-w-120 mx-auto my-auto  flex flex-col gap-2">
      {score >= highScore && (
        <ReactConfetti
          width={window.innerWidth}
          height={window.innerHeight}
          numberOfPieces={300}
          recycle={false}
        />
      )}
      <GameStatus />
      <Board />
      <div className="flex w-full max-w-90 mx-auto justify-between items-center">
        <ButtonsMove />
        <SelectSize dispatch={dispatch} />
      </div>
    </main>
  );
}
