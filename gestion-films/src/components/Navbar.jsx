 import { Link, NavLink } from 'react-router-dom';
import { useFavoris } from '../context/FavorisContext';

export default function Navbar() {
  const { count } = useFavoris();
  
  return (
    <nav className="navbar">
      <Link to="/" className="logo">🎬 CineApp</Link>
      <div className="nav-links">
        <NavLink to="/films">Films</NavLink>
        <NavLink to="/films/ajouter">Ajouter un film</NavLink>
        <NavLink to="/favoris">Favoris ({count})</NavLink>
      </div>
    </nav>
  );
}