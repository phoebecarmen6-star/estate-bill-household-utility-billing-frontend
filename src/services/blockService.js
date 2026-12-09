import api from '../api/api';

export const getAllBlocks =  () => api.get("/blocks/all");
export const getFreeBlocks =  () => api.get("/blocks/free");
export const createBlock = (data) => api.post("/blocks/save", data);
export const updateBlock = (id, data) => api.put(`/blocks/update/${id}`, data);
export const deleteBlock = (id) => api.delete(`/blocks/delete/${id}`);