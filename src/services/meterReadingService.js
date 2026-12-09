import api from '../api/api';

export const getAllMeterReadings =  () => api.get("/meter-readings/all");
export const getMeterReadingsByStatus =  (status) => api.get("/meter-readings/by-status", { params: { status } });
export const getMeterReading =  (id) => api.get(`/meter-readings/${id}`);
export const createMeterReading = (data) => api.post("/meter-readings/save", data);
export const changeMeterReadingStatus = (id, status) => api.patch(`/meter-readings/${id}/status`, null, { params: { status } });
export const deleteMeterReading = (id) => api.delete(`/meter-readings/delete/${id}`);
export const getMeterReadingsBetween = (start, end) => api.get("/meter-readings/between", { params: { start, end } });
export const getStatsByStatus = () => api.get("/meter-readings/stats-by-status");
