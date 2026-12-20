import { useEffect } from "react";

import Header from "./components/Header";
import Main from "./components/Main";
import useThemeContext from "./hooks/useThemeContext";
import ThemeContextProvider from "./assets/contects/ThemeContext";

function App() {
  const { theme, setTheme } = useThemeContext();

  useEffect(
    function () {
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
    <div className="w-full bg-background">
      <div className=" w-full max-w-120 mx-auto flex items-center flex-col gap-5 font-outFit ">
        <Header />
        <Main />
      </div>
    </div>
  );
}

export default App;
