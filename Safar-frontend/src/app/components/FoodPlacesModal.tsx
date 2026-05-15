import { X, Star, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

interface FoodPlacesModalProps {
  place: {
    name: string;
    image: string;
    description: string;
    rating: number;
    distance?: string;
    type: string;
  };
  onClose: () => void;
}

export default function FoodPlacesModal({ place, onClose }: FoodPlacesModalProps) {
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
            src={place.image}
            alt={place.name}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute top-4 left-4 px-4 py-2 rounded-full bg-white/90 backdrop-blur-sm flex items-center gap-2 shadow-lg">
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold">{place.rating}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <h2 className="text-3xl mb-4">{place.name}</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            {place.description}
          </p>
          {place.distance && (
            <div className="flex items-center gap-2 text-gray-700 mb-6">
              <MapPin className="w-5 h-5 text-teal-600" />
              <span>{place.distance}</span>
            </div>
          )}
          <button className="w-full py-3 rounded-full bg-gradient-to-r from-teal-500 to-blue-500 text-white hover:from-teal-600 hover:to-blue-600 transition-all duration-300 hover:shadow-lg">
            {place.type === 'food' ? 'Find Restaurant' : 'Get Directions'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
