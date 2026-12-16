import api from '../api/api';

export const getAllMeterReaders =  () => api.get("/meter-readers/all");
export const getMeterReader =  (id) => api.get(`/meter-readers/${id}`);
export const createMeterReader = (data) => api.post("/meter-readers/save", data);
export const updateMeterReader = (id, data) => api.put(`/meter-readers/update/${id}`, data);
export const deleteMeterReader = (id) => api.delete(`/meter-readers/delete/${id}`);
export const addUtilityTypeToMeterReader = (id, utilityTypeId) => api.put(`/meter-readers/${id}/utility-types/${utilityTypeId}`);
export const changeMeterReaderBlock = (id, blockNumber) => api.patch(`/meter-readers/${id}/block`, null, { params: { blockNumber } });