import { useState } from 'react';
import { useFilms } from '../context/FilmsContext';
import FilmCard from '../components/FilmCard';

export default function FilmsListe() {
  const { films, loading, error } = useFilms();
  const [search, setSearch] = useState('');
  const [genreFilter, setGenreFilter] = useState('Tous');

  if (loading) return <p>Chargement des films...</p>;
  if (error) return <p>Erreur : {error}. Vérifiez que l'API est lancée.</p>;

  // Extract unique genres
  const genres = ['Tous', ...new Set(films.map(f => f.genre))];

  const filteredFilms = films.filter(film => {
    const matchSearch = film.titre.toLowerCase().includes(search.toLowerCase());
    const matchGenre = genreFilter === 'Tous' || film.genre === genreFilter;
    return matchSearch && matchGenre;
  });

  return (
    <div>
      <h1 style={{ textAlign: 'center', marginTop: '30px' }}>Nos Films</h1>
      <div className="filters">
        <input 
          type="text" 
          placeholder="Rechercher un film par titre..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={genreFilter} onChange={(e) => setGenreFilter(e.target.value)}>
          {genres.map(g => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>

      {filteredFilms.length === 0 ? (
        <p className="no-results">Aucun film ne correspond à votre recherche.</p>
      ) : (
        <div className="films-grid">
          {filteredFilms.map(film => <FilmCard key={film.id} film={film} />)}
        </div>
      )}
    </div>
  );
}