import { Link } from 'react-router-dom';

export default function Accueil() {
  return (
    <div className="home-page">
      <h1>Bienvenue sur CineApp 🍿</h1>
      <p>Votre catalogue de films ultime. Découvrez, ajoutez et gérez vos films préférés.</p>
      <Link to="/films" className="btn">Découvrir les films</Link>
    </div>
  );
}