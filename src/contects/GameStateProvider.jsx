import useGameState from "../hooks/useGameState";
import { GameStateContext } from "../hooks/useGameContext";

export default function GameStateProvider({ children }) {
  const { state, dispatch } = useGameState();
  return (
    <GameStateContext.Provider value={{ ...state, dispatch }}>
      {children}
    </GameStateContext.Provider>
  );
}
