import axios from "axios";
const API_URL = "http://localhost:8080/api/livres";

export const getLivres = () => axios.get(API_URL);
export const createLivre = (data) => axios.post(API_URL, data);
export const updateLivre = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteLivre = (id) => axios.delete(`${API_URL}/${id}`);


