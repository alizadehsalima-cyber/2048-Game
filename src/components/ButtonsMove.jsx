import { useEffect } from "react";
import {
  FaArrowDown,
  FaArrowLeft,
  FaArrowRight,
  FaArrowUp,
} from "react-icons/fa";
import { useGameContext } from "../hooks/useGameContext";

export const timeAddNewNum = 400;
export default function ButtonsMove() {
  const { dispatch, boardNumbers } = useGameContext();

  function handelClickRight() {
    dispatch({ type: "move-right" });

    setTimeout(() => {
      dispatch({ type: "add-new-number", payload: boardNumbers });
    }, timeAddNewNum);
  }
  function handelClickLeft() {
    dispatch({ type: "move-left" });

    setTimeout(() => {
      dispatch({ type: "add-new-number", payload: boardNumbers });
    }, timeAddNewNum);
  }

  function handelClickTop() {
    dispatch({ type: "move-up" });

    setTimeout(() => {
      dispatch({ type: "add-new-number", payload: boardNumbers });
    }, timeAddNewNum);
  }

  function handelClickBottom() {
    dispatch({ type: "move-down" });

    setTimeout(() => {
      dispatch({ type: "add-new-number", payload: boardNumbers });
    }, timeAddNewNum);
  }

  useEffect(
    function () {
      function handleKeyDown(e) {
        e.preventDefault();
        if (e.key === "ArrowLeft") {
          dispatch({ type: "move-left" });

          setTimeout(() => {
            dispatch({ type: "add-new-number", payload: boardNumbers });
          }, timeAddNewNum);
        }
        if (e.key === "ArrowRight") {
          dispatch({ type: "move-right" });

          setTimeout(() => {
            dispatch({ type: "add-new-number", payload: boardNumbers });
          }, timeAddNewNum);
        }
        if (e.key === "ArrowUp") {
          dispatch({ type: "move-up" });

          setTimeout(() => {
            dispatch({ type: "add-new-number", payload: boardNumbers });
          }, timeAddNewNum);
        }
        if (e.key === "ArrowDown") {
          dispatch({ type: "move-down" });

          setTimeout(() => {
            dispatch({ type: "add-new-number", payload: boardNumbers });
          }, timeAddNewNum);
        }
      }
      document.addEventListener("keydown", handleKeyDown);
      return () => {
        document.removeEventListener("keydown", handleKeyDown);
      };
    },
    [dispatch, boardNumbers],
  );

  // useEffect(function () {
  //   window.addEventListener("s");
  // }, []);

  const styleBtn =
    "w-fit h-fit rounded-md bg-secondary text-tx-primary p-4 active:animate-[ping_0.5s_ease-in-out_1]";
  return (
    <div className=" grid grid-cols-3 grid-rows-2 gap-2">
      <button
        onClick={handelClickRight}
        className={` p-2  row-start-2 row-end-3 col-start-3 col-end-4 ${styleBtn} `}
      >
        <FaArrowRight />
      </button>
      <button
        onClick={handelClickLeft}
        className={` p-2 row-start-2 row-end-3 col-start-1 col-end-2 ${styleBtn}`}
      >
        <FaArrowLeft />
      </button>
      <button
        onClick={handelClickTop}
        className={`p-2 row-start-1 row-end-2 col-start-2 col-end-3 ${styleBtn}`}
      >
        <FaArrowUp />
      </button>
      <button
        onClick={handelClickBottom}
        className={` p-2 row-start-2 row-end-3 col-start-2 col-end-3 ${styleBtn}`}
      >
        <FaArrowDown />
      </button>
    </div>
  );
}
