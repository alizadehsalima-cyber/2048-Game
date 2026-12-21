import { MdRefresh } from "react-icons/md";
import { useGameContext } from "../hooks/useGameContext";

export default function GameStatus() {
  const {
    dispatch,
    score,
    bestScore,
    boardSize: { col, row },
  } = useGameContext();

  const nameBoard = `best${row}${col}`;

  return (
    <div className="flex w-full max-w-90 mx-auto justify-between px-2">
      <div className="flex gap-2">
        <div
          className={
            "bg-tile-32 px-2 py-1 rounded-sm text-sm w-20 flex flex-col items-center"
          }
        >
          <p className=" text-[10px] font-extrabold text-gray-700 uppercase">
            score
          </p>
          <p className="text-xl font-extrabold text-gray-700">{score}</p>
        </div>
        <div
          className={
            "bg-tile-32 px-2 py-1 rounded-sm text-sm w-20 flex flex-col items-center"
          }
        >
          <p className="text-[10px] font-extrabold text-gray-700 uppercase">
            best
          </p>
          <p className="text-xl font-extrabold text-gray-700">
            {bestScore[nameBoard]}
          </p>
        </div>
      </div>

      <button
        className="bg-[#d557cb] px-1 rounded-sm h-fit py-2 self-end"
        onClick={() => dispatch({ type: "new-game" })}
      >
        <MdRefresh />
      </button>
    </div>
  );
}
