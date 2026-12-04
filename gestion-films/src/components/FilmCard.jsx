import { Link } from 'react-router-dom';
import { useFavoris } from '../context/FavorisContext';
import { getPosterUrl } from '../utils/posterHelper'; 

export default function FilmCard({ film }) {
  const { toggleFavori, isFavori } = useFavoris();

  return (
    <div className="film-card">
      {/* MAKE SURE IT USES getPosterUrl */}
      <img src={getPosterUrl(film)} alt={film.titre} className="film-poster" />
      <div className="film-info">
        <h3>{film.titre}</h3>
        <p className="film-meta">{film.genre} • {film.annee}</p>
        <p className="film-rating">⭐ {film.note}/10</p>
        <div className="card-actions">
          <Link to={`/films/${film.id}`} className="btn">Détails</Link>
          <button onClick={() => toggleFavori(film.id)} className="btn-heart">
            {isFavori(film.id) ? '❤️' : '🤍'}
          </button>
        </div>
      </div>
    </div>
  );
}