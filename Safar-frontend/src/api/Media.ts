import API from './config';

// ── Upload media files (admin only) ──────────────────────────────────────────
// Send as FormData with fields: tripId, caption, media (file array)
export const uploadMedia = (formData: FormData) =>
  API.post('/media/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

// ── Upload a single video for Story Video feature ────────────────────────────
export const uploadStoryVideo = (tripId: string, videoFile: File, caption?: string) => {
  const fd = new FormData();
  fd.append('tripId', tripId);
  fd.append('media', videoFile);
  if (caption) fd.append('caption', caption);
  return API.post('/media/upload', fd, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

// ── Get all media for a specific trip ────────────────────────────────────────
export const getMediaByTrip = (tripId: string) =>
  API.get(`/media/${tripId}`);

// ── Delete a media item (admin only) ─────────────────────────────────────────
export const deleteMedia = (id: string) =>
  API.delete(`/media/${id}`);