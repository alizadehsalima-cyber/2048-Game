import { useState } from "react";
import { ThemeContext } from "../hooks/useThemeContext";

export default function ThemeContextProvider({ children }) {
  const userTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
  const [theme, setTheme] = useState(userTheme);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
