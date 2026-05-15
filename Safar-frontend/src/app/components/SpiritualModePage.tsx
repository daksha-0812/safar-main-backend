import { motion } from 'motion/react';
import { Sparkles, MapPin, Clock, Info, Sun, Star, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BackButton from './BackButton';

export default function SpiritualModePage() {
  const navigate = useNavigate();

  const temples = [
    {
      id: 1,
      name: "Jakhu Temple",
      deity: "Lord Hanuman",
      image: "https://images.unsplash.com/photo-1598439473183-42c9301db5dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHNjZW5pYyUyMG5hdHVyZSUyMHBhbm9yYW1hfGVufDF8fHx8MTc3NTQ1NzY4NXww&ixlib=rb-4.1.0&q=80&w=1080",
      timings: "7:00 AM - 8:00 PM",
      distance: "2 km from Mall Road",
      elevation: "8,000 feet",
      significance: "Ancient temple dedicated to Lord Hanuman, situated at the highest point of Shimla",
      rituals: ["Morning Aarti", "Evening Aarti", "Special Puja on Tuesdays"],
      dressCode: "Modest clothing required. Remove shoes before entering.",
      rating: 4.8
    },
    {
      id: 2,
      name: "Sankat Mochan Temple",
      deity: "Lord Hanuman",
      image: "https://images.unsplash.com/photo-1610178009236-02461f18b272?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxzaGltbGElMjBpbmRpYSUyMGhpbGwlMjBzdGF0aW9ufGVufDF8fHx8MTc3NTQ1NzY4OXww&ixlib=rb-4.1.0&q=80&w=1080",
      timings: "6:00 AM - 9:00 PM",
      distance: "3.5 km from center",
      elevation: "6,800 feet",
      significance: "Peaceful temple surrounded by natural beauty, known for fulfilling wishes",
      rituals: ["Daily Aarti", "Hanuman Chalisa Recitation", "Saturday Special"],
      dressCode: "Traditional attire preferred. Head covering for women recommended.",
      rating: 4.7
    },
    {
      id: 3,
      name: "Tara Devi Temple",
      deity: "Goddess Tara",
      image: "https://images.unsplash.com/photo-1656521616395-8d077d398800?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxzaGltbGElMjBpbmRpYSUyMGhpbGwlMjBzdGF0aW9ufGVufDF8fHx8MTc3NTQ1NzY4OXww&ixlib=rb-4.1.0&q=80&w=1080",
      timings: "7:00 AM - 7:00 PM",
      distance: "11 km from Shimla",
      elevation: "7,200 feet",
      significance: "Ancient wooden temple over 250 years old, dedicated to Goddess Tara",
      rituals: ["Morning Puja", "Evening Aarti", "Navratri Special Celebrations"],
      dressCode: "Modest clothing. Remove leather items before entering.",
      rating: 4.9
    }
  ];

  const spiritualActivities = [
    {
      activity: "Morning Meditation",
      time: "6:00 AM - 7:00 AM",
      location: "Jakhu Temple Premises",
      description: "Start your day with guided meditation amidst Himalayan serenity"
    },
    {
      activity: "Temple Walk Circuit",
      time: "8:00 AM - 12:00 PM",
      location: "Multiple Temples",
      description: "Spiritual walking tour covering major temples with a local guide"
    },
    {
      activity: "Aarti Ceremony",
      time: "6:30 PM - 7:30 PM",
      location: "All Major Temples",
      description: "Evening prayer ceremony with lamps, bells, and devotional songs"
    },
    {
      activity: "Yoga Session",
      time: "5:30 PM - 6:30 PM",
      location: "Hotel Premises",
      description: "Traditional Hatha Yoga session overlooking mountain views"
    }
  ];

  const spiritualGuidelines = [
    {
      title: "Dress Code",
      icon: "👔",
      points: [
        "Wear modest, respectful clothing",
        "Cover shoulders and knees",
        "Remove shoes before entering temples",
        "Head covering may be required for women"
      ]
    },
    {
      title: "Temple Etiquette",
      icon: "🙏",
      points: [
        "Maintain silence inside sanctum",
        "No photography in inner sanctum",
        "Follow the clockwise path (Pradakshina)",
        "Don't touch idols or sacred objects"
      ]
    },
    {
      title: "What to Carry",
      icon: "🎒",
      points: [
        "Socks for walking in temples",
        "Shawl or dupatta for covering",
        "Small bag for shoes",
        "Offerings (flowers, coconut)"
      ]
    },
    {
      title: "Best Practices",
      icon: "✨",
      points: [
        "Visit early morning for peaceful experience",
        "Be patient during crowded times",
        "Respect local customs and traditions",
        "Donate as per your wish"
      ]
    }
  ];

  return (
    <div className="pt-20 pb-16 min-h-screen">
      <BackButton to="/" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-orange-100 to-yellow-100 text-orange-700 mb-4">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm">Spiritual Journey</span>
          </div>
          <h1 className="text-4xl md:text-6xl mb-4">
            Sacred Temples of Shimla
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience divine peace and spiritual awakening in the lap of Himalayas
          </p>
        </motion.div>

        {/* Temples Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl mb-8">Sacred Temples</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {temples.map((temple, index) => (
              <motion.div
                key={temple.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={temple.image}
                    alt={temple.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm flex items-center gap-1.5 shadow-lg">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">{temple.rating}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-2xl mb-1">{temple.name}</h3>
                    <p className="text-white/90 text-sm">{temple.deity}</p>
                  </div>
                </div>

                <div className="p-6">
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <Clock className="w-4 h-4 text-orange-500" />
                      <span>{temple.timings}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <MapPin className="w-4 h-4 text-orange-500" />
                      <span>{temple.distance}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <Sun className="w-4 h-4 text-orange-500" />
                      <span>Elevation: {temple.elevation}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {temple.significance}
                  </p>

                  <button className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-orange-500 to-yellow-500 text-white hover:from-orange-600 hover:to-yellow-600 transition-all duration-300 flex items-center justify-center gap-2 group">
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Spiritual Activities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl mb-8">Daily Spiritual Activities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {spiritualActivities.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center text-white flex-shrink-0">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl mb-2">{activity.activity}</h3>
                    <div className="flex items-center gap-2 text-orange-600 text-sm mb-2">
                      <Clock className="w-4 h-4" />
                      <span>{activity.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                      <MapPin className="w-4 h-4" />
                      <span>{activity.location}</span>
                    </div>
                    <p className="text-gray-600 text-sm">{activity.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Guidelines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl mb-8">Spiritual Guidelines</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {spiritualGuidelines.map((guideline, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-6 border-2 border-orange-200"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{guideline.icon}</span>
                  <h3 className="text-2xl text-orange-900">{guideline.title}</h3>
                </div>
                <ul className="space-y-2">
                  {guideline.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-700">
                      <Info className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-br from-orange-500 to-yellow-500 rounded-3xl p-12 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30" />
            <div className="relative">
              <h3 className="text-3xl mb-4">Ready for a Spiritual Journey?</h3>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Let us create a customized spiritual itinerary for your pilgrimage
              </p>
              <button
                onClick={() => navigate('/planner')}
                className="px-10 py-4 rounded-2xl bg-white text-orange-600 hover:bg-gray-50 transition-all duration-300 shadow-xl hover:scale-105"
              >
                Plan Spiritual Trip
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
