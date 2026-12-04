import { useFilms } from '../context/FilmsContext';
import { useFavoris } from '../context/FavorisContext';
import FilmCard from '../components/FilmCard';

export default function Favoris() {
  const { films, loading } = useFilms();
  const { favoris } = useFavoris();

  if (loading) return <p>Chargement...</p>;

  // THE FIX: We map both to String() so "1" equals 1
  const filmsFavoris = films.filter(film => 
    favoris.map(String).includes(String(film.id))
  );

  return (
    <div>
      <h1 style={{ textAlign: 'center', marginTop: '30px', marginBottom: '30px' }}>Mes Favoris ❤️</h1>
      
      {filmsFavoris.length === 0 ? (
        <p className="no-results">Vous n'avez pas encore ajouté de films à vos favoris.</p>
      ) : (
        <div className="films-grid">
          {filmsFavoris.map(film => <FilmCard key={film.id} film={film} />)}
        </div>
      )}
    </div>
  );
}