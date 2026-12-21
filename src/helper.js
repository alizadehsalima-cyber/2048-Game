export function moveRight(currentBoard, col = 4, row = 4, workingBoard = []) {
  let tempBoard = workingBoard.length ? workingBoard : currentBoard.slice();
  for (let j = 0; j < row + 1; j++) {
    for (let i = 0; i < currentBoard.length; i++) {
      if ((i + 1) % col === 0) continue;

      if (tempBoard[i] > 0 && tempBoard[i + 1] === 0) {
        let tempBoard2 = tempBoard.slice();
        tempBoard[i] = 0;
        tempBoard[i + 1] = tempBoard2[i];
      }
    }
  }
  return tempBoard;
}

export function mergeRight(currentBoard, col = 4) {
  for (let i = 0; i < currentBoard.length; i++) {
    if ((i + 1) % col === 0) continue;
    if (currentBoard[i] > 0 && currentBoard[i] === currentBoard[i + 1]) {
      currentBoard[i] = 0;
      currentBoard[i + 1] = currentBoard[i + 1] * 2;
      i += 1;
    }
  }
  return currentBoard;
}

export function moveLeft(currentBoard, col = 4, row = 4, workingBoard = []) {
  let tempBoard = workingBoard.length ? workingBoard : currentBoard.slice();
  for (let j = 0; j < row + 1; j++) {
    for (let i = 0; i < currentBoard.length; i++) {
      if ((i + 1) % col === 1) continue;

      if (tempBoard[i] > 0 && tempBoard[i - 1] === 0) {
        tempBoard[i - 1] = tempBoard[i];
        tempBoard[i] = 0;
      }
    }
  }
  return tempBoard;
}

export function mergeLeft(currentBoard, col = 4) {
  for (let i = currentBoard.length - 1; i >= 0; i--) {
    if ((i + 1) % col === 1) continue;

    if (currentBoard[i] > 0 && currentBoard[i] === currentBoard[i - 1]) {
      //console.log(i);
      currentBoard[i] = 0;
      currentBoard[i - 1] = currentBoard[i - 1] * 2;
      i -= 1;
    }
  }
  return currentBoard;
}

export function moveTop(currentBoard, col = 4, workingBoard = []) {
  let tempBoard = workingBoard.length ? workingBoard : currentBoard.slice();
  for (let j = 0; j < currentBoard.length; j++) {
    for (let i = 0; i < currentBoard.length; i++) {
      //if ((i + 1) % 4 === 1) continue;

      if (tempBoard[i] === 0 && tempBoard[i + col] > 0) {
        tempBoard[i] = tempBoard[i + col];
        tempBoard[i + col] = 0;
        break;
      }
    }
  }

  return tempBoard;
}

export function mergeTop(currentBoard, col = 4) {
  let tempBoard = currentBoard;

  for (let i = currentBoard.length; i >= 0; i--) {
    if (tempBoard[i] > 0 && tempBoard[i + col] === tempBoard[i]) {
      tempBoard[i + col] = tempBoard[i] * 2;
      tempBoard[i] = 0;
    }
  }

  return tempBoard;
}

export function moveBottom(currentBoard, col = 4, workingBoard = []) {
  let tempBoard = workingBoard.length ? workingBoard : currentBoard.slice();
  for (let j = 0; j < currentBoard.length; j++) {
    for (let i = 0; i < currentBoard.length; i++) {
      if (tempBoard[i] > 0 && tempBoard[i + col] === 0) {
        tempBoard[i + col] = tempBoard[i];
        tempBoard[i] = 0;

        break;
      }
    }
  }

  return tempBoard;
}

export function mergeBottom(currentBoard, col = 4) {
  let tempBoard = currentBoard;

  for (let i = 0; i < currentBoard.length; i++) {
    if (tempBoard[i] > 0 && tempBoard[i - col] === tempBoard[i]) {
      tempBoard[i - col] = tempBoard[i] * 2;
      tempBoard[i] = 0;
    }
  }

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
