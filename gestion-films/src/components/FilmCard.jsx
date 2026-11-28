import { Link } from 'react-router-dom';
import { useFavoris } from '../context/FavorisContext';

export default function FilmCard({ film }) {
  const { toggleFavori, isFavori } = useFavoris();

  return (
    <div className="film-card">
  <img 
  src={film.affiche} 
  alt={film.titre} 
  className="film-poster" 
  onError={(e) => {
    e.target.onerror = null; 
    e.target.src = 'https://via.placeholder.com/300x450?text=Pas+d\'affiche';
  }}
/>
      <div className="film-info">
        <h3>{film.titre}</h3>
        <p>{film.genre} • {film.annee}</p>
        <p>⭐ {film.note}/10</p>
        <div className="card-actions">
          <Link to={`/films/${film.id}`} className="btn">Voir les détails</Link>
          <button onClick={() => toggleFavori(film.id)} className="btn-heart">
            {isFavori(film.id) ? '❤️' : '🤍'}
          </button>
        </div>
      </div>
    </div>
  );
}