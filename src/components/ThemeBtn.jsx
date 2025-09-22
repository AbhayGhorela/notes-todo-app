import { ThemeProvider } from "../contexts";
import { useEffect, useState } from "react";
import { CiBrightnessUp } from "react-icons/ci";
import { FaRegMoon } from "react-icons/fa";

const ThemeBtn = () => {
  const [themeMode, setThemeMode] = useState(
    () => localStorage.getItem("themeMode") || "light"
  );
  const darkTheme = () => {
    setThemeMode("dark");
  };
  const lightTheme = () => {
    setThemeMode("light");
  };

  useEffect(() => {
    const html = document.querySelector("html");
    html.classList.remove("light", "dark");
    html.classList.add(themeMode);
    localStorage.setItem("themeMode", themeMode);
  }, [themeMode]);

  const darkModeHandle = (e) => {
    const darkModeStatus = e.currentTarget.checked;
    if(darkModeStatus){
        darkTheme()
    }else{
        lightTheme()
    }
  };

  
  
  return (
    <ThemeProvider value={{ themeMode, darkTheme, lightTheme }}>
      <label className="inline-flex items-center cursor-pointer gap-1">
        <input
          type="checkbox"
          value=""
          className="sr-only peer"
          onChange={darkModeHandle}
          checked={themeMode === "dark"}
        />
        <div className="relative w-11 h-6 bg-gray-200   rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-emerald-300 dark:peer-checked:bg-emerald-300"></div>
        {themeMode === 'dark' ? <FaRegMoon className="text-emerald-300 text-2xl font-light" /> : <CiBrightnessUp className="text-emerald-300 text-2xl" />}
        
      </label>
    </ThemeProvider>
  );
};

export default ThemeBtn;
