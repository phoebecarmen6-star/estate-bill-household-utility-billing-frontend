import api from '../api/api';

export const getAllHouseholds =  () => api.get("/households/all");
export const searchHouseholds =  (ownerLastName) => api.get("/households/by-owner-last-name", { params: { ownerLastName } });
export const getHouseholdOfMeterReader = (meterReaderId) => api.get(`/households/by-meter-reader/${meterReaderId}`);
export const createHousehold = (data) => api.post("/households/save", data);
export const updateHousehold = (id, data) => api.put(`/households/update/${id}`, data);
export const deleteHousehold = (id) => api.delete(`/households/delete/${id}`);
export const getHouseholdsOfMeterReader = (meterReaderId) => api.get(`/households/of-meter-reader/${meterReaderId}`);