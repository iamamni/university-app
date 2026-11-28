import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="panel">
      <h1>404</h1>
      <p>Oups ! Cette page n'existe pas.</p>
      <Link className="btn-link" to="/">Retour à l'accueil</Link>
    </section>
  );
}

export default NotFound;