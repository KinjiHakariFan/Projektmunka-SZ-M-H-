import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export function AuthNavbar({ variant = "public" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const goTo = (path) => {
    setMenuOpen(false);
    navigate(path);
  };

  return (
    <nav className="auth-navbar">
      <div className="nav-spacer" />
      <div className="nav-center">
        {variant === "public" && (
          <>
            <button type="button" className="nav-link" onClick={() => goTo("/regisztracio")}>Regisztráció</button>
            <button type="button" className="nav-link" onClick={() => goTo("/belepes")}>Bejelentkezés</button>
          </>
        )}
        {variant === "login" && (
          <button type="button" className="nav-link" onClick={() => goTo("/")}>Főoldal</button>
        )}
        {variant === "register" && (
          <button type="button" className="nav-link" onClick={() => goTo("/")}>Főoldal</button>
        )}
        {variant === "logged-in" && (
          <>
            <button type="button" className="nav-link" onClick={() => goTo("/segitsegkeresek")}>Segítségkérések</button>
            <button type="button" className="nav-link" onClick={() => goTo("/uj-letrehozas")}>Új létrehozás</button>
          </>
        )}
      </div>

      <div className="nav-right">
        <button
          type="button"
          className="hamburger-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menü"
          aria-expanded={menuOpen}
        >
          ☰
        </button>
        {menuOpen && (
          <div className="dropdown-menu">
            <button
              type="button"
              className="dropdown-item"
              onClick={() => setDarkMode((current) => !current)}
            >
              {darkMode ? "☀️ Világos mód" : "🌙 Sötét mód"}
            </button>
            {variant === "logged-in" && (
              <>
                <div className="dropdown-divider" />
                <button type="button" className="dropdown-item" onClick={() => goTo("/profil")}>
                  👤 Profil
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}