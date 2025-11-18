import { useState } from "react";

export default function FormAuteur({ onSubmit, initialData }) {
  const [nom, setNom] = useState(initialData?.nom || "");
  const [prenom, setPrenom] = useState(initialData?.prenom || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ nom, prenom });
    setNom("");
    setPrenom("");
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
        <label>Prénom</label>
        <input
          type="text"
          className="form-control"
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="btn btn-primary">Enregistrer</button>
    </form>
  );
}
