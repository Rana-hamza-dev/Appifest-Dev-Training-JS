import { useContext } from "react";
import { ThemeContext } from "../context/themeContext.jsx";
function Header() {
    const { theme, toggleTheme } = useContext(ThemeContext);
    return(
<header>
<button onClick={toggleTheme}>{theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}</button>

<h2>GameTech Store</h2>
<p>Your one-Stop Gaming Store</p>

</header>

    )
}
export default Header;