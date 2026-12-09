import { Routes, Route } from 'react-router-dom';
import { Belepes } from './Komponensek/Belepes';
import { Regisztracio } from './Komponensek/Regisztracio';
import { Fooldal } from './Komponensek/Fooldal';
import { Bejelentkezett } from './Komponensek/Bejelentkezett';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Fooldal />} />
      <Route path="/belepes" element={<Belepes />} />
      <Route path="/regisztracio" element={<Regisztracio />} />
      <Route path="/bejelentkezett" element={<Bejelentkezett />} />
      <Route
        path="/segitsegkeresek"
        element={<Bejelentkezett page="segitsegkeresek" />}
      />
      <Route path="/uj-letrehozas" element={<Bejelentkezett page="uj" />} />
      <Route path="/profil" element={<Bejelentkezett page="profil" />} />
      <Route path="*" element={<Fooldal />} />
    </Routes>
  );
}

export default App;
