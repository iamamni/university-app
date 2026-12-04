import { useNavigate } from 'react-router-dom';
import { useFilms } from '../context/FilmsContext';
import FilmForm from '../components/FilmForm';

export default function FilmAjouter() {
  const { addFilm } = useFilms();
  const navigate = useNavigate();

  const handleAdd = async (newFilm) => {
    await addFilm(newFilm);
    alert("Film ajouté avec succès !");
    navigate('/films'); // Redirect to list
  };

  return (
    <div>
      <h1>Ajouter un film</h1>
      <FilmForm onSubmit={handleAdd} buttonText="Ajouter le film" />
    </div>
  );
}