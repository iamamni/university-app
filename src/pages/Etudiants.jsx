import { useState, useContext } from "react";
import { StudentContext } from "../context/StudentContext";
import StudentCard from "../components/StudentCard.jsx";
import StudentForm from "../components/StudentForm.jsx";
import "./Etudiants.css";

function Etudiants() {
  const { etudiants, setEtudiants } = useContext(StudentContext);

  const [recherche, setRecherche] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  function ajouterEtudiant(nouvelEtudiant) {
    setEtudiants((anciens) => [...anciens, { ...nouvelEtudiant, id: Date.now() }]);
    setAfficherFormulaire(false);
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciens) => anciens.filter((e) => e.id !== id));
    if (etudiantAModifier?.id === id) fermerFormulaire();
  }

  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
    setAfficherFormulaire(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function enregistrerModification(etudiantModifie) {
    setEtudiants((anciens) =>
      anciens.map((e) =>
        e.id === etudiantAModifier.id ? { ...etudiantModifie, id: e.id } : e
      )
    );
    fermerFormulaire();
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
    </section>
  );
}

export default Etudiants;