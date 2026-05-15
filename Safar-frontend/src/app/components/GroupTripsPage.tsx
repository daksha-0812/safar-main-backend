import { motion } from 'motion/react';
import { useState } from 'react';
import { Users, Calendar, MapPin, DollarSign, Star, ArrowRight, Sparkles, Heart } from 'lucide-react';
import BackButton from './BackButton';

export default function GroupTripsPage() {
  const [selectedTrip, setSelectedTrip] = useState<any>(null);

  const trips = [
    {
      id: 1,
      title: "Himalayan Adventure Trek",
      destination: "Manali to Leh",
      organizer: "Adventure Trails India",
      organizerImage: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
      image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5hbGklMjBoaW1hbGF5YXMlMjBzbm93fGVufDF8fHx8MTc3NTQ1NzY5MXww&ixlib=rb-4.1.0&q=80&w=1080",
      price: "$899",
      duration: "8 Days / 7 Nights",
      startDate: "May 15, 2026",
      spots: "6 spots left",
      totalSpots: 15,
      rating: 4.9,
      reviews: 124,
      difficulty: "Challenging",
      highlights: ["Rohtang Pass", "Khardung La", "Pangong Lake", "Nubra Valley"],
      included: ["Accommodation", "Meals", "Transport", "Guide"],
      category: "adventure"
    },
    {
      id: 2,
      title: "Goa Beach Retreat",
      destination: "North & South Goa",
      organizer: "Coastal Wanderers",
      organizerImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      image: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2ElMjBiZWFjaCUyMGluZGlhfGVufDF8fHx8MTc3NTQ1NzY5MHww&ixlib=rb-4.1.0&q=80&w=1080",
      price: "$549",
      duration: "5 Days / 4 Nights",
      startDate: "June 10, 2026",
      spots: "3 spots left",
      totalSpots: 12,
      rating: 4.8,
      reviews: 89,
      difficulty: "Easy",
      highlights: ["Beach Hopping", "Water Sports", "Party Nights", "Fort Exploration"],
      included: ["Beach Resort Stay", "Breakfast", "Activities", "Guide"],
      category: "relaxation"
    },
    {
      id: 3,
      title: "Spiritual Journey to Varanasi",
      destination: "Varanasi & Sarnath",
      organizer: "Sacred Paths Tours",
      organizerImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YXJhbmFzaSUyMGdhbmdlcyUyMGdoYXR8ZW58MXx8fHwxNzc1NDU3NjkwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      price: "$399",
      duration: "4 Days / 3 Nights",
      startDate: "April 20, 2026",
      spots: "8 spots left",
      totalSpots: 20,
      rating: 5.0,
      reviews: 156,
      difficulty: "Easy",
      highlights: ["Ganga Aarti", "Temple Tours", "Boat Rides", "Meditation Sessions"],
      included: ["Hotel Stay", "All Meals", "Temple Entries", "Guide"],
      category: "spiritual"
    },
    {
      id: 4,
      title: "Rajasthan Royal Circuit",
      destination: "Jaipur - Jodhpur - Udaipur",
      organizer: "Heritage Explorers",
      organizerImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYWlwdXIlMjBpbmRpYSUyMHBpbmsyMGNpdHl8ZW58MXx8fHwxNzc1NDU3NjkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      price: "$749",
      duration: "7 Days / 6 Nights",
      startDate: "March 5, 2026",
      spots: "Full",
      totalSpots: 18,
      rating: 4.9,
      reviews: 203,
      difficulty: "Moderate",
      highlights: ["Palace Tours", "Desert Safari", "Cultural Shows", "Local Markets"],
      included: ["Heritage Hotels", "All Meals", "Transport", "Guide"],
      category: "culture"
    },
    {
      id: 5,
      title: "Kerala Backwaters Experience",
      destination: "Alleppey - Kumarakom",
      organizer: "Southern Serenity",
      organizerImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrZXJhbGElMjBiYWNrd2F0ZXJzJTIwaG91c2Vib2F0fGVufDF8fHx8MTc3NTQ1NzY5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      price: "$649",
      duration: "5 Days / 4 Nights",
      startDate: "July 18, 2026",
      spots: "10 spots left",
      totalSpots: 16,
      rating: 4.8,
      reviews: 97,
      difficulty: "Easy",
      highlights: ["Houseboat Stay", "Village Tours", "Ayurveda Spa", "Tea Gardens"],
      included: ["Houseboat + Hotel", "All Meals", "Spa Session", "Guide"],
      category: "relaxation"
    },
    {
      id: 6,
      title: "Rishikesh Yoga & Adventure",
      destination: "Rishikesh",
      organizer: "Zen Adventures",
      organizerImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      image: "https://images.unsplash.com/photo-1602216056274-249789f5bf39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXNoaWtlc2glMjBnYW5nZXMlMjByaXZlcnxlbnwxfHx8fDE3NzU0NTc2OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      price: "$499",
      duration: "6 Days / 5 Nights",
      startDate: "May 25, 2026",
      spots: "5 spots left",
      totalSpots: 14,
      rating: 4.9,
      reviews: 178,
      difficulty: "Moderate",
      highlights: ["Daily Yoga", "River Rafting", "Bungee Jumping", "Meditation"],
      included: ["Ashram Stay", "Vegetarian Meals", "Activities", "Yoga Classes"],
      category: "adventure"
    }
  ];

  return (
    <div className="pt-20 pb-16 min-h-screen">
      <BackButton to="/" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 mb-4">
            <Users className="w-4 h-4" />
            <span className="text-sm">Group Adventures</span>
          </div>
          <h1 className="text-4xl md:text-6xl mb-4">
            Join Amazing Group Trips
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Travel with like-minded explorers and create unforgettable memories together
          </p>
        </motion.div>

        {/* Trips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trips.map((trip, index) => (
            <motion.div
              key={trip.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={trip.image}
                  alt={trip.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Spots Badge */}
                <div className={`absolute top-4 right-4 px-3 py-1.5 rounded-full backdrop-blur-sm shadow-lg text-sm ${
                  trip.spots === "Full"
                    ? 'bg-red-500/90 text-white'
                    : parseInt(trip.spots) <= 5
                    ? 'bg-orange-500/90 text-white'
                    : 'bg-green-500/90 text-white'
                }`}>
                  {trip.spots}
                </div>

                {/* Price */}
                <div className="absolute bottom-4 right-4 px-4 py-2 rounded-full bg-white/90 backdrop-blur-sm shadow-lg">
                  <span className="font-semibold text-purple-600">{trip.price}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl mb-2">{trip.title}</h3>
                <div className="flex items-center gap-2 text-gray-500 mb-4">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{trip.destination}</span>
                </div>

                {/* Organizer */}
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
                  <img
                    src={trip.organizerImage}
                    alt={trip.organizer}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm text-gray-500">Organized by</p>
                    <p className="font-semibold text-sm">{trip.organizer}</p>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{trip.startDate}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Users className="w-4 h-4" />
                    <span>{trip.duration} • {trip.totalSpots} travelers</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{trip.rating} ({trip.reviews} reviews)</span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {trip.highlights.slice(0, 2).map((highlight, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 rounded-full bg-gray-100 text-gray-700 text-xs"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                {/* Join Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedTrip(trip)}
                  disabled={trip.spots === "Full"}
                  className={`w-full py-3 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 ${
                    trip.spots === "Full"
                      ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 shadow-lg hover:shadow-xl group'
                  }`}
                >
                  {trip.spots === "Full" ? 'Trip Full' : 'Join This Trip'}
                  {trip.spots !== "Full" && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Trip Details Modal */}
      {selectedTrip && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => setSelectedTrip(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="relative h-80">
              <img
                src={selectedTrip.image}
                alt={selectedTrip.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <h2 className="text-4xl mb-2">{selectedTrip.title}</h2>
                <p className="text-lg text-white/90">{selectedTrip.destination}</p>
              </div>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Price per person</p>
                  <p className="text-3xl text-purple-600">{selectedTrip.price}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Duration</p>
                  <p className="text-xl">{selectedTrip.duration}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Start Date</p>
                  <p className="text-xl">{selectedTrip.startDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Availability</p>
                  <p className="text-xl">{selectedTrip.spots}</p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-xl mb-3">Highlights</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedTrip.highlights.map((highlight: string, i: number) => (
                    <span
                      key={i}
                      className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-50 to-pink-50 text-purple-700"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-xl mb-3">What's Included</h3>
                <div className="grid grid-cols-2 gap-3">
                  {selectedTrip.included.map((item: string, i: number) => (
                    <div key={i} className="flex items-center gap-2 text-gray-700">
                      <Sparkles className="w-4 h-4 text-purple-500" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setSelectedTrip(null)}
                  className="flex-1 py-3 rounded-2xl border-2 border-gray-200 hover:border-gray-300 transition-colors"
                >
                  Close
                </button>
                <button
                  className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <Heart className="w-5 h-5" />
                  Book Now
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
