import api from './config';

export const getAdminStats = () =>
  api.get('/admin/stats');

export const getAdminUsers = (params?: object) =>
  api.get('/admin/users', { params });

export const deleteUser = (id: string) =>
  api.delete(`/admin/users/${id}`);

// ✅ Added — used by AdminUsers.tsx to disable/enable users
export const updateUserRole = (id: string, role: string) =>
  api.put(`/admin/users/${id}/role`, { role });

export const getAllTripsAdmin = (params?: object) =>
  api.get('/admin/trips', { params });

export const uploadMedia = (formData: FormData) =>
  api.post('/media/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const getMedia = () =>
  api.get('/media');

export const deleteMedia = (id: string) =>
  api.delete(`/media/${id}`);