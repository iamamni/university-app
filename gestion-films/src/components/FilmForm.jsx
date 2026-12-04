import { useState } from 'react';

export default function FilmForm({ initialData, onSubmit, buttonText }) {
  // If editing, fill the fields with initialData. Otherwise, empty.
  const [formData, setFormData] = useState(initialData || {
    titre: '', realisateur: '', genre: '', annee: '', duree: '', note: '', affiche: ''
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    const currentYear = new Date().getFullYear();

    if (!formData.titre.trim()) newErrors.titre = "Le titre est obligatoire.";
    if (!formData.realisateur.trim()) newErrors.realisateur = "Le réalisateur est obligatoire.";
    if (!formData.genre.trim()) newErrors.genre = "Le genre est obligatoire.";
    
    const annee = Number(formData.annee);
    if (!formData.annee || isNaN(annee) || annee < 1888 || annee > currentYear) {
      newErrors.annee = `L'année doit être comprise entre 1888 et ${currentYear}.`;
    }

    const duree = Number(formData.duree);
    if (!formData.duree || isNaN(duree) || duree <= 0) {
      newErrors.duree = "La durée doit être un nombre strictement positif.";
    }

    const note = Number(formData.note);
    if (formData.note === '' || isNaN(note) || note < 0 || note > 10) {
      newErrors.note = "La note doit être comprise entre 0 et 10.";
    }

    // Basic URL validation
    if (formData.affiche && !formData.affiche.startsWith('http')) {
      newErrors.affiche = "L'affiche doit être une URL valide (commençant par http).";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Returns true if no errors
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Convert string inputs to numbers for the API
      onSubmit({
        ...formData,
        annee: Number(formData.annee),
        duree: Number(formData.duree),
        note: Number(formData.note)
      });
    }
  };

  return (
    <form className="film-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Titre *</label>
        <input type="text" name="titre" value={formData.titre} onChange={handleChange} />
        {errors.titre && <span className="error-msg">{errors.titre}</span>}
      </div>

      <div className="form-group">
        <label>Réalisateur *</label>
        <input type="text" name="realisateur" value={formData.realisateur} onChange={handleChange} />
        {errors.realisateur && <span className="error-msg">{errors.realisateur}</span>}
      </div>

      <div className="form-group">
        <label>Genre *</label>
        <select name="genre" value={formData.genre} onChange={handleChange}>
          <option value="">Sélectionnez un genre</option>
          <option value="Action">Action</option>
          <option value="Comédie">Comédie</option>
          <option value="Drame">Drame</option>
          <option value="Science-fiction">Science-fiction</option>
          <option value="Horreur">Horreur</option>
        </select>
        {errors.genre && <span className="error-msg">{errors.genre}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Année *</label>
          <input type="number" name="annee" value={formData.annee} onChange={handleChange} />
          {errors.annee && <span className="error-msg">{errors.annee}</span>}
        </div>

        <div className="form-group">
          <label>Durée (minutes) *</label>
          <input type="number" name="duree" value={formData.duree} onChange={handleChange} />
          {errors.duree && <span className="error-msg">{errors.duree}</span>}
        </div>

        <div className="form-group">
          <label>Note (0-10) *</label>
          <input type="number" step="0.1" name="note" value={formData.note} onChange={handleChange} />
          {errors.note && <span className="error-msg">{errors.note}</span>}
        </div>
      </div>

      <div className="form-group">
        <label>URL de l'affiche</label>
        <input type="text" name="affiche" value={formData.affiche} onChange={handleChange} placeholder="https://..." />
        {errors.affiche && <span className="error-msg">{errors.affiche}</span>}
      </div>

      <button type="submit" className="btn">{buttonText}</button>
    </form>
  );
}