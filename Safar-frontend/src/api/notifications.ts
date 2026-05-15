import api from './config';

export const sendNotification = (data: {
  title: string;
  message: string;
  sendToAll?: boolean;
  targetUsers?: string[];
}) => api.post('/notifications/send', data);

export const getAdminNotifications = () =>
  api.get('/notifications/admin/all');

export const deleteNotification = (id: string) =>
  api.delete(`/notifications/${id}`);

export const getNotifications = () =>
  api.get('/notifications');

export const markRead = (id: string) =>
  api.put(`/notifications/${id}/read`);

export const markAllRead = () =>
  api.put('/notifications/mark-all-read');