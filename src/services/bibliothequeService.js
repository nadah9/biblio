import axios from "axios";
const API_URL = "http://localhost:8080/api/bibliotheques";

export const getBibliotheques = () => axios.get(API_URL);
export const createBibliotheque = (data) => axios.post(API_URL, data);
export const updateBibliotheque = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteBibliotheque = (id) => axios.delete(`${API_URL}/${id}`);
