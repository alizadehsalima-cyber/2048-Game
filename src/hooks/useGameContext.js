import { createContext, useContext } from "react";

export const GameStateContext = createContext();
export function useGameContext() {
  const data = useContext(GameStateContext);
  if (!data) {
    throw new Error("useGameContext must be used within GameProvider");
  }
  return data;
}
