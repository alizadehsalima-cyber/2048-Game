import { MdRefresh } from "react-icons/md";
import { useGameContext } from "../hooks/useGameContext";
import { IoSunnyOutline } from "react-icons/io5";
import { FaMoon } from "react-icons/fa";
import useThemeContext from "../hooks/useThemeContext";
import { useState } from "react";

export default function GameStatus() {
  const { theme, setTheme } = useThemeContext();
  const [rotateRefresh, serRotateRefresh] = useState(false);
  const [rotateTheme, serRotateTheme] = useState(false);
  const {
    dispatch,
    score,
    bestScore,
    boardSize: { col, row },
  } = useGameContext();

  const nameBoard = `best${row}${col}`;

  return (
    <div className="flex w-full max-w-90 mx-auto flex-col px-2 gap-2">
      <div className="flex w-full justify-between items-center">
        <h1 className="text-5xl font-bold text-tx-primary pl-2">2048</h1>
        <div className="grid grid-cols-2 gap-1">
          <div
            className={
              "bg-primary px-3 py-1 tracking-[2px]  rounded-md text-sm  flex flex-col items-center text-tx-secondary"
            }
          >
            <p className=" text-[10px] font-bold  uppercase ">score</p>
            <p className="text-xl font-bold text-tx-primary">{score}</p>
          </div>
          <div
            className={
              "bg-primary px-3 py-1 tracking-[2px]   rounded-md text-sm  flex flex-col items-center text-tx-secondary"
            }
          >
            <p className="text-[10px] font-bold uppercase">best</p>
            <p className="text-xl font-bold text-tx-bestscore">
              {bestScore[nameBoard]}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <p className="text-tx-secondary text-xs">Join the tiles, reach 2048</p>
        <div className="grid grid-cols-2 gap-2">
          <button
            className={`bg-primary rounded-lg px-2 py-2  `}
            onClick={() => {
              dispatch({ type: "new-game" });
              serRotateRefresh(true);
            }}
            onAnimationEnd={() => serRotateRefresh(false)}
          >
            <MdRefresh
              className={`text-tx-primary text-2xl ${rotateRefresh ? "refresh" : ""}`}
            />
          </button>
          <button
            className={`bg-primary border px-2 py-2  rounded-lg ${theme === "dark" ? "border-tx-bestscore" : "border-background-board"} `}
            onClick={() => {
              setTimeout(
                () => setTheme((val) => (val === "dark" ? "light" : "dark")),
                500,
              );

              serRotateTheme(true);
            }}
            onAnimationEnd={() => serRotateTheme(false)}
          >
            {theme === "dark" ? (
              <IoSunnyOutline
                className={`text-tx-bestscore text-xl ${rotateTheme ? "refresh1" : ""}`}
              />
            ) : (
              <FaMoon
                className={`text-gray-500 text-xl ${rotateTheme ? "refresh1" : ""}`}
              />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
