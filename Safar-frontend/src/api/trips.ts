import API from './config';

export const getAllTrips  = (params?: object) => API.get('/trips', { params });
export const getTrips     = (params?: object) => API.get('/trips', { params }); // alias
export const getTripById  = (id: string)      => API.get(`/trips/${id}`);
export const createTrip   = (data: object)    => API.post('/trips', data);
export const updateTrip   = (id: string, data: object) => API.put(`/trips/${id}`, data);
export const deleteTrip   = (id: string)      => API.delete(`/trips/${id}`);