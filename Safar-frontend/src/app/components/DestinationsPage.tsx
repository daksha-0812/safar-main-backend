import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import BackButton from './BackButton';
import { useState, useEffect } from 'react';
import { getTrips } from '../../api/trips';

export default function DestinationsPage() {
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [destinations, setDestinations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const categories = [
    { id: 'all', name: 'All Destinations', icon: '🌍' },
    { id: 'mountains', name: 'Mountains', icon: '⛰️' },
    { id: 'beaches', name: 'Beaches', icon: '🏖️' },
    { id: 'cities', name: 'Cities', icon: '🏙️' },
    { id: 'spiritual', name: 'Spiritual', icon: '🛕' },
    { id: 'adventure', name: 'Adventure', icon: '🏔️' }
  ];

  // ── Fetch from backend ─────────────────────────────
  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const res = await getTrips();
        const trips = res?.data?.data?.trips || [];
        setDestinations(trips);
      } catch (err) {
        console.error('Failed to fetch destinations:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

  // ── Filter ─────────────────────────────────────────
  const filteredDestinations =
    selectedCategory === 'all'
      ? destinations
      : destinations.filter((d) => d.category === selectedCategory);

  // ── Handle click → go to planner ───────────────────
  const handleSelectDestination = (destination: any) => {
    navigate('/planner', {
      state: {
        destination: destination.title || destination.name,
        rawDestination: destination, // full object if needed later
      }
    });
  };

  return (
    <div className="pt-20 pb-16 min-h-screen">
      <BackButton to="/" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl mb-4">
            Where would you like to go?
          </h1>
          <p className="text-xl text-gray-600">
            Discover destinations created by admin
          </p>
        </motion.div>

        {/* Categories */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full whitespace-nowrap transition ${
                selectedCategory === category.id
                  ? 'bg-teal-500 text-white'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              {category.icon} {category.name}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading ? (
          <div className="text-center py-20 text-gray-500">
            Loading destinations...
          </div>
        ) : filteredDestinations.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            No destinations available
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredDestinations.map((destination: any) => (
              <motion.div
                key={destination._id}
                whileHover={{ y: -5 }}
                onClick={() => handleSelectDestination(destination)}
                className="cursor-pointer bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition"
              >
                {/* Image */}
                <img
                  src={
                    destination.images?.[0] ||
                    destination.image ||
                    'https://via.placeholder.com/400'
                  }
                  alt={destination.title || destination.name}
                  className="h-56 w-full object-cover"
                />

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-xl mb-1">
                    {destination.title || destination.name}
                  </h3>

                  <p className="text-gray-500 text-sm mb-2">
                    {destination.destination || destination.region || 'India'}
                  </p>

                  {destination.duration && (
                    <p className="text-gray-400 text-sm">
                      {destination.duration}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
}