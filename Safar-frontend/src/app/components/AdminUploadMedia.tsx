import AdminLayout from './AdminLayout';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Upload, Image as ImageIcon, Video, X, Check, Loader2, AlertCircle } from 'lucide-react';
import { getAllTrips } from '../../api/trips';
import { uploadMedia } from '../../api/Media';

export default function AdminUploadMedia() {
  const [trips, setTrips]               = useState<any[]>([]);
  const [selectedTripId, setSelectedTripId] = useState('');
  const [caption, setCaption]           = useState('');
  const [files, setFiles]               = useState<File[]>([]);
  const [previews, setPreviews]         = useState<string[]>([]);
  const [dragActive, setDragActive]     = useState(false);
  const [loading, setLoading]           = useState(false);
  const [tripsLoading, setTripsLoading] = useState(true);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [error, setError]               = useState('');

  // Load real trips from DB on mount
  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const res = await getAllTrips();
        setTrips(res.data?.data?.trips || []);
      } catch {
        setError('Could not load trips. Make sure the backend is running.');
      } finally {
        setTripsLoading(false);
      }
    };
    fetchTrips();
  }, []);

  const handleFiles = (incoming: FileList | null) => {
    if (!incoming) return;
    const arr = Array.from(incoming);
    setFiles(prev => [...prev, ...arr]);
    arr.forEach(f => {
      if (f.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = e => setPreviews(prev => [...prev, e.target?.result as string]);
        reader.readAsDataURL(f);
      } else {
        // For videos, store a placeholder marker
        setPreviews(prev => [...prev, '__video__']);
      }
    });
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === 'dragenter' || e.type === 'dragover');
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    handleFiles(e.dataTransfer.files);
  };

  const removeFile = (index: number) => {
    setFiles(f => f.filter((_, i) => i !== index));
    setPreviews(p => p.filter((_, i) => i !== index));
  };

  // ✅ REAL upload — calls /api/media/upload with actual files + tripId
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTripId || files.length === 0) return;

    setLoading(true);
    setError('');
    try {
      const fd = new FormData();
      fd.append('tripId', selectedTripId);
      fd.append('caption', caption);
      files.forEach(f => fd.append('media', f));

      await uploadMedia(fd);

      setUploadSuccess(true);
      setSelectedTripId('');
      setCaption('');
      setFiles([]);
      setPreviews([]);
      setTimeout(() => setUploadSuccess(false), 3500);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Upload failed. Check console for details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-5xl">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Upload Media</h2>
          <p className="text-gray-600">
            Upload travel photos and Story Videos. Files go to Cloudinary and are linked to the selected trip.
          </p>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Upload Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-8 border border-gray-200"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Select Trip */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Select Trip <span className="text-red-500">*</span>
              </label>
              {tripsLoading ? (
                <div className="flex items-center gap-2 text-gray-500 py-3">
                  <Loader2 className="w-4 h-4 animate-spin" /> Loading trips from database...
                </div>
              ) : (
                <select
                  value={selectedTripId}
                  onChange={e => setSelectedTripId(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
                >
                  <option value="">Choose a trip...</option>
                  {trips.length === 0 ? (
                    <option disabled>No trips found — create one first in Manage Trips</option>
                  ) : (
                    trips.map(t => (
                      <option key={t._id} value={t._id}>
                        {t.title} — {t.destination}
                      </option>
                    ))
                  )}
                </select>
              )}
            </div>

            {/* Caption */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">Caption (optional)</label>
              <textarea
                value={caption}
                onChange={e => setCaption(e.target.value)}
                rows={2}
                placeholder="e.g., Breathtaking sunset at Jaipur Fort — Story Video"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              />
            </div>

            {/* Drag & Drop Upload Area */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Upload Photos & Videos <span className="text-red-500">*</span>
              </label>
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
                  dragActive ? 'border-teal-500 bg-teal-50' : 'border-gray-300 hover:border-teal-400'
                }`}
              >
                <input
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp,video/mp4,video/mov,video/avi,video/quicktime"
                  onChange={e => handleFiles(e.target.files)}
                  className="hidden"
                  id="media-upload"
                />
                <label htmlFor="media-upload" className="cursor-pointer">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center">
                    <Upload className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-gray-700 font-medium mb-2">
                    Drag & drop photos/videos here, or <span className="text-teal-600 underline">click to browse</span>
                  </p>
                  <p className="text-gray-500 text-sm">Images: JPG, PNG, WEBP • Videos: MP4, MOV (max 50 MB each)</p>
                </label>
              </div>

              {/* Preview Grid */}
              {previews.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                  {previews.map((src, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="relative group"
                    >
                      {src === '__video__' ? (
                        <div className="w-full h-32 rounded-xl bg-gray-800 flex flex-col items-center justify-center gap-1">
                          <Video className="w-8 h-8 text-white" />
                          <p className="text-white text-xs truncate max-w-[90%] px-1">{files[i]?.name}</p>
                        </div>
                      ) : (
                        <img src={src} alt="" className="w-full h-32 object-cover rounded-xl" />
                      )}
                      <button
                        type="button"
                        onClick={() => removeFile(i)}
                        className="absolute top-2 right-2 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={!selectedTripId || files.length === 0 || loading}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-teal-500 to-blue-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Uploading to Cloudinary…</>
              ) : (
                <><Upload className="w-5 h-5" /> Upload {files.length > 0 ? `${files.length} file(s)` : 'Media'}</>
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* Success Toast */}
        {uploadSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-24 right-8 bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 z-50"
          >
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <Check className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold">Media uploaded to Cloudinary! ✅</p>
              <p className="text-sm text-white/90">Files are now linked to the trip</p>
            </div>
          </motion.div>
        )}
      </div>
    </AdminLayout>
  );
}