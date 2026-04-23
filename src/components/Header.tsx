import { Link } from "react-router";
import style from "./Header.module.css";
import { useTheme } from "../context/ThemeContext";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={style.header}>
      <h1>Star Wars Explorer</h1>
      <nav>
        <ul>
          <li>
            <Link to="/">Accueil</Link>
          </li>
          <li>
            <Link to="/films">Films</Link>
          </li>
          <li>
            <Link to="/personnages">Personnages</Link>
          </li>
          <li>
            <Link to="/planetes">Planètes</Link>
          </li>
        </ul>

        <button type="button" onClick={toggleTheme}>
          {theme === "Light" ? "Dark" : "Light"}
        </button>
      </nav>
    </header>
  );
}

