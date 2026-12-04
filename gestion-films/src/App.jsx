import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Accueil from './pages/Accueil';
import FilmsListe from './pages/FilmsListe';
import FilmDetails from './pages/FilmDetails';
import FilmAjouter from './pages/FilmAjouter';
import FilmModifier from './pages/FilmModifier';
import Favoris from './pages/Favoris';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <>
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/films" element={<FilmsListe />} />
          <Route path="/films/ajouter" element={<FilmAjouter />} />
          <Route path="/films/modifier/:id" element={<FilmModifier />} />
          <Route path="/films/:id" element={<FilmDetails />} />
          <Route path="/favoris" element={<Favoris />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}