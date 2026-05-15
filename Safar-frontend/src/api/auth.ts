import API from './config';

export const signup   = (data: object) => API.post('/auth/signup', data);
export const login    = (data: object) => API.post('/auth/login', data);
export const getMe    = ()             => API.get('/auth/me');

// ✅ Added for ProfilePage
export const getProfile    = ()             => API.get('/auth/me');
export const updateProfile = (data: object) => API.put('/auth/update-me', data);