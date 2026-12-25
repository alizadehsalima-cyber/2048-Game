export function merge(workingBoard, direction = "right", col = 4) {
  if (direction === "right" || direction === "left") {
    for (let i = 0; i < workingBoard.length; i++) {
      if ((i + 1) % col === 0) continue;

      if (workingBoard[i] > 0 && workingBoard[i] === workingBoard[i + 1]) {
        workingBoard[i] = workingBoard[i] * 2;
        workingBoard[i + 1] = 0;
        i += 1;
      }
    }
    return workingBoard;
  }
  if (direction === "up" || direction === "down") {
    for (let i = 0; i < workingBoard.length; i++) {
      if (workingBoard[i] > 0 && workingBoard[i - col] === workingBoard[i]) {
        workingBoard[i - col] = workingBoard[i - col] * 2;
        workingBoard[i] = 0;
      }
    }

    return workingBoard;
  }
}

export function move(workingBoard, direction = "right", col = 4, row = 4) {
  if (direction === "right" || direction === "left") {
    for (let j = 0; j < col + 1; j++) {
      for (let i = 0; i < workingBoard.length; i++) {
        if ((i + 1) % col === 0) continue;

        if (workingBoard[i] === 0 && workingBoard[i + 1] > 0) {
          workingBoard[i] = workingBoard[i + 1];
          workingBoard[i + 1] = 0;
          i += 1;
        }
      }
    }
    return workingBoard;
  }
  if (direction === "up" || direction === "down") {
    for (let j = 0; j < row + 1; j++) {
      for (let i = 0; i < workingBoard.length; i++) {
        if (workingBoard[i] === 0 && workingBoard[i + col] > 0) {
          workingBoard[i] = workingBoard[i + col];
          workingBoard[i + col] = 0;
        }
      }
    }
    return workingBoard;
  }
}

export function moveAndMerge(
  currentBoard,
  direction = "right",
  col = 4,
  row = 4,
) {
  const workingBoard =
    direction === "left" || direction === "up"
      ? currentBoard
      : currentBoard.reverse();

  let tempBoard = move(workingBoard, direction, col, row);
  tempBoard = merge(tempBoard, direction, col);
  tempBoard = move(tempBoard, direction, col, row);
  tempBoard =
    direction === "left" || direction === "up"
      ? tempBoard
      : tempBoard.reverse();
  return tempBoard;
}

export function generateRandomNumber(lessThan) {
  const randomNum = Math.random() * lessThan;
  const number = Math.floor(randomNum);

  return number;
}

export function createInitialArray(lenghtInitialArr = 16) {
  const randomNum1 = generateRandomNumber(lenghtInitialArr);
  let randomNum2;
  do {
    randomNum2 = generateRandomNumber(lenghtInitialArr);
  } while (randomNum1 === randomNum2);
  const arr = Array.from({ length: lenghtInitialArr }, (cur, i) => {
    if (i === randomNum1 || i === randomNum2) {
      return 2;
    } else {
      return 0;
    }
  });
  return arr;
}

export function addNumToBoard(updatedBoard) {
  if (!updatedBoard.includes(0)) return updatedBoard;
  let randomNum;
  do {
    randomNum = generateRandomNumber(updatedBoard.length);
  } while (updatedBoard[randomNum]);
  const select = Math.random();
  const addNewNum = Array.from(updatedBoard, (cur, i) => {
    if (i === randomNum) return select > 0.9 ? 4 : 2;

    return cur;
  });
  return addNewNum;
}

export function hasFnishedGame(numBoard, col = 4) {
  const hasZeroToBoard = numBoard.includes(0);

  if (hasZeroToBoard) return false;
  let finished;

  function fnMap(el, i) {
    if ((i + 1) % col === 1) {
      if (
        el === numBoard[i + 1] ||
        el === numBoard[i + col] ||
        el === numBoard[i - col]
      ) {
        return "can";
      } else {
        return "cannot";
      }
    }
    if ((i + 1) % col === 0) {
      if (
        el === numBoard[i + col] ||
        el === numBoard[i - 1] ||
        el === numBoard[i - col]
      ) {
        return "can";
      } else {
        return "cannot";
      }
    }
    if (
      el === numBoard[i + 1] ||
      el === numBoard[i + col] ||
      el === numBoard[i - col] ||
      el === numBoard[i - 1]
    ) {
      return "can";
    } else {
      return "cannot";
    }
  }
  finished = !numBoard.map(fnMap).includes("can");

  return finished;
}

export function updateStorageBestScore(myScore, bestScore, row = 4, col = 4) {
  //console.log(row, col);

  const nameboard = `best${row}${col}`;
  if (myScore > bestScore[nameboard]) {
    bestScore[nameboard] = myScore;
    localStorage.setItem("bestScore", JSON.stringify(bestScore));
    return myScore;
  }
  return bestScore[nameboard];
}
