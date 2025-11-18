import axios from "axios";

const API_URL = "http://localhost:8080/api/auteurs"; // URL de ton backend Spring Boot

// Récupérer tous les auteurs
export const getAuteurs = () => {
  return axios.get(API_URL);
};

// Créer un nouvel auteur
export const createAuteur = (data) => {
  return axios.post(API_URL, data);
};

// Mettre à jour un auteur existant
export const updateAuteur = (id, data) => {
  return axios.put(`${API_URL}/${id}`, data);
};

// Supprimer un auteur
export const deleteAuteur = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};
