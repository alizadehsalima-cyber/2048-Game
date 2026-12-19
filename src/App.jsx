import { useState } from "react";

import Header from "./components/Header";
import GameStatus from "./components/GameStats";
import Board from "./components/Board";
import ButtonsMove from "./components/ButtonsMove";

function App() {
  const initialboardNumbers = [0, 0, 2, 2, 0, 4, 0, 0, 0, 2, 2, 2, 0, 2, 0, 2];
  const [boardNumbers, setBoardNumbers] = useState(initialboardNumbers);

  return (
    <div className="w-full">
      <div className=" w-full max-w-120 mx-auto flex items-center flex-col gap-5 font-outFit ">
        <Header />
        <main className=" w-full">
          <GameStatus />
          <Board boardNumbers={boardNumbers} />
          <ButtonsMove
            boardNumbers={boardNumbers}
            setBoardNumbers={setBoardNumbers}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
