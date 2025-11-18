import { useEffect, useState } from "react";
import { getAuteurs, createAuteur, updateAuteur, deleteAuteur } from "../services/auteurServiceNew";
import FormAuteur from "../components/FormAuteur";

export default function Auteurs() {
  const [auteurs, setAuteurs] = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchAuteurs = async () => {
    const res = await getAuteurs();
    setAuteurs(res.data);
  };

  useEffect(() => { fetchAuteurs(); }, []);

  const handleCreate = async (data) => {
    if (editing) {
      await updateAuteur(editing.id, data);
      setEditing(null);
    } else {
      await createAuteur(data);
    }
    fetchAuteurs();
  };

  const handleEdit = (auteur) => setEditing(auteur);
  const handleDelete = async (id) => { await deleteAuteur(id); fetchAuteurs(); };

  return (
    <div className="container">
      <h2>Auteurs</h2>
      <FormAuteur onSubmit={handleCreate} initialData={editing}/>
      <table className="table mt-4">
        <thead>
          <tr><th>ID</th><th>Nom</th><th>Prénom</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {auteurs.map(a => (
            <tr key={a.id}>
              <td>{a.id}</td>
              <td>{a.nom}</td>
              <td>{a.prenom}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(a)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(a.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
