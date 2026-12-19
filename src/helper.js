export function moveRight(currentBoard, workingBoard = []) {
  let tempBoard = workingBoard.length ? workingBoard : currentBoard.slice();
  for (let j = 0; j < 4 + 1; j++) {
    for (let i = 0; i < currentBoard.length; i++) {
      if ((i + 1) % 4 === 0) continue;

      if (tempBoard[i] > 0 && tempBoard[i + 1] === 0) {
        let tempBoard2 = tempBoard.slice();
        tempBoard[i] = 0;
        tempBoard[i + 1] = tempBoard2[i];
      }
    }
  }
  return tempBoard;
}

export function mergeRight(currentBoard, loopCount) {
  for (let i = 0; i < loopCount; i++) {
    if ((i + 1) % 4 === 0) continue;
    if (currentBoard[i] > 0 && currentBoard[i] === currentBoard[i + 1]) {
      currentBoard[i] = 0;
      currentBoard[i + 1] = currentBoard[i + 1] * 2;
      i += 1;
    }
  }
  return currentBoard;
}

export function moveLeft(currentBoard, workingBoard = []) {
  let tempBoard = workingBoard.length ? workingBoard : currentBoard.slice();
  for (let j = 0; j < 4 + 1; j++) {
    for (let i = 0; i < currentBoard.length; i++) {
      if ((i + 1) % 4 === 1) continue;

      if (tempBoard[i] > 0 && tempBoard[i - 1] === 0) {
        let tempBoard2 = tempBoard.slice();
        tempBoard[i] = 0;
        tempBoard[i - 1] = tempBoard2[i];
      }
    }
  }
  return tempBoard;
}

export function mergeLeft(currentBoard, loopCount) {
  for (let i = 0; i < loopCount; i++) {
    if ((i + 1) % 4 === 1) continue;

    if (currentBoard[i] > 0 && currentBoard[i] === currentBoard[i - 1]) {
      //console.log(i);
      currentBoard[i] = 0;
      currentBoard[i - 1] = currentBoard[i - 1] * 2;
    }
  }
  return currentBoard;
}

export function moveTop(currentBoard, workingBoard = []) {
  let tempBoard = workingBoard.length ? workingBoard : currentBoard.slice();
  for (let j = 0; j < currentBoard.length; j++) {
    for (let i = 0; i < currentBoard.length; i++) {
      //if ((i + 1) % 4 === 1) continue;

      if (tempBoard[i] === 0 && tempBoard[i + 4] > 0) {
        let tempBoard2 = tempBoard.slice();
        tempBoard[i] = tempBoard2[i + 4];
        tempBoard[i + 4] = 0;
        break;
      }
    }
  }

  return tempBoard;
}

export function mergeTop(currentBoard) {
  let tempBoard = currentBoard;
  for (let j = 0; j < currentBoard.length; j++) {
    for (let i = j; i < currentBoard.length; i++) {
      //if ((i + 1) % 4 === 1) continue;

      if (tempBoard[i] > 0 && tempBoard[i + 4] === tempBoard[i]) {
        //console.log(tempBoard[i], i);

        tempBoard[i] = tempBoard[i] * 2;
        tempBoard[i + 4] = 0;
        break;
      }
    }
  }

  return tempBoard;
}

export function moveBottom(currentBoard, workingBoard = []) {
  let tempBoard = workingBoard.length ? workingBoard : currentBoard.slice();
  for (let j = 0; j < currentBoard.length; j++) {
    for (let i = 0; i < currentBoard.length; i++) {
      if (tempBoard[i] > 0 && tempBoard[i + 4] === 0) {
        let tempBoard2 = tempBoard.slice();
        tempBoard[i] = 0;
        tempBoard[i + 4] = tempBoard2[i];
        break;
      }
    }
  }

  return tempBoard;
}

export function mergeBottom(currentBoard) {
  let tempBoard = currentBoard;
  for (let j = 0; j < currentBoard.length; j++) {
    for (let i = currentBoard.length; i >= 0; i--) {
      if (tempBoard[i] > 0 && tempBoard[i - 4] === tempBoard[i]) {
        tempBoard[i] = tempBoard[i] * 2;
        tempBoard[i - 4] = 0;
        break;
      }
    }
  }

  return tempBoard;
}

export function generatingRandomNumbers(numberCount) {
  const numbers = [];
  for (let i = 0; i < numberCount; i++) {
    const randomNum = Math.random() * 16;
    Math.floor(randomNum);
    numbers.push(Math.floor(randomNum));
  }
  return numbers;
}

export function createInitialArray() {
  const randomNum = generatingRandomNumbers(2);
  const arr = Array.from({ length: 16 }, (cur, i) => {
    if (i === randomNum[0] || i === randomNum[1]) {
      return 2;
    } else {
      return 0;
    }
  });
  return arr;
}

export function addNumToBoard(updatedBoard) {
  let randomNum;
  do {
    randomNum = generatingRandomNumbers(1)[0];
  } while (updatedBoard[randomNum]);
  const select = Math.random();
  const addNewNum = Array.from(updatedBoard, (cur, i) => {
    if (i === randomNum) return select > 0.9 ? 4 : 2;

    return cur;
  });
  return addNewNum;
}
