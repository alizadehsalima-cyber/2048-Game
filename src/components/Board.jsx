import { useState } from "react";
import { useGameContext } from "../hooks/useGameContext";
import { timeAddNewNum } from "./ButtonsMove";

export default function Board() {
  const {
    boardNumbers,
    dispatch,
    boardSize: { col, row },
  } = useGameContext();
  const [coordinatesTuchStart, setCoordinatesTuchStart] = useState({
    clientX: 0,
    clientY: 0,
  });

  function handelTochStart(e) {
    setCoordinatesTuchStart({
      clientX: e.touches[0].clientX,
      clientY: e.touches[0].clientY,
    });
  }
  function handelTochEnd(e) {
    //console.log(e.changedTouches[0].clientX);

    const coordinatesTuchEnd = {
      clientX: e.changedTouches[0].clientX,
      clientY: e.changedTouches[0].clientY,
    };
    if (
      coordinatesTuchStart.clientX - coordinatesTuchEnd.clientX < 0 &&
      Math.abs(coordinatesTuchStart.clientX - coordinatesTuchEnd.clientX) >
        50 &&
      Math.abs(coordinatesTuchStart.clientY - coordinatesTuchEnd.clientY) < 30
    ) {
      dispatch({ type: "move-right" });

      setTimeout(() => {
        dispatch({ type: "add-new-number", payload: boardNumbers });
      }, timeAddNewNum);
    }

    if (
      coordinatesTuchStart.clientX - coordinatesTuchEnd.clientX > 0 &&
      Math.abs(coordinatesTuchStart.clientX - coordinatesTuchEnd.clientX) >
        50 &&
      Math.abs(coordinatesTuchStart.clientY - coordinatesTuchEnd.clientY) < 30
    ) {
      dispatch({ type: "move-left" });

      setTimeout(() => {
        dispatch({ type: "add-new-number", payload: boardNumbers });
      }, timeAddNewNum);
    }

    if (
      coordinatesTuchStart.clientY - coordinatesTuchEnd.clientY > 0 &&
      Math.abs(coordinatesTuchStart.clientY - coordinatesTuchEnd.clientY) >
        50 &&
      Math.abs(coordinatesTuchStart.clientX - coordinatesTuchEnd.clientX) < 30
    ) {
      dispatch({ type: "move-up" });

      setTimeout(() => {
        dispatch({ type: "add-new-number", payload: boardNumbers });
      }, timeAddNewNum);
    }

    if (
      coordinatesTuchStart.clientY - coordinatesTuchEnd.clientY < 0 &&
      Math.abs(coordinatesTuchStart.clientY - coordinatesTuchEnd.clientY) >
        50 &&
      Math.abs(coordinatesTuchStart.clientX - coordinatesTuchEnd.clientX) < 30
    ) {
      dispatch({ type: "move-down" });

      setTimeout(() => {
        dispatch({ type: "add-new-number", payload: boardNumbers });
      }, timeAddNewNum);
    }
  }

  // useEffect(
  //   function () {
  //     console.log(coordinatesTuchStart);
  //   },
  //   [coordinatesTuchStart],
  // );

  const styleNum = (el) => {
    if (el > 512 && col > 6) {
      return `text-[14px] font-semibold`;
    }
    if ((el > 64) & (col > 7)) {
      return `text-[18px] font-bold`;
    }
    return `text-2xl font-bold`;
  };
  return (
    <div
      onTouchStart={handelTochStart}
      onTouchEnd={handelTochEnd}
      className={`swipe-box bg-background-board grid   ${col > 5 ? "gap-1" : "gap-2"}  max-w-full min-w-90  ${5 < col && col <= 7 ? "p-3" : 7 < col ? "p-1.5" : "p-5"} mx-auto  rounded-md`}
      style={{
        gridTemplateColumns: `repeat(${col}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${row}, minmax(0, 1fr))`,
      }}
    >
      {boardNumbers.map((el, i) => (
        <div
          key={i}
          id="1"
          className={`${
            el === 0
              ? "bg-empty-cell"
              : el === 2
                ? "bg-tile-2 text-[#2a2f5c]"
                : el === 4
                  ? "bg-tile-4 text-[1f2447]"
                  : el === 8
                    ? "bg-tile-8 text-[1f2447]"
                    : el === 16
                      ? "bg-tile-16 text-[#e8ebff]"
                      : el === 32
                        ? "bg-tile-32 text-[#e8ebff]"
                        : el === 64
                          ? "bg-tile-64 text-[#e8ebff]"
                          : el === 128
                            ? "bg-tile-128 text-background-board"
                            : el === 256
                              ? "bg-tile-256 text-background-board"
                              : el === 512
                                ? "bg-tile-512 text-background-board"
                                : el === 1024
                                  ? "bg-tile-1024 text-background-board"
                                  : el === 2048
                                    ? "bg-tile-2048 text-background-board"
                                    : "bg-red-300"
          } flex items-center justify-center aspect-square rounded-lg  ${styleNum(el)}`}
        >
          {el ? el : ""}
        </div>
      ))}
    </div>
  );
}
