import AdminLayout from './AdminLayout';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Plus, Edit2, Trash2, MapPin, DollarSign, Clock, Star, Search } from 'lucide-react';

interface Trip {
  id: number;
  destination: string;
  price: number;
  duration: string;
  description: string;
  status: 'recent' | 'upcoming' | 'completed';
  bookings: number;
  rating: number;
  image: string;
}

export default function AdminManageTrips() {
  const [activeTab, setActiveTab] = useState<'all' | 'recent' | 'upcoming' | 'completed'>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [trips, setTrips] = useState<Trip[]>([
    {
      id: 1,
      destination: 'Himalayan Trek',
      price: 25000,
      duration: '7 Days',
      description: 'Adventure trek through the majestic Himalayas',
      status: 'upcoming',
      bookings: 45,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80'
    },
    {
      id: 2,
      destination: 'Goa Beach Paradise',
      price: 15000,
      duration: '5 Days',
      description: 'Relax on pristine beaches with water sports',
      status: 'recent',
      bookings: 78,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&q=80'
    },
    {
      id: 3,
      destination: 'Rajasthan Heritage',
      price: 30000,
      duration: '10 Days',
      description: 'Explore royal palaces and desert landscapes',
      status: 'upcoming',
      bookings: 32,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400&q=80'
    },
    {
      id: 4,
      destination: 'Kerala Backwaters',
      price: 20000,
      duration: '6 Days',
      description: 'Cruise through scenic backwaters and tea gardens',
      status: 'completed',
      bookings: 91,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&q=80'
    },
    {
      id: 5,
      destination: 'Ladakh Adventure',
      price: 35000,
      duration: '8 Days',
      description: 'High-altitude adventure in the land of passes',
      status: 'recent',
      bookings: 56,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?w=400&q=80'
    },
    {
      id: 6,
      destination: 'Varanasi Spiritual',
      price: 12000,
      duration: '4 Days',
      description: 'Spiritual journey along the sacred Ganges',
      status: 'completed',
      bookings: 67,
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=400&q=80'
    }
  ]);

  const filteredTrips = trips.filter(trip => {
    const matchesTab = activeTab === 'all' || trip.status === activeTab;
    const matchesSearch = trip.destination.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleDeleteTrip = (id: number) => {
    if (confirm('Are you sure you want to delete this trip?')) {
      setTrips(trips.filter(trip => trip.id !== id));
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Manage Trips</h2>
            <p className="text-gray-600">Create, edit, and manage all your travel packages</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-blue-500 text-white shadow-lg hover:shadow-xl transition-all"
          >
            <Plus className="w-5 h-5" />
            Create Trip
          </motion.button>
        </div>

        {/* Search and Tabs */}
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-gray-200">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search trips..."
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
              />
            </div>

            {/* Tabs */}
            <div className="flex gap-2">
              {['all', 'recent', 'upcoming', 'completed'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    activeTab === tab
                      ? 'bg-gradient-to-r from-teal-500 to-blue-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Trips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTrips.map((trip, index) => (
            <motion.div
              key={trip.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-all group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={trip.image}
                  alt={trip.destination}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    trip.status === 'upcoming' ? 'bg-blue-500 text-white' :
                    trip.status === 'recent' ? 'bg-green-500 text-white' :
                    'bg-gray-500 text-white'
                  }`}>
                    {trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{trip.destination}</h3>
                <p className="text-gray-600 text-sm mb-4">{trip.description}</p>

                {/* Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <DollarSign className="w-4 h-4 text-teal-500" />
                    <span className="font-semibold">₹{trip.price.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4 text-blue-500" />
                    <span>{trip.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-red-500" />
                    <span>{trip.bookings} bookings</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span>{trip.rating} rating</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleDeleteTrip(trip.id)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredTrips.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No trips found</p>
          </div>
        )}
      </div>

      {/* Create Trip Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Create New Trip</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Destination</label>
                <input
                  type="text"
                  placeholder="Enter destination name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Price (₹)</label>
                  <input
                    type="number"
                    placeholder="25000"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Duration</label>
                  <input
                    type="text"
                    placeholder="7 Days"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400"
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Description</label>
                <textarea
                  rows={4}
                  placeholder="Enter trip description"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400"
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-blue-500 text-white font-semibold hover:shadow-lg transition-all"
                >
                  Create Trip
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-6 py-3 rounded-xl bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AdminLayout>
  );
}
