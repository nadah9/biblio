import { useEffect, useState } from "react";
import { getLivres, createLivre, updateLivre, deleteLivre } from "../services/livreService";
import FormLivre from "../components/FormLivre"; // form component

export default function Livres() {  // <-- page component renamed
  const [livres, setLivres] = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchLivres = async () => {
    const res = await getLivres();
    setLivres(res.data);
  };

  useEffect(() => { fetchLivres(); }, []);

  const handleCreate = async (data) => {
    if (editing) {
      await updateLivre(editing.id, data);
      setEditing(null);
    } else {
      await createLivre(data);
    }
    fetchLivres();
  };

  const handleEdit = (livre) => setEditing(livre);
  const handleDelete = async (id) => { await deleteLivre(id); fetchLivres(); };

  return (
    <div className="container">
      <h2>Livres</h2>
      <FormLivre onSubmit={handleCreate} initialData={editing} />
      <table className="table mt-4">
        <thead>
          <tr><th>ID</th><th>Titre</th><th>Auteur</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {livres.map(l => (
            <tr key={l.id}>
              <td>{l.id}</td>
              <td>{l.titre}</td>
              <td>{l.auteur?.nom} {l.auteur?.prenom}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(l)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(l.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
