import { useState } from "react";
import { ThemeContext } from "../hooks/useThemeContext";

export default function ThemeContextProvider({ children }) {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
