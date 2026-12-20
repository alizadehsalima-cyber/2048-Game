import { IoSunnyOutline } from "react-icons/io5";
import useThemeContext from "../hooks/useThemeContext";
import { FaMoon } from "react-icons/fa";

export default function Header() {
  const { theme, setTheme } = useThemeContext();
  return (
    <div className=" relative py-5 w-full flex justify-center">
      <h1 className="font-outFit text-5xl font-extrabold text-secondary">
        2048
      </h1>
      <div className=" absolute top-0.5 right-0.5">
        <button
          className={` border-2  px-1 py-1 rounded-xl ${theme === "dark" ? "border-amber-300" : "border-gray-400"} border-amber-300 `}
          onClick={() => setTheme((val) => (val === "dark" ? "light" : "dark"))}
        >
          {theme === "dark" ? (
            <IoSunnyOutline className={"text-amber-300 text-xl"} />
          ) : (
            <FaMoon className={"text-gray-500 text-xl"} />
          )}
        </button>
      </div>
    </div>
  );
}
