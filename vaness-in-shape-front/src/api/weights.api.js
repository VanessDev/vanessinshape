import api from "./axios";

// Ajouter une pesée
export const addWeight = (data) => api.post("/weights", data);

// ✅ Récupérer MES pesées (route réelle du back)
export const getMyWeights = () => api.get("/weights/me");

// ✅ Stats
export const getMyStats = () => api.get("/weights/me/stats");

// Supprimer une pesée
export const deleteWeight = (id) => api.delete(`/weights/${id}`);
