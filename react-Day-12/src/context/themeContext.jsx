import { createContext } from "react";
import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const ThemeContext = createContext();

function ThemeProvider({ children }) {
    const [theme, setTheme] = useLocalStorage("theme", "light");

    function toggleTheme() {
    setTheme(theme => {
        if (theme === "light") {
        return "dark";
    } else {
        return "light";
    }
    });
}
return(
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
    {children}
</ThemeContext.Provider>
)
}
export { ThemeContext, ThemeProvider };