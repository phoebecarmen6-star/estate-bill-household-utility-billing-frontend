import api from '../api/api';

export const createBillPayment = (data) => api.post("/bill-payments/save", data, { params: { meterReadingId } });
export const getBillPaymentsOfHousehold = (unitCode) => api.get(`/bill-payments/by-household/${unitCode}`);
export const deleteBillPayment = (id) => api.delete(`/bill-payments/delete/${id}`);