import { createContext, useContext } from "react";

export const ThemeContext = createContext();
export default function useThemeContext() {
  const theme = useContext(ThemeContext);
  console.log(theme);

  return theme;
}
