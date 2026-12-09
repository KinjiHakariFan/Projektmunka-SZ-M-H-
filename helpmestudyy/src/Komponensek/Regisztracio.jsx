import { useNavigate } from "react-router-dom";
import { AuthNavbar } from "./AuthNavbar";
import "./style.css";

export function Regisztracio() {
  const navigate = useNavigate();

  return (
    <>
      <AuthNavbar variant="register" />
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <h2>Regisztráció</h2>
            <p>Hozd létre tanulói profilodat</p>
          </div>

          <form onSubmit={(event) => {
            event.preventDefault();
            navigate("/");
          }}>
            <div className="form-group">
              <label>Teljes név</label>
              <input
                type="text"
                className="form-input"
                placeholder="Pl. Kiss Anna"
              />
            </div>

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

            <div className="form-group">
              <label>Évfolyam</label>
              <select className="form-select">
                <option>9. Évfolyam</option>
                <option>10. Évfolyam</option>
                <option>11. Évfolyam</option>
                <option>12. Évfolyam</option>
                <option>13. Évfolyam</option>
              </select>
            </div>

            <div className="form-group">
              <label>Tantárgyak, amikben erős vagy (szívesen segítesz)</label>
              <div className="subject-grid">
                <span className="subject-tag selected-strong">Matematika</span>
                <span className="subject-tag">Magyar</span>
                <span className="subject-tag">Történelem</span>
                <span className="subject-tag selected-strong">Angol</span>
                <span className="subject-tag">Fizika</span>
                <span className="subject-tag">Informatika</span>
              </div>
            </div>

            <div className="form-group">
              <label>Tantárgyak, amikben támogatásra van szükséged</label>
              <div className="subject-grid">
                <span className="subject-tag">Matematika</span>
                <span className="subject-tag">Magyar</span>
                <span className="subject-tag selected-weak">Történelem</span>
                <span className="subject-tag">Angol</span>
                <span className="subject-tag selected-weak">Fizika</span>
                <span className="subject-tag">Informatika</span>
              </div>
            </div>

            <button type="submit" className="auth-btn">
              Profil létrehozása
            </button>
          </form>

          <div className="auth-footer">
            Már van fiókod?{" "}
            <button
              type="button"
              className="auth-link"
              onClick={() => navigate("/belepes")}
            >
              Jelentkezz be!
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
