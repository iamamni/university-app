import { useState, useContext, useEffect } from "react";
import { StudentContext } from "../context/StudentContext";
import StudentCard from "../components/StudentCard.jsx";
import StudentForm from "../components/StudentForm.jsx";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../services/studentService";
import "./Etudiants.css";

function Etudiants() {
  const { etudiants, setEtudiants } = useContext(StudentContext);

  const [recherche, setRecherche] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Charger les étudiants depuis le backend
  useEffect(() => {
    async function loadStudents() {
      try {
        setLoading(true);
        setError("");
        const data = await getStudents();
        setEtudiants(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
    loadStudents();
  }, [setEtudiants]);

  // Ajouter (POST)
  async function ajouterEtudiant(nouvelEtudiant) {
    try {
      const etudiantAjoute = await addStudent(nouvelEtudiant);
      setEtudiants((anciens) => [...anciens, etudiantAjoute]);
      setAfficherFormulaire(false);
    } catch (error) {
      setError(error.message);
    }
  }

  // Supprimer (DELETE)
  async function supprimerEtudiant(id) {
    try {
      await deleteStudent(id);
      setEtudiants((anciens) => anciens.filter((etudiant) => etudiant.id !== id));
      if (etudiantAModifier?.id === id) fermerFormulaire();
    } catch (error) {
      setError(error.message);
    }
  }

  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
    setAfficherFormulaire(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Modifier (PUT)
  async function enregistrerModification(etudiantModifie) {
    try {
      const etudiantMisAJour = await updateStudent(etudiantAModifier.id, etudiantModifie);
      setEtudiants((anciens) =>
        anciens.map((etudiant) =>
          etudiant.id === etudiantMisAJour.id ? etudiantMisAJour : etudiant
        )
      );
      setEtudiantAModifier(null);
      setAfficherFormulaire(false);
    } catch (error) {
      setError(error.message);
    }
  }

  function fermerFormulaire() {
    setEtudiantAModifier(null);
    setAfficherFormulaire(false);
  }

  const etudiantsFiltres = etudiants.filter((e) =>
    e.filiere.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <section className="etudiants">
      <h1>Gestion des étudiants</h1>

      <div className="actions">
        <button
          className="btn-toggle"
          onClick={() => (afficherFormulaire ? fermerFormulaire() : setAfficherFormulaire(true))}
        >
          {afficherFormulaire ? "× Fermer le formulaire" : "+ Ajouter un étudiant"}
        </button>
      </div>

      {afficherFormulaire && (
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
          onAjouterEtudiant={ajouterEtudiant}
          etudiantAModifier={etudiantAModifier}
          onModifierEtudiant={enregistrerModification}
          onAnnuler={fermerFormulaire}
        />
      )}

      <div className="actions">
        <input
          type="text"
          className="search"
          placeholder="Rechercher par filière..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      {loading && <p className="info">Chargement...</p>}
      {error && <p className="info erreur">{error}</p>}

      {!loading && !error && (
        <div className="liste">
          {etudiantsFiltres.length === 0 && <p className="vide">Aucun étudiant trouvé.</p>}

          {etudiantsFiltres.map((etudiant) => (
            <StudentCard
              key={etudiant.id}
              id={etudiant.id}
              prenom={etudiant.prenom}
              nom={etudiant.nom}
              email={etudiant.email}
              telephone={etudiant.telephone}
              filiere={etudiant.filiere}
              anneeEtude={etudiant.anneeEtude}
              groupe={etudiant.groupe}
              ville={etudiant.ville}
              image={etudiant.image}
              onSupprimer={() => supprimerEtudiant(etudiant.id)}
              onModifier={() => modifierEtudiant(etudiant)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Etudiants;