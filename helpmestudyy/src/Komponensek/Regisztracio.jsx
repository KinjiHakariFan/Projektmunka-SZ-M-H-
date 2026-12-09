import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthNavbar } from "./AuthNavbar";
import "./style.css";

const subjectGroups = [
  {
    name: "Reál tantárgyak",
    subjects: ["Matematika", "Fizika", "Kémia", "Biológia", "Informatika"],
  },
  {
    name: "Humán tantárgyak",
    subjects: ["Magyar", "Történelem", "Angol", "Földrajz"],
  },
];

export function Regisztracio() {
  const navigate = useNavigate();
  const [strongSubjects, setStrongSubjects] = useState(["Matematika", "Angol"]);
  const [supportSubjects, setSupportSubjects] = useState(["Történelem", "Fizika"]);

  const toggleSubject = (subject, setSelectedSubjects) => {
    setSelectedSubjects((currentSubjects) =>
      currentSubjects.includes(subject)
        ? currentSubjects.filter((currentSubject) => currentSubject !== subject)
        : [...currentSubjects, subject]
    );
  };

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
              <div className="subject-grid" role="group" aria-label="Erős tantárgyak">
                {subjectGroups.map((group) => (
                  <div className="subject-category" key={group.name}>
                    <h3 className="subject-category-title">{group.name}</h3>
                    <div className="subject-category-options">
                      {group.subjects.map((subject) => {
                        const selected = strongSubjects.includes(subject);
                        return (
                          <button
                            key={subject}
                            type="button"
                            className={`subject-tag${selected ? " selected-strong" : ""}`}
                            aria-pressed={selected}
                            onClick={() => toggleSubject(subject, setStrongSubjects)}
                          >
                            {subject}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Tantárgyak, amikben támogatásra van szükséged</label>
              <div className="subject-grid" role="group" aria-label="Tantárgyak, amelyekben támogatásra van szükség">
                {subjectGroups.map((group) => (
                  <div className="subject-category" key={group.name}>
                    <h3 className="subject-category-title">{group.name}</h3>
                    <div className="subject-category-options">
                      {group.subjects.map((subject) => {
                        const selected = supportSubjects.includes(subject);
                        return (
                          <button
                            key={subject}
                            type="button"
                            className={`subject-tag${selected ? " selected-weak" : ""}`}
                            aria-pressed={selected}
                            onClick={() => toggleSubject(subject, setSupportSubjects)}
                          >
                            {subject}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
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
