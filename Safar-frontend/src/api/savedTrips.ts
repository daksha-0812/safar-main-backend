import API from './config';

export const saveTrip       = (data: object) => API.post('/save-trip', data);
export const getSavedTrips  = ()             => API.get('/save-trip');
export const removeSavedTrip = (id: string)  => API.delete(`/save-trip/${id}`);