import { useEffect } from "react";

import Main from "./components/Main";
import useThemeContext from "./hooks/useThemeContext";

import { Toaster } from "react-hot-toast";
import GameStateProvider from "./contects/GameStateProvider";

function App() {
  const { theme } = useThemeContext();

  useEffect(
    function () {
      localStorage.setItem("theme", theme);
      if (theme === "dark") {
        document.documentElement.classList.remove("light");
        document.documentElement.classList.add("dark");
      }
      if (theme === "light") {
        document.documentElement.classList.remove("dark");
        document.documentElement.classList.add("light");
      }
    },
    [theme],
  );
  return (
    <GameStateProvider>
      <div className="w-full h-screen font-outFit bg-background flex items-center">
        <Main />

        <Toaster />
      </div>
    </GameStateProvider>
  );
}

export default App;
