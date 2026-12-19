import { useState } from "react";
import {
  moveLeft,
  moveRight,
  mergeLeft,
  mergeRight,
  moveTop,
  mergeTop,
  moveBottom,
  mergeBottom,
} from "./helper";

function App() {
  const styleSel = `bg-[#fff] flex items-center justify-center`;
  const initialboardNumbers = [0, 0, 2, 2, 0, 4, 0, 0, 0, 2, 2, 2, 0, 2, 0, 2];
  const [boardNumbers, setBoardNumbers] = useState(initialboardNumbers);

  function handelClickRight() {
    let updatedBoard = moveRight(boardNumbers);

    updatedBoard = mergeRight(updatedBoard, boardNumbers.length);

    updatedBoard = moveRight(boardNumbers, updatedBoard);

    setBoardNumbers(updatedBoard);
  }
  function handelClickLeft() {
    let updatedBoard = moveLeft(boardNumbers);
    updatedBoard = mergeLeft(updatedBoard, boardNumbers.length);
    updatedBoard = moveLeft(boardNumbers, updatedBoard);
    setBoardNumbers(updatedBoard);
  }

  function handelClickTop() {
    let updatedBoard = moveTop(boardNumbers);
    updatedBoard = mergeTop(updatedBoard);
    updatedBoard = moveTop(boardNumbers, updatedBoard);
    setBoardNumbers(updatedBoard);
  }

  function handelClickBottom() {
    let updatedBoard = moveBottom(boardNumbers);
    updatedBoard = mergeBottom(updatedBoard);
    updatedBoard = moveBottom(boardNumbers, updatedBoard);
    setBoardNumbers(updatedBoard);
  }
  return (
    <div className="flex items-center flex-col gap-5">
      <div className="bg-amber-200 grid grid-cols-4 grid-rows-4 gap-2 w-80 h-80  mt-50 p-5">
        {boardNumbers.map((el, i) => (
          <div key={i} id="1" className={`${styleSel} `}>
            {el ? el : ""}
          </div>
        ))}
      </div>
      <div>
        <button onClick={handelClickRight} className="bg-[#d557cb] p-2 ">
          right
        </button>
        <button onClick={handelClickLeft} className="bg-[#d557cb] p-2 ">
          left
        </button>
        <button onClick={handelClickTop} className="bg-[#d557cb] p-2 ">
          top
        </button>
        <button onClick={handelClickBottom} className="bg-[#d557cb] p-2 ">
          bottom
        </button>
      </div>
    </div>
  );
}

export default App;
