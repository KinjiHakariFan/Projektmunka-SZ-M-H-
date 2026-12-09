import { useNavigate } from "react-router-dom";
import { AuthNavbar } from "./AuthNavbar";
import "./style.css";

export function Belepes() {
  const navigate = useNavigate();

  return (
    <>
      <AuthNavbar variant="login" />
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h2>Bejelentkezés</h2>
            <p>Lépj be a diákigazolvány számoddal</p>
          </div>

          <form onSubmit={(event) => {
            event.preventDefault();
            navigate("/");
          }}>
            <div className="form-group">
              <label>Diákigazolvány szám</label>
              <input
                type="text"
                className="form-input"
                placeholder="7XXXXXXXXXX"
              />
            </div>

            <div className="form-group">
              <label>Jelszó</label>
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
              />
            </div>

            <button type="submit" className="auth-btn">
              Belépés
            </button>
          </form>

          <div className="auth-footer">
            Nincs még fiókod?{" "}
            <button
              type="button"
              className="auth-link"
              onClick={() => navigate("/regisztracio")}
            >
              Regisztrálj itt!
            </button>
          </div>
        </div>
      </div>
    </>
  );
}