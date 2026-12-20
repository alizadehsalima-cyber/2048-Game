import { MdRefresh } from "react-icons/md";

export default function GameStatus({ score, bestScore, dispatch }) {
  return (
    <div className="flex w-full max-w-90 mx-auto justify-between px-2">
      <div className={"bg-tile-32 px-2 py-1 rounded-sm text-sm"}>
        scoreNOW={score}
      </div>
      <div className={"bg-tile-32 px-2 py-1 rounded-sm text-sm"}>
        best={bestScore}
      </div>

      <button
        className="bg-[#d557cb] px-1 rounded-sm"
        onClick={() => dispatch({ type: "new-game" })}
      >
        <MdRefresh />
      </button>
    </div>
  );
}
