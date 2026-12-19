import {
  FaArrowDown,
  FaArrowLeft,
  FaArrowRight,
  FaArrowUp,
} from "react-icons/fa";
import {
  moveRight,
  mergeRight,
  moveLeft,
  mergeLeft,
  moveTop,
  mergeTop,
  moveBottom,
  mergeBottom,
  addNumToBoard,
} from "../helper";
import { useEffect } from "react";

export default function ButtonsMove({ boardNumbers, setBoardNumbers }) {
  function handelClickRight() {
    let updatedBoard = moveRight(boardNumbers);

    updatedBoard = mergeRight(updatedBoard, boardNumbers.length);

    updatedBoard = moveRight(boardNumbers, updatedBoard);
    setTimeout(() => {
      updatedBoard = addNumToBoard(updatedBoard);
      setBoardNumbers(updatedBoard);
    }, 500);

    setBoardNumbers(updatedBoard);
  }
  function handelClickLeft() {
    let updatedBoard = moveLeft(boardNumbers);
    updatedBoard = mergeLeft(updatedBoard, boardNumbers.length);
    updatedBoard = moveLeft(boardNumbers, updatedBoard);
    setTimeout(() => {
      updatedBoard = addNumToBoard(updatedBoard);
      setBoardNumbers(updatedBoard);
    }, 500);
    setBoardNumbers(updatedBoard);
  }

  function handelClickTop() {
    let updatedBoard = moveTop(boardNumbers);
    updatedBoard = mergeTop(updatedBoard);
    updatedBoard = moveTop(boardNumbers, updatedBoard);

    //console.log(updatedBoard);
    setTimeout(() => {
      updatedBoard = addNumToBoard(updatedBoard);
      setBoardNumbers(updatedBoard);
    }, 500);
    setBoardNumbers(updatedBoard);
  }

  function handelClickBottom() {
    let updatedBoard = moveBottom(boardNumbers);
    updatedBoard = mergeBottom(updatedBoard);
    updatedBoard = moveBottom(boardNumbers, updatedBoard);
    setTimeout(() => {
      updatedBoard = addNumToBoard(updatedBoard);
      setBoardNumbers(updatedBoard);
    }, 500);
    setBoardNumbers(updatedBoard);
  }

  // useEffect(function () {
  //   document.addEventListener("keydown", function (e) {
  //     if (e.key === "ArrowLeft") handelClickLeft();
  //     if (e.key === "ArrowRight") handelClickRight();
  //     if (e.key === "ArrowUp") handelClickTop();
  //     if (e.key === "ArrowDown") handelClickBottom();
  //     //console.log(e.key);
  //   });
  // }, []);

  const styleBtn = "w-fit h-fit rounded-md bg-[#d557cb]";
  return (
    <div className=" grid grid-cols-3 grid-rows-3 w-fit mx-auto">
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
        className={` p-2 row-start-3 row-end-4 col-start-2 col-end-3 ${styleBtn}`}
      >
        <FaArrowDown />
      </button>
    </div>
  );
}
