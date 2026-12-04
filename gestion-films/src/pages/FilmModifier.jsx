import { useParams, useNavigate } from 'react-router-dom';
import { useFilms } from '../context/FilmsContext';
import FilmForm from '../components/FilmForm';

export default function FilmModifier() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getFilmById, updateFilm, loading } = useFilms();

  const film = getFilmById(id);

  if (loading) return <p>Chargement...</p>;
  if (!film) return <h2>Film introuvable</h2>;

  const handleUpdate = async (updatedData) => {
    await updateFilm(film.id, updatedData);
    alert("Film modifié avec succès !");
    navigate(`/films/${film.id}`); // Redirect to details
  };

  return (
    <div>
      <h1>Modifier le film</h1>
      <FilmForm 
        initialData={film} 
        onSubmit={handleUpdate} 
        buttonText="Enregistrer les modifications" 
      />
    </div>
  );
}