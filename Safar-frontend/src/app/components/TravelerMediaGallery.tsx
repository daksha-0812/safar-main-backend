import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { X, Play, Loader2, ImageIcon } from 'lucide-react';
import { getMediaByTrip } from '../../api/Media';

interface MediaItem {
  _id: string;
  type: 'image' | 'video';
  url: string;
  caption: string;
  uploadedBy?: { name: string };
  createdAt: string;
}

interface TravelerMediaGalleryProps {
  tripId: string;    // ✅ pass the actual MongoDB tripId
  tripName: string;
}

export default function TravelerMediaGallery({ tripId, tripName }: TravelerMediaGalleryProps) {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState('');
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  // ✅ Fetch real media from /api/media/:tripId
  useEffect(() => {
    if (!tripId) { setLoading(false); return; }

    const fetchMedia = async () => {
      try {
        const res = await getMediaByTrip(tripId);
        setMediaItems(res.data?.data?.media || []);
      } catch {
        setError('Could not load media for this trip.');
      } finally {
        setLoading(false);
      }
    };
    fetchMedia();
  }, [tripId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 gap-3 text-gray-500">
        <Loader2 className="w-6 h-6 animate-spin" />
        <span>Loading media gallery…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10 text-red-500">{error}</div>
    );
  }

  if (mediaItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-4 text-gray-400">
        <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center">
          <ImageIcon className="w-8 h-8" />
        </div>
        <p className="text-lg">No media uploaded for {tripName} yet</p>
        <p className="text-sm">Admin can upload photos and videos from the Admin Panel</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {mediaItems.map(item => (
          <motion.div
            key={item._id}
            whileHover={{ scale: 1.03 }}
            onClick={() => setSelectedMedia(item)}
            className="relative cursor-pointer rounded-2xl overflow-hidden aspect-square bg-gray-100 shadow-md"
          >
            {item.type === 'video' ? (
              <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                <video
                  src={item.url}
                  className="w-full h-full object-cover opacity-70"
                  muted
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                    <Play className="w-6 h-6 text-gray-800 ml-1" />
                  </div>
                </div>
              </div>
            ) : (
              <img src={item.url} alt={item.caption} className="w-full h-full object-cover" />
            )}
            {item.caption && (
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                <p className="text-white text-xs line-clamp-2">{item.caption}</p>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMedia(null)}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={e => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-gray-900 rounded-2xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelectedMedia(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {selectedMedia.type === 'video' ? (
                <video
                  src={selectedMedia.url}
                  controls
                  autoPlay
                  className="w-full max-h-[80vh] object-contain"
                />
              ) : (
                <img
                  src={selectedMedia.url}
                  alt={selectedMedia.caption}
                  className="w-full max-h-[80vh] object-contain"
                />
              )}

              {selectedMedia.caption && (
                <div className="p-4 text-white">
                  <p className="text-lg">{selectedMedia.caption}</p>
                  {selectedMedia.uploadedBy && (
                    <p className="text-sm text-gray-400 mt-1">by {selectedMedia.uploadedBy.name}</p>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}