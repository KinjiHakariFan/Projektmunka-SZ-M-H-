import { useNavigate } from 'react-router-dom';
import { AuthNavbar } from './AuthNavbar';
import './Fooldal.css';

export function Fooldal() {
  const navigate = useNavigate();

  return (
    <>
      <AuthNavbar variant="public" />
      <main className="home-page">
        <section className="home-hero">
          <span className="project-badge">Vizsgaremek · 2026/2027</span>
          <h1>
            Tanuljunk együtt a <span>HelpMeStudy</span> segítségével!
          </h1>
          <p>
            Kérj segítséget egy diáktársadtól, vagy oszd meg a tudásodat
            másokkal.
          </p>
          <button
            type="button"
            className="home-register-button"
            onClick={() => navigate('/regisztracio')}
          >
            Csatlakozom
          </button>
        </section>
      </main>
    </>
  );
}