import { useParams, useNavigate, Link } from 'react-router-dom';
import { useFilms } from '../context/FilmsContext';
import { useFavoris } from '../context/FavorisContext';

export default function FilmDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getFilmById, removeFilm, loading } = useFilms();
  const { toggleFavori, isFavori } = useFavoris();

  const film = getFilmById(id);

  // Wait for context to load before deciding it's not found
  if (loading) return <p>Chargement...</p>;

  if (!film) {
    return (
      <div className="not-found-msg">
        <h2>Film introuvable</h2>
        <p>Le film avec l'ID {id} n'existe pas.</p>
        <Link to="/films" className="btn">Retour à la liste</Link>
      </div>
    );
  }

  const handleDelete = async () => {
    // Confirmation popup
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer le film "${film.titre}" ?`)) {
      await removeFilm(film.id);
      navigate('/films'); // Redirect after deletion
    }
  };

  return (
    <div className="film-details">
      <img 
        src={film.affiche} 
        alt={film.titre} 
        className="details-poster" 
        onError={(e) => {
          e.target.onerror = null; 
          e.target.src = 'https://via.placeholder.com/300x450?text=Pas+d\'affiche';
        }}
      />
      
      <div className="details-info">
        <div className="details-header">
          <h1>{film.titre}</h1>
          <button onClick={() => toggleFavori(film.id)} className="btn-heart">
            {isFavori(film.id) ? '❤️' : '🤍'}
          </button>
        </div>

        <p><strong>Réalisateur :</strong> {film.realisateur}</p>
        <p><strong>Genre :</strong> {film.genre}</p>
        <p><strong>Année de sortie :</strong> {film.annee}</p>
        <p><strong>Durée :</strong> {film.duree} minutes</p>
        <p><strong>Note :</strong> ⭐ {film.note}/10</p>

        <div className="details-actions">
          <Link to={`/films/modifier/${film.id}`} className="btn btn-edit">Modifier</Link>
          <button onClick={handleDelete} className="btn btn-delete">Supprimer</button>
        </div>
      </div>
    </div>
  );
}