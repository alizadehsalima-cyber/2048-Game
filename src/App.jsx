import { useEffect } from "react";

import Header from "./components/Header";
import Main from "./components/Main";
import useThemeContext from "./hooks/useThemeContext";
import ThemeContextProvider from "./contects/ThemeContext";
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
      <div className="w-full h-screen bg-background">
        <div className=" w-full max-w-120 mx-auto flex items-center flex-col gap-5 font-outFit ">
          <Header />
          <Main />
        </div>
        <Toaster />
      </div>
    </GameStateProvider>
  );
}

export default App;
