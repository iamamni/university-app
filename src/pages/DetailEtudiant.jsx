import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";
import defaultImage from "../assets/react.svg";
import "./DetailEtudiant.css";

function DetailEtudiant() {
  const { id } = useParams();
  const { etudiants } = useContext(StudentContext);

  const etudiant = etudiants.find((e) => e.id === Number(id));

  if (!etudiant) {
    return (
      <section className="panel">
        <h2>Étudiant introuvable !</h2>
        <Link className="btn-link" to="/etudiants">← Retour à la liste</Link>
      </section>
    );
  }

  return (
    <section className="panel detail-etudiant">
      <Link className="retour-link" to="/etudiants">← Retour à la liste</Link>

      <h2>Détails de l'étudiant</h2>
      <img src={etudiant.image || defaultImage} alt="Photo de l'étudiant" />

      <div className="infos">
        <p><strong>Nom :</strong> {etudiant.nom}</p>
        <p><strong>Prénom :</strong> {etudiant.prenom}</p>
        <p><strong>Email :</strong> {etudiant.email}</p>
        <p><strong>Téléphone :</strong> {etudiant.telephone}</p>
        <p><strong>Filière :</strong> {etudiant.filiere}</p>
        <p><strong>Année :</strong> {etudiant.anneeEtude || "Non renseignée"}</p>
        <p><strong>Groupe :</strong> {etudiant.groupe || "Non renseigné"}</p>
        <p><strong>Ville :</strong> {etudiant.ville || "Non renseignée"}</p>
      </div>
    </section>
  );
}

export default DetailEtudiant;