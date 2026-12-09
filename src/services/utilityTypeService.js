import api from '../api/api';

export const getAllUtilityTypes =  () => api.get("/utility-types/all");
export const createUtilityType = (data) => api.post("/utility-types/save", data); 
export const updateUtilityType = (id, data) => api.put(`/utility-types/update/${id}`, data);
export const deleteUtilityType = (id) => api.delete(`/utility-types/delete/${id}`);