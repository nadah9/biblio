import { useEffect, useState } from "react";
import FormBibliotheque from "../components/FormBibliotheque";

// Simulation d'un service backend
const fakeAPI = {
  data: [],
  getAll: () => Promise.resolve({ data: fakeAPI.data }),
  create: (item) => { fakeAPI.data.push({ id: Date.now(), ...item }); return Promise.resolve(); },
  update: (id, item) => {
    fakeAPI.data = fakeAPI.data.map(b => b.id === id ? { ...b, ...item } : b);
    return Promise.resolve();
  },
  delete: (id) => {
    fakeAPI.data = fakeAPI.data.filter(b => b.id !== id);
    return Promise.resolve();
  }
};

export default function Bibliotheques() {
  const [bibliotheques, setBibliotheques] = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchBibliotheques = async () => {
    const res = await fakeAPI.getAll();
    setBibliotheques(res.data);
  };

  useEffect(() => { fetchBibliotheques(); }, []);

  const handleCreate = async (data) => {
    if (editing) {
      await fakeAPI.update(editing.id, data);
      setEditing(null);
    } else {
      await fakeAPI.create(data);
    }
    fetchBibliotheques();
  };

  const handleEdit = (bib) => setEditing(bib);
  const handleDelete = async (id) => { await fakeAPI.delete(id); fetchBibliotheques(); };

  return (
    <div className="container mt-4">
      <h2>Bibliothèques</h2>
      <FormBibliotheque onSubmit={handleCreate} initialData={editing}/>
      <table className="table mt-4">
        <thead>
          <tr><th>ID</th><th>Nom</th><th>Adresse</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {bibliotheques.map(b => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.nom}</td>
              <td>{b.adresse}</td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(b)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(b.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
