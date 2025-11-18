import { useState, useEffect } from "react";
import { getAuteurs } from "../services/auteurServiceNew";
import { getBibliotheques } from "../services/bibliothequeService";

export default function FormLivre({ onSubmit, initialData }) {
  const [titre, setTitre] = useState(initialData?.titre || "");
  const [isbn, setIsbn] = useState(initialData?.isbn || "");
  const [auteurId, setAuteurId] = useState(initialData?.auteur?.id || "");
  const [bibliothequeId, setBibliothequeId] = useState(initialData?.bibliotheque?.id || "");

  const [auteurs, setAuteurs] = useState([]);
  const [bibliotheques, setBibliotheques] = useState([]);

  useEffect(() => {
    getAuteurs().then(res => setAuteurs(res.data));
    getBibliotheques().then(res => setBibliotheques(res.data));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      titre,
      isbn,
      auteur: { id: auteurId },
      bibliotheque: { id: bibliothequeId }
    };
    onSubmit(data);
    setTitre(""); setIsbn(""); setAuteurId(""); setBibliothequeId("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label>Titre</label>
        <input type="text" className="form-control" value={titre} onChange={e => setTitre(e.target.value)} required />
      </div>
      <div className="mb-3">
        <label>ISBN</label>
        <input type="text" className="form-control" value={isbn} onChange={e => setIsbn(e.target.value)} required />
      </div>
      <div className="mb-3">
        <label>Auteur</label>
        <select className="form-select" value={auteurId} onChange={e => setAuteurId(e.target.value)} required>
          <option value="">-- Sélectionnez un auteur --</option>
          {auteurs.map(a => <option key={a.id} value={a.id}>{a.nom} {a.prenom}</option>)}
        </select>
      </div>
      <div className="mb-3">
        <label>Bibliothèque</label>
        <select className="form-select" value={bibliothequeId} onChange={e => setBibliothequeId(e.target.value)} required>
          <option value="">-- Sélectionnez une bibliothèque --</option>
          {bibliotheques.map(b => <option key={b.id} value={b.id}>{b.nom}</option>)}
        </select>
      </div>
      <button type="submit" className="btn btn-primary">Enregistrer</button>
    </form>
  );
}
 