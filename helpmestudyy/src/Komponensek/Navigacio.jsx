import { NavLink } from "react-router-dom";

export function Navigacio() {
  return (
    <nav>
      <ul>
        <NavLink to="/regisztracio">Regisztráció</NavLink>
        <NavLink to="/belepes">Bejelentkezés</NavLink>
        <NavLink to="/Profil">Profil</NavLink>
        <NavLink to="/">Főoldal</NavLink>
      </ul>
    </nav>
  );
}