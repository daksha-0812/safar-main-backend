import { X } from 'lucide-react';
import { motion } from 'motion/react';

interface DestinationModalProps {
  destination: {
    name: string;
    image: string;
    description: string;
    rating: number;
    distance: string;
  };
  onClose: () => void;
}

export default function DestinationModal({ destination, onClose }: DestinationModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl"
      >
        {/* Image */}
        <div className="relative h-80">
          <img
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          <h2 className="text-3xl mb-4">{destination.name}</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            {destination.description}
          </p>
          <div className="flex items-center gap-6 text-gray-700">
            <div className="flex items-center gap-2">
              <span>Rating:</span>
              <span className="font-semibold text-yellow-500">{destination.rating} ⭐</span>
            </div>
            <div className="flex items-center gap-2">
              <span>Distance:</span>
              <span className="font-semibold">{destination.distance}</span>
            </div>
          </div>
          <button className="mt-8 w-full py-3 rounded-full bg-gradient-to-r from-teal-500 to-blue-500 text-white hover:from-teal-600 hover:to-blue-600 transition-all duration-300 hover:shadow-lg">
            Book Now
          </button>
        </div>
      </motion.div>
    </div>
  );
}
