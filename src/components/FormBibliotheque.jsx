import { useState, useEffect } from "react";

// FormBibliotheque.jsx
export default function FormBibliotheque({ onSubmit, initialData }) { 
  const [nom, setNom] = useState("");
  const [adresse, setAdresse] = useState("");

  // Pour remplir le formulaire si on édite
  useEffect(() => {
    if (initialData) {
      setNom(initialData.nom);
      setAdresse(initialData.adresse);
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ nom, adresse });
    setNom(""); 
    setAdresse("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label>Nom</label>
        <input
          type="text"
          className="form-control"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label>Adresse</label>
        <input
          type="text"
          className="form-control"
          value={adresse}
          onChange={(e) => setAdresse(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="btn btn-primary">
        Enregistrer
      </button>
    </form>
  );
}
