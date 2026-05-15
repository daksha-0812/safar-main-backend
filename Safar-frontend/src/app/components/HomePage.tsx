import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Brain, MapPin, Backpack, BookOpen, CloudSun,
  Plane, Star, ArrowRight, Sparkles, Loader
} from 'lucide-react';
import { useState, useEffect } from 'react';
import DestinationModal from './DestinationModal';
import { getTrips } from '../../api/trips';

export default function HomePage() {
  const [selectedDestination, setSelectedDestination] = useState<any>(null);
  const [trips, setTrips] = useState<any[]>([]);
  const [loadingTrips, setLoadingTrips] = useState(true);

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const res = await getTrips({ limit: 6 });
        setTrips(res.data.data.trips);
      } catch (error) {
        console.error('Failed to fetch trips:', error);
      } finally {
        setLoadingTrips(false);
      }
    };
    fetchTrips();
  }, []);

  const aiFeatures = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI-Planned Itinerary",
      description: "Get personalized day-by-day travel plans crafted by AI based on your preferences"
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "AI Local Food & Hidden Gems",
      description: "Discover authentic local cuisine and secret spots only locals know about"
    },
    {
      icon: <Backpack className="w-8 h-8" />,
      title: "AI Packing List",
      description: "Smart packing recommendations based on destination, weather, and activities"
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "AI Travel Story Generator",
      description: "Transform your journey into beautifully written travel stories"
    },
    {
      icon: <CloudSun className="w-8 h-8" />,
      title: "AI Weather Suggestions",
      description: "Get weather forecasts and activity recommendations for perfect planning"
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1683041133891-613b76cbebc7?w=1080&q=80"
            alt="Hero background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl text-white mb-6">
            Explore the Beauty of the World
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-10">
            AI-powered travel planning made simple and personalized
          </p>
          <Link
            to="/planner"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-gradient-to-r from-green-400 to-blue-500 text-white text-lg shadow-2xl hover:scale-105"
          >
            Plan My Trip
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>

      {/* AI Features */}
      <div className="max-w-7xl mx-auto px-4 py-24">
        <h2 className="text-4xl text-center mb-12">Smart Travel Planning</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {aiFeatures.map((feature, index) => (
            <div key={index} className="p-6 bg-white rounded-xl shadow">
              {feature.icon}
              <h3 className="text-xl mt-4">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Destinations */}
      <div className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl text-center mb-12">Popular Destinations</h2>

          {loadingTrips ? (
            <div className="flex justify-center py-20">
              <Loader className="animate-spin" />
            </div>
          ) : trips.length === 0 ? (
            <div className="text-center py-20 text-gray-500">
              No trips available yet. Admin needs to add trips.
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {trips.map((trip: any) => (
                <div
                  key={trip._id}
                  onClick={() => setSelectedDestination(trip)}
                  className="cursor-pointer rounded-xl overflow-hidden shadow hover:shadow-lg"
                >
                  <img
                    src={trip.images?.[0] || trip.image}
                    className="h-60 w-full object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-xl">{trip.title || trip.name}</h3>
                    <p className="text-gray-500">{trip.destination}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {selectedDestination && (
        <DestinationModal
          destination={selectedDestination}
          onClose={() => setSelectedDestination(null)}
        />
      )}
    </div>
  );
}
